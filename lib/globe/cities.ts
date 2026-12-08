/**
 * Cidades reais usadas como nós das conexões luminosas ("código que conecta pessoas").
 * Curitiba (onde o Gabriel mora) é o nó principal. Coordenadas em graus.
 */
export type City = { id: string; latitude: number; longitude: number };

export const HOME_CITY: City = { id: "curitiba", latitude: -25.43, longitude: -49.27 };

export const CITIES: readonly City[] = [
  HOME_CITY,
  { id: "lisboa", latitude: 38.72, longitude: -9.14 },
  { id: "nova-york", latitude: 40.71, longitude: -74.01 },
  { id: "cidade-do-mexico", latitude: 19.43, longitude: -99.13 },
  { id: "cidade-do-cabo", latitude: -33.92, longitude: 18.42 },
  { id: "londres", latitude: 51.51, longitude: -0.13 },
  { id: "lagos", latitude: 6.52, longitude: 3.38 },
  { id: "bangalore", latitude: 12.97, longitude: 77.59 },
  { id: "toquio", latitude: 35.68, longitude: 139.69 },
  { id: "sydney", latitude: -33.87, longitude: 151.21 },
];

/** Pares de cidades ligadas por arcos (ids de CITIES). */
export const CONNECTIONS: readonly (readonly [string, string])[] = [
  ["curitiba", "lisboa"],
  ["curitiba", "nova-york"],
  ["curitiba", "cidade-do-cabo"],
  ["curitiba", "cidade-do-mexico"],
  ["lisboa", "londres"],
  ["londres", "lagos"],
  ["lagos", "bangalore"],
  ["bangalore", "toquio"],
  ["toquio", "sydney"],
  ["nova-york", "londres"],
];
