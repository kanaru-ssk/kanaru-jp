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
    domains: ["kanaru.jp", "www.kanaru.jp"],
    workersDev: false,
    previewUrls: true,
    observability: {
      enabled: true,
    },
  },
});
