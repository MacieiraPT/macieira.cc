export type Lang = 'en' | 'pt';

export function langFromPathname(pathname: string): Lang {
  return pathname === '/pt' || pathname.startsWith('/pt/') ? 'pt' : 'en';
}

/**
 * Removes the /pt prefix and always returns a path with exactly one leading slash.
 * Results end up in Location headers and hrefs, where `//host` would leave the site.
 */
export function stripLangPrefix(pathname: string): string {
  const rest = langFromPathname(pathname) === 'pt' ? pathname.slice(3) : pathname;
  return rest.replace(/^\/*/, '/');
}

export function localizePath(path: string, targetLang: Lang): string {
  const hashIdx = path.indexOf('#');
  const rawPath = hashIdx >= 0 ? path.slice(0, hashIdx) : path;
  const hash = hashIdx >= 0 ? path.slice(hashIdx) : '';
  const clean = stripLangPrefix(rawPath);

  if (targetLang === 'pt') {
    const ptPath = clean === '/' ? '/pt' : `/pt${clean}`;
    return `${ptPath}${hash}`;
  }
  return `${clean}${hash}`;
}
