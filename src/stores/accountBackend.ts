import {
  EmailAuthProvider,
  User,
  createUserWithEmailAndPassword,
  deleteUser,
  onAuthStateChanged,
  reauthenticateWithCredential,
  reload,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { deleteDoc, doc, getDoc, onSnapshot, setDoc } from 'firebase/firestore';
import { getFirebaseServices } from '../firebase/client';
import { CloudUserDoc, parseCloudUserDoc } from './sync';

export interface AccountUser {
  uid: string;
  email: string;
  displayName: string;
  emailVerified: boolean;
}

export interface AccountBackend {
  readonly configured: boolean;
  onAuthStateChanged(callback: (user: AccountUser | null) => void): () => void;
  signUp(email: string, password: string, displayName: string): Promise<AccountUser>;
  signIn(email: string, password: string): Promise<AccountUser>;
  sendPasswordReset(email: string): Promise<void>;
  resendVerification(): Promise<void>;
  refreshUser(): Promise<AccountUser | null>;
  signOut(): Promise<void>;
  deleteAccount(currentPassword?: string): Promise<void>;
  fetchUserDoc(uid: string): Promise<CloudUserDoc | null>;
  saveUserDoc(uid: string, data: CloudUserDoc): Promise<void>;
  subscribeUserDoc(
    uid: string,
    onData: (doc: CloudUserDoc | null) => void,
    onError: (error: unknown) => void,
  ): () => void;
}

function toAccountUser(user: User): AccountUser {
  return {
    uid: user.uid,
    email: user.email ?? '',
    displayName: user.displayName ?? '',
    emailVerified: user.emailVerified,
  };
}

function notConfiguredError(): Error {
  return new Error(
    'Online accounts are not configured in this build yet. Use Continue offline, or add your Firebase web config.',
  );
}

export function createFirebaseAccountBackend(): AccountBackend {
  const services = getFirebaseServices();
  if (!services) {
    return {
      configured: false,
      onAuthStateChanged(callback) {
        callback(null);
        return () => {};
      },
      async signUp() {
        throw notConfiguredError();
      },
      async signIn() {
        throw notConfiguredError();
      },
      async sendPasswordReset() {
        throw notConfiguredError();
      },
      async resendVerification() {
        throw notConfiguredError();
      },
      async refreshUser() {
        return null;
      },
      async signOut() {},
      async deleteAccount() {
        throw notConfiguredError();
      },
      async fetchUserDoc() {
        return null;
      },
      async saveUserDoc() {},
      subscribeUserDoc() {
        return () => {};
      },
    };
  }

  const { auth, db } = services;

  return {
    configured: true,

    onAuthStateChanged(callback) {
      return onAuthStateChanged(auth, (user) => {
        callback(user ? toAccountUser(user) : null);
      });
    },

    async signUp(email, password, displayName) {
      const trimmedName = displayName.trim();
      const credential = await createUserWithEmailAndPassword(auth, email.trim(), password);
      if (trimmedName) {
        await updateProfile(credential.user, { displayName: trimmedName });
      }
      // Best-effort verification email; do not fail account creation if mail sending throttles.
      try {
        await sendEmailVerification(credential.user);
      } catch {
        // User can re-send from the verification banner or Account dialog.
      }
      return {
        ...toAccountUser(credential.user),
        displayName: trimmedName || credential.user.displayName || '',
      };
    },

    async signIn(email, password) {
      const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
      return toAccountUser(credential.user);
    },

    async sendPasswordReset(email) {
      await sendPasswordResetEmail(auth, email.trim());
    },

    async resendVerification() {
      const current = auth.currentUser;
      if (!current) throw new Error('You are not signed in.');
      await sendEmailVerification(current);
    },

    async refreshUser() {
      const current = auth.currentUser;
      if (!current) return null;
      await reload(current);
      return toAccountUser(current);
    },

    async signOut() {
      await signOut(auth);
    },

    async deleteAccount(currentPassword) {
      const current = auth.currentUser;
      if (!current) throw new Error('You are not signed in.');
      if (currentPassword && current.email) {
        const credential = EmailAuthProvider.credential(current.email, currentPassword);
        await reauthenticateWithCredential(current, credential);
      }
      // Delete Firestore data first while the user is still authenticated so
      // firestore.rules allows the owner delete.
      await deleteDoc(doc(db, 'users', current.uid));
      await deleteUser(current);
    },

    async fetchUserDoc(uid) {
      const snap = await getDoc(doc(db, 'users', uid));
      if (!snap.exists()) return null;
      return parseCloudUserDoc(snap.data());
    },

    async saveUserDoc(uid, data) {
      await setDoc(doc(db, 'users', uid), data);
    },

    subscribeUserDoc(uid, onData, onError) {
      return onSnapshot(
        doc(db, 'users', uid),
        (snap) => {
          onData(snap.exists() ? parseCloudUserDoc(snap.data()) : null);
        },
        onError,
      );
    },
  };
}
