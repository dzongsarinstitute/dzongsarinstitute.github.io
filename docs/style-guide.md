# Style guide: "Robe and knot"

The design system of the Dzongsar Institute website. It explains the ideas, the design tokens, the parts of a page,
every block you can use, and how the CSS and JavaScript are organised. Keep it up to date when you add or change any
of these. (It replaced the earlier "Lamp and ink" design in December 2026; class names beginning `li-` come from that
design and are kept.)

## 1. The idea

The colours of the monastic robe, maroon and saffron, and the night blue of a thangka's ground, on white, as on a
monastery's whitewashed walls. The site is built mobile first: every layout starts at 390 px and opens out on wider
screens. Two Buddhist ornaments, no more: the **endless knot** before every section label, and a **square-spiral fret
band** along the top of the dark sections and the footer.

Rules that follow from it:

- Most of every page is white. Dark grounds are robe maroon (`.li-lamp`: the aim, the degrees, statements), night
  indigo (the prayer, captions over photographs) and deep maroon (the footer). Do not add new background colours.
- Gold is only ever a line, a frame, an ornament or a short word on a dark ground. Saffron (`--saffron-line`) is never
  text; small gold labels on white use `--saffron-ink`.
- Corners are square (3 px at most); buttons and chips are at least 44 px tall.
- One easing for every movement (`--li-ease`) and three durations (`--li-fast`, `--li-mid`, `--li-slow`).
- Everything that moves is still with *reduce motion*, and every page is complete without JavaScript.
- Tibetan comes first where both languages appear (labels: `<span class="tib">…</span> English`), and is never
  clipped or split letter by letter.

## 2. Design tokens

All in `assets/css/base/tokens.css`. Use the variable, never the raw value.

| Token | Value | Use |
|---|---|---|
| `--paper` | `#FFFFFF` | page ground |
| `--paper-2` | `#EFEDE8` | stone: second band, notes |
| `--leaf` | `#F8F6F5` | raised boxes, the homepage title card |
| `--ink` | `#1F1C1D` | text (16.9:1 on white) |
| `--ink-2` | `#5B5557` | second text (7.3:1 on white, 6.2:1 on stone) |
| `--maroon` | `#6B1F27` | robe maroon: header, headings, buttons, links, dark sections (11.3:1) |
| `--maroon-deep` | `#44151A` | footer, hover |
| `--indigo` | `#222C44` | night blue: the prayer, captions over photographs |
| `--saffron-line` | `#B98A35` | lines, frames, knots, focus ring; never text |
| `--saffron-ink` | `#85601A` | small labels and dates on white (5.7:1) |
| `--saffron` | `#DDB769` | lamp gold: words and labels on dark grounds (6–8:1) |
| `--on-dark`, `--on-dark-2` | `#FFFFFF`, `#D9CEC4` | text on maroon and indigo |
| `--rule`, `--leaf-line`, `--li-rule` | | thin lines on white |
| `--knot`, `--knot-light`, `--fret` | `static/images/` | the ornaments (used as masks and backgrounds) |
| `--serif` | Tiro Devanagari Sanskrit | headings (regular weight only) |
| `--read` | Gentium Book Plus | reading: body text, introductions, margin notes, the English prayer |
| `--sans` (and `--li-mono`) | Mukta | interface, buttons, dates, small capitals labels |
| `--tib` | Jomolhari | Tibetan (`.tib`); also the last font of every stack |
| `--max` | `1240px` | widest column (`.wrap`; `.wrap.narrow` for reading) |
| `--gap-section` | 56 → 104 px | space above and below a section |
| `--gap-head` | 24 → 40 px | from a section heading to its content |
| `--fs-h2`, `--fs-h3` | 30 → 46 px, 21 → 26 px | section titles; titles of cards, chapters and items |
| `--li-ease` | `cubic-bezier(.22,1,.36,1)` | every movement |
| `--li-fast` / `--li-mid` / `--li-slow` | .35s / .8s / 1.4s | durations |

Icons: `static/favicon.ico` (16 and 32 px), `static/favicon.svg` (robe maroon, lighter red on dark browser tabs) and
`static/apple-touch-icon.png` (180 px). `_partials/head.html` adds a version taken from the files' content to their
addresses, so a changed icon is fetched again rather than taken from the browser's cache.

Older names (`--coral`, `--coral-ink`, `--li-night`, `--charcoal`, `--li-ink`) still exist and point at the new
colours (saffron line, maroon, maroon, deep maroon, saffron line); prefer the names in the table.

Type scale: 13 / 16 / 18 / 21–26 (`--fs-h3`) / 30–46 (`--fs-h2`) / 36–64 (page titles) px; large headings use `clamp()`
so they grow with the screen. Every section title uses `--fs-h2` (`.li-h2`, and the older `.h-l`), every card or item title
`--fs-h3`, so pages built from different blocks still read as one. Fonts
are self-hosted in `static/fonts/` (Latin, Latin Extended for ā ṃ ṇ ś, and Tibetan), SIL Open Font Licence.

## 3. Typography and ornaments

- `h1` of inner pages: `.li-h1` (Tiro, up to 66 px, maroon) with the Tibetan title above it in `.tib`.
- Section headings: `.li-h2`, preceded by a `.li-mono .li-label`: small capitals in Mukta, saffron ink on white and lamp
  gold on dark, opened by the endless knot (`.li-label::before` and `.label::before`, a mask in the label's own colour).
- Boxes: `.block` (cards, the Kanishka columns, the address) is the same tile as the homepage subjects: white, a thin
  border and a saffron top rule. Notes (`.note`, margin notes on phones) sit on stone, without a side rule.
- Reading text: `.prose` and the reading column `.li-col` in Gentium; introductions `.li-intro`.
- Tibetan: `.tib` sets Jomolhari with a tall line height (1.85). On Tibetan pages (`lang="bo"`)
  `base/languages.css` raises sizes and line heights and removes capitals and letter-spacing from labels.
- Chinese (`lang="zh-Hant"`): system Traditional Chinese fonts after the Latin ones, taller lines.
- The fret band: every `.li-lamp` section and the footer draw it along their top edge (`::before`, `--fret`); the
  homepage prayer photograph stands on it.
- The saffron double frame (`border` + `outline` in `--saffron-line`): the homepage title card.

## 4. Anatomy of a page

Every page except the homepage is made by `layouts/all.html`:

1. **Header** (`_partials/header.html`): maroon with a saffron rule. Wide screens: the main routes with dropdowns, a
   language dropdown (globe, language name; the list shows the three languages with a tick on the current one) and
   search; every page is reachable from there, so wide screens have no Menu button. Below 1081 px: the Menu button;
   the menu (`_partials/menu-panel.html`) opens white under a maroon bar, with
   search and a three-way language switch at the top. A language without a translation of the page links to its
   home page.
2. **Opening** (`layouts/_partials/opening.html`): breadcrumb, Tibetan title, title (`heading`, else `title`),
   introduction (`intro`, else `description`) and, optionally, a photograph. Front matter `opening:` chooses:
   - `wide` (the default with an `image`): photograph below the title, full width;
   - `split`: photograph beside the title (profiles, programmes);
   - `short` (the default without an image): title only;
   - `scene`: the photograph fills the screen with the title on it (History).
3. **Blocks**: the sections listed under `blocks:`. On wide screens the first one rises over the opening like a sheet
   while the opening holds still (`.li-stage > .li-hold` + `.li-sheet`, CSS and `stage.js`).
4. Without `blocks:`, the page shows its Markdown text (`body`), preceded by its PDF if it has `pdf:`.
5. **Footer** (`_partials/footer.html`): deep maroon under the fret band; name, address, the footer menu, the
   society's registration (`registration` in `params.toml`, in English on every language), ©, languages.
6. **Consent popup** (`_partials/consent.html`, `js/modules/consent.js`, styles in `footer.css`): a white card at the
   foot of the screen asking whether Google Analytics may run, with Decline and Accept drawn alike. Google Tag Manager
   (`gtm` in `params.toml`) loads only after Accept; the choice is kept in localStorage (`dz-consent`). The footer's
   Privacy link and Cookie settings button sit beside ©; Cookie settings reopens the popup. Declining after accepting
   withdraws consent, reloads, and deletes the `_ga` cookies. What the site records is explained on `/privacy/`:
   change that page whenever the tracking changes.

Common front matter:

```yaml
title: History                 # menus, breadcrumb, browser tab
linkTitle: Life                # shorter label for the header bar (optional)
tagline: From Kham to Chauntra # under the title in the dropdown menu
heading: From Kham to Chauntra # the big title, if different from title
tibetan: ལོ་རྒྱུས།               # Tibetan title above the heading (not shown on Tibetan pages)
intro: One or two sentences.
description: For search engines and cards.
keywords: words that help the site search find the page
opening: split                 # wide | split | short | scene
image: {src: photo-name, alt: What it shows, pos: 50% 40%, caption: Optional caption}
main_class: kanishka           # rare: an extra class on <main> for page-specific CSS
auto_translated: partial       # true or partial: shows a note that the page is not yet reviewed
```

`pos` is the CSS `object-position`: which part of the photograph stays visible when it is cropped.

## 5. Blocks

Each block is `layouts/_partials/blocks/<type>.html`. Text fields accept Markdown where it makes sense
(`*one reality*` → robe maroon in homepage titles).

| Block | What it shows | Used on |
|---|---|---|
| `body` | the page's Markdown text (on posts: type and date above, "Next" link below) | Research, posts |
| `aim` | the Institute's aim on robe maroon (`data/institute.yaml`) | Our aim, homepage |
| `prayer` | the prayer by Dolpopa on night indigo (`data/institute.yaml`) | Our aim |
| `gallery` | two or three photographs, optional heading and link | Our aim, Shedra |
| `story` | chapters with a route at the left (chips under the header on phones); rows of text with margin notes, photos, short lists; or lives with portraits. A year in the notes is circled as it rises to the middle of the screen and undrawn as it goes on up | History, The three Khyentses |
| `folio` | reading rows with margin notes, then photographs | Khenchen Kunga Wangchuk |
| `abbots` | a numbered roll, a fork, two branches | Abbots |
| `subjects` | the six great subjects and their texts (`data/subjects.yaml`) | Shedra |
| `degrees` | cards on robe maroon, with a link | Tibetan Studies |
| `facts` | term and text pairs, at a glance | Tibetan Studies |
| `timeline` | years down a line drawn as the page is read; each year circled as it passes | Tibetan Studies |
| `languages` | large script samples, lead and note | Language programmes |
| `cards` | a grid of short cards, optional "to come" note | Admissions |
| `departments` | alternating chapters of text and photograph | Departments |
| `carousel` | overlapping photographs with captions; optional `label`, `names` (other names, one line) and `lead` (a paragraph) | Academic life, Monastic life |
| `video` | upright videos from the Institute's Facebook page (`items: [{facebook: <the video's address>, title}]`, `link`); Facebook plays a video only if its owner allows embedding | Academic life |
| `address` | the address and contact details (`params.toml`) | Contact |
| `posts` | this section's posts with filters by type and year | News & Events |
| `documents` | articles or every PDF on the site, with filters | Articles, Publications |
| `pdf` | the PDF reader and download button | PDF articles |
| `quote`, `fact-list`, `numbered`, `trio`, `programmes`, `columns`, `text`, `contact-card` | sections of the school page: vision and quotation; facts with a side box; numbered commitments; three ideas on robe maroon; programmes with photographs; two boxed columns; heading, paragraphs and photographs; a contact box on robe maroon | Kanishka School |

Examples (copy from the page listed for the complete set of fields):

```yaml
blocks:
  - type: gallery
    tibetan: ཉིན་རེའི་འཚོ་བ།
    label: Daily life
    title: Study, debate, seminar
    photos:
      - {src: debate, alt: Debate in the courtyard, pos: 45% 40%}
      - {src: class-8, alt: A class in session}
    link: {href: /admissions, text: Admissions}

  - type: story
    chapters:
      - id: india                # the address of the chapter: /history/#india
        title: In India
        when: From 1982          # shown in the route at the left
        rows:
          - text: The Khenchen came from Tibet in 1982.
            notes:               # the margin: plain text, {tib: …}, {date: 1982} (a plain year is circled),
              - date: 1982       # {flag: …} (to be checked), {link: {href: /page, text: …}}
              - He reached Sikkim on foot
          - photo: {src: bir, alt: The temple at Bir, caption: Bir}
          - list:
              title: Since then
              items: [{year: 2016, title: Research Centre, text: …}]

  - type: cards
    items:
      - {title: The Shedra, text: Requirements and application form to come.}
      - {title: Kanishka School, text: …, link: {href: /kanishka-school, text: About the school}}
    soon: Application forms will be available here once the office provides them.
```

Links in front matter (`href`) are page paths such as `/admissions` or `/shedra#vinaya`; the template turns them
into the right address in the current language, or the English page if that language has none yet.

**Homepage**: `layouts/home.html` with its words in `content/_index.<lang>.md`. In order:

1. the opening (`scene`): photograph and the title card; on wide screens it holds while the news rises over it;
2. News & Events: the latest three posts (a row to swipe on phones, three columns on wide screens);
3. the aim (`blocks/aim.html`), read word by word as it is scrolled;
4. the six great subjects (`subjects`): tiles that open each subject on the Shedra page;
5. Walking in (`walk`): full-screen places, one at a time as you scroll;
6. Where the study continues (`programmes`);
7. History (`journey`): the years on a line drawn as the page is read; only the last year is circled;
8. A campus below the Dhauladhar (`place`): `pin` (0–1 across, 0–1 down) is where the Institute is in the photograph;
   the photograph is cropped round that point, so the ring stays on the campus at every width;
9. the prayer at night (`night`).

## 6. Components and CSS

`assets/css/main.css` imports every file in cascade order (later wins over earlier at equal specificity); Hugo
bundles and minifies them (`css.Build`, plain CSS with native nesting allowed, no Sass).

| File | What it styles |
|---|---|
| `base/fonts.css`, `base/tokens.css`, `base/base.css` | fonts, tokens, plain elements, shared typography (`.wrap`, `.label`, `.li-mono`, `.li-label`, `.li-h2`, `.prose`, `.tib`) |
| `components/header.css`, `panels.css`, `footer.css` | header, dropdowns, language list; menu and search panels; footer and consent popup |
| `components/buttons.css` | `.btn` (`btn-coral` = maroon, `btn-line`, `btn-ink`), `.arrow` links |
| `components/surfaces.css` | paper (`.li-paper`), robe (`.li-lamp`, with the fret band), `.li-card`, `.band` |
| `components/opening.css` | openings, the held opening and the sheet, the full-screen scene |
| `components/photos.css` | `.li-shot` and `.li-pic` photographs (they fade in as they arrive), `.gallery3` |
| `components/story.css` | route, chapter chips, chapters, reading rows, margin notes, dates circled |
| `components/statements.css` | the aim and the prayer |
| `components/lists.css`, `filters.css` | news rows, PDF cards, "to come" notes; filter chips |
| `components/carousel.css`, `video.css`, `pdf.css` | photo carousels; Facebook videos; the PDF reader |
| `pages/*.css` | styles used by one page only (home, abbots, shedra, tibetan-studies (also the `timeline`), kanishka, departments, languages, contact) |
| `base/motion.css`, `utilities.css`, `languages.css` | page transitions; `mt-*` spacing utilities and `.sr-only`; Tibetan and Chinese type |

Naming: classes beginning `li-` come from the first design and are kept; the shorter older names (`band`, `block`,
`label`, `kfacts`, …) too. Do not use inline `style="…"` in templates (data such as a photograph's focus point,
passed as a custom property, is the exception): add a class to the right file, or use the spacing utilities `mt-0`,
`mt-xs` (10 px), `mt-s` (14 px), `mt-m` (24 px), `mt-l` (32 px).

To add a component: write its CSS in a new file under `components/` (or `pages/` if only one page uses it), import it
in `main.css` in its group, and document it here.

## 7. Behaviour (JavaScript)

`assets/js/main.js` imports one module per behaviour; Hugo bundles them (`js.Build`). Each module looks for its own
elements and does nothing on pages without them. No animation library is used.

| Module | Drives | Hook in the HTML |
|---|---|---|
| `header.js` | dropdowns, language list, menu and search panels, menu photograph | `.dd-wrap`, `.lang`, `#menuBtn`, `#searchBtn`, `[data-mi]` |
| `search.js` | site search over `/<lang>/index.json` (made by `layouts/home.json`) | `#siteSearch` |
| `transitions.js` | the clicked photograph carried into the next page (view transitions), else a fade | links |
| `stage.js` | the held opening | `.li-stage > .li-hold` |
| `reveal.js` | photographs fade in, years circled, the campus ring drawn (adds `.on`); in a story the circle follows the scroll (`--d`) | `[data-reveal]`, `[data-date]` |
| `route.js` | chapter route and chips; timeline line | `[data-route]`, `.li-chips`, `[data-inkline]` |
| `filters.js` | filter chips (the choice is kept in the address) | `[data-filter]` |
| `carousel.js` | Life carousels | `[data-car]` |
| `pdf.js` | the PDF reader (PDF.js) | `#pdfView` |
| `home.js` | the aim read word by word; Walking in on wide screens (one pinned stage; each place opens out in a circle) | `.li-aim-home`, `[data-walkin]` |

On phones (and without the script) Walking in is CSS only: each place is a `position: sticky` panel the height of the
screen, so the next one slides up over it; where the browser supports scroll-driven animations its photograph
settles from a slight zoom.

Interface words the scripts show come from `i18n/` through a JSON block written by `layouts/_partials/scripts.html`.
Third-party code is pinned and self-hosted in `assets/js/vendor/` (PDF.js 3.11.174, loaded on PDF pages only).

## 8. Motion and accessibility

- Kept: the held opening with the rising sheet (wide screens); Walking in; the aim read word by word; the history
  line drawn as you read; photographs fading in; the campus photograph opening and its ring drawn; a fade between
  pages. Scrolling itself is native (no smooth-scrolling script).
- With *reduce motion* nothing moves: photographs are shown, the opening does not hold, Walking in is a plain stack.
- Without JavaScript every page is complete (the head script undoes the hidden state after 4 s if needed).
- Focus is always visible (saffron outline). Menus and search trap focus while open; Escape closes them.
- Every photograph has an `alt` in the page's language; decorative SVG is `aria-hidden`.
- Text colours meet WCAG AA on their ground (contrast noted in section 2).
- Touch targets are at least 44 px on phones. Test at 390 px wide.

## 9. Languages

`config/_default/languages.toml` defines English (`en-GB`), Tibetan (`bo`) and Chinese (`zh-Hant`); every language
lives under its own address (`/en/`, `/bo/`, `/zh/`). A page's translations are files beside it; interface words are in
`i18n/<lang>.yaml`; shared data (`data/*.yaml`) accepts per-language values (`{en: …, bo: …}`). The language list
in the header (a dropdown on wide screens, a three-way switch in the menu on phones) links to this page's translation
or, if there is none yet, to that language's home page. A language without its own homepage file shows the English
homepage with a note.
