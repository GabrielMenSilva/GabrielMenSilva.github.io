import {
  siCss,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siMysql,
  siNestjs,
  siNextdotjs,
  siNodedotjs,
  siOpenjdk,
  siPython,
  siReact,
  siReactrouter,
  type SimpleIcon,
} from "simple-icons";

/**
 * Catálogo das tecnologias exibidas. Ícones do Simple Icons (CC0), renderizados como SVG
 * em Server Components (nenhum JS vai para o navegador). Os grupos, a ordem e o "onde usei"
 * ficam no dicionário de cada idioma (technologies.groups).
 *
 * Java: a Oracle pediu a remoção da marca do Simple Icons; usamos o ícone do OpenJDK,
 * a implementação de referência aberta da plataforma Java.
 * React Native: o projeto usa a mesma marca do React.
 */
export type Technology = {
  name: string;
  icon: SimpleIcon;
};

export const TECHNOLOGIES = {
  javascript: { name: "JavaScript", icon: siJavascript },
  java: { name: "Java", icon: siOpenjdk },
  python: { name: "Python", icon: siPython },
  sql: { name: "SQL (MySQL)", icon: siMysql },
  html: { name: "HTML", icon: siHtml5 },
  css: { name: "CSS", icon: siCss },
  react: { name: "React", icon: siReact },
  "react-router": { name: "React Router", icon: siReactrouter },
  nextjs: { name: "Next.js", icon: siNextdotjs },
  nodejs: { name: "Node.js", icon: siNodedotjs },
  nestjs: { name: "NestJS", icon: siNestjs },
  "react-native": { name: "React Native", icon: siReact },
  git: { name: "Git", icon: siGit },
  github: { name: "GitHub", icon: siGithub },
} as const satisfies Record<string, Technology>;

export type TechnologyId = keyof typeof TECHNOLOGIES;

/** Type guard para ids vindos do dicionário (string livre validada contra o catálogo). */
export function isTechnologyId(value: string): value is TechnologyId {
  return Object.hasOwn(TECHNOLOGIES, value);
}

type TechnologyGroups = readonly { items: readonly { id: string }[] }[];

/** Quantidade de tecnologias exibidas, calculada a partir dos dados (sem número fixo). */
export function countTechnologies(groups: TechnologyGroups): number {
  return new Set(groups.flatMap((group) => group.items.map((item) => item.id))).size;
}
