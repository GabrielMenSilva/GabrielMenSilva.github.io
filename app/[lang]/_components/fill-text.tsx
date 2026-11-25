import { Fragment } from "react";

import { FILL_MARKER_PATTERN, IS_SHOWING_PENDING, isFillMarker } from "@/lib/fill-marker";

type FillTextProps = {
  /** Texto que pode conter um ou mais marcadores "[PREENCHER: ...]". */
  text: string;
};

/**
 * Renderiza texto do conteúdo. Em desenvolvimento, os marcadores "[PREENCHER: ...]" aparecem
 * discretos (cinza, sublinhado tracejado) para a revisão sem quebrar a leitura; no build de
 * produção eles são omitidos.
 */
export function FillText({ text }: FillTextProps) {
  const parts = text.split(FILL_MARKER_PATTERN);

  return (
    <>
      {parts.map((part, index) => {
        if (!isFillMarker(part)) return <Fragment key={index}>{part}</Fragment>;
        if (!IS_SHOWING_PENDING) return null;
        return (
          <mark
            key={index}
            className="bg-transparent text-muted-foreground underline decoration-muted-foreground/60 decoration-dashed underline-offset-4"
          >
            {part}
          </mark>
        );
      })}
    </>
  );
}
