# DTEA website

The new website for the Digital Transformation Ethiopia Association (dtea.et), built with Next.js 15 and React 18
on top of a "classic site" starter template, in DTEA's "Violet Night" colours.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm start
```

Fonts are self-hosted through `@fontsource` packages (including Noto Sans Ethiopic for Amharic),
so the build does not need Google Fonts.

To serve under a sub-path for a preview (for example `/preview`), set `NEXT_PUBLIC_BASE_PATH=/preview`
at build time. Use `asset("/img/...")` from `lib/asset-path.ts` for every `<img>` and CSS background.

## Deploy a preview on Vercel

1. In Vercel, choose **Add New > Project** and import `CoolNietzsche/dtea-landing-page`.
2. Keep the defaults (Framework: Next.js, build `next build`). No environment variables are needed.
3. Deploy. Every push to `main` redeploys; every pull request gets its own preview link.

The preview tells search engines not to index it, so it never competes with the live dtea.et.
When DTEA approves the switch, set `NEXT_PUBLIC_SITE_LIVE=true` on the live deployment and redeploy.

## Where things live

| Path | What it is |
|---|---|
| `lib/site.ts` | **Start here.** DTEA name, logos, menu, contact details, side-panel action. |
| `app/(site)/layout.tsx` | Font imports, header, footer, motion. |
| `app/(site)/site.css` | The whole design system. Colours and fonts are tokens at the top (`--cl-accent`, `--cl-dark` ...). |
| `app/(site)/page.tsx` | Home page, all sections, with DTEA content. |
| `app/(site)/about`, `faq`, `contact` | Inner pages, still template placeholders. |
| `components/site/` | Building blocks (below). |
| `public/img/` | Placeholder images, each labelled with its slot name and size. Logos are temporary text placeholders. |

## Building blocks

| Component | Use |
|---|---|
| `Header` | Glass menu over the hero. Turns white when scrolled, hides on scroll down. Dropdowns on desktop, drawer on mobile, side panel. |
| `Footer` | Big scrolling words, link columns, contact, copyright. |
| `SmoothScroll` | Lenis smooth scroll, `[data-reveal]` fade-up (`data-delay` in ms), `[data-count]` count-up. Off for reduced motion. |
| `Marquee` | Text that scrolls sideways without end. |
| `ScrollFillText` | Large statement whose words darken as you scroll. |
| `Tag` | Small label above headings, written `// Label`. |
| `PageBanner` | Photo banner with title and breadcrumb for inner pages. |
| `HoverList` | Numbered list; the photo beside it changes on hover. |
| `QuoteSlider` | Dark band with one slide at a time and floating bubbles. Used for Events on the home page. |
| `CardRow` | Horizontal snapping row of cards with arrows. Used for the member directory preview. |
| `ContactBlock` / `ContactForm` | Form plus contact details. The form opens the visitor's email app (no backend yet). |
| `CtaBand` | Dark closing band with one or two buttons. |

## Status

Done:
- Home page with real DTEA content from dtea.et (pillars, programs, engagement projects, how to join, membership plans in Birr, events, member directory preview, contact, library).
- Violet Night palette, Amharic font, self-hosted fonts.
- Fixed a template bug: `QuoteSlider` used a class with no styles.
- Checked at 1440px and 390px: no console errors, no broken images, no horizontal scroll.

Also done:
- Real DTEA logo (dark on white, white version for dark backgrounds) in `public/img/`.
- Gallery: photo band on the home page and `/gallery` with albums, filters and a full-screen viewer (`lib/gallery.ts`).
- Real content on Home, About (vision, mission, president, milestones, partners), FAQ and Contact.

Photos: event photos live in `public/img/gallery/`. Ethics First photos are loaded from dtea.et/ethicsdesk for now;
run `node scripts/localize-photos.mjs` on a machine with internet access to copy them into the repo, then set
`ETHICS_BASE` in `lib/gallery.ts` to `/img/gallery/ethics`.

Also done (13 Dec):
- Hero is a slider with no controls: five photos cross-fade every 6 seconds (`components/site/HeroSlider.tsx`, photos in `public/img/hero/`).
- 27 new photos from the personal data protection dialogue in `public/img/gallery/ppd/`.
- Team page (`/team`, data in `lib/team.ts`) with the Executive Board members known so far.

Waiting on DTEA:
- Member company names, sectors and logos for the member directory.
- Full Executive Board list, Yonas's surname and photo, and one line on each member's responsibilities (`lib/team.ts`).
- Confirm Hailu Bogale's photo: the Ethics Desk captions that photo "Hailu Kassaye".
- Confirm the dialogue date: the hall banner says 28 Sep 2026, the LinkedIn poster says 26 Sep 2026.
- Phone number, street address and office hours (`lib/site.ts`).
- More event photos (Digital Ethiopia Award, Netpreneur cohorts) and the DTEA Association Profile PDF.

Next to build:
1. Membership: online signup, payment with Chapa (Telebirr, CBE Birr, cards), receipts and member certificates.
2. Members' portal: login, profile, dues and renewals, invoices, certificate download, members-only documents.
3. Searchable member directory (public), fed by member profiles.
4. Events: list and detail pages, registration, QR tickets.
5. Policy and research library: filterable documents (position papers, research, Ethiopian law).
6. Admin panel for DTEA staff (planned: Payload CMS with Postgres).
7. Inner pages (About, FAQ, Contact) with real content, and the Ethics Desk brought into the site.

## Rules for whoever builds on this

1. Real content only. Don't make up figures, members, testimonials or dates. Use a clear `[placeholder]` and list what is missing.
2. Plain, human copy. No buzzwords, no em dashes.
3. Check every pass at 1440px and 390px: no console errors, no broken images, no horizontal scroll, menu and links work.
4. Change the look through the tokens at the top of `site.css` before touching individual rules.
