import { addDoc, collection } from 'firebase/firestore';
import { getFirebaseClient, isFirebaseConfigured } from '@/lib/firebase';
import type { SuggestionPlatform } from '@/types/product';

const RATE_LIMIT_KEY = 'gloss_last_suggestion_ts';
const COOLDOWN_MS = 60_000;

export function validateSuggestionUrl(
  rawUrl: string,
  platform: SuggestionPlatform
): { valid: boolean; normalizedUrl?: string; error?: string } {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return { valid: false, error: 'Please enter a product link.' };
  }
  if (trimmed.length > 500) {
    return { valid: false, error: 'Link must be under 500 characters.' };
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { valid: false, error: 'Please enter a valid URL starting with https://.' };
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    return { valid: false, error: 'Only http:// or https:// links are allowed.' };
  }

  if (platform === 'amazon') {
    const host = parsed.hostname.toLowerCase();
    const allowedHosts = ['amazon.com', 'www.amazon.com', 'amzn.to', 'www.amzn.to', 'a.co', 'www.a.co'];
    if (!allowedHosts.includes(host)) {
      return {
        valid: false,
        error: 'For Amazon suggestions, only amazon.com, amzn.to, or a.co links are accepted.',
      };
    }
  }

  return { valid: true, normalizedUrl: parsed.toString() };
}

export function getRemainingCooldownSeconds(): number {
  if (typeof window === 'undefined') return 0;
  const last = Number(localStorage.getItem(RATE_LIMIT_KEY) || '0');
  const diff = Date.now() - last;
  if (diff < COOLDOWN_MS) {
    return Math.ceil((COOLDOWN_MS - diff) / 1000);
  }
  return 0;
}

export async function submitProductSuggestion(
  rawUrl: string,
  platform: SuggestionPlatform
): Promise<{ ok: boolean; error?: string }> {
  const remaining = getRemainingCooldownSeconds();
  if (remaining > 0) {
    return { ok: false, error: `Please wait ${remaining}s before submitting another suggestion.` };
  }

  const check = validateSuggestionUrl(rawUrl, platform);
  if (!check.valid || !check.normalizedUrl) {
    return { ok: false, error: check.error };
  }

  const payload = {
    url: check.normalizedUrl,
    platform,
    status: 'new' as const,
    createdAt: new Date().toISOString(),
  };

  if (isFirebaseConfigured) {
    const { db } = getFirebaseClient();
    if (!db) {
      return { ok: false, error: 'Database unavailable. Please try again later.' };
    }
    await addDoc(collection(db, 'suggestions'), payload);
  } else {
    // Local preview fallback when Firebase env vars are not yet configured
    const existing = JSON.parse(localStorage.getItem('gloss_demo_suggestions') || '[]');
    existing.unshift({ id: `demo-${Date.now()}`, ...payload });
    localStorage.setItem('gloss_demo_suggestions', JSON.stringify(existing));
  }

  localStorage.setItem(RATE_LIMIT_KEY, String(Date.now()));
  return { ok: true };
}
