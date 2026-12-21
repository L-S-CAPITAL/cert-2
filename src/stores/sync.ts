import { QuizAttempt, SessionLog } from '../types';
import {
  MAX_QUIZ_ATTEMPTS,
  MAX_SESSION_LOGS,
  PERSIST_VERSION,
  PersistedProgress,
  sanitizePersistedState,
} from './persist';
import { DEFAULT_SETTINGS, Settings, browserStorage, sanitizeSettings } from './settings';

export const SETTINGS_UPDATED_AT_KEY = 'electrotech-settings-updated-at';

export interface SettingsSnapshot {
  settings: Settings;
  updatedAt: number;
}

export interface CloudUserDoc {
  version: number;
  email: string;
  displayName: string;
  updatedAt: number;
  progress: PersistedProgress;
  settings: Settings & { updatedAt: number };
}

function parseTimestamp(iso: string): number {
  const parsed = Date.parse(iso);
  return Number.isNaN(parsed) ? 0 : parsed;
}

function mergeById<T extends { id: string; timestamp: string }>(
  local: T[],
  remote: T[],
  limit: number,
): T[] {
  const byId = new Map<string, T>();
  for (const item of remote) {
    byId.set(item.id, item);
  }
  // Local entries overwrite duplicate IDs only if identical id exists; order is
  // normalized by timestamp descending below.
  for (const item of local) {
    if (!byId.has(item.id)) {
      byId.set(item.id, item);
    }
  }
  return Array.from(byId.values())
    .sort((a, b) => {
      const diff = parseTimestamp(b.timestamp) - parseTimestamp(a.timestamp);
      return diff !== 0 ? diff : a.id.localeCompare(b.id);
    })
    .slice(0, limit);
}

/**
 * Merge local and remote study progress without losing completed work:
 * - unitCompletions: union (if completed on either device, stays completed)
 * - sessionLogs: union by id, newest first, capped at MAX_SESSION_LOGS
 * - quizAttempts: union by id, newest first, capped at MAX_QUIZ_ATTEMPTS
 * - totalTimeSeconds: preserves historical time plus any sessions unique to
 *   the other device, never double-counting shared session IDs
 */
export function mergeProgress(
  localRaw: PersistedProgress,
  remoteRaw: PersistedProgress,
): PersistedProgress {
  const local = sanitizePersistedState(localRaw);
  const remote = sanitizePersistedState(remoteRaw);

  const unitCompletions: Record<string, Record<string, boolean>> = {};
  const allUnits = new Set([
    ...Object.keys(local.unitCompletions),
    ...Object.keys(remote.unitCompletions),
  ]);

  for (const unitId of allUnits) {
    const localTopics = local.unitCompletions[unitId] ?? {};
    const remoteTopics = remote.unitCompletions[unitId] ?? {};
    const mergedTopics: Record<string, boolean> = {};
    const allTopics = new Set([
      ...Object.keys(localTopics),
      ...Object.keys(remoteTopics),
    ]);
    for (const topicId of allTopics) {
      mergedTopics[topicId] = Boolean(localTopics[topicId] || remoteTopics[topicId]);
    }
    unitCompletions[unitId] = mergedTopics;
  }

  const localIds = new Set(local.sessionLogs.map((s) => s.id));
  const remoteIds = new Set(remote.sessionLogs.map((s) => s.id));

  const remoteOnlyDuration = remote.sessionLogs
    .filter((s) => !localIds.has(s.id))
    .reduce((sum, s) => sum + s.durationSeconds, 0);
  const localOnlyDuration = local.sessionLogs
    .filter((s) => !remoteIds.has(s.id))
    .reduce((sum, s) => sum + s.durationSeconds, 0);

  const sessionLogs: SessionLog[] = mergeById(
    local.sessionLogs,
    remote.sessionLogs,
    MAX_SESSION_LOGS,
  );
  const quizAttempts: QuizAttempt[] = mergeById(
    local.quizAttempts,
    remote.quizAttempts,
    MAX_QUIZ_ATTEMPTS,
  );

  const totalTimeSeconds = Math.max(
    local.totalTimeSeconds + remoteOnlyDuration,
    remote.totalTimeSeconds + localOnlyDuration,
  );

  return {
    version: PERSIST_VERSION,
    unitCompletions,
    sessionLogs,
    totalTimeSeconds,
    quizAttempts,
  };
}

/**
 * Merge display settings by latest timestamp. Ties keep local settings.
 */
export function mergeSettings(
  local: SettingsSnapshot,
  remote: SettingsSnapshot,
): SettingsSnapshot {
  const cleanLocal: SettingsSnapshot = {
    settings: sanitizeSettings(local.settings),
    updatedAt: Number.isFinite(local.updatedAt) ? local.updatedAt : 0,
  };
  const cleanRemote: SettingsSnapshot = {
    settings: sanitizeSettings(remote.settings),
    updatedAt: Number.isFinite(remote.updatedAt) ? remote.updatedAt : 0,
  };
  if (cleanRemote.updatedAt > cleanLocal.updatedAt) {
    return cleanRemote;
  }
  return cleanLocal;
}

export function buildCloudUserDoc(params: {
  email: string;
  displayName: string;
  progress: PersistedProgress;
  settings: Settings;
  settingsUpdatedAt: number;
  now?: number;
}): CloudUserDoc {
  const now = params.now ?? Date.now();
  return {
    version: PERSIST_VERSION,
    email: params.email,
    displayName: params.displayName,
    updatedAt: now,
    progress: sanitizePersistedState(params.progress),
    settings: {
      ...sanitizeSettings(params.settings),
      updatedAt: Number.isFinite(params.settingsUpdatedAt) ? params.settingsUpdatedAt : 0,
    },
  };
}

export function parseCloudUserDoc(raw: unknown): CloudUserDoc | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const data = raw as Record<string, unknown>;
  const rawSettings =
    data.settings && typeof data.settings === 'object'
      ? (data.settings as Record<string, unknown>)
      : {};
  const settingsUpdatedAt =
    typeof rawSettings.updatedAt === 'number' && Number.isFinite(rawSettings.updatedAt)
      ? rawSettings.updatedAt
      : 0;
  return {
    version: typeof data.version === 'number' ? data.version : PERSIST_VERSION,
    email: typeof data.email === 'string' ? data.email : '',
    displayName: typeof data.displayName === 'string' ? data.displayName : '',
    updatedAt: typeof data.updatedAt === 'number' && Number.isFinite(data.updatedAt) ? data.updatedAt : 0,
    progress: sanitizePersistedState(data.progress),
    settings: {
      ...sanitizeSettings(rawSettings),
      updatedAt: settingsUpdatedAt,
    },
  };
}

export function loadSettingsUpdatedAt(
  storage: Pick<Storage, 'getItem'> | null = browserStorage(),
): number {
  if (!storage) return 0;
  try {
    const raw = storage.getItem(SETTINGS_UPDATED_AT_KEY);
    const parsed = raw ? Number(raw) : 0;
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

export function saveSettingsUpdatedAt(
  timestamp: number,
  storage: Pick<Storage, 'setItem'> | null = browserStorage(),
): void {
  try {
    storage?.setItem(SETTINGS_UPDATED_AT_KEY, String(timestamp));
  } catch {
    // ignore storage errors
  }
}

export function settingsEqual(a: Settings, b: Settings): boolean {
  const cleanA = sanitizeSettings(a ?? DEFAULT_SETTINGS);
  const cleanB = sanitizeSettings(b ?? DEFAULT_SETTINGS);
  return cleanA.theme === cleanB.theme && cleanA.timerExpanded === cleanB.timerExpanded;
}
