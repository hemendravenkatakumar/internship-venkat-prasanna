/**
 * React-safe DOM Phrase Translator
 * Translates all visible text nodes and form attributes (placeholder, title, aria-label)
 * across every route, modal, tab, and dynamic state change without breaking React reconciliation.
 *
 * - Stores original English text in WeakMaps so switching en <-> te <-> hi <-> en
 *   always restores the exact original English text.
 * - Tracks the last text written by the translator so dynamic React updates
 *   refresh the baseline cleanly instead of getting overwritten by stale text.
 * - Skips code, script, style, svg, textarea, emails, numbers, and [data-no-translate="true"].
 */

export type LangCode = 'en' | 'te' | 'hi';

export interface PhraseEntry {
  te: string;
  hi: string;
}

const SKIP_TAGS = new Set([
  'SCRIPT',
  'STYLE',
  'NOSCRIPT',
  'CODE',
  'PRE',
  'SVG',
  'PATH',
  'TEXTAREA',
]);

const ATTRS = ['placeholder', 'title', 'aria-label'] as const;

const originalTextMap = new WeakMap<Text, string>();
const lastWrittenTextMap = new WeakMap<Text, string>();
const originalAttrMap = new WeakMap<Element, Map<string, string>>();
const lastWrittenAttrMap = new WeakMap<Element, Map<string, string>>();

function normalize(str: string): string {
  return str.replace(/\s+/g, ' ').trim();
}

function shouldSkipText(str: string): boolean {
  if (!str || str.length < 2) return true;
  // Must contain at least two Latin letters to be an English UI string
  if (!/[A-Za-z]{2,}/.test(str)) return true;
  // Skip emails, URLs, pure phone/code/GSTIN formats
  if (/^[\w.+-]+@[\w.-]+\.\w+$/.test(str)) return true;
  if (/^(https?:\/\/|mailto:|tel:|\/images\/)/i.test(str)) return true;
  if (/^37[A-Z0-9]{13}$/.test(str)) return true;
  return false;
}

function isInsideSkipped(node: Node | null): boolean {
  let el: Element | null = node instanceof Element ? node : node?.parentElement ?? null;
  while (el) {
    if (SKIP_TAGS.has(el.tagName)) return true;
    if (el.getAttribute('data-no-translate') === 'true') return true;
    if (el.getAttribute('contenteditable') === 'true') return true;
    el = el.parentElement;
  }
  return false;
}

export interface TranslatorDict {
  exact: Map<string, string>;
  lower: Map<string, string>;
}

export function buildDict(
  entries: Record<string, PhraseEntry>,
  lang: 'te' | 'hi',
  contextEn?: Record<string, string>,
  contextTarget?: Record<string, string>
): TranslatorDict {
  const exact = new Map<string, string>();
  const lower = new Map<string, string>();

  const register = (en: string, target: string) => {
    const enNorm = normalize(en);
    const tNorm = target?.trim();
    if (!enNorm || !tNorm || enNorm === tNorm) return;
    if (!/[A-Za-z]{2,}/.test(enNorm)) return;
    exact.set(enNorm, tNorm);
    const l = enNorm.toLowerCase();
    if (!lower.has(l)) lower.set(l, tNorm);
  };

  // Absorb existing LanguageContext key/value pairs first
  if (contextEn && contextTarget) {
    for (const key of Object.keys(contextEn)) {
      const enVal = contextEn[key];
      const targetVal = contextTarget[key];
      if (enVal && targetVal) {
        register(enVal, targetVal);
      }
    }
  }

  // Apply curated comprehensive phrase map (overrides when more accurate)
  for (const [en, pair] of Object.entries(entries)) {
    if (pair && pair[lang]) {
      register(en, pair[lang]);
    }
  }

  return { exact, lower };
}

function lookupPhrase(norm: string, dict: TranslatorDict): string | null {
  const direct = dict.exact.get(norm);
  if (direct) return direct;

  const byLower = dict.lower.get(norm.toLowerCase());
  if (byLower) return byLower;

  // Try stripping common leading numbering ("1. ", "01 ") or bullet/emoji and trailing punctuation (":", "*", "?", "!", "→")
  const match = norm.match(/^(\d+[.)]\s+)?(.+?)(\s*[*:?!→]+)?$/);
  if (match) {
    const prefix = match[1] || '';
    const core = match[2].trim();
    const suffix = match[3] || '';
    if (core && core !== norm) {
      const hit = dict.exact.get(core) ?? dict.lower.get(core.toLowerCase());
      if (hit) return `${prefix}${hit}${suffix}`;
    }
  }

  return null;
}

function translateTextNode(node: Text, lang: LangCode, dict: TranslatorDict | null): void {
  if (isInsideSkipped(node)) return;

  const current = node.nodeValue ?? '';
  const lastWritten = lastWrittenTextMap.get(node);

  // If React updated this node to something new, refresh the stored English baseline
  let original = originalTextMap.get(node);
  if (original === undefined || (lastWritten !== undefined && current !== lastWritten)) {
    original = current;
    originalTextMap.set(node, original);
  }

  if (lang === 'en' || !dict) {
    if (current !== original) {
      node.nodeValue = original;
      lastWrittenTextMap.set(node, original);
    }
    return;
  }

  const trimmed = normalize(original);
  if (shouldSkipText(trimmed)) return;

  const translated = lookupPhrase(trimmed, dict);
  if (!translated) return;

  // Preserve leading and trailing whitespace so inline elements stay properly spaced
  const lead = original.match(/^\s*/)?.[0] ?? '';
  const trail = original.match(/\s*$/)?.[0] ?? '';
  const nextVal = `${lead}${translated}${trail}`;

  if (current !== nextVal) {
    node.nodeValue = nextVal;
    lastWrittenTextMap.set(node, nextVal);
  }
}

function translateElementAttrs(el: Element, lang: LangCode, dict: TranslatorDict | null): void {
  if (SKIP_TAGS.has(el.tagName)) return;
  if (el.getAttribute('data-no-translate') === 'true') return;

  let origAttrs = originalAttrMap.get(el);
  let lastAttrs = lastWrittenAttrMap.get(el);

  for (const attr of ATTRS) {
    if (!el.hasAttribute(attr)) continue;
    const current = el.getAttribute(attr) ?? '';

    if (!origAttrs) {
      origAttrs = new Map();
      originalAttrMap.set(el, origAttrs);
    }
    if (!lastAttrs) {
      lastAttrs = new Map();
      lastWrittenAttrMap.set(el, lastAttrs);
    }

    let original = origAttrs.get(attr);
    const lastWritten = lastAttrs.get(attr);
    if (original === undefined || (lastWritten !== undefined && current !== lastWritten)) {
      original = current;
      origAttrs.set(attr, original);
    }

    if (lang === 'en' || !dict) {
      if (current !== original) {
        el.setAttribute(attr, original);
        lastAttrs.set(attr, original);
      }
      continue;
    }

    const trimmed = normalize(original);
    if (shouldSkipText(trimmed)) continue;

    const translated = lookupPhrase(trimmed, dict);
    if (!translated) continue;

    if (current !== translated) {
      el.setAttribute(attr, translated);
      lastAttrs.set(attr, translated);
    }
  }
}

export function translateSubtree(root: Node, lang: LangCode, dict: TranslatorDict | null): void {
  if (root instanceof Text) {
    translateTextNode(root, lang, dict);
    return;
  }

  if (root instanceof Element) {
    if (SKIP_TAGS.has(root.tagName) || root.getAttribute('data-no-translate') === 'true') {
      return;
    }
    translateElementAttrs(root, lang, dict);
  }

  const walker = document.createTreeWalker(
    root,
    NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT
  );

  let current = walker.nextNode();
  while (current) {
    if (current instanceof Text) {
      translateTextNode(current, lang, dict);
    } else if (current instanceof Element) {
      translateElementAttrs(current, lang, dict);
    }
    current = walker.nextNode();
  }
}

/**
 * Installs a live MutationObserver for the active language and returns a cleanup function.
 */
export function startDomTranslation(
  lang: LangCode,
  dict: TranslatorDict | null
): () => void {
  if (typeof document === 'undefined' || !document.body) {
    return () => {};
  }

  let isApplying = false;
  let queued = false;

  const applyAll = () => {
    if (isApplying) return;
    isApplying = true;
    try {
      observer.disconnect();
      translateSubtree(document.body, lang, dict);
    } finally {
      observer.observe(document.body, observerConfig);
      isApplying = false;
    }
  };

  const scheduleApply = () => {
    if (isApplying || queued) return;
    queued = true;
    queueMicrotask(() => {
      queued = false;
      applyAll();
    });
  };

  const observerConfig: MutationObserverInit = {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: ['placeholder', 'title', 'aria-label'],
  };

  const observer = new MutationObserver(() => {
    if (lang !== 'en') {
      scheduleApply();
    }
  });

  // Initial pass immediately
  observer.observe(document.body, observerConfig);
  applyAll();

  return () => {
    queued = false;
    observer.disconnect();
  };
}
