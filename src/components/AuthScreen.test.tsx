import React, { act } from 'react';
import { createRoot, Root } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import AuthScreen from './AuthScreen';
import type { AccountBackend, AccountUser } from '../stores/accountBackend';

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean | undefined;
}

function makeMockBackend(overrides: Partial<AccountBackend> = {}): AccountBackend {
  return {
    configured: true,
    onAuthStateChanged: () => () => {},
    signUp: vi.fn(async (email, _pw, displayName): Promise<AccountUser> => ({
      uid: 'uid-1',
      email,
      displayName,
      emailVerified: false,
    })),
    signIn: vi.fn(async (email): Promise<AccountUser> => ({
      uid: 'uid-1',
      email,
      displayName: 'Alex Taylor',
      emailVerified: true,
    })),
    sendPasswordReset: vi.fn(async () => {}),
    resendVerification: vi.fn(async () => {}),
    refreshUser: vi.fn(async () => null),
    signOut: vi.fn(async () => {}),
    deleteAccount: vi.fn(async () => {}),
    fetchUserDoc: vi.fn(async () => null),
    saveUserDoc: vi.fn(async () => {}),
    subscribeUserDoc: () => () => {},
    ...overrides,
  };
}

function setInput(input: HTMLInputElement, value: string) {
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!;
  act(() => {
    setter.call(input, value);
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  });
}

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
  container = document.createElement('div');
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  document.body.innerHTML = '';
});

describe('AuthScreen', () => {
  it('shows validation errors on empty sign-in submit', async () => {
    const backend = makeMockBackend();
    act(() => {
      root.render(
        <AuthScreen
          backend={backend}
          onAuthenticated={vi.fn()}
          onContinueOffline={vi.fn()}
        />,
      );
    });

    const form = container.querySelector('form')!;
    await act(async () => {
      form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    });

    expect(container.textContent).toContain('Enter your email address.');
    expect(container.textContent).toContain('Enter your password.');
    expect(backend.signIn).not.toHaveBeenCalled();
  });

  it('creates an account with display name, email, password + confirm', async () => {
    const backend = makeMockBackend();
    const onAuthenticated = vi.fn();
    act(() => {
      root.render(
        <AuthScreen
          backend={backend}
          initialMode="signup"
          onAuthenticated={onAuthenticated}
          onContinueOffline={vi.fn()}
        />,
      );
    });

    setInput(container.querySelector('#auth-display-name')!, 'Alex Taylor');
    setInput(container.querySelector('#auth-email')!, 'alex@example.com');
    setInput(container.querySelector('#auth-password')!, 'secret123');
    setInput(container.querySelector('#auth-confirm-password')!, 'secret123');

    await act(async () => {
      container.querySelector('form')!.dispatchEvent(
        new Event('submit', { bubbles: true, cancelable: true }),
      );
    });

    expect(backend.signUp).toHaveBeenCalledWith('alex@example.com', 'secret123', 'Alex Taylor');
    expect(onAuthenticated).toHaveBeenCalledWith(
      expect.objectContaining({ uid: 'uid-1', displayName: 'Alex Taylor' }),
    );
  });

  it('shows friendly Firebase error messages when sign-in fails', async () => {
    const backend = makeMockBackend({
      signIn: vi.fn(async () => {
        throw { code: 'auth/invalid-credential' };
      }),
    });
    act(() => {
      root.render(
        <AuthScreen
          backend={backend}
          onAuthenticated={vi.fn()}
          onContinueOffline={vi.fn()}
        />,
      );
    });

    setInput(container.querySelector('#auth-email')!, 'alex@example.com');
    setInput(container.querySelector('#auth-password')!, 'wrongpass');

    await act(async () => {
      container.querySelector('form')!.dispatchEvent(
        new Event('submit', { bubbles: true, cancelable: true }),
      );
    });

    expect(container.textContent).toContain('Email or password is incorrect.');
  });

  it('sends a password reset email from Forgot password mode', async () => {
    const backend = makeMockBackend();
    act(() => {
      root.render(
        <AuthScreen
          backend={backend}
          onAuthenticated={vi.fn()}
          onContinueOffline={vi.fn()}
        />,
      );
    });

    const forgotBtn = Array.from(container.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('Forgot password'),
    )!;
    act(() => forgotBtn.click());

    setInput(container.querySelector('#auth-email')!, 'alex@example.com');
    await act(async () => {
      container.querySelector('form')!.dispatchEvent(
        new Event('submit', { bubbles: true, cancelable: true }),
      );
    });

    expect(backend.sendPasswordReset).toHaveBeenCalledWith('alex@example.com');
    expect(container.textContent).toContain('Password reset email sent to alex@example.com');
  });

  it('offers Continue offline and shows the privacy note', () => {
    const onContinueOffline = vi.fn();
    act(() => {
      root.render(
        <AuthScreen
          backend={makeMockBackend({ configured: false })}
          onAuthenticated={vi.fn()}
          onContinueOffline={onContinueOffline}
        />,
      );
    });

    expect(container.textContent).toContain('Online sync is not configured');
    expect(container.textContent).toContain('Privacy:');
    expect(container.textContent).toContain('Delete my account');

    const offlineBtn = container.querySelector<HTMLButtonElement>('.auth-offline-btn')!;
    act(() => offlineBtn.click());
    expect(onContinueOffline).toHaveBeenCalledTimes(1);
  });
});
