# BOSSWELD Business Website

Industrial equipment website for **BOSSWELD** (`https://bossweld.in`) built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Production Verification

```bash
npm run typecheck
npm run lint
npm run build
```

## Pages Included

- `/` — Home (Hero, snapshot metrics, About BossWeld intro, Product Categories, Featured Models, Technologies intro, Why Choose BossWeld, Placeholder Testimonials, Enquiry CTA)
- `/about` — About Us (Company intro, Who We Are, Vision, Mission, Core Values, Why Choose BossWeld, Product Range)
- `/products` — Complete Products Catalogue with live search & category filters
- `/products/[slug]` — Individual dynamic product pages with accurate JSON-LD `Product` schema:
  - `/products/bw-g15`
  - `/products/bw-801`
  - `/products/bw-2550`
  - `/products/mma-315i`
  - `/products/arc-355t`
  - `/products/arc-265t`
  - `/products/mma-250i`
  - `/products/bw-265t`
  - `/products/arc-315t`
- `/technologies` — Equipment & Technology overview + technical enquiry form
- `/gallery` — Filterable product & workshop image gallery with lightbox viewer
- `/dealers` — Dealers & Distributors partnership page + business enquiry form
- `/support` — Service & Support channels, warranty placeholder, FAQ accordion, and support form
- `/contact` — Contact Us with editable info placeholders, enquiry form, and Google Maps embed placeholder
- `/sitemap.xml` & `/robots.txt` — Auto-generated SEO routes

## Replacing Placeholders Before Launch

1. **Product Images (`public/products/`)**  
   Replace the studio preview images with your original photos using the **exact same filenames**:
   - `WhatsApp Image 2026-12-24 at 13.55.15.jpeg` — BW-G15 Angle Grinder
   - `WhatsApp Image 2026-12-24 at 13.55.16 (1).jpeg` — BW-2550 Air Compressor
   - `WhatsApp Image 2026-12-24 at 13.55.16 (2).jpeg` — MMA-315i Welding Machine
   - `WhatsApp Image 2026-12-24 at 13.55.16.jpeg` — BW-801 Angle Grinder
   - `WhatsApp Image 2026-12-24 at 13.55.17 (1).jpeg` — ARC-355T Welding Machine
   - `WhatsApp Image 2026-12-24 at 13.55.17 (2).jpeg` — ARC-265T Welding Machine
   - `WhatsApp Image 2026-12-24 at 13.55.17.jpeg` — MMA-250i Welding Machine
   - `WhatsApp Image 2026-12-24 at 13.55.18 (2).jpeg` — BW-265T Welding Machine
   - `WhatsApp Image 2026-12-24 at 13.55.18.jpeg` — ARC-315T Welding Machine

2. **Contact Details, Maps, WhatsApp & PDF Catalogue (`src/lib/site-config.ts`)**  
   - Phone display & `tel:` link
   - WhatsApp number (`whatsappDigits`, digits only with country code e.g. `919876543210`)
   - Email display & `mailto:` link
   - Physical address & business hours
   - `googleMapsEmbedUrl` and `googleMapsDirectionsUrl`
   - `cataloguePdfUrl` (place your PDF in `public/catalogue/bossweld-catalogue.pdf`)

3. **Verified Specs & Testimonials (`src/lib/products.ts`)**  
   - Replace `[To be updated from datasheet]` values with verified specs.
   - Replace `PLACEHOLDER_TESTIMONIALS` with genuine verified reviews.

4. **Live Enquiry Form Delivery (`.env.local`)**  
   The form endpoint (`src/app/api/enquiry/route.ts`) validates requests honestly and returns `503 BACKEND_NOT_CONFIGURED` until you set `ENQUIRY_WEBHOOK_URL` (or wire in an email provider like Resend / Nodemailer / Formspree).

5. **Company Profile & Warranty**  
   Update placeholders in `src/app/about/page.tsx` and `src/app/support/page.tsx`.
