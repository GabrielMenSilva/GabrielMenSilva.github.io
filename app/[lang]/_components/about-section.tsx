import { Download } from "lucide-react";

import type { Dictionary } from "@/content/schema";
import { PROFILE } from "@/content/profile";
import { toPublishableText } from "@/lib/fill-marker";
import { withBasePath } from "@/lib/paths";

import { IdBadge } from "./about/id-badge";
import { LinkedInIcon } from "./brand-icons";
import { FillText } from "./fill-text";
import { SECTION_IDS } from "./nav-items";
import { Section, SectionHeading } from "./section";

type AboutSectionProps = {
  about: Dictionary["about"];
  /** Sufixo lido por leitores de tela em links que abrem nova aba. */
  opensInNewTab: string;
  /** Se o PDF do currículo existe (ver lib/resume.ts). */
  hasResume: boolean;
};

/**
 * Sobre mim: crachá 3D com a foto à esquerda (5 colunas); título, texto em primeira pessoa e
 * fatos à direita (7 colunas). No celular a ordem é título, crachá e texto. Os fatos são um <dl>.
 */
export function AboutSection({ about, opensInNewTab, hasResume }: AboutSectionProps) {
  // O crachá é client: os fatos vão limpos daqui para o código dos marcadores ficar no servidor.
  const badgeFacts = about.facts.flatMap((fact) => {
    const value = toPublishableText(fact.value);
    return value === null ? [] : [{ label: fact.label, value }];
  });

  return (
    <Section id={SECTION_IDS.about} title={about.title} hasOwnHeading>
      <div className="grid gap-10 md:grid-cols-12 md:gap-x-12 md:gap-y-10 lg:gap-x-16">
        <SectionHeading
          sectionId={SECTION_IDS.about}
          title={about.title}
          className="md:col-span-7 md:col-start-6 md:row-start-1"
        />

        <div className="md:col-span-5 md:col-start-1 md:row-span-2 md:row-start-1">
          <IdBadge photoAlt={about.photoAlt} facts={badgeFacts} badge={about.badge} />
        </div>

        <div className="md:col-span-7 md:col-start-6">
          <div className="max-w-copy space-y-5">
            {about.paragraphs
              .flatMap((paragraph) => {
                const text = toPublishableText(paragraph);
                return text === null ? [] : [text];
              })
              .map((paragraph) => (
                <p key={paragraph} className="text-body text-pretty">
                  <FillText text={paragraph} />
                </p>
              ))}
          </div>

          <dl className="mt-10 max-w-copy divide-y divide-border border-y border-border">
            {about.facts.map((fact) => (
              <div
                key={fact.label}
                className="grid gap-1 py-4 sm:grid-cols-4 sm:items-baseline sm:gap-6"
              >
                <dt className="text-label font-semibold text-muted-foreground font-stretch-semi-condensed">
                  {fact.label}
                </dt>
                <dd className="font-semibold sm:col-span-3">
                  <FillText text={fact.value} />
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            {hasResume ? (
              <a
                href={withBasePath(PROFILE.resumePath)}
                download={PROFILE.resumeDownloadName}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-primary px-6 font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
              >
                <Download className="size-4" aria-hidden="true" />
                {about.resumeCta}
              </a>
            ) : null}
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-md border border-border bg-secondary px-6 font-semibold text-secondary-foreground transition-colors hover:border-glow"
            >
              <LinkedInIcon className="size-4" />
              {about.linkedinCta}
              <span className="sr-only"> {opensInNewTab}</span>
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}
