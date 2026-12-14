# Gloss Gallery

An all-free, mobile-first Amazon affiliate product showcase built with **Astro**, **Tailwind CSS**, **Pagefind**, **Swiper.js**, **Firebase (Firestore + Auth + App Check)**, and **Cloudflare Pages**.

---

## Local Development

```bash
npm install
npm run dev
```

To test the production static build + Pagefind search index:

```bash
npm run build
npm run preview
```

> **Note:** Until you add your Firebase keys to `.env`, Gloss Gallery automatically loads sample demo products from `src/data/demoProducts.ts` so you can preview every page locally.

---

## Step-by-Step Setup Guide (No Coding Experience Needed)

### 1. Create Your Free Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/) and click **Create a project**.
2. In the left sidebar, open **Build → Firestore Database**, click **Create database**, and start in **production mode**.
3. Open the **Rules** tab in Firestore, copy the contents of `firestore.rules` from this project, replace `YOUR_ADMIN_EMAIL@gmail.com` with your Google email address, and click **Publish**.
4. Open **Build → Authentication → Get started**, enable **Google** under Sign-in providers, and save.
5. Open **Project Settings (gear icon) → General → Your apps → Web (`</>`)**, register an app, and copy the `firebaseConfig` values.
6. *(Recommended for anti-spam)* Open **Build → App Check**, register your site with **reCAPTCHA v3**, and save the Site Key.

### 2. Configure Environment Variables
Copy `.env.example` to `.env` (for local testing) and also add these same variables in **Cloudflare Pages → Settings → Environment variables**:

- `PUBLIC_FIREBASE_API_KEY`
- `PUBLIC_FIREBASE_AUTH_DOMAIN`
- `PUBLIC_FIREBASE_PROJECT_ID`
- `PUBLIC_FIREBASE_STORAGE_BUCKET`
- `PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `PUBLIC_FIREBASE_APP_ID`
- `PUBLIC_ADMIN_EMAIL` *(your Google email used for `/admin`)*
- `PUBLIC_RECAPTCHA_SITE_KEY` *(optional, for Firebase App Check)*
- `PUBLIC_SITE_URL` *(your Cloudflare Pages URL, e.g. `https://gloss-gallery.pages.dev`)*
- `PUBLIC_CLOUDFLARE_DEPLOY_HOOK` *(see Step 3)*
- `PUBLIC_CLOUDFLARE_ANALYTICS_TOKEN` *(optional, from Cloudflare Web Analytics)*
- `PUBLIC_PINTEREST_VERIFY` *(optional, from Pinterest Claim Website)*
- `PUBLIC_PINTEREST_URL` *(your Pinterest profile URL)*
- `PUBLIC_CONTACT_EMAIL` *(your public contact email)*

### 3. Deploy to Cloudflare Pages (Free)
1. Push this repository to **GitHub**.
2. Log into [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages → Create → Pages → Connect to Git**.
3. Select your GitHub repo and use these build settings:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Add your environment variables under **Settings → Environment variables**.
5. Go to **Settings → Builds & deployments → Deploy hooks**, create a hook named `Rebuild`, and copy the URL.
   - Paste it into `PUBLIC_CLOUDFLARE_DEPLOY_HOOK` in Cloudflare Pages (for the `/admin` **"Update site now"** button).
   - Paste it into your GitHub repository **Settings → Secrets and variables → Actions** as `CLOUDFLARE_DEPLOY_HOOK` (for hourly automatic rebuilds).

### 4. Amazon Associates, Pinterest & MailerLite
1. **Amazon Associates:** Add your live Cloudflare Pages URL in your Amazon Associates account settings. Always use **SiteStripe** for product images and affiliate links, write descriptions in your own words, and never display prices.
2. **Pinterest:** Claim your domain in Pinterest Settings (using `PUBLIC_PINTEREST_VERIFY`) and enable Rich Pins.
3. **MailerLite:** Create a free MailerLite embedded form and paste its HTML/script into `src/components/Footer.astro` where marked. Never place direct affiliate links inside emails — link back to your Gloss Gallery product pages instead.

### 5. Monthly Backup
Sign in to `/admin` once a month and click **Export products (JSON)** to download a full backup of your catalog.
