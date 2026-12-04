import { defineConfig } from 'vite';
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

// Mensagens pré-preenchidas do WhatsApp por seção ({{wa:chave}} no HTML)
const WA_NUMBER = '5519996993993';
const WA = {
  geral: "Olá, Manu! Vim pelo site e gostaria de agendar uma prova no L'amore Ateliê ✨",
  noiva: "Olá, Manu! Vim pelo site e gostaria de agendar uma prova de vestido de noiva ✨",
  terno: "Olá, Manu! Vim pelo site e gostaria de agendar uma prova de terno ✨",
  formatura: "Olá, Manu! Vim pelo site e gostaria de agendar uma prova para a minha formatura ✨",
  festa: "Olá, Manu! Vim pelo site e gostaria de agendar uma prova de vestido de festa ✨",
  debutante: "Olá, Manu! Vim pelo site e gostaria de agendar uma prova de vestido de debutante ✨",
  acessorios: "Olá, Manu! Vim pelo site e gostaria de ver os acessórios ✨",
};
// PREENCHER: domínio definitivo (ou defina SITE_URL no ambiente de build da Vercel/Netlify)
const SITE_URL = (process.env.SITE_URL || 'https://SEU-DOMINIO.com.br').replace(/\/$/, '');

/**
 * Plugin de HTML do L'amore:
 *
 *  <x-include src="hero"></x-include>
 *    → insere src/sections/hero.html (mantém o index.html enxuto)
 *
 *  <x-img name="noiva-renda" alt="…" sizes="50vw" class="…" eager></x-img>
 *    → <picture> com AVIF + WebP + srcset + width/height, lendo src/data/images.json
 *      (gerado por `npm run images`). Se a foto ainda não existe, vira um
 *      placeholder elegante com o nome do arquivo, sem quebrar o layout.
 */
function lamoreHtml() {
  const root = process.cwd();
  const manifestPath = resolve(root, 'src/data/images.json');
  const readManifest = () =>
    existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, 'utf8')) : {};

  const attrs = (str) => {
    const out = {};
    for (const m of str.matchAll(/([\w-]+)(?:="([^"]*)")?/g)) out[m[1]] = m[2] ?? true;
    return out;
  };

  const includes = (html, depth = 0) =>
    depth > 5
      ? html
      : html.replace(/<x-include\s+src="([\w-]+)"\s*><\/x-include>/g, (_, name) =>
          includes(readFileSync(resolve(root, `src/sections/${name}.html`), 'utf8'), depth + 1),
        );

  const images = (html, manifest) =>
    html.replace(/<x-img\s+([^>]*)><\/x-img>/g, (_, raw) => {
      const a = attrs(raw);
      const img = manifest[a.name];
      const alt = (a.alt ?? '').replace(/"/g, '&quot;');
      const cls = a.class ? ` ${a.class}` : '';

      if (!img?.widths) {
        return `<div class="img-ph${cls}" role="img" aria-label="${alt}" data-ph="${a.name}.jpg"><span>${a.name}.jpg</span></div>`;
      }

      const set = (ext) => img.widths.map((w) => `/img/${a.name}-${w}.${ext} ${w}w`).join(', ');
      const sizes = a.sizes ?? '100vw';
      const eager = 'eager' in a;
      const largest = img.widths.at(-1);
      const style = a.position ? ` style="object-position:${a.position}"` : '';
      return (
        `<picture class="pic${cls}">` +
        `<source type="image/avif" srcset="${set('avif')}" sizes="${sizes}">` +
        `<source type="image/webp" srcset="${set('webp')}" sizes="${sizes}">` +
        `<img src="/img/${a.name}-${largest}.webp" alt="${alt}" width="${img.width}" height="${img.height}"` +
        `${style} ${eager ? 'fetchpriority="high" loading="eager"' : 'loading="lazy"'} decoding="async">` +
        `</picture>`
      );
    });

  return {
    name: 'lamore-html',
    transformIndexHtml: {
      order: 'pre',
      handler: (html) =>
        images(includes(html), readManifest())
          .replace(/\{\{wa:(\w+)\}\}/g, (_, k) => {
            if (!WA[k]) throw new Error(`Mensagem de WhatsApp desconhecida: ${k}`);
            return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(WA[k])}`;
          })
          .replaceAll('%SITE_URL%', SITE_URL)
          // Prévia para o cliente (PREVIEW=1): não indexar nos buscadores
          .replace('</head>', process.env.PREVIEW ? '  <meta name="robots" content="noindex, nofollow" />\n</head>' : '</head>'),
    },
    handleHotUpdate({ file, server }) {
      if (file.includes('/src/sections/') || file.endsWith('images.json')) {
        server.ws.send({ type: 'full-reload' });
      }
    },
  };
}

// Preload das fontes principais (display + texto) com o nome final, com hash
function preloadFonts() {
  const wanted = [/bodoni-moda-latin-opsz-normal/, /jost-latin-wght-normal/];
  return {
    name: 'lamore-preload-fonts',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(_, ctx) {
        const files = Object.keys(ctx.bundle ?? {}).filter((f) => f.endsWith('.woff2') && wanted.some((r) => r.test(f)));
        return files.map((f) => ({
          tag: 'link',
          attrs: { rel: 'preload', href: `/${f}`, as: 'font', type: 'font/woff2', crossorigin: '' },
          injectTo: 'head-prepend',
        }));
      },
    },
  };
}

export default defineConfig({
  plugins: [lamoreHtml(), preloadFonts()],
  build: { assetsInlineLimit: 0, cssCodeSplit: false },
  server: { host: true },
  // Permite abrir a prévia por um túnel público (ex.: Cloudflare quick tunnel)
  preview: { allowedHosts: ['.trycloudflare.com'] },
});
