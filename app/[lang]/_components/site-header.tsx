import { Download } from "lucide-react";

import type { Dictionary } from "@/content/schema";
import { PROFILE } from "@/content/profile";
import type { Locale } from "@/lib/i18n";
import { withBasePath } from "@/lib/paths";

import { LanguageSwitcher } from "./language-switcher";
import { MobileNav } from "./mobile-nav";
import { Monogram } from "./monogram";
import { getNavItems, SECTION_IDS } from "./nav-items";
import { PrimaryNav } from "./primary-nav";
import { ThemeToggle } from "./theme-toggle";

type SiteHeaderProps = {
  locale: Locale;
  ui: Dictionary["ui"];
  /** Se o PDF do currículo existe (ver lib/resume.ts); sem ele, o botão não aparece. */
  hasResume: boolean;
};

/**
 * Navbar flutuante em pílula: monograma, links (com a seção atual marcada),
 * idioma, tema e currículo. Fica sobre o hero e acompanha a rolagem.
 */
export function SiteHeader({ locale, ui, hasResume }: SiteHeaderProps) {
  const navItems = getNavItems(ui.nav);
  const resume = hasResume
    ? {
        href: withBasePath(PROFILE.resumePath),
        label: ui.downloadResume,
        downloadName: PROFILE.resumeDownloadName,
      }
    : null;

  return (
    <header className="fixed inset-x-0 top-3 z-40 px-3 sm:top-4">
      <div className="relative mx-auto flex h-14 max-w-page items-center justify-between gap-2 rounded-full border border-border bg-background/85 py-1.5 pr-1.5 pl-4 shadow-soft backdrop-blur-md">
        <a
          href={`#${SECTION_IDS.hero}`}
          aria-label={PROFILE.name}
          translate="no"
          className="flex h-10 items-center rounded-full px-1"
        >
          <Monogram className="h-6 w-auto" />
        </a>

        <PrimaryNav items={navItems} label={ui.primaryNavigation} />

        <div className="flex items-center gap-1">
          <LanguageSwitcher
            currentLocale={locale}
            labels={ui.languages}
            groupLabel={ui.languageSwitcher}
          />
          <ThemeToggle label={ui.toggleTheme} />
          {resume ? (
            <a
              href={resume.href}
              download={resume.downloadName}
              className="hidden h-11 items-center gap-2 rounded-full border border-border bg-secondary px-5 text-label font-semibold text-secondary-foreground transition-colors hover:border-glow lg:inline-flex"
            >
              <Download className="size-4" aria-hidden="true" />
              {resume.label}
            </a>
          ) : null}
          <MobileNav
            items={navItems}
            navLabel={ui.primaryNavigation}
            openLabel={ui.openMenu}
            closeLabel={ui.closeMenu}
            resume={resume}
          />
        </div>
      </div>
    </header>
  );
}
