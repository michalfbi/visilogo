# VisiLogo design system (Bold)

## Filmy dla nieruchomości: standalone page (29 Dec 2026)

- `/filmy-dla-nieruchomosci` (`pages/PropertyFilmPage.jsx`, styles `styles/nieruchomosci.css`, scoped under `.pf`). Michał asked for a premium real-estate look. Blue hour palette: dusk blue `#111a24`, mist `#e6eaed`, lamp `#f2ae6c` for actions only. Instrument Sans throughout (500 headings with -.03em tracking, 400 text; Michał asked for a more professional face on 29.12, so no Tenor Sans), square corners, hairlines. Media come in several widths (hero up to 3200 px) because Michał views the site on a ~3400 px screen: never ship one small file stretched full width.
- Signature: the camera walk (range input drives an all-keyframe film and a floor plan). `CAM` in the page repeats the camera path of the rendered scene; change both together.
- Media in `public/media/nieruchomosci/` come from our own Blender scene, not from any agency. The page says so. Never use an agency's photos here without its written consent.
- Price 199 zł a film (Michał, 29 Dec 2026), shown as "od 199 zł".

## Filmy na social media: standalone page (7 Dec 2026)

- `/filmy-na-social-media` (`pages/VideoPage.jsx`, styles `styles/filmy.css`, all scoped under `.fsm`). Michał asked for a subpage that feels like a separate site: dark, animated, VisiLogo orange and the V mark, headings in Geist 600 (he asked for a more minimal face). It is the only page outside the site look; do not copy it elsewhere.
- `Layout.jsx` renders paths in `STANDALONE_PATHS` without the site nav, footer and call bar. The page has its own header with "Strona główna" and a footer link back home.
- Prices (net a month): 2 films 390, 4 films 690, 8 films 1 290, 12 films 1 790 zł, decided by Michał on 7 Dec 2026. Plans live in the page, not in `offer.js`; buttons go to the page's contact band.
- Media in `public/media/filmy/` (540×960 30 fps copies of the tip series and posters). `SHOW_CLIENT` (off, waiting for the client's consent) shows the ŁadujRower.pl block; its images are not in the repo yet.
- Linked from the footer and under the social media care plans on the home page.

## Audyt strony w 60 sekund (4 Dec 2026)

- Pages: `/audyt-strony` (`pages/AuditPage.jsx`) and three ad pages `/audyt-strony/gabinety-stomatologiczne|warsztaty-samochodowe|uslugi-lokalne` (same layout, copy in `src/data/audit.js`). `/audyt` redirects there. Report: `/raport-audytu?id=…` (`pages/AuditReportPage.jsx`), prerendered as a loading shell, noindex, out of the sitemap; `?pdf=1` opens print. Terms: `/regulamin` comes from the legal stream's branch.
- Form: `components/AuditForm.jsx` (can be dropped into any page). Consent texts are versioned and must match `netlify/audit/consent.mjs` word for word; the marketing box is always unticked by default. On phones the page-head bullets hide so the form follows the headline.
- Backend: Netlify Functions in `frontend/netlify/functions` (`/api/audyt` POST, `/api/audyt/:id` GET, background run, daily clean-up), logic in `frontend/netlify/audit`. Problems, hours and the plan come from measured facts in `findings.mjs`; the AI (Claude) only answers yes/no questions about the phone screenshot. Plan prices mirror `offer.js` (a test checks this).
- Styles: `src/styles/audyt.css`, loaded last. Score rings use `--v`; the plan card is `plan--lead`; print hides nav, footer and actions.
- Tests: `yarn test:audit`. Local run on real sites: `yarn audit:local <adres>` (needs PageSpeed key or local Lighthouse).

## Social media care (1 Dec 2026)

- Asked for by Michał: a section with social media care and prices a little under the market. Home page section `components/SocialCare.jsx` (id `social-media`, grey band, right after Pricing), the same three plan stickers as every other set. Also a fourth set on `/cennik` and a footer link. Not in the nav (six links is the limit) and not in the home pricing switcher.
- Data: `socialPlans` and `socialSet` in `src/data/offer.js` (490 / 1 090 / 1 690 zł net a month). Plans are in `allPlans`, so `/zamowienie/social-*` works.
- Paid ads are not part of any plan. Photos and video come from the client.

## Realizacje (30 Nov 2026)

- Page `/realizacje` (`pages/WorksPage.jsx`) and the "Ostatnie realizacje" strip on the home page (`components/RecentWorks.jsx`, after Services). Data and copy: `src/data/works.js`. Styles: `src/styles/realizacje.css`, loaded last.
- Two real sites since 1 Dec 2026: autotest-ap.com and odzew.tech (marked "Projekt własny"); cleanride-oswiecim.pl was removed at Michał's request. The home strip is two columns and its lead reads "Ostatnie realizacje wykonane przez VisiLogo" (his wording). Copy describes only what a visitor can see on the live site: no results, no client quotes, no numbers we cannot point to.
- Screenshots live in `src/assets/realizacje/` as WebP: `*-desktop` 1374×800 (1440 px viewport), `*-thumb` 760×443, `*-phone` 480×922 (375 px viewport), two details per site at 1100×600. Retake them after a bigger change on a client's site and update `WORKS_AS_OF`.
- Frames are drawn in CSS (`components/WorkFrames.jsx`): browser window with one orange dot, phone with an orange shadow. Same pen as the rest: 2px ink edge, hard shadow.
- The nav has six links now, so the burger takes over at 72rem instead of 64rem (rule at the top of `realizacje.css`).

## Cookie banner and measurement (30 Nov 2026)

- `components/CookieConsent.jsx`, styles in `styles/consent.css` (loaded last). A dark bar across the whole bottom of the page with a 4px orange top line (asked for by Michał so that more visitors notice it and choose; before that it was a small card in the corner). On phones it sits above the call bar. Not a modal: the page stays usable behind it.
- It exists only when `META_PIXEL_ID` or `GA_MEASUREMENT_ID` is set in `lib/site.js`. With both empty there is no banner, no footer link and the privacy policy says the site does not track.
- Agree and refuse are one click each and the same size. Never restyle one to be weaker than the other.
- Nothing is requested from Google or Meta before consent (`lib/tracking.js`). No form values go to either tool.
- The banner must not be in the prerendered HTML: it opens in an effect and skips ReactSnap.
- In prerendered pages never put plain text next to a `{expression}` inside one element: build the whole sentence as one string (hydration breaks otherwise; see `pages/PrivacyPage.jsx`).

## "Rysunek" pass (29 Nov 2026, evening) — CURRENT

Asked for: another typeface, more graphics, less orange. File: `frontend/src/styles/rysunek.css`, loaded last, on top of the sticker system in `stoper.css`.

- **Type:** headlines in Bricolage Grotesque 800 (variable, optical size axis, self-hosted in `src/fonts/`, SIL OFL), sentence case, tracking -0.03em. Body stays Geist. The wordmark stays Schibsted Grotesk 700. Big Shoulders Display is gone.
- **Colour:** white, `#f2f3f0` and ink `#16181b` carry the page. Orange only on the primary button, numerals, hover shadows and one detail per drawing. Hero and contact are grey dotted grounds (`--dots`), the recommended plan is the ink sticker with an orange shadow.
- **Graphics:** `components/Art.jsx` holds ten drawings (new, repair, refresh, care, talk, sketch, build, launch, question, send) plus `Burst` and `Squiggle`. All are `aria-hidden`, carry no text, and take their look from classes `a-l a-d a-w a-p a-k a-o a-lw a-wn a-n`. Used in service rows (instead of the row number), process steps, FAQ, contact and subpage heads (`PageHead art="…"`). Reviews are speech bubbles, PageSpeed scores sit in rings drawn from `--v`, industries have 64px icon stickers.
- **Rule:** new drawings use the same pen (3px ink outline, flat fills, at most one orange shape) and sit in a `.art` tile.

## "Plakat" pass: the Odzew look in VisiLogo colours (29 Nov 2026, night)

Michał asked for the style of his other site, odzew.tech, with VisiLogo's colours. This replaces the dark "Noc" theme (`night.css` is deleted; its section below is history). Lives in `frontend/src/styles/stoper.css` (loaded last) and `frontend/src/fonts/`.

- **Type.** Headlines in Big Shoulders Display 900, uppercase, line-height 0.92 (variable font copied from the Odzew repo, SIL OFL). Body stays Geist. The wordmark and footer mast stay Schibsted Grotesk 700: that is the logo.
- **Colour blocks, full bleed.** Orange hero and orange contact block, ink process band, ink speed band and footer, white and light-grey sections between. `--panel-inset` and `--radius-panel` are 0; blocks are separated by 2px ink rules.
- **Stickers.** Cards have a 2px ink edge and a hard offset shadow (`--shadow-card: 6px 6px 0 ink`), no soft shadows or glows. The recommended plan is the orange sticker. Small labels are ink tags, uppercase, turned 1–2 degrees.
- **Buttons.** Pills with a 2px ink edge. Hover moves them up-left and throws a hard shadow (`--throw`), press pushes them in.
- **Hero showcase.** Same component, drawn as flat stickers (no 3D tilt).
- Phones: the H1 scales with the viewport under 40rem (fits 320px). Contrast, overflow and hydration checks pass.

## "Noc" pass: dark theme (29 Nov 2026, late evening)

Michał picked "dark, technological" for the whole site. Lives in `frontend/src/styles/night.css` (loaded last).

- The theme is the `:root` variable block: dark ground (`--color-paper` 10.5% L), light ink, translucent rules. Components read variables, so they follow.
- Panels that were dark before (`.hero`, `.section--ink`, `.cta-band`) were written against the light values (they use paper as text colour), so `night.css` restores the light values inside them. New dark-on-dark pieces must not use `--color-paper*` as a text colour.
- Glass: cards get a 1px translucent edge and a faint top light; the score card in the ink band is real glass (backdrop blur). Glow: primary buttons, the recommended plan, step dots, stars.
- The process band is dark glass with an orange-lit line (the orange block from the previous pass is gone).
- Checked with an automated contrast pass on 8 pages (no text under 4.5:1, large text 3:1) and the usual overflow and hydration checks.

## "Pracownia" pass (29 Nov 2026, evening)

Asked for by Michał: the site of a web studio has to impress more; keep the colours and the logo, change the rest. Lives in `src/styles/atelier.css` (loaded last) and `src/components/HeroShowcase.jsx`.

- **Type.** Schibsted Grotesk 800 for H1/H2 (tracking -0.032em, word-spacing 0.07em so words do not run together), 700 for H3. The wordmark and the footer mast stay at 700: that is the logo. Body stays Geist.
- **Hero.** Copy left (7 of 12 columns), the product right: `HeroShowcase` draws a browser window and a phone with a placeholder site, a speed gauge and a lead toast, all in HTML/CSS, `aria-hidden`. Names inside are placeholders ("Twoja firma"), never a client. The gauge number comes from `PAGESPEED` in `site.js` (this site's own score). It builds in once on load and leans towards the pointer (`--px/--py` from `motion.js`). Under 75rem it sits below the copy and runs off the bottom edge of the panel; the phone hides under 40rem.
- **Services.** Four full-width rows (number, big name, text, price and link). A row turns ink on hover.
- **Colour blocking.** The process band is the one orange block (`.section--band:has(.steps)`); do not add a second one. Dark stays for the hero, the speed proof and the footer.
- **Progress line.** `body::before`, 3px, driven by `--scroll` (registered, non-inheriting) from `motion.js`.
- **Phones.** The H1 scales with the viewport under 40rem so "świętokrzyskiego" fits a 320px screen at weight 800. Check this again if the headline changes.

## Signature pass: "Punkt i linia" (29 Nov 2026)

Look, layout and motion only. Copy, section order, markup, links and forms were not touched; the build's text was compared page by page with the previous build (28 pages, no differences).

- **Idea.** The mark is a V with an orange dot and the hero is a field of lines, so the system is: thin ink lines that draw themselves, and one orange point that marks what matters (current nav item, step starts, review authors, the phone card).
- **Type.** Same two families (Schibsted Grotesk, Geist, self-hosted). Bigger contrast: hero H1 up to 5.5rem at 0.98 line-height, section H2 up to 4rem, display tracking -0.036em.
- **Hero.** H1 across the panel, lead left and both buttons right on one row (stacked under 75rem), proof line on a hairline. The orange light is `.hero__panel::before`; `src/lib/motion.js` moves it after the pointer with `--gx/--gy` (transform only). On touch devices it stays in the corner. This is the one showpiece; do not add another.
- **Sections.** Reviews: ruled columns stepping down, no boxes, quotes in the display face. Industries: 7/5 zigzag of wide (tinted) and narrow (white) cards. Process: steps on one line, each starting at an orange point. Pricing: the recommended plan is the dark card, raised 14px. Bands carry a faint dot grid; ink bands and the footer get a soft light instead of a flat fill. Portrait sits on a drawn offset frame.
- **Motion.** Entrance: one sequence in the hero and in `.page-head` (CSS only, under 1s; the H1 starts at 30% opacity so the largest text is readable from the first frame). Scroll: `motion.js` marks blocks below the fold with `data-rv`, reveals each once (620ms, 440ms on phones, stagger only on desktop) and then removes the hooks. Content is visible by default: no script, prerender (ReactSnap) or reduced motion means nothing is hidden. Only `transform` and `opacity` animate.
- **Where.** All of it lives in `src/styles/signature.css` (loaded last) and `src/lib/motion.js` (armed per page in `App.js`).

## Facebook section (29 Nov 2026)

- `FacebookFeed.jsx` sits on the home page after the founder block, on `section--band`. Left: heading, one sentence, the follow button. Right: `.fbcard`.
- First paint shows our own copy of the newest post from `src/data/facebook.js`. Nothing is requested from Facebook until the visitor presses "Pokaż najnowsze posty"; then the Page Plugin iframe replaces the copy. The choice lives in `localStorage` (`visilogo:facebook-feed`) and "Ukryj posty" clears it. Keep it this way: the privacy policy describes exactly this behaviour.
- After each new Facebook post, update `src/data/facebook.js` (date and text as published).
- Post lines are separate `<span>` blocks, not newline characters, so the prerendered HTML and React agree.

## Focus pass (28 Nov 2026): what the site sells now

The look below is unchanged. What changed is the offer and the page set:

- The site sells three things only: new websites, website repair (with refresh), and monthly care. Branding, social media, ad campaigns and print packages are gone from the pages; a few survive as add-ons in the price list.
- All prices, packages, terms and single jobs live in `frontend/src/data/offer.js`. Contact facts, the Google rating and PageSpeed scores live in `frontend/src/lib/site.js`. Change them there, nowhere else.
- Pages are in `frontend/src/pages/`: Home, SitesPage (`/strony-internetowe-kielce`), RepairPage (`/naprawa-stron-internetowych`), CarePage (`/opieka-nad-strona`), PricingPage (`/cennik`), ProcessPage, Checkout, PrivacyPage, NotFound. Shared blocks for service pages are in `components/studio/blocks.jsx`.
- Every page sets its head through `components/Seo.jsx`. `public/index.html` carries no title or meta tags on purpose.
- Every form shows `PrivacyNote`; marketing consent (`ConsentCheckbox`) is always optional. Forms post through `lib/leads.js`.
- Prerender rule: react-snap snapshots the DOM, so adjacent text nodes merge and Suspense markers are missing. To keep hydration clean, write mixed text as one template string (`{`Zadzwoń: ${PHONE_DISPLAY}`}`), avoid leading or trailing spaces in text, and do not add `lazy()` routes or `<Suspense>`.
- `scripts/postbuild.js` runs after react-snap: it flattens `x/index.html` to `x.html`, writes `sitemap.xml`, and fails the build when a page lacks exactly one title and one canonical. New routes go into `reactSnap.include` in `package.json`.
- Styles added in this pass are in `frontend/src/styles/focus.css` (loaded last): nav phone, hero trust line, score card, phone card, job lists, mobile call bar.
- Removed: industry pages (`/komisy`, `/trucki`, `/busy`), the configurator and its popup, the PDF report band, the invented case studies. Old addresses redirect in `public/_redirects`.

---

Restyled on 16 Nov 2026. The layout, sections and copy below are still the Studio build of 2 Nov; the look is now set by `frontend/src/styles/bold.css`, loaded last. Where this section and the older Studio notes disagree, this section wins.

## Bold layer (current look)

- Direction: clean white ground, near-black ink, one orange. Heavy grotesk heads, soft rounded cards and buttons, dark rounded panels set 20px in from the page edge (hero, ink bands, footer).
- Tokens: `bold.css` overrides the palette, `--font-display`, `--display-weight` (600), radii and shadows from `tokens.css`. Change values there, not in `tokens.css`.
- Type: display is Schibsted Grotesk 600/700 (self-hosted via @fontsource), tracking -0.032em. Body stays Geist 400/500. Hedvig Letters Serif is gone.
- Radius: panels 28px, cards 22px, small cards 16px, controls 12px, tags are pills.
- Buttons: 52px, no border. `.btn` is ink with white text, `.btn--primary` is orange with ink text, and any non-primary button on a dark panel turns white. Arrow icons nudge up-right on hover.
- Cards: white, 1px `--color-rule` edge, one soft drop shadow (`--shadow-card`). No crop marks, no dot grid, no grain, no glass blur.
- Hero: `.hero__panel`, dark, copy bottom-left, flowing accent lines drawn in SVG in `Hero.jsx`. The wordmark construction drawing was removed.
- Footer and `.section--ink` are dark panels; `.section--band` is a light grey panel. The footer re-scopes the ink/muted/rule tokens to light values.

---

# Earlier notes: Studio (layout and structure still apply; colours, type and depth are superseded above)

Locked on 2 Nov 2026 during the homepage redesign. Every new or redesigned page reads this first. Tokens live in `frontend/src/styles/tokens.css`, element rules in `base.css`, components in `studio.css`. No colour or font-family outside those files.

## Direction

A design studio's proof sheet, caught mid-build. Cool studio-white paper, blue-black ink, one cadmium orange. The page shows type being measured, because measuring and building brands is what VisiLogo sells. Spare, exact copy: verbs over adjectives, prices stated plainly.

## Palette (OKLCH)

| Token | Value | Use |
| --- | --- | --- |
| `--color-paper` | 97.2% 0.006 215 | page ground |
| `--color-paper-2` | 94% 0.009 215 | bands (process) |
| `--color-paper-hi` | 99% 0.004 215 | sheets, cards, inputs |
| `--color-ink` | 16% 0.032 250 | text, rules opening a set, the one dark band |
| `--color-ink-2` | 34% 0.022 245 | running text |
| `--color-muted` | 49% 0.018 240 | labels, captions |
| `--color-rule` | 84% 0.010 225 | hairlines between rows |
| `--color-accent` | 68% 0.172 50 | the one filled action, construction guides, underlines on hover. Never type, never a field |

Posture: restrained. Orange under 5% of any screen.

## Type

- Display: Hedvig Letters Serif 400 (its only weight), tracking −0.022em, line-height 1.0–1.05, sentence case. Heads, figures, wordmark only.
- Body: Geist 400/500, 16px minimum, line-height 1.55.
- Labels: Geist 500, 14px, `--color-muted`, sentence case, never tracked capitals, never an eyebrow above a heading.
- Self-hosted via @fontsource (no Google Fonts requests). Polish copy goes through `nb()` from `src/lib/typo.js` so no line ends on a one-letter word.
- Hedvig metrics (units of 1000): ascender 800, cap 700, x-height 520, baseline 0, descender −247. Any construction drawing uses these.

## Space and layout

- Container 1440px, gutter 64/24/16px, 12 columns, 32px gap.
- Spacing scale: 2, 4, 8, 12, 16, 24, 40, 64, 96, 144. No raw lengths.
- Section padding 120/144/176px at desktop, mixed; bands 120px.
- Head block: `h2` on columns 1–6, lead on 8–12, bottom-aligned.

## Depth

Paper objects only get a shadow (`--shadow-sheet`, lit top-left): case sheet, contact form, report card, the lead price plan. Everything else is flat and parted by hairlines. Crop marks (`.crop`, `.crop--sheet`) on every printed piece.

## Components

- Button `.btn`: 48px, 1px ink border, 2px radius, inset 1px rule at 2px, crop marks appear on hover, `scale(0.97)` on press. `.btn--primary` orange fill with ink text, one per screen (hero, contact submit). `.btn--sm` 40px in the nav.
- Input `.input`: 48px, 1px muted border, 3px radius, `paper-hi` fill, focus = 2px focus outline inset.
- Segmented control `.seg`: tabs with arrow-key support, selected = ink fill.
- Index rows: native `<details>`, number column 3rem, title at item size, plus/minus sign.
- Steps: real `<ol>`, numeral in Hedvig 48–72px over a 1px ink rule.

## Motion

Guides draw in once (900ms, ease-out). State changes 120–220ms. Only transform and opacity. Everything still under reduced motion.

## Subpage pattern

Every route uses the same frame, from `frontend/src/components/studio/`:

- `PageHead`: breadcrumbs, h1 (max 18ch), one lead, optional right-hand aside (form card, price tag, discount table) on columns 8–12.
- Body on 12 columns: head or controls on the left (4 cols, sticky), content on the right (8 cols); or info 6 cols + sticky form 5 cols.
- Close with `CtaBand` (ink) on content pages, `ToolsStrip` (paper-2) on tool pages before a result exists.
- Forms that convert sit on a `.contact__form` / `.tool-card` sheet with crop marks; one orange button per screen.
- `IndustryPage` for vertical landing pages: problems beside the answer.

## Leftovers

`index.css` still carries the old dark utility classes (`.btn-primary`, `.glass-card`, …) and `.legacy-dark` exists in `studio.css`; nothing renders with them any more. Unused components: DataStrip, TrustBar, GoogleReviews, FunnelCalculator, LeadFinder, SpamScanner, UtmBuilder.
