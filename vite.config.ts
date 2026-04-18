import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  base: "./", // ✅ FIX for Vercel white screen

  server: {
    host: "::",
    port: 5173,
    strictPort: true,
    open: true,
    hmr: {
      overlay: false,
    },
  },

  plugins: [
    react(),
    mode === "development" && componentTagger(),
  ].filter(Boolean),

  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      // npm xlsx package.json points "module" to a missing xlsx.mjs file.
      xlsx: path.resolve(__dirname, "node_modules/xlsx/xlsx.js"),
    },
  },

  build: {
    outDir: "dist",
  },
}));
