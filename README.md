# Patrick AI Factory — Website

The official platform site for **Patrick AI Factory** (`patrickfactoryai.com`).
More than a landing page: a scalable foundation that hosts every product of the
factory — starting with **Data Gate** and **Hermes Review**.

## Stack

- **Next.js 15** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4** (design tokens in `globals.css`)
- **Framer Motion** for section animations
- **MDX** (`@next/mdx`) for future content pages
- **Docker** (standalone output) for deployment

## Project structure

```
src/
  app/
    layout.tsx                 Root layout (fonts, header, footer, metadata)
    page.tsx                   Home page
    globals.css                Tailwind v4 + design tokens
    products/[slug]/page.tsx   Product pages (data-gate, hermes-review, …)
  components/
    ui/                        Design system primitives
    layout/                    Header, Footer
    motion/                    Framer Motion helpers (FadeIn)
    home/                      Home sections (Hero, ProductGrid, Features, CTA)
    products/                  ProductCard, ProductDetail
  lib/
    site.ts                    Site config & navigation
    products.ts                Product catalog (single source of truth)
    cn.ts                      Class-name helper
mdx-components.tsx             MDX → design system mapping
next.config.ts                 MDX + standalone output
Dockerfile / docker-compose.yml
```

### Adding a product

Add an entry to `src/lib/products.ts`. The home grid and a dedicated page at
`/products/<slug>` are generated automatically.

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Docker

```bash
docker compose up --build      # serves on http://localhost:3000
```

## Design system

A dark-first identity: deep space background, violet brand (`--pf-brand`), cyan
accent (`--pf-accent`). Tokens are defined once in `src/app/globals.css` and
exposed to Tailwind via `@theme`, so utilities like `bg-surface`, `text-fg`,
`text-brand` stay consistent across the app.

## Roadmap

- [x] Project scaffold (Next.js 15 / React 19 / TS / Tailwind v4 / Framer Motion / MDX)
- [x] Design system + layout (header, footer)
- [x] Home page
- [x] Data Gate product page
- [x] Hermes Review product page
- [x] Docker & docker-compose
- [ ] MDX content (docs, blog, changelog)
- [ ] Per-product deep-dive pages and live demos
- [ ] Deployment (domain, reverse proxy, TLS)
