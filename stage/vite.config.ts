import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Builds one ES module and one stylesheet into the site's assets, with stable
// names so index.html can link them directly.
export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2022',
    outDir: '../assets/hero',
    emptyOutDir: true,
    cssCodeSplit: false,
    modulePreload: false,
    rollupOptions: {
      input: 'src/main.tsx',
      output: {
        entryFileNames: 'hero.js',
        assetFileNames: (info) => (info.names?.[0]?.endsWith('.css') ? 'hero.css' : '[name][extname]'),
      },
    },
  },
})
