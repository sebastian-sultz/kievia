# Kievia — Website Specification & Brand Brief

> Source: Brand intake spreadsheet (`Sheet1`, rows 1–14).
> Purpose: Single source of truth for designing, writing, and building the **Kievia** website in this repository.

---

## 1. Brand Overview

| Field | Detail |
| --- | --- |
| **Brand Name** | Kievia *(stylized in body copy as `KIEVIA`)* |
| **Tagline** | Kievia - Move your way *(stylized in business description as `KIEVIA – Move Your Way.`)* |
| **What We Sell** | Sportswear and activewear for men and women |
| **Where to Wear** | Morning gym, college, evening walk, everyday life *(plus office, mentioned in differentiator)* |
| **Brand Promise** | Comfort and style |
| **Design Direction** | Plain, modern designs with a stylish look |
| **Why Kievia Is Different** | Made for your whole day, not only the gym: clean designs that move from workout to office, college and evening walk. |
| **Starting Sizes** | S, M, L, XL |

### Official Business Description (Verbatim)

> KIEVIA – Move Your Way.
>
> KIEVIA is a sportswear and activewear brand designed for men and women who believe movement is a way of life. We celebrate individuality, confidence and comfort through styles made to complement your active lifestyle.
>
> Whether you're working out, staying active or embracing everyday movement, KIEVIA is here to inspire you to move with confidence and express yourself your way.
>
> KIEVIA – Move Your Way.

---

## 2. Contact & Online Presence

### Contact Details

| Field | Value |
| --- | --- |
| **Phone Number** | `8796401175` |
| **Email** | `kieviaofficial@gmail.com` |
| **Physical Address** | *Not provided in sheet (row labeled "Contact details and address" contains phone and email only — confirm before launch).* |

### Google Business Profile

- **URL:** https://share.google/HuNSHj5GmnivWso6Z

### Social Media Links

| Platform | URL |
| --- | --- |
| **Facebook** | https://www.facebook.com/people/Kievia/61597318261637/ |
| **Instagram** | https://www.instagram.com/kieviaofficial/ |
| **Pinterest** | https://in.pinterest.com/kieviaofficial/ |
| **LinkedIn** | https://www.linkedin.com/company/kievia/ |
| **X (Twitter)** | https://x.com/kieviaofficial |

---

## 3. Product Catalog

> Raw entry from sheet: `Men - Lower, Tshirt in two colors   Women - Lower, Tshirt, Jeggings in two colors`

### Categories & Items

| Audience | Product | Variants | Sizes | Notes |
| --- | --- | --- | --- | --- |
| **Men** | Lower | TBD *(confirm if 2 colors applies)* | S, M, L, XL | Clean, modern, everyday activewear |
| **Men** | T-Shirt (`Tshirt`) | 2 colors *(names/hex TBC)* | S, M, L, XL | Clean, modern, everyday activewear |
| **Women** | Lower | TBD *(confirm if 2 colors applies)* | S, M, L, XL | Clean, modern, everyday activewear |
| **Women** | T-Shirt (`Tshirt`) | TBD *(confirm if 2 colors applies)* | S, M, L, XL | Clean, modern, everyday activewear |
| **Women** | Jeggings | 2 colors *(names/hex TBC)* | S, M, L, XL | Clean, modern, everyday activewear |

*Note: Clarify whether **every** item comes in two colors (10 variants total) or only the last item listed per gender.*

---

## 4. Required Website Pages & Proposed Route Map

> Raw entry from sheet: `Home, Shop, Products, Contact Us, Privacy Policy, Testimonial, About Us, Refund Policy, Terms of Service, Shipping & Refund Policy, Blogs`

| # | Required Page (from sheet) | Proposed App Router Path | Suggested Purpose / Scope |
| --- | --- | --- | --- |
| 1 | **Home** | `/` | Hero ("Move Your Way"), value proposition (gym → office → college → walk), featured Men/Women categories, comfort & style promise, testimonial preview, social/GBP links |
| 2 | **Shop** | `/shop` | Browse/filter catalog by audience (Men / Women), product type, color, and size (S–XL) |
| 3 | **Products** | `/products` *(and `/products/[slug]`)* | All products listing and/or individual product detail pages with color swatches, size selector, care info, and CTA |
| 4 | **About Us** | `/about` | Brand story, official business description, "Why Kievia is different", design philosophy |
| 5 | **Testimonial** | `/testimonials` | Customer reviews and social proof (can also link to Google Business Profile) |
| 6 | **Blogs** | `/blogs` *(and `/blogs/[slug]`)* | Activewear, styling, fitness, and everyday movement articles |
| 7 | **Contact Us** | `/contact` | Phone (`8796401175`), email (`kieviaofficial@gmail.com`), contact form, Google Business Profile link, social links, address (once provided) |
| 8 | **Privacy Policy** | `/privacy-policy` | Data collection, cookies, contact/order privacy terms |
| 9 | **Terms of Service** | `/terms-of-service` | Website usage, orders, intellectual property, liability terms |
| 10 | **Refund Policy** | `/refund-policy` | Standalone refund/return/exchange rules *(see overlap note below)* |
| 11 | **Shipping & Refund Policy** | `/shipping-and-refund-policy` | Shipping timelines/charges and refund info *(see overlap note below)* |

> **Overlap to confirm:** Both `Refund Policy` and `Shipping & Refund Policy` were requested. Confirm whether to keep both as separate pages or merge/rename one (e.g., `Shipping Policy` + `Refund Policy`).

---

## 5. Messaging & Positioning Guide

- **Tone:** Confident, modern, approachable, active, inclusive (men and women).
- **Key Themes:**
  - *Movement as a way of life* — everyday versatility, not gym-only.
  - *All-day transition* — morning gym, office, college, evening walk, everyday life.
  - *Design aesthetic* — plain, clean, modern, stylish (minimalist, versatile).
  - *Core value* — individuality, confidence, comfort, style.
- **Repeated CTA / Signature Line:** `KIEVIA – Move Your Way.`

---

## 6. Current Repository Tech Stack

Snapshot of the existing workspace (`kievia`):

- **Framework:** Next.js `16.3.6` (App Router under `app/`)
- **UI:** React `19.2.8`
- **Styling:** Tailwind CSS `v4` (`@tailwindcss/postcss`)
- **Language:** TypeScript `5`
- **Linting:** ESLint `9` with `eslint-config-next`
- **Scripts:** `npm run dev`, `npm run build`, `npm run start`, `npm run lint`

> Remember to check `node_modules/next/dist/docs/` before writing Next.js code (per `AGENTS.md`).

---

## 7. Open Questions & Details Needed Before Building

Please confirm or supply the following so no placeholder/guessed data goes live:

1. **Physical address & phone country code:** Full business address (for Contact Us, footer, and policies) and confirmation of country code for `8796401175` (e.g., `+91`).
2. **Product details:** Exact color names & hex values (and whether "in two colors" applies to *all* products), prices/currency, fabric & GSM details, size chart measurements (S, M, L, XL), wash/care instructions, and SKUs.
3. **E-commerce scope:** Full cart & checkout (payment gateway, COD, shipping integrations), inquiry/WhatsApp ordering, or catalog/showcase site first?
4. **Shop vs. Products structure:** How `/shop` and `/products` should differ in navigation and content.
5. **Policy page consolidation:** Keep both `Refund Policy` and `Shipping & Refund Policy`, or split cleanly into `Shipping Policy` and `Refund Policy`?
6. **Legal policy specifics:** Return/exchange window, refund timeline, shipping regions/fees, and governing jurisdiction.
7. **Brand visuals & assets:** Logo (SVG/PNG), brand color palette, preferred fonts, product photography, and lifestyle banners.
8. **Content:** Real customer testimonials (names/ratings/quotes) and initial blog posts (or confirm if placeholder drafts are okay temporarily).
9. **Domain & deployment:** Production domain URL (for SEO metadata, sitemap, Open Graph, and canonical links) and form submission email/service.

---

## 8. Raw Source Reference (Original Sheet Snapshot)

| Row | Label | Raw Value |
| --- | --- | --- |
| 1 | Brand | Kievia |
| 2 | Tagline | Kievia - Move your way |
| 3 | What we sell | Sportswear and activewear for men and women |
| 4 | Where to wear | Morning gym, college, evening walk, everyday life |
| 5 | Promise | Comfort and style |
| 6 | Design | Plain, modern designs with a stylish look |
| 7 | Why Kievia is different | Made for your whole day, not only the gym: clean designs that move from workout to office, college and evening walk. |
| 8 | Starting sizes | S, M, L, XL |
| 9 | Business description | KIEVIA – Move Your Way. / KIEVIA is a sportswear and activewear brand designed for men and women who believe movement is a way of life. We celebrate individuality, confidence and comfort through styles made to complement your active lifestyle. / Whether you're working out, staying active or embracing everyday movement, KIEVIA is here to inspire you to move with confidence and express yourself your way. / KIEVIA – Move Your Way. |
| 10 | Contact details and address | Phone Number - 8796401175  Email - kieviaofficial@gmail.com |
| 11 | Social media links | Facebook, Instagram, Pinterest, LinkedIn, X (listed in Section 2) |
| 12 | Required website pages | Home, Shop, Products, Contact Us, Privacy Policy, Testimonial, About Us, Refund Policy, Terms of Service, Shipping & Refund Policy, Blogs |
| 13 | Products details | Men - Lower, Tshirt in two colors   Women - Lower, Tshirt, Jeggings in two colors |
| 14 | Google Business Profile | https://share.google/HuNSHj5GmnivWso6Z |
