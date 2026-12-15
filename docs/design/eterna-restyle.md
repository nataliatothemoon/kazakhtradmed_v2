# Eterna-aligned design system

Dala dári follows the ETERNA hero (`cursor/eterna-homepage-v1` of `eterna-tech-site`): near-black ink ground, forest/sage accents, warm ivory type, hairline borders, square corners, restrained motion.

## Tokens (`app/globals.css`)

- Palette: `ink-*`, `forest-*`, `sage-*`, `ivory-*` identical to ETERNA. `brass-400` is reserved for status and safety notices (the disclaimer banner), as in ETERNA's stage badges.
- shadcn semantic tokens (`--background`, `--primary`, `--border`, …) are mapped onto that palette, so every existing `ui/*` component picks it up. `--radius` is `0.125rem`.
- Type: Newsreader (`font-serif`, headings and prose leads), Geist (`font-sans`, body), Geist Mono (`font-mono`, labels). Noto Sans SC stays as a fallback for Chinese plant names.
- Utilities: `serif-display`, `mono-label`, `hairline`, `guides`, `.intro`, `Reveal`. ETERNA calls the first two `text-display` / `text-label`; they are renamed here because the shadcn `cn` helper treats `text-*` classes as conflicting and silently drops them.
- Motion: CSS-only hero intro, scroll reveal that is disabled without JS or with `prefers-reduced-motion`, slow rotating globe ring.

## Components

- `components/site/*`: header (sticky, mobile menu), footer, container, section header, page shell, reveal, logo, disclaimer.
- `components/visuals/globe.tsx`: decorative orthographic graticule centred on Central Asia, adapted from ETERNA's hero globe. Server-rendered SVG, `aria-hidden`.

## Serving under `eternalabs.tech/dala-dari`

Implemented in this repo.

- `next.config.ts` sets `basePath` to `/dala-dari`. Override with `NEXT_PUBLIC_BASE_PATH` (`/` for root). The normalised value is inlined for client code, and when a basePath is set `/` redirects to it so the standalone Vercel URL is not a 404.
- `lib/base-path.ts` exports `apiUrl()`; `app/consult/consult-form.tsx` uses it for `fetch(apiUrl("/api/consult"))`. `next/link` and `next/navigation` prefix the basePath themselves.
- Eterna side: rewrite `/dala-dari` and `/dala-dari/:path*` to this deployment. `basePath` already prefixes `/_next/*`, so no separate `/_next` rewrite is needed.
- Env vars: see `.env.example` (`NEXT_PUBLIC_BASE_PATH`, `NEXT_PUBLIC_PARENT_URL`, `AI_GATEWAY_API_KEY`).

## Open design questions (defaults in place, pending confirmation from Natalia)

1. Footer links back to `https://eternalabs.tech` (`NEXT_PUBLIC_PARENT_URL`).
2. Footer keeps the "Part of ETERNA" line.
3. No stage badge.
