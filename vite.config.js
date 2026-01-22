import { defineConfig } from "vite";

export default defineConfig({
  build: {
    outDir: "dist",                 // temporary build dir
    emptyOutDir: true,

    lib: {
      entry: "src/main.js",          // your main JS (with imports)
      name: "ThemeicPlugin",
      formats: ["iife"],             // best for browser / ThemeForest
      fileName: () => "themeic-plugin.min.js",
    }, 

    target: "es2015",
    minify: "terser",
    sourcemap: true,

    rollupOptions: {
      output: {
        dir: "assets/js",
      },
    },
  },
});
