const PLACEHOLDER = /\{(\w+)\}/g;

/**
 * Substitui marcadores "{nome}" num texto do dicionário.
 * Marcadores sem valor ficam como estão (fácil de notar numa revisão).
 */
export function formatTemplate(template: string, values: Record<string, string | number>): string {
  return template.replace(PLACEHOLDER, (match, key: string) =>
    Object.hasOwn(values, key) ? String(values[key]) : match,
  );
}
