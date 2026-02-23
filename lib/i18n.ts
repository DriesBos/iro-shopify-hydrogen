const fallbackDefaultLocale = "ja";
const fallbackSupportedLocales = ["ja", "en"];

const envSupportedLocales = process.env.NEXT_PUBLIC_SUPPORTED_LOCALES
  ?.split(",")
  .map((locale) => locale.trim())
  .filter(Boolean);

const normalizedSupportedLocales =
  envSupportedLocales && envSupportedLocales.length > 0
    ? Array.from(new Set(envSupportedLocales))
    : fallbackSupportedLocales;

const envDefaultLocale = process.env.NEXT_PUBLIC_DEFAULT_LOCALE?.trim();

export const supportedLocales = normalizedSupportedLocales;
export const defaultLocale =
  envDefaultLocale && supportedLocales.includes(envDefaultLocale)
    ? envDefaultLocale
    : supportedLocales[0] ?? fallbackDefaultLocale;

export type Locale = string;

export function isSupportedLocale(locale: string): boolean {
  return supportedLocales.includes(locale);
}
