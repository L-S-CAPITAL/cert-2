import { FirebaseApp, getApps, initializeApp } from 'firebase/app';
import {
  Auth,
  browserLocalPersistence,
  getAuth,
  indexedDBLocalPersistence,
  initializeAuth,
} from 'firebase/auth';
import { Firestore, getFirestore, initializeFirestore } from 'firebase/firestore';
import { getFirebaseConfig, isFirebaseConfigured } from './config';

export interface FirebaseServices {
  app: FirebaseApp;
  auth: Auth;
  db: Firestore;
}

let cached: FirebaseServices | null = null;

/**
 * Lazily initialize the Firebase Web SDK (Email/Password Auth + Firestore).
 * Returns null when no Firebase web config has been provided so the app
 * continues working offline without errors.
 */
export function getFirebaseServices(): FirebaseServices | null {
  if (cached) return cached;
  const config = getFirebaseConfig();
  if (!isFirebaseConfigured(config)) return null;

  const existing = getApps();
  const app = existing.length > 0 ? existing[0] : initializeApp(config);

  let auth: Auth;
  try {
    // Email/password only (no popup OAuth). Explicit persistence works reliably
    // under Electron's file:// origin as well as http://localhost in dev.
    auth = initializeAuth(app, {
      persistence: [indexedDBLocalPersistence, browserLocalPersistence],
    });
  } catch {
    auth = getAuth(app);
  }

  let db: Firestore;
  try {
    // Auto-detect long polling avoids stalls in Electron / strict networks.
    db = initializeFirestore(app, {
      experimentalAutoDetectLongPolling: true,
    });
  } catch {
    db = getFirestore(app);
  }

  cached = { app, auth, db };
  return cached;
}
