import {
  siCss,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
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
 * em Server Components (nenhum JS vai para o navegador). Os grupos e a ordem ficam no
 * dicionário de cada idioma (technologies.groups).
 *
 * Java: a Oracle pediu a remoção da marca do Simple Icons; usamos o ícone do OpenJDK,
 * a implementação de referência aberta da plataforma Java.
 * React Native: o projeto usa a mesma marca do React.
 * SQL: o logotipo do MySQL é largo e fica ilegível no tamanho do ícone; usamos um banco de
 * dados genérico preenchido (ícone "database" do Pictogrammers/Material Design Icons,
 * licença Apache 2.0), com o mesmo peso visual das marcas.
 */
export type TechnologyIcon = Pick<SimpleIcon, "path">;

export type Technology = {
  name: string;
  icon: TechnologyIcon;
};

const DATABASE_ICON: TechnologyIcon = {
  path: "M12 3C7.58 3 4 4.79 4 7s3.58 4 8 4 8-1.79 8-4-3.58-4-8-4M4 9v3c0 2.21 3.58 4 8 4s8-1.79 8-4V9c0 2.21-3.58 4-8 4s-8-1.79-8-4m0 5v3c0 2.21 3.58 4 8 4s8-1.79 8-4v-3c0 2.21-3.58 4-8 4s-8-1.79-8-4",
};

export const TECHNOLOGIES = {
  javascript: { name: "JavaScript", icon: siJavascript },
  java: { name: "Java", icon: siOpenjdk },
  python: { name: "Python", icon: siPython },
  sql: { name: "SQL (MySQL)", icon: DATABASE_ICON },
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

type TechnologyGroups = readonly { items: readonly string[] }[];

/** Quantidade de tecnologias exibidas, calculada a partir dos dados (sem número fixo). */
export function countTechnologies(groups: TechnologyGroups): number {
  return new Set(groups.flatMap((group) => group.items)).size;
}
