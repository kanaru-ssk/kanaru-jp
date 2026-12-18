import { defineConfig } from "cf/config";
import * as entrypoint from "./app/index.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
    name: "kanaru-jp",
    compatibilityDate: "2026-10-30",
    entrypoint,
  },
});
