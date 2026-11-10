import { z } from "zod";

/**
 * Schema do conteúdo do portfólio. Cada idioma (content/pt.ts, content/en.ts) precisa satisfazê-lo:
 * o build falha se faltar um campo. Textos ainda não confirmados usam o marcador
 * "[PREENCHER: ...]", que aparece destacado na página (components/fill-text.tsx).
 */

const nonEmpty = z.string().trim().min(1);

/** Imagem em public/ (o caminho é relativo à raiz do site, sem basePath). */
export const imageSchema = z.object({
  src: nonEmpty.startsWith("/"),
  alt: z.string(),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
});

const navSchema = z.object({
  about: nonEmpty,
  technologies: nonEmpty,
  knowledge: nonEmpty,
  skills: nonEmpty,
  softSkills: nonEmpty,
  projects: nonEmpty,
  contact: nonEmpty,
});

const uiSchema = z.object({
  skipToContent: nonEmpty,
  primaryNavigation: nonEmpty,
  openMenu: nonEmpty,
  closeMenu: nonEmpty,
  toggleTheme: nonEmpty,
  languageSwitcher: nonEmpty,
  /** Rótulo curto e nome completo de cada idioma, na língua da página atual. */
  languages: z.object({
    pt: z.object({ short: nonEmpty, name: nonEmpty }),
    en: z.object({ short: nonEmpty, name: nonEmpty }),
  }),
  backToTop: nonEmpty,
  opensInNewTab: nonEmpty,
  nav: navSchema,
});

const metaSchema = z.object({
  title: nonEmpty,
  description: nonEmpty,
  ogImageAlt: nonEmpty,
});

const heroSchema = z.object({
  greeting: nonEmpty,
  role: nonEmpty,
  valueProposition: nonEmpty,
  location: nonEmpty,
  availability: nonEmpty,
  primaryCta: nonEmpty,
  secondaryCta: nonEmpty,
  socialLabel: nonEmpty,
});

const experienceSchema = z.object({
  role: nonEmpty,
  organization: nonEmpty,
  period: nonEmpty,
  highlights: z.array(nonEmpty).min(1),
});

const aboutSchema = z.object({
  title: nonEmpty,
  paragraphs: z.array(nonEmpty).min(1),
  photoAlt: nonEmpty,
  facts: z.array(z.object({ label: nonEmpty, value: nonEmpty })),
  experienceTitle: nonEmpty,
  experience: z.array(experienceSchema),
});

const technologiesSchema = z.object({
  title: nonEmpty,
  intro: nonEmpty,
  groups: z.array(
    z.object({
      name: nonEmpty,
      /** Ids de content/technologies.ts */
      items: z.array(nonEmpty).min(1),
    }),
  ),
});

const knowledgeSchema = z.object({
  title: nonEmpty,
  intro: nonEmpty,
  items: z.array(z.object({ name: nonEmpty, description: nonEmpty })),
});

const hardSkillsSchema = z.object({
  title: nonEmpty,
  intro: nonEmpty,
  items: z.array(z.object({ name: nonEmpty, context: nonEmpty })),
});

const softSkillsSchema = z.object({
  title: nonEmpty,
  intro: nonEmpty,
  items: z.array(z.object({ name: nonEmpty, evidence: nonEmpty })),
});

export const projectSchema = z.object({
  id: nonEmpty,
  title: nonEmpty,
  summary: nonEmpty,
  problem: nonEmpty,
  role: nonEmpty,
  stack: z.array(nonEmpty).min(1),
  result: nonEmpty,
  image: imageSchema,
  isFeatured: z.boolean(),
  links: z.object({
    code: z.url().optional(),
    demo: z.url().optional(),
  }),
  award: z
    .object({
      title: nonEmpty,
      issuer: nonEmpty,
      image: imageSchema,
      href: z.url().optional(),
    })
    .optional(),
});

const projectsSchema = z.object({
  title: nonEmpty,
  intro: nonEmpty,
  labels: z.object({
    problem: nonEmpty,
    role: nonEmpty,
    stack: nonEmpty,
    result: nonEmpty,
    code: nonEmpty,
    demo: nonEmpty,
    award: nonEmpty,
    viewCertificate: nonEmpty,
  }),
  items: z.array(projectSchema).min(3).max(6),
});

const contactSchema = z.object({
  title: nonEmpty,
  text: nonEmpty,
  emailLabel: nonEmpty,
  linkedinLabel: nonEmpty,
  githubLabel: nonEmpty,
  resumeLabel: nonEmpty,
});

const footerSchema = z.object({
  tagline: nonEmpty,
  rights: nonEmpty,
  sourceCode: nonEmpty,
});

export const dictionarySchema = z.object({
  meta: metaSchema,
  ui: uiSchema,
  hero: heroSchema,
  about: aboutSchema,
  technologies: technologiesSchema,
  knowledge: knowledgeSchema,
  hardSkills: hardSkillsSchema,
  softSkills: softSkillsSchema,
  projects: projectsSchema,
  contact: contactSchema,
  footer: footerSchema,
});

export type Dictionary = z.infer<typeof dictionarySchema>;
export type Project = z.infer<typeof projectSchema>;
export type ImageAsset = z.infer<typeof imageSchema>;
