"use client";

import { useActiveSection } from "@/hooks/use-active-section";
import { cn } from "@/lib/utils";

import type { NavItem } from "./nav-items";

type PrimaryNavProps = {
  items: NavItem[];
  /** Rótulo acessível do <nav>. */
  label: string;
};

/**
 * Links da pílula (telas grandes). A seção visível ganha aria-current="location"
 * e um ponto roxo abaixo do texto: o estado é informação, não decoração.
 */
export function PrimaryNav({ items, label }: PrimaryNavProps) {
  const activeId = useActiveSection(items.map((item) => item.id));

  return (
    <nav aria-label={label} className="hidden lg:block">
      <ul className="flex items-center gap-1">
        {items.map((item) => {
          const isActive = item.id === activeId;
          return (
            <li key={item.id}>
              <a
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "relative flex h-10 items-center rounded-full px-4 text-label font-semibold transition-colors",
                  "after:absolute after:bottom-1.5 after:left-1/2 after:size-1 after:-translate-x-1/2 after:rounded-full after:bg-primary after:opacity-0 after:transition-opacity",
                  isActive
                    ? "text-foreground after:opacity-100"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
