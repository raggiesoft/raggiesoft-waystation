/**
 * @license MIT
 * ============================================================================
 * scripts/prerender.ts — Node Static Site Generator Using `renderMithrilVnode`
 * Property: https://waystation.raggiesoft.com (raggiesoft-waystation)
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW (100-LEVEL STATIC SITE GENERATION GUIDE):
 *   How does Mithril.js pre-render static HTML on the server at build time?
 *     1. `renderMithrilVnode` walks the exact same `createWaystationApp(...)`
 *        Hyperscript component tree used in the browser and serializes its
 *        Virtual-DOM Vnodes into an HTML string right inside Node.js!
 *     2. `buildHtmlDocument` wraps that HTML inside our accessible document
 *        shell—using ABSOLUTE `https://waystation.raggiesoft.com/assets/...`
 *        asset URLs inside `dist/404.html` as extra defense-in-depth alongside
 *        Nginx's `/assets/` location block so even when an unmapped subdomain
 *        serves `404.html`, CSS and Mithril JS load 100% reliably!
 *     3. Writes `/index.html`, `/guides/index.html`, `/story/index.html`,
 *        `/realms/index.html`, `/404.html` (`noindex, follow`), `/sitemap.xml`,
 *        `/robots.txt`, and our IndexNow verification file, enforcing strict
 *        search-preview caps (`<= 60` char title and `<= 155` char description).
 * ============================================================================
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import m from 'mithril';
import { createWaystationApp } from '../src/components/WaystationApp.js';
import { renderMithrilVnode } from '../src/ssg/renderMithrilVnode.js';
import {
  CDN_BASE,
  INDEXNOW_KEY,
  SITE_ORIGIN,
  WAYSTATION_ROUTES,
  type PageRouteSpec
} from '../src/data/realms.js';

// Shared CDN path where our Waystation Astrolabe & Twin-Moons favicons live.
const FAVICON_CDN_BASE = `${CDN_BASE}/raggiesoft-books/images/favicons/waystation`;

// Convert ES Module `import.meta.url` into filesystem paths for `rootDir` and `dist/`.
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

/**
 * Escapes `&`, `<`, `>`, and `"` for safe interpolation into `<head>` attributes and titles.
 */
function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Wraps pre-rendered Mithril `#app` HTML inside the complete `<!doctype html>` shell,
 * enforcing OpenGraph `1200x630` card metadata, RaggieSoft Network Bar integration,
 * and Schema.org `WebPage` JSON-LD structured data.
 */
function buildHtmlDocument(opts: {
  route: PageRouteSpec;
  appHtml: string;
  is404: boolean;
}): string {
  const { route, appHtml, is404 } = opts;

  // Fail fast during `npm run build` if any route title/description drifts past SEO limits!
  if (route.seoTitle.length > 60) {
    throw new Error(`SEO Title exceeds 60 chars (${route.seoTitle.length}): ${route.seoTitle}`);
  }
  if (route.seoDescription.length > 155) {
    throw new Error(
      `SEO Description exceeds 155 chars (${route.seoDescription.length}): ${route.seoDescription}`
    );
  }

  const canonicalUrl = `${SITE_ORIGIN}${route.path === '/' ? '/' : route.path}`;

  // Schema.org JSON-LD (`application/ld+json`): serialized via `JSON.stringify` with zero comments.
  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${canonicalUrl}#webpage`,
    name: route.seoTitle,
    description: route.seoDescription,
    url: canonicalUrl,
    isPartOf: {
      '@type': 'WebSite',
      '@id': `${SITE_ORIGIN}/#website`,
      name: 'The Uncharted Waystation (RaggieSoft Universe)',
      url: `${SITE_ORIGIN}/`
    }
  });

  return `<!doctype html>
<!--
  The Uncharted Waystation (https://waystation.raggiesoft.com)
  Hosted by Keepers Nolan Lennox, Gwen Lennox, and Mallory Walsh.
  Pre-rendered with Mithril.js Hyperscript Static SSG and TypeScript.
-->
<html lang="en">
  <head>
    <!-- Google Analytics 4 (GA4) Telemetry Integration (G-P9RG9JVYB6) + Social Click-ID Attribution -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-P9RG9JVYB6"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      (function () {
        var cfg = {};
        var socialEvt = null;
        try {
          var u = new URL(window.location.href);
          var sp = u.searchParams;
          var ref = (document.referrer || '').toLowerCase();
          var fbSrc = ref.indexOf('instagram.com') !== -1 ? 'instagram' : (ref.indexOf('threads.net') !== -1 ? 'threads' : 'facebook');
          var clickMap = [['fbclid', fbSrc, 'social'], ['mibextid', 'facebook', 'social'], ['sfnsn', 'facebook', 'social'], ['fb_source', 'facebook', 'social'], ['fb_ref', 'facebook', 'social'], ['igshid', 'instagram', 'social'], ['igsh', 'instagram', 'social'], ['ttclid', 'tiktok', 'social'], ['li_fat_id', 'linkedin', 'social'], ['twclid', 'x', 'social'], ['rdt_cid', 'reddit', 'social'], ['msclkid', 'bing', 'cpc']];
          for (var i = 0; i < clickMap.length; i++) {
            if (sp.has(clickMap[i][0])) {
              if (!sp.has('utm_source')) cfg.campaign_source = clickMap[i][1];
              if (!sp.has('utm_medium')) cfg.campaign_medium = clickMap[i][2];
              if (!sp.has('utm_campaign')) cfg.campaign_name = clickMap[i][1] + '_share';
              socialEvt = { social_network: clickMap[i][1], click_id_param: clickMap[i][0], landing_path: u.pathname || '/' };
              break;
            }
          }
          var noiseKeys = ['fbclid', 'mibextid', 'sfnsn', 'fb_action_ids', 'fb_action_types', 'fb_source', 'fb_ref', 'igshid', 'igsh', 'ttclid', 'li_fat_id', 'twclid', 'rdt_cid', 'msclkid'];
          var stripped = false;
          for (var j = 0; j < noiseKeys.length; j++) { if (sp.has(noiseKeys[j])) { sp.delete(noiseKeys[j]); stripped = true; } }
          if (stripped) {
            var cleanQuery = sp.toString();
            var cleanRel = u.pathname + (cleanQuery ? '?' + cleanQuery : '') + u.hash;
            cfg.page_location = u.origin + cleanRel;
            var cleanBar = function () { try { if (window.history && typeof window.history.replaceState === 'function') window.history.replaceState(window.history.state, '', cleanRel); } catch (e2) {} };
            if (document.readyState === 'complete') cleanBar(); else window.addEventListener('load', cleanBar, { once: true });
          }
        } catch (e) {}
        gtag('config', 'G-P9RG9JVYB6', cfg);
        if (socialEvt) gtag('event', 'social_click_arrival', socialEvt);
      })();
    </script>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    <meta name="color-scheme" content="light dark" />
    <script>
      try {
        var s = localStorage.getItem('color-scheme');
        if (s === 'light' || s === 'dark') {
          document.querySelector('meta[name="color-scheme"]').content = s;
        }
      } catch (e) {}
    </script>
    <meta name="theme-color" content="#f8f3e6" media="(prefers-color-scheme: light)" />
    <meta name="theme-color" content="#090817" media="(prefers-color-scheme: dark)" />

    <title>${escapeHtml(route.seoTitle)}</title>
    <meta name="description" content="${escapeHtml(route.seoDescription)}" />
    ${
      is404
        ? '<meta name="robots" content="noindex, follow" />'
        : `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`
    }

    <!-- Waystation Astrolabe & Twin-Moons Favicons + Web App Manifest -->
    <link rel="icon" type="image/svg+xml" href="${FAVICON_CDN_BASE}/favicon.svg" />
    <link rel="icon" type="image/png" sizes="96x96" href="${FAVICON_CDN_BASE}/favicon-96x96.png" />
    <link rel="shortcut icon" href="${FAVICON_CDN_BASE}/favicon.ico" />
    <link rel="apple-touch-icon" sizes="180x180" href="${FAVICON_CDN_BASE}/apple-touch-icon.png" />
    <meta name="apple-mobile-web-app-title" content="Waystation" />
    <link rel="manifest" href="/site.webmanifest" />

    <!-- Complete OpenGraph (1200x630) & Social Unfurl Metadata -->
    <meta property="og:site_name" content="The Uncharted Waystation" />
    <meta property="og:locale" content="en_US" />
    <meta property="og:logo" content="${FAVICON_CDN_BASE}/apple-touch-icon.png" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="${escapeHtml(route.seoTitle)}" />
    <meta property="og:description" content="${escapeHtml(route.seoDescription)}" />
    <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />
    <meta property="og:image" content="${escapeHtml(route.ogImage)}" />
    <meta property="og:image:secure_url" content="${escapeHtml(route.ogImage)}" />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${escapeHtml(route.ogImageAlt)}" />

    <!-- Twitter / X Summary Large Image Card Metadata -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(route.seoTitle)}" />
    <meta name="twitter:description" content="${escapeHtml(route.seoDescription)}" />
    <meta name="twitter:image" content="${escapeHtml(route.ogImage)}" />
    <meta name="twitter:image:alt" content="${escapeHtml(route.ogImageAlt)}" />

    <link rel="stylesheet" href="https://assets.raggiesoft.com/common/css/raggiesoft-network.css?v=20261214b" />
    <link rel="stylesheet" href="${is404 ? `${SITE_ORIGIN}/assets/waystation.css` : '/assets/waystation.css'}" />
    ${is404 ? '' : `<script type="application/ld+json">${jsonLd}</script>`}
  </head>
  <body>
    <a href="#main-content" class="ws-skip-link">Skip to Waystation Astrolabe</a>

    <nav class="rs-network-bar" aria-label="RaggieSoft Ecosystem Network">
      <div class="rs-network-bar-inner">
        <span class="rs-network-label">✦ RaggieSoft Network:</span>
        <ul class="rs-network-links">
          <li><a href="https://raggiesoft.com">🌐 Hub</a></li>
          <li><a href="https://books.raggiesoft.com">📚 Ocean View Archives</a></li>
          <li><a href="https://crossroads.raggiesoft.com">🧭 Story Crossroads</a></li>
          <li><a href="https://cedarrun.raggiesoft.com">🌲 Cedar Run</a></li>
          <li><a href="https://music.raggiesoft.com">🎧 The Listening Room</a></li>
          <li><a href="https://waystation.raggiesoft.com" aria-current="page" class="is-active">🔮 Waystation</a></li>
        </ul>
      </div>
    </nav>

    <div id="app" data-waystation-path="${escapeHtml(route.path)}" data-waystation-404="${
      is404 ? 'true' : 'false'
    }">${appHtml}</div>

    <script src="https://assets.raggiesoft.com/common/js/raggiesoft-portal-i18n.js?v=20261214b" defer></script>
    <script src="https://assets.raggiesoft.com/common/js/raggiesoft-network.js?v=20261214b" defer></script>
    <script type="module" src="${is404 ? `${SITE_ORIGIN}/assets/waystation-app.js` : '/assets/waystation-app.js'}"></script>
  </body>
</html>
`;
}

/**
 * Main static build orchestrator: copies CSS & `public/` icons, pre-renders all
 * canonical routes plus `/404.html`, emits `sitemap.xml`, `robots.txt`, and
 * IndexNow key verification, and cleans up `.ssg-temp`.
 */
async function main(): Promise<void> {
  fs.mkdirSync(path.join(distDir, 'assets'), { recursive: true });
  fs.copyFileSync(
    path.join(rootDir, 'src/styles/waystation.css'),
    path.join(distDir, 'assets/waystation.css')
  );

  // Copy all root-level favicons & `site.webmanifest` from `public/` straight into `dist/`
  // so direct browser requests to `/favicon.ico`, `/favicon.svg`, `/apple-touch-icon.png`,
  // and `/site.webmanifest` resolve with `200 OK` on `waystation.raggiesoft.com`!
  const publicDir = path.join(rootDir, 'public');
  if (fs.existsSync(publicDir)) {
    for (const entry of fs.readdirSync(publicDir)) {
      const srcFile = path.join(publicDir, entry);
      if (fs.statSync(srcFile).isFile()) {
        fs.copyFileSync(srcFile, path.join(distDir, entry));
      }
    }
  }

  // Pre-render each canonical Waystation page (`/`, `/guides`, `/story`, `/realms`)
  for (const route of WAYSTATION_ROUTES) {
    const appHtml = renderMithrilVnode(
      m(createWaystationApp({ initialPath: route.path, force404Mode: false }))
    );
    const fullHtml = buildHtmlDocument({ route, appHtml, is404: false });

    if (route.path === '/') {
      fs.writeFileSync(path.join(distDir, 'index.html'), fullHtml, 'utf8');
    } else {
      const clean = route.path.replace(/^\//, '');
      const subDir = path.join(distDir, clean);
      fs.mkdirSync(subDir, { recursive: true });
      fs.writeFileSync(path.join(subDir, 'index.html'), fullHtml, 'utf8');
      fs.writeFileSync(path.join(distDir, `${clean}.html`), fullHtml, 'utf8');
    }
    console.log(`  ✓ Prerendered ${route.path} -> ${SITE_ORIGIN}${route.path}`);
  }

  // Pre-render genuine 404 Rift Catch-All Page (`dist/404.html` with `noindex, follow`)
  const route404: PageRouteSpec = {
    path: '/',
    navLabel: '404 Rift',
    seoTitle: '404 Uncharted Rift | The Uncharted Waystation',
    seoDescription:
      'That subdomain or trail is unmapped—Keepers Nolan, Gwen, and Mallory welcome you to our 1980s fantasy Waystation to point you across RaggieSoft.',
    ogImage: `${CDN_BASE}/raggiesoft-books/images/og/waystation/waystation-404-og.jpg`,
    ogImageAlt:
      '404 Uncharted Dimensional Rift social card showing barefoot Keepers Nolan and Gwen Lennox and Mallory Walsh welcoming lost travelers to the Waystation courtyard under twin moons.'
  };
  const app404Html = renderMithrilVnode(
    m(createWaystationApp({ initialPath: '/', force404Mode: true }))
  );
  fs.writeFileSync(
    path.join(distDir, '404.html'),
    buildHtmlDocument({ route: route404, appHtml: app404Html, is404: true }),
    'utf8'
  );
  console.log('  ✓ Prerendered /404.html (1980s Fantasy Rift Catch-All, noindex)');

  // Generate `sitemap.xml`, `robots.txt`, and IndexNow verification file
  const todayIso = new Date().toISOString().slice(0, 10);
  const sitemapXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...WAYSTATION_ROUTES.map(
      (r) =>
        `  <url>\n    <loc>${SITE_ORIGIN}${r.path}</loc>\n    <lastmod>${todayIso}</lastmod>\n  </url>`
    ),
    '</urlset>',
    ''
  ].join('\n');
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');

  const robotsTxt = [
    `# The Uncharted Waystation (${SITE_ORIGIN})`,
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${SITE_ORIGIN}/sitemap.xml`,
    ''
  ].join('\n');
  fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf8');
  fs.writeFileSync(path.join(distDir, `${INDEXNOW_KEY}.txt`), INDEXNOW_KEY, 'utf8');

  fs.rmSync(path.join(rootDir, '.ssg-temp'), { recursive: true, force: true });
  console.log('✅ Mithril.js Static SSG build complete for waystation.raggiesoft.com!');
}

main().catch((err) => {
  console.error('❌ Waystation Mithril SSG failed:', err);
  process.exit(1);
});
