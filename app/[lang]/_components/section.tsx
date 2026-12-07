import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Id do h2 de uma seção (usado pelo aria-labelledby da <section>). */
export function sectionHeadingId(sectionId: string): string {
  return `${sectionId}-titulo`;
}

type SectionHeadingProps = {
  /** Âncora da seção dona do título. */
  sectionId: string;
  title: string;
  /** Frase curta abaixo do título (opcional). */
  intro?: string;
  className?: string;
};

/**
 * Título de seção (h2) na voz "expandida" da Mona Sans, alinhado à esquerda, sem rótulo acima.
 * Cada seção decide onde ele fica no seu layout.
 */
export function SectionHeading({ sectionId, title, intro, className }: SectionHeadingProps) {
  return (
    <header className={cn("max-w-copy", className)}>
      <h2
        id={sectionHeadingId(sectionId)}
        className="text-title font-extrabold text-balance font-stretch-expanded"
      >
        {title}
      </h2>
      {intro ? <p className="mt-4 text-lead text-pretty text-muted-foreground">{intro}</p> : null}
    </header>
  );
}

type SectionProps = {
  /** Âncora da seção (ver SECTION_IDS). */
  id: string;
  title: string;
  /** Frase curta abaixo do título (opcional). */
  intro?: string;
  /**
   * Quando verdadeiro, a seção não desenha o título no topo: o conteúdo usa <SectionHeading>
   * no ponto do layout que fizer sentido (ex.: ao lado da foto, numa coluna lateral).
   */
  hasOwnHeading?: boolean;
  /**
   * Adia a renderização até a seção chegar perto da tela (defer-render). Desligue quando algo
   * precisa se mover para fora da caixa da seção: content-visibility corta o que passa dela.
   */
  isRenderDeferred?: boolean;
  children: ReactNode;
  className?: string;
};

/** Casca padrão das seções: largura máxima, ritmo vertical e título ligado por aria-labelledby. */
export function Section({
  id,
  title,
  intro,
  hasOwnHeading = false,
  isRenderDeferred = true,
  children,
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={sectionHeadingId(id)}
      className={cn(
        "mx-auto max-w-page px-4 py-24 sm:px-6 sm:py-32 lg:px-8",
        isRenderDeferred && "defer-render",
        className,
      )}
    >
      {hasOwnHeading ? null : (
        <SectionHeading sectionId={id} title={title} intro={intro} className="mb-12 sm:mb-16" />
      )}
      {children}
    </section>
  );
}
