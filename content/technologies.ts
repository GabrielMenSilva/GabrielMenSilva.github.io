/**
 * Catálogo de tecnologias com ícone (imagens do portfólio v1, otimizadas em public/images/tech).
 * Os grupos e a ordem de exibição ficam no dicionário de cada idioma (technologies.groups).
 */
export type Technology = {
  name: string;
  /** Caminho em public/. Sem ícone, a UI mostra as iniciais. */
  icon?: string;
};

export const TECHNOLOGIES = {
  html: { name: "HTML", icon: "/images/tech/html.webp" },
  css: { name: "CSS", icon: "/images/tech/css.webp" },
  javascript: { name: "JavaScript", icon: "/images/tech/javascript.webp" },
  java: { name: "Java", icon: "/images/tech/java.webp" },
  python: { name: "Python", icon: "/images/tech/python.webp" },
  react: { name: "React", icon: "/images/tech/react.webp" },
  "react-router": { name: "React Router" },
  mysql: { name: "MySQL", icon: "/images/tech/mysql.webp" },
  github: { name: "GitHub", icon: "/images/tech/github.webp" },
} as const satisfies Record<string, Technology>;

export type TechnologyId = keyof typeof TECHNOLOGIES;

/** Type guard para ids vindos do dicionário (string livre validada contra o catálogo). */
export function isTechnologyId(value: string): value is TechnologyId {
  return Object.hasOwn(TECHNOLOGIES, value);
}

/** Tamanho em que os ícones de tecnologia são exibidos (px). */
export const TECH_ICON_SIZE = 40;
