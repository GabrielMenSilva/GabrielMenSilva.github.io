"use client";

import type { Dictionary } from "@/content/schema";
import { useLocationHash } from "@/hooks/use-location-hash";
import { HTML_LANG, LOCALES, type Locale } from "@/lib/i18n";
import { getLocaleHref } from "@/lib/locale-href";
import { withBasePath } from "@/lib/paths";
import { cn } from "@/lib/utils";

type LanguageSwitcherProps = {
  /** Idioma da página atual (fica destacado e com aria-current). */
  currentLocale: Locale;
  /** Nomes curtos e completos dos idiomas, na língua da página. */
  labels: Dictionary["ui"]["languages"];
  /** Rótulo acessível do grupo. */
  groupLabel: string;
};

/**
 * Seletor PT | EN. Cada idioma é uma rota estática (/pt/, /en/) e o link mantém a seção
 * atual (hash). É um <a> comum: trocar de root layout recarrega a página de qualquer forma,
 * e sem JavaScript o link continua funcionando (só sem o hash).
 */
export function LanguageSwitcher({ currentLocale, labels, groupLabel }: LanguageSwitcherProps) {
  const hash = useLocationHash();

  return (
    <nav aria-label={groupLabel}>
      <ul className="flex items-center rounded-full border border-border p-0.5">
        {LOCALES.map((locale) => {
          const isCurrent = locale === currentLocale;
          return (
            <li key={locale}>
              <a
                href={withBasePath(getLocaleHref(locale, hash))}
                hrefLang={HTML_LANG[locale]}
                lang={HTML_LANG[locale]}
                aria-current={isCurrent ? "page" : undefined}
                className={cn(
                  "flex h-9 min-w-11 items-center justify-center rounded-full px-2 text-label font-semibold transition-colors",
                  isCurrent
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                )}
              >
                {labels[locale].short}
                <span className="sr-only"> ({labels[locale].name})</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
