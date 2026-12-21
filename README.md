# SEO-WEB — Digital Marketing, SEO & Branding Agency Website

A full-service **SEO, Digital Marketing & All-in-One Business Branding** agency website built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

All copy, navigation trees, service catalogs, package tiers, testimonials, and blog content are stored in centralized TypeScript data modules under `src/data/` so content can be maintained or swapped without modifying UI components.

---

## Tech Stack

| Category | Technology | Version |
| :--- | :--- | :--- |
| **Framework** | Next.js (App Router, Turbopack, Cache Components) | `16.5.1` |
| **UI Library** | React & React DOM | `19.3.1` |
| **Language** | TypeScript (`strict: true`) | `^5` |
| **Styling** | Tailwind CSS (`@tailwindcss/turbopack`) | `4.3.3` |
| **Icons** | Lucide React (`lucide-react`) | `^1.89.0` |
| **Animations** | Framer Motion (`framer-motion`) | `^15.0.2` |
| **Smooth Scroll** | Lenis (`lenis`) | `^1.3.30` |
| **Forms & Validation** | React Hook Form (`^7.93.0`) + Zod (`^4.6.7`) | `^7.93.0` / `^4.6.7` |
| **Linting** | ESLint + `eslint-config-next` | `^10` / `16.5.1` |

For a deeper breakdown of fonts, design tokens, and tooling, see [TECH_STACK.md](./TECH_STACK.md).

---

## Routes & Pages

| Route | Description |
| :--- | :--- |
| `/` | Agency homepage (hero, packages, services, client reviews, process, FAQs, blog, quote forms) |
| `/branding` | All-in-One Business Branding Packages (Basic, Premium, Custom), comparison table, notes, FAQs & quote form |
| `/branding/basic` | Detailed **Business Starter** package page (Website, Domain & Hosting, SEO, Social Media, Support) |
| `/branding/premium` | Detailed **Business Growth** package page (Custom Website, Domain & Hosting, Advanced SEO, Social Media, Support) |
| `/branding/custom` | Detailed **Enterprise Solutions** package page (Custom Web/Software, Infrastructure, Advanced SEO, Omnichannel Marketing) |
| `/services` | Full services directory |
| `/services/[slug]` | Dynamic service pages (SEO, Social Media, PPC, Link Building, Content Marketing, ASO, Web Design, etc.) |
| `/ecommerce-seo-services` | Dedicated eCommerce SEO services page |
| `/public-relations-services` | Dedicated Public Relations services page |
| `/packages/seo` | Affordable SEO packages |
| `/packages/digital-marketing` | Digital marketing packages |
| `/packages/ppc` | PPC management packages |
| `/testimonials` | Client testimonials showcase |
| `/blog` & `/blog/[slug]` | Blog index and individual article pages |
| `/api/lead` | Lead & proposal form submission API route |
| `/sitemap.xml` & `/robots.txt` | Generated SEO sitemap and robots directives |

---

## Project Structure

```text
src/
├── app/
│   ├── api/lead/                  # Lead capture API endpoint
│   ├── blog/                      # Blog index & [slug] pages
│   ├── branding/                  # Branding packages page & [slug] detail pages (basic, premium, custom)
│   ├── ecommerce-seo-services/    # Dedicated eCommerce SEO page
│   ├── packages/                  # SEO, Digital Marketing, and PPC package pages
│   ├── public-relations-services/ # Dedicated PR services page
│   ├── services/                  # Services index & [slug] pages
│   ├── testimonials/              # Client testimonials page
│   ├── globals.css                # Tailwind v4 @theme tokens, fonts, and base styles
│   ├── layout.tsx                 # Root layout, fonts, Header, Footer, SmoothScroll
│   ├── page.tsx                   # Homepage
│   ├── robots.ts                  # robots.txt generator
│   └── sitemap.ts                 # sitemap.xml generator
├── components/
│   ├── layout/                    # Header, MegaMenu, Footer, SmoothScroll
│   ├── sections/                  # Homepage, branding/, package/, service/, and blog/ section components
│   ├── seo/                       # JsonLd structured data component
│   └── ui/                        # Reusable primitives (Badge, Button, Container, SectionHeading)
├── data/                          # Centralized copy, navigation, branding packages, services, blog, testimonials
├── lib/                           # Zod validation schemas & utilities
└── types/                         # Shared TypeScript interfaces
```

---

## Getting Started

1. **Install dependencies:**

```bash
npm install
```

2. **Run the development server:**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Build for production (includes TypeScript verification):**

```bash
npm run build
```

4. **Start the production server:**

```bash
npm run start
```

5. **Run ESLint:**

```bash
npm run lint
```

---

## Notes

- **Centralized Content:** Update brand info in `src/data/siteConfig.ts`, navigation links in `src/data/navigation.ts`, and Branding package details/pricing in `src/data/branding.ts` and `src/data/brandingDetails.ts`.
- **Ignored Assets:** Local image directories (`public/images/`) and local reference HTML files are excluded via `.gitignore` and are not tracked in Git.
