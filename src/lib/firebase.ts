import { getApps, initializeApp, type FirebaseApp } from "firebase/app";
import { getFirestore, type Firestore } from "firebase/firestore/lite";

function getServerFirebaseApp(): FirebaseApp {
  if (typeof window !== "undefined") {
    throw new Error("Firebase server module cannot be imported in client code.");
  }

  const config = {
    apiKey: process.env.FIREBASE_API_KEY,
    authDomain: process.env.FIREBASE_AUTH_DOMAIN,
    projectId: process.env.FIREBASE_PROJECT_ID,
    storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.FIREBASE_APP_ID,
    ...(process.env.FIREBASE_MEASUREMENT_ID ? { measurementId: process.env.FIREBASE_MEASUREMENT_ID } : {}),
  };

  if (
    !config.apiKey ||
    !config.authDomain ||
    !config.projectId ||
    !config.storageBucket ||
    !config.messagingSenderId ||
    !config.appId
  ) {
    throw new Error("Missing server Firebase environment variables.");
  }

  return getApps().length > 0 ? getApps()[0] : initializeApp(config);
}

export function getServerDb(): Firestore {
  const app = getServerFirebaseApp();
  const dbId = process.env.FIREBASE_DATABASE_ID?.trim();
  return dbId ? getFirestore(app, dbId) : getFirestore(app);
}
