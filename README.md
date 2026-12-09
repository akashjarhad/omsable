# त्रिमूर्ती डेअरी फार्म | Trimurti Dairy Farm Portfolio

A production-ready, high-performance, bilingual (Marathi & English) dairy farm portfolio website built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, **next-intl**, **Framer Motion**, and **Lucide React**.

- **Dairy Name:** त्रिमूर्ती डेअरी फार्म / Trimurti Dairy Farm
- **Contact / WhatsApp:** +91 9359595924

Designed specifically for traditional dairy farms in Maharashtra, India to showcase authentic dairy products, facilitate direct customer inquiries via phone and WhatsApp, and generate bulk/wholesale leads from hotels, restaurants, sweet makers (halwais), and grocery stores.

---

## 🌾 Key Highlights

- **Bilingual by Design:** Default Marathi (`/mr`) with seamless toggle to English (`/en`), preserving active routes and state.
- **Traditional Maharashtrian Aesthetic:** Warm cream (`#F8F2E4`), deep forest green (`#31513B`), golden ghee (`#D79B42`), and earth brown (`#8B5130`) with rural motifs.
- **Complete Product Catalogue:** 6 categories (Ghee, Milk, Paneer, Curd, Butter, and Other Dairy) with individual detail pages (`/products/[slug]`).
- **Wholesale & Bulk Lead Engine:** 10-field validated inquiry form generating pre-formatted WhatsApp orders directly on customer devices.
- **Privacy & Purity First:** Zero database requirement, no payment gateways, no customer tracking.
- **Centralized Configuration:** All contact numbers, farm name, address, and Google Maps are managed from a single file (`src/config/site.ts`).
- **Admin Dashboard (`/admin`):** Dedicated password-protected admin portal to add, edit, price, and toggle stock availability for strictly authentic dairy products.
- **Smart Contact Safeguard:** If contact numbers are not yet configured by the farm owner, buttons gracefully display a helpful setup reminder instead of broken links.

---

## 📂 Project Structure

```text
dairy-farm-website/
├── public/
│   └── images/
│       └── branding/
│           └── farm-logo.svg
├── src/
│   ├── app/
│   │   ├── [locale]/
│   │   │   ├── layout.tsx         # Root localized layout with metadata & fonts
│   │   │   ├── page.tsx           # Home page
│   │   │   ├── products/
│   │   │   │   ├── page.tsx       # Product catalogue with category filters
│   │   │   │   └── [slug]/
│   │   │   │       └── page.tsx   # Dynamic product detail page
│   │   │   ├── about/
│   │   │   │   └── page.tsx       # Farm story, philosophy, and animal care
│   │   │   ├── wholesale/
│   │   │   │   └── page.tsx       # B2B landing page & 10-field inquiry form
│   │   │   ├── gallery/
│   │   │   │   └── page.tsx       # Filterable farm photo gallery with lightbox
│   │   │   ├── our-process/
│   │   │   │   └── page.tsx       # Verified 5-stage milk & ghee timeline
│   │   │   ├── contact/
│   │   │   │   └── page.tsx       # Contact details, map, and quick actions
│   │   │   └── privacy/
│   │   │       └── page.tsx       # Draft privacy policy for direct contact
│   │   ├── globals.css            # Custom theme tokens & font imports
│   │   ├── icon.svg               # SVG Favicon
│   │   ├── robots.ts              # SEO Robots configuration
│   │   └── sitemap.ts             # Dynamic XML sitemap for both locales
│   ├── components/
│   │   ├── home/                  # Homepage hero, values, preview sections
│   │   ├── layout/                # Header, Footer, Logo, Mobile Sticky Bar
│   │   ├── products/              # ProductCard, ProductCatalog, ProductDetail
│   │   ├── wholesale/             # WholesaleInquiryForm
│   │   └── gallery/               # GalleryGrid with lightbox
│   ├── config/
│   │   └── site.ts                # ★ CENTRAL SITE CONFIGURATION ★
│   ├── data/
│   │   └── products.ts            # Products catalogue data & gallery images
│   ├── i18n/
│   │   └── request.ts             # next-intl configuration & locale resolver
│   ├── lib/
│   │   ├── utils.ts               # Tailwind class merger (cn)
│   │   └── whatsapp.ts            # WhatsApp message formatters & URL generators
│   ├── messages/
│   │   ├── en.json                # Complete English translations
│   │   └── mr.json                # Complete Marathi translations
│   ├── middleware.ts              # next-intl locale routing middleware
│   └── types/
│       └── index.ts               # TypeScript data interfaces
├── next.config.mjs                # Next.js configuration with next-intl plugin
├── tailwind.config.ts             # Custom palette and typography
└── tsconfig.json                  # TypeScript compiler options
```

---

## 🛠️ Farm Owner Customization Guide

### 1. How to Change Farm Name & Slogan
Open `src/config/site.ts` and edit:
```typescript
export const siteConfig: SiteConfig = {
  farmNameEn: "Sahyadri Dairy Farm",
  farmNameMr: "सह्याद्री डेअरी फार्म",
  sloganEn: "Pure Taste, Direct from Farm",
  sloganMr: "अस्सल चव, आपल्या मातीची",
  // ...
};
```
*Saving this file instantly updates the navigation bar, hero banner, footer, SEO metadata, and inquiry templates across all pages.*

---

### 2. How to Configure Phone & WhatsApp Numbers
Open `src/config/site.ts`:
```typescript
  // Provide your 10-digit Indian number or international format (+91...)
  phone: "+91 9876543210", 
  whatsapp: "+91 9876543210", 
```
- When configured, all "Call Now", "Call Farm Owner", and "WhatsApp Inquiry" buttons activate immediately.
- If left empty (`""`), buttons show a polite notification guiding the visitor or administrator to update `site.ts`.

---

### 3. How to Update Farm Address & Google Maps
Open `src/config/site.ts`:
```typescript
  addressEn: "Gat No. 42, Post Shirwal, Taluka Khandala, District Satara, Maharashtra - 412801",
  addressMr: "गट नं. ४२, पोस्ट शिरवळ, तालुका खंडाळा, जिल्हा सातारा, महाराष्ट्र - ४१२८०१",
  
  // Paste your Google Maps embed URL (from Google Maps -> Share -> Embed a map)
  googleMapsUrl: "https://www.google.com/maps/embed?pb=...",
```

---

### 4. How to Add or Remove Products (Admin Portal or File)

#### Option A: Using the Admin Portal (Recommended)
Visit **`http://localhost:3000/mr/admin`** in your browser:
1. Enter Admin PIN: **`dairy123`** (or `1234`).
2. Click **"नवीन दुग्ध उत्पादन जोडा / Add Dairy Product"** to create a new dairy item.
3. Edit prices, descriptions, and pack sizes with 1 click.
4. Toggle **In Stock / Out of Stock** instantly without touching code.
5. Filter strictly by authentic dairy categories (*Fresh Milk, Desi Ghee, Malai Paneer, Dahi, White Butter, Buttermilk, Khoya/Mawa*).

#### Option B: Directly in Code
Open `src/data/products.json`. Each product is typed with:
```typescript
{
  id: 'prod-ghee-01',
  slug: 'pure-desi-cow-ghee',
  nameEn: 'Pure Desi Cow Ghee',
  nameMr: 'अस्सल देशी गायीचे तूप',
  shortDescriptionEn: '...',
  shortDescriptionMr: '...',
  descriptionEn: '...',
  descriptionMr: '...',
  category: 'ghee', // 'milk' | 'ghee' | 'paneer' | 'curd' | 'butter' | 'other'
  images: [
    'https://images.unsplash.com/...', // or '/images/products/my-ghee.jpg'
  ],
  packSizes: ['250 ml', '500 ml', '1 Litre', '5 Litres (Wholesale)'],
  price: null, // Keep null for "Contact for Price" or set number e.g. 950
  priceUnit: 'per Litre',
  available: true,
  featured: true,
  storageInformationEn: 'Keep in cool dry place...',
  storageInformationMr: 'कोरड्या जागी साठवा...',
  featuresEn: ['Bilona churned', 'Granular texture'],
  featuresMr: ['बिलोना पद्धत', 'दाणेदार पोत'],
}
```
- To add a new product, duplicate an existing block and give it a unique `id` and `slug`.
- The product detail page `/products/[slug]` will automatically generate at build time.

---

### 5. How to Upload Actual Farm Photographs
1. Place your original farm and product photos in `public/images/products/` or `public/images/farm/`.
2. Reference them in `src/data/products.ts`:
```typescript
images: [
  '/images/products/farm-ghee-jar.jpg',
  '/images/products/farm-churning.jpg'
]
```
3. Or continue using CDN/Unsplash URLs (already preconfigured in `next.config.mjs`).

---

## 🚀 Running Locally

```bash
# 1. Install dependencies
npm install

# 2. Run local development server
npm run dev

# 3. Open in browser
http://localhost:3000
```
- The root route `/` automatically redirects to `/mr` (Marathi).
- Switch to English anytime using the language switcher at the top right.

---

## 🌐 Deploying to Vercel

This project is fully optimized for 1-click deployment on [Vercel](https://vercel.com).

### Step-by-Step Vercel Deployment:
1. Push your repository to GitHub, GitLab, or Bitbucket.
2. Sign in to **Vercel** and click **"Add New Project"**.
3. Import your repository (`dairy-farm-website`).
4. Framework Preset will automatically detect **Next.js**.
5. Build Command: `next build` (default).
6. Click **Deploy**.
7. Your bilingual dairy farm website is live worldwide with global CDN and automatic SSL!
