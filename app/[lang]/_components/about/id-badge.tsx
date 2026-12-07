"use client";

import { RotateCcw } from "lucide-react";
import { useCallback, useState } from "react";

import type { Dictionary } from "@/content/schema";
import { PROFILE } from "@/content/profile";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

import { BadgeBack, BadgeFront, type BadgeFact } from "./badge-faces";
import { useBadgeMotion } from "./use-badge-motion";

/** Texto repetido na fita (decorativo). */
const STRAP_TEXT = `${PROFILE.shortName} · </> · `.repeat(4);

type IdBadgeProps = {
  photoAlt: string;
  /** Fatos do verso, já sem marcadores (ver BadgeFact). */
  facts: BadgeFact[];
  badge: Dictionary["about"]["badge"];
};

/**
 * Crachá 3D pendurado numa fita: balança sozinho, inclina seguindo o ponteiro, pode ser
 * arrastado e vira (no cartão ou no botão abaixo, que é o caminho por teclado). Com movimento
 * reduzido ele fica parado e vira sem animação. Sempre escuro, como o hero.
 */
export function IdBadge({ photoAlt, facts, badge }: IdBadgeProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();
  const handleFlip = useCallback(() => setIsFlipped((flipped) => !flipped), []);
  const { rootRef, pivotRef, pendulumRef, cardHandlers } = useBadgeMotion({
    isEnabled: !prefersReducedMotion,
    onTap: handleFlip,
  });

  return (
    <div
      ref={rootRef}
      className="mx-auto flex w-56 flex-col items-center sm:w-60 md:w-full md:max-w-60 lg:max-w-64 xl:max-w-72"
    >
      <div
        aria-hidden="true"
        ref={pivotRef}
        className="dark relative z-20 size-4 rounded-full bg-linear-to-b from-badge-clip to-badge-clip-shade shadow-soft"
      />

      <div
        ref={pendulumRef}
        className="dark -mt-2 flex w-full origin-top rotate-(--badge-swing) flex-col items-center perspective-midrange"
      >
        {/* Fita: duas bordas claras e o nome repetido na vertical. */}
        <div
          aria-hidden="true"
          className="h-20 w-8 overflow-hidden border-x border-glow/40 bg-primary sm:h-24 md:h-28"
        >
          <p className="mx-auto py-2 font-mono text-micro tracking-[0.25em] whitespace-nowrap text-primary-foreground/70 uppercase [writing-mode:vertical-rl]">
            {STRAP_TEXT}
          </p>
        </div>
        {/* Clipe metálico que prende a fita na fenda do cartão. */}
        <div
          aria-hidden="true"
          className="relative z-10 -mb-5 h-8 w-14 rounded-sm bg-linear-to-b from-badge-clip to-badge-clip-shade shadow-soft"
        >
          <div className="mx-auto mt-5 h-1 w-8 rounded-full bg-badge-clip-shade" />
        </div>

        <div
          {...cardHandlers}
          className="relative w-full rotate-x-(--badge-tilt-x) rotate-y-(--badge-tilt-y) cursor-grab touch-pan-y select-none transform-3d active:cursor-grabbing motion-reduce:cursor-pointer"
        >
          <div
            className={cn(
              "relative transition-transform duration-700 ease-button transform-3d motion-reduce:transition-none",
              isFlipped && "rotate-y-180",
            )}
          >
            <BadgeFront photoAlt={photoAlt} role={badge.role} />
            <BadgeBack facts={facts} />
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
        <button
          type="button"
          aria-pressed={isFlipped}
          onClick={handleFlip}
          className="inline-flex h-11 items-center gap-2 rounded-md border border-border bg-secondary px-4 text-label font-semibold text-secondary-foreground transition-colors outline-none hover:border-glow focus-visible:ring-2 focus-visible:ring-glow"
        >
          <RotateCcw className="size-4" aria-hidden="true" />
          {badge.flip}
        </button>
        <p className="text-label text-muted-foreground motion-reduce:hidden">{badge.hint}</p>
      </div>
    </div>
  );
}
