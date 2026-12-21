// Checks the built site in dist/. Run `bun run build` first.
// `node scripts/check.mjs --online` also requests every external link.
import { existsSync, readFileSync } from "node:fs";

const dist = new URL("../dist/", import.meta.url);
const read = (file) => readFileSync(new URL(file, dist), "utf8");
const errors = [];
const check = (ok, message) => ok || errors.push(message);

const html = read("index.html");
const all = (re) => [...html.matchAll(re)].map((m) => m[1]);

check(all(/<link rel="canonical" href="([^"]+)"/g).join() === "https://mixoto.com/", "canonical");
check((html.match(/<h1[\s>]/g) ?? []).length === 1, "exactly one h1");
for (const tag of ["og:title", "og:description", "og:image", "og:url", "twitter:card"]) {
  check(html.includes(`property="${tag}"`) || html.includes(`name="${tag}"`), `meta ${tag}`);
}
check(!existsSync(new URL("download.html", dist)), "no intermediate download page");
check(all(/<img ([^>]*)>/g).every((attrs) => / alt="[^"]+"/.test(attrs)), "every img has alt text");

for (const page of [html, read("404.html")]) {
  const downloads = [...page.matchAll(/<a [^>]*href="([^"]+)"[^>]*>[^]*?<\/a>/g)]
    .filter(([tag]) => tag.includes("Download"));
  check(downloads.length && downloads.every(([, url]) =>
    /^https:\/\/github\.com\/coollabsio\/mixoto\/releases\/download\/[^/]+\/[^/]+\.dmg$/i.test(url)
  ), "download buttons link directly to GitHub DMGs");
}
check(html.includes('href="https://github.com/coollabsio/Mixoto"'), "source link");

const ids = new Set(all(/ id="([^"]+)"/g));
const hrefs = new Set(all(/ href="([^"]*)"/g));
const external = [];
for (const href of hrefs) {
  if (href === "" || href === "#") errors.push(`empty link: "${href}"`);
  else if (href.startsWith("#")) check(ids.has(href.slice(1)), `missing anchor ${href}`);
  else if (href.startsWith("/")) check(existsSync(new URL(`.${href}`, dist)), `missing file ${href}`);
  else if (href.startsWith("https://")) external.push(href);
  else errors.push(`unexpected link ${href}`);
}

for (const file of ["og-image.png", "favicon.svg", "favicon.ico", "apple-touch-icon.png", "404.html"]) {
  check(existsSync(new URL(file, dist)), `missing ${file}`);
}
check(read("robots.txt").includes("Sitemap: https://mixoto.com/sitemap-index.xml"), "robots sitemap");
check(read("sitemap-0.xml").includes("<loc>https://mixoto.com/</loc>"), "sitemap home");
check(!read("sitemap-0.xml").includes("404"), "404 not in sitemap");
check(read("404.html").includes('content="noindex"'), "404 noindex");

if (process.argv.includes("--online")) {
  for (const url of external.filter((u) => !u.startsWith("https://mixoto.com"))) {
    const res = await fetch(url, { method: "GET", redirect: "follow" });
    console.log(res.status, url);
    check(res.ok, `${res.status} ${url}`);
  }
}

if (errors.length) {
  console.error(`FAIL\n- ${errors.join("\n- ")}`);
  process.exit(1);
}
console.log(`OK: ${hrefs.size} links, ${ids.size} ids checked`);
