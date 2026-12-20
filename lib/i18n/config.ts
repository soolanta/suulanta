export const locales = [
  'en', 'hi', 'gu', 'bn', 'pa', 'ta', 'te', 'mr', 'ru', 'fr', 'es', 'ar', 'ur',
] as const;

export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function isRTL(locale: Locale) {
  return locale === 'ar' || locale === 'ur';
}
