import React from 'react';
import BrandMark from './BrandMark';
import type { Theme } from '../stores/settings';
import type { AccountBackend, AccountUser } from '../stores/accountBackend';
import {
  formatAuthError,
  validatePasswordReset,
  validateSignIn,
  validateSignUp,
} from '../stores/authValidation';
import { useDialogFocus } from '../hooks/useDialogFocus';

export type AuthFormMode = 'signin' | 'signup' | 'reset';

export interface AuthScreenProps {
  backend: AccountBackend;
  initialMode?: AuthFormMode;
  isOverlay?: boolean;
  theme?: Theme;
  onToggleTheme?: () => void;
  onAuthenticated: (user: AccountUser) => void;
  onContinueOffline: () => void;
  onClose?: () => void;
}

const AuthScreen: React.FC<AuthScreenProps> = ({
  backend,
  initialMode = 'signin',
  isOverlay = false,
  theme = 'dark',
  onToggleTheme,
  onAuthenticated,
  onContinueOffline,
  onClose,
}) => {
  const [mode, setMode] = React.useState<AuthFormMode>(initialMode);
  const [displayName, setDisplayName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [confirmPassword, setConfirmPassword] = React.useState('');
  const [fieldErrors, setFieldErrors] = React.useState<{
    displayName?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
  }>({});
  const [formError, setFormError] = React.useState<string | null>(null);
  const [statusMessage, setStatusMessage] = React.useState<string | null>(null);
  const [submitting, setSubmitting] = React.useState(false);

  const dialogRef = React.useRef<HTMLDivElement>(null);
  useDialogFocus(dialogRef, isOverlay && onClose ? onClose : () => {}, {
    initialFocus: 'dialog',
  });

  const switchMode = (next: AuthFormMode) => {
    setMode(next);
    setFieldErrors({});
    setFormError(null);
    setStatusMessage(null);
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setFormError(null);
    setStatusMessage(null);

    if (mode === 'signup') {
      const check = validateSignUp({ displayName, email, password, confirmPassword });
      setFieldErrors(check.errors);
      if (!check.valid) return;
      if (!backend.configured) {
        setFormError(
          'Online accounts are not configured in this build yet. Use Continue offline below.',
        );
        return;
      }
      setSubmitting(true);
      try {
        const user = await backend.signUp(email, password, displayName);
        onAuthenticated(user);
      } catch (err) {
        setFormError(formatAuthError(err));
      } finally {
        setSubmitting(false);
      }
      return;
    }

    if (mode === 'signin') {
      const check = validateSignIn({ email, password });
      setFieldErrors(check.errors);
      if (!check.valid) return;
      if (!backend.configured) {
        setFormError(
          'Online accounts are not configured in this build yet. Use Continue offline below.',
        );
        return;
      }
      setSubmitting(true);
      try {
        const user = await backend.signIn(email, password);
        onAuthenticated(user);
      } catch (err) {
        setFormError(formatAuthError(err));
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // Forgot password
    const check = validatePasswordReset(email);
    setFieldErrors(check.errors);
    if (!check.valid) return;
    if (!backend.configured) {
      setFormError(
        'Online accounts are not configured in this build yet. Use Continue offline below.',
      );
      return;
    }
    setSubmitting(true);
    try {
      await backend.sendPasswordReset(email);
      setStatusMessage(
        `Password reset email sent to ${email.trim()}. Check your inbox (and spam folder), then sign in.`,
      );
    } catch (err) {
      setFormError(formatAuthError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const card = (
    <div
      className="terminal-card auth-card"
      onClick={(event) => event.stopPropagation()}
    >
      <div className="auth-card-top">
        <div className="auth-brand">
          <BrandMark size="1.5em" />
          <div className="auth-brand-text">
            <h1 id="auth-screen-title" className="auth-title">
              ElectroTech Terminal
            </h1>
            <p className="auth-subtitle">
              Certificate II in Electrotechnology Prep Terminal — by CRUCIBLE
            </p>
          </div>
          <BrandMark size="1.5em" />
        </div>
        <div className="auth-top-actions">
          {onToggleTheme && !isOverlay && (
            <button
              type="button"
              className="terminal-btn theme-toggle"
              aria-pressed={theme === 'light'}
              onClick={onToggleTheme}
            >
              <span aria-hidden="true">{theme === 'light' ? '☀' : '☾'}</span>{' '}
              <span>Light theme</span>
            </button>
          )}
          {isOverlay && onClose && (
            <button
              type="button"
              className="terminal-btn"
              onClick={onClose}
              aria-label="Close sign-in dialog"
            >
              Close
            </button>
          )}
        </div>
      </div>

      <p className="auth-lead">
        Sign in or create a free account to sync your study progress across devices, or continue
        offline with local-only progress.
      </p>

      {!backend.configured && (
        <div className="auth-notice amber" role="status">
          Online sync is not configured in this build yet. You can still use the full app offline
          — click <strong>Continue offline</strong> below.
        </div>
      )}

      {mode !== 'reset' && (
        <div className="auth-mode-tabs" role="tablist" aria-label="Account mode">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'signin'}
            className={`auth-mode-tab${mode === 'signin' ? ' active' : ''}`}
            onClick={() => switchMode('signin')}
          >
            Sign in
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'signup'}
            className={`auth-mode-tab${mode === 'signup' ? ' active' : ''}`}
            onClick={() => switchMode('signup')}
          >
            Create account
          </button>
        </div>
      )}

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        {mode === 'reset' && (
          <div className="auth-reset-heading">
            <strong>Reset your password</strong>
            <span className="auth-hint">
              Enter your account email and we will send you a password reset link.
            </span>
          </div>
        )}

        {mode === 'signup' && (
          <div className="auth-field">
            <label htmlFor="auth-display-name" className="auth-label">
              Display name
            </label>
            <input
              id="auth-display-name"
              name="displayName"
              type="text"
              autoComplete="name"
              className="auth-input"
              placeholder="e.g. Alex Taylor"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              aria-invalid={Boolean(fieldErrors.displayName)}
              aria-describedby={fieldErrors.displayName ? 'auth-display-name-err' : undefined}
              disabled={submitting}
            />
            {fieldErrors.displayName && (
              <p id="auth-display-name-err" className="auth-field-error" role="alert">
                {fieldErrors.displayName}
              </p>
            )}
          </div>
        )}

        <div className="auth-field">
          <label htmlFor="auth-email" className="auth-label">
            Email address
          </label>
          <input
            id="auth-email"
            name="email"
            type="email"
            autoComplete="email"
            className="auth-input"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? 'auth-email-err' : undefined}
            disabled={submitting}
          />
          {fieldErrors.email && (
            <p id="auth-email-err" className="auth-field-error" role="alert">
              {fieldErrors.email}
            </p>
          )}
        </div>

        {mode !== 'reset' && (
          <div className="auth-field">
            <label htmlFor="auth-password" className="auth-label">
              Password
            </label>
            <input
              id="auth-password"
              name="password"
              type="password"
              autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
              className="auth-input"
              placeholder={mode === 'signup' ? 'At least 6 characters' : 'Enter your password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              aria-invalid={Boolean(fieldErrors.password)}
              aria-describedby={fieldErrors.password ? 'auth-password-err' : undefined}
              disabled={submitting}
            />
            {fieldErrors.password && (
              <p id="auth-password-err" className="auth-field-error" role="alert">
                {fieldErrors.password}
              </p>
            )}
          </div>
        )}

        {mode === 'signup' && (
          <div className="auth-field">
            <label htmlFor="auth-confirm-password" className="auth-label">
              Confirm password
            </label>
            <input
              id="auth-confirm-password"
              name="confirmPassword"
              type="password"
              autoComplete="new-password"
              className="auth-input"
              placeholder="Re-enter your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              aria-invalid={Boolean(fieldErrors.confirmPassword)}
              aria-describedby={
                fieldErrors.confirmPassword ? 'auth-confirm-password-err' : undefined
              }
              disabled={submitting}
            />
            {fieldErrors.confirmPassword && (
              <p id="auth-confirm-password-err" className="auth-field-error" role="alert">
                {fieldErrors.confirmPassword}
              </p>
            )}
          </div>
        )}

        {formError && (
          <div className="auth-notice error" role="alert">
            {formError}
          </div>
        )}

        {statusMessage && (
          <div className="auth-notice ok" role="status">
            {statusMessage}
          </div>
        )}

        <div className="auth-actions">
          <button
            type="submit"
            className="terminal-btn auth-submit-btn"
            disabled={submitting}
          >
            {submitting
              ? 'Working…'
              : mode === 'signup'
                ? 'Create account'
                : mode === 'signin'
                  ? 'Sign in'
                  : 'Send reset email'}
          </button>

          {mode === 'signin' && (
            <button
              type="button"
              className="auth-link-btn"
              onClick={() => switchMode('reset')}
              disabled={submitting}
            >
              Forgot password?
            </button>
          )}

          {mode === 'reset' && (
            <button
              type="button"
              className="auth-link-btn"
              onClick={() => switchMode('signin')}
              disabled={submitting}
            >
              Back to sign in
            </button>
          )}
        </div>
      </form>

      <div className="auth-divider">
        <span>or</span>
      </div>

      <div className="auth-offline-box">
        <button
          type="button"
          className="terminal-btn amber auth-offline-btn"
          onClick={onContinueOffline}
          disabled={submitting}
        >
          Continue offline
        </button>
        <p className="auth-hint">
          No account or internet required. Your progress is saved locally on this device.
        </p>
      </div>

      <aside className="auth-privacy" aria-label="Privacy note">
        <strong>Privacy:</strong> Online accounts store only your email address, display name,
        study progress, and theme/timer settings in Firebase so they sync across your devices. You
        can delete your account and cloud data anytime from <strong>Account → Delete my account</strong>.
      </aside>
    </div>
  );

  if (isOverlay) {
    return (
      <div
        className="modal-backdrop"
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-screen-title"
        tabIndex={-1}
        ref={dialogRef}
        onClick={onClose}
      >
        {card}
      </div>
    );
  }

  return (
    <div className="auth-page" data-testid="auth-screen">
      {card}
    </div>
  );
};

export default AuthScreen;
