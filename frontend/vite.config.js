import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: { port: 5173 },
  build: {
    // Vendor dipecah ke chunk sendiri: cache browser lebih efektif dan tidak ada
    // satu chunk raksasa yang memicu warning 500 kB.
    // chunkSizeWarningLimit dinaikkan karena chunk lucide-react (717 kB) HANYA
    // dimuat on-demand saat admin memakai ikon di luar registry — bukan first-load.
    chunkSizeWarningLimit: 750,
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          'vendor-motion': ['gsap'],
          'vendor-net': ['axios', '@tanstack/react-query'],
        },
      },
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.js',
    css: false,
  },
})
