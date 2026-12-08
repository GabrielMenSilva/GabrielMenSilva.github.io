/**
 * Gera lib/globe/land-mask-data.ts: uma grade lat/lon de 1° marcando terra (1) ou água (0),
 * a partir do Natural Earth 1:110m (pacote world-atlas). Roda só em desenvolvimento:
 *
 *   npm run generate:land-mask
 *
 * Saída: bits empacotados em linhas (norte → sul, oeste → leste) e codificados em base64.
 * Cada célula é testada pelo seu centro com geoContains (contenção esférica correta,
 * inclusive em polígonos que cruzam o antimeridiano).
 */
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { geoBounds, geoContains } from "d3-geo";
import { feature } from "topojson-client";

const CELL_DEGREES = 1;
const WIDTH = 360 / CELL_DEGREES;
const HEIGHT = 180 / CELL_DEGREES;
const BITS_PER_BYTE = 8;

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const resolvePackage = createRequire(import.meta.url).resolve;
const topology = JSON.parse(readFileSync(resolvePackage("world-atlas/land-110m.json"), "utf8"));
const land = feature(topology, topology.objects.land);

/** Um Feature por polígono, com o retângulo envolvente para descartar testes caros. */
const polygons = land.features.flatMap((landFeature) => {
  const { geometry } = landFeature;
  const rings = geometry.type === "MultiPolygon" ? geometry.coordinates : [geometry.coordinates];
  return rings.map((coordinates) => {
    const polygon = { type: "Feature", geometry: { type: "Polygon", coordinates } };
    const [[west, south], [east, north]] = geoBounds(polygon);
    return { polygon, west, south, east, north };
  });
});

function isInsideBounds(bounds, lon, lat) {
  if (lat < bounds.south || lat > bounds.north) return false;
  // Retângulo que cruza o antimeridiano: west > east.
  return bounds.west <= bounds.east
    ? lon >= bounds.west && lon <= bounds.east
    : lon >= bounds.west || lon <= bounds.east;
}

const bytes = new Uint8Array(Math.ceil((WIDTH * HEIGHT) / BITS_PER_BYTE));
let landCells = 0;

for (let row = 0; row < HEIGHT; row++) {
  const lat = 90 - (row + 0.5) * CELL_DEGREES;
  for (let column = 0; column < WIDTH; column++) {
    const lon = -180 + (column + 0.5) * CELL_DEGREES;
    const isLand = polygons.some(
      (bounds) => isInsideBounds(bounds, lon, lat) && geoContains(bounds.polygon, [lon, lat]),
    );
    if (isLand) {
      const index = row * WIDTH + column;
      bytes[index >> 3] |= 1 << (index & 7);
      landCells++;
    }
  }
}

const base64 = Buffer.from(bytes).toString("base64");
const output = `// Gerado por scripts/generate-land-mask.mjs a partir do Natural Earth 1:110m (world-atlas).
// Não edite à mão: rode \`npm run generate:land-mask\`.

/** Máscara terra/água em grade de ${CELL_DEGREES}°: bits por linha (norte → sul, oeste → leste), base64. */
export const LAND_MASK = {
  cellDegrees: ${CELL_DEGREES},
  width: ${WIDTH},
  height: ${HEIGHT},
  landCells: ${landCells},
  data: "${base64}",
} as const;
`;

writeFileSync(join(root, "lib", "globe", "land-mask-data.ts"), output);
console.log(
  `land-mask: ${landCells} de ${WIDTH * HEIGHT} células são terra (${((landCells / (WIDTH * HEIGHT)) * 100).toFixed(1)}%), ${base64.length} chars base64`,
);
