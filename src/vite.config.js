import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  plugins: [
    react({
      babel: { plugins: ['@babel/plugin-transform-private-property-in-object'] },
      jsxRuntime: 'automatic'
    })
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)) // handy in JS & SCSS
    }
  },
  css: {
    // If you truly want ALL styles to default to modules, keep this;
    // otherwise COMMENT IT OUT and use *.module.scss for modules only.
    modules: {
      scopeBehaviour: 'local',
      localsConvention: 'camelCaseOnly',
      // mark vendor & specific files as GLOBAL (not modules)
      globalModulePaths: [
        /(^|\/)global\.(css|scss)$/,
        /node_modules\/bootstrap\/dist\/css/,
        /node_modules\/bootstrap\/scss/,
        /node_modules\/bootstrap-icons\/font/,
        /node_modules\/@fortawesome\/fontawesome-free\/css/
      ]
    },
    devSourcemap: true,
    preprocessorOptions: {
      scss: {
        // Injected into every scss file
        additionalData: `
          @use "sass:math";
          // If you have shared tokens:
          // @use "@/scss/_variables.scss" as *;
          // @use "@/scss/_mixins.scss" as *;
        `
      }
    }
  },
  build: { outDir: 'dist' },
  server: { port: 5173 }
});
