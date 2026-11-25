import { Download } from "lucide-react";
import Image from "next/image";

import type { Dictionary } from "@/content/schema";
import { PROFILE } from "@/content/profile";
import { toPublishableText } from "@/lib/fill-marker";
import { withBasePath } from "@/lib/paths";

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

/** Larguras em que a foto aparece, para o navegador escolher o tamanho certo. */
const PHOTO_SIZES = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw";

/**
 * Sobre mim: foto à esquerda (5 colunas); título, texto em primeira pessoa e fatos à direita
 * (7 colunas). No celular a ordem é título, foto e texto. Os fatos são um <dl> (rótulo → valor).
 */
export function AboutSection({ about, opensInNewTab, hasResume }: AboutSectionProps) {
  return (
    <Section id={SECTION_IDS.about} title={about.title} hasOwnHeading>
      <div className="grid gap-10 md:grid-cols-12 md:gap-x-12 md:gap-y-10 lg:gap-x-16">
        <SectionHeading
          sectionId={SECTION_IDS.about}
          title={about.title}
          className="md:col-span-7 md:col-start-6 md:row-start-1"
        />

        <div className="md:col-span-5 md:col-start-1 md:row-span-2 md:row-start-1">
          <Image
            src={withBasePath(PROFILE.photo.src)}
            alt={about.photoAlt}
            width={PROFILE.photo.width}
            height={PROFILE.photo.height}
            sizes={PHOTO_SIZES}
            className="aspect-4/5 w-48 rounded-lg object-cover sm:w-64 md:w-full"
          />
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
