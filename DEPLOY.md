# Deploy mixoto.com

The site is static. Any static host can serve it.

| Setting | Value |
| --- | --- |
| Install command | `bun install --frozen-lockfile` |
| Build command | `bun run build` |
| Output directory | `dist` |
| Node-compatible runtime | Bun 1.4 or later |
| Site URL (canonical) | `https://mixoto.com` (set in `astro.config.mjs`) |

Pages are built as `/index.html` and `/404.html` (`build.format: "file"`, no trailing slashes).
Configure the host to serve `404.html` for unknown paths.

## Option A: Docker image (current setup)

GitHub Actions (`.github/workflows/deploy.yml`) runs on every push to `main`:

1. Builds the `Dockerfile` (Bun builds the site, `nginx:stable-alpine-slim` serves `dist/` with `nginx.conf`).
2. Pushes `ghcr.io/coollabsio/mixoto.com:latest` and `:<commit sha>`.
3. Calls the Coolify deploy webhook. Coolify pulls the new image.

Repository secrets:

| Secret | Value |
| --- | --- |
| `COOLIFY_WEBHOOK` | Coolify app > Webhooks > Deploy webhook URL |
| `COOLIFY_TOKEN` | Coolify API token with deploy permission |

Coolify Cloud app `mixoto.com` (uuid `dhmy5yeckbkd61khir3c9feq`): project **Core stuffs** > production, server **core-stuffs**.
Docker Image type, image `ghcr.io/coollabsio/mixoto.com:latest`, port `80`, domains `https://mixoto.com` and `https://www.mixoto.com`.
The Coolify Cloudflare integration manages the proxied `A` records. nginx redirects `www` to the apex.
The GHCR package is public, so the server pulls without a login.

Local test:

```sh
docker build -t mixoto-site .
docker run --rm -p 8080:80 mixoto-site    # test at http://localhost:8080
```

## Option B: Static host (Cloudflare Pages, Netlify, GitHub Pages)

1. Connect the repository.
2. Build command: `bun run build`. Output directory: `dist`.
3. Add the custom domain `mixoto.com`.

## DNS

Coolify creates the Cloudflare records for app domains. For a static host (Option B), point the apex and `www` records to that host.

## After deployment

1. Open `https://mixoto.com` and `https://mixoto.com/does-not-exist` (must show the 404 page).
2. Check `https://mixoto.com/robots.txt` and `https://mixoto.com/sitemap-index.xml`.
3. Check the social preview with the URL in a link preview tool.
4. Click **Download for macOS**. It opens the latest GitHub release. Make sure that release has a DMG asset.
5. Optional: submit the sitemap in Google Search Console.
