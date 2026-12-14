import { getFirebaseClient, isFirebaseConfigured } from '@/lib/firebase';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';

const WISHLIST_KEY = 'gloss_wishlist';
const SKIP_KEY = 'gloss_wishlist_prompt_dismissed';
const INTERACTED_KEY = 'gloss_wishlist_interacted';

export function getLocalWishlist(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(WISHLIST_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((s): s is string => typeof s === 'string') : [];
  } catch {
    return [];
  }
}

export function setLocalWishlist(slugs: string[]): void {
  if (typeof window === 'undefined') return;
  const unique = Array.from(new Set(slugs));
  localStorage.setItem(WISHLIST_KEY, JSON.stringify(unique));
  window.dispatchEvent(new CustomEvent('gloss:wishlist-changed', { detail: { slugs: unique } }));
}

export function isInWishlist(slug: string): boolean {
  return getLocalWishlist().includes(slug);
}

export function hasDismissedPrompt(): boolean {
  if (typeof window === 'undefined') return true;
  return localStorage.getItem(SKIP_KEY) === '1';
}

export function dismissPrompt(): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(SKIP_KEY, '1');
  localStorage.setItem(INTERACTED_KEY, '1');
}

export function hasInteractedWithWishlist(): boolean {
  if (typeof window === 'undefined') return false;
  return localStorage.getItem(INTERACTED_KEY) === '1';
}

export function markWishlistInteracted(): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(INTERACTED_KEY, '1');
}

export async function toggleWishlistItem(slug: string): Promise<{ added: boolean; shouldPromptLogin: boolean }> {
  const current = getLocalWishlist();
  const exists = current.includes(slug);
  const next = exists ? current.filter((s) => s !== slug) : [...current, slug];
  setLocalWishlist(next);

  const firstInteraction = !hasInteractedWithWishlist();
  markWishlistInteracted();

  const { auth, db } = getFirebaseClient();
  const user = auth?.currentUser;

  if (user && db) {
    try {
      await setDoc(doc(db, 'users', user.uid), { wishlist: next, updatedAt: new Date().toISOString() }, { merge: true });
    } catch (err) {
      console.warn('Could not sync wishlist to Firestore:', err);
    }
  }

  const shouldPromptLogin = !exists && !user && !hasDismissedPrompt() && firstInteraction;
  return { added: !exists, shouldPromptLogin };
}

export async function syncWishlistWithFirestore(user: User): Promise<string[]> {
  const local = getLocalWishlist();
  const { db } = getFirebaseClient();
  if (!db) return local;

  try {
    const ref = doc(db, 'users', user.uid);
    const snap = await getDoc(ref);
    const remote: string[] = snap.exists() && Array.isArray(snap.data()?.wishlist) ? snap.data().wishlist : [];
    const merged = Array.from(new Set([...local, ...remote]));
    await setDoc(ref, { wishlist: merged, email: user.email || '', updatedAt: new Date().toISOString() }, { merge: true });
    setLocalWishlist(merged);
    return merged;
  } catch (err) {
    console.warn('Wishlist sync failed:', err);
    return local;
  }
}

export async function signInVisitorWithGoogle(): Promise<User | null> {
  if (!isFirebaseConfigured) {
    throw new Error('Firebase is not configured yet. Add your Firebase keys to .env to enable Google sign-in.');
  }
  const { auth, provider } = getFirebaseClient();
  if (!auth) return null;
  const result = await signInWithPopup(auth, provider);
  await syncWishlistWithFirestore(result.user);
  return result.user;
}

export async function signOutVisitor(): Promise<void> {
  const { auth } = getFirebaseClient();
  if (auth) await signOut(auth);
}

export function subscribeVisitorAuth(cb: (user: User | null) => void): () => void {
  const { auth } = getFirebaseClient();
  if (!auth) {
    cb(null);
    return () => {};
  }
  return onAuthStateChanged(auth, async (user) => {
    if (user) {
      await syncWishlistWithFirestore(user);
    }
    cb(user);
  });
}
