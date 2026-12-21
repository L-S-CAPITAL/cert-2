import React from 'react';
import { TabType } from './types';
import type { UnitFocusRequest } from './components/UnitPanel';
import TerminalHeader from './components/TerminalHeader';
import StatusBar from './components/StatusBar';
import Dashboard from './components/Dashboard';
import UnitPanel from './components/UnitPanel';
import SessionLog from './components/SessionLog';
import CourseOverview from './components/CourseOverview';
import ProgressPanel from './components/ProgressPanel';
import MathPanel from './components/MathPanel';
import AlgebraPanel from './components/AlgebraPanel';
import GeometryPanel from './components/GeometryPanel';
import BlueprintsPanel from './components/BlueprintsPanel';
import TimeTracker from './components/TimeTracker';
import HelpModal from './components/HelpModal';
import AuthScreen from './components/AuthScreen';
import AccountModal, { SyncStatus } from './components/AccountModal';
import VerifyEmailBanner from './components/VerifyEmailBanner';
import { ALL_UNITS, findTopic } from './data/course';
import { MATH_UNIT } from './data/math';
import { ALGEBRA_UNIT } from './data/algebra';
import { GEOMETRY_UNIT } from './data/geometry';
import { BLUEPRINT_UNIT } from './data/blueprints';
import { progressStore, useProgress } from './stores/progress';
import { toPersisted } from './stores/persist';
import { isUnitUnlocked } from './data/prerequisites';
import { shouldIgnoreShortcut } from './shortcuts';
import {
  Settings,
  applyTheme,
  browserStorage,
  loadSettings,
  resolveTheme,
  saveSettings,
  systemPrefersLight,
} from './stores/settings';
import { ACCOUNT_MODE_KEY, formatAuthError } from './stores/authValidation';
import {
  AccountBackend,
  AccountUser,
  createFirebaseAccountBackend,
} from './stores/accountBackend';
import {
  CloudUserDoc,
  buildCloudUserDoc,
  loadSettingsUpdatedAt,
  mergeProgress,
  mergeSettings,
  saveSettingsUpdatedAt,
  settingsEqual,
} from './stores/sync';

type NavGroup = 'Study' | 'Records';
type AccountMode = 'unselected' | 'offline' | 'online';

function loadAccountMode(): AccountMode {
  const storage = browserStorage();
  if (!storage) return 'unselected';
  try {
    const val = storage.getItem(ACCOUNT_MODE_KEY);
    if (val === 'offline' || val === 'online') return val;
  } catch {
    // ignore storage errors
  }
  return 'unselected';
}

function persistAccountMode(mode: AccountMode): void {
  const storage = browserStorage();
  if (!storage) return;
  try {
    if (mode === 'unselected') {
      if ('removeItem' in storage && typeof (storage as Storage).removeItem === 'function') {
        (storage as Storage).removeItem(ACCOUNT_MODE_KEY);
      }
    } else {
      storage.setItem(ACCOUNT_MODE_KEY, mode);
    }
  } catch {
    // ignore storage errors
  }
}

/**
 * Sections in sidebar order. `key` is the number shortcut (unchanged from the
 * old tab bar so muscle memory still works); `short` is the sidebar label and
 * `label` the full panel title.
 */
export const TABS: {
  id: TabType;
  label: string;
  short: string;
  icon: string;
  group: NavGroup;
  key: string;
}[] = [
  { id: 'dashboard', label: 'Dashboard', short: 'Dashboard', icon: 'DASH', group: 'Study', key: '1' },
  { id: 'units', label: 'Units', short: 'Units', icon: 'UNITS', group: 'Study', key: '2' },
  {
    id: 'math',
    label: 'Foundational Trade Mathematics',
    short: 'Trade maths',
    icon: 'MATH',
    group: 'Study',
    key: '5',
  },
  {
    id: 'algebra',
    label: 'Scientific Notation, Prefixes & Algebra',
    short: 'Notation & algebra',
    icon: 'ALG',
    group: 'Study',
    key: '6',
  },
  {
    id: 'geometry',
    label: 'Geometry, Physics & Hand Tools',
    short: 'Geometry & tools',
    icon: 'GEO',
    group: 'Study',
    key: '7',
  },
  {
    id: 'blueprints',
    label: 'Technical Documents & Blueprints',
    short: 'Drawings',
    icon: 'DWG',
    group: 'Study',
    key: '8',
  },
  { id: 'sessions', label: 'Session Log', short: 'Session log', icon: 'LOG', group: 'Records', key: '3' },
  {
    id: 'overview',
    label: 'Course Overview',
    short: 'Course overview',
    icon: 'INFO',
    group: 'Records',
    key: '4',
  },
  {
    id: 'progress',
    label: 'PROGRESS',
    short: 'PROGRESS',
    icon: 'PROG',
    group: 'Records',
    key: '9',
  },
];

const NAV_GROUPS: NavGroup[] = ['Study', 'Records'];

const TIMER_UNITS = [
  ...ALL_UNITS,
  MATH_UNIT,
  ALGEBRA_UNIT,
  GEOMETRY_UNIT,
  BLUEPRINT_UNIT,
];

interface AppProps {
  accountBackend?: AccountBackend;
}

const App: React.FC<AppProps> = ({ accountBackend }) => {
  const backend = React.useMemo(
    () => accountBackend ?? createFirebaseAccountBackend(),
    [accountBackend],
  );

  const [activeTab, setActiveTab] = React.useState<TabType>('dashboard');
  const [selectedUnitId, setSelectedUnitId] = React.useState<string | null>(null);
  const [expandedUnits, setExpandedUnits] = React.useState<Record<string, boolean>>({});
  const [helpOpen, setHelpOpen] = React.useState(false);
  // Set by the Dashboard ("Continue studying", unit table rows) to open a unit
  // and optionally one of its topics in the Units tab. `key` makes repeated
  // requests for the same unit fire again.
  const [focusRequest, setFocusRequest] = React.useState<UnitFocusRequest | null>(null);
  const progress = useProgress();
  const [settings, setSettings] = React.useState<Settings>(() => loadSettings());
  const settingsUpdatedAtRef = React.useRef<number>(loadSettingsUpdatedAt());
  const settingsRef = React.useRef<Settings>(settings);
  settingsRef.current = settings;

  const [prefersLight, setPrefersLight] = React.useState(systemPrefersLight);
  const theme = resolveTheme(settings.theme, prefersLight);
  const themeRef = React.useRef(theme);
  themeRef.current = theme;

  // Account & sync state
  const [accountMode, setAccountMode] = React.useState<AccountMode>(() => loadAccountMode());
  const [accountUser, setAccountUser] = React.useState<AccountUser | null>(null);
  const [authOverlayOpen, setAuthOverlayOpen] = React.useState(false);
  const [accountModalOpen, setAccountModalOpen] = React.useState(false);
  const [verifyDismissed, setVerifyDismissed] = React.useState(false);
  const [syncStatus, setSyncStatus] = React.useState<SyncStatus>('idle');
  const [lastSyncedAt, setLastSyncedAt] = React.useState<number | null>(null);
  const [syncError, setSyncError] = React.useState<string | null>(null);

  const lastSyncedFingerprintRef = React.useRef<string>('');
  const applyingRemoteRef = React.useRef(false);
  const syncTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  // Until the user picks a theme, follow the system setting live.
  React.useEffect(() => {
    if (typeof window.matchMedia !== 'function') return;
    const query = window.matchMedia('(prefers-color-scheme: light)');
    const onChange = () => setPrefersLight(query.matches);
    query.addEventListener?.('change', onChange);
    return () => query.removeEventListener?.('change', onChange);
  }, []);

  React.useEffect(() => applyTheme(theme), [theme]);
  React.useEffect(() => saveSettings(settings), [settings]);

  const updateSettings = React.useCallback((updater: (current: Settings) => Settings) => {
    const now = Date.now();
    settingsUpdatedAtRef.current = now;
    saveSettingsUpdatedAt(now);
    setSettings(updater);
  }, []);

  const toggleTheme = React.useCallback(() => {
    updateSettings((current) => ({
      ...current,
      theme: themeRef.current === 'light' ? 'dark' : 'light',
    }));
  }, [updateSettings]);

  const applyRemoteDoc = React.useCallback((remote: CloudUserDoc) => {
    const localProgress = toPersisted(progressStore.getState());
    const mergedProgress = mergeProgress(localProgress, remote.progress);
    const mergedSettingsSnap = mergeSettings(
      { settings: settingsRef.current, updatedAt: settingsUpdatedAtRef.current },
      { settings: remote.settings, updatedAt: remote.settings.updatedAt },
    );

    applyingRemoteRef.current = true;
    try {
      if (JSON.stringify(mergedProgress) !== JSON.stringify(localProgress)) {
        progressStore.replaceFromSync(mergedProgress);
      }
      if (!settingsEqual(mergedSettingsSnap.settings, settingsRef.current)) {
        settingsUpdatedAtRef.current = mergedSettingsSnap.updatedAt;
        saveSettingsUpdatedAt(mergedSettingsSnap.updatedAt);
        setSettings(mergedSettingsSnap.settings);
      }
    } finally {
      applyingRemoteRef.current = false;
    }

    return { mergedProgress, mergedSettingsSnap };
  }, []);

  const pushToCloud = React.useCallback(
    async (user: AccountUser, force = false) => {
      if (typeof navigator !== 'undefined' && navigator.onLine === false) {
        setSyncStatus('offline');
        return;
      }
      const docData = buildCloudUserDoc({
        email: user.email,
        displayName: user.displayName,
        progress: toPersisted(progressStore.getState()),
        settings: settingsRef.current,
        settingsUpdatedAt: settingsUpdatedAtRef.current,
      });
      const fingerprint = JSON.stringify({
        progress: docData.progress,
        settings: docData.settings,
        displayName: docData.displayName,
      });
      if (!force && fingerprint === lastSyncedFingerprintRef.current) {
        return;
      }
      setSyncStatus('syncing');
      setSyncError(null);
      try {
        await backend.saveUserDoc(user.uid, docData);
        lastSyncedFingerprintRef.current = fingerprint;
        setLastSyncedAt(Date.now());
        setSyncStatus('synced');
      } catch (err) {
        setSyncStatus(
          typeof navigator !== 'undefined' && navigator.onLine === false ? 'offline' : 'error',
        );
        setSyncError(formatAuthError(err));
      }
    },
    [backend],
  );

  const performFullSync = React.useCallback(
    async (user: AccountUser) => {
      if (typeof navigator !== 'undefined' && navigator.onLine === false) {
        setSyncStatus('offline');
        return;
      }
      setSyncStatus('syncing');
      setSyncError(null);
      try {
        const remote = await backend.fetchUserDoc(user.uid);
        if (remote) {
          applyRemoteDoc(remote);
        }
        await pushToCloud(user, true);
      } catch (err) {
        setSyncStatus(
          typeof navigator !== 'undefined' && navigator.onLine === false ? 'offline' : 'error',
        );
        setSyncError(formatAuthError(err));
      }
    },
    [applyRemoteDoc, backend, pushToCloud],
  );

  // Observe Firebase Auth state
  React.useEffect(() => {
    return backend.onAuthStateChanged((user) => {
      setAccountUser(user);
      if (user) {
        setAccountMode('online');
        persistAccountMode('online');
        setAuthOverlayOpen(false);
      } else {
        setSyncStatus('idle');
        setSyncError(null);
        lastSyncedFingerprintRef.current = '';
      }
    });
  }, [backend]);

  // Initial merge + live Firestore sync while signed in
  React.useEffect(() => {
    if (!accountUser) return;
    let cancelled = false;

    void performFullSync(accountUser);

    const unsubscribeSnapshot = backend.subscribeUserDoc(
      accountUser.uid,
      (remote) => {
        if (cancelled || !remote) return;
        const { mergedProgress, mergedSettingsSnap } = applyRemoteDoc(remote);
        const fingerprint = JSON.stringify({
          progress: mergedProgress,
          settings: {
            ...mergedSettingsSnap.settings,
            updatedAt: mergedSettingsSnap.updatedAt,
          },
          displayName: accountUser.displayName,
        });
        lastSyncedFingerprintRef.current = fingerprint;
        setLastSyncedAt(Date.now());
        setSyncStatus('synced');
        setSyncError(null);
      },
      (err) => {
        if (cancelled) return;
        setSyncStatus(
          typeof navigator !== 'undefined' && navigator.onLine === false ? 'offline' : 'error',
        );
        setSyncError(formatAuthError(err));
      },
    );

    const schedulePush = () => {
      if (cancelled || applyingRemoteRef.current) return;
      if (syncTimerRef.current) clearTimeout(syncTimerRef.current);
      syncTimerRef.current = setTimeout(() => {
        void pushToCloud(accountUser);
      }, 700);
    };

    const unsubscribeProgress = progressStore.subscribe(schedulePush);
    const onOnline = () => void performFullSync(accountUser);
    const onOffline = () => setSyncStatus('offline');
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);

    return () => {
      cancelled = true;
      unsubscribeSnapshot();
      unsubscribeProgress();
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
      if (syncTimerRef.current) {
        clearTimeout(syncTimerRef.current);
        syncTimerRef.current = null;
      }
    };
  }, [accountUser, applyRemoteDoc, backend, performFullSync, pushToCloud]);

  // Push display settings changes when signed in
  React.useEffect(() => {
    if (!accountUser || applyingRemoteRef.current) return;
    if (syncTimerRef.current) clearTimeout(syncTimerRef.current);
    syncTimerRef.current = setTimeout(() => {
      void pushToCloud(accountUser);
    }, 700);
  }, [accountUser, pushToCloud, settings]);

  const handleContinueOffline = () => {
    setAccountMode('offline');
    persistAccountMode('offline');
    setAuthOverlayOpen(false);
  };

  const handleAuthenticated = (user: AccountUser) => {
    setAccountUser(user);
    setAccountMode('online');
    persistAccountMode('online');
    setVerifyDismissed(false);
    setAuthOverlayOpen(false);
  };

  const handleSignOut = async () => {
    await backend.signOut();
    setAccountUser(null);
    setAccountModalOpen(false);
    setAccountMode('offline');
    persistAccountMode('offline');
  };

  const handleDeleteAccount = async (currentPassword?: string) => {
    await backend.deleteAccount(currentPassword);
    setAccountUser(null);
    setAccountModalOpen(false);
    setAccountMode('offline');
    persistAccountMode('offline');
  };

  const handleRefreshUser = async () => {
    const refreshed = await backend.refreshUser();
    if (refreshed) setAccountUser(refreshed);
  };

  // The timer panel is a compact bar while idle unless the user opened it;
  // it is always open while the timer runs.
  const timerRunning = progress.startTime !== null;
  const timerOpen = timerRunning || settings.timerExpanded;
  const toggleTimerPanel = () =>
    updateSettings((current) => ({ ...current, timerExpanded: !current.timerExpanded }));

  // A focus request is used once: forget it when leaving the Units tab so
  // coming back later does not jump to that unit / topic again.
  React.useEffect(() => {
    if (activeTab !== 'units') setFocusRequest(null);
  }, [activeTab]);

  React.useEffect(() => {
    const stop = () => progressStore.stopSession();
    window.addEventListener('beforeunload', stop);
    return () => window.removeEventListener('beforeunload', stop);
  }, []);

  React.useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      // Escape always closes open dialogs, even while other shortcuts are blocked.
      if (event.key === 'Escape') {
        setHelpOpen(false);
        setAccountModalOpen(false);
        setAuthOverlayOpen(false);
        return;
      }
      if (shouldIgnoreShortcut(event)) return;

      if (event.key === '?') {
        event.preventDefault();
        setHelpOpen(true);
        return;
      }
      const byKey = TABS.find((tab) => tab.key === event.key);
      if (byKey) setActiveTab(byKey.id);
      if (event.key === 't' || event.key === 'T') {
        event.preventDefault();
        toggleTheme();
        return;
      }
      if (event.key === 's' || event.key === 'S') {
        event.preventDefault();
        const state = progressStore.getState();
        if (state.startTime !== null) {
          progressStore.stopSession();
        } else if (selectedUnitId) {
          progressStore.startSession(selectedUnitId);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedUnitId, toggleTheme]);

  const tabRefs = React.useRef<Array<HTMLButtonElement | null>>([]);

  // WAI-ARIA tabs pattern, vertical (automatic activation): Down/Up move
  // between sections with wrap-around (Right/Left do the same, as they did
  // in the old horizontal tab bar), Home/End jump to the first/last section.
  // Only the active section is in the Tab order (roving tabindex).
  const onTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const current = TABS.findIndex((tab) => tab.id === activeTab);
    let next: number;
    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowRight':
        next = (current + 1) % TABS.length;
        break;
      case 'ArrowUp':
      case 'ArrowLeft':
        next = (current - 1 + TABS.length) % TABS.length;
        break;
      case 'Home':
        next = 0;
        break;
      case 'End':
        next = TABS.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    setActiveTab(TABS[next].id);
    tabRefs.current[next]?.focus();
  };

  const toggleUnit = (unitId: string) => {
    setExpandedUnits((prev) => ({
      ...prev,
      [unitId]: !prev[unitId],
    }));
  };

  /** Open a unit (and optionally a topic) in the Units tab. */
  const openUnit = (unitId: string, topicId: string | null = null) => {
    const unit = ALL_UNITS.find((candidate) => candidate.id === unitId);
    if (!unit) return;
    const unlocked = isUnitUnlocked(
      unit,
      ALL_UNITS,
      progressStore.getState().unitCompletions,
    );
    if (unlocked) {
      // Same effect as clicking the unit header: select it for the timer and
      // expand it. Locked units are only scrolled to (their lock notice shows).
      setSelectedUnitId(unitId);
      setExpandedUnits((prev) => ({ ...prev, [unitId]: true }));
    }
    setFocusRequest({ unitId, topicId: unlocked ? topicId : null, key: Date.now() });
    setActiveTab('units');
  };

  // First-launch sign-in / create account screen (with a clear "Continue offline" option).
  if (accountMode === 'unselected' && !accountUser) {
    return (
      <div className="terminal-app" data-block-shortcuts="true">
        <AuthScreen
          backend={backend}
          theme={theme}
          onToggleTheme={toggleTheme}
          onAuthenticated={handleAuthenticated}
          onContinueOffline={handleContinueOffline}
        />
      </div>
    );
  }

  const renderDashboard = () => (
    <Dashboard
      units={ALL_UNITS}
      selectedUnitId={selectedUnitId}
      onOpenUnit={openUnit}
    />
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return renderDashboard();
      case 'units':
        return (
          <UnitPanel
            units={ALL_UNITS}
            expandedUnits={expandedUnits}
            onToggleUnit={toggleUnit}
            onUnitSelect={setSelectedUnitId}
            selectedUnitId={selectedUnitId}
            focusRequest={focusRequest}
          />
        );
      case 'sessions':
        return <SessionLog />;
      case 'overview':
        return <CourseOverview />;
      case 'progress':
        return <ProgressPanel />;
      case 'math':
        return <MathPanel />;
      case 'algebra':
        return <AlgebraPanel />;
      case 'geometry':
        return <GeometryPanel />;
      case 'blueprints':
        return <BlueprintsPanel />;
      default:
        return renderDashboard();
    }
  };

  // While the timer runs, the header shows what is actually being timed
  // (progress.activeUnitId / activeTopicId), not whatever is selected now.
  const headerUnitId = timerRunning ? progress.activeUnitId : selectedUnitId;
  const headerUnit = headerUnitId
    ? TIMER_UNITS.find((u) => u.id === headerUnitId)
    : undefined;
  const headerTopic =
    timerRunning && progress.activeUnitId && progress.activeTopicId
      ? findTopic(progress.activeUnitId, progress.activeTopicId)
      : undefined;
  const headerMeta = headerUnit
    ? `${timerRunning ? 'ACTIVE' : 'SELECTED'}: ${headerUnit.code} - ${headerUnit.name}${
        headerTopic ? ` / ${headerTopic.title}` : ''
      }`
    : '';

  return (
    <div className="terminal-app">
      <TerminalHeader
        theme={theme}
        onToggleTheme={toggleTheme}
        accountUser={accountUser}
        syncStatus={syncStatus}
        onOpenAccount={() => setAccountModalOpen(true)}
        onOpenSignIn={() => setAuthOverlayOpen(true)}
      />

      {accountUser && !accountUser.emailVerified && !verifyDismissed && (
        <VerifyEmailBanner
          email={accountUser.email}
          onResend={() => backend.resendVerification()}
          onRefresh={handleRefreshUser}
          onDismiss={() => setVerifyDismissed(true)}
        />
      )}

      <div className="terminal-content">
        <nav className="sidebar" aria-label="Sections">
          <div
            className="sidebar-tabs"
            role="tablist"
            aria-orientation="vertical"
            aria-label="Sections"
          >
            {NAV_GROUPS.map((group) => (
              <React.Fragment key={group}>
                {/* Visual group heading; each tab names its group in its
                    description instead, since a tablist may only own tabs. */}
                <div className="sidebar-group" id={`nav-group-${group}`} role="presentation" aria-hidden="true">
                  {group}
                </div>
                {TABS.map((tab, index) =>
                  tab.group !== group ? null : (
                    <button
                      key={tab.id}
                      ref={(element) => {
                        tabRefs.current[index] = element;
                      }}
                      type="button"
                      role="tab"
                      id={`tab-${tab.id}`}
                      aria-selected={activeTab === tab.id}
                      aria-controls="main-panel"
                      aria-describedby={`nav-group-${group}`}
                      aria-keyshortcuts={tab.key}
                      tabIndex={activeTab === tab.id ? 0 : -1}
                      title={`${tab.label} (${tab.key})`}
                      className={`tab nav-tab ${activeTab === tab.id ? 'active' : ''}`}
                      onClick={() => setActiveTab(tab.id)}
                      onKeyDown={onTabKeyDown}
                    >
                      <span className="tab-icon" aria-hidden="true">
                        [{tab.icon}]
                      </span>
                      <span className="nav-label">{tab.short}</span>
                      <span className="nav-key" aria-hidden="true">
                        {tab.key}
                      </span>
                    </button>
                  ),
                )}
              </React.Fragment>
            ))}
          </div>
        </nav>

        <main
          className="terminal-window"
          id="main-panel"
          role="tabpanel"
          aria-labelledby={`tab-${activeTab}`}
        >
          <div className="terminal-window-header">
            <div className="window-title">
              <span className="icon">
                {TABS.find((t) => t.id === activeTab)?.icon ?? ''}
              </span>
              {TABS.find((t) => t.id === activeTab)?.label ?? ''} PANEL
            </div>
            {headerUnit && (
              // One line with an ellipsis when the window is narrow; the full
              // text stays available as a tooltip.
              <span className="window-meta" title={headerMeta}>
                {headerMeta}
              </span>
            )}
          </div>
          <div className="terminal-window-body">{renderTabContent()}</div>
        </main>

        <aside
          className={`terminal-window time-tracker-window${timerOpen ? '' : ' collapsed'}`}
          aria-label="Study timer"
        >
          <div className="terminal-window-header">
            <div className="window-title">
              <span className="icon">TIMER</span>
              <span className="timer-window-label">TIMER</span>
            </div>
            <button
              type="button"
              className="timer-toggle"
              aria-expanded={timerOpen}
              aria-controls="timer-panel"
              aria-label={timerOpen ? 'Hide study timer' : 'Show study timer'}
              title={
                timerRunning
                  ? 'The panel stays open while the timer runs'
                  : timerOpen
                    ? 'Hide study timer'
                    : 'Show study timer'
              }
              disabled={timerRunning}
              onClick={toggleTimerPanel}
            >
              <span aria-hidden="true">{timerOpen ? '▸' : '◂'}</span>
              {!timerOpen && (
                <span className="timer-toggle-text" aria-hidden="true">
                  Show timer
                </span>
              )}
            </button>
          </div>
          {/* Kept mounted while collapsed so its start / stop announcements
              and selected unit survive; hidden removes it from view and from
              the accessibility tree. */}
          <div className="terminal-window-body" id="timer-panel" hidden={!timerOpen}>
            <TimeTracker
              selectedUnitId={selectedUnitId}
              onUnitSelect={setSelectedUnitId}
              units={TIMER_UNITS}
            />
          </div>
        </aside>
      </div>

      <StatusBar />
      {helpOpen && <HelpModal onClose={() => setHelpOpen(false)} />}
      {authOverlayOpen && !accountUser && (
        <AuthScreen
          backend={backend}
          isOverlay
          theme={theme}
          onAuthenticated={handleAuthenticated}
          onContinueOffline={handleContinueOffline}
          onClose={() => setAuthOverlayOpen(false)}
        />
      )}
      {accountModalOpen && accountUser && (
        <AccountModal
          user={accountUser}
          syncStatus={syncStatus}
          lastSyncedAt={lastSyncedAt}
          syncError={syncError}
          onSyncNow={() => performFullSync(accountUser)}
          onResendVerification={() => backend.resendVerification()}
          onRefreshUser={handleRefreshUser}
          onSignOut={handleSignOut}
          onDeleteAccount={handleDeleteAccount}
          onClose={() => setAccountModalOpen(false)}
        />
      )}
    </div>
  );
};

export default App;
