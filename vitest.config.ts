import { defineConfig } from "vitest/config";
import path from "path";

const templateRoot = path.resolve(import.meta.dirname);

export default defineConfig({
  root: templateRoot,
  resolve: {
    alias: {
      "@": path.resolve(templateRoot, "client", "src"),
      "@shared": path.resolve(templateRoot, "shared"),
      "@assets": path.resolve(templateRoot, "attached_assets"),
    },
  },
  test: {
    environment: "node",
    include: ["server/**/*.test.ts", "server/**/*.spec.ts"],
    // Browser regressions need a running dev server (localhost:3000) and Chromium,
    // so they run only with RUN_BROWSER_TESTS=1 (`pnpm test:browser`).
    exclude: process.env.RUN_BROWSER_TESTS ? ["**/node_modules/**"] : ["**/node_modules/**", "server/**/*Browser.test.ts"],
    // Several browser regressions launch Chromium against the shared local development server.
    // Serial file execution prevents separate workers from contending for those browser resources.
    fileParallelism: false,
  },
});
