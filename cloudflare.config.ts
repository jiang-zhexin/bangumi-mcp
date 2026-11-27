import { bindings, defineConfig } from "cf/config";

import * as entrypoint from "./src/index" with { type: "cf-worker" };

export default defineConfig({
  worker: {
    name: "bangumi-mcp",
    compatibilityDate: "2026-11-24",
    compatibilityFlags: ["global_fetch_strictly_public"],
    entrypoint: entrypoint,
    workersDev: false,
    observability: {
      enabled: true,
      redactQueryString: true,
      traces: {
        enabled: true,
      },
    },
    assets: {
      htmlHandling: "drop-trailing-slash",
    },
    env: {
      APP_URL: bindings.secret(),
      BGM_CLIENT_ID: bindings.secret(),
      BGM_CLIENT_SECRET: bindings.secret(),
      OAUTH_KV: bindings.kv(),
    },
  },
});
