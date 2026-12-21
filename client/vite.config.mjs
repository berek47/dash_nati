import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const src = (path) => fileURLToPath(new URL(`./src/${path}`, import.meta.url));

export default defineConfig({
  plugins: [react()],
  // Imports start at src/ (as jsconfig.json's baseUrl did under Create React App).
  resolve: {
    alias: [
      { find: /^(assets|components|scenes|state)(\/.*)?$/, replacement: `${src("$1")}$2` },
      { find: /^theme$/, replacement: src("theme.js") },
    ],
  },
  // Keep the existing REACT_APP_* variable names (e.g. REACT_APP_BASE_URL).
  envPrefix: "REACT_APP_",
  server: { port: 3000 },
  build: { outDir: "build" },
});
