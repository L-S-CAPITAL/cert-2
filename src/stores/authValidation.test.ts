import { describe, expect, it } from 'vitest';
import {
  formatAuthError,
  isRequiresRecentLoginError,
  validatePasswordReset,
  validateSignIn,
  validateSignUp,
} from './authValidation';

describe('authValidation', () => {
  it('validates sign-up fields and catches mismatches and short passwords', () => {
    const bad = validateSignUp({
      displayName: '   ',
      email: 'not-an-email',
      password: '123',
      confirmPassword: '456',
    });
    expect(bad.valid).toBe(false);
    expect(bad.errors.displayName).toContain('display name');
    expect(bad.errors.email).toContain('valid email');
    expect(bad.errors.password).toContain('at least 6');
    expect(bad.errors.confirmPassword).toContain('do not match');

    const ok = validateSignUp({
      displayName: 'Alex Taylor',
      email: 'alex@example.com',
      password: 'password123',
      confirmPassword: 'password123',
    });
    expect(ok.valid).toBe(true);
    expect(ok.errors).toEqual({});
  });

  it('validates sign-in and password reset forms', () => {
    expect(validateSignIn({ email: '', password: '' }).valid).toBe(false);
    expect(validateSignIn({ email: 'a@b.co', password: 'secret' }).valid).toBe(true);
    expect(validatePasswordReset('bad').valid).toBe(false);
    expect(validatePasswordReset('a@b.co').valid).toBe(true);
  });

  it('maps Firebase error codes to friendly messages', () => {
    expect(formatAuthError({ code: 'auth/email-already-in-use' })).toContain('already exists');
    expect(formatAuthError({ code: 'auth/invalid-credential' })).toContain('incorrect');
    expect(formatAuthError({ code: 'auth/network-request-failed' })).toContain('offline');
    expect(isRequiresRecentLoginError({ code: 'auth/requires-recent-login' })).toBe(true);
    expect(isRequiresRecentLoginError({ code: 'auth/wrong-password' })).toBe(false);
  });
});
