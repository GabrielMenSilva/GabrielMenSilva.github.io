import Link from "next/link";

import type { Dictionary } from "@/content/schema";
import { HTML_LANG, LOCALES, type Locale } from "@/lib/i18n";
import { localePath } from "@/lib/paths";
import { cn } from "@/lib/utils";

type LanguageSwitcherProps = {
  currentLocale: Locale;
  labels: Dictionary["ui"]["languages"];
  groupLabel: string;
};

/** Seletor PT | EN. Cada idioma é uma rota estática (/pt/, /en/). */
export function LanguageSwitcher({ currentLocale, labels, groupLabel }: LanguageSwitcherProps) {
  return (
    <nav aria-label={groupLabel}>
      <ul className="flex items-center rounded-md border border-border p-0.5">
        {LOCALES.map((locale) => {
          const isCurrent = locale === currentLocale;
          return (
            <li key={locale}>
              <Link
                href={localePath(locale)}
                hrefLang={HTML_LANG[locale]}
                lang={HTML_LANG[locale]}
                aria-current={isCurrent ? "page" : undefined}
                aria-label={labels[locale].name}
                className={cn(
                  "flex h-9 min-w-11 items-center justify-center rounded-sm px-2 text-sm font-semibold transition-colors",
                  isCurrent
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                )}
              >
                {labels[locale].short}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
