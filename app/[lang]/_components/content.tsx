import type { Dictionary } from "@/content/schema";
import type { Locale } from "@/lib/i18n";

import { AboutSection } from "./about-section";
import { Hero } from "./hero/hero";
import { SECTION_IDS } from "./nav-items";
import { Section } from "./section";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { SkillsSection } from "./skills/skills-section";

const MAIN_ID = "conteudo";

type ContentProps = {
  locale: Locale;
  dictionary: Dictionary;
};

/**
 * Composição da página: navbar, seções na ordem do plano e rodapé.
 * Etapa A pronta (Sobre e Habilidades); Projetos e Contato ainda são cascas (etapas B e C).
 */
export function Content({ locale, dictionary }: ContentProps) {
  const { ui } = dictionary;

  return (
    <>
      <a
        href={`#${MAIN_ID}`}
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-3 focus:font-semibold focus:text-primary-foreground"
      >
        {ui.skipToContent}
      </a>

      <SiteHeader locale={locale} ui={ui} />

      <main id={MAIN_ID} tabIndex={-1} className="outline-none">
        <Hero hero={dictionary.hero} />
        <AboutSection about={dictionary.about} opensInNewTab={ui.opensInNewTab} />
        <SkillsSection
          technologies={dictionary.technologies}
          knowledge={dictionary.knowledge}
          softSkills={dictionary.softSkills}
        />
        <Section
          id={SECTION_IDS.projects}
          title={dictionary.projects.title}
          intro={dictionary.projects.intro}
        >
          {null}
        </Section>
        <Section id={SECTION_IDS.contact} title={dictionary.contact.title}>
          {null}
        </Section>
      </main>

      <SiteFooter footer={dictionary.footer} ui={ui} />
    </>
  );
}
