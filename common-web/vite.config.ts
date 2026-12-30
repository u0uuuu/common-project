import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { fileURLToPath } from "node:url";
// import { fileViewerRenderers } from "@file-viewer/vite-plugin";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [["babel-plugin-react-compiler"]],
      },
    }),
    // fileViewerRenderers({
    //   copyAssets: true,
    // }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    host: "0.0.0.0",
    allowedHosts: true,
    // [
    //   "localhost",
    //   "127.0.0.1",
    //   "192.168.1.100",
    //   "192.168.1.101",
    //   "*.g00d-x.com",
    // ],
  },
  // optimizeDeps: {
  //   include: ["react-winbox", "winbox"],
  //   esbuildOptions: {
  //     // 有些 CJS 包需要明确这个
  //     define: {
  //       global: 'globalThis',
  //     },
  //   },
  // },
});
