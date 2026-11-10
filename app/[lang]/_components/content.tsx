import type { Dictionary } from "@/content/schema";
import { PROFILE } from "@/content/profile";
import type { Locale } from "@/lib/i18n";

import { SECTION_IDS } from "./nav-items";
import { Section } from "./section";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

const MAIN_ID = "conteudo";

type ContentProps = {
  locale: Locale;
  dictionary: Dictionary;
};

/** Composição da página: cabeçalho, seções na ordem do briefing e rodapé. */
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
        <section
          id={SECTION_IDS.hero}
          aria-labelledby="inicio-titulo"
          className="mx-auto max-w-page px-4 py-24 sm:px-6 lg:px-8"
        >
          <p className="text-lg text-muted-foreground">{dictionary.hero.greeting}</p>
          <h1 id="inicio-titulo" className="text-display font-extrabold">
            {PROFILE.name}
          </h1>
          <p className="mt-4 text-xl font-semibold text-brand">{dictionary.hero.role}</p>
        </section>

        <Section id={SECTION_IDS.about} title={dictionary.about.title}>
          {null}
        </Section>
        <Section
          id={SECTION_IDS.technologies}
          title={dictionary.technologies.title}
          intro={dictionary.technologies.intro}
        >
          {null}
        </Section>
        <Section
          id={SECTION_IDS.knowledge}
          title={dictionary.knowledge.title}
          intro={dictionary.knowledge.intro}
        >
          {null}
        </Section>
        <Section
          id={SECTION_IDS.skills}
          title={dictionary.hardSkills.title}
          intro={dictionary.hardSkills.intro}
        >
          {null}
        </Section>
        <Section
          id={SECTION_IDS.softSkills}
          title={dictionary.softSkills.title}
          intro={dictionary.softSkills.intro}
        >
          {null}
        </Section>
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
