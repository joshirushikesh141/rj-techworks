import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROUTE_META } from '../src/routesMeta.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '../dist');
const templateHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');

function escapeHtmlAttr(str) {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

function injectMeta(html, { title, description, canonical }) {
  let out = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${title}</title>`);
  out = out.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapeHtmlAttr(description)}" />`
  );
  if (/<link\s+rel="canonical"/i.test(out)) {
    out = out.replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
      `<link rel="canonical" href="${canonical}" />`
    );
  } else {
    out = out.replace('</head>', `  <link rel="canonical" href="${canonical}" />\n  </head>`);
  }
  return out;
}

// Ensure root index.html has canonical + home metadata
fs.writeFileSync(path.join(distDir, 'index.html'), injectMeta(templateHtml, ROUTE_META.home));

// Generate static HTML entry points for every clean route so GitHub Pages serves 200 OK
for (const [key, meta] of Object.entries(ROUTE_META)) {
  if (key === 'home') continue;
  const routeDir = path.join(distDir, key);
  fs.mkdirSync(routeDir, { recursive: true });
  fs.writeFileSync(path.join(routeDir, 'index.html'), injectMeta(templateHtml, meta));
}

// Also emit 404.html fallback
fs.writeFileSync(path.join(distDir, '404.html'), injectMeta(templateHtml, ROUTE_META.home));
console.log('Generated static route HTML files:', Object.keys(ROUTE_META).join(', '));
