import { z } from "zod";

/** Idiomas suportados. O primeiro é o padrão (para onde "/" redireciona). */
export const LOCALES = ["pt", "en"] as const;

export const localeSchema = z.enum(LOCALES);

export type Locale = z.infer<typeof localeSchema>;

export const DEFAULT_LOCALE: Locale = "pt";

/** Valor do atributo `lang` do <html> e do `og:locale` para cada idioma. */
export const HTML_LANG: Record<Locale, string> = {
  pt: "pt-BR",
  en: "en",
};

export const OG_LOCALE: Record<Locale, string> = {
  pt: "pt_BR",
  en: "en_US",
};

/** Type guard: confirma que um segmento de rota é um idioma suportado. */
export function isLocale(value: unknown): value is Locale {
  return localeSchema.safeParse(value).success;
}
