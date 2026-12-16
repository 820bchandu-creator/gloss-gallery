import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  updateDoc,
} from 'firebase/firestore';
import { signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { ADMIN_EMAIL, getFirebaseClient, isFirebaseConfigured } from '@/lib/firebase';
import type { Product, Suggestion, SuggestionStatus } from '@/types/product';

export function isAuthorizedAdmin(email?: string | null): boolean {
  if (!email || !ADMIN_EMAIL) return false;
  return email.trim().toLowerCase() === ADMIN_EMAIL;
}

export async function signInAdmin(email: string, password: string) {
  if (!isFirebaseConfigured) {
    throw new Error('Firebase environment variables are not configured yet.');
  }
  const { auth } = getFirebaseClient();
  if (!auth) throw new Error('Firebase Auth unavailable.');
  const result = await signInWithEmailAndPassword(auth, email.trim(), password);
  if (!isAuthorizedAdmin(result.user.email)) {
    await signOut(auth);
    throw new Error(`Access denied for ${result.user.email}. Only ${ADMIN_EMAIL} is authorized.`);
  }
  return result.user;
}

export async function signOutAdmin() {
  const { auth } = getFirebaseClient();
  if (auth) await signOut(auth);
}

export async function fetchAllProductsAdmin(): Promise<Product[]> {
  const { db } = getFirebaseClient();
  if (!db) return [];
  const q = query(collection(db, 'products'), orderBy('dateAdded', 'desc'));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Product, 'id'>) }));
}

export async function saveProductAdmin(product: Omit<Product, 'id'>, id?: string): Promise<void> {
  const { db } = getFirebaseClient();
  if (!db) throw new Error('Firestore unavailable.');
  if (id) {
    await updateDoc(doc(db, 'products', id), product);
  } else {
    await addDoc(collection(db, 'products'), product);
  }
}

export async function toggleProductVisibilityAdmin(id: string, visible: boolean): Promise<void> {
  const { db } = getFirebaseClient();
  if (!db) throw new Error('Firestore unavailable.');
  await updateDoc(doc(db, 'products', id), { visible });
}

export async function deleteProductAdmin(id: string): Promise<void> {
  const { db } = getFirebaseClient();
  if (!db) throw new Error('Firestore unavailable.');
  await deleteDoc(doc(db, 'products', id));
}

export async function fetchSuggestionsAdmin(): Promise<Suggestion[]> {
  const { db } = getFirebaseClient();
  if (!db) return [];
  const q = query(collection(db, 'suggestions'), orderBy('createdAt', 'desc'));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Suggestion, 'id'>) }));
}

export async function updateSuggestionStatusAdmin(id: string, status: SuggestionStatus): Promise<void> {
  const { db } = getFirebaseClient();
  if (!db) throw new Error('Firestore unavailable.');
  await updateDoc(doc(db, 'suggestions', id), { status });
}

export async function triggerCloudflareDeploy(hookUrl: string): Promise<void> {
  if (!hookUrl) {
    throw new Error('No Cloudflare deploy hook URL configured.');
  }
  const res = await fetch(hookUrl, { method: 'POST' });
  if (!res.ok) {
    throw new Error(`Deploy hook returned HTTP ${res.status}`);
  }
}
