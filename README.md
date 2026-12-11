# Bitrock website

Next.js 16 (App Router) + Tailwind CSS v4. The homepage is built from the "Bitrock Website Homepage" design canvas.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
npm run lint
```

## Structure

| Path | What's there |
| --- | --- |
| `src/app/globals.css` | Design tokens (`@theme`), the `wdth-*` and `eyebrow` utilities, keyframes and hover/scroll interaction classes |
| `src/app/layout.tsx` | Fonts via `next/font`: Archivo (with the `wdth` axis), Nunito Sans, JetBrains Mono |
| `src/content/home.ts` | All homepage copy and data |
| `src/components/ui/` | Shared primitives: `Logo`, `SectionRule`, `SectionHeading`, `ButtonLink`, `CornerMarks` |
| `src/components/home/` | One component per homepage section |
| `public/images/` | Stock placeholder photos (see `CREDITS.md`) |

Client components (`"use client"`) are limited to the interactive pieces: `Capabilities` (accordion), `Coverage` (industry filter), `StatCounters` (odometer) and `Contact` (form state). Everything else renders on the server.

Below 900px (`desk` breakpoint) layouts stack to one column.

## Before launch

- **Logo**: `src/components/ui/Logo.tsx` is a placeholder wordmark. Put the official file in `public/brand/` and swap it in there.
- **Proposal form**: UI only, so submissions are not sent anywhere. Wire `handleSubmit` in `src/components/home/Contact.tsx` to a Server Action or form service.
- **Placeholder content**: stats, case studies, articles, `[YOUR EMAIL]` and social links in `src/content/home.ts`.
- **Photos**: Unsplash placeholders in `public/images/`. Replace them with Bitrock imagery.
