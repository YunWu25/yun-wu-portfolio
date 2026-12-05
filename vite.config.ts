import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(() => {
  return {
    base: process.env.GITHUB_ACTIONS ? '/yun-wu-portfolio/' : '/',
    server: {
      port: 3000,
      host: '0.0.0.0',
    },
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      // No manual chunks: with them, React's shared runtime landed in the Three.js chunk,
      // so every page (home included) preloaded ~1 MB of Three.js. Left to itself, Rollup
      // keeps Three.js with the lazy Project Flow page, the only page that uses it.
      chunkSizeWarningLimit: 1200,
    },
  };
});
