import type { Dictionary } from "@/content/schema";
import { toPublishableText } from "@/lib/fill-marker";

import { ExternalLink } from "./external-link";
import { FillText } from "./fill-text";
import { SECTION_IDS } from "./nav-items";
import { Section, SectionHeading } from "./section";

type JourneySectionProps = {
  journey: Dictionary["journey"];
  opensInNewTab: string;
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
 * Trajetória como lista em duas colunas: o título fica à esquerda (fixo durante a rolagem em
 * telas largas) e cada item mostra o período, o cargo, a organização e o que fiz.
 */
export function JourneySection({ journey, opensInNewTab }: JourneySectionProps) {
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

        <ol className="divide-y divide-border border-y border-border lg:col-span-8">
          {items.map((item) => (
            <li key={item.id} className="grid gap-2 py-6 sm:grid-cols-4 sm:gap-6">
              <p className="text-label font-semibold text-muted-foreground sm:pt-1">
                <FillText text={item.period} />
              </p>
              <div className="sm:col-span-3">
                <h3 className="text-lead font-bold text-balance">{item.title}</h3>
                <p className="mt-1 text-muted-foreground">{item.organization}</p>
                {item.highlights.length > 0 ? (
                  <ul className="mt-3 list-disc space-y-1 pl-5 marker:text-border">
                    {item.highlights.map((highlight) => (
                      <li key={highlight} className="text-pretty">
                        <FillText text={highlight} />
                      </li>
                    ))}
                  </ul>
                ) : null}
                {item.link ? (
                  <ExternalLink
                    href={item.link.href}
                    opensInNewTab={opensInNewTab}
                    className="mt-2"
                  >
                    {item.link.label}
                  </ExternalLink>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
