# SURJO LIVE

A production-style React 19, TypeScript, Vite, Tailwind CSS, Framer Motion, and Lucide gaming streaming platform for `https://surjolive.github.io`.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Build and validate

```bash
npm run validate
npm run build
npm run preview
```

The build creates `dist/` and `dist/404.html` for GitHub Pages SPA route fallback.

## Publishing model

GitHub Pages is a static host. It cannot authenticate an admin, store private secrets, write directly to a repository, or run a server-side API. The Admin page is intentionally transparent:

- No fake login is shown.
- It does not collect usernames, passwords, tokens, or API keys.
- Catalog drafts are stored in browser `localStorage`.
- JSON can be downloaded for repository edits.
- A prefilled GitHub issue can be opened for a proposed change.
- Repository maintainers edit `public/data/*.json` and push to `main`.

A real external backend would be required for private accounts, database-backed drafts, server-side uploads, live moderation, or authenticated user management.

## Catalog files

The public catalog is repository-based:

- `public/data/videos.json`
- `public/data/streams.json`
- `public/data/channels.json`
- `public/data/creators.json`
- `public/data/games.json`
- `public/data/categories.json`
- `public/data/blogs.json`

Run `npm run validate` before committing catalog changes. Catalog entries marked `available: false` do not claim a verified embed or live status.

## YouTube synchronization

The sync workflow uses repository secret `YOUTUBE_API_KEY` only in GitHub Actions and `scripts/sync-youtube.js`. The key is never placed in frontend source, JSON, or `dist/`. The workflow checks the official uploads playlist daily, adds public videos, marks hashtag-identified Shorts, validates the catalog, and deploys the updated Pages artifact after a successful sync. If the secret is missing, it reports a warning and skips without failing.

1. In GitHub: Settings > Secrets and variables > Actions.
2. Create `YOUTUBE_API_KEY` using a restricted YouTube Data API v3 key.
3. Restrict the key to YouTube Data API v3 and, where practical, GitHub Actions runner network expectations.
4. Run the `Sync YouTube Catalog` workflow manually or wait for its daily scheduled run.

The workflow updates `public/data/videos.json`, runs validation, and creates a trusted `GITHUB_TOKEN` commit. No API key is printed or exposed to the browser. The repository currently needs the `YOUTUBE_API_KEY` Actions secret before this automation can run.

## Blog and Creator Studio

Blog content lives in `public/data/blogs.json`. Each production build creates an index page and a static HTML page for every article with canonical URLs, Open Graph/Twitter metadata, BlogPosting structured data, and sitemap entries. Creator Studio drafts are stored only in the current browser and must be reviewed and committed to the repository. Do not put an admin password in frontend code; GitHub Pages cannot protect client-side routes.

## GitHub Pages setup

GitHub Pages is configured through `.github/workflows/deploy.yml`:

1. Push `main` to GitHub.
2. In repository Settings > Pages, set Source to GitHub Actions.
3. The workflow installs dependencies, validates catalogs, builds, and deploys `dist/`.

Vite uses `base: '/'` because this repository deploys to a user/organization root domain: `https://surjolive.github.io`.

## Custom domain

To use a custom domain:

1. Add the custom domain in repository Settings > Pages.
2. Add the generated `CNAME` file at the repository root or `public/` before build.
3. Update DNS with GitHub's required A, AAAA, and/or CNAME records.
4. Update canonical, Open Graph, sitemap, and robots URLs in the source.
5. Twitch embeds require the custom hostname to be included in the Twitch allowed parent configuration.

## Embed and data limitations

- YouTube, Twitch, and Facebook embeds depend on third-party availability and platform policies.
- Live and viewer counts are not fabricated.
- Unknown video IDs remain `available: false` until an official public source is verified.
- Facebook and Twitch embed support may require allowlisting the deployed domain by the provider.
- Watch history and catalog drafts remain local to the browser.
