# Bharat Digital — The Nation. The People. The Future.

> **Disclaimer:** This is an independent, unofficial project concept and is not affiliated with or endorsed by the Government of India.

## Architecture & Tech Stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 + custom Bharat Digital design tokens (`#FFFFFF`, `#F7F8FA`, `#000080`, `#174A83`, `#FF9933`, `#138808`)
- **Typography:** Inter (English), Noto Sans Devanagari (Hindi), Noto Sans Gujarati (Gujarati) via `next/font/google`
- **Interactive Experiences:**
  - **MapLibre GL** interactive map of all 28 States & 8 Union Territories with keyboard-accessible directory
  - **Recharts** macroeconomic & renewable energy visualisations
  - **Framer Motion** subtle hero animations respecting `prefers-reduced-motion`
  - **Typo-tolerant Universal Search** across Schemes, Ministries, States/UTs, Institutions, Publications, and News
- **Backend & CMS:**
  - PostgreSQL + Prisma ORM (`prisma/schema.prisma`)
  - Strapi CMS adapter (`src/lib/cms/strapi-client.ts`) supporting `Draft → Fact-check → Review → Approval → Publish` workflows
- **Accessibility & Standards:** WCAG 2.1 AA baseline & GIGW 3.0 alignment (skip-to-content, font-size controls, high-contrast mode, reduced-motion toggle, ARIA landmarks)

## Getting Started

```bash
npm install
npm run dev
```

### Database & CMS (Optional)

Set `DATABASE_URL` in `.env` and run:

```bash
npx prisma generate
npx prisma db push
```

To connect a live Strapi instance, set `STRAPI_API_URL` and `STRAPI_API_TOKEN` in `.env`. Without Strapi configured, the portal serves verified source-attributed reference data.

### Verification

```bash
npx vitest run
npm run build
```
