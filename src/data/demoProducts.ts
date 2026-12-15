import type { Product } from '@/types/product';

function escapeXml(str: string): string {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function svgArt(title: string, subtitle: string, bg: string, accent: string): string {
  const safeTitle = escapeXml(title);
  const safeSubtitle = escapeXml(subtitle);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bg}"/>
        <stop offset="100%" stop-color="#0F1115"/>
      </linearGradient>
    </defs>
    <rect width="800" height="800" fill="url(#g)"/>
    <circle cx="400" cy="340" r="170" fill="${accent}" fill-opacity="0.14" stroke="${accent}" stroke-opacity="0.45" stroke-width="2"/>
    <rect x="290" y="250" width="220" height="180" rx="28" fill="${accent}" fill-opacity="0.2" stroke="${accent}" stroke-width="2"/>
    <text x="400" y="575" text-anchor="middle" font-family="Georgia, serif" font-size="34" fill="#F2F0EB">${safeTitle}</text>
    <text x="400" y="622" text-anchor="middle" font-family="Arial, sans-serif" font-size="20" letter-spacing="3" fill="${accent}">${safeSubtitle}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const DEMO_PRODUCTS: Product[] = [
  {
    id: 'demo-1',
    title: 'Velvet Glow Ceramic Diffuser',
    slug: 'velvet-glow-ceramic-diffuser',
    category: 'Home & Kitchen',
    images: [
      svgArt('Velvet Glow', 'CERAMIC DIFFUSER', '#1E2330', '#E8C9A0'),
      svgArt('Ambient Mist', 'MATTE STONE FINISH', '#181B22', '#9BB8E8'),
    ],
    affiliateLink: 'https://www.amazon.com/dp/B000000001',
    description: 'Hand-finished matte ceramic essential oil diffuser with warm ambient night light.',
    whyWePicked: 'It doubles as a sculptural nightstand piece and runs whisper-quiet for up to 8 hours without plastic glare.',
    pros: ['Silent ultrasonic mist', 'Auto shut-off safety', 'Warm dimmable glow'],
    cons: ['120ml tank best for bedrooms, not huge lofts'],
    badge: "Editor's Pick",
    priceTier: 'Mid',
    ratingLabel: 'Editorial Favorite',
    featured: true,
    visible: true,
    giftIdea: true,
    dateAdded: '2026-12-01T10:00:00Z',
  },
  {
    id: 'demo-2',
    title: 'Silk Peptide Overnight Lip Mask',
    slug: 'silk-peptide-overnight-lip-mask',
    category: 'Beauty & Skincare',
    images: [
      svgArt('Silk Peptide', 'OVERNIGHT LIP MASK', '#261D28', '#E8C9A0'),
      svgArt('Deep Hydration', 'SHEA + SQUALANE', '#1B1F2A', '#9BB8E8'),
    ],
    affiliateLink: 'https://www.amazon.com/dp/B000000002',
    description: 'Cushiony botanical balm that seals in moisture overnight for a soft, non-sticky finish.',
    whyWePicked: 'A tiny amount lasts until morning and layers cleanly under sheer daytime lip tints.',
    pros: ['Fragrance-free formula', 'Includes metal spatula', 'Zero sticky residue'],
    cons: ['Jar packaging requires clean fingers or spatula'],
    badge: 'Top Rated',
    priceTier: 'Budget',
    ratingLabel: 'Reader Favorite',
    featured: true,
    visible: true,
    giftIdea: true,
    dateAdded: '2026-12-02T10:00:00Z',
  },
  {
    id: 'demo-3',
    title: 'Walnut & Brass MagSafe Desk Stand',
    slug: 'walnut-brass-magsafe-desk-stand',
    category: 'Tech & Desk',
    images: [
      svgArt('Walnut & Brass', 'MAGSAFE STAND', '#231E18', '#E8C9A0'),
      svgArt('Weighted Base', 'ONE-HAND DOCK', '#181B22', '#9BB8E8'),
    ],
    affiliateLink: 'https://www.amazon.com/dp/B000000003',
    description: 'Weighted solid walnut phone stand with a clean cable channel for effortless desk charging.',
    whyWePicked: 'Keeps StandBy mode eye-level on your desk without looking like another piece of black plastic.',
    pros: ['Heavy non-slip base', 'Portrait or landscape tilt', 'Real walnut grain'],
    cons: ['Charging puck sold separately'],
    badge: "Editor's Pick",
    priceTier: 'Mid',
    ratingLabel: 'Desk Upgrade',
    featured: true,
    visible: true,
    giftIdea: false,
    dateAdded: '2026-12-03T10:00:00Z',
  },
  {
    id: 'demo-4',
    title: 'CloudPack Compression Packing Cubes (6-Set)',
    slug: 'cloudpack-compression-packing-cubes',
    category: 'Travel & Lifestyle',
    images: [
      svgArt('CloudPack 6-Set', 'COMPRESSION CUBES', '#18242E', '#9BB8E8'),
      svgArt('Carry-On Ready', 'RIPSTOP NYLON', '#181B22', '#E8C9A0'),
    ],
    affiliateLink: 'https://www.amazon.com/dp/B000000004',
    description: 'Featherlight double-zip compression cubes that fit a week of outfits into one carry-on.',
    whyWePicked: 'Smooth self-healing zippers and breathable mesh panels make unpacking at hotels take ten seconds.',
    pros: ['Saves up to 35% suitcase space', 'Water-resistant nylon', 'Includes laundry bag'],
    cons: ['Overstuffing the largest cube can bow zippers'],
    badge: 'Budget Pick',
    priceTier: 'Budget',
    ratingLabel: 'Carry-On Essential',
    featured: false,
    visible: true,
    giftIdea: false,
    dateAdded: '2026-12-04T10:00:00Z',
  },
  {
    id: 'demo-5',
    title: 'Boro-Glass Matcha Whisk & Bowl Set',
    slug: 'boro-glass-matcha-whisk-bowl-set',
    category: 'Home & Kitchen',
    images: [
      svgArt('Matcha Ritual', 'GLASS BOWL + WHISK', '#19241E', '#E8C9A0'),
      svgArt('80-Prong Chasen', 'BAMBOO + SPOUT', '#181B22', '#9BB8E8'),
    ],
    affiliateLink: 'https://www.amazon.com/dp/B000000005',
    description: 'Double-walled spouted glass bowl paired with an 80-prong bamboo whisk and ceramic stand.',
    whyWePicked: 'The pouring spout prevents drips when making iced matcha lattes and the glass stays cool to hold.',
    pros: ['Drip-free pouring spout', 'Includes whisk holder', 'Dishwasher-safe bowl'],
    cons: ['Bamboo whisk must be hand-rinsed'],
    badge: 'Gift Idea',
    priceTier: 'Mid',
    ratingLabel: 'Most Saved on Pinterest',
    featured: true,
    visible: true,
    giftIdea: true,
    dateAdded: '2026-12-05T10:00:00Z',
  },
  {
    id: 'demo-6',
    title: '600D Ribbed Glass Tumbler Duo with Straws',
    slug: 'ribbed-glass-tumbler-duo',
    category: 'Home & Kitchen',
    images: [
      svgArt('Ribbed Glass', 'ICED COFFEE DUO', '#1B2228', '#9BB8E8'),
      svgArt('Borosilicate', 'LIDS + GLASS STRAWS', '#181B22', '#E8C9A0'),
    ],
    affiliateLink: 'https://www.amazon.com/dp/B000000006',
    description: 'Fluted borosilicate iced coffee glasses with bamboo lids and wide reusable glass straws.',
    whyWePicked: 'Fits standard cup holders while elevating morning iced coffee into a café-grade ritual.',
    pros: ['Thermal-shock resistant glass', 'Cleaning brush included', 'Set of two'],
    cons: ['Bamboo lids should be air-dried'],
    badge: 'Budget Pick',
    priceTier: 'Budget',
    ratingLabel: 'Everyday Value Pick',
    featured: false,
    visible: true,
    giftIdea: true,
    dateAdded: '2026-12-06T10:00:00Z',
  },
  {
    id: 'demo-7',
    title: 'Linen-Bound Guided Gratitude & Focus Journal',
    slug: 'linen-bound-guided-journal',
    category: 'Wellness & Fitness',
    images: [
      svgArt('Linen Journal', '120GSM CREAM PAPER', '#24201B', '#E8C9A0'),
      svgArt('Lay-Flat Binding', 'MORNING & EVENING', '#181B22', '#9BB8E8'),
    ],
    affiliateLink: 'https://www.amazon.com/dp/B000000007',
    description: 'Thick 120gsm bleed-proof pages wrapped in woven oatmeal linen with a satin ribbon marker.',
    whyWePicked: 'Five-minute prompts that actually feel thoughtful rather than repetitive, with zero ink ghosting.',
    pros: ['Lay-flat sewn binding', 'Fountain-pen friendly paper', 'Undated flexibility'],
    cons: ['Slightly heavier than pocket notebooks'],
    badge: 'Top Rated',
    priceTier: 'Budget',
    ratingLabel: 'Mindful Daily Pick',
    featured: false,
    visible: true,
    giftIdea: true,
    dateAdded: '2026-12-07T10:00:00Z',
  },
  {
    id: 'demo-8',
    title: 'Structured Vegan Leather Crossbody Tote',
    slug: 'structured-vegan-leather-crossbody-tote',
    category: 'Fashion & Accessories',
    images: [
      svgArt('Structured Tote', 'PEBBLED VEGAN LEATHER', '#231C1E', '#E8C9A0'),
      svgArt('Everyday Carry', 'FITS 13" LAPTOP', '#181B22', '#9BB8E8'),
    ],
    affiliateLink: 'https://www.amazon.com/dp/B000000008',
    description: 'Clean architectural tote with brushed gold hardware, zip-top closure, and detachable strap.',
    whyWePicked: 'Holds its crisp silhouette even when packed with a 13-inch laptop, charger, and water bottle.',
    pros: ['Full zip-top security', 'Protective metal feet', 'Wide comfortable strap'],
    cons: ['Structured body does not fold flat'],
    badge: "Editor's Pick",
    priceTier: 'Premium',
    ratingLabel: 'Wardrobe Staple',
    featured: false,
    visible: true,
    giftIdea: false,
    dateAdded: '2026-12-08T10:00:00Z',
  },
];
