import { defineConfig } from "vite";

// ap_codegrid zone config -- the Vite equivalent of the Next zones'
// basePath + output: 'export' settings.
//
// base: every URL Vite itself generates (bundled JS/CSS, anything in
//   index.html, import.meta.env.BASE_URL) gets this prefix, so the app
//   works when proxied under /mubien/cg_example/ by site/vercel.json.
// build.outDir: the built files are nested under a basePath-matching
//   folder inside dist/ (Vercel's Vite preset serves dist/ as the site
//   root), so /mubien/cg_example/assets/... exists as a real file on this zone's own
//   *.vercel.app domain. Same idea as sticky-cards' mirror-basepath.mjs.
export default defineConfig({
  base: "/mubien/cg_example/",
  build: {
    outDir: "dist/mubien/cg_example",
    emptyOutDir: true,
  },
});
