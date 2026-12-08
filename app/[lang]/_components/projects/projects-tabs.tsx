"use client";

import { type KeyboardEvent, type ReactNode, useId, useRef, useState } from "react";

import { cn } from "@/lib/utils";

export type ProjectsTab = {
  id: string;
  label: string;
  /** Quantos itens a aba tem (aparece ao lado do nome). */
  count: number;
  /** Conteúdo do painel, renderizado no servidor. */
  panel: ReactNode;
};

type ProjectsTabsProps = {
  /** Nome do grupo de abas para leitores de tela. */
  label: string;
  /** Exatamente duas abas: o indicador desliza entre as duas metades. */
  tabs: [ProjectsTab, ProjectsTab];
};

const NEXT_KEYS = new Set(["ArrowRight", "ArrowDown"]);
const PREVIOUS_KEYS = new Set(["ArrowLeft", "ArrowUp"]);

/**
 * Alterna entre Projetos e Certificados. Segue o padrão de abas do WAI-ARIA: só a aba ativa
 * entra no Tab, as setas trocam de aba (ativação automática), Home/End vão às pontas.
 * Os dois painéis vêm prontos do servidor; o inativo fica `hidden`. Ao trocar, o painel novo
 * entra subindo (some com movimento reduzido) e um fundo violeta desliza até a aba escolhida.
 */
export function ProjectsTabs({ label, tabs }: ProjectsTabsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const baseId = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const tabId = (index: number) => `${baseId}-aba-${index}`;
  const panelId = (index: number) => `${baseId}-painel-${index}`;

  function selectTab(index: number) {
    setActiveIndex(index);
    tabRefs.current[index]?.focus();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const last = tabs.length - 1;
    let next: number | null = null;
    if (NEXT_KEYS.has(event.key)) next = activeIndex === last ? 0 : activeIndex + 1;
    else if (PREVIOUS_KEYS.has(event.key)) next = activeIndex === 0 ? last : activeIndex - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    if (next === null) return;
    event.preventDefault();
    selectTab(next);
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label={label}
        onKeyDown={handleKeyDown}
        className="relative inline-grid grid-cols-2 rounded-full border border-border bg-tile p-1"
      >
        <span
          aria-hidden="true"
          className={cn(
            "absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-primary shadow-glow",
            "transition-transform duration-300 ease-button motion-reduce:transition-none",
            activeIndex === 1 && "translate-x-full",
          )}
        />
        {tabs.map((tab, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={tab.id}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              id={tabId(index)}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={panelId(index)}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveIndex(index)}
              className={cn(
                "relative inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 font-semibold sm:px-7",
                "outline-none focus-visible:ring-2 focus-visible:ring-glow focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                "transition-colors duration-200",
                isActive
                  ? "text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {tab.label}
              <span
                className={cn(
                  "rounded-full px-2 text-label tabular-nums",
                  isActive ? "bg-white/20" : "bg-accent",
                )}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {tabs.map((tab, index) => (
        <div
          key={tab.id}
          id={panelId(index)}
          role="tabpanel"
          aria-labelledby={tabId(index)}
          tabIndex={0}
          hidden={index !== activeIndex}
          className="mt-10 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-glow motion-safe:animate-panel-in"
        >
          {tab.panel}
        </div>
      ))}
    </div>
  );
}
