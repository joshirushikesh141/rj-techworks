import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { ROUTE_META, SITE_ORIGIN } from '../src/routesMeta.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '../dist');
const ssrDir = path.resolve(__dirname, '../dist-ssr');
const templateHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');

const { render } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);

function escapeHtmlAttr(str) {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

function buildJsonLd(pageKey, meta) {
  const org = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'RJ-TechWorks',
    url: `${SITE_ORIGIN}/`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Level 3, D Block, GPRA Quarters, Pradhikaran Nigdi',
      addressLocality: 'Pune',
      addressRegion: 'Maharashtra',
      postalCode: '411044',
      addressCountry: 'IN'
    },
    founder: [
      { '@type': 'Person', name: 'Rushikesh Joshi' },
      { '@type': 'Person', name: 'Vidya Joshi' }
    ]
  };

  const webPage = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: meta.title,
    description: meta.description,
    url: meta.canonical
  };

  return `<script type="application/ld+json">${JSON.stringify([org, webPage])}</script>`;
}

function injectPageHtml(html, pageKey, meta) {
  const renderedApp = render(pageKey);
  let out = html.replace('<div id="root"></div>', `<div id="root">${renderedApp}</div>`);
  out = out.replace(/<title>[\s\S]*?<\/title>/i, `<title>${meta.title}</title>`);
  out = out.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapeHtmlAttr(meta.description)}" />`
  );
  if (/<link\s+rel="canonical"/i.test(out)) {
    out = out.replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
      `<link rel="canonical" href="${meta.canonical}" />`
    );
  } else {
    out = out.replace('</head>', `  <link rel="canonical" href="${meta.canonical}" />\n  </head>`);
  }
  out = out.replace('</head>', `  ${buildJsonLd(pageKey, meta)}\n  </head>`);
  return out;
}

// Pre-render Home into dist/index.html
fs.writeFileSync(path.join(distDir, 'index.html'), injectPageHtml(templateHtml, 'home', ROUTE_META.home));

// Pre-render each clean route into dist/<route>/index.html
for (const [key, meta] of Object.entries(ROUTE_META)) {
  if (key === 'home') continue;
  const routeDir = path.join(distDir, key);
  fs.mkdirSync(routeDir, { recursive: true });
  fs.writeFileSync(path.join(routeDir, 'index.html'), injectPageHtml(templateHtml, key, meta));
}

// Emit a real 404.html (never soft-200 redirect unknown URLs to Home)
const notFoundHtml = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex, nofollow" />
    <title>Page Not Found - RJ-TechWorks</title>
    <style>
      body { font-family: system-ui, -apple-system, sans-serif; background: #fffaf5; color: #0f172a; display: flex; align-items: center; justify-content: center; min-height: 100vh; margin: 0; padding: 1.5rem; text-align: center; }
      .box { max-width: 440px; padding: 2.25rem; background: #ffffff; border: 1px solid rgba(217,119,6,0.25); border-radius: 18px; box-shadow: 0 12px 32px rgba(15,23,42,0.08); }
      h1 { margin: 0 0 0.75rem; font-size: 2rem; color: #d97706; }
      p { margin: 0 0 1.5rem; color: #475569; line-height: 1.6; }
      a { display: inline-block; padding: 0.75rem 1.5rem; border-radius: 10px; background: linear-gradient(135deg, #d97706, #e11d48); color: #fff; text-decoration: none; font-weight: 600; }
    </style>
  </head>
  <body>
    <div class="box">
      <h1>404 - Page Not Found</h1>
      <p>The page you requested does not exist on RJ-TechWorks.</p>
      <a href="/">Back to Home</a>
    </div>
  </body>
</html>`;

fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml);
fs.rmSync(ssrDir, { recursive: true, force: true });

console.log('Prerendered static HTML + JSON-LD for routes:', Object.keys(ROUTE_META).join(', '));
