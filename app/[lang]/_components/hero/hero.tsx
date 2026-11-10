import type { Dictionary } from "@/content/schema";

import { SECTION_IDS } from "../nav-items";
import { BinaryHeadline } from "./binary-headline";
import { HeroScene } from "./hero-scene";
import { ScrollCue } from "./scroll-cue";

type HeroProps = {
  hero: Dictionary["hero"];
};

const HEADING_ID = "inicio-titulo";

/**
 * Primeira tela: planeta binário girando, frase de efeito e CTAs.
 * A seção é sempre escura (é "espaço"), por isso aplica a classe `dark` localmente.
 * O texto é Server Component; só a cena e a onda do título rodam no cliente.
 */
export function Hero({ hero }: HeroProps) {
  return (
    <section
      id={SECTION_IDS.hero}
      aria-labelledby={HEADING_ID}
      className="dark relative isolate flex min-h-[calc(100svh-var(--spacing-header))] flex-col overflow-hidden bg-background text-foreground"
    >
      <HeroScene
        description={hero.sceneDescription}
        pauseLabel={hero.pauseAnimation}
        playLabel={hero.playAnimation}
      />

      <div className="relative mx-auto flex w-full max-w-page flex-1 flex-col items-center px-4 pt-12 pb-32 text-center sm:px-6 sm:pt-20 md:justify-center md:pt-12 lg:px-8">
        <div className="relative flex flex-col items-center">
          <div
            aria-hidden="true"
            className="absolute -inset-x-10 -inset-y-14 -z-10 bg-hero-scrim"
          />

          <h1 id={HEADING_ID} className="flex flex-col items-center">
            <span className="text-sm font-semibold text-brand sm:text-base">{hero.eyebrow}</span>
            <span className="sr-only">{hero.headline}</span>
            <BinaryHeadline
              text={hero.headline}
              className="mt-5 block max-w-headline text-hero font-extrabold text-balance text-foreground"
            />
          </h1>

          <div className="flex flex-col items-center motion-safe:animate-rise-in">
            <p className="mt-6 max-w-copy text-base text-pretty text-foreground/85 text-halo sm:text-lg">
              {hero.subtitle}
            </p>

            <div className="mt-9 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center">
              <a
                href={`#${SECTION_IDS.projects}`}
                className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-7 text-base font-semibold text-primary-foreground shadow-glow transition-colors hover:bg-primary-hover"
              >
                {hero.primaryCta}
              </a>
              <a
                href={`#${SECTION_IDS.contact}`}
                className="inline-flex h-12 items-center justify-center rounded-md border border-border bg-secondary px-7 text-base font-semibold text-secondary-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                {hero.secondaryCta}
              </a>
            </div>
          </div>
        </div>
      </div>

      <ScrollCue href={`#${SECTION_IDS.about}`} label={hero.scrollCue} />
    </section>
  );
}
