"use client";

import { useEffect, useState } from "react";

/**
 * Faixa da viewport que define a seção "atual": uma linha um pouco acima do meio da tela.
 * Uma seção fica ativa enquanto cruza essa linha.
 */
const ACTIVE_LINE_MARGIN = "-40% 0px -55% 0px";

/**
 * Id da seção visível (entre `ids`) ou null quando nenhuma cruza a linha (ex.: no hero).
 * Usa IntersectionObserver: nada roda durante a rolagem além do callback do navegador.
 */
export function useActiveSection(ids: readonly string[]): string | null {
  const [activeId, setActiveId] = useState<string | null>(null);
  const idsKey = ids.join("|");

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const elements = idsKey
      .split("|")
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
          else setActiveId((current) => (current === entry.target.id ? null : current));
        }
      },
      { rootMargin: ACTIVE_LINE_MARGIN },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [idsKey]);

  return activeId;
}
