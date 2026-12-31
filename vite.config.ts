import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { defineConfig, minify } from 'vite';
import { toMarkdown } from './tools/markdown.ts';

// The sitemap holds the one date to change when the page changes
const lastChanged = () => /<lastmod>(.+)<\/lastmod>/.exec(readFileSync('public/sitemap.xml', 'utf8'))![1];
const page = (html: string) => html.replace('%LAST_CHANGED%', lastChanged());

// Two files used to hold up the first paint: the styles and theme.js. In the built page both are
// part of the HTML. Only a script the security header knows may run, so its hash goes in there.
const one = (text: string, find: RegExp | string, put: string) => {
  if (text.split(find).length !== 2) throw new Error(`Expected exactly one ${find}`);
  return text.replace(find, () => put);
};
let themeHash = '';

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
    },
    {
      name: 'first-paint',
      apply: 'build',
      transformIndexHtml: {
        order: 'post',
        async handler(html, { bundle }) {
          const css = Object.values(bundle!).find((f) => f.type === 'asset' && f.fileName.endsWith('.css'));
          if (css?.type !== 'asset') throw new Error('No styles in the build');
          delete bundle![css.fileName];
          const { code, errors } = await minify('theme.js', readFileSync('public/theme.js', 'utf8'), { module: false });
          if (errors.length) throw new Error(`theme.js: ${errors[0].message}`);
          const theme = code.trim();
          themeHash = createHash('sha256').update(theme).digest('base64');
          html = one(html, '<script src="/theme.js"></script>', `<script>${theme}</script>`);
          return one(html, /<link rel="stylesheet"[^>]*>/, `<style>${String(css.source).trim()}</style>`);
        }
      },
      writeBundle({ dir }) {
        const headers = `${dir}/_headers`;
        writeFileSync(headers, one(readFileSync(headers, 'utf8'), "script-src 'self'", `script-src 'self' 'sha256-${themeHash}'`));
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
    rolldownOptions: {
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
