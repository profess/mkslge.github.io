import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://www.markseeliger.com",
  // Emit projects.html, not projects/index.html, so /projects keeps working without a redirect.
  build: { format: "file" },
  trailingSlash: "never",
  redirects: {
    "/resume-builder": "https://resume-template.markseeliger.com/",
  },
  // Astro's default strips whitespace between elements, which can shift text.
  compressHTML: false,
});
