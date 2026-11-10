import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SectionProps = {
  /** Âncora da seção (ver SECTION_IDS). */
  id: string;
  title: string;
  /** Frase curta abaixo do título. */
  intro?: string;
  children: ReactNode;
  className?: string;
};

/**
 * Casca padrão das seções: largura máxima, espaçamento vertical e título ligado por aria-labelledby.
 * Alinhamento à esquerda em todas as larguras.
 */
export function Section({ id, title, intro, children, className }: SectionProps) {
  const headingId = `${id}-titulo`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn("mx-auto max-w-page px-4 py-20 sm:px-6 sm:py-24 lg:px-8", className)}
    >
      <header className="mb-10 max-w-copy sm:mb-12">
        <h2 id={headingId} className="text-title font-bold text-foreground">
          {title}
        </h2>
        {intro ? <p className="mt-3 text-lg text-muted-foreground">{intro}</p> : null}
      </header>
      {children}
    </section>
  );
}
