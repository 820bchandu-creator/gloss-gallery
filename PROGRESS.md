# Gloss Gallery — Project Progress & Handoff Log

> **Last updated:** 2026-12-15
> **Repository:** `https://github.com/820bchandu-creator/gloss-gallery` (`main` branch)
> **Hosting:** Cloudflare Pages (auto-deploys on push to `main`)

---

## Done So Far

### 1. Core Website & Storefront
- **Stack:** Astro (static), Tailwind CSS v4, Lucide icons, Swiper.js, Pagefind, Firebase (Firestore + Auth + App Check).
- **Theme & Layout:** Dark/Light mode toggle (defaulting to device setting) with `#0F1115`/`#181B22`/`#F2F0EB` dark palette, `#FAF8F4`/`#FFFFFF`/`#1A1C22` light palette, `#E8C9A0` champagne gold, and `#9BB8E8`/`#4F6FAE` powder blue accents.
- **Pages:** Home (`/`), Category (`/category/[category]`), Collections (`/collections/[collection]`), Product Detail (`/product/[slug]`), Wishlist (`/wishlist`), Search (`/search`), Admin (`/admin`), About, Affiliate Disclosure, Privacy Policy, FAQ, Contact, 404.
- **Compliance:** `"As an Amazon Associate I earn from qualifying purchases."` in footer + near product CTAs; `"Check price on Amazon"` with `rel="sponsored nofollow noopener"`, `target="_blank"`, UTM params, no prices or live ratings; JSON-LD Product schema without price.

### 2. Firebase & Deployment Setup
- Firebase project `gloss-gallery` created with Firestore `(default)` and `firestore.rules` published (`yourdeals201@gmail.com` as admin).
- `.env` configured locally (git-ignored) and pushed to GitHub (`820bchandu-creator/gloss-gallery`).
- Deployed on **Cloudflare Pages** (`npm run build` -> `dist`).
- **Substack** newsletter embed (`https://glossgallery.substack.com/embed`) connected in `src/components/Footer.astro` and `src/pages/privacy-policy.astro`.

### 3. Latest Updates (2026-12-15)
- **Logo & Favicon:** Replaced star icon with `public/GG_logo.png` in `src/components/Navbar.astro` and added `<link rel="icon" href="/GG_logo.png" />` in `src/layouts/BaseLayout.astro` for the browser tab icon.
- **Navbar Polish:** Removed `"Follow on Pinterest"` from header/mobile drawer, added **Profile** button (`#navbar-profile-btn`), compacted the search category `<select>` width (`w-24 sm:w-28`), and added `color-scheme: dark` so dropdown options are readable in dark mode.
- **Wishlist & Search Fixes:** Fixed `#wishlist-page-signin` button visibility (`inline-flex` vs `hidden`) across all viewports; hid duplicate Pagefind search bar when `?q=` is present and styled Pagefind results for high contrast in both dark and light modes.
- **Pricing, Ratings & Updated Date:** Added `price`, `rating`, and `priceUpdatedAt` to `Product` (`src/types/product.ts`, `src/lib/products.ts`, `src/data/demoProducts.ts`) with automatic `$` (`formatPrice`) and `★` (`formatRating`) defaults. Removed descriptions from product cards (`ProductCard.astro`, `wishlist.astro`) so cards show only title, price, rating, and `"Price & rating as of MM/DD/YYYY"`, and added Price/Rating/Date fields to `/admin` (`src/pages/admin.astro`).
- **Substack Newsletter Popup:** Created `src/components/NewsletterPopup.astro` using `SUBSTACK_URL` / `PUBLIC_SUBSTACK_URL` with lazy-loaded Substack iframe in a light rounded container, 20s timer + desktop exit intent, 7-day close cooldown, permanent subscribe flag, 60s login-modal priority, mobile bottom-sheet & first-interaction guard, focus trap, `Esc` to close, exclusions on `/admin`, `/privacy-policy`, `/affiliate-disclosure`, `/404`, `"Get weekly picks in your inbox"` footer link in `BaseLayout.astro`, and updated `privacy-policy.astro`.
- **Manual Image Upload in `/admin`:** Replaced the SiteStripe Image URLs textarea in `src/pages/admin.astro` with a multi-file device image uploader (`+ Upload Images from Device`) that auto-compresses images via `<canvas>` (max `800px`, JPEG `0.82`) and renders thumbnail previews with `Main` and `×` remove controls (plus an Amazon compliance reminder not to re-upload Amazon listing images).
- **Amazon Associates Compliance Audit & Fixes:** Removed manual `price`, `rating`, `priceUpdatedAt`, and `"Under $25"` claims (Participation Requirements §§ 2(b), 6(t)), stopped `appendUtm()` from altering Amazon Special Links, changed JSON-LD `brand` to `'Gloss Gallery Selection'`, and updated `privacy-policy.astro` (including Google + Email/Password wishlist auth, Substack newsletter data, and § 3(e) third-party cookie/opt-out disclosures).
- **Admin Email & Password Auth:** Replaced Google Sign-In on `/admin` (`src/lib/admin.ts`, `src/pages/admin.astro`) with an Email & Password sign-in form (sign-in only, enforced against `PUBLIC_ADMIN_EMAIL` and `firestore.rules`).
- **Footer Pinterest Link:** Updated `src/components/Footer.astro` and `.env` to link to `https://in.pinterest.com/glossgallerybeauty`.
- **Clickable Product Categories:** Linked the category labels on product detail pages (`src/pages/product/[slug].astro`), product cards (`src/components/ProductCard.astro`), and wishlist cards (`src/pages/wishlist.astro`) to `/category/[category]`.
- **Wishlist Login Requirement:** Removed `localStorage` wishlist saving; tapping the heart/`Save` button while signed out now prompts login and saves directly to Firestore `users/{uid}` after sign-in.
- **Email & Password + Google Auth:** Updated `src/lib/wishlist.ts`, `src/components/WishlistModals.astro`, and `src/pages/wishlist.astro` to support both Email/Password (`Sign in` & `Create account`) and `Continue with Google`.
- **Button Text:** Replaced `"Shop now"` on the Home hero banner with `"View Product"`.

---

## Next / Remaining Manual Steps (User)
1. **Cloudflare Pages & Firebase:**
   - Ensure your `.pages.dev` domain is added to **Firebase Console → Authentication → Settings → Authorized domains**.
   - Ensure `PUBLIC_CLOUDFLARE_DEPLOY_HOOK` is set in Cloudflare Pages Environment Variables and `CLOUDFLARE_DEPLOY_HOOK` is set in GitHub Actions Secrets (for `/admin` **"Update site now"** and `.github/workflows/hourly-rebuild.yml`).
2. **Add Real Products:**
   - Sign in at `/admin` with `yourdeals201@gmail.com` and add your Amazon SiteStripe products, then click **Update site now**.
3. **Optional Later:**
   - Add `PUBLIC_CLOUDFLARE_ANALYTICS_TOKEN` (Cloudflare Web Analytics) and `PUBLIC_PINTEREST_VERIFY` (Pinterest domain claim) in Cloudflare Pages environment variables.
