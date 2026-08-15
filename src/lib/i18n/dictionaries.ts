export const locales = ["bn", "en"] as const;
export type Locale = (typeof locales)[number];
import bn from "./lang/bn";
import en from "./lang/en";

export const dictionaries: Record<Locale, Record<string, string>> = {
  bn: bn,
  en: en,
};