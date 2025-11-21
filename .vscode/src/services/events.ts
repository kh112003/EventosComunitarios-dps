// src/services/events.ts
import { addDoc, arrayRemove, arrayUnion, collection, doc, getDoc, getDocs, orderBy, query, serverTimestamp, updateDoc } from "firebase/firestore";
import { db } from "./firebase";

export type EventItem = {
  id?: string;
  title: string;
  description: string;
  date: any; // Firestore Timestamp or ISO string
  location?: string;
  organizerId?: string;
  attendees?: string[]; 
  createdAt?: any;
};

const eventsCol = collection(db, "events");

export async function createEvent(event: EventItem) {
  const docRef = await addDoc(eventsCol, {
    ...event,
    attendees: event.attendees || [],
    createdAt: serverTimestamp(),
  });
  return docRef.id;
}

export async function listEvents(limit = 50) {
  // lista ordenada por fecha (si guardas date como timestamp)
  const q = query(eventsCol, orderBy("date"), );
  const snap = await getDocs(q);
  const items: EventItem[] = snap.docs.map((d) => ({ id: d.id, ...(d.data() as any) }));
  return items;
}

export async function getEventById(eventId: string) {
  const d = doc(db, "events", eventId);
  const snap = await getDoc(d);
  if (!snap.exists()) return null;
  return { id: snap.id, ...(snap.data() as any) } as EventItem;
}

export async function attendEvent(eventId: string, uid: string) {
  const d = doc(db, "events", eventId);
  await updateDoc(d, { attendees: arrayUnion(uid) });
}

export async function leaveEvent(eventId: string, uid: string) {
  const d = doc(db, "events", eventId);
  await updateDoc(d, { attendees: arrayRemove(uid) });
}
