import type { Dictionary } from "@/content/schema";
import { toPublishableText } from "@/lib/fill-marker";

import { FillText } from "./fill-text";
import { SECTION_IDS } from "./nav-items";
import { Section, SectionHeading } from "./section";

type JourneySectionProps = {
  journey: Dictionary["journey"];
};

type JourneyItem = Dictionary["journey"]["items"][number];

/**
 * Em produção, um item sem data confirmada sai da linha do tempo (sem período ele não tem
 * lugar nela) e os destaques perdem o marcador. Em dev tudo aparece.
 */
function toPublishableItems(items: JourneyItem[]): JourneyItem[] {
  return items.flatMap((item) => {
    const period = toPublishableText(item.period);
    if (period === null) return [];
    const highlights = item.highlights.flatMap((highlight) => {
      const text = toPublishableText(highlight);
      return text === null ? [] : [text];
    });
    return [{ ...item, period, highlights }];
  });
}

/**
 * Trajetória de trabalho como linha do tempo: o título fica à esquerda (fixo durante a rolagem
 * em telas largas) e, à direita, uma linha vertical com um marcador por experiência.
 * Animações ligadas à rolagem, só em CSS: a linha violeta se desenha, cada marcador acende e
 * cada item sobe ao entrar na tela. Sem suporte ou com movimento reduzido, tudo já aparece.
 */
export function JourneySection({ journey }: JourneySectionProps) {
  const items = toPublishableItems(journey.items);

  return (
    <Section id={SECTION_IDS.journey} title={journey.title} hasOwnHeading>
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <SectionHeading
          sectionId={SECTION_IDS.journey}
          title={journey.title}
          intro={journey.intro}
          className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start"
        />

        <ol className="relative space-y-12 pl-10 lg:col-span-8">
          {/* Trilho apagado e, por cima, a linha que se desenha com a rolagem. */}
          <span
            aria-hidden="true"
            className="absolute inset-y-2 left-2 w-0.5 -translate-x-1/2 rounded-full bg-border"
          />
          <span
            aria-hidden="true"
            className="absolute inset-y-2 left-2 w-0.5 origin-top -translate-x-1/2 animate-timeline-draw rounded-full bg-linear-to-b from-violet-light via-brand to-violet-light/20"
          />

          {items.map((item) => (
            <li key={item.id} className="relative animate-reveal">
              <span
                aria-hidden="true"
                className="absolute top-1.5 -left-10 size-4 animate-timeline-dot rounded-full border-2 border-violet-light bg-background"
              />
              <p className="text-label font-semibold text-brand">
                <FillText text={item.period} />
              </p>
              <h3 className="mt-1 text-lead font-bold text-balance">{item.title}</h3>
              <p className="mt-1 text-muted-foreground">{item.organization}</p>
              {item.highlights.length > 0 ? (
                <ul className="mt-3 space-y-1.5">
                  {item.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="relative pl-4 text-pretty before:absolute before:top-[0.7em] before:left-0 before:size-1.5 before:rounded-full before:bg-violet-light/70"
                    >
                      <FillText text={highlight} />
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
