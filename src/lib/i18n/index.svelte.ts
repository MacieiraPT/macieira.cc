import { browser } from '$app/env';
import { page } from '$app/state';
import { en, type TranslationShape } from './en.ts';
import { langFromPathname, localizePath, stripLangPrefix, type Lang } from './paths.ts';
import { pt } from './pt.ts';

export function applyDocumentLang(lang: Lang): void {
  if (!browser) return;
  document.documentElement.dataset.lang = lang;
  document.documentElement.lang = lang === 'pt' ? 'pt-PT' : 'en';
}

export const i18n = {
  get lang(): Lang {
    return langFromPathname(page.url.pathname);
  },
  get locale(): string {
    return this.lang === 'pt' ? 'pt-PT' : 'en-GB';
  },
  get t(): TranslationShape {
    return this.lang === 'pt' ? pt : en;
  },
  get isHome(): boolean {
    const clean = stripLangPrefix(page.url.pathname);
    return clean === '/';
  },
  href(path: string, targetLang?: Lang): string {
    return localizePath(path, targetLang ?? this.lang);
  },
  alternatePath(targetLang: Lang): string {
    return localizePath(page.url.pathname, targetLang);
  },
};
