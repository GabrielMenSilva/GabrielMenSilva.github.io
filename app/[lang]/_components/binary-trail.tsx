"use client";

import { useEffect, useRef } from "react";

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

/** Só aparece com mouse (ponteiro preciso); no toque não há cursor para seguir. */
const FINE_POINTER_QUERY = "(pointer: fine)";
/** Distância (px) que o mouse anda entre um dígito e o próximo. */
const SPAWN_DISTANCE = 14;
/** Quanto tempo (ms) cada dígito leva para sumir. */
const DIGIT_LIFETIME = 900;
/** Teto de dígitos na tela ao mesmo tempo (mouse muito rápido não enche a tela). */
const MAX_DIGITS = 48;
/** Tamanho da fonte (px) do menor e do maior dígito. */
const MIN_FONT_SIZE = 11;
const MAX_FONT_SIZE = 17;
/** Queda (px por ms) e deriva lateral máxima de cada dígito. */
const FALL_SPEED = 0.035;
const MAX_DRIFT = 0.012;
/** Cores de reserva, caso as variáveis do tema não estejam disponíveis. */
const FALLBACK_COLOR = "#a855f7";
const FALLBACK_FONT = "ui-monospace, monospace";

type Digit = {
  char: "0" | "1";
  x: number;
  y: number;
  drift: number;
  size: number;
  bornAt: number;
};

function themeValue(name: string, fallback: string): string {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
}

function randomBetween(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

/**
 * Rastro de 0s e 1s que segue o mouse e cai sumindo, como bits soltos pelo cursor.
 * Um único <canvas> fixo, decorativo e sem cliques; a animação só roda enquanto há dígitos.
 * Desligado no toque e com movimento reduzido.
 */
export function BinaryTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || isReducedMotion) return;
    if (!window.matchMedia(FINE_POINTER_QUERY).matches) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const color = themeValue("--color-violet-light", FALLBACK_COLOR);
    const font = themeValue("--font-mono", FALLBACK_FONT);
    const digits: Digit[] = [];
    let lastSpawn: { x: number; y: number } | null = null;
    let frameId = 0;

    function handleResize() {
      if (!canvas || !context) return;
      const ratio = window.devicePixelRatio || 1;
      canvas.width = Math.round(window.innerWidth * ratio);
      canvas.height = Math.round(window.innerHeight * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    }

    function draw(now: number) {
      if (!context) return;
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
      context.fillStyle = color;
      context.textAlign = "center";
      context.textBaseline = "middle";

      for (let index = digits.length - 1; index >= 0; index -= 1) {
        const digit = digits[index];
        const age = now - digit.bornAt;
        if (age >= DIGIT_LIFETIME) {
          digits.splice(index, 1);
          continue;
        }
        context.globalAlpha = 1 - age / DIGIT_LIFETIME;
        context.font = `500 ${digit.size}px ${font}`;
        context.fillText(digit.char, digit.x + digit.drift * age, digit.y + FALL_SPEED * age);
      }
      context.globalAlpha = 1;

      frameId = digits.length > 0 ? requestAnimationFrame(draw) : 0;
    }

    function handlePointerMove(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      const { clientX: x, clientY: y } = event;
      if (lastSpawn && Math.hypot(x - lastSpawn.x, y - lastSpawn.y) < SPAWN_DISTANCE) return;
      lastSpawn = { x, y };

      if (digits.length >= MAX_DIGITS) digits.shift();
      digits.push({
        char: Math.random() < 0.5 ? "0" : "1",
        x,
        y,
        drift: randomBetween(-MAX_DRIFT, MAX_DRIFT),
        size: Math.round(randomBetween(MIN_FONT_SIZE, MAX_FONT_SIZE)),
        bornAt: performance.now(),
      });
      if (!frameId) frameId = requestAnimationFrame(draw);
    }

    handleResize();
    window.addEventListener("resize", handleResize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", handlePointerMove);
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [isReducedMotion]);

  if (isReducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-70 size-full"
    />
  );
}
