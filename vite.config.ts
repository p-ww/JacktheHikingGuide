// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// GITHUB_PAGES=true builds a static export served under /JacktheHikingGuide/.
// The homepage is prerendered to index.html; output lands in .output/public (CI)
// or dist/client (Lovable sandbox) — the workflow accepts either.
const pages = process.env["GITHUB_PAGES"] === "true";
const basePath = "/JacktheHikingGuide";

export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
    ...(pages
      ? {
          router: { basepath: basePath },
          pages: [{ path: "/" }],
          prerender: { enabled: true, autoStaticPathsDiscovery: false },
        }
      : {}),
  },
  vite: {
    ...(pages ? { base: `${basePath}/` } : {}),
    // Keep every image as its own file in the export (never inlined as data URLs).
    build: { assetsInlineLimit: 0 },
  },
});
