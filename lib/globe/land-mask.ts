import { LAND_MASK } from "./land-mask-data";

const BYTE_INDEX_SHIFT = 3; // índice do bit → índice do byte (÷ 8)
const BIT_OFFSET_MASK = 7; // posição do bit dentro do byte (% 8)
const HALF_TURN_DEGREES = 180;
const FULL_TURN_DEGREES = 360;
const MAX_LATITUDE = 90;

let cachedBytes: Uint8Array | null = null;

/** Decodifica o base64 da máscara uma única vez (navegador ou Node). */
function getMaskBytes(): Uint8Array {
  if (cachedBytes) return cachedBytes;
  const binary = atob(LAND_MASK.data);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index++) {
    bytes[index] = binary.charCodeAt(index);
  }
  cachedBytes = bytes;
  return bytes;
}

/** Normaliza qualquer longitude para o intervalo [-180, 180). */
export function normalizeLongitude(longitude: number): number {
  const shifted =
    (((longitude + HALF_TURN_DEGREES) % FULL_TURN_DEGREES) + FULL_TURN_DEGREES) % FULL_TURN_DEGREES;
  return shifted - HALF_TURN_DEGREES;
}

/**
 * Diz se um ponto (graus) cai em terra segundo o Natural Earth 1:110m, numa grade de 1°.
 * Latitudes fora de [-90, 90] são presas aos polos; longitudes dão a volta no globo.
 */
export function isLand(latitude: number, longitude: number): boolean {
  const { cellDegrees, width, height } = LAND_MASK;
  const clampedLatitude = Math.min(MAX_LATITUDE, Math.max(-MAX_LATITUDE, latitude));
  const row = Math.min(height - 1, Math.floor((MAX_LATITUDE - clampedLatitude) / cellDegrees));
  const column = Math.min(
    width - 1,
    Math.floor((normalizeLongitude(longitude) + HALF_TURN_DEGREES) / cellDegrees),
  );
  const bitIndex = row * width + column;
  const byte = getMaskBytes()[bitIndex >> BYTE_INDEX_SHIFT];
  return ((byte >> (bitIndex & BIT_OFFSET_MASK)) & 1) === 1;
}
