import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SectionProps = {
  /** Âncora da seção (ver SECTION_IDS). */
  id: string;
  title: string;
  /** Frase curta abaixo do título (opcional). */
  intro?: string;
  children: ReactNode;
  className?: string;
};

/**
 * Casca padrão das seções: largura máxima, ritmo vertical e título ligado por aria-labelledby.
 * O título usa a voz "expandida" da Mona Sans; sem rótulo acima e sem numeração.
 */
export function Section({ id, title, intro, children, className }: SectionProps) {
  const headingId = `${id}-titulo`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn(
        "mx-auto max-w-page px-4 py-24 defer-render sm:px-6 sm:py-32 lg:px-8",
        className,
      )}
    >
      <header className="mb-12 max-w-copy sm:mb-16">
        <h2 id={headingId} className="text-title font-extrabold text-balance font-stretch-expanded">
          {title}
        </h2>
        {intro ? <p className="mt-4 text-lead text-pretty text-muted-foreground">{intro}</p> : null}
      </header>
      {children}
    </section>
  );
}
