export const ACCOUNT_MODE_KEY = 'electrotech-account-mode';
export const MIN_PASSWORD_LENGTH = 6;
export const MAX_DISPLAY_NAME_LENGTH = 60;

export interface ValidationResult {
  valid: boolean;
  errors: {
    displayName?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
  };
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmail(email: string): string | undefined {
  const trimmed = email.trim();
  if (!trimmed) return 'Enter your email address.';
  if (!EMAIL_RE.test(trimmed)) return 'Enter a valid email address (for example name@example.com).';
  if (trimmed.length > 320) return 'Email address is too long.';
  return undefined;
}

export function validateDisplayName(displayName: string): string | undefined {
  const trimmed = displayName.trim();
  if (!trimmed) return 'Enter a display name.';
  if (trimmed.length > MAX_DISPLAY_NAME_LENGTH) {
    return `Display name must be ${MAX_DISPLAY_NAME_LENGTH} characters or fewer.`;
  }
  return undefined;
}

export function validatePassword(password: string): string | undefined {
  if (!password) return 'Enter a password.';
  if (password.length < MIN_PASSWORD_LENGTH) {
    return `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`;
  }
  return undefined;
}

export function validateSignUp(fields: {
  displayName: string;
  email: string;
  password: string;
  confirmPassword: string;
}): ValidationResult {
  const errors: ValidationResult['errors'] = {};
  const nameErr = validateDisplayName(fields.displayName);
  if (nameErr) errors.displayName = nameErr;
  const emailErr = validateEmail(fields.email);
  if (emailErr) errors.email = emailErr;
  const passErr = validatePassword(fields.password);
  if (passErr) errors.password = passErr;
  if (!fields.confirmPassword) {
    errors.confirmPassword = 'Confirm your password.';
  } else if (fields.password !== fields.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match.';
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateSignIn(fields: { email: string; password: string }): ValidationResult {
  const errors: ValidationResult['errors'] = {};
  const emailErr = validateEmail(fields.email);
  if (emailErr) errors.email = emailErr;
  if (!fields.password) errors.password = 'Enter your password.';
  return { valid: Object.keys(errors).length === 0, errors };
}

export function validatePasswordReset(email: string): ValidationResult {
  const errors: ValidationResult['errors'] = {};
  const emailErr = validateEmail(email);
  if (emailErr) errors.email = emailErr;
  return { valid: Object.keys(errors).length === 0, errors };
}

function getErrorCode(error: unknown): string {
  if (error && typeof error === 'object' && 'code' in error) {
    const code = (error as { code?: unknown }).code;
    if (typeof code === 'string') return code;
  }
  return '';
}

export function isRequiresRecentLoginError(error: unknown): boolean {
  return getErrorCode(error) === 'auth/requires-recent-login';
}

export function formatAuthError(error: unknown): string {
  const code = getErrorCode(error);
  switch (code) {
    case 'auth/email-already-in-use':
      return 'An account with this email already exists. Try signing in instead.';
    case 'auth/invalid-email':
      return 'That email address is not valid.';
    case 'auth/weak-password':
      return 'Password is too weak. Use at least 6 characters.';
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Email or password is incorrect.';
    case 'auth/user-disabled':
      return 'This account has been disabled.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Wait a few minutes and try again.';
    case 'auth/network-request-failed':
      return 'Could not reach the server. Check your internet connection or continue offline.';
    case 'auth/requires-recent-login':
      return 'For security, enter your current password to confirm account deletion.';
    case 'auth/operation-not-allowed':
      return 'Email/password sign-in is not enabled on the Firebase project yet.';
    case 'permission-denied':
      return 'Cloud sync was denied by Firestore security rules.';
    case 'unavailable':
      return 'Cloud sync is temporarily unavailable. Your progress is still saved on this device.';
    default:
      if (error instanceof Error && error.message) {
        return error.message;
      }
      return 'Something went wrong. Try again or continue offline.';
  }
}
