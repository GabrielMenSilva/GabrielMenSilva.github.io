"use client";

import { Menu } from "lucide-react";
import { useId, useRef, useState } from "react";

import type { Dictionary } from "@/content/schema";
import { useActiveSection } from "@/hooks/use-active-section";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

import { Brand } from "./brand";
import { LanguageSwitcher } from "./language-switcher";
import { NavDrawer } from "./nav-drawer";
import type { NavItem } from "./nav-items";

type SiteNavProps = {
  locale: Locale;
  ui: Dictionary["ui"];
  items: NavItem[];
};

/**
 * Barra de navegação: vidro fosco violeta, fixa no topo (sticky), com uma linha de brilho
 * percorrendo a base. À esquerda, a marca e o caminho da seção atual (~/sobre); à direita,
 * os links (a partir de `lg`), o seletor PT | EN e, abaixo de `lg`, o botão do painel lateral.
 *
 * O scroll-spy (IntersectionObserver) marca o link da seção visível com aria-current="true"
 * e o sublinhado cheio. Com prefers-reduced-motion, sem linha de brilho e sem transições.
 */
export function SiteNav({ locale, ui, items }: SiteNavProps) {
  const activeId = useActiveSection(items.map((item) => item.id));
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerId = useId();

  const activeItem = items.find((item) => item.id === activeId) ?? items[0];

  function handleOpenDrawer() {
    setIsDrawerOpen(true);
  }

  function handleCloseDrawer() {
    setIsDrawerOpen(false);
    menuButtonRef.current?.focus();
  }

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 h-nav w-full overflow-hidden border-b border-nav-border bg-nav-glass text-nav-foreground backdrop-blur-nav backdrop-saturate-180",
          "after:pointer-events-none after:absolute after:bottom-0 after:left-0 after:h-px after:w-3/10 after:animate-nav-sheen after:bg-linear-to-r after:from-transparent after:via-violet-light after:to-transparent after:shadow-nav-sheen after:will-change-transform",
          "motion-reduce:after:hidden",
        )}
      >
        <div className="flex h-full items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 2xl:px-12">
          <div className="flex min-w-0 items-center gap-3">
            <Brand />
            {activeItem ? (
              <span
                aria-hidden="true"
                className="hidden truncate font-mono text-label text-nav-muted sm:inline"
              >
                {activeItem.path}
              </span>
            ) : null}
          </div>

          <div className="flex items-center gap-2 lg:gap-4">
            <nav aria-label={ui.primaryNavigation} className="hidden lg:block">
              <ul className="flex items-center">
                {items.map((item) => {
                  const isActive = item.id === activeId;
                  return (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        aria-current={isActive ? "true" : undefined}
                        className="group flex h-11 items-center rounded-md px-3.5 text-label font-medium text-nav-foreground outline-none focus-visible:ring-2 focus-visible:ring-glow xl:text-base"
                      >
                        <span
                          className={cn(
                            "relative py-1",
                            "after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:rounded-full after:bg-linear-to-r after:from-violet-light after:to-glow after:shadow-nav-underline after:transition-[width] after:duration-400",
                            "group-hover:after:w-full group-focus-visible:after:w-full motion-reduce:after:transition-none",
                            isActive && "after:w-full",
                          )}
                        >
                          {item.label}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <LanguageSwitcher
              currentLocale={locale}
              labels={ui.languages}
              groupLabel={ui.languageSwitcher}
              activeSectionId={activeId}
            />

            <button
              ref={menuButtonRef}
              type="button"
              onClick={handleOpenDrawer}
              aria-expanded={isDrawerOpen}
              aria-controls={drawerId}
              aria-label={ui.openMenu}
              className="flex size-11 items-center justify-center rounded-md text-nav-foreground outline-none hover:bg-nav-active focus-visible:ring-2 focus-visible:ring-glow lg:hidden"
            >
              <Menu className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {isDrawerOpen ? (
        <NavDrawer
          id={drawerId}
          items={items}
          activeId={activeId}
          label={ui.primaryNavigation}
          closeLabel={ui.closeMenu}
          onClose={handleCloseDrawer}
        />
      ) : null}
    </>
  );
}
