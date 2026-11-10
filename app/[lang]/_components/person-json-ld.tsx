import type { Dictionary } from "@/content/schema";
import { PROFILE } from "@/content/profile";
import { TECHNOLOGIES, isTechnologyId } from "@/content/technologies";
import { HTML_LANG, type Locale } from "@/lib/i18n";
import { absoluteUrl, localePath } from "@/lib/paths";

type PersonJsonLdProps = {
  locale: Locale;
  dictionary: Dictionary;
};

/** Dados estruturados schema.org/Person para buscadores. */
export function PersonJsonLd({ locale, dictionary }: PersonJsonLdProps) {
  const knowsAbout = dictionary.technologies.groups
    .flatMap((group) => group.items.map((item) => item.id))
    .filter(isTechnologyId)
    .map((id) => TECHNOLOGIES[id].name);

  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.name,
    url: absoluteUrl(localePath(locale)),
    image: absoluteUrl(PROFILE.ogPhoto),
    jobTitle: dictionary.hero.role,
    description: dictionary.meta.description,
    email: `mailto:${PROFILE.email}`,
    inLanguage: HTML_LANG[locale],
    address: {
      "@type": "PostalAddress",
      addressLocality: PROFILE.address.locality,
      addressRegion: PROFILE.address.region,
      addressCountry: PROFILE.address.country,
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: PROFILE.education.name,
      url: PROFILE.education.url,
    },
    knowsAbout,
    sameAs: [PROFILE.links.linkedin, PROFILE.links.github],
  };

  return (
    <script
      type="application/ld+json"
      // JSON.stringify com "<" escapado evita fechar a tag <script> por acidente.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
    />
  );
}
