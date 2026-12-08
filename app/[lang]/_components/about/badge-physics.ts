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

/**
 * Mola (s⁻²), amortecimento (s⁻¹), teto do ângulo (rad, ~20°) e quanto da velocidade sobra
 * quando o crachá bate no limite e volta (quique leve, sem parada seca).
 */
export const SWING = {
  stiffness: 26,
  damping: 2.4,
  maxAngle: 0.35,
  bounce: 0.35,
} as const;

/** Ângulos permitidos: `min` (negativo, ponta para a esquerda) e `max` (positivo, direita). */
export type SwingLimits = { min: number; max: number };

export const DEFAULT_LIMITS: SwingLimits = { min: -SWING.maxAngle, max: SWING.maxAngle };

/** Passo máximo de integração: abas que voltam do fundo não fazem o crachá "explodir". */
const MAX_STEP_SECONDS = 1 / 30;

export const REST_STATE: SwingState = { angle: 0, velocity: 0 };

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/**
 * Limites a partir do espaço livre (px) de cada lado e do comprimento do pêndulo (px, do pivô à
 * base do cartão): a ponta de baixo anda ~comprimento·sen(ângulo). Nunca passa do teto.
 */
export function limitsFromRoom(leftRoom: number, rightRoom: number, length: number): SwingLimits {
  const toAngle = (room: number) =>
    Math.min(SWING.maxAngle, Math.asin(clamp(room / Math.max(1, length), 0, 1)));
  return { min: -toAngle(leftRoom), max: toAngle(rightRoom) };
}

/**
 * Avança o pêndulo `seconds` segundos (Euler semi-implícito, estável para esta mola).
 * Ao bater no limite, o crachá para ali e volta com parte da velocidade (quique leve).
 */
export function stepSwing(
  state: SwingState,
  seconds: number,
  limits: SwingLimits = DEFAULT_LIMITS,
): SwingState {
  const dt = clamp(seconds, 0, MAX_STEP_SECONDS);
  const acceleration = -SWING.stiffness * Math.sin(state.angle) - SWING.damping * state.velocity;
  const velocity = state.velocity + acceleration * dt;
  const angle = state.angle + velocity * dt;

  if (angle > limits.max) {
    return { angle: limits.max, velocity: -Math.abs(velocity) * SWING.bounce };
  }
  if (angle < limits.min) {
    return { angle: limits.min, velocity: Math.abs(velocity) * SWING.bounce };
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
export function dragAngle(
  startAngle: number,
  pointerStartAngle: number,
  pointerAngle: number,
  limits: SwingLimits = DEFAULT_LIMITS,
): number {
  return clamp(startAngle + pointerAngle - pointerStartAngle, limits.min, limits.max);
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
