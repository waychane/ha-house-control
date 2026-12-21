// Keep the plan parser independent of the host page's language and DOM.
export function t(text, values = {}) {
  return text.replace(/\{(\w+)\}/g, (key, name) => values[name] ?? key);
}
export const tc = (_context, text) => text;
