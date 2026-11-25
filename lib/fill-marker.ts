/**
 * Marcador de conteúdo pendente usado nos dicionários (content/*.ts): "[PREENCHER: ...]".
 * Em desenvolvimento ele aparece (discreto) para a revisão; no build de produção é removido,
 * e o item que só tinha o marcador deixa de ser publicado.
 */
export const FILL_MARKER_PATTERN = /(\[PREENCHER:[^\]]*\])/g;

const FILL_MARKER_EXACT = /^\[PREENCHER:[^\]]*\]$/;
const REPEATED_SPACES = /\s{2,}/g;

/** Verdadeiro em `next dev` e nos testes; falso no export estático publicado. */
export const IS_SHOWING_PENDING = process.env.NODE_ENV !== "production";

/** Diz se um trecho (já separado por FILL_MARKER_PATTERN) é o marcador inteiro. */
export function isFillMarker(text: string): boolean {
  return FILL_MARKER_EXACT.test(text);
}

/** Remove os marcadores e o espaço que sobra ao redor deles. */
export function stripFillMarkers(text: string): string {
  return text.replace(FILL_MARKER_PATTERN, "").replace(REPEATED_SPACES, " ").trim();
}

/**
 * Texto que pode ir para a página: inteiro enquanto os pendentes são exibidos;
 * sem os marcadores em produção, ou `null` quando não sobra conteúdo real.
 */
export function toPublishableText(
  text: string,
  isShowingPending: boolean = IS_SHOWING_PENDING,
): string | null {
  if (isShowingPending) return text;
  const stripped = stripFillMarkers(text);
  return stripped.length > 0 ? stripped : null;
}
