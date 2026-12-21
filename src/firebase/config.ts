export interface FirebaseWebConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
}

/**
 * Public Firebase web app configuration.
 *
 * Firebase web config values are public identifiers (not secrets); access to
 * user data is enforced server-side by firestore.rules. You can either:
 *   1. Paste your project's web config values directly below and commit, OR
 *   2. Provide VITE_FIREBASE_* variables in .env.local (see .env.example) or
 *      in CI build environment variables.
 *
 * NEVER place service-account keys or admin credentials in this file.
 */
export const DEFAULT_FIREBASE_CONFIG: FirebaseWebConfig = {
  apiKey: 'AIzaSyCjIPgZaRYn_fZnAiG0-ZNaiHpQ1vaq8Bg',
  authDomain: 'electrotech-terminal.firebaseapp.com',
  projectId: 'electrotech-terminal',
  storageBucket: 'electrotech-terminal.firebasestorage.app',
  messagingSenderId: '218790320736',
  appId: '1:218790320736:web:60d6a2c45044bb1a6a8105',
};

function readEnv(key: keyof ImportMetaEnv): string {
  const value = import.meta.env?.[key];
  return typeof value === 'string' ? value.trim() : '';
}

export function getFirebaseConfig(): FirebaseWebConfig {
  return {
    apiKey: readEnv('VITE_FIREBASE_API_KEY') || DEFAULT_FIREBASE_CONFIG.apiKey,
    authDomain: readEnv('VITE_FIREBASE_AUTH_DOMAIN') || DEFAULT_FIREBASE_CONFIG.authDomain,
    projectId: readEnv('VITE_FIREBASE_PROJECT_ID') || DEFAULT_FIREBASE_CONFIG.projectId,
    storageBucket: readEnv('VITE_FIREBASE_STORAGE_BUCKET') || DEFAULT_FIREBASE_CONFIG.storageBucket,
    messagingSenderId:
      readEnv('VITE_FIREBASE_MESSAGING_SENDER_ID') || DEFAULT_FIREBASE_CONFIG.messagingSenderId,
    appId: readEnv('VITE_FIREBASE_APP_ID') || DEFAULT_FIREBASE_CONFIG.appId,
  };
}

export function isFirebaseConfigured(config: FirebaseWebConfig = getFirebaseConfig()): boolean {
  return Boolean(config.apiKey && config.authDomain && config.projectId && config.appId);
}
