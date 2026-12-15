export type ProductBadge =
  | "Editor's Pick"
  | 'Top Rated'
  | 'Budget Pick'
  | 'Gift Idea'
  | 'none';

export type PriceTier = 'Budget' | 'Mid' | 'Premium';

export interface Product {
  id?: string;
  title: string;
  slug: string;
  category: string;
  images: string[];
  affiliateLink: string;
  description: string;
  whyWePicked: string;
  pros: string[];
  cons: string[];
  badge: ProductBadge;
  priceTier: PriceTier;
  price?: string;
  rating?: string;
  priceUpdatedAt?: string;
  ratingLabel: string;
  featured: boolean;
  visible: boolean;
  giftIdea: boolean;
  dateAdded: string;
}

export type SuggestionPlatform = 'amazon' | 'other';
export type SuggestionStatus = 'new' | 'added' | 'rejected';

export interface Suggestion {
  id?: string;
  url: string;
  platform: SuggestionPlatform;
  status: SuggestionStatus;
  createdAt: string;
}

export const CATEGORIES = [
  'Home & Kitchen',
  'Beauty & Skincare',
  'Tech & Desk',
  'Travel & Lifestyle',
  'Wellness & Fitness',
  'Fashion & Accessories',
] as const;

export const BADGES: ProductBadge[] = [
  "Editor's Pick",
  'Top Rated',
  'Budget Pick',
  'Gift Idea',
  'none',
];

export const PRICE_TIERS: PriceTier[] = ['Budget', 'Mid', 'Premium'];
