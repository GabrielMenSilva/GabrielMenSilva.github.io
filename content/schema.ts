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

/**
 * Itens do menu principal, na ordem das seções. Conhecimentos e soft skills ficam dentro de
 * Habilidades. O rótulo também vira o caminho mostrado na barra ("~/sobre", "~/about").
 */
const navSchema = z.object({
  home: nonEmpty,
  about: nonEmpty,
  skills: nonEmpty,
  projects: nonEmpty,
  journey: nonEmpty,
  contact: nonEmpty,
});

const uiSchema = z.object({
  skipToContent: nonEmpty,
  primaryNavigation: nonEmpty,
  openMenu: nonEmpty,
  closeMenu: nonEmpty,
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
  /** Linha acima da frase: nome e cargo. */
  eyebrow: nonEmpty,
  /** Frase de efeito sobre o planeta (texto principal do h1). */
  headline: nonEmpty,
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
  /** Crachá 3D: cargo abaixo do nome, botão de virar e dica de interação. */
  badge: z.object({
    role: nonEmpty,
    flip: nonEmpty,
    hint: nonEmpty,
  }),
});

/**
 * Trajetória: só experiências de trabalho do currículo, da mais recente para a mais antiga.
 * Formação fica no Sobre e certificados na seção Projetos.
 */
const journeyItemSchema = z.object({
  id: nonEmpty,
  kind: z.literal("work"),
  /** Período legível ("2022 a 2023", "Desde março de 2026") ou [PREENCHER]. */
  period: nonEmpty,
  title: nonEmpty,
  organization: nonEmpty,
  highlights: z.array(nonEmpty),
});

const journeySchema = z.object({
  title: nonEmpty,
  intro: nonEmpty,
  items: z.array(journeyItemSchema).min(1),
});

/**
 * Tecnologias agrupadas por área. Cada item é só o id do catálogo (content/technologies.ts):
 * a seção mostra ícone e nome, sem texto de contexto.
 */
const technologiesSchema = z.object({
  title: nonEmpty,
  groups: z.array(z.object({ name: nonEmpty, items: z.array(nonEmpty).min(1) })).min(1),
});

/**
 * Uma competência: `id` estável (escolhe o ícone, igual nos dois idiomas), o nome no card e
 * uma explicação curta que aparece quando o card vira. A explicação usa só fatos do currículo.
 */
const skillSchema = z.object({
  id: nonEmpty,
  name: nonEmpty,
  description: nonEmpty,
});

/** Lista nomeada de competências (um card por item). */
const skillListSchema = z.object({
  title: nonEmpty,
  items: z.array(skillSchema).min(1),
});

/** Conhecimentos: hard skills e soft skills lado a lado, dentro da seção Habilidades. */
const knowledgeSchema = z.object({
  title: nonEmpty,
  hardSkills: skillListSchema,
  softSkills: skillListSchema,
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
  links: z.object({
    /** Todo projeto tem o código no GitHub. */
    code: z.url(),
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

/** Um certificado: imagem real, quem emitiu e o link para o original (quando houver). */
export const certificateSchema = z.object({
  id: nonEmpty,
  title: nonEmpty,
  issuer: nonEmpty,
  /** Uma frase de contexto (ex.: com qual projeto). */
  description: nonEmpty.optional(),
  image: imageSchema,
  href: z.url().optional(),
});

/** Projetos e certificados na mesma seção, trocados por abas. */
const projectsSchema = z.object({
  title: nonEmpty,
  intro: nonEmpty,
  labels: z.object({
    /** Nome do grupo de abas (leitores de tela) e o texto de cada aba. */
    tabs: nonEmpty,
    projectsTab: nonEmpty,
    certificatesTab: nonEmpty,
    /** Selo no card do projeto premiado. */
    awarded: nonEmpty,
    problem: nonEmpty,
    role: nonEmpty,
    stack: nonEmpty,
    result: nonEmpty,
    code: nonEmpty,
    demo: nonEmpty,
    award: nonEmpty,
    viewCertificate: nonEmpty,
    allOnGithub: nonEmpty,
  }),
  /** 3 a 12: os projetos pessoais (Node.js, NestJS, Next.js, React Native) ainda vão entrar. */
  items: z.array(projectSchema).min(3).max(12),
  certificates: z.array(certificateSchema).min(1),
});

const contactSchema = z.object({
  /** Título visível da seção (só contato, sem status de disponibilidade). */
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
  journey: journeySchema,
  projects: projectsSchema,
  contact: contactSchema,
  footer: footerSchema,
});

export type Dictionary = z.infer<typeof dictionarySchema>;
export type Project = z.infer<typeof projectSchema>;
export type Certificate = z.infer<typeof certificateSchema>;
export type ImageAsset = z.infer<typeof imageSchema>;
