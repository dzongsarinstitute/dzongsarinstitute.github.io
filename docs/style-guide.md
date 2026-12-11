# Style guide: "Lamp and ink"

The design system of the Dzongsar Institute website, created by the Institute in 2026 and packaged here for Hugo.
It explains the ideas, the design tokens, the parts of a page, every block you can use, and how the CSS and
JavaScript are organised. Keep it up to date when you add or change any of these.

## 1. The idea

A page is like a Tibetan text being studied: **paper** for reading, with notes in the margin, and **ink** that marks
what matters (a coral line that reveals a photograph, a circle drawn round a year). Some sections are **lamps**: deep
maroon rooms lit by a warm light that follows the pointer. On the homepage the light of the page moves through one day,
from midday paper to the butter lamps at night.

Rules that follow from it:

- Two surfaces only: paper (`.li-paper`) and lamp (`.li-lamp`). Do not add new background colours.
- Coral is ink: lines, rings, the focus outline, one highlight per view. It is never a large fill.
- One easing for every movement (`--li-ease`) and three durations (`--li-fast`, `--li-mid`, `--li-slow`).
- Everything that moves is still with *reduce motion*, and every page is complete without JavaScript.
- Tibetan comes first where both languages appear (labels: `<span class="tib">…</span> English`), and is never
  clipped or split letter by letter.

## 2. Design tokens

All in `assets/css/base/tokens.css`. Use the variable, never the raw value.

| Token | Value | Use |
|---|---|---|
| `--maroon` | `#4A1F1C` | header, headings, dark bands |
| `--li-night` | `#36160F` | lamp sections |
| `--charcoal` | `#28221F` | footer |
| `--paper` | `#F6F0E6` | page background |
| `--paper-2` | `#EEE5D6` | alternate band |
| `--leaf` | `#FBF7EF` | raised boxes and notes |
| `--ink` | `#2B1D1A` | body text on paper (contrast 14:1) |
| `--ink-2` | `#5C4A43` | secondary text on paper (7:1) |
| `--coral` | `#FF663F` | the logo's colour; ink lines, focus ring |
| `--coral-ink` | `#AE3F1C` | links and labels on paper (5.4:1) |
| `--saffron` | `#C9A15A` | labels and rules on dark |
| `--saffron-ink` | `#8A6424` | saffron on paper |
| `--on-dark`, `--on-dark-2` | `#F6F0E6`, `#D9C8BC` | text on maroon |
| `--rule`, `--li-rule`, `--rule-dark`, `--li-rule-dark` | | thin lines on paper and on dark |
| `--serif` | Newsreader | headings and reading |
| `--sans` | IBM Plex Sans | interface |
| `--li-mono` | IBM Plex Mono | small capitals labels (`.li-mono`) |
| `--tib` | Jomolhari | Tibetan (`.tib`); also the last font of every stack |
| `--max` | `1240px` | widest column (`.wrap`; `.wrap.narrow` for reading) |
| `--li-ease` | `cubic-bezier(.22,1,.36,1)` | every movement |
| `--li-fast` / `--li-mid` / `--li-slow` | .35s / .8s / 1.4s | durations |

Type scale used by the components: 13 / 16.5 / 19 / 24 / 32 / 46 / 68 px; large headings use `clamp()` so they
grow with the screen. Fonts are self-hosted in `static/fonts/` (Latin, Latin Extended for ā ṃ ṇ ś, and Tibetan).

## 3. Typography

- `h1` of inner pages: `.li-h1` (serif, up to 66 px) with the Tibetan title above it in `.tib`.
- Section headings: `.li-h2`, preceded by a `.li-mono .li-label` (small capitals, coral ink on paper, saffron on dark).
- Reading text: `.prose` and the reading column `.li-col`; introductions `.li-intro`.
- Tibetan: `.tib` sets Jomolhari with a tall line height (1.85). On Tibetan pages (`lang="bo"`)
  `base/languages.css` raises sizes and line heights and removes capitals and letter-spacing from labels.
- Chinese (`lang="zh-Hant"`): system Traditional Chinese fonts (Songti TC, Noto Serif/Sans TC, PingFang TC,
  Microsoft JhengHei), taller lines.

## 4. Anatomy of a page

Every page except the homepage is made by `layouts/all.html`:

1. **Opening** (`layouts/_partials/opening.html`): breadcrumb, Tibetan title, title (`heading`, else `title`),
   introduction (`intro`, else `description`) and, optionally, a photograph. Front matter `opening:` chooses:
   - `wide` (the default with an `image`): photograph below the title, full width;
   - `split`: photograph beside the title (profiles, programmes);
   - `short` (the default without an image): title only;
   - `scene`: the photograph fills the screen with the title on it (History).
2. **Blocks**: the sections listed under `blocks:`. The first one rises over the opening like a sheet of paper
   while the opening holds still (`.li-stage > .li-hold` + `.li-sheet`, pure CSS, wide screens only).
3. Without `blocks:`, the page shows its Markdown text (`body`), preceded by its PDF if it has `pdf:`.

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
(`*one reality*` → accent colour in homepage titles).

| Block | What it shows | Used on |
|---|---|---|
| `body` | the page's Markdown text (on posts: type and date above, "Next" link below) | Research, posts |
| `aim` | the Institute's aim under the lamp (`data/institute.yaml`) | Our aim |
| `prayer` | the prayer by Dolpopa under a still lamp (`data/institute.yaml`) | Our aim |
| `gallery` | two or three photographs, optional heading and link | Our aim, Shedra |
| `story` | chapters with a route at the left; rows of text with margin notes, photos, short lists; or lives with portraits | History, The three Khyentses |
| `folio` | reading rows with margin notes, then photographs | Khenchen Kunga Wangchuk |
| `abbots` | a numbered roll, a fork, two branches | Abbots |
| `subjects` | the six great subjects and their texts (`data/subjects.yaml`) | Shedra |
| `degrees` | lit cards under the lamp, with a link | Tibetan Studies |
| `facts` | term and text pairs, at a glance | Tibetan Studies |
| `timeline` | years down an ink line drawn as the page is read | Tibetan Studies |
| `languages` | large script samples, lead and note | Language programmes |
| `cards` | a grid of short cards, optional "to come" note | Admissions |
| `departments` | alternating chapters of text and photograph | Departments |
| `carousel` | overlapping photographs with captions | Life at Dzongsar |
| `address` | the address and contact details (`params.toml`) | Contact |
| `posts` | this section's posts with filters by type and year | News & Events |
| `documents` | articles or every PDF on the site, with filters | Articles, Publications |
| `pdf` | the PDF reader and download button | PDF articles |
| `quote`, `fact-list`, `numbered`, `trio`, `programmes`, `columns`, `text`, `contact-card` | sections of the school page: vision and quotation; facts with a side box; numbered commitments; three ideas under the lamp; programmes with photographs; two boxed columns; heading, paragraphs and photographs; a contact box under the lamp | Kanishka School |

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

**Homepage**: `layouts/home.html` with its words in `content/_index.<lang>.md` (`scene`, `walk`, `subjects`,
`journey`, `programmes`, `place`, `night`). Its sections are fixed because the light of the page moves from section
to section (`data-tone`); change their words, photos and order of items, not their order.

## 6. Components and CSS

`assets/css/main.css` imports every file in cascade order (later wins over earlier at equal specificity); Hugo
bundles and minifies them (`css.Build`, plain CSS with native nesting allowed, no Sass).

| File | What it styles |
|---|---|
| `base/fonts.css`, `base/tokens.css`, `base/base.css` | fonts, tokens, plain elements, shared typography (`.wrap`, `.label`, `.li-mono`, `.li-h2`, `.prose`, `.tib`) |
| `components/header.css`, `panels.css`, `footer.css` | top bar, dropdowns, language list; full-screen menu and search; footer |
| `components/buttons.css` | `.btn` (`btn-coral`, `btn-line`, `btn-ink`), `.arrow` links |
| `components/surfaces.css` | paper (`.li-paper`), lamp (`.li-lamp`, `.li-card` catching the light), `.band` |
| `components/opening.css` | openings, the held opening and the sheet, the full-screen scene |
| `components/photos.css` | `.li-shot` and `.li-pic` photographs revealed by ink, `.gallery3` |
| `components/story.css` | route, chapters, reading rows, margin notes, dates circled in ink, lives |
| `components/statements.css` | the aim and the prayer |
| `components/lists.css`, `filters.css` | news rows, PDF cards, "to come" notes; filter chips |
| `components/carousel.css`, `pdf.css` | Life carousels; the PDF reader |
| `pages/*.css` | styles used by one page only (home, abbots, shedra, tibetan-studies, kanishka, departments, languages, contact) |
| `base/motion.css`, `utilities.css`, `languages.css` | page transitions; `mt-*` spacing utilities and `.sr-only`; Tibetan and Chinese type |

Naming: classes beginning `li-` belong to "Lamp and ink"; the shorter older names (`band`, `block`, `label`, `kfacts`, …)
come from the first versions of the design and are still in use. Do not use inline `style="…"` in templates: add a
class to the right file, or use the spacing utilities `mt-0`, `mt-xs` (10 px), `mt-s` (14 px), `mt-m` (24 px),
`mt-l` (32 px).

To add a component: write its CSS in a new file under `components/` (or `pages/` if only one page uses it), import it
in `main.css` in its group, and document it here.

## 7. Behaviour (JavaScript)

`assets/js/main.js` imports one module per behaviour; Hugo bundles them (`js.Build`). Each module looks for its own
elements and does nothing on pages without them.

| Module | Drives | Hook in the HTML |
|---|---|---|
| `header.js` | dropdowns, language list, menu and search panels, menu photograph | `.dd-wrap`, `.lang`, `#menuBtn`, `#searchBtn`, `[data-mi]` |
| `search.js` | site search over `/<lang>/index.json` (made by `layouts/home.json`) | `#siteSearch` |
| `transitions.js` | the clicked photograph carried into the next page (view transitions), else a short fade | links |
| `stage.js` | the held opening | `.li-stage > .li-hold` |
| `reveal.js` | photographs revealed by ink, years circled | `[data-reveal]`, `[data-date]` |
| `lamp.js` | the light that follows the pointer | `[data-lamp]`, `data-still` |
| `route.js` | chapter route and timeline ink line | `[data-route]`, `[data-inkline]` |
| `filters.js` | filter chips (the choice is kept in the address) | `[data-filter]` |
| `carousel.js` | Life carousels | `[data-car]` |
| `pdf.js` | the PDF reader (PDF.js) | `#pdfView` |
| `home.js` | homepage scenes with GSAP + ScrollTrigger, Lenis smooth scrolling, the ink ring, the journey, the programmes, walking in, the day's light | `[data-ring]`, `[data-curve]`, `[data-walkin]`, `[data-tone]`, `[data-far]` |

Interface words the scripts show come from `i18n/` through a JSON block written by `layouts/_partials/scripts.html`.
Third-party code is pinned and self-hosted in `assets/js/vendor/` (GSAP 3.12.5, ScrollTrigger, Lenis 1.1.13,
PDF.js 3.11.174); GSAP and Lenis load on the homepage only, PDF.js on PDF pages only.

## 8. Motion and accessibility

- With *reduce motion* nothing moves: photographs are shown, the opening does not hold, the lamp is still.
- Without JavaScript every page is complete (the head script undoes the hidden state after 4 s if needed).
- Focus is always visible (coral outline). Menus and search trap focus while open; Escape closes them.
- Every photograph has an `alt` in the page's language; decorative SVG is `aria-hidden`.
- Text colours meet WCAG AA on their surface (contrast noted in section 2).
- Touch targets are at least 44 px on phones. Test at 390 px wide.

## 9. Languages

`config/_default/languages.toml` defines English (`en-GB`), Tibetan (`bo`) and Chinese (`zh-Hant`); every language
lives under its own address (`/en/`, `/bo/`, `/zh/`). A page's translations are files beside it; interface words are in
`i18n/<lang>.yaml`; shared data (`data/*.yaml`) accepts per-language values (`{en: …, bo: …}`). The language list
in the header shows, for each language, either this page's translation or that language's home page marked "in
preparation". A language without its own homepage file shows the English homepage with a note.
