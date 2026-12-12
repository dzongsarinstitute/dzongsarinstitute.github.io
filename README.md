# Dzongsar Institute website

The website of Dzongsar Khyentse Chökyi Lodrö Institute, Chauntra: https://dzongsarinstitute.org

Built with [Hugo](https://gohugo.io) from plain files: each page is a Markdown file in `content/`, in English
(`index.en.md`), Tibetan (`index.bo.md`) and Chinese (`index.zh.md`). The design is the Institute's "Robe and knot"
design, described in [docs/style-guide.md](docs/style-guide.md).

The easiest way to work on it is with Claude Code: open this folder and ask (for example "add this Word file as a
news post"). [CLAUDE.md](CLAUDE.md) tells Claude how the site works and how careful to be.

## Install (once)

1. Install Hugo **extended**, version 0.161 or newer:
   - Mac: `brew install hugo`
   - Windows: `winget install Hugo.Hugo.Extended`
2. Install [git](https://git-scm.com) and, for publishing, the [GitHub CLI](https://cli.github.com) (`gh auth login`).
3. Tell git who you are, so your changes and publications are recorded under your name:
   `git config --global user.name "Your Name"` and `git config --global user.email "you@example.org"`
   (the email of your GitHub account). `scripts/publish.sh` refuses to publish without this.
4. Ask the repository owner to add you as a collaborator, then get the site:
   `git clone git@github.com:dzongsarinstitute/dzongsarinstitute.github.io.git` and open the folder.

## Preview

```sh
./scripts/serve.sh
```

Then open http://localhost:1313/en/ (Tibetan: `/bo/`, Chinese: `/zh/`). Pages update as you save. Ctrl+C stops it.

## Publish

```sh
git add -A && git commit -m "What changed"
./scripts/publish.sh
```

The script checks that everything is committed, that you have the latest changes from GitHub (if not, it tells you
to run `git pull --rebase`) and that the site builds, asks for confirmation, then pushes and
adds a dated version tag (`v2026.12.11`). GitHub publishes every version tag automatically
(`.github/workflows/deploy.yml`); the new version is live within a couple of minutes. To put an earlier version back
online: `./scripts/publish.sh --redeploy v2026.12.01`.

### GitHub settings (once, by the repository owner)

- **Settings → Pages**: Source = *GitHub Actions*; Custom domain = `dzongsarinstitute.org`; tick *Enforce HTTPS*.
  (With Actions publishing, GitHub reads the domain from this setting; `static/CNAME` is kept for reference.)
- **Settings → Environments → github-pages**: allow deployments from tags matching `v*`
  (otherwise a tag push fails with "not allowed to deploy to github-pages due to environment protection rules").
- **DNS** at the domain registrar: `A` records for `dzongsarinstitute.org` to `185.199.108.153`, `185.199.109.153`,
  `185.199.110.153`, `185.199.111.153`, and a `CNAME` record `www` → `dzongsarinstitute.github.io`.

## Where things are

| What | Where |
|---|---|
| Page text and structure | `content/<page>/index.<lang>.md` |
| News posts, articles | `content/news/…`, `content/articles/…` |
| Photo library | `assets/images/` |
| Menus | `config/_default/menus.toml` |
| Address, contact details | `config/_default/params.toml` |
| Aim, prayer, six subjects | `data/` |
| Interface words per language | `i18n/` |
| Design (CSS), behaviour (JS), templates | `assets/css/`, `assets/js/`, `layouts/` |
| Design system and the list of blocks | `docs/style-guide.md` |
| What changed from the earlier prototype | `docs/prototype-comparison.md` |
