// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://ambro.ventures",
  integrations: [sitemap()],
  markdown: {
    shikiConfig: { theme: "github-dark", wrap: true },
  },
});
