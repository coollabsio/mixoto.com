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

## Option A: Docker (Coolify or any container host)

The `Dockerfile` builds the site and serves `dist/` with nginx (`nginx.conf`).

```sh
docker build -t mixoto-site .
docker run --rm -p 8080:80 mixoto-site    # test at http://localhost:8080
```

In Coolify:

1. Create a new resource from this Git repository.
2. Select the **Dockerfile** build pack. Port: `80`.
3. Set the domain to `https://mixoto.com` (and `https://www.mixoto.com` if needed, with a redirect to the apex domain).
4. Deploy, then open the generated URL and check the page before you change DNS.

## Option B: Static host (Cloudflare Pages, Netlify, GitHub Pages)

1. Connect the repository.
2. Build command: `bun run build`. Output directory: `dist`.
3. Add the custom domain `mixoto.com`.

## DNS

Not configured yet. At the DNS provider for `mixoto.com`:

1. Point the apex record (`A`/`AAAA`, or `ALIAS`/`CNAME` flattening) to the host.
2. Point `www` with a `CNAME` to the same host, and redirect it to `https://mixoto.com`.
3. Wait for HTTPS certificate issue on the host.

## After deployment

1. Open `https://mixoto.com` and `https://mixoto.com/does-not-exist` (must show the 404 page).
2. Check `https://mixoto.com/robots.txt` and `https://mixoto.com/sitemap-index.xml`.
3. Check the social preview with the URL in a link preview tool.
4. Click **Download for macOS**. It opens the latest GitHub release. Make sure that release has a DMG asset.
5. Optional: submit the sitemap in Google Search Console.
