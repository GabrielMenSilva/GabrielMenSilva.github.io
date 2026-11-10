"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

import { Button } from "@/components/ui/button";

import type { NavItem } from "./nav-items";

type MobileNavProps = {
  items: NavItem[];
  navLabel: string;
  openLabel: string;
  closeLabel: string;
};

/** Menu de navegação para telas pequenas (disclosure acessível: Esc fecha e devolve o foco). */
export function MobileNav({ items, navLabel, openLabel, closeLabel }: MobileNavProps) {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  function handleToggle() {
    setIsOpen((current) => !current);
  }

  function handleNavigate() {
    setIsOpen(false);
  }

  return (
    <div className="md:hidden">
      <Button
        ref={buttonRef}
        type="button"
        variant="ghost"
        size="icon"
        aria-expanded={isOpen}
        aria-controls={panelId}
        aria-label={isOpen ? closeLabel : openLabel}
        onClick={handleToggle}
        className="size-11 rounded-md text-foreground hover:bg-accent hover:text-accent-foreground"
      >
        {isOpen ? (
          <X className="size-5" aria-hidden="true" />
        ) : (
          <Menu className="size-5" aria-hidden="true" />
        )}
      </Button>

      <nav
        id={panelId}
        aria-label={navLabel}
        hidden={!isOpen}
        className="absolute inset-x-0 top-full border-b border-border bg-background/95 px-4 pt-2 pb-6 shadow-soft backdrop-blur-md"
      >
        <ul className="flex flex-col">
          {items.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={handleNavigate}
                className="block rounded-md px-3 py-3 text-lg font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
