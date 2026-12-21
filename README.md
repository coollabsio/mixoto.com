# mixoto.com

![Mixoto mixer](public/images/mixer.webp)

Product and download website for [Mixoto](https://github.com/coollabsio/Mixoto), a native macOS audio mixer by coolLabs.

Static site: [Astro](https://docs.astro.build) 7, plain CSS, with JavaScript for the mobile menu and installer updates.

## Develop

```sh
bun install
bun run dev        # http://127.0.0.1:4325
```

In Jean, the **Run** command in `jean.json` starts the same dev server.

## Build and check

```sh
bun run build      # output: dist/
bun run check      # meta, links, anchors, sitemap, robots, 404
node scripts/check.mjs --online   # also requests every external link
bun run preview    # serve dist/ locally
```

## Downloads

Download buttons link directly to a GitHub DMG. Each normal click checks for the newest stable release with an installer. If the lookup fails or JavaScript is disabled, the browser uses the direct link in `src/data/links.ts`. Update this fallback when a new installer ships.

## Content

- Page: `src/pages/index.astro`. Layout, header, footer and meta tags: `src/layouts/Layout.astro`.
- All external links: `src/data/links.ts`.
- Product facts come from the [Mixoto README and docs](https://github.com/coollabsio/Mixoto). Update the site when they change.
- Screenshot: `public/images/mixer.webp`, from `docs/screenshots/mixer.png` in the app repository:
  `cwebp -q 90 mixer.png -o public/images/mixer.webp`.
- Social image: `public/og-image.png` (1200x630), rendered from `scripts/og-image.html`:

  ```sh
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --hide-scrollbars \
    --allow-file-access-from-files --window-size=1200,630 \
    --screenshot="$PWD/public/og-image.png" "file://$PWD/scripts/og-image.html"
  ```

## Deploy

See [DEPLOY.md](DEPLOY.md).
