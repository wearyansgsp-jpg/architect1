import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCCb4K2ifcylQpplKZ8phWS3BIYV8epktY",
  authDomain: "architect1-e86c3.firebaseapp.com",
  projectId: "architect1-e86c3",
  storageBucket: "architect1-e86c3.firebasestorage.app",
  messagingSenderId: "656832984006",
  appId: "1:656832984006:web:f575bc526ac4a4e3d438c7",
  measurementId: "G-32TCW85X01"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

// Error Handling Infrastructure (per Firebase Integration Skill guidelines)
export enum OperationType {
  CREATE = "create",
  UPDATE = "update",
  DELETE = "delete",
  LIST = "list",
  GET = "get",
  WRITE = "write"
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
  };
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous
    },
    operationType,
    path
  };
  console.error("Firestore Error Detailed Trace:", JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}
