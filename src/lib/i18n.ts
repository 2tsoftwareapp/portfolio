import { navLinks } from './config';
import { navLabelsVi } from './config.vi';

export const locales = ['en', 'vi'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export const localeNames: Record<Locale, string> = {
  en: 'EN',
  vi: 'VI',
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** '/vi/blog/' → 'vi', '/blog/' → 'en' */
export function getLocaleFromPathname(pathname: string): Locale {
  const segment = pathname.split('/')[1] ?? '';
  return isLocale(segment) ? segment : defaultLocale;
}

/** '/vi/blog/' → '/blog/' — strips the locale prefix when present */
export function stripLocaleFromPathname(pathname: string): string {
  const locale = getLocaleFromPathname(pathname);
  if (locale === defaultLocale) return pathname;
  const stripped = pathname.replace(new RegExp(`^/${locale}`), '');
  return stripped === '' ? '/' : stripped;
}

/**
 * Adds the locale prefix to an absolute path. The default locale stays
 * unprefixed (prefixDefaultLocale: false). Handles hash-only anchors like
 * '/#contact' → '/vi/#contact'.
 */
export function localizePath(path: string, locale: Locale): string {
  if (locale === defaultLocale) return path;
  const [pathname, hash] = path.split('#');
  const base = pathname === '' || pathname === '/' ? `/${locale}/` : `/${locale}${pathname}`;
  return hash ? `${base}#${hash}` : base;
}

/** 'en/my-post' → 'en', 'my-post' → defaultLocale */
export function getLangFromId(id: string): Locale {
  const segment = id.split('/')[0] ?? '';
  return isLocale(segment) ? segment : defaultLocale;
}

/** 'en/my-post' → 'my-post' */
export function stripLangFromId(id: string): string {
  return isLocale(id.split('/')[0] ?? '') ? id.split('/').slice(1).join('/') : id;
}

export function otherLocale(locale: Locale): Locale {
  return locale === 'en' ? 'vi' : 'en';
}

/**
 * navLinks entries with labels + hrefs localized for the given locale.
 * Vietnamese labels come from `navLabelsVi` keyed by the link `key`.
 */
export function getNavLinks(locale: Locale): { key: string; label: string; href: string }[] {
  return navLinks.map((link) => ({
    key: link.key,
    label: locale === 'vi' ? (navLabelsVi[link.key] ?? link.label) : link.label,
    href: localizePath(link.href, locale),
  }));
}

/** Intl locale string for date formatting */
export const dateLocales: Record<Locale, string> = {
  en: 'en-US',
  vi: 'vi-VN',
};
