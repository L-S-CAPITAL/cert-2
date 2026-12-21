import React from 'react';

interface VerifyEmailBannerProps {
  email: string;
  onResend: () => Promise<void>;
  onRefresh: () => Promise<void>;
  onDismiss: () => void;
}

const VerifyEmailBanner: React.FC<VerifyEmailBannerProps> = ({
  email,
  onResend,
  onRefresh,
  onDismiss,
}) => {
  const [busy, setBusy] = React.useState(false);
  const [feedback, setFeedback] = React.useState<string | null>(null);

  const handleResend = async () => {
    setBusy(true);
    setFeedback(null);
    try {
      await onResend();
      setFeedback('Verification email sent — check your inbox.');
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : 'Could not send verification email.');
    } finally {
      setBusy(false);
    }
  };

  const handleRefresh = async () => {
    setBusy(true);
    setFeedback(null);
    try {
      await onRefresh();
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : 'Could not refresh verification status.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="verify-banner" role="status" aria-live="polite">
      <div className="verify-banner-text">
        <span className="verify-badge">VERIFY EMAIL</span>
        <span>
          Please verify <strong>{email}</strong> using the link we emailed you.
        </span>
        {feedback && <span className="verify-feedback">{feedback}</span>}
      </div>
      <div className="verify-banner-actions">
        <button
          type="button"
          className="terminal-btn amber"
          onClick={handleResend}
          disabled={busy}
        >
          Resend email
        </button>
        <button
          type="button"
          className="terminal-btn"
          onClick={handleRefresh}
          disabled={busy}
        >
          I&apos;ve verified
        </button>
        <button
          type="button"
          className="auth-link-btn"
          onClick={onDismiss}
          aria-label="Dismiss email verification reminder"
        >
          Dismiss
        </button>
      </div>
    </div>
  );
};

export default VerifyEmailBanner;
