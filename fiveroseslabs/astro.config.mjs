import { defineConfig } from "astro/config";

// Pure static site: every page is pre-rendered at build time into ./dist
// and served by Cloudflare Workers static assets. No adapter needed.
export default defineConfig({
  site: "https://fiveroseslabs.com",
});
