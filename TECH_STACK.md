# Tech Stack Documentation

This document outlines the frameworks, libraries, styling system, and architecture used in **Ranking By SEO (`seo-web`)**.

---

## 1. Core Framework & Language

| Technology | Version | Purpose |
| :--- | :--- | :--- |
| **Next.js** | `16.5.1` | Full-stack React framework using the **App Router** (`src/app/`), **Turbopack** bundler, `cacheComponents: true`, and `partialPrefetching: true` (configured in `next.config.ts`). |
| **React & React DOM** | `19.3.1` | UI rendering with React Server Components and Client Components (`"use client"`). |
| **TypeScript** | `^5` | Static type checking (`strict: true`, `target: ES2017`, `moduleResolution: "bundler"`, and `@/*` path alias mapped to `./src/*` in `tsconfig.json`). |

---

## 2. Styling & Design System

| Technology | Version / Source | Purpose |
| :--- | :--- | :--- |
| **Tailwind CSS** | `4.3.3` | Utility-first CSS framework compiled via `@tailwindcss/turbopack` (`4.3.3`). |
| **Design Tokens** | `src/app/globals.css` | CSS custom properties and Tailwind v4 `@theme inline` tokens for brand colors (`#101834` navy, `#ed5935` coral-orange accent, `#135e96` blue, `#59a60b` success green, `#f8f8f8` / `#f6f7f7` / `#ffffff` surfaces), radii, and shadows. |

---

## 3. Typography & Fonts

- **Primary Font (`rucksack`)**: Loaded via Adobe Typekit (`https://use.typekit.net/fti2tmx.css`) in `src/app/layout.tsx` and mapped to `--font-sans` and `--font-heading`.
- **Fallback Google Fonts**: `Inter` and `Plus Jakarta Sans` loaded via `next/font/google` for zero-layout-shift font fallbacks.

---

## 4. UI, Icons, Animation & Smooth Scrolling

| Library | Version | Purpose |
| :--- | :--- | :--- |
| **lucide-react** | `^1.89.0` | Crisp SVG UI icons across navigation, service cards, forms, and buttons. |
| **framer-motion** | `^15.0.2` | Smooth dropdown and UI transitions (used in `MegaMenu.tsx`). |
| **lenis** | `^1.3.30` | Hardware-friendly smooth wheel, trackpad, and `#anchor` scrolling (`src/components/layout/SmoothScroll.tsx`), respecting `prefers-reduced-motion`. |

---

## 5. Forms & Schema Validation

| Library | Version | Purpose |
| :--- | :--- | :--- |
| **react-hook-form** | `^7.93.0` | Performant form state management for lead-capture and quote forms (`QuoteAndLeadFormsSection.tsx`). |
| **zod** | `^4.6.7` | Type-safe schema validation for form fields (name, email, phone, URL, service selection, and math captcha). |

---

## 6. Code Quality & Tooling

- **ESLint (`^10`)** with **`eslint-config-next` (`16.5.1`)**: Next.js, React, and accessibility linting rules.
- **Node Types (`@types/node ^20`)**, **React Types (`@types/react ^19`, `@types/react-dom ^19`)**.

### NPM Scripts (`package.json`)

```bash
npm run dev    # Start Next.js development server
npm run build  # Build production bundle & run TypeScript verification
npm run start  # Start production server
npm run lint   # Run ESLint
```

---

## 7. Folder Architecture

```text
src/
├── app/                   # Next.js App Router (layout.tsx, page.tsx, globals.css)
├── components/
│   ├── layout/            # Header, MegaMenu, Footer, SmoothScroll
│   ├── sections/          # Homepage sections (Hero, Packages, Services, Reviews, Process, Case Studies, FAQs, Blog, Quote Forms)
│   └── ui/                # Reusable primitives (Container, Button, Badge, SectionHeading)
├── data/                  # Centralized content & navigation (siteConfig.ts, navigation.ts, homepage.ts)
└── types/                 # Shared TypeScript interfaces (site.ts, navigation.ts, index.ts)
public/
└── images/rbs/            # Local brand logos, portraits, service icons, and blog thumbnails
```
