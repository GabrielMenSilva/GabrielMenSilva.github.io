/** Matemática da esfera: pontos, rotação e projeção ortográfica. Sem dependências. */

export type Vector3 = { x: number; y: number; z: number };

const DEGREES_TO_RADIANS = Math.PI / 180;
const RADIANS_TO_DEGREES = 180 / Math.PI;
/** Ângulo áureo: distribui pontos de forma quase uniforme na esfera (espiral de Fibonacci). */
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
const HALF_POINT = 0.5;
/** Abaixo disso o seno do ângulo entre dois vetores é tratado como zero (pontos coincidentes). */
const SLERP_EPSILON = 1e-6;

export function toRadians(degrees: number): number {
  return degrees * DEGREES_TO_RADIANS;
}

export function toDegrees(radians: number): number {
  return radians * RADIANS_TO_DEGREES;
}

/** Converte latitude/longitude (graus) em vetor unitário. +y = norte, +z = longitude 0 de frente. */
export function latLonToVector(latitude: number, longitude: number): Vector3 {
  const lat = toRadians(latitude);
  const lon = toRadians(longitude);
  const cosLat = Math.cos(lat);
  return { x: cosLat * Math.sin(lon), y: Math.sin(lat), z: cosLat * Math.cos(lon) };
}

/** Inverso de latLonToVector, em graus. */
export function vectorToLatLon(vector: Vector3): { latitude: number; longitude: number } {
  return {
    latitude: toDegrees(Math.asin(Math.max(-1, Math.min(1, vector.y)))),
    longitude: toDegrees(Math.atan2(vector.x, vector.z)),
  };
}

/**
 * Gera `count` pontos quase equidistantes numa esfera unitária (espiral de Fibonacci).
 * Retorna coordenadas intercaladas [x0, y0, z0, x1, ...] para iterar sem alocar objetos.
 */
export function fibonacciSphere(count: number): Float32Array {
  const coordinates = new Float32Array(count * 3);
  for (let index = 0; index < count; index++) {
    const y = 1 - (2 * (index + HALF_POINT)) / count;
    const ringRadius = Math.sqrt(1 - y * y);
    const theta = GOLDEN_ANGLE * index;
    coordinates[index * 3] = Math.cos(theta) * ringRadius;
    coordinates[index * 3 + 1] = y;
    coordinates[index * 3 + 2] = Math.sin(theta) * ringRadius;
  }
  return coordinates;
}

/** Interpolação esférica entre dois vetores unitários (t de 0 a 1). */
export function slerp(from: Vector3, to: Vector3, t: number): Vector3 {
  const dot = Math.max(-1, Math.min(1, from.x * to.x + from.y * to.y + from.z * to.z));
  const angle = Math.acos(dot);
  const sinAngle = Math.sin(angle);
  if (sinAngle < SLERP_EPSILON) return { ...from };
  const weightFrom = Math.sin((1 - t) * angle) / sinAngle;
  const weightTo = Math.sin(t * angle) / sinAngle;
  return {
    x: from.x * weightFrom + to.x * weightTo,
    y: from.y * weightFrom + to.y * weightTo,
    z: from.z * weightFrom + to.z * weightTo,
  };
}

/** Ângulo (radianos) entre dois vetores unitários. */
export function angleBetween(from: Vector3, to: Vector3): number {
  const dot = from.x * to.x + from.y * to.y + from.z * to.z;
  return Math.acos(Math.max(-1, Math.min(1, dot)));
}

/**
 * Câmera fixa do globo: rotação em torno do eixo polar (spin), elevação (olhar um pouco de cima)
 * e inclinação do eixo (roll, como a Terra real). Os senos/cossenos ficam pré-calculados.
 */
export type GlobeCamera = {
  cosSpin: number;
  sinSpin: number;
  cosElevation: number;
  sinElevation: number;
  cosRoll: number;
  sinRoll: number;
};

export function createCamera(spin: number, elevation: number, roll: number): GlobeCamera {
  return {
    cosSpin: Math.cos(spin),
    sinSpin: Math.sin(spin),
    cosElevation: Math.cos(elevation),
    sinElevation: Math.sin(elevation),
    cosRoll: Math.cos(roll),
    sinRoll: Math.sin(roll),
  };
}

/** Resultado da projeção, reutilizado entre chamadas para não gerar lixo no loop de animação. */
export type Projection = { x: number; y: number; depth: number };

/**
 * Aplica a câmera a um ponto (x, y, z) e escreve em `out`:
 * x/y no plano da tela (unidades do raio, +y para cima) e `depth` (> 0 = hemisfério visível).
 */
export function projectPoint(
  camera: GlobeCamera,
  x: number,
  y: number,
  z: number,
  out: Projection,
): Projection {
  const spunX = x * camera.cosSpin + z * camera.sinSpin;
  const spunZ = -x * camera.sinSpin + z * camera.cosSpin;
  const elevatedY = y * camera.cosElevation - spunZ * camera.sinElevation;
  const depth = y * camera.sinElevation + spunZ * camera.cosElevation;
  out.x = spunX * camera.cosRoll - elevatedY * camera.sinRoll;
  out.y = spunX * camera.sinRoll + elevatedY * camera.cosRoll;
  out.depth = depth;
  return out;
}
