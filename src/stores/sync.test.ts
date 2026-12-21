import { describe, expect, it } from 'vitest';
import {
  buildCloudUserDoc,
  mergeProgress,
  mergeSettings,
  parseCloudUserDoc,
} from './sync';
import { PERSIST_VERSION, PersistedProgress, emptyPersisted } from './persist';

describe('mergeProgress', () => {
  it('takes the union of unitCompletions so completed topics are never lost', () => {
    const local: PersistedProgress = {
      ...emptyPersisted(),
      unitCompletions: {
        u1: { t1: true, t2: false },
        u2: { t1: true },
      },
    };
    const remote: PersistedProgress = {
      ...emptyPersisted(),
      unitCompletions: {
        u1: { t1: false, t2: true, t3: true },
        u3: { t1: true },
      },
    };

    const merged = mergeProgress(local, remote);
    expect(merged.unitCompletions).toEqual({
      u1: { t1: true, t2: true, t3: true },
      u2: { t1: true },
      u3: { t1: true },
    });
  });

  it('deduplicates sessionLogs by id, sorts newest-first, and sums unique durations without double-counting', () => {
    const shared = {
      id: 's-shared',
      unitId: 'u1',
      topicId: 't1',
      durationSeconds: 300,
      timestamp: '2026-12-20T10:00:00.000Z',
    };
    const localOnly = {
      id: 's-local',
      unitId: 'u1',
      topicId: 't2',
      durationSeconds: 120,
      timestamp: '2026-12-21T08:00:00.000Z',
    };
    const remoteOnly = {
      id: 's-remote',
      unitId: 'u2',
      topicId: null,
      durationSeconds: 180,
      timestamp: '2026-12-21T09:00:00.000Z',
    };

    const local: PersistedProgress = {
      ...emptyPersisted(),
      sessionLogs: [localOnly, shared],
      totalTimeSeconds: 420,
    };
    const remote: PersistedProgress = {
      ...emptyPersisted(),
      sessionLogs: [remoteOnly, shared],
      totalTimeSeconds: 480,
    };

    const merged = mergeProgress(local, remote);
    expect(merged.sessionLogs.map((s) => s.id)).toEqual(['s-remote', 's-local', 's-shared']);
    expect(merged.totalTimeSeconds).toBe(600);
  });

  it('preserves historical totalTimeSeconds beyond capped session logs', () => {
    const local: PersistedProgress = {
      ...emptyPersisted(),
      sessionLogs: [],
      totalTimeSeconds: 5000,
    };
    const remote: PersistedProgress = {
      ...emptyPersisted(),
      sessionLogs: [
        {
          id: 's-new',
          unitId: 'u1',
          topicId: null,
          durationSeconds: 240,
          timestamp: '2026-12-21T10:00:00.000Z',
        },
      ],
      totalTimeSeconds: 240,
    };

    const merged = mergeProgress(local, remote);
    expect(merged.totalTimeSeconds).toBe(5240);
  });

  it('takes the union of quizAttempts by id sorted newest-first', () => {
    const a1 = {
      id: 'q1',
      unitId: 'u1',
      topicId: 't1',
      score: 4,
      total: 5,
      timestamp: '2026-12-20T09:00:00.000Z',
    };
    const a2 = {
      id: 'q2',
      unitId: 'u1',
      topicId: 't2',
      score: 5,
      total: 5,
      timestamp: '2026-12-21T09:00:00.000Z',
    };

    const merged = mergeProgress(
      { ...emptyPersisted(), quizAttempts: [a1] },
      { ...emptyPersisted(), quizAttempts: [a1, a2] },
    );
    expect(merged.quizAttempts.map((q) => q.id)).toEqual(['q2', 'q1']);
  });
});

describe('mergeSettings', () => {
  it('picks whichever settings snapshot has the latest updatedAt timestamp', () => {
    const local = {
      settings: { theme: 'dark' as const, timerExpanded: false },
      updatedAt: 1000,
    };
    const remote = {
      settings: { theme: 'light' as const, timerExpanded: true },
      updatedAt: 2000,
    };
    expect(mergeSettings(local, remote)).toEqual(remote);
    expect(mergeSettings(remote, local)).toEqual(remote);
  });

  it('keeps local settings when timestamps tie', () => {
    const local = {
      settings: { theme: 'dark' as const, timerExpanded: true },
      updatedAt: 5000,
    };
    const remote = {
      settings: { theme: 'light' as const, timerExpanded: false },
      updatedAt: 5000,
    };
    expect(mergeSettings(local, remote)).toEqual(local);
  });
});

describe('CloudUserDoc serialization', () => {
  it('round-trips and sanitizes corrupt remote payloads safely', () => {
    const built = buildCloudUserDoc({
      email: 'alex@example.com',
      displayName: 'Alex Taylor',
      progress: emptyPersisted(),
      settings: { theme: 'light', timerExpanded: true },
      settingsUpdatedAt: 12345,
      now: 99999,
    });
    expect(built.version).toBe(PERSIST_VERSION);
    expect(parseCloudUserDoc(built)).toEqual(built);

    const parsedCorrupt = parseCloudUserDoc({
      email: 'alex@example.com',
      displayName: 42,
      progress: { totalTimeSeconds: -10, unitCompletions: { u1: { t1: true, bad: 'yes' } } },
      settings: { theme: 'neon', timerExpanded: 'no', updatedAt: 'bad' },
    });
    expect(parsedCorrupt?.displayName).toBe('');
    expect(parsedCorrupt?.progress.totalTimeSeconds).toBe(0);
    expect(parsedCorrupt?.progress.unitCompletions).toEqual({ u1: { t1: true } });
    expect(parsedCorrupt?.settings).toEqual({ theme: null, timerExpanded: false, updatedAt: 0 });
    expect(parseCloudUserDoc(null)).toBeNull();
  });
});
