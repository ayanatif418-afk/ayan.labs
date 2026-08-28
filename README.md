# Ayan Labs — Portfolio

Ayan Atif's portfolio: a Next.js 16 (App Router) site covering featured graphic design campaigns,
a design archive, live web project previews, certificates, tools, about, and contact.

## Stack

- Next.js 16 (App Router, Turbopack)
- TypeScript
- Tailwind CSS v4
- GSAP + ScrollTrigger (hero sequence, scroll reveals)
- Motion (floating tool cards)
- next/font (Bebas Neue, Inter, Fraunces via Google; General Sans self-hosted)

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm run start
```

## Content

All content lives in `lib/data/*.ts` (featured work, design archive, certificates, software,
web projects, contact links). Images live in `public/images/`.

## Deploying

Push to GitHub, then import the repo on [Vercel](https://vercel.com/new). Set the
`NEXT_PUBLIC_SITE_URL` environment variable to the production domain once assigned, so
metadata, the sitemap, and Open Graph tags resolve to the right URL.
