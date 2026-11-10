import { Fragment } from "react";

/** Marcador de conteúdo pendente usado nos dicionários (content/*.ts). */
const FILL_PATTERN = /(\[PREENCHER:[^\]]*\])/g;
const FILL_TEST = /^\[PREENCHER:[^\]]*\]$/;

type FillTextProps = {
  /** Texto que pode conter um ou mais marcadores "[PREENCHER: ...]". */
  text: string;
};

/**
 * Renderiza texto do conteúdo destacando marcadores "[PREENCHER: ...]",
 * para que nada pendente passe despercebido numa revisão visual.
 */
export function FillText({ text }: FillTextProps) {
  const parts = text.split(FILL_PATTERN);

  return (
    <>
      {parts.map((part, index) =>
        FILL_TEST.test(part) ? (
          <mark
            key={index}
            className="rounded-sm bg-amber-200 px-1 text-amber-950 ring-1 ring-amber-500"
          >
            {part}
          </mark>
        ) : (
          <Fragment key={index}>{part}</Fragment>
        ),
      )}
    </>
  );
}
