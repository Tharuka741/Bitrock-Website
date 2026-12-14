@AGENTS.md

# Bitrock website: working context

Running notes for Claude on what has been built, what was decided and why, and what's open. Keep this up to date as work happens. README.md is the public intro for the repo, so keep it short and put working detail here.

## Scrolling

- `<html data-scroll-behavior="smooth">` in `layout.tsx` is required. Without it, the CSS `scroll-behavior: smooth` made Next's scroll-to-top on page changes animate, get cut short by the new page and leave the user near the footer.

- `html` has `overscroll-behavior-y: none` (user's request). The Mac trackpad and iPhone bounce past the top and bottom showed the paper colour above the dark hero and below the dark footer. Trade-off: no bounce at the page ends, and no pull-to-refresh on mobile browsers. Making the bounce show ink instead isn't simple: paper comes from the body background spreading to the whole canvas, and section colours rely on that (see Living background, layer 3).

## Working agreements

- Ask before any major decision (new libraries, structural changes, design changes beyond what was asked) and plan it together first.
- Don't commit unless asked. The folder is now a git repo (branch `test` as of Dec 2026).
- Match the design. When a requested change conflicts with something in the design (for example a line count or a layout), say so instead of quietly trading one off against the other.
- Check visual changes in a real browser (screenshots at 1440px, about 1280px and phone width) before reporting them as done. Run `npm run build` and `npm run lint`. Use `npm run build` to type-check: `tsc` alone fails on the generated `LayoutProps` types.

## Source design

The homepage implements the claude.ai design artifact `52c4c72a-8821-47d3-95be-3d78881cfb83` (design canvas `project/Main.dc.html`, "Bitrock Website Homepage").

Decisions made at the start:
- Tailwind CSS v4 with tokens in `@theme` (`src/app/globals.css`), plus a custom `desk` breakpoint at 900px (`desk:` and `max-desk:`).
- Fonts through `next/font`: Archivo with the `wdth` axis (`wdth-*` utilities), Nunito Sans, JetBrains Mono.
- All copy lives in `src/content/home.ts`.
- Proposal form is UI only for now.
- Photos are Unsplash placeholders (`public/images/CREDITS.md`).

## Logos

- `public/logos/main-logo.png`: header logo and small footer logo. The PNG is 500×500 with transparent padding. `src/components/ui/Logo.tsx` crops it to the artwork, so if the file changes, re-measure the crop.
- The large decorative footer logo is the type-set `Wordmark` (Archivo plus the SVG chevron) in `Logo.tsx`, at 20% opacity. The user tried `public/logos/footer-logo.png` (the version with the tagline) there and preferred the wordmark. That file is unused.

## Content changes

- How we work, step 05: the title is just "Implement" and the body is "We support execution with KPIs, progress reviews and periodic updates helping organisations stay on top." It must fit on 4 lines, like the other steps.
- The "Ways to engage" row that ended the homepage How we work section was removed (user's request). The section now ends on the stats. Engagement models live only on the Solutions page (`engagementModels` in `src/content/solutions.ts`).

## About page (`/about`)

Built in Next.js directly. The hero, Who we are and section 03 follow mockups the user supplied (concept and copy); section backgrounds stay as built.

- Hero (ink): breadcrumb (Home / About), "We turn evidence into direction." with "direction" highlighted, intro copy, and a tall photo on the right with two crop marks and a "NUGEGODA · COLOMBO · 6.87° N" tag.
- 01 Who we are (paper): heading "We help businesses decide with confidence and plan with clarity.", three paragraphs (the third covers Bitrock as the project and insights arm of Lyceum Global Holdings), then a scrolling photo strip (`PhotoStrip.tsx`): wide, portrait, wide, portrait, with captions. It runs to both edges of the window, so at rest the third photo is cut off at the right edge, and arrow buttons step one photo at a time (trackpad and touch scrolling work too). Photos line up with the content column at rest and at each snap point.
- 02 Vision & Mission (ink): dark and orange panels. Vision: "To be the most trusted partner for evidence-led decisions in South Asia and the markets beyond." Mission is confirmed by the user.
- 03 What we stand for (sand): "How we work with you." with four numbered rows: Confidentiality and integrity, Evidence first, Decision-focused, Actionable.
- 04 Stats (paper): reuses `StatCounters` and the homepage `stats`. Then 05 the homepage's Request a proposal section, then the footer.
- All copy is in `src/content/about.ts` and comes from the user (mockups and confirmed vision/mission). All four About photos are reused homepage placeholders.
- Section components are in `src/components/about/`.
- The header is a shared `SiteHeader` (`src/components/home/SiteHeader.tsx`), placed at the top of every page's hero. It is **sticky** (user's request): a spacer of `--header-h` (102px, or 106px from 900px wide) holds its place in the hero, and the bar itself is `position: fixed`, transparent and full height over the hero. Further down it hides while the user scrolls down and slides back in on any scroll up (6px threshold against trackpad jitter; keyboard focus inside it also brings it back), solid ink with a 1px inset line and slim at `--header-slim` (64px, or 72px from 900px wide). The user asked for this because the full and always-visible bar felt bulky (`.site-header` and `.site-header-bar` in `globals.css`). The line is an inset shadow so it adds no height. `html` gets `scroll-padding-top: var(--header-slim)` so anchor jumps land below the slim bar, and the Solutions accordion reads that value too. Nav links are ordered About, Solutions, Case Studies, Insights (user's request) in normal case. Uppercase was tried and dropped as too bulky. The footer keeps its own order. Hover and active states are "option A", picked by the user from three previews (crop marks, numbered index, sliding plate): header links (`.head-link`) are stone, and on hover two small mist crop marks (`.head-mark`, top-left and bottom-right) close in and the text turns white. The current page (`aria-current` from `usePathname`, which also matches child routes) keeps its marks in orange. The header button reads "Work with us" (still `#contact`). Nav and footer links are routes or `/#section` links via `next/link`, so they work from any page. The header button stays `#contact`, which exists on every page.
- `Contact` takes an `index` prop for its section number (08 on the homepage, 05 on About).
- The living background runs on `/about` too. The engine only draws particles when the page has a `[data-chevron]`, so About gets the contours only.

## Case studies page (`/case-studies`)

The index of all case studies. The individual case study page (`/case-studies/[slug]`) is designed next; until it exists, card links 404 and their prefetches log 404s in the console.

- Data: `src/content/case-studies.ts`, **dummy** (invented clients, figures and photos), shared with the homepage section, which shows the featured case plus the next five. Each entry has a slug, industry, short tag, region, year, client, title, the decision it answered, service, a headline metric and an image.
- Hero (ink): breadcrumb, "Decisions, backed by evidence." and a short intro. No stats: the user doesn't want the number of case studies emphasised anywhere (no counts on filters either).
- 01 Case studies (paper, one section in `CaseGrid.tsx`): no section heading (the user removed it because the hero already has the main title), straight into industry filter buttons (one swipeable row on phones), then the featured case as a full-width landscape photo with title, decision and result in a row beneath, then the rest two per row. The cases are open layouts with no boxes or borders: a large photo, industry and service, the title, the decision, a divider, then a big orange result. There's no year. Filtering by an industry drops the big featured treatment and shows every match, featured included, in the two-column grid.
- 02 Request a proposal (`Contact index="02"`), then the footer.
- All case photos stay in colour (user's request). On hover: a slow zoom (`.photo-zoom`), four ink corner marks that fade in and close in around the whole case, photo and text together (`.hover-corner`, the site's usual crop-mark frame), an orange arrow badge and an orange title.
- Dummy data has nine cases, so the featured case plus eight more fill even rows.
- Nav, footer and the homepage's "All case studies" link point to `/case-studies`.
- The hover arrow and corner frame live in `src/components/ui/HoverMarks.tsx`, shared with the insights page.

## Insights page (`/insights`)

The article index. The user chose listing only for now; the single article page (`/insights/[slug]`) comes later, so card links 404 until then.

- Data: `src/content/insights.ts`, **dummy** (ten invented articles reusing placeholder photos), kept newest first. The first entry is the lead article. Each has a slug, kind (Essay, Brief, Industry note, Guide), read time in minutes, ISO date, title, summary and image. `formatDate` gives "26 NOV 2026" with fixed three-letter months (en-GB's "SEPT" was avoided on purpose). The homepage Insights section shows the three latest from the same list.
- Hero (ink): breadcrumb, "Notes / from the / field." on three lines with "field" highlighted, and a short intro. The user wants it the same height as the case studies hero at every width: both titles are three lines that never wrap on desktop (`desk:whitespace-nowrap`; at about 900px the case studies title used to wrap to four), and both intros get `min-h-[4lh]` so text wrapping can't make them differ. Keep the two in step if either changes.
- 01 Articles (paper, `ArticleGrid.tsx`): filter buttons by type (Essays, Briefs, Industry notes, Guides; no counts), then the latest article as a lead (large photo beside type, read time, title, summary, date and "Read article"), then the rest three per row (two on tablets, one on phones). Cards are open like the case studies: photo, type and read time, title, a three-line summary, a divider and the date. Same hover as case studies (zoom, corner frame around the whole card, arrow, orange title). Filtering drops the lead treatment and shows every match in the grid.
- 02 Request a proposal (`Contact index="02"`), then the footer.
- Nav, footer and the homepage's "All insights" link point to `/insights`.

## Solutions page (`/solutions`)

Implements `project/Solutions.dc.html` from the design artifact. The user asked to keep the site's existing backgrounds and page format, so the design's topo SVG and its own header and footer are replaced by the usual hero (grid plus glow, with the living background behind it), `SectionRule`, `SectionHeading`, `Contact` and `SiteFooter`. All copy is in `src/content/solutions.ts`, and section components are in `src/components/solutions/`.

- Hero (ink): breadcrumb, "Six solutions. One decision cycle." with "One" highlighted, intro, and a "Jump to a solution" index (number, title, stage).
- 01 Where we help (paper, `WhereWeHelp.tsx`, data `helpNeeds` in `solutions.ts`, styles `.need-*`). It replaced the earlier "decision cycle" section (user's request, from the design's newer `Solutions.dc.html`). Rule "WHERE WE HELP · FOUR NEEDS · SIX SOLUTIONS", heading "What do you need to do?". Four separate outlined cards (16px apart), each with an icon, "I NEED TO", the need (Understand, Decide, Grow, Improve & modernise), a line of copy and chips linking to its solutions. Hover or focus turns a card dark, fills its own top bar orange, turns the icon orange and lifts the outlined number. Below the cards a dashed "MORE THAN ONE NEED?" strip links to `#contact` ("Talk to us →"). Four columns from 1280px wide (below that four were too tight and titles were cut off), two on tablets, one on phones. The card titles shrink slightly with the card (`min(30px, 13cqi)`) and the heading doesn't shrink (`shrink-0`), so it stays on two lines down to about 390px.
- 02 Our solutions (sand, `SolutionsAccordion.tsx`, client): six accordion items, one open at a time, all closed on load (user's request). Closed items show a thumbnail. Open items show the intro, deliverables A–F, "Request a proposal" and "Related case studies" (to `/case-studies`), plus a photo and a "Typical engagement" box. Each item's id is its anchor (`/solutions#data-analytics` and so on). Any same-page link to that hash (hero index, "Where we help" chips, footer) and a hash on arrival or typed in the address bar open the item and scroll to it. When jumping, the previously open item closes instantly (`data-instant`) so the scroll lands exactly. If it animated, its thumbnail sliding back would rewrap its title and push the target down.
- 03 How we get to the answer (ink, `Methods.tsx`): research methods and strategy frameworks as tags, on the dot pattern used by About's Vision & Mission.
- 04 Ways to engage (paper, `WaysToEngage.tsx`): Project-based, Retainer (dark) and On-demand briefs.
- 05 Request a proposal (`Contact index="05"`), then the footer.
- The nav and the footer's Company link go to `/solutions`, and the footer's Solutions column links to each item's anchor. The homepage Solutions section (`SolutionsOverview`) keeps its `#services` id.
- Photos are the user's images from `public/images/new`, the same one per item as the homepage capability tiles (`image` in `solutions.ts`; keep the two lists in step).

## Hero heights

The user wants two sets of matching heroes:
- Home, About and Solutions share one height on desktop through `.hero-fill` in `globals.css`. Its `min-height` follows the homepage hero's natural height (the tallest of the three, 829px at 900px wide rising to 942px) with a few px spare. The section becomes a flex column and the content block uses `desk:my-auto`, so About and Solutions centre their content in the extra space. If the homepage hero's content changes, re-measure and update the `clamp()`. `SiteHeader` and the homepage scroll cue have `w-full` so they keep full width in that flex column. Below 900px the three stack to very different heights (about 1,360px, 1,190px and 1,100px on a phone) and are left at their natural height.
- Case Studies and Insights: see the Insights page section.

## Interactions

- **Solution tiles** (homepage section 02, `SolutionsOverview.tsx`, `.sol-tile` and `.sol-tile-*` in `globals.css`, data `solutionTiles` / type `SolutionTile` in `home.ts`). Renamed from "Capabilities" on screen and in code (user's request): the rule reads "02 — SOLUTIONS" and "SIX SOLUTIONS · ONE DECISION CYCLE", the intro says "Engage one solution…" and open tiles are tagged "SOLUTION 0X / 06". The names differ from the Solutions page's own `solutions` data and `.sol-*` classes on purpose, so the two never clash. The section keeps its `#services` anchor (the hero's "Explore our solutions" jumps there), so saved `/#services` links still work. They follow the design's newer tile layout (user's request, Dec 2026). Only the tiles changed; the section heading and copy did not.
  - Row is 660px tall on desktop. Every tile stays mounted and animates `flex-grow` (4.6 when open, 1 when closed; the last tile is 1.6), so the opening and closing tiles resize together.
  - Closed: number, line icon, vertical title and a round "+". On hover the icon turns orange and lifts, the title nudges up and the "+" fills orange and turns.
  - Open (ink): an orange bar runs across the top, then a photo is revealed by five ink bands retracting right to left (`.sol-tile-strata`), with paper crop marks. Over the photo are a "CAPABILITY 0X / 06" tag and the icon on an orange square. Below are the title, description, a two-column list with orange squares (one column when the tile is under 340px inside) and "Explore {short} →", which goes to `/solutions#<id>`. The user approved those links; they had been removed earlier.
  - Photo height is `--sol-tile-img-h`: 300px from 1280px wide, down to 200px at 900px, so the list and link always fit in the row. Checked for every tile from 900 to 1440. The photos are the user's own images from `public/images/new` (`image` in `solutionTiles`, `home.ts`; the Solutions page uses the same ones). All six are renders, named after their capability: `market research.png` (glowing cube in a bronze grid), `data analytics.png` (amber data terrain), `corporate.png` (exploded bronze blocks), `go to market.png` (amber ribbon between stone platforms), `operations.png` (stone to amber glass bar; it was "operations .png" with a stray space, renamed) and `business transformations.png` (concrete cube dissolving into light). The user picked these by naming the files; to swap one, replace the file under the same name.
  - Details fade in once the tile is mostly open. They're laid out at the final open width (`--sol-tile-open-w`), so they never reflow mid-animation. If the row's gaps, padding, borders or flex shares change, update that `calc()`.
  - Hover opens a tile after a 110ms delay; click and keyboard focus open it at once.
  - The last tile ("Not sure where to start?") is dark with an orange glow that drifts on hover (`.sol-tile-cta`), as in the design (user's choice).
  - Phones: tiles stack. Closed tiles are a row (number, icon, title, "+"); the open one shows the photo on top.
- **How we work photos** (`.photo-bw` inside `.photo-group`):
  - Black and white by default. The hovered panel's photo returns to colour with a 4% zoom. This only applies under `(hover: hover)`, so touch screens keep the colour.
  - Panels stay equal width. The design's widen-on-hover had never worked because of a CSS conflict. Once fixed, it rewrapped the other panels' text and knocked the big numbers out of line, so it was dropped. Offer it to the user again only with a fix for that.
  - Step text is white and semibold. Bold (700) pushes step 05 past 4 lines at 1440px. At about 1280px, step 05 runs to 5 lines.
- **Wipe buttons** (`.btn-wipe` in `globals.css`, the user's chosen "option A"): used for the header's "Work with us" and every "Request a proposal" (home hero, footer, the Solutions accordion) and the form's "Send request" (dark). They have a 1.5px outline; on hover a second colour wipes across from the left and `SlideArrow` (in `ButtonLink.tsx`) slides out and back in. Default is orange with an ink wipe, for dark sections. `.btn-wipe-dark` (`ButtonLink variant="dark"`) is ink with an orange wipe, for light sections. `.btn-wipe-ghost` (`variant="ghost"`, the hero's "Explore our solutions") is a slate outline that fills with paper and dark text. `.btn-arrow` is fixed at 1em tall because the arrow glyph comes from a fallback font and otherwise made buttons with an arrow 3px taller. `ButtonLink`'s `primary` variant is a wipe button, and its padding is 1.5px less to keep the old size.
- **Tailwind gotcha**: component classes are in `@layer components`, which utilities override. Don't set the same property as a utility (for example `flex-[1_1_0]`) on an element whose component class changes it on hover.

## Living background

The user specified four layers. Layers 1–3 are done; layer 4 is next. The brief: "avoid making it too flashy, balance performance, readability and interactivity."

Guardrails:
- Text always wins.
- One engine for the whole effect.
- Pause when the tab is hidden.
- Lighter on phones.
- Reduced motion freezes the animation.
- No new colours or gradients.
- No chevrons beyond the hero.

Code is in `src/components/background/`: `LivingBackground.tsx` (canvas), `engine.ts` and `shaders.ts`. It's plain WebGL2 with no libraries; the user chose that.

- **Layer 1, terrain contours.** Simplex-noise contour lines drift with scroll. Lines are Sand `#E9E5DF` on light sections and Charcoal `#3A3834` on dark ones, with faint orange only where two fields cross.
- **Layer 2, particles.** Particles break away from the hero chevron and settle further down the page. The movement is driven by scroll, not time: each particle leaves at its own scroll depth and lands as its resting spot reaches mid-screen, and scrolling back up reassembles the chevron. The user asked for this explicitly. `data-chevron` marks the source and `data-dust` marks where more particles settle (stats, Why Bitrock). The dot layout is shared with the SVG through `src/lib/chevron.ts`.
- **Layer 3, section colours.** These are CSS, not canvas. `[data-bg="ink|sand"]` sections paint a `::before` at `z-index: -20`, under the transparent canvas at `-10`. That keeps borders solid and lag-free when scrolling. Ancestors of those sections must not create a stacking context: no `transform`, `opacity`, `filter`, `isolation` or `z-index` on `main` or `body`.
- **Performance.** Render scale is up to 1.25× on desktop and 0.75× on phones. Phones also get one noise octave and 90 particles instead of 220. The canvas runs at 30fps when idle and at full rate while scrolling. Reduced motion shows a frozen frame, and the page falls back to plain colours without WebGL2.
- **Tuning.** Constants are at the top of `engine.ts` (parallax, morph speed, idle fps) and in `shaders.ts` (alphas and line widths).
- **Feedback history.**
  - The first pass was too strong and hurt readability, and the dark/light borders glitched while scrolling. The alphas and motion were toned down, and the colours moved to CSS.
  - The user then asked for solid section borders with no fade.
  - The user then asked for the particles to be scroll-driven.

## Open items

- **Layer 4** (next): cursor glow on dark sections, image parallax, living grain. Keep it as restrained as layers 1–3. Interaction with the grayscale step photos needs thought.
- **"1 Issue" badge** in the Next.js dev overlay on the user's dev server. It was probably Next's missing `data-scroll-behavior` warning, now fixed. Confirm with the user that the badge is gone.
- About page photos are reused homepage placeholders and need real Bitrock photography.
- Case studies are dummy data; the individual case study page is next.
- Articles are dummy data; the single article page (`/insights/[slug]`) is still to design.
- Before launch: wire up the proposal form, replace the placeholder stats, case studies, articles, `[YOUR EMAIL]` and social links, and replace the photos.
