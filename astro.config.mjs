import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: "https://mixoto.com",
  trailingSlash: "never",
  build: { format: "file" },
  server: { host: "127.0.0.1", port: 4325 },
  devToolbar: { enabled: false },
  integrations: [sitemap({ filter: (page) => !page.includes("/404") })],
});
