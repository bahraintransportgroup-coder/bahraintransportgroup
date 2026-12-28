/** English sections without an Arabic version. Everything else exists under /ar. */
const englishOnly = [/^\/authors(\/|$)/, /^\/routes(\/|$)/, /^\/admin(\/|$)/, /^\/photo-credits$/, /^\/locations\/[^/]+\/./];

export function hasArabicPage(path: string): boolean {
  const clean = path.replace(/\/$/, '');
  return !englishOnly.some((pattern) => pattern.test(clean));
}
