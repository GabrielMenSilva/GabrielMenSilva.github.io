import type { Dictionary } from "@/content/schema";
import type { Locale } from "@/lib/i18n";
import { HAS_RESUME } from "@/lib/resume";

import { AboutSection } from "./about-section";
import { ContactSection } from "./contact-section";
import { Hero } from "./hero/hero";
import { JourneySection } from "./journey-section";
import { ProjectsSection } from "./projects/projects-section";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { SkillsSection } from "./skills/skills-section";

const MAIN_ID = "conteudo";

type ContentProps = {
  locale: Locale;
  dictionary: Dictionary;
};

/** Composição da página: navbar, seções na ordem de leitura e rodapé. */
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

      <SiteHeader locale={locale} ui={ui} hasResume={HAS_RESUME} />

      <main id={MAIN_ID} tabIndex={-1} className="outline-none">
        <Hero hero={dictionary.hero} />
        <AboutSection
          about={dictionary.about}
          opensInNewTab={ui.opensInNewTab}
          hasResume={HAS_RESUME}
        />
        <SkillsSection
          technologies={dictionary.technologies}
          knowledge={dictionary.knowledge}
          softSkills={dictionary.softSkills}
        />
        <ProjectsSection projects={dictionary.projects} opensInNewTab={ui.opensInNewTab} />
        <JourneySection journey={dictionary.journey} opensInNewTab={ui.opensInNewTab} />
        <ContactSection
          contact={dictionary.contact}
          opensInNewTab={ui.opensInNewTab}
          hasResume={HAS_RESUME}
        />
      </main>

      <SiteFooter footer={dictionary.footer} ui={ui} />
    </>
  );
}
