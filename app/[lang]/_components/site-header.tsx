import type { Dictionary } from "@/content/schema";
import type { Locale } from "@/lib/i18n";

import { getNavItems } from "./nav-items";
import { SiteNav } from "./site-nav";

type SiteHeaderProps = {
  locale: Locale;
  ui: Dictionary["ui"];
};

/** Monta os itens do menu no servidor e entrega à barra (client: scroll-spy e painel). */
export function SiteHeader({ locale, ui }: SiteHeaderProps) {
  return <SiteNav locale={locale} ui={ui} items={getNavItems(ui.nav)} />;
}
