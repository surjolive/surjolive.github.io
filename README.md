# Korean Beauty City

**Your Destination for Korean Beauty & Skincare.**

A responsive beauty and cosmetics storefront built with React, Vite, TypeScript, and Tailwind CSS. It is a static GitHub Pages site with a repository-backed product catalog. Supabase Auth is used for administrator identity; catalog editing and uploads remain browser-local until exported and committed.

The included product records and artwork are **development samples**, not real offers. Product details, ingredients, brand relationships, prices, discounts, stock, shipping, and policies must be verified by the store team before publication or sale.

## Run locally

Requires Node.js 22 or newer and npm.

```sh
npm ci
npm run dev
```

Production validation and build:

```sh
npm run validate:content
npm run build
npm run preview
```

## GitHub Pages

1. Push this repository to GitHub and set `main` as the default branch.
2. In **Settings → Pages**, choose **GitHub Actions** as the publishing source.
3. Set `githubRepository` in `public/data/store-settings.json` to `OWNER/REPOSITORY`. This only enables repository/issue links; it does not authenticate the browser.
4. `public/CNAME` is configured for `koreanbeautycity.com`. Configure the domain DNS records with the domain provider, then enable HTTPS in GitHub Pages after GitHub verifies DNS.
5. Push to `main`. Actions validates product content, builds the static site, and deploys `dist` to Pages. The pull-request workflow validates product records and runs a production build.

### Admin authentication

1. Create a Supabase project and disable public email sign-ups. Create the administrator account yourself in Supabase Authentication; never put its password in this repository or chat.
2. Run [`supabase/admin-users.sql`](supabase/admin-users.sql) in the Supabase SQL Editor. Add the administrator's Auth user ID to `public.admin_users` using the SQL comment's example.
3. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` as GitHub Actions repository variables. For local development, copy `.env.example` to `.env.local` and fill in the same project values.
4. The dashboard checks the authenticated user against `public.admin_users`; row-level security limits membership reads to the current user. Missing configuration leaves admin sign-in disabled.

The Vite base path is `/` for the custom domain. `public/404.html` preserves clean client-side product/category routes on direct navigation and refresh. The production prebuild generates `favicon.ico` and refreshes `sitemap.xml`; only published, non-sample products are added to the sitemap.

## Product catalog

Published data is JSON in `public/data/`:

- `products.json`: product IDs, descriptions, prices, variants, stock state, tags, and image paths
- `categories.json`: top-level and nested product categories with local banners
- `brands.json`: brand records and verification state
- `banners.json`: homepage banner content
- `collections.json`: curated product IDs
- `reviews.json`: approved review records only
- `store-settings.json` and `navigation.json`: store identity and navigation

Product and category artwork lives in `public/assets/`. Replace illustrative artwork with product images that the store has permission to publish. Use root-relative paths such as `/assets/products/item.webp` in JSON. Add approved updates through an authorized GitHub commit or reviewed pull request.

Run `npm run validate:content` before opening a pull request. It checks JSON shape, IDs/slugs, price and discount values, stock values, brand/category/subcategory/collection references, review approval fields, local image paths, and domain configuration.

## Orders, accounts, and publishing boundaries

- Cart, wishlist, recently viewed items, theme, account preferences, and newsletter preview entries live in this browser's `localStorage`; they are not accounts or cross-device data.
- Checkout recalculates from the latest product JSON and downloads an order-request JSON to the shopper's device. It does not transmit an order, reserve inventory, verify payment, or confirm a purchase. The request contains personal contact and address fields, so do not place that file in a public GitHub Issue or repository.
- Cash on delivery and bank transfer are preference-only UI options. Never pay until an authorized store process provides verified instructions.
- The Store Dashboard edits browser-local drafts, compresses selected product images into browser storage, and exports a ZIP containing `public/data/products.json` and referenced media under `public/assets/products/`. Extract and review that bundle before committing it; uploads are not sent to a server. No GitHub token or secret is present in frontend code.
- Product and review suggestions use GitHub Issues when configured. Issues are public; do not include personal data. Reviews require maintainer approval before appearing in `reviews.json`.
- Order tracking and order history require an order record from an authorized workflow; this static site cannot look up live tracking or confirmed orders.
- The `Sample` catalog badge and site-wide preview notice remain until product records are verified and published.

GitHub Pages serves static files, Actions validates/deploys, and Issues collect public, non-sensitive suggestions. Supabase handles administrator authentication only; it does not store catalog drafts, uploaded media, customer orders, or analytics.
