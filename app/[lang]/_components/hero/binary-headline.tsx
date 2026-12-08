"use client";

import { Fragment, useEffect, useRef } from "react";

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { runBinaryWave } from "@/lib/binary-wave";
import { cn } from "@/lib/utils";

type BinaryHeadlineProps = {
  /** Frase exibida. O componente é decorativo (aria-hidden): o h1 deve conter o texto em sr-only. */
  text: string;
  className?: string;
};

/**
 * Frase do hero com a "onda binária" de entrada. Cada caractere ocupa a largura do glifo real,
 * então trocar por 0/1 não move o layout. Com movimento reduzido, nada anima.
 */
export function BinaryHeadline({ text, className }: BinaryHeadlineProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    if (prefersReducedMotion || !container) return;
    const characters = Array.from(container.querySelectorAll<HTMLElement>("[data-char]"));
    return runBinaryWave(characters);
  }, [prefersReducedMotion]);

  const words = text.split(" ");

  return (
    <span ref={containerRef} aria-hidden="true" data-testid="binary-headline" className={className}>
      {words.map((word, wordIndex) => (
        <Fragment key={`${word}-${wordIndex}`}>
          <span className="inline-block whitespace-nowrap">
            {Array.from(word).map((character, characterIndex) => (
              <span
                key={characterIndex}
                data-char=""
                className={cn(
                  "relative inline-block",
                  "data-bit:text-transparent",
                  "after:absolute after:inset-0 after:text-center after:text-glow after:content-[attr(data-bit)]",
                )}
              >
                {character}
              </span>
            ))}
          </span>
          {wordIndex < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}
