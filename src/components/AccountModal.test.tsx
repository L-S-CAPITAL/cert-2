import React, { act } from 'react';
import { createRoot, Root } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import AccountModal from './AccountModal';

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean | undefined;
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

describe('AccountModal', () => {
  it('requires typing DELETE and handles re-authentication on account deletion', async () => {
    const onDeleteAccount = vi
      .fn()
      .mockRejectedValueOnce({ code: 'auth/requires-recent-login' })
      .mockResolvedValueOnce(undefined);
    const onClose = vi.fn();

    act(() => {
      root.render(
        <AccountModal
          user={{
            uid: 'u1',
            email: 'alex@example.com',
            displayName: 'Alex Taylor',
            emailVerified: false,
          }}
          syncStatus="synced"
          lastSyncedAt={Date.now()}
          syncError={null}
          onSyncNow={vi.fn(async () => {})}
          onResendVerification={vi.fn(async () => {})}
          onRefreshUser={vi.fn(async () => {})}
          onSignOut={vi.fn(async () => {})}
          onDeleteAccount={onDeleteAccount}
          onClose={onClose}
        />,
      );
    });

    expect(container.textContent).toContain('NOT VERIFIED');
    expect(container.textContent).toContain('Privacy & what we store');

    const deleteBtn = Array.from(container.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('Delete my account'),
    )!;
    act(() => deleteBtn.click());

    // Submitting without typing DELETE shows an error
    await act(async () => {
      container.querySelector('form')!.dispatchEvent(
        new Event('submit', { bubbles: true, cancelable: true }),
      );
    });
    expect(container.textContent).toContain('Type DELETE to confirm');
    expect(onDeleteAccount).not.toHaveBeenCalled();

    // Type DELETE -> triggers requires-recent-login -> reveals password field
    setInput(container.querySelector('#delete-confirm-input')!, 'DELETE');
    await act(async () => {
      container.querySelector('form')!.dispatchEvent(
        new Event('submit', { bubbles: true, cancelable: true }),
      );
    });
    expect(onDeleteAccount).toHaveBeenCalledWith(undefined);
    expect(container.querySelector('#delete-password-input')).not.toBeNull();

    // Enter password and submit again -> succeeds and closes
    setInput(container.querySelector('#delete-password-input')!, 'my-pass-123');
    await act(async () => {
      container.querySelector('form')!.dispatchEvent(
        new Event('submit', { bubbles: true, cancelable: true }),
      );
    });
    expect(onDeleteAccount).toHaveBeenLastCalledWith('my-pass-123');
    expect(onClose).toHaveBeenCalled();
  });
});
