import { defineConfig } from "cf/config";
import * as entrypoint from "./app/index.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
    name: "kanaru-jp",
    entrypoint,
    compatibilityDate: "2026-12-08",
    assets: {
      htmlHandling: "drop-trailing-slash",
    },
    domains: [
      "kanaru.jp",
      "www.kanaru.jp",
      // Serves Previews on pr-<number>.preview.kanaru.jp.
      { hostname: "preview.kanaru.jp", production: false, previews: true },
    ],
    workersDev: false,
    // Disables Version URLs, which also turns off workers.dev Preview URLs.
    previewUrls: false,
    observability: {
      enabled: true,
    },
  },
});
