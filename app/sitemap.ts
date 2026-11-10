import type { MetadataRoute } from "next";

import { HTML_LANG, LOCALES } from "@/lib/i18n";
import { absoluteUrl, localePath } from "@/lib/paths";

export const dynamic = "force-static";

/** Uma entrada por idioma, cada uma apontando para as alternativas (hreflang). */
export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    LOCALES.map((locale) => [HTML_LANG[locale], absoluteUrl(localePath(locale))]),
  );

  return LOCALES.map((locale) => ({
    url: absoluteUrl(localePath(locale)),
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: locale === "pt" ? 1 : 0.8,
    alternates: { languages },
  }));
}
