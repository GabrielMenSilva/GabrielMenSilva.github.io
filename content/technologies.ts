import {
  siCss,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siNestjs,
  siNextdotjs,
  siNodedotjs,
  siPython,
  siReact,
  type SimpleIcon,
} from "simple-icons";

import { JAVA_ICON, MYSQL_ICON, POSTGRESQL_ICON, REACT_ROUTER_ICON } from "@/content/tech-icons";

/**
 * Catálogo das tecnologias exibidas: nome, logo e cor da marca no hover.
 * Logos do Simple Icons (CC0) e, onde ele não serve, do devicon (MIT, ver content/tech-icons.ts),
 * renderizados como SVG em currentColor. Os grupos e a ordem ficam no dicionário de cada idioma.
 *
 * SQL: não existe logo de "SQL"; usamos o golfinho do MySQL, o banco que o Gabriel usou.
 * React Native: o projeto usa a mesma marca do React.
 *
 * `hoverClassName` é uma classe literal (o Tailwind precisa ver o nome no código) que aponta
 * para o token de cor da marca em app/globals.css (--color-tech-*). Marcas escuras demais
 * para o fundo escuro (GitHub, Next.js, o roxo do CSS) usam uma variante clara.
 */
export type TechnologyIcon = Pick<SimpleIcon, "path"> & {
  /** Grade do desenho; o padrão do Simple Icons é 0 0 24 24. */
  viewBox?: string;
};

export type Technology = {
  name: string;
  icon: TechnologyIcon;
  hoverClassName: string;
};

export const TECHNOLOGIES = {
  javascript: {
    name: "JavaScript",
    icon: siJavascript,
    hoverClassName: "group-hover:text-tech-javascript",
  },
  java: { name: "Java", icon: JAVA_ICON, hoverClassName: "group-hover:text-tech-java" },
  python: { name: "Python", icon: siPython, hoverClassName: "group-hover:text-tech-python" },
  sql: { name: "SQL (MySQL)", icon: MYSQL_ICON, hoverClassName: "group-hover:text-tech-mysql" },
  postgresql: {
    name: "PostgreSQL",
    icon: POSTGRESQL_ICON,
    hoverClassName: "group-hover:text-tech-postgresql",
  },
  html: { name: "HTML", icon: siHtml5, hoverClassName: "group-hover:text-tech-html" },
  css: { name: "CSS", icon: siCss, hoverClassName: "group-hover:text-tech-css" },
  react: { name: "React", icon: siReact, hoverClassName: "group-hover:text-tech-react" },
  "react-router": {
    name: "React Router",
    icon: REACT_ROUTER_ICON,
    hoverClassName: "group-hover:text-tech-react-router",
  },
  nextjs: { name: "Next.js", icon: siNextdotjs, hoverClassName: "group-hover:text-tech-light" },
  nodejs: { name: "Node.js", icon: siNodedotjs, hoverClassName: "group-hover:text-tech-nodejs" },
  nestjs: { name: "NestJS", icon: siNestjs, hoverClassName: "group-hover:text-tech-nestjs" },
  "react-native": {
    name: "React Native",
    icon: siReact,
    hoverClassName: "group-hover:text-tech-react",
  },
  git: { name: "Git", icon: siGit, hoverClassName: "group-hover:text-tech-git" },
  github: { name: "GitHub", icon: siGithub, hoverClassName: "group-hover:text-tech-light" },
} as const satisfies Record<string, Technology>;

export type TechnologyId = keyof typeof TECHNOLOGIES;

/** Type guard para ids vindos do dicionário (string livre validada contra o catálogo). */
export function isTechnologyId(value: string): value is TechnologyId {
  return Object.hasOwn(TECHNOLOGIES, value);
}

type TechnologyGroups = readonly { items: readonly string[] }[];

/** Quantidade de tecnologias exibidas, calculada a partir dos dados (sem número fixo). */
export function countTechnologies(groups: TechnologyGroups): number {
  return new Set(groups.flatMap((group) => group.items)).size;
}
