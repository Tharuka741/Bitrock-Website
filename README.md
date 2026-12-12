# Bitrock website

The marketing site for Bitrock, a market research and corporate strategy firm based in Colombo. Built with Next.js 16 (App Router), React 19 and Tailwind CSS v4.

## Getting started

Requires Node.js 20 or later.

```bash
npm install
npm run dev     # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build |
| `npm start` | Serves the production build |
| `npm run lint` | ESLint |

## Project structure

```
src/
  app/                  layout, page, global styles and design tokens
  components/
    home/               one component per homepage section
    ui/                 shared pieces: logo, buttons, headings, section rules
    background/         the animated WebGL background behind the homepage
  content/home.ts       all homepage copy and data
  lib/                  shared helpers
public/
  logos/                Bitrock logos
  images/               photography (placeholders, see CREDITS.md)
```

To change homepage copy, edit `src/content/home.ts`. Colours, fonts and spacing tokens are in `src/app/globals.css`.

## Before launch

- **Proposal form**: the contact form is UI only and doesn't send submissions anywhere yet.
- **Placeholder content**: stats, case studies, articles, the contact email and social links are samples.
- **Photos**: the images in `public/images/` are Unsplash placeholders, to be replaced with Bitrock photography.
