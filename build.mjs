#!/usr/bin/env node
// Builds the static site into ./public — no dependencies, Node 18+.
//   node build.mjs          build once
//   node build.mjs --serve  build, then serve on http://localhost:8080 and rebuild on change
import { mkdirSync, rmSync, writeFileSync, cpSync, existsSync, readFileSync, statSync, watch } from 'node:fs';
import { join, dirname, extname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import http from 'node:http';
import { spawnSync } from 'node:child_process';

const root = dirname(fileURLToPath(import.meta.url));
const out = join(root, 'public');

async function build() {
  const load = async (p) => (await import(pathToFileURL(join(root, p)).href)).default;
  const { site, langs, setLang, tr, link, missing } = await import(pathToFileURL(join(root, 'src/i18n.mjs')).href);
  const { page } = await import(pathToFileURL(join(root, 'src/layout.mjs')).href);

  const pages = [
    ['index.html', await load('src/pages/home.mjs')],
    ['tours/index.html', await load('src/pages/tours.mjs')],
    ['destinations/index.html', await load('src/pages/destinations.mjs')],
    ['about/index.html', await load('src/pages/about.mjs')],
    ['contact/index.html', await load('src/pages/contact.mjs')],
  ];

  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  cpSync(join(root, 'static'), out, { recursive: true });

  // Every page once per language: English at /, French at /fr/.
  for (const { code } of langs) {
    setLang(code);
    const base = code === 'en' ? out : join(out, code);
    for (const [file, render] of pages) {
      const dest = join(base, file);
      mkdirSync(dirname(dest), { recursive: true });
      writeFileSync(dest, render());
    }
    writeFileSync(
      join(base, '404.html'),
      page({
        key: '404',
        path: '/404',
        title: tr('Page not found'),
        description: tr('This page could not be found.'),
        body: `<section class="section notfound"><div class="wrap"><h1 class="display">${tr('Off the map')}</h1><p class="section__lead">${tr('This page doesn’t exist or has moved. Try the trips list, or tell us where you want to go.')}</p><p class="empty__actions"><a class="btn btn--sun" href="${link('/tours/')}">${tr('Browse tours')}</a><a class="btn btn--ghost" href="${link('/')}">${tr('Back to home')}</a></p></div></section>`,
      }),
    );
  }
  for (const text of missing) console.warn(`No French translation (add it to src/fr.mjs): ${text}`);

  // Runtime settings for main.js, generated from src/data.mjs
  writeFileSync(
    join(out, 'assets/js/config.js'),
    `window.AFRIVISTA = ${JSON.stringify({ formEndpoint: site.formEndpoint, newsletterEndpoint: site.newsletterEndpoint, whatsapp: site.whatsapp, email: site.email }, null, 2)};\n`,
  );

  const today = new Date().toISOString().slice(0, 10);
  writeFileSync(
    join(out, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${['/', '/tours/', '/destinations/', '/about/', '/contact/']
      .flatMap((p) => {
        const alternates = langs.map((l) => `<xhtml:link rel="alternate" hreflang="${l.code}" href="${site.url}${link(p, l.code)}"/>`).join('');
        return langs.map((l) => `  <url><loc>${site.url}${link(p, l.code)}</loc><lastmod>${today}</lastmod>${alternates}</url>`);
      })
      .join('\n')}\n</urlset>\n`,
  );
  writeFileSync(join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);
  console.log(`Built ${(pages.length + 1) * langs.length} pages → public/`);
}

await build();

if (process.argv.includes('--serve')) {
  const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.json': 'application/json', '.xml': 'application/xml', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp' };
  const port = Number(process.env.PORT) || 8080;
  http
    .createServer((req, res) => {
      let p = decodeURIComponent(req.url.split('?')[0]);
      let file = join(out, p);
      if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
      if (!existsSync(file)) {
        res.writeHead(404, { 'content-type': types['.html'] });
        return res.end(readFileSync(join(out, p.startsWith('/fr/') ? 'fr/404.html' : '404.html')));
      }
      res.writeHead(200, { 'content-type': types[extname(file)] || 'application/octet-stream' });
      res.end(readFileSync(file));
    })
    .listen(port, () => console.log(`Serving http://localhost:${port}`));

  let t;
  for (const dir of ['src', 'static']) {
    watch(join(root, dir), { recursive: true }, () => {
      clearTimeout(t);
      // rebuild in a fresh process so edited modules are re-imported
      t = setTimeout(() => spawnSync(process.execPath, [join(root, 'build.mjs')], { stdio: 'inherit' }), 150);
    });
  }
}
