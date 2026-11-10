/**
 * Monograma "GM" desenhado numa matriz de pontos 5×7 por letra: as células acesas são os "1"
 * do planeta binário e as apagadas, os "0". Decorativo (o link ao redor tem o nome acessível).
 */
const G_MATRIX = [".###.", "#...#", "#....", "#.###", "#...#", "#...#", ".###."];
const M_MATRIX = ["#...#", "##.##", "#.#.#", "#.#.#", "#...#", "#...#", "#...#"];

const CELL = 3;
const GAP = 1;
const STEP = CELL + GAP;
const COLUMNS = 5;
const ROWS = 7;
const LETTER_GAP = 4;
const CELL_RADIUS = 0.6;
const LETTER_WIDTH = COLUMNS * STEP - GAP;
const VIEW_WIDTH = LETTER_WIDTH * 2 + LETTER_GAP;
const VIEW_HEIGHT = ROWS * STEP - GAP;

type Cell = { x: number; y: number; isLit: boolean };

function toCells(matrix: string[], offsetX: number): Cell[] {
  return matrix.flatMap((row, rowIndex) =>
    Array.from(row).map((mark, columnIndex) => ({
      x: offsetX + columnIndex * STEP,
      y: rowIndex * STEP,
      isLit: mark === "#",
    })),
  );
}

const CELLS = [...toCells(G_MATRIX, 0), ...toCells(M_MATRIX, LETTER_WIDTH + LETTER_GAP)];

type MonogramProps = {
  className?: string;
};

export function Monogram({ className }: MonogramProps) {
  return (
    <svg
      viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {CELLS.map((cell) => (
        <rect
          key={`${cell.x}-${cell.y}`}
          x={cell.x}
          y={cell.y}
          width={CELL}
          height={CELL}
          rx={CELL_RADIUS}
          className={cell.isLit ? "fill-brand" : "fill-foreground/12"}
        />
      ))}
    </svg>
  );
}
