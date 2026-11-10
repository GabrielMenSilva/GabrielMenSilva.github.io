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

/** Itens do menu principal (Habilidades leva à seção Tecnologias, início do bloco de habilidades). */
const navSchema = z.object({
  about: nonEmpty,
  skills: nonEmpty,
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
  /** Botão de currículo na navegação (diz o que acontece: baixar). */
  downloadResume: nonEmpty,
  nav: navSchema,
});

const metaSchema = z.object({
  title: nonEmpty,
  description: nonEmpty,
  ogImageAlt: nonEmpty,
});

const heroSchema = z.object({
  /** Cargo usado nos dados estruturados (schema.org jobTitle). */
  role: nonEmpty,
  /** Linha acima da frase: "Nome · Cargo". */
  eyebrow: nonEmpty,
  /** Frase de efeito sobre o planeta (texto principal do h1). */
  headline: nonEmpty,
  subtitle: nonEmpty,
  primaryCta: nonEmpty,
  secondaryCta: nonEmpty,
  scrollCue: nonEmpty,
  /** Descrição da animação para leitores de tela. */
  sceneDescription: nonEmpty,
  pauseAnimation: nonEmpty,
  playAnimation: nonEmpty,
});

const aboutSchema = z.object({
  title: nonEmpty,
  paragraphs: z.array(nonEmpty).min(1),
  photoAlt: nonEmpty,
  facts: z.array(z.object({ label: nonEmpty, value: nonEmpty })),
  resumeCta: nonEmpty,
  linkedinCta: nonEmpty,
});

/**
 * Trajetória: fatos reais em ordem cronológica (currículo e certificado).
 * `kind` diz o que o item é (trabalho, formação ou reconhecimento) e vira o ícone/rótulo na UI.
 */
const journeyItemSchema = z.object({
  id: nonEmpty,
  kind: z.enum(["work", "education", "award"]),
  /** Período legível ("2022 a 2023", "Desde março de 2026") ou [PREENCHER]. */
  period: nonEmpty,
  title: nonEmpty,
  organization: nonEmpty,
  highlights: z.array(nonEmpty),
  image: imageSchema.optional(),
  link: z.object({ href: z.url(), label: nonEmpty }).optional(),
});

const journeySchema = z.object({
  title: nonEmpty,
  intro: nonEmpty,
  kindLabels: z.object({ work: nonEmpty, education: nonEmpty, award: nonEmpty }),
  items: z.array(journeyItemSchema).min(1),
});

/** Tecnologia exibida: id do catálogo (content/technologies.ts) + onde foi usada (hard skill com contexto). */
const technologyUsageSchema = z.object({
  id: nonEmpty,
  usage: nonEmpty,
});

const technologiesSchema = z.object({
  title: nonEmpty,
  /** Frase com a contagem calculada: "{count}" e "{groups}" são substituídos no render. */
  countTemplate: nonEmpty.includes("{count}"),
  usageLabel: nonEmpty,
  groups: z
    .array(z.object({ name: nonEmpty, items: z.array(technologyUsageSchema).min(1) }))
    .min(1),
});

const knowledgeSchema = z.object({
  title: nonEmpty,
  intro: nonEmpty,
  items: z.array(z.object({ name: nonEmpty, description: nonEmpty })),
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
  /** 3 a 10: os projetos pessoais (Node.js, NestJS, Next.js, React Native) ainda vão entrar. */
  items: z.array(projectSchema).min(3).max(10),
});

const contactSchema = z.object({
  title: nonEmpty,
  /** Frase do marquee gigante (só contato, sem status de disponibilidade). */
  marquee: nonEmpty,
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
  softSkills: softSkillsSchema,
  journey: journeySchema,
  projects: projectsSchema,
  contact: contactSchema,
  footer: footerSchema,
});

export type Dictionary = z.infer<typeof dictionarySchema>;
export type Project = z.infer<typeof projectSchema>;
export type ImageAsset = z.infer<typeof imageSchema>;
