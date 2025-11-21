// src/services/firebase.ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// REEMPLAZA con tus credenciales
const firebaseConfig = {
  apiKey: "<REPLACE_API_KEY>",
  authDomain: "<REPLACE_AUTH_DOMAIN>",
  projectId: "<REPLACE_PROJECT_ID>",
  storageBucket: "<REPLACE_STORAGE_BUCKET>",
  messagingSenderId: "<REPLACE_MSG_SENDER>",
  appId: "<REPLACE_APP_ID>",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;
