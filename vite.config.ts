import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { defineConfig, type Plugin } from 'vite';

// The page needs its styles and the theme script before it can show anything, so the build
// puts both inside the HTML and saves a round trip. The security policy only allows an
// inline script with a matching fingerprint, which goes into the built _headers file.
function inlineFirstPaint(): Plugin {
  const theme = readFileSync('public/theme.js', 'utf8').trim();
  return {
    name: 'inline-first-paint',
    apply: 'build',
    enforce: 'post',
    transformIndexHtml: {
      order: 'post',
      handler(html, { bundle }) {
        for (const [file, asset] of Object.entries(bundle ?? {})) {
          if (asset.type !== 'asset' || !file.endsWith('.css')) continue;
          const link = new RegExp(`<link rel="stylesheet"[^>]*href="/${file}"[^>]*>`);
          if (!link.test(html)) throw new Error(`No link to ${file} in the page`);
          html = html.replace(link, () => `<style>${String(asset.source).trim()}</style>`);
          delete bundle![file];
        }
        const tag = '<script src="/theme.js"></script>';
        if (!html.includes(tag)) throw new Error('No theme script in the page');
        return html.replace(tag, () => `<script>${theme}</script>`);
      },
    },
    closeBundle() {
      const hash = createHash('sha256').update(theme).digest('base64');
      const headers = readFileSync('dist/_headers', 'utf8');
      if (!headers.includes('THEME_SCRIPT')) throw new Error('No THEME_SCRIPT in _headers');
      writeFileSync('dist/_headers', headers.replace('THEME_SCRIPT', `sha256-${hash}`));
    },
  };
}

export default defineConfig({
  root: './',
  plugins: [inlineFirstPaint()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: false,
    assetsInlineLimit: 4096,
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
