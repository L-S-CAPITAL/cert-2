import React from 'react';
import { useDialogFocus } from '../hooks/useDialogFocus';
import type { AccountUser } from '../stores/accountBackend';
import { formatAuthError, isRequiresRecentLoginError } from '../stores/authValidation';

export type SyncStatus = 'idle' | 'syncing' | 'synced' | 'offline' | 'error';

interface AccountModalProps {
  user: AccountUser;
  syncStatus: SyncStatus;
  lastSyncedAt: number | null;
  syncError: string | null;
  onSyncNow: () => Promise<void>;
  onResendVerification: () => Promise<void>;
  onRefreshUser: () => Promise<void>;
  onSignOut: () => Promise<void>;
  onDeleteAccount: (currentPassword?: string) => Promise<void>;
  onClose: () => void;
}

const SYNC_LABELS: Record<SyncStatus, string> = {
  idle: 'READY',
  syncing: 'SYNCING…',
  synced: 'SYNCED',
  offline: 'OFFLINE (SAVED LOCALLY)',
  error: 'SYNC ERROR',
};

const AccountModal: React.FC<AccountModalProps> = ({
  user,
  syncStatus,
  lastSyncedAt,
  syncError,
  onSyncNow,
  onResendVerification,
  onRefreshUser,
  onSignOut,
  onDeleteAccount,
  onClose,
}) => {
  const dialogRef = React.useRef<HTMLDivElement>(null);
  useDialogFocus(dialogRef, onClose, { initialFocus: 'dialog' });

  const [busy, setBusy] = React.useState(false);
  const [notice, setNotice] = React.useState<string | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = React.useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = React.useState('');
  const [needsReauth, setNeedsReauth] = React.useState(false);
  const [currentPassword, setCurrentPassword] = React.useState('');

  const lastSyncedLabel = lastSyncedAt
    ? new Date(lastSyncedAt).toLocaleTimeString('en-AU', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      })
    : 'Not yet synced';

  const runAction = async (fn: () => Promise<void>, successMessage?: string) => {
    setBusy(true);
    setNotice(null);
    setError(null);
    try {
      await fn();
      if (successMessage) setNotice(successMessage);
    } catch (err) {
      setError(formatAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (event: React.FormEvent) => {
    event.preventDefault();
    if (deleteConfirmText.trim().toUpperCase() !== 'DELETE') {
      setError('Type DELETE to confirm permanent account deletion.');
      return;
    }
    if (needsReauth && !currentPassword) {
      setError('Enter your current password to confirm deletion.');
      return;
    }
    setBusy(true);
    setError(null);
    setNotice(null);
    try {
      await onDeleteAccount(needsReauth ? currentPassword : undefined);
      onClose();
    } catch (err) {
      if (isRequiresRecentLoginError(err)) {
        setNeedsReauth(true);
      }
      setError(formatAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="account-modal-title"
      tabIndex={-1}
      ref={dialogRef}
      onClick={onClose}
    >
      <div
        className="terminal-card account-modal-card"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="terminal-section-title" id="account-modal-title">
          <span className="icon">ACCT</span>
          <span>Account &amp; Cloud Sync</span>
        </div>

        <dl className="account-details">
          <div>
            <dt>Display name</dt>
            <dd>{user.displayName || '—'}</dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>{user.email}</dd>
          </div>
          <div>
            <dt>Email verification</dt>
            <dd>
              <span className={`account-pill ${user.emailVerified ? 'ok' : 'amber'}`}>
                {user.emailVerified ? 'VERIFIED' : 'NOT VERIFIED'}
              </span>
              {!user.emailVerified && (
                <span className="account-inline-actions">
                  <button
                    type="button"
                    className="auth-link-btn"
                    disabled={busy}
                    onClick={() =>
                      runAction(onResendVerification, 'Verification email sent — check your inbox.')
                    }
                  >
                    Resend email
                  </button>
                  <button
                    type="button"
                    className="auth-link-btn"
                    disabled={busy}
                    onClick={() => runAction(onRefreshUser, 'Verification status refreshed.')}
                  >
                    Refresh
                  </button>
                </span>
              )}
            </dd>
          </div>
          <div>
            <dt>Sync status</dt>
            <dd>
              <span
                className={`account-pill ${
                  syncStatus === 'synced'
                    ? 'ok'
                    : syncStatus === 'error'
                      ? 'bad'
                      : 'amber'
                }`}
              >
                {SYNC_LABELS[syncStatus]}
              </span>{' '}
              <span className="auth-hint">({lastSyncedLabel})</span>
            </dd>
          </div>
        </dl>

        {syncError && (
          <div className="auth-notice error" role="alert">
            {syncError}
          </div>
        )}
        {error && (
          <div className="auth-notice error" role="alert">
            {error}
          </div>
        )}
        {notice && (
          <div className="auth-notice ok" role="status">
            {notice}
          </div>
        )}

        <div className="account-action-row">
          <button
            type="button"
            className="terminal-btn"
            disabled={busy || syncStatus === 'syncing'}
            onClick={() => runAction(onSyncNow, 'Progress synced.')}
          >
            Sync now
          </button>
          <button
            type="button"
            className="terminal-btn amber"
            disabled={busy}
            onClick={() => runAction(onSignOut)}
          >
            Sign out
          </button>
        </div>

        <section className="account-privacy-section">
          <h3>Privacy &amp; what we store</h3>
          <p>
            Your account stores only your email address, display name, study progress (completed
            topics, study sessions, quiz history) and display settings (theme and timer layout) in
            Firebase so they sync across devices. Your local copy stays on this device if you sign
            out.
          </p>
        </section>

        <section className="account-danger-section">
          <h3>Delete my account</h3>
          {!confirmDeleteOpen ? (
            <>
              <p>
                Permanently deletes your cloud progress document and your sign-in account. Local
                progress on this device is not erased unless you reset it separately.
              </p>
              <button
                type="button"
                className="terminal-btn danger"
                disabled={busy}
                onClick={() => {
                  setConfirmDeleteOpen(true);
                  setError(null);
                  setNotice(null);
                }}
              >
                Delete my account
              </button>
            </>
          ) : (
            <form className="auth-form" onSubmit={handleDelete} noValidate>
              <p>
                This permanently removes your cloud data and sign-in account and cannot be undone.
                Type <strong>DELETE</strong> to confirm.
              </p>
              <div className="auth-field">
                <label htmlFor="delete-confirm-input" className="auth-label">
                  Type DELETE to confirm
                </label>
                <input
                  id="delete-confirm-input"
                  type="text"
                  className="auth-input"
                  value={deleteConfirmText}
                  onChange={(e) => setDeleteConfirmText(e.target.value)}
                  disabled={busy}
                />
              </div>
              {needsReauth && (
                <div className="auth-field">
                  <label htmlFor="delete-password-input" className="auth-label">
                    Current password
                  </label>
                  <input
                    id="delete-password-input"
                    type="password"
                    autoComplete="current-password"
                    className="auth-input"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    disabled={busy}
                  />
                </div>
              )}
              <div className="account-action-row">
                <button type="submit" className="terminal-btn danger" disabled={busy}>
                  {busy ? 'Deleting…' : 'Permanently delete account'}
                </button>
                <button
                  type="button"
                  className="terminal-btn"
                  disabled={busy}
                  onClick={() => {
                    setConfirmDeleteOpen(false);
                    setDeleteConfirmText('');
                    setCurrentPassword('');
                    setNeedsReauth(false);
                    setError(null);
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </section>

        <div className="account-footer">
          <button type="button" className="terminal-btn" onClick={onClose} disabled={busy}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default AccountModal;
