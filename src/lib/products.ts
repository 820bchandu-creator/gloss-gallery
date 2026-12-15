import { DEMO_PRODUCTS } from '@/data/demoProducts';
import type { Product, ProductBadge, PriceTier } from '@/types/product';

interface FirestoreValue {
  stringValue?: string;
  booleanValue?: boolean;
  timestampValue?: string;
  integerValue?: string;
  doubleValue?: string;
  arrayValue?: { values?: FirestoreValue[] };
}

interface FirestoreDocument {
  name: string;
  fields?: Record<string, FirestoreValue>;
}

function readString(field?: FirestoreValue, fallback = ''): string {
  return field?.stringValue ?? fallback;
}

function readBool(field?: FirestoreValue, fallback = false): boolean {
  return field?.booleanValue ?? fallback;
}

function readStringArray(field?: FirestoreValue): string[] {
  const values = field?.arrayValue?.values;
  if (!Array.isArray(values)) return [];
  return values.map((v) => v.stringValue ?? '').filter(Boolean);
}

function parseFirestoreDoc(doc: FirestoreDocument): Product | null {
  const f = doc.fields;
  if (!f) return null;
  const id = doc.name.split('/').pop() || '';
  const slug = readString(f.slug);
  const title = readString(f.title);
  if (!slug || !title) return null;

  return {
    id,
    title,
    slug,
    category: readString(f.category, 'Home & Kitchen'),
    images: readStringArray(f.images),
    affiliateLink: readString(f.affiliateLink, '#'),
    description: readString(f.description),
    whyWePicked: readString(f.whyWePicked),
    pros: readStringArray(f.pros),
    cons: readStringArray(f.cons),
    badge: (readString(f.badge, 'none') as ProductBadge) || 'none',
    priceTier: (readString(f.priceTier, 'Mid') as PriceTier) || 'Mid',
    price: readString(f.price),
    rating: readString(f.rating),
    priceUpdatedAt: readString(f.priceUpdatedAt),
    ratingLabel: readString(f.ratingLabel),
    featured: readBool(f.featured, false),
    visible: readBool(f.visible, true),
    giftIdea: readBool(f.giftIdea, false),
    dateAdded: f.dateAdded?.timestampValue || readString(f.dateAdded) || new Date().toISOString(),
  };
}

let cachedProducts: Product[] | null = null;

export async function getVisibleProducts(): Promise<Product[]> {
  if (cachedProducts) return cachedProducts;

  const projectId = import.meta.env.PUBLIC_FIREBASE_PROJECT_ID || process.env.PUBLIC_FIREBASE_PROJECT_ID;
  if (!projectId) {
    cachedProducts = DEMO_PRODUCTS.filter((p) => p.visible);
    return cachedProducts;
  }

  try {
    const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/(default)/documents/products?pageSize=200`;
    const res = await fetch(url);
    if (!res.ok) {
      console.warn(`Firestore REST fetch returned ${res.status}; falling back to demo products.`);
      cachedProducts = DEMO_PRODUCTS.filter((p) => p.visible);
      return cachedProducts;
    }

    const data = (await res.json()) as { documents?: FirestoreDocument[] };
    const docs = data.documents || [];
    const parsed = docs
      .map(parseFirestoreDoc)
      .filter((p): p is Product => p !== null && p.visible)
      .sort((a, b) => new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime());

    cachedProducts = parsed;
    return cachedProducts;
  } catch (err) {
    console.warn('Firestore REST fetch failed; falling back to demo products.', err);
    cachedProducts = DEMO_PRODUCTS.filter((p) => p.visible);
    return cachedProducts;
  }
}

export function slugifyCategory(category: string): string {
  return category
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function getCategoriesFromProducts(products: Product[]): { name: string; slug: string; count: number; image: string }[] {
  const map = new Map<string, { count: number; image: string }>();
  for (const p of products) {
    const existing = map.get(p.category);
    if (existing) {
      existing.count += 1;
    } else {
      map.set(p.category, { count: 1, image: p.images[0] || '' });
    }
  }
  return Array.from(map.entries()).map(([name, info]) => ({
    name,
    slug: slugifyCategory(name),
    count: info.count,
    image: info.image,
  }));
}

export function formatPrice(raw?: string): string {
  const trimmed = (raw || '').trim();
  if (!trimmed) return '';
  return trimmed.startsWith('$') ? trimmed : `$${trimmed}`;
}

export function formatRating(raw?: string): string {
  const trimmed = (raw || '').trim();
  if (!trimmed) return '';
  if (trimmed.includes('★') || trimmed.includes('☆')) return trimmed;
  const match = trimmed.match(/^([0-9]+(?:\.[0-9]+)?)(.*)$/);
  if (match) {
    const rest = match[2].trim();
    return rest ? `${match[1]} ★ ${rest}` : `${match[1]} ★`;
  }
  return `${trimmed} ★`;
}

export function formatUpdatedDate(dateStr?: string): string {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-US', { month: '2-digit', day: '2-digit', year: 'numeric' });
}

export function appendUtm(url: string, contentSlug: string): string {
  try {
    const parsed = new URL(url);
    if (!parsed.searchParams.has('utm_source')) parsed.searchParams.set('utm_source', 'glossgallery');
    if (!parsed.searchParams.has('utm_medium')) parsed.searchParams.set('utm_medium', 'affiliate');
    if (!parsed.searchParams.has('utm_campaign')) parsed.searchParams.set('utm_campaign', contentSlug);
    return parsed.toString();
  } catch {
    return url;
  }
}
