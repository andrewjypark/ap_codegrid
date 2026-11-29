import { defineConfig } from "vite";

// ap_codegrid zone config -- Vite's equivalent of the Next zones' basePath +
// output: 'export'. base prefixes every URL Vite generates (bundles, index.html
// asset refs, import.meta.env.BASE_URL); outDir nests the build under a
// basePath-matching folder in dist/ (Vercel's Vite preset serves dist/ as the
// root) so /creative-clutter/cg_example/assets/... exists as a real file on this zone's own domain.
export default defineConfig({
  base: "/creative-clutter/cg_example/",
  build: {
    outDir: "dist/creative-clutter/cg_example",
    emptyOutDir: true,
  },
});
