"use client";

import { Pause, Play } from "lucide-react";
import dynamic from "next/dynamic";
import { useState } from "react";

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

/** O renderer do globo só é baixado no navegador, depois do primeiro paint do texto. */
const GlobeCanvas = dynamic(() => import("./globe-canvas"), { ssr: false });

type HeroSceneProps = {
  /** Descrição da cena para leitores de tela. */
  description: string;
  pauseLabel: string;
  playLabel: string;
};

/**
 * Fundo animado do hero (planeta binário + estrelas) e o botão de pausa exigido pelo WCAG 2.2.2.
 * Com movimento reduzido mostra um quadro estático e esconde o botão (não há o que pausar).
 */
export function HeroScene({ description, pauseLabel, playLabel }: HeroSceneProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [isPaused, setIsPaused] = useState(false);

  function handleTogglePause() {
    setIsPaused((current) => !current);
  }

  const toggleLabel = isPaused ? playLabel : pauseLabel;

  return (
    <>
      <div role="img" aria-label={description} className="absolute inset-0 -z-10 overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 bg-nebula" />
        <GlobeCanvas prefersReducedMotion={prefersReducedMotion} isPaused={isPaused} />
      </div>

      {prefersReducedMotion ? null : (
        <button
          type="button"
          onClick={handleTogglePause}
          aria-pressed={isPaused}
          aria-label={toggleLabel}
          title={toggleLabel}
          className="absolute right-4 bottom-safe z-20 flex size-11 items-center justify-center rounded-md border border-border bg-secondary text-secondary-foreground transition-colors hover:bg-accent hover:text-accent-foreground sm:right-6"
        >
          {isPaused ? (
            <Play className="size-4" aria-hidden="true" />
          ) : (
            <Pause className="size-4" aria-hidden="true" />
          )}
        </button>
      )}
    </>
  );
}
