type Sized = { items: readonly unknown[] };

const COLUMN_COUNT = 2;

/**
 * Divide grupos em duas colunas com quantidades de itens o mais parecidas possível,
 * sem quebrar um grupo ao meio. Estratégia: o maior grupo vai para a coluna mais leve
 * (LPT); depois cada coluna volta à ordem original e a coluna com o primeiro grupo vem antes.
 * Assim a leitura (teclado e leitor de tela) segue a ordem do conteúdo dentro de cada coluna.
 */
export function splitIntoColumns<T extends Sized>(groups: readonly T[]): [T[], T[]] {
  const indexed = groups.map((group, index) => ({ group, index }));
  const bySizeDescending = [...indexed].sort(
    (first, second) =>
      second.group.items.length - first.group.items.length || first.index - second.index,
  );

  const columns: { index: number; group: T }[][] = Array.from({ length: COLUMN_COUNT }, () => []);
  const totals = Array.from({ length: COLUMN_COUNT }, () => 0);

  for (const entry of bySizeDescending) {
    const lighter = totals[0] <= totals[1] ? 0 : 1;
    columns[lighter].push(entry);
    totals[lighter] += entry.group.items.length;
  }

  const ordered = columns
    .map((column) => column.sort((first, second) => first.index - second.index))
    .sort((first, second) => (first[0]?.index ?? Infinity) - (second[0]?.index ?? Infinity));

  return [ordered[0].map((entry) => entry.group), ordered[1].map((entry) => entry.group)];
}
