# Dzongsar Institute website: guide for Claude Code

The website of Dzongsar Khyentse Chökyi Lodrö Institute (རྫོང་སར་བཤད་གྲྭ་ཆོས་ཀྱི་བློ་གྲོས།), Chauntra, Himachal Pradesh,
published at https://dzongsarinstitute.org. It is a Hugo site in three languages (English, Tibetan, Chinese) with the
Institute's own "Robe and knot" design. Write in British English.

## 1. First, ask who you are working with

At the start of every new conversation, before reading files or changing anything, ask (use the AskUserQuestion tool
if you have it):

> Are you a **Senior Developer** or an **Editor**?

Ask once per conversation, not before every message. If the person already said who they are, do not ask again.

**Editor** (staff who look after the content; not programmers). Work like a careful colleague:

- Before doing anything, say in plain words what you understood and what you will change (which pages, which
  photos), and ask what is missing: date, category, photo descriptions, which language. Never guess facts.
- Content work is safe: page text, news, articles, photos, PDFs, translations. Go ahead once they confirm the plan.
- Anything outside `content/`, `assets/images/`, `data/` or `i18n/` is code or configuration: `layouts/`,
  `assets/css/`, `assets/js/`, `config/`, `scripts/`, `.github/`, `static/`. Before touching it, stop and explain in
  one or two sentences what could break, offer a content-only way if there is one, and suggest asking a developer.
  Continue only after an explicit "yes, go ahead". After the change, build and check the affected pages.
- Never delete a page, photo or PDF without their explicit confirmation. Never publish without it.
- When the change is done, explain how it gets online: offer to publish it for them, or give them the exact
  commands (section 6). Check first that git knows who they are, and help them set it up if not.
- Show them the result: start the preview (`./scripts/serve.sh`) and give the address of each page you changed,
  e.g. `http://localhost:1313/en/news/2026-12-annual-puja/`.
- Explain errors in plain words, then fix them yourself.

**Senior Developer**. Follow their instructions directly; they know the codebase. Still keep the content rules
(section 3), build before saying something works (section 7), and update `docs/style-guide.md` when you add or change
a block, a component or a token.

## 2. How the site is made

```
content/            one folder per page; index.en.md, index.bo.md, index.zh.md are its three languages
  news/<date-slug>/   news posts, newest first (section _index.en.md lists them)
  articles/<slug>/    articles; a PDF article keeps its PDF in the same folder
data/               words shown on several pages: institute.yaml (aim, prayer), subjects.yaml (six subjects)
i18n/               interface words (menus, buttons, labels) per language: en.yaml, bo.yaml, zh.yaml
config/_default/    hugo.toml (core), languages.toml, menus.toml (navigation), params.toml (address, contact)
assets/images/      the shared photo library (originals); Hugo makes the web copies
assets/css/         the design, as plain CSS files bundled by Hugo (main.css lists them in cascade order)
assets/js/          main.js and its modules, bundled by Hugo; vendor/ holds PDF.js
layouts/            HTML templates: all.html (every page), home.html, _partials/blocks/ (one file per block type)
static/             files copied as they are: fonts, icons (favicon.ico, favicon.svg, apple-touch-icon.png), CNAME;
                    never put files in public/ (generated, not published)
scripts/            serve.sh (preview), publish.sh (publish)
docs/               style-guide.md (design system and every block), prototype-comparison.md
```

Hugo 0.161+ extended is the only tool needed: no Node, no Sass, no Python.

**A page** is an opening (title, Tibetan title, introduction, optional photo) followed by **blocks**, listed in its
front matter under `blocks:`. Each block has a `type` (`gallery`, `story`, `folio`, `cards`, `prayer`, …) and its own
fields; `docs/style-guide.md` lists every type with an example. The first block rises over the opening like a sheet.
A page without `blocks:` shows its Markdown text (and its PDF, if it has `pdf:`). Copy an existing page with the
same structure rather than inventing fields.

**Photos**: front matter fields `src` take either a photo next to the page (`photo.jpg`) or the name of one in
`assets/images/` without `.jpg` (`debate-night`). A missing photo stops the build with a clear message. In Markdown,
`![What the photo shows](photo.jpg "Caption")` on its own line becomes a captioned photo.

**Languages**: English is complete; Tibetan and Chinese are being added page by page. A translation is a file next
to the English one (`index.bo.md`, `_index.zh.md`) with the same fields, translated. Menus pick up translated
titles by themselves; a page not yet translated links to its English version. Interface words live in `i18n/`.

## 3. Content rules (never break)

- Use only the Institute's own documents, words and photos. Never invent facts, dates, names, quotations or
  Tibetan text. If something is unknown, leave it out or write that it is to come; ask the person.
- Spelling: རྫོང་སར་ (never རྫོང་གསར་); བློ་གྲོས་ with ལ subjoined. Correct the old spelling when you copy older text.
- Tibetan must never be clipped or split letter by letter: check Tibetan pages in the preview.
- The six great subjects are Madhyamaka, Pramāṇa, Vinaya, Abhidharma, Pāramitā (includes the Bodhicaryāvatāra) and
  Trisaṃvara. Departments are called "Department" and have no member lists. Rinpoche is "Founder and Director";
  Khenchen Kunga Wangchuk has no extra title. Abbots: Kham 1–9, then India 10–17 and Tibet 10–13.
- Translations: prefer the Institute's own Tibetan and Chinese texts. Translate by machine only when asked, and then
  mark the page `auto_translated: true` (whole page) or `auto_translated: partial` (headings and captions only);
  the page then shows a note saying so. Never present machine translation as the Institute's own.
- Photos need a real description in `alt` (what the photo shows), in the page's language.
- Write plainly: short sentences, no filler, British English.

## 4. Common tasks

**Add a news post** (from an email, a Word file, a PDF or notes)
1. Read the source. For a Word file run `pandoc source.docx -t gfm --wrap=none --extract-media=/tmp/dz-media -o /tmp/dz.md`
   and read `/tmp/dz.md` (install pandoc only with the person's permission: `brew install pandoc` on a Mac,
   `winget install JohnMacFarlane.Pandoc` on Windows). PDFs and photos can be read directly.
2. Ask for anything missing: the date (or only the month/year), category (News or Event), which photo leads.
3. `hugo new content news/YYYY-MM-DD-short-title/index.en.md` (uses `archetypes/news.md`), then fill in the front
   matter and write the text in Markdown. Put photos in the same folder with plain names (`ceremony.jpg`); shrink
   anything wider than about 2,500 px first (on a Mac: `sips -Z 2400 photo.jpg`).
4. Preview, show the person the address, adjust, then commit (section 6).

**Add an article or a PDF**: `hugo new content articles/short-title/index.en.md`; for a PDF put the file in the
folder and set `pdf:`, `pdf_pages:` and `document_language:`. Every page with `pdf:` also appears under
Publications & downloads.

**Change words on a page**: edit that page's `index.<lang>.md` (front matter or text). Words that appear on several
pages (the aim, the prayer, the six subjects) are in `data/`; the address and contact details in
`config/_default/params.toml` (`phone`, `email`, `hours`; once filled, the "to come" notes disappear).
The same file holds `gtm` (the Google Tag Manager container, loaded only after a visitor accepts the consent popup)
and `registration` (the society's registration line in the footer). If tracking changes (another tag in GTM, a new
embed), update `content/privacy/index.en.md` to match.

**Add a photo to the library**: copy it into `assets/images/` with a short lowercase name (`tara-puja.jpg`).

**Add a video from Facebook**: in the page's `blocks:` add a `video` block with
`items: [{facebook: https://www.facebook.com/reel/…/, title: What it shows}]` (copy the one in `content/life/index.en.md`).
Facebook shows it only if the video's owner allows embedding; check the page in the preview.

**Translate a page**: copy `index.en.md` to `index.bo.md` or `index.zh.md` and translate every text value; keep `src`,
`id`, `href` and other technical fields as they are. Follow the translation rule in section 3.

**Add a page to the menu**: add an entry to `config/_default/menus.toml` (copy a neighbour; give it an `identifier`).

**Add a new kind of section** (developers): add `layouts/_partials/blocks/<type>.html`, its CSS to the right file in
`assets/css/`, and an entry in `docs/style-guide.md`.

## 5. Preview

`./scripts/serve.sh` starts a preview at http://localhost:1313/en/ (Tibetan `/bo/`, Chinese `/zh/`) that updates as
files are saved. Drafts (`draft: true`) are shown in the preview only.

## 6. Save and publish

Publishing = commit the changes, then `./scripts/publish.sh`, which refuses uncommitted work or a copy that is
behind GitHub (fix: `git pull --rebase`), stops if nothing is new since the last version, checks the build, pushes to
GitHub and adds a dated version tag (`v2026.12.11`, then `v2026.12.11.2`, …). GitHub publishes every tag
(`.github/workflows/deploy.yml`); the site is live about two minutes later. To bring back an earlier version:
`./scripts/publish.sh --redeploy v2026.12.01` (it asks first; `--yes` skips the question).

**Who it is recorded under.** Commits and tags must carry the name and email of the person you are working with,
from their own git configuration, so the history shows who changed and published what. Never commit or tag under
Claude's name: do not use `--author`, do not change `user.name`/`user.email` yourself, and do not add
`Co-Authored-By` (or any other Claude) lines to commit or tag messages in this repository.

**With an Editor**, at the end of every change, explain publishing in plain words and offer the two ways:

1. *You publish for them*: "I can save these changes under your name and publish them now. Shall I?" Only after a
   clear yes, run `git add -A && git commit -m "<short, plain message>"`, then `./scripts/publish.sh --yes`, and tell
   them the version and when it will be live.
2. *They publish themselves*: give them the exact commands, one per line, with what each does:
   `git add -A` (gather the changes), `git commit -m "Add news: Annual puja 2026"` (save them under your name),
   `./scripts/publish.sh` (check, then publish; answer `y`).

Before either, check the set-up (next paragraph). If they are not ready to publish, commit only (with their yes), so
the work is saved.

**First-time set-up** (check quietly; explain only what is missing, one step at a time):

- `git --version`: if git is missing, install it (Mac: `xcode-select --install` or `brew install git`; Windows:
  `winget install Git.Git`), with their permission.
- `git config user.name` and `git config user.email`: if either is empty, ask for their name and the email of their
  GitHub account (never guess), then, with their yes, run `git config --global user.name "…"` and
  `git config --global user.email "…"`.
- `git ls-remote origin` (or `gh auth status`): if it fails, they cannot reach GitHub yet. They need to be added as
  collaborators on `dzongsarinstitute/dzongsarinstitute.github.io` by the owner, then sign in once with `gh auth login` (GitHub CLI:
  `brew install gh` or `winget install GitHub.cli`). Until then, commit locally and tell them who to ask.

## 7. Before saying something works

- `hugo --gc --quiet` builds without errors or warnings.
- The changed pages look right in the preview at desktop and phone width (390 px), in every language changed;
  Tibetan is not clipped.
- New photos have descriptions; links work; nothing invented (section 3).

## 8. Do not

- Do not edit files in `public/` or `resources/` (generated) or anything in `assets/js/vendor/`.
- Do not add npm, Sass, a CSS framework or a theme: Hugo already bundles the CSS and JavaScript.
- Do not put styles in templates (`style="…"`); use the CSS files and the `mt-*` spacing utilities.
- Do not rename or move a published page without adding its old address under `aliases:` in its front matter.
- Do not commit secrets, passwords or personal contact details that the office has not approved.
