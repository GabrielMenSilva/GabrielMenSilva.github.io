"use client";

import { useCallback, useEffect, useRef, type PointerEvent, type RefObject } from "react";

import { useInView } from "@/hooks/use-in-view";
import { usePageVisibility } from "@/hooks/use-page-visibility";

import {
  angleFromPivot,
  approach,
  clamp,
  DEFAULT_LIMITS,
  dragAngle,
  limitsFromRoom,
  REST_STATE,
  stepSwing,
  tiltFromPointer,
  type SwingLimits,
  type SwingState,
} from "./badge-physics";

/** Balanço sozinho quando ninguém mexe: ±2,5° num ciclo de ~4,5 s. */
const IDLE_AMPLITUDE_RAD = 0.044;
const IDLE_SPEED = 1.4;
/** Pequena torção 3D junto com o balanço sozinho (graus). */
const IDLE_TWIST_DEG = 4;
/** Inclinação máxima seguindo o ponteiro (graus) e a velocidade com que ela acompanha. */
const MAX_TILT_DEG = 14;
const TILT_RATE = 9;
/** Torção (graus) por rad/s de balanço: o cartão "gira" um pouco quando voa de lado. */
const TWIST_PER_VELOCITY = 9;
const MAX_TWIST_DEG = 22;
/** Distância (px) que separa um toque (virar) de um arrasto (balançar). */
const DRAG_THRESHOLD_PX = 6;
/** Suavização da velocidade medida durante o arrasto (0..1, maior = mais recente). */
const VELOCITY_SMOOTHING = 0.35;
const GLARE_OPACITY = 1;
const GLARE_RATE = 6;
const IDLE_FADE_RATE = 3;
const RAD_TO_DEG = 180 / Math.PI;
/**
 * Folga (px) até a borda da tela que o crachá nunca ocupa: cobre o balanço sozinho, a inclinação
 * 3D e a sombra, para nada ser cortado nem criar rolagem lateral.
 */
const EDGE_MARGIN_PX = 20;

/**
 * Quanto o crachá pode balançar para cada lado sem sair da tela. Sem layout (antes de pintar ou
 * fora do navegador) fica com os limites padrão.
 */
function measureLimits(root: HTMLElement, pendulum: HTMLElement): SwingLimits {
  const rect = root.getBoundingClientRect();
  const viewportWidth = document.documentElement.clientWidth;
  if (viewportWidth === 0 || pendulum.offsetHeight === 0) return DEFAULT_LIMITS;
  return limitsFromRoom(
    rect.left - EDGE_MARGIN_PX,
    viewportWidth - rect.right - EDGE_MARGIN_PX,
    pendulum.offsetHeight,
  );
}

type DragState = {
  pointerId: number;
  startX: number;
  startY: number;
  pivotX: number;
  pivotY: number;
  startAngle: number;
  pointerStartAngle: number;
  lastAngle: number;
  lastTime: number;
  isActive: boolean;
};

type MotionState = {
  swing: SwingState;
  /** Medidos pelo espaço livre até a borda da tela (ver measureLimits). */
  limits: SwingLimits;
  time: number;
  idle: number;
  tiltX: number;
  tiltY: number;
  targetTiltX: number;
  targetTiltY: number;
  glare: number;
  targetGlare: number;
  glareX: number;
  glareY: number;
  drag: DragState | null;
  didDrag: boolean;
};

function createMotionState(): MotionState {
  return {
    swing: REST_STATE,
    limits: DEFAULT_LIMITS,
    time: 0,
    idle: 0,
    tiltX: 0,
    tiltY: 0,
    targetTiltX: 0,
    targetTiltY: 0,
    glare: 0,
    targetGlare: 0,
    glareX: 50,
    glareY: 30,
    drag: null,
    didDrag: false,
  };
}

/** Ângulo exibido: o do pêndulo mais o balanço sozinho (que some enquanto alguém arrasta). */
function displayedAngle(state: MotionState): number {
  return state.swing.angle + IDLE_AMPLITUDE_RAD * state.idle * Math.sin(state.time * IDLE_SPEED);
}

/** Converte o estado em variáveis CSS lidas pelas classes do crachá (sem re-render do React). */
function writeStyle(element: HTMLElement, state: MotionState): void {
  const twist = clamp(-state.swing.velocity * TWIST_PER_VELOCITY, -MAX_TWIST_DEG, MAX_TWIST_DEG);
  const idleTwist = IDLE_TWIST_DEG * state.idle * Math.sin(state.time * IDLE_SPEED * 0.7);
  // rotate() positivo é horário na tela, o que leva a ponta de baixo para a esquerda.
  element.style.setProperty(
    "--badge-swing",
    `${(-displayedAngle(state) * RAD_TO_DEG).toFixed(3)}deg`,
  );
  element.style.setProperty("--badge-tilt-x", `${state.tiltX.toFixed(3)}deg`);
  element.style.setProperty("--badge-tilt-y", `${(state.tiltY + twist + idleTwist).toFixed(3)}deg`);
  element.style.setProperty("--badge-glare-x", `${state.glareX.toFixed(1)}%`);
  element.style.setProperty("--badge-glare-y", `${state.glareY.toFixed(1)}%`);
  element.style.setProperty("--badge-glare-opacity", state.glare.toFixed(3));
}

function clearStyle(element: HTMLElement): void {
  for (const name of [
    "--badge-swing",
    "--badge-tilt-x",
    "--badge-tilt-y",
    "--badge-glare-x",
    "--badge-glare-y",
    "--badge-glare-opacity",
  ]) {
    element.style.removeProperty(name);
  }
}

/** Avança um quadro: pêndulo (se ninguém segura), balanço sozinho, inclinação e reflexo. */
function advance(state: MotionState, seconds: number): void {
  const isDragging = state.drag?.isActive === true;
  state.time += seconds;
  if (!isDragging) state.swing = stepSwing(state.swing, seconds, state.limits);
  state.idle = approach(state.idle, isDragging ? 0 : 1, seconds, IDLE_FADE_RATE);
  state.tiltX = approach(state.tiltX, state.targetTiltX, seconds, TILT_RATE);
  state.tiltY = approach(state.tiltY, state.targetTiltY, seconds, TILT_RATE);
  state.glare = approach(state.glare, state.targetGlare, seconds, GLARE_RATE);
}

type UseBadgeMotionOptions = {
  /** Falso com movimento reduzido: o crachá fica parado e só vira (sem animação). */
  isEnabled: boolean;
  /** Toque/clique sem arrasto no cartão. */
  onTap: () => void;
};

type BadgeMotion = {
  /** Elemento que recebe as variáveis --badge-* (o crachá inteiro). */
  rootRef: RefObject<HTMLDivElement | null>;
  /** Pino onde a fita está presa: o pivô do pêndulo. */
  pivotRef: RefObject<HTMLDivElement | null>;
  /** Parte que gira (fita + cartão): a altura dela é o comprimento do pêndulo. */
  pendulumRef: RefObject<HTMLDivElement | null>;
  /** Handlers do cartão (arrastar, inclinar, tocar). */
  cardHandlers: {
    onPointerDown: (event: PointerEvent<HTMLElement>) => void;
    onPointerMove: (event: PointerEvent<HTMLElement>) => void;
    onPointerUp: (event: PointerEvent<HTMLElement>) => void;
    onPointerCancel: (event: PointerEvent<HTMLElement>) => void;
    onPointerLeave: (event: PointerEvent<HTMLElement>) => void;
    onClick: () => void;
  };
};

/**
 * Movimento do crachá pendurado: balança sozinho, inclina seguindo o ponteiro, pode ser
 * arrastado (e volta com efeito de mola) e vira com um toque. O loop só roda com o crachá na
 * tela, a aba visível e sem preferência por movimento reduzido.
 */
export function useBadgeMotion({ isEnabled, onTap }: UseBadgeMotionOptions): BadgeMotion {
  const rootRef = useRef<HTMLDivElement>(null);
  const pivotRef = useRef<HTMLDivElement>(null);
  const pendulumRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef<MotionState>(createMotionState());
  const isInView = useInView(rootRef);
  const isPageVisible = usePageVisibility();
  const isRunning = isEnabled && isInView && isPageVisible;

  const updateLimits = useCallback(() => {
    const root = rootRef.current;
    const pendulum = pendulumRef.current;
    if (root && pendulum) stateRef.current.limits = measureLimits(root, pendulum);
  }, []);

  // Remede o espaço quando a tela muda de tamanho (girar o celular, redimensionar a janela).
  useEffect(() => {
    if (!isEnabled) return;
    updateLimits();
    window.addEventListener("resize", updateLimits);
    return () => window.removeEventListener("resize", updateLimits);
  }, [isEnabled, updateLimits]);

  useEffect(() => {
    const element = rootRef.current;
    if (!element) return;
    if (!isEnabled) {
      stateRef.current = createMotionState();
      clearStyle(element);
    }
  }, [isEnabled]);

  useEffect(() => {
    const element = rootRef.current;
    if (!isRunning || !element) return;

    let frame = 0;
    let lastTime: number | null = null;
    const handleFrame = (now: number) => {
      const seconds = lastTime === null ? 0 : (now - lastTime) / 1000;
      lastTime = now;
      advance(stateRef.current, seconds);
      writeStyle(element, stateRef.current);
      frame = requestAnimationFrame(handleFrame);
    };
    frame = requestAnimationFrame(handleFrame);
    return () => cancelAnimationFrame(frame);
  }, [isRunning]);

  const updatePointerTargets = useCallback((event: PointerEvent<HTMLElement>) => {
    const state = stateRef.current;
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const relativeX = (event.clientX - rect.left) / rect.width;
    const relativeY = (event.clientY - rect.top) / rect.height;
    const tilt = tiltFromPointer(relativeX, relativeY, MAX_TILT_DEG);
    state.targetTiltX = tilt.x;
    state.targetTiltY = tilt.y;
    state.glareX = clamp(relativeX, 0, 1) * 100;
    state.glareY = clamp(relativeY, 0, 1) * 100;
    state.targetGlare = GLARE_OPACITY;
  }, []);

  const resetPointerTargets = useCallback(() => {
    const state = stateRef.current;
    state.targetTiltX = 0;
    state.targetTiltY = 0;
    state.targetGlare = 0;
  }, []);

  const handlePointerDown = useCallback(
    (event: PointerEvent<HTMLElement>) => {
      const pivot = pivotRef.current;
      if (!isEnabled || event.button !== 0 || !pivot) return;
      const pivotRect = pivot.getBoundingClientRect();
      const pivotX = pivotRect.left + pivotRect.width / 2;
      const pivotY = pivotRect.top + pivotRect.height / 2;
      updateLimits();
      const state = stateRef.current;
      const startAngle = displayedAngle(state);
      state.didDrag = false;
      state.drag = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        pivotX,
        pivotY,
        startAngle,
        pointerStartAngle: angleFromPivot(pivotX, pivotY, event.clientX, event.clientY),
        lastAngle: startAngle,
        lastTime: event.timeStamp,
        isActive: false,
      };
      // Segue o arrasto mesmo fora do cartão. Falha se o ponteiro já foi solto; aí só não captura.
      try {
        event.currentTarget.setPointerCapture(event.pointerId);
      } catch {
        // Sem captura o arrasto ainda funciona enquanto o ponteiro estiver sobre o cartão.
      }
    },
    [isEnabled, updateLimits],
  );

  const handlePointerMove = useCallback(
    (event: PointerEvent<HTMLElement>) => {
      if (!isEnabled) return;
      const state = stateRef.current;
      const drag = state.drag;
      if (event.pointerType !== "touch" || drag) updatePointerTargets(event);
      if (!drag || drag.pointerId !== event.pointerId) return;

      if (!drag.isActive) {
        const distance = Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY);
        if (distance < DRAG_THRESHOLD_PX) return;
        drag.isActive = true;
        state.didDrag = true;
        // Começa do ângulo exibido (com o balanço sozinho) para não dar tranco.
        state.swing = { angle: drag.startAngle, velocity: 0 };
        state.idle = 0;
      }

      const angle = dragAngle(
        drag.startAngle,
        drag.pointerStartAngle,
        angleFromPivot(drag.pivotX, drag.pivotY, event.clientX, event.clientY),
        state.limits,
      );
      const seconds = (event.timeStamp - drag.lastTime) / 1000;
      const measured = seconds > 0 ? (angle - drag.lastAngle) / seconds : state.swing.velocity;
      state.swing = {
        angle,
        velocity: state.swing.velocity + (measured - state.swing.velocity) * VELOCITY_SMOOTHING,
      };
      drag.lastAngle = angle;
      drag.lastTime = event.timeStamp;
    },
    [isEnabled, updatePointerTargets],
  );

  /** Solta o crachá: ele segue com a velocidade do arrasto e a mola o traz de volta. */
  const handlePointerUp = useCallback(
    (event: PointerEvent<HTMLElement>) => {
      const state = stateRef.current;
      if (state.drag?.pointerId !== event.pointerId) return;
      state.drag = null;
      if (event.pointerType === "touch") resetPointerTargets();
    },
    [resetPointerTargets],
  );

  const handlePointerLeave = useCallback(() => {
    if (!stateRef.current.drag) resetPointerTargets();
  }, [resetPointerTargets]);

  /** O clique que encerra um arrasto não vira o crachá. */
  const handleClick = useCallback(() => {
    const state = stateRef.current;
    if (state.didDrag) {
      state.didDrag = false;
      return;
    }
    onTap();
  }, [onTap]);

  return {
    rootRef,
    pivotRef,
    pendulumRef,
    cardHandlers: {
      onPointerDown: handlePointerDown,
      onPointerMove: handlePointerMove,
      onPointerUp: handlePointerUp,
      onPointerCancel: handlePointerUp,
      onPointerLeave: handlePointerLeave,
      onClick: handleClick,
    },
  };
}
