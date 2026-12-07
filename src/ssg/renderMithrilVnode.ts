/**
 * @license MIT
 * ============================================================================
 * src/ssg/renderMithrilVnode.ts — Zero-Dependency Mithril 2 Vnode-to-HTML Engine
 * Property: https://waystation.raggiesoft.com (raggiesoft-waystation)
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW (100-LEVEL VIRTUAL DOM INTERNALS GUIDE):
 *   What is this file, and why does it exist?
 *     In the browser, **Mithril.js** (`src/entry-client.ts`) mounts our live
 *     application directly onto `<div id="app">`. However, search engines,
 *     screen readers, social-media link previews, and visitors on slow cellular
 *     connections shouldn't have to wait for JavaScript to download before
 *     seeing **Nolan Lennox**, **Gwen Lennox**, and **Mallory Walsh's**
 *     Waystation courtyard!
 *
 *     How does Mithril.js represent UI in memory before touching the browser DOM?
 *     Every `m(...)` call returns a plain JavaScript object called a **Vnode**
 *     ("Virtual DOM Node") with just four core properties:
 *       - `tag`      : `'div'`, `'section'`, `'#'` (plain text), `'['` (fragment),
 *                      `'<'` (trusted raw HTML/SVG from `m.trust(...)`), or a
 *                      Component object `{ view(vnode) { ... } }`!
 *       - `attrs`    : `{ id: '...', className: '...', href: '...', onclick: fn }`
 *       - `text`     : Optimization used when an element has a single string child
 *                      (e.g. `m('h1', 'Hello')` sets `vnode.text = 'Hello'`).
 *       - `children` : Array of child Vnodes when multiple children are passed.
 *
 *     By walking that Vnode tree recursively at build time inside Node.js
 *     (`scripts/prerender.ts`), this file serializes the exact same Mithril
 *     Hyperscript components into clean, semantic HTML5 with zero third-party
 *     SSR wrapper dependencies!
 * ============================================================================
 */

// `import type` is a TypeScript-only import: it lets our editor type-check `m.Vnode`
// at compile time and completely disappears from the compiled JavaScript output!
import type m from 'mithril';

/**
 * HTML5 "Void Elements" (`<img>`, `<input>`, `<br>`, `<meta>`, `<link>`, etc.):
 * Unlike `<section>...</section>`, void elements NEVER have a closing `</img >` tag
 * because they cannot contain child elements inside them. Using a JavaScript `Set`
 * lets us test `VOID_ELEMENTS.has(tagName)` in instant `O(1)` lookup time!
 */
const VOID_ELEMENTS = new Set([
  'area',
  'base',
  'br',
  'col',
  'embed',
  'hr',
  'img',
  'input',
  'link',
  'meta',
  'param',
  'source',
  'track',
  'wbr'
]);

/**
 * HTML5 Boolean Attributes (`checked`, `disabled`, `required`, etc.):
 * In HTML, writing `disabled="false"` STILL disables a button—because a boolean
 * attribute is considered `true` whenever its name is present at all! Therefore,
 * when `val === true` we emit bare `checked`, and when `val === false` we omit it.
 */
const BOOLEAN_ATTRIBUTES = new Set([
  'checked',
  'disabled',
  'readonly',
  'required',
  'selected',
  'multiple',
  'hidden',
  'novalidate'
]);

/**
 * Escapes the three special HTML text characters (`&`, `<`, `>`) so ordinary prose
 * (like `"5 < 10"` or `"Nolan & Gwen"`) can never be misinterpreted as an HTML tag
 * or broken entity—preventing both rendering bugs and Cross-Site Scripting (XSS).
 */
export function escapeHtmlText(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/**
 * Escapes text placed inside double-quoted HTML attributes (`alt="..."`, `value="..."`)
 * by escaping `&`, `<`, `>`, AND double quotes (`"` -> `&quot;`).
 */
export function escapeHtmlAttr(value: string): string {
  return escapeHtmlText(value).replace(/"/g, '&quot;');
}

/**
 * Recursively converts any Mithril Vnode (or array/primitive child) into a valid
 * HTML5 string during Node.js static pre-rendering.
 */
export function renderMithrilVnode(node: unknown): string {
  // Base Case A: `null`, `undefined`, and booleans (`true`/`false` from conditional
  // ternaries like `compact ? m(...) : null`) render zero HTML characters.
  if (node === null || node === undefined || typeof node === 'boolean') {
    return '';
  }

  // Base Case B: Plain strings and numbers are HTML-escaped and returned directly.
  if (typeof node === 'string' || typeof node === 'number') {
    return escapeHtmlText(String(node));
  }

  // Recursive Case C: Arrays of child Vnodes are rendered in order and joined together.
  if (Array.isArray(node)) {
    return node.map((child) => renderMithrilVnode(child)).join('');
  }

  // Cast `unknown` to Mithril's Vnode shape now that primitives and arrays are handled.
  const vnode = node as m.Vnode<Record<string, unknown>, unknown> & { text?: string | number };

  // 1. Plain text Vnode (`tag === '#'`): created internally by Mithril for text nodes.
  if (vnode.tag === '#') {
    const raw = vnode.children !== undefined ? vnode.children : vnode.text ?? '';
    return escapeHtmlText(String(raw));
  }

  // 2. Trusted Raw HTML/SVG Vnode (`tag === '<'`): created by `m.trust('<svg ...>')`.
  //    Unlike `'#'` text nodes, `m.trust` explicitly carries pre-authored inline SVG
  //    markup (such as our single-hamburger `.rs-icon-bars` and `.rs-icon-close` icons),
  //    so we emit its raw string directly without wrapping `<` as an element name!
  if (vnode.tag === '<') {
    const raw = vnode.children !== undefined ? vnode.children : vnode.text ?? '';
    return String(raw);
  }

  // 3. Fragment Vnode (`tag === '['`): groups children without adding an extra wrapper `<div>`.
  if (vnode.tag === '[') {
    return renderMithrilVnode(vnode.children);
  }

  // 4. Component Vnode (`m(Component)` where `tag` is an object with a `.view()` method):
  //    Invoke `comp.view(vnode)` to expand the component into its underlying Vnode tree!
  if (typeof vnode.tag === 'object' && vnode.tag !== null && 'view' in vnode.tag) {
    const comp = vnode.tag as { view: (v: unknown) => unknown };
    return renderMithrilVnode(comp.view(vnode));
  }

  // Guard against any non-string tag symbols we do not serialize.
  if (typeof vnode.tag !== 'string') {
    return '';
  }

  // 5. Standard HTML Element Vnode (`tag === 'section'`, `'article'`, `'input'`, etc.):
  const tagName = vnode.tag;
  const attrs = (vnode.attrs || {}) as Record<string, unknown>;

  // Mithril parses CSS classes written in the selector (`m('section.ws-hero.ws-card')`)
  // into `attrs.className`, while callers may also pass `{ class: 'is-checked' }`.
  // Here we merge both cleanly without duplicating any class token!
  const classParts: string[] = [];
  if (typeof attrs.className === 'string' && attrs.className.trim()) {
    classParts.push(attrs.className.trim());
  }
  if (typeof attrs.class === 'string' && attrs.class.trim()) {
    for (const token of attrs.class.trim().split(/\s+/)) {
      if (!classParts.includes(token)) classParts.push(token);
    }
  }

  const attrStrings: string[] = [];
  if (classParts.length > 0) {
    attrStrings.push(`class="${escapeHtmlAttr(classParts.join(' '))}"`);
  }

  // Serialize each non-event, non-null HTML attribute into `key="value"` syntax.
  // Event handlers (`onclick`, `oninput`, `oncreate`) only run in the live browser
  // once `m.mount` attaches in `src/entry-client.ts`, so SSR skips `on*` functions.
  for (const [key, val] of Object.entries(attrs)) {
    if (
      key === 'className' ||
      key === 'class' ||
      key === 'key' ||
      key.startsWith('on') ||
      typeof val === 'function' ||
      val === undefined ||
      val === null ||
      val === false
    ) {
      continue;
    }

    if (BOOLEAN_ATTRIBUTES.has(key)) {
      if (val === true) {
        attrStrings.push(key);
      }
      continue;
    }

    attrStrings.push(`${key}="${escapeHtmlAttr(String(val))}"`);
  }

  const openAttrs = attrStrings.length > 0 ? ` ${attrStrings.join(' ')}` : '';

  // Self-close void elements (`<img ... />`, `<input ... />`) with no closing tag.
  if (VOID_ELEMENTS.has(tagName)) {
    return `<${tagName}${openAttrs} />`;
  }

  // Render either Mithril's single-string `.text` fast path or recursive `.children`.
  const innerHtml =
    vnode.text !== undefined && vnode.text !== null
      ? escapeHtmlText(String(vnode.text))
      : renderMithrilVnode(vnode.children);

  return `<${tagName}${openAttrs}>${innerHtml}</${tagName}>`;
}
