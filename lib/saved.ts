export interface SavedPage { href: string; title: string }

const KEY = 'btg-saved';
/** Fired after every change, so each heart and the saved page stay in step */
export const SAVED_EVENT = 'btg-saved-change';

const normalise = (href: string) => `${href.replace(/\/+$/, '')}/`;

export function readSaved(): SavedPage[] {
  try {
    const list: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    // Only links inside this site, whatever ended up in storage
    return Array.isArray(list) ? list.filter((p) => typeof p?.href === 'string' && /^\/(?!\/)/.test(p.href) && typeof p.title === 'string') : [];
  } catch {
    return [];
  }
}

export const isSaved = (href: string) => readSaved().some((p) => p.href === normalise(href));

export function toggleSaved(page: SavedPage) {
  const href = normalise(page.href);
  const list = readSaved();
  const next = list.some((p) => p.href === href) ? list.filter((p) => p.href !== href) : [{ href, title: page.title }, ...list].slice(0, 50);
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage is full or blocked: the heart simply stays as it was
  }
  window.dispatchEvent(new Event(SAVED_EVENT));
}
