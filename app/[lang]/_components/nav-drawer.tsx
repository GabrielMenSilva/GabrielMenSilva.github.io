"use client";

import { X } from "lucide-react";
import { useEffect, useRef, type KeyboardEvent } from "react";

import { cn } from "@/lib/utils";

import { Brand } from "./brand";
import type { NavItem } from "./nav-items";

type NavDrawerProps = {
  /** Id do painel (o botão de menu aponta para ele com aria-controls). */
  id: string;
  items: NavItem[];
  activeId: string | null;
  /** Rótulo do painel e do <nav> interno. */
  label: string;
  closeLabel: string;
  /** Fecha o painel; a barra devolve o foco ao botão de menu. */
  onClose: () => void;
};

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
const SCROLL_LOCK_CLASS = "overflow-hidden";

/**
 * Painel lateral do menu em telas menores que `lg`. Diálogo modal: o foco fica preso dentro
 * dele (Tab e Shift+Tab circulam), Esc fecha, tocar fora ou num link fecha, e a página atrás
 * não rola. Só existe no DOM enquanto está aberto.
 */
export function NavDrawer({ id, items, activeId, label, closeLabel, onClose }: NavDrawerProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add(SCROLL_LOCK_CLASS);
    panelRef.current?.querySelector<HTMLElement>("nav a")?.focus();
    return () => root.classList.remove(SCROLL_LOCK_CLASS);
  }, []);

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.stopPropagation();
      onClose();
      return;
    }
    if (event.key !== "Tab" || !panelRef.current) return;

    const focusable = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
    const first = focusable.at(0);
    const last = focusable.at(-1);
    if (!first || !last) return;

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  return (
    <div className="fixed inset-0 z-60 lg:hidden">
      <div aria-hidden="true" onClick={onClose} className="absolute inset-0 bg-nav-overlay" />

      <div
        ref={panelRef}
        id={id}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        onKeyDown={handleKeyDown}
        className="absolute inset-y-0 right-0 flex w-full max-w-xs flex-col gap-6 border-l border-nav-border bg-nav-glass-solid px-4 pt-3 pb-6 text-nav-foreground"
      >
        <div className="flex h-nav items-center justify-between">
          <Brand />
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="flex size-11 items-center justify-center rounded-md text-nav-foreground outline-none hover:bg-nav-active focus-visible:ring-2 focus-visible:ring-glow"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label={label}>
          <ul className="flex flex-col gap-1">
            {items.map((item) => {
              const isActive = item.id === activeId;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={onClose}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "flex min-h-12 items-center rounded-nav-item px-4 text-lead font-medium transition-colors",
                      "outline-none focus-visible:ring-2 focus-visible:ring-glow",
                      isActive
                        ? "bg-nav-active text-nav-foreground shadow-nav-active"
                        : "text-nav-muted hover:text-nav-foreground",
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </div>
  );
}
