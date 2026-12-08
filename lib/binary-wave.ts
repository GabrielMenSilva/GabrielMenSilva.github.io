/**
 * "Onda binária" do título do hero: uma faixa de caracteres vira 0/1 e percorre a frase
 * da esquerda para a direita, como se o texto fosse compilado. O texto real nunca some do DOM.
 */

/** Atraso antes da onda começar (deixa a página pintar o título primeiro). */
export const WAVE_DELAY_MS = 300;
/** Duração total da passagem da onda pela frase. */
export const WAVE_DURATION_MS = 1700;
/** Quantos caracteres ficam binários ao mesmo tempo. */
export const WAVE_BAND = 8;
/** Intervalo mínimo entre trocas de dígito (efeito de "piscar"). */
const BIT_REFRESH_MS = 55;
const HALF = 0.5;

export type CharacterState = "final" | "binary";

/**
 * Estado de um caractere num instante da onda.
 * `progress` vai de 0 (antes) a 1 (fim); a faixa entra pela esquerda e sai pela direita.
 */
export function getCharacterState(
  index: number,
  total: number,
  progress: number,
  band: number = WAVE_BAND,
): CharacterState {
  if (progress <= 0 || progress >= 1) return "final";
  const head = progress * (total + band);
  return index < head && index >= head - band ? "binary" : "final";
}

type Scheduler = {
  now: () => number;
  requestFrame: (callback: (timestamp: number) => void) => number;
  cancelFrame: (id: number) => void;
  random: () => number;
};

const browserScheduler = (): Scheduler => ({
  now: () => performance.now(),
  requestFrame: (callback) => requestAnimationFrame(callback),
  cancelFrame: (id) => cancelAnimationFrame(id),
  random: () => Math.random(),
});

/**
 * Executa a onda sobre os elementos de caractere (atributo `data-bit` = dígito exibido).
 * Retorna uma função que cancela e restaura o texto final.
 */
export function runBinaryWave(
  characters: HTMLElement[],
  scheduler: Scheduler = browserScheduler(),
): () => void {
  const total = characters.length;
  const startAt = scheduler.now() + WAVE_DELAY_MS;
  let frameId = 0;
  let lastRefresh = 0;

  function restore() {
    for (const character of characters) delete character.dataset.bit;
  }

  function frame(timestamp: number) {
    const progress = (timestamp - startAt) / WAVE_DURATION_MS;
    if (progress >= 1) {
      restore();
      return;
    }
    const shouldRefreshBits = timestamp - lastRefresh >= BIT_REFRESH_MS;
    if (shouldRefreshBits) lastRefresh = timestamp;

    characters.forEach((character, index) => {
      if (getCharacterState(index, total, progress) === "binary") {
        if (shouldRefreshBits || character.dataset.bit === undefined) {
          character.dataset.bit = scheduler.random() < HALF ? "0" : "1";
        }
      } else if (character.dataset.bit !== undefined) {
        delete character.dataset.bit;
      }
    });
    frameId = scheduler.requestFrame(frame);
  }

  frameId = scheduler.requestFrame(frame);
  return () => {
    scheduler.cancelFrame(frameId);
    restore();
  };
}
