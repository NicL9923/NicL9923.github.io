// Renders the app to static HTML after `vite build` so crawlers, link
// previews, and no-JS visitors get the full page. Also inlines the compiled
// stylesheet and preloads the primary body font to remove render-blocking
// round-trips before First Paint. The client hydrates the static markup.
import { readdir, readFile, rm, writeFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const distDir = new URL('dist/', root);
const assetsDir = new URL('dist/assets/', root);
const htmlFile = new URL('index.html', distDir);
const ssrDir = new URL('dist-ssr/', root);
const marker = '<!--app-html-->';

const serverEntry: unknown = await import(
  new URL('entry-server.js', ssrDir).href
);
if (
  typeof serverEntry !== 'object' ||
  serverEntry === null ||
  !('render' in serverEntry) ||
  typeof serverEntry.render !== 'function'
) {
  throw new Error('dist-ssr/entry-server.js does not export render()');
}

const template = await readFile(htmlFile, 'utf8');
const markerCount = template.split(marker).length - 1;
if (markerCount !== 1) {
  throw new Error(
    `Expected exactly one ${marker} in dist/index.html, found ${markerCount}`
  );
}

const appHtml: unknown = serverEntry.render();
if (typeof appHtml !== 'string' || !appHtml.includes('<h1')) {
  throw new Error('Prerendered HTML has no <h1>; refusing to ship it');
}

// A replacer function, so "$" sequences in the markup are not patterns.
let outputHtml = template.replace(marker, () => appHtml);

// Inline Vite's generated stylesheet to avoid a render-blocking CSS request.
const cssLinkPattern =
  /<link\s+rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/g;
const cssMatches = [...outputHtml.matchAll(cssLinkPattern)];
for (const match of cssMatches) {
  const [tag, href] = match;
  if (!href) continue;
  const cssPath = new URL(href.slice(1), distDir);
  const cssText = await readFile(cssPath, 'utf8');
  outputHtml = outputHtml.replace(tag, () => `<style>${cssText}</style>`);
  await rm(cssPath, { force: true });
}

// Preload the primary sans variable font for fast text rendering.
const assetFiles = await readdir(assetsDir);
const primaryFont = assetFiles.find(
  (file) =>
    file.startsWith('plus-jakarta-sans-latin-wght-normal') &&
    file.endsWith('.woff2')
);
if (primaryFont) {
  const preloadTag = `<link rel="preload" as="font" type="font/woff2" crossorigin href="/assets/${primaryFont}" />`;
  outputHtml = outputHtml.replace(
    '</head>',
    () => `    ${preloadTag}\n  </head>`
  );
}

await writeFile(htmlFile, outputHtml);
await rm(ssrDir, { recursive: true, force: true });

console.log(
  `Prerendered ${appHtml.length} chars (inlined ${cssMatches.length} CSS bundle(s)) into dist/index.html`
);
