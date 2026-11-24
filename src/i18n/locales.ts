export const locales = ['es', 'en', 'fr', 'de', 'it', 'nl', 'pl', 'pt'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'es';
