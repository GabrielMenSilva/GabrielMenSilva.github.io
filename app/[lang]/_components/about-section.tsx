import { Download } from "lucide-react";

import type { Dictionary } from "@/content/schema";
import { PROFILE } from "@/content/profile";
import { toPublishableText } from "@/lib/fill-marker";
import { withBasePath } from "@/lib/paths";

import { AboutFacts } from "./about/about-facts";
import { IdBadge } from "./about/id-badge";
import { LinkedInCta } from "./about/linkedin-cta";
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
    // Sem defer-render: content-visibility cortaria o crachá quando ele balança para fora da seção.
    <Section id={SECTION_IDS.about} title={about.title} hasOwnHeading isRenderDeferred={false}>
      <div className="grid gap-10 md:grid-cols-12 md:gap-x-12 md:gap-y-10 lg:gap-x-16">
        <SectionHeading
          sectionId={SECTION_IDS.about}
          title={about.title}
          className="md:col-span-7 md:col-start-6 md:row-start-1"
        />

        <div className="md:col-span-5 md:col-start-1 md:row-span-2 md:row-start-1">
          <IdBadge photoAlt={about.photoAlt} facts={badgeFacts} badge={about.badge} />
        </div>

        <div className="max-w-copy md:col-span-7 md:col-start-6">
          {/* Texto em tamanho de abertura: é a apresentação, lida antes de qualquer detalhe. */}
          <div className="space-y-5">
            {about.paragraphs
              .flatMap((paragraph) => {
                const text = toPublishableText(paragraph);
                return text === null ? [] : [text];
              })
              .map((paragraph) => (
                <p key={paragraph} className="animate-reveal text-lead text-pretty">
                  <FillText text={paragraph} />
                </p>
              ))}
          </div>

          <div className="mt-10">
            <AboutFacts facts={about.facts} />
          </div>

          <div className="mt-10 flex animate-reveal flex-col gap-4 sm:flex-row sm:items-center">
            <LinkedInCta label={about.linkedinCta} opensInNewTab={opensInNewTab} />
            {hasResume ? (
              <a
                href={withBasePath(PROFILE.resumePath)}
                download={PROFILE.resumeDownloadName}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-md border border-border bg-secondary px-6 font-semibold text-secondary-foreground transition-colors outline-none hover:border-violet-light hover:bg-button-secondary-hover focus-visible:ring-2 focus-visible:ring-glow"
              >
                <Download className="size-4" aria-hidden="true" />
                {about.resumeCta}
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </Section>
  );
}
