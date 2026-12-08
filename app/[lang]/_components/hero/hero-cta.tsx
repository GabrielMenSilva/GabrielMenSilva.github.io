"use client";

import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";

import { cn } from "@/lib/utils";

type HeroCtaProps = {
  /** Âncora interna (ex.: "#projetos"). */
  href: string;
  /** primary: roxo com sombra e brilho; secondary: escuro com borda, fica roxo no hover. */
  variant: "primary" | "secondary";
  children: ReactNode;
};

/** Deslocamento máximo do efeito magnético, em px, quando o cursor está na borda do botão. */
const MAGNET_MAX_OFFSET_PX = 6;
const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

/**
 * Movimento só com `motion-safe:` (some com prefers-reduced-motion, sobra a troca de cor):
 * hover e foco de teclado sobem 2px e crescem 3%; o clique afunda (volta a 0 e 98%).
 */
const BASE_CLASSES = cn(
  "relative isolate inline-flex h-12 w-full items-center justify-center overflow-hidden rounded-md px-7 text-base font-semibold sm:w-auto",
  "outline-none focus-visible:ring-2 focus-visible:ring-glow focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  "transition-[translate,scale,background-color,border-color,color] duration-200 ease-button",
  "motion-safe:hover:-translate-y-0.5 motion-safe:hover:scale-103",
  "motion-safe:focus-visible:-translate-y-0.5 motion-safe:focus-visible:scale-103",
  "motion-safe:active:translate-y-0 motion-safe:active:scale-98",
);

const VARIANT_CLASSES = {
  /** Brilho: faixa clara (::before) que atravessa uma vez a cada hover/foco. */
  primary: cn(
    "bg-primary text-primary-foreground shadow-glow hover:bg-primary-hover focus-visible:bg-primary-hover",
    "before:pointer-events-none before:absolute before:inset-y-0 before:left-0 before:w-1/2 before:opacity-0",
    "before:bg-linear-to-r before:from-transparent before:via-button-shine before:to-transparent",
    "motion-safe:hover:before:animate-button-shine motion-safe:hover:before:opacity-100",
    "motion-safe:focus-visible:before:animate-button-shine motion-safe:focus-visible:before:opacity-100",
  ),
  secondary: cn(
    "border border-border bg-secondary text-secondary-foreground",
    "hover:border-violet-light hover:bg-button-secondary-hover",
    "focus-visible:border-violet-light focus-visible:bg-button-secondary-hover",
  ),
} as const;

/**
 * Botão do hero (link de âncora) com animação de hover/foco e, só com mouse e sem
 * movimento reduzido, um leve efeito magnético: o botão segue o cursor até 6px e volta ao
 * centro ao sair. O deslocamento vai em variáveis CSS (--magnet-x/-y) lidas pelo Tailwind.
 */
export function HeroCta({ href, variant, children }: HeroCtaProps) {
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const finePointerRef = useRef<MediaQueryList | null>(null);
  const reducedMotionRef = useRef<MediaQueryList | null>(null);

  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    finePointerRef.current = window.matchMedia(FINE_POINTER_QUERY);
    reducedMotionRef.current = window.matchMedia(REDUCED_MOTION_QUERY);
  }, []);

  function isMagnetic(): boolean {
    return Boolean(finePointerRef.current?.matches) && !reducedMotionRef.current?.matches;
  }

  function handleMouseMove(event: MouseEvent<HTMLSpanElement>) {
    const wrapper = wrapperRef.current;
    if (!wrapper || !isMagnetic()) return;
    const rect = wrapper.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const halfWidth = rect.width / 2;
    const halfHeight = rect.height / 2;
    const ratioX = (event.clientX - (rect.left + halfWidth)) / halfWidth;
    const ratioY = (event.clientY - (rect.top + halfHeight)) / halfHeight;
    const clamp = (ratio: number) => Math.max(-1, Math.min(1, ratio)) * MAGNET_MAX_OFFSET_PX;

    wrapper.style.setProperty("--magnet-x", `${clamp(ratioX).toFixed(2)}px`);
    wrapper.style.setProperty("--magnet-y", `${clamp(ratioY).toFixed(2)}px`);
  }

  function handleMouseLeave() {
    wrapperRef.current?.style.removeProperty("--magnet-x");
    wrapperRef.current?.style.removeProperty("--magnet-y");
  }

  return (
    <span
      ref={wrapperRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="flex w-full translate-x-(--magnet-x) translate-y-(--magnet-y) transition-[translate] duration-200 ease-button sm:inline-flex sm:w-auto"
    >
      <a href={href} className={cn(BASE_CLASSES, VARIANT_CLASSES[variant])}>
        <span className="relative">{children}</span>
      </a>
    </span>
  );
}
