// src/services/auth.ts
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, User } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "./firebase";

export async function registerWithEmail(email: string, password: string, displayName?: string) {
  const res = await createUserWithEmailAndPassword(auth, email, password);
  const user: User = res.user;
  // Guardar perfil adicional en Firestore
  await setDoc(doc(db, "users", user.uid), {
    uid: user.uid,
    email: user.email,
    name: displayName || "",
    role: "user",
    createdAt: new Date(),
  });
  return user;
}

export async function loginWithEmail(email: string, password: string) {
  const res = await signInWithEmailAndPassword(auth, email, password);
  return res.user;
}

export async function logout() {
  await signOut(auth);
}
