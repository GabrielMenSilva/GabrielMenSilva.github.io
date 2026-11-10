import type { Dictionary } from "@/content/schema";
import { PROFILE } from "@/content/profile";
import type { Locale } from "@/lib/i18n";

import { LanguageSwitcher } from "./language-switcher";
import { MobileNav } from "./mobile-nav";
import { getNavItems, SECTION_IDS } from "./nav-items";
import { ThemeToggle } from "./theme-toggle";

type SiteHeaderProps = {
  locale: Locale;
  ui: Dictionary["ui"];
};

/** Cabeçalho fixo: marca, navegação, idioma e tema. */
export function SiteHeader({ locale, ui }: SiteHeaderProps) {
  const navItems = getNavItems(ui.nav);

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/80 backdrop-blur-md">
      <div className="relative mx-auto flex h-16 max-w-page items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href={`#${SECTION_IDS.hero}`}
          translate="no"
          className="rounded-sm text-base font-bold tracking-tight text-foreground"
        >
          {PROFILE.shortName}
          <span className="text-brand">.</span>
        </a>

        <nav aria-label={ui.primaryNavigation} className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <LanguageSwitcher
            currentLocale={locale}
            labels={ui.languages}
            groupLabel={ui.languageSwitcher}
          />
          <ThemeToggle label={ui.toggleTheme} />
          <MobileNav
            items={navItems}
            navLabel={ui.primaryNavigation}
            openLabel={ui.openMenu}
            closeLabel={ui.closeMenu}
          />
        </div>
      </div>
    </header>
  );
}
