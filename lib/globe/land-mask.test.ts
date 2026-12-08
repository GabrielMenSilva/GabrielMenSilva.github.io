import { LAND_MASK } from "./land-mask-data";
import { isLand, normalizeLongitude } from "./land-mask";

describe("máscara dos continentes (Natural Earth 1:110m)", () => {
  it("tem o tamanho de uma grade de 1° (360 × 180)", () => {
    expect(LAND_MASK.width * LAND_MASK.height).toBe(64_800);
    expect(atob(LAND_MASK.data)).toHaveLength(64_800 / 8);
  });

  it.each([
    ["Curitiba", -25.43, -49.27],
    ["Brasília", -15.79, -47.88],
    ["Saara", 23, 13],
    ["Sibéria", 62, 100],
    ["Austrália central", -25, 134],
    ["Estados Unidos (Kansas)", 38.5, -98],
    ["Antártida", -80, 0],
  ])("marca %s como terra", (_name, latitude, longitude) => {
    expect(isLand(latitude, longitude)).toBe(true);
  });

  it.each([
    ["Atlântico Sul", -20, -20],
    ["Pacífico equatorial", 0, -150],
    ["Oceano Índico", -20, 75],
    ["Atlântico Norte", 40, -40],
  ])("marca %s como água", (_name, latitude, longitude) => {
    expect(isLand(latitude, longitude)).toBe(false);
  });

  it("dá a volta no globo: longitude 360° a mais aponta para o mesmo lugar", () => {
    expect(isLand(-25.43, -49.27 + 360)).toBe(isLand(-25.43, -49.27));
    expect(isLand(0, -150 - 360)).toBe(false);
  });

  it("prende latitudes fora do intervalo aos polos", () => {
    expect(isLand(-120, 0)).toBe(isLand(-89.9, 0));
  });

  it("normaliza longitudes para [-180, 180)", () => {
    expect(normalizeLongitude(190)).toBe(-170);
    expect(normalizeLongitude(-190)).toBe(170);
    expect(normalizeLongitude(180)).toBe(-180);
  });

  it("tem uma proporção plausível de terra (~30% das células)", () => {
    const ratio = LAND_MASK.landCells / (LAND_MASK.width * LAND_MASK.height);
    expect(ratio).toBeGreaterThan(0.25);
    expect(ratio).toBeLessThan(0.4);
  });
});
