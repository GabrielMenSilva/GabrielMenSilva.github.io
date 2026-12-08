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
  /**
   * Seção ativa no scroll-spy. Tem prioridade sobre o hash da URL: quem rolou até Projetos
   * sem clicar no menu também continua em Projetos ao trocar de idioma.
   */
  activeSectionId?: string | null;
};

/**
 * Seletor PT | EN. Cada idioma é uma rota estática (/pt/, /en/) e o link mantém a seção
 * atual (hash). É um <a> comum: trocar de root layout recarrega a página de qualquer forma,
 * e sem JavaScript o link continua funcionando (só sem o hash).
 */
export function LanguageSwitcher({
  currentLocale,
  labels,
  groupLabel,
  activeSectionId = null,
}: LanguageSwitcherProps) {
  const locationHash = useLocationHash();
  const hash = activeSectionId ? `#${activeSectionId}` : locationHash;

  return (
    <nav aria-label={groupLabel}>
      <ul className="flex items-center rounded-md border border-nav-border p-0.5 font-mono">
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
                  "flex h-9 min-w-11 items-center justify-center rounded-sm px-2 text-label font-medium transition-colors",
                  "outline-none focus-visible:ring-2 focus-visible:ring-glow",
                  isCurrent
                    ? "bg-nav-active text-nav-foreground shadow-nav-active"
                    : "text-nav-muted hover:text-nav-foreground",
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
