export interface SearchEntry {
  /** Address */
  h: string;
  /** Title */
  t: string;
  /** Kind of page */
  g: string;
  /** Extra words to match */
  k: string;
}

const spellings: [RegExp, string][] = [
  [/\bmecca\b/g, 'makkah'], [/\bmedina\b/g, 'madinah'], [/\bjiddah\b/g, 'jeddah'], [/\bhofuf\b|\bhasa\b/g, 'ahsa'], [/\bqatar\b/g, 'doha'],
  [/\bkhubar\b/g, 'khobar'], [/\briyad\b/g, 'riyadh'], [/\bfahad\b/g, 'fahd'], [/\bdmm\b/g, 'dammam airport'], [/\bbah\b/g, 'bahrain airport'],
  [/\bcab\b/g, 'taxi'], [/\bprices?\b|\bcosts?\b|\brates?\b/g, 'fare'], [/(^| )(ال)?(سعر|اسعار|تكلفه)(?= |$)/g, '$1الاجره'],
];

/** Same letters for the same word, in both languages. */
export function normalise(text: string): string {
  let s = text.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f\u064b-\u065f\u0640]/g, '')
    .replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[^a-z0-9\u0600-\u06ff]+/g, ' ').trim();
  for (const [from, to] of spellings) s = s.replace(from, to);
  return s;
}

const filler = new Set(['to', 'from', 'in', 'the', 'a', 'and', 'for', 'of', 'al', 'من', 'الي', 'في', 'الى']);

/** True when the words differ by one letter: added, missing or changed ("kobar" for "khobar"). */
function nearly(a: string, b: string): boolean {
  if (a.length < 4 || Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  const rest = (s: string, n: number) => s.slice(i + n);
  return rest(a, 1) === rest(b, 1) || rest(a, 1) === rest(b, 0) || rest(a, 0) === rest(b, 1);
}

/** Every typed word has to match the start of a word on the page. Matches in the title come first. */
export function searchPages(index: SearchEntry[], query: string, limit = 12): SearchEntry[] {
  const exact = match(index, query, (word, typed) => word.startsWith(typed));
  return (exact.length ? exact : match(index, query, nearly)).slice(0, limit);
}

const routeGroups = new Set(['Route', 'رحلة', 'From Bahrain', 'من البحرين']);

function match(index: SearchEntry[], query: string, same: (word: string, typed: string) => boolean): SearchEntry[] {
  const words = normalise(query).split(' ').filter((w) => w && !filler.has(w));
  if (!words.length) return [];
  const strip = (w: string) => w.replace(/^ال(?=..)/, '');
  const scored = index.flatMap((entry, order) => {
    const title = normalise(entry.t).split(' ').map(strip);
    const extra = normalise(entry.k).split(' ');
    let score = 0, last = -1;
    for (const raw of words) {
      const w = strip(raw);
      const at = title.findIndex((x) => same(x, w));
      if (at >= 0) {
        score += title[at] === w ? 6 : 4;
        if (at > last) score += 1; // "khobar bahrain" should prefer Khobar to Bahrain
        last = at;
      } else if (extra.some((x) => same(x, w))) score += 2;
      else return [];
    }
    if (routeGroups.has(entry.g)) score += 1; // the main routes before hotels and guides with the same name
    return [{ entry, score: score - title.length * 0.15, order }];
  });
  return scored.sort((a, b) => b.score - a.score || a.order - b.order).map((s) => s.entry);
}
