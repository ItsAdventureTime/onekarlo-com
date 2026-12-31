import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import { toMarkdown } from './tools/markdown';

// The sitemap holds the one date to change when the page changes
const lastChanged = () => /<lastmod>(.+)<\/lastmod>/.exec(readFileSync('public/sitemap.xml', 'utf8'))![1];
const page = (html: string) => html.replace('%LAST_CHANGED%', lastChanged());

export default defineConfig({
  root: './',
  plugins: [
    { name: 'last-changed', transformIndexHtml: { order: 'pre', handler: page } },
    {
      name: 'markdown-copy',
      apply: 'build',
      generateBundle() {
        this.emitFile({ type: 'asset', fileName: 'index.md', source: toMarkdown(page(readFileSync('index.html', 'utf8'))) });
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
