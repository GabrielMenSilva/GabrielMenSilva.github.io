/** Estado que decide se a cena do hero pode animar. */
export type MotionState = {
  /** Usuário pediu menos movimento (prefers-reduced-motion: reduce). */
  prefersReducedMotion: boolean;
  /** Usuário pausou pelo botão (WCAG 2.2.2). */
  isPaused: boolean;
  /** O canvas está na viewport. */
  isInView: boolean;
  /** A aba está visível (Page Visibility API). */
  isPageVisible: boolean;
};

/**
 * A animação só roda quando nada pede para pará-la. Com movimento reduzido,
 * a cena mostra um quadro estático (o estado final, legível) e nunca anima.
 */
export function shouldAnimate(state: MotionState): boolean {
  return !state.prefersReducedMotion && !state.isPaused && state.isInView && state.isPageVisible;
}
