import { getFirebaseClient, isFirebaseConfigured } from '@/lib/firebase';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';

let cachedWishlist: string[] = [];

function notifyWishlistChanged(): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(
    new CustomEvent('gloss:wishlist-changed', { detail: { slugs: cachedWishlist } })
  );
}

export function getWishlist(): string[] {
  return cachedWishlist;
}

export function isInWishlist(slug: string): boolean {
  return cachedWishlist.includes(slug);
}

export async function loadWishlistFromFirestore(user: User): Promise<string[]> {
  const { db } = getFirebaseClient();
  if (!db) {
    cachedWishlist = [];
    notifyWishlistChanged();
    return cachedWishlist;
  }

  try {
    const ref = doc(db, 'users', user.uid);
    const snap = await getDoc(ref);
    const remote: string[] =
      snap.exists() && Array.isArray(snap.data()?.wishlist)
        ? snap.data().wishlist.filter((s: unknown): s is string => typeof s === 'string')
        : [];
    cachedWishlist = Array.from(new Set(remote));
    notifyWishlistChanged();
    return cachedWishlist;
  } catch (err) {
    console.warn('Could not load wishlist from Firestore:', err);
    return cachedWishlist;
  }
}

export async function toggleWishlistItem(
  slug: string
): Promise<{ saved: boolean; requiresAuth: boolean }> {
  const { auth, db } = getFirebaseClient();
  const user = auth?.currentUser;

  if (!user || !db) {
    return { saved: false, requiresAuth: true };
  }

  const exists = cachedWishlist.includes(slug);
  const next = exists ? cachedWishlist.filter((s) => s !== slug) : [...cachedWishlist, slug];
  cachedWishlist = next;
  notifyWishlistChanged();

  try {
    await setDoc(
      doc(db, 'users', user.uid),
      {
        wishlist: next,
        email: user.email || '',
        updatedAt: new Date().toISOString(),
      },
      { merge: true }
    );
  } catch (err) {
    console.warn('Could not update wishlist in Firestore:', err);
  }

  return { saved: !exists, requiresAuth: false };
}

export async function savePendingWishlistItem(slug: string | null): Promise<void> {
  if (!slug) return;
  if (!cachedWishlist.includes(slug)) {
    await toggleWishlistItem(slug);
  }
}

export async function signInVisitorWithGoogle(): Promise<User | null> {
  if (!isFirebaseConfigured) {
    throw new Error('Firebase is not configured yet.');
  }
  const { auth, provider } = getFirebaseClient();
  if (!auth) return null;
  const result = await signInWithPopup(auth, provider);
  await loadWishlistFromFirestore(result.user);
  return result.user;
}

export async function signInVisitorWithEmail(email: string, password: string): Promise<User | null> {
  if (!isFirebaseConfigured) {
    throw new Error('Firebase is not configured yet.');
  }
  const { auth } = getFirebaseClient();
  if (!auth) return null;
  const result = await signInWithEmailAndPassword(auth, email.trim(), password);
  await loadWishlistFromFirestore(result.user);
  return result.user;
}

export async function signUpVisitorWithEmail(email: string, password: string): Promise<User | null> {
  if (!isFirebaseConfigured) {
    throw new Error('Firebase is not configured yet.');
  }
  const { auth } = getFirebaseClient();
  if (!auth) return null;
  const result = await createUserWithEmailAndPassword(auth, email.trim(), password);
  await loadWishlistFromFirestore(result.user);
  return result.user;
}

export async function signOutVisitor(): Promise<void> {
  const { auth } = getFirebaseClient();
  cachedWishlist = [];
  notifyWishlistChanged();
  if (auth) await signOut(auth);
}

export function subscribeVisitorAuth(cb: (user: User | null) => void): () => void {
  const { auth } = getFirebaseClient();
  if (!auth) {
    cachedWishlist = [];
    notifyWishlistChanged();
    cb(null);
    return () => {};
  }
  return onAuthStateChanged(auth, async (user) => {
    if (user) {
      await loadWishlistFromFirestore(user);
    } else {
      cachedWishlist = [];
      notifyWishlistChanged();
    }
    cb(user);
  });
}
