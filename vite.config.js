import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The build output goes to the dist folder (same as assets.directory in wrangler.jsonc)
export default defineConfig({
  plugins: [react()],
  server: { host: "0.0.0.0", port: 3000, allowedHosts: true, hmr: false },
  build: { outDir: "dist" },
});
