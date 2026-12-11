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

Client components (`"use client"`) are limited to the interactive pieces: `Capabilities` (accordion), `Coverage` (industry filter), `StatCounters` (odometer), `Contact` (form state) and `LivingBackground` (canvas). Everything else renders on the server.

Below 900px (`desk` breakpoint) layouts stack to one column.

## Living background

`src/components/background/` holds one fixed, transparent WebGL2 canvas behind the homepage content. It draws faint terrain contours and dust that breaks away from the hero chevron.

- Section colours are CSS, not canvas. `[data-bg="ink|sand"]` sections paint a `::before` layer at `z-index: -20`, below the canvas (`-10`), so they scroll natively with no lag and keep hard edges. Paper sections use the body colour.
- That layering needs ancestors of `[data-bg]` sections to avoid creating a stacking context: no `transform`, `opacity`, `filter`, `isolation` or `z-index` on `main`/`body`.
- Particles are scroll-driven: each leaves the chevron at its own scroll depth and lands as its resting spot reaches mid-screen. Scrolling back up reassembles the chevron. `data-dust` marks where they settle more thickly, and `data-chevron` marks the illustration they break away from.
- Performance: the canvas renders at up to 1.25× on desktop and 0.75× on phones (which also get a single noise octave and about 110 particles instead of 300). It runs at 30fps when the page is idle, pauses while the tab is hidden, and freezes into a still frame for `prefers-reduced-motion`. Without WebGL2 the page shows plain section colours.
- Tuning constants are at the top of `engine.ts` (parallax, morph speed, idle fps) and in `shaders.ts` (line colours and alphas).

## Before launch

- **Logo**: real logos are in `public/logos/` and rendered by `src/components/ui/Logo.tsx`, which crops each 500×500 PNG to its artwork. Re-measure the crop if a file changes. The large footer logo is the type-set `Wordmark` in the same file; `public/logos/footer-logo.png` is currently unused.
- **Proposal form**: UI only, so submissions are not sent anywhere. Wire `handleSubmit` in `src/components/home/Contact.tsx` to a Server Action or form service.
- **Placeholder content**: stats, case studies, articles, `[YOUR EMAIL]` and social links in `src/content/home.ts`.
- **Photos**: Unsplash placeholders in `public/images/`. Replace them with Bitrock imagery.
