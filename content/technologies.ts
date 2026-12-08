import {
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siNestjs,
  siNextdotjs,
  siNodedotjs,
  siPhp,
  siReact,
  type SimpleIcon,
} from "simple-icons";

import {
  CSS_ICON,
  DATABASE_ICON,
  JAVA_ICON,
  POSTGRESQL_ICON,
  PYTHON_ICON,
  REACT_ROUTER_ICON,
} from "@/content/tech-icons";

/** Uma parte do desenho: o path e a classe de preenchimento (token fill-tech-*). */
export type TechnologyIconPath = {
  d: string;
  className: string;
};

/** Logo de tecnologia já colorido: grade, partes e, se o SVG original pedir, um transform. */
export type TechnologyIcon = {
  viewBox: string;
  paths: readonly TechnologyIconPath[];
  transform?: string;
};

/** Grade padrão dos ícones do Simple Icons. */
const SIMPLE_ICONS_VIEW_BOX = "0 0 24 24";

/** Logo do Simple Icons (CC0) numa cor só. */
function fromSimpleIcon(icon: SimpleIcon, className: string): TechnologyIcon {
  return { viewBox: SIMPLE_ICONS_VIEW_BOX, paths: [{ d: icon.path, className }] };
}

/**
 * Cor de cada tecnologia no hover do quadrado (borda + brilho; o quadrado é o próprio <li>,
 * por isso hover: e não group-hover:). Classes literais, porque o
 * Tailwind precisa ver o nome no código; cada uma aponta para um token --color-tech-*.
 */
export const TECH_TONE_HOVER_CLASSES = {
  javascript:
    "hover:border-tech-javascript motion-safe:hover:shadow-tech-javascript/40",
  java: "hover:border-tech-java motion-safe:hover:shadow-tech-java/40",
  python: "hover:border-tech-python-blue motion-safe:hover:shadow-tech-python-blue/40",
  php: "hover:border-tech-php motion-safe:hover:shadow-tech-php/40",
  sql: "hover:border-tech-sql motion-safe:hover:shadow-tech-sql/40",
  postgresql:
    "hover:border-tech-postgresql motion-safe:hover:shadow-tech-postgresql/40",
  html: "hover:border-tech-html motion-safe:hover:shadow-tech-html/40",
  css: "hover:border-tech-css-light motion-safe:hover:shadow-tech-css-light/40",
  react: "hover:border-tech-react motion-safe:hover:shadow-tech-react/40",
  "react-router":
    "hover:border-tech-react-router motion-safe:hover:shadow-tech-react-router/40",
  light: "hover:border-tech-light motion-safe:hover:shadow-tech-light/30",
  nodejs: "hover:border-tech-nodejs motion-safe:hover:shadow-tech-nodejs/40",
  nestjs: "hover:border-tech-nestjs motion-safe:hover:shadow-tech-nestjs/40",
  git: "hover:border-tech-git motion-safe:hover:shadow-tech-git/40",
} as const;

export type TechTone = keyof typeof TECH_TONE_HOVER_CLASSES;

export type Technology = {
  name: string;
  icon: TechnologyIcon;
  tone: TechTone;
};

/**
 * Catálogo das tecnologias exibidas: nome, logo na cor da marca e o tom do hover.
 * Os grupos e a ordem ficam no dicionário de cada idioma. Next.js e GitHub (pretos na marca)
 * usam cinza claro; "SQL" (sem marca) usa um cilindro de banco de dados em azul-claro.
 * React Native usa a mesma marca do React.
 */
export const TECHNOLOGIES = {
  javascript: {
    name: "JavaScript",
    icon: fromSimpleIcon(siJavascript, "fill-tech-javascript"),
    tone: "javascript",
  },
  java: { name: "Java", icon: JAVA_ICON, tone: "java" },
  python: { name: "Python", icon: PYTHON_ICON, tone: "python" },
  php: { name: "PHP", icon: fromSimpleIcon(siPhp, "fill-tech-php"), tone: "php" },
  sql: { name: "SQL", icon: DATABASE_ICON, tone: "sql" },
  postgresql: { name: "PostgreSQL", icon: POSTGRESQL_ICON, tone: "postgresql" },
  html: { name: "HTML", icon: fromSimpleIcon(siHtml5, "fill-tech-html"), tone: "html" },
  css: { name: "CSS", icon: CSS_ICON, tone: "css" },
  react: { name: "React", icon: fromSimpleIcon(siReact, "fill-tech-react"), tone: "react" },
  "react-router": { name: "React Router", icon: REACT_ROUTER_ICON, tone: "react-router" },
  nextjs: { name: "Next.js", icon: fromSimpleIcon(siNextdotjs, "fill-tech-light"), tone: "light" },
  nodejs: {
    name: "Node.js",
    icon: fromSimpleIcon(siNodedotjs, "fill-tech-nodejs"),
    tone: "nodejs",
  },
  nestjs: { name: "NestJS", icon: fromSimpleIcon(siNestjs, "fill-tech-nestjs"), tone: "nestjs" },
  "react-native": {
    name: "React Native",
    icon: fromSimpleIcon(siReact, "fill-tech-react"),
    tone: "react",
  },
  git: { name: "Git", icon: fromSimpleIcon(siGit, "fill-tech-git"), tone: "git" },
  github: { name: "GitHub", icon: fromSimpleIcon(siGithub, "fill-tech-light"), tone: "light" },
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
