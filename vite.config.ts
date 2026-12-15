import { defineConfig, loadEnv } from "vite";
import { devtools } from "@tanstack/devtools-vite";

import { tanstackStart } from "@tanstack/react-start/plugin/vite";

import viteReact from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";

const config = defineConfig(({ mode }) => {
  const env = { ...loadEnv(mode, process.cwd(), ""), ...process.env };
  const port = Number(env.PORT ?? 3000);

  return {
    resolve: { tsconfigPaths: true },
    server: { port, strictPort: true },
    preview: { port, strictPort: true },
    plugins: [
      devtools(),
      nitro({ preset: "bun", rollupConfig: { external: [/^@sentry\//] } }),
      tanstackStart({ router: { generatedRouteTree: "route-tree.gen.ts" } }),
      viteReact(),
    ],
  };
});

export default config;
