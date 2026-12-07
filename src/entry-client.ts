/**
 * @license MIT
 * ============================================================================
 * src/entry-client.ts — Client-Side Mithril.js Mount Entrypoint (`< 10 KB`)
 * Property: https://waystation.raggiesoft.com (raggiesoft-waystation)
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW (100-LEVEL CLIENT HYDRATION GUIDE):
 *   What happens in the browser right after our static HTML loads?
 *     1. `scripts/prerender.ts` already wrote complete, readable HTML inside
 *        `<div id="app" data-waystation-path="..." data-waystation-404="...">`
 *        so visitors immediately see **Nolan Lennox**, **Gwen Lennox**, and
 *        **Mallory Walsh's** Waystation courtyard with zero blank-screen flash.
 *     2. This tiny browser bundle reads those two `data-*` attributes and calls
 *        `m.mount(root, createWaystationApp(...))`—activating live search
 *        filtering, category radio pills, Sunlit Stone / Twin Moons lamp
 *        toggling, and client-side mistyped-URL 404 Rift detection!
 *     3. A `window.addEventListener('storage', ...)` listener keeps multiple
 *        open Waystation browser tabs synchronized whenever a visitor toggles
 *        their reading lamp in another tab.
 * ============================================================================
 */

import m from 'mithril';
import { createWaystationApp } from './components/WaystationApp.js';

// Locate the pre-rendered `#app` mount container in the HTML document.
const root = document.getElementById('app');
if (root) {
  // Read the build-time route path (`/`, `/guides`, `/story`, `/realms`) and 404 flag.
  const initialPath = root.getAttribute('data-waystation-path') || '/';
  const force404Mode = root.getAttribute('data-waystation-404') === 'true';

  // Mount the Mithril closure component so all interactive event listeners attach.
  m.mount(root, createWaystationApp({ initialPath, force404Mode }));

  // Keep open Waystation tabs synchronized when toggling Twin Moons / Sunlit Stone:
  // the browser fires `storage` automatically on OTHER open tabs of the same origin
  // whenever `localStorage.setItem` or `removeItem` updates `'color-scheme'`.
  window.addEventListener('storage', (ev: StorageEvent) => {
    if (ev.key === 'color-scheme') {
      const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
      if (meta) {
        meta.content = ev.newValue === 'light' || ev.newValue === 'dark' ? ev.newValue : 'light dark';
      }
    }
  });
}
