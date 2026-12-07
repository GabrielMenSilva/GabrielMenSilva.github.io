/**
 * Física do crachá pendurado: um pêndulo amortecido (ângulo em radianos a partir da vertical,
 * positivo = ponta de baixo indo para a direita) e um "seguir suavemente" para a inclinação 3D.
 * Funções puras, sem DOM, para o componente só converter o estado em variáveis CSS.
 */

export type SwingState = {
  /** Radianos a partir da vertical. */
  angle: number;
  /** Radianos por segundo. */
  velocity: number;
};

/** Mola (s⁻²), amortecimento (s⁻¹) e ângulo máximo (rad, ~40°). */
export const SWING = {
  stiffness: 26,
  damping: 2.4,
  maxAngle: 0.7,
} as const;

/** Passo máximo de integração: abas que voltam do fundo não fazem o crachá "explodir". */
const MAX_STEP_SECONDS = 1 / 30;

export const REST_STATE: SwingState = { angle: 0, velocity: 0 };

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/**
 * Avança o pêndulo `seconds` segundos (Euler semi-implícito, estável para esta mola).
 * Ao bater no limite, o ângulo para e a velocidade zera, como uma fita esticada.
 */
export function stepSwing(state: SwingState, seconds: number): SwingState {
  const dt = clamp(seconds, 0, MAX_STEP_SECONDS);
  const acceleration = -SWING.stiffness * Math.sin(state.angle) - SWING.damping * state.velocity;
  const velocity = state.velocity + acceleration * dt;
  const angle = state.angle + velocity * dt;

  if (Math.abs(angle) > SWING.maxAngle) {
    return { angle: Math.sign(angle) * SWING.maxAngle, velocity: 0 };
  }
  return { angle, velocity };
}

/** Ângulo (rad) do ponto em relação ao pivô, medido a partir da vertical para baixo. */
export function angleFromPivot(pivotX: number, pivotY: number, x: number, y: number): number {
  return Math.atan2(x - pivotX, Math.max(1, y - pivotY));
}

/**
 * Ângulo enquanto o usuário arrasta: o ângulo que o crachá tinha ao ser pego mais quanto o
 * ponteiro girou em volta do pivô desde então.
 */
export function dragAngle(startAngle: number, pointerStartAngle: number, pointerAngle: number) {
  return clamp(startAngle + pointerAngle - pointerStartAngle, -SWING.maxAngle, SWING.maxAngle);
}

/** Aproxima `current` de `target` de forma independente da taxa de quadros. */
export function approach(current: number, target: number, seconds: number, rate: number): number {
  return current + (target - current) * (1 - Math.exp(-rate * seconds));
}

/**
 * Inclinação (graus) para o ponteiro sobre o cartão: posição relativa 0..1 vira até ±`maxDeg`.
 * Ponteiro à direita gira o lado direito para trás (rotateY positivo); embaixo, inclina para trás.
 */
export function tiltFromPointer(
  relativeX: number,
  relativeY: number,
  maxDeg: number,
): { x: number; y: number } {
  return {
    x: (0.5 - clamp(relativeY, 0, 1)) * 2 * maxDeg,
    y: (clamp(relativeX, 0, 1) - 0.5) * 2 * maxDeg,
  };
}
