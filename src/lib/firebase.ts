import { getApps, initializeApp, type FirebaseApp } from "firebase/app";
import { getFirestore, type Firestore } from "firebase/firestore/lite";

function cleanEnv(value: string | undefined): string | undefined {
  const trimmed = value?.trim();
  if (!trimmed) return undefined;
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1).trim() || undefined;
  }
  return trimmed;
}

function getServerFirebaseApp(): FirebaseApp {
  if (typeof window !== "undefined") {
    throw new Error("Firebase server module cannot be imported in client code.");
  }

  const apiKey = cleanEnv(process.env.FIREBASE_API_KEY);
  const projectId = cleanEnv(process.env.FIREBASE_PROJECT_ID);

  if (!apiKey || !projectId) {
    const missing = [!apiKey && "FIREBASE_API_KEY", !projectId && "FIREBASE_PROJECT_ID"]
      .filter(Boolean)
      .join(", ");
    throw new Error(`Missing required server Firebase environment variables: ${missing}`);
  }

  const authDomain = cleanEnv(process.env.FIREBASE_AUTH_DOMAIN);
  const storageBucket = cleanEnv(process.env.FIREBASE_STORAGE_BUCKET);
  const messagingSenderId = cleanEnv(process.env.FIREBASE_MESSAGING_SENDER_ID);
  const appId = cleanEnv(process.env.FIREBASE_APP_ID);
  const measurementId = cleanEnv(process.env.FIREBASE_MEASUREMENT_ID);

  const config = {
    apiKey,
    projectId,
    ...(authDomain ? { authDomain } : {}),
    ...(storageBucket ? { storageBucket } : {}),
    ...(messagingSenderId ? { messagingSenderId } : {}),
    ...(appId ? { appId } : {}),
    ...(measurementId ? { measurementId } : {}),
  };

  return getApps().length > 0 ? getApps()[0] : initializeApp(config);
}

export function getServerDb(): Firestore {
  const app = getServerFirebaseApp();
  const dbId = cleanEnv(process.env.FIREBASE_DATABASE_ID);
  return dbId ? getFirestore(app, dbId) : getFirestore(app);
}
