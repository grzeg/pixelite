export const locales = ["pl", "en"] as const;
export type Locale = (typeof locales)[number];

// Only used as a fallback for language detection in middleware — the URL always has
// an explicit /pl or /en prefix (see middleware.ts), there is no unprefixed default.
export const defaultLocale: Locale = "pl";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
