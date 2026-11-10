import { getCharacterState, runBinaryWave, WAVE_DELAY_MS, WAVE_DURATION_MS } from "./binary-wave";

describe("getCharacterState", () => {
  it("deixa tudo final antes e depois da onda", () => {
    expect(getCharacterState(0, 10, 0)).toBe("final");
    expect(getCharacterState(9, 10, 1)).toBe("final");
  });

  it("só uma faixa de caracteres fica binária por vez", () => {
    const total = 40;
    const band = 8;
    const binaryCount = Array.from({ length: total }, (_, index) =>
      getCharacterState(index, total, 0.5, band),
    ).filter((state) => state === "binary").length;
    expect(binaryCount).toBe(band);
  });

  it("a faixa anda da esquerda para a direita", () => {
    const firstBinary = (progress: number) =>
      Array.from({ length: 30 }, (_, index) => getCharacterState(index, 30, progress)).indexOf(
        "binary",
      );
    expect(firstBinary(0.7)).toBeGreaterThan(firstBinary(0.3));
  });
});

describe("runBinaryWave", () => {
  function createCharacters(count: number): HTMLElement[] {
    return Array.from({ length: count }, () => document.createElement("span"));
  }

  it("troca caracteres por 0/1 durante a onda e restaura o texto no fim", () => {
    let now = 0;
    const frames: ((timestamp: number) => void)[] = [];
    const scheduler = {
      now: () => now,
      requestFrame: (callback: (timestamp: number) => void) => frames.push(callback),
      cancelFrame: () => undefined,
      random: () => 0.1,
    };
    const characters = createCharacters(20);
    runBinaryWave(characters, scheduler);

    now = WAVE_DELAY_MS + WAVE_DURATION_MS / 2;
    frames.shift()?.(now);
    expect(characters.some((character) => character.dataset.bit === "0")).toBe(true);

    now = WAVE_DELAY_MS + WAVE_DURATION_MS + 1;
    frames.shift()?.(now);
    expect(characters.every((character) => character.dataset.bit === undefined)).toBe(true);
  });

  it("cancelar restaura o texto final", () => {
    const characters = createCharacters(5);
    characters[2].dataset.bit = "1";
    const cancel = runBinaryWave(characters, {
      now: () => 0,
      requestFrame: () => 1,
      cancelFrame: () => undefined,
      random: () => 0.9,
    });
    cancel();
    expect(characters[2].dataset.bit).toBeUndefined();
  });
});
