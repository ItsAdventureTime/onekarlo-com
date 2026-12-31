import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import { toMarkdown } from './tools/markdown';

export default defineConfig({
  root: './',
  plugins: [
    {
      name: 'markdown-copy',
      apply: 'build',
      generateBundle() {
        this.emitFile({ type: 'asset', fileName: 'index.md', source: toMarkdown(readFileSync('index.html', 'utf8')) });
      }
    }
  ],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: false,
    assetsInlineLimit: 4096,
    // There is one script file, so nothing needs preloading
    modulePreload: false,
    rollupOptions: {
      output: {
        entryFileNames: 'assets/[name].[hash].js',
        chunkFileNames: 'assets/[name].[hash].js',
        assetFileNames: 'assets/[name].[hash].[ext]'
      }
    }
  },
  server: {
    port: 3000,
    open: true
  }
});
