import { copyFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => ({
  base: mode === 'production' ? '/hello-/' : '/',
  build: {
    outDir: 'docs',
    emptyOutDir: true,
  },
  plugins: [
    react(),
    {
      name: 'github-pages-spa',
      closeBundle() {
        const docsDir = resolve(__dirname, 'docs');
        copyFileSync(resolve(docsDir, 'index.html'), resolve(docsDir, '404.html'));
        writeFileSync(resolve(docsDir, '.nojekyll'), '');
      },
    },
  ],
}));
