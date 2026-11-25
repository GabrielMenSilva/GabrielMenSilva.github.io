"use client";

import { Download, Menu, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { useActiveSection } from "@/hooks/use-active-section";
import { cn } from "@/lib/utils";

import type { NavItem } from "./nav-items";

type MobileNavProps = {
  items: NavItem[];
  navLabel: string;
  openLabel: string;
  closeLabel: string;
  /** Link do currículo (já com basePath), texto do botão e nome do arquivo; null sem PDF. */
  resume: { href: string; label: string; downloadName: string } | null;
};

/**
 * Menu da pílula em telas menores que `lg`: painel que abre abaixo da navbar.
 * Disclosure acessível: Esc fecha e devolve o foco ao botão; tocar num link fecha o painel.
 */
export function MobileNav({
  items,
  navLabel,
  openLabel,
  closeLabel,
  resume,
}: MobileNavProps) {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const activeId = useActiveSection(items.map((item) => item.id));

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
    <div className="lg:hidden">
      <Button
        ref={buttonRef}
        type="button"
        variant="ghost"
        size="icon"
        aria-expanded={isOpen}
        aria-controls={panelId}
        aria-label={isOpen ? closeLabel : openLabel}
        onClick={handleToggle}
        className="size-11 rounded-full text-foreground hover:bg-accent hover:text-accent-foreground"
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
        className="absolute inset-x-0 top-full mt-2 rounded-lg border border-border bg-background p-2 shadow-soft"
      >
        <ul className="flex flex-col">
          {items.map((item) => {
            const isActive = item.id === activeId;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={handleNavigate}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "flex items-center justify-between rounded-md px-4 py-3 text-lead font-semibold transition-colors hover:bg-accent hover:text-accent-foreground",
                    isActive ? "text-foreground" : "text-muted-foreground",
                  )}
                >
                  {item.label}
                  {isActive ? (
                    <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
                  ) : null}
                </a>
              </li>
            );
          })}
        </ul>
        {resume ? (
          <a
            href={resume.href}
            download={resume.downloadName}
            onClick={handleNavigate}
            className="mt-2 flex h-12 items-center justify-center gap-2 rounded-md bg-primary px-4 font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
          >
            <Download className="size-4" aria-hidden="true" />
            {resume.label}
          </a>
        ) : null}
      </nav>
    </div>
  );
}
