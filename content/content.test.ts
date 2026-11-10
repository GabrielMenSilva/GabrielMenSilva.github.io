import { assertTechnologiesAreValid, getDictionary } from "@/content";
import { en } from "@/content/en";
import { pt } from "@/content/pt";
import type { Dictionary } from "@/content/schema";
import { countTechnologies, TECHNOLOGIES } from "@/content/technologies";

/** Frases que sugerem busca de vaga: o site só oferece contato (pedido do Gabriel). */
const JOB_SEEKING = [
  /em busca de/i,
  /\bbusco\b/i,
  /\bprocuro\b/i,
  /oportunidade/i,
  /looking for/i,
  /\bseeking\b/i,
  /opportunit/i,
  /internship/i,
  /\bobjetivo\b/i,
  /dispon[ií]vel para/i,
];

function technologyIds(dictionary: Dictionary): string[] {
  return dictionary.technologies.groups.flatMap((group) => group.items.map((item) => item.id));
}

describe("conteúdo (pt e en)", () => {
  it.each([
    ["pt", "pt"],
    ["en", "en"],
  ] as const)("o dicionário %s passa no schema e nas regras", (_label, locale) => {
    expect(() => getDictionary(locale)).not.toThrow();
  });

  it("exibe 14 tecnologias, contadas a partir dos dados", () => {
    expect(countTechnologies(pt.technologies.groups)).toBe(14);
    expect(countTechnologies(en.technologies.groups)).toBe(14);
    expect(Object.keys(TECHNOLOGIES)).toHaveLength(14);
  });

  it("pt e en têm as mesmas tecnologias, na mesma ordem e nos mesmos grupos", () => {
    expect(technologyIds(en)).toEqual(technologyIds(pt));
    expect(en.technologies.groups.map((group) => group.items.length)).toEqual(
      pt.technologies.groups.map((group) => group.items.length),
    );
  });

  it("deixa [PREENCHER] nas tecnologias sem 'onde usei' informado", () => {
    const pending = ["nodejs", "nestjs", "nextjs", "react-router", "react-native", "git"];
    const usageById = new Map(
      pt.technologies.groups.flatMap((group) => group.items.map((item) => [item.id, item.usage])),
    );
    for (const id of pending) expect(usageById.get(id)).toMatch(/^\[PREENCHER:/);
  });

  it.each([
    ["pt", pt],
    ["en", en],
  ] as const)("o conteúdo %s não diz que estou procurando vaga", (_label, dictionary) => {
    const { about, ...rest } = dictionary;
    // A experiência (cargos reais do currículo) fica de fora: "Estagiário de TI" é fato, não busca.
    const aboutWithoutExperience = Object.fromEntries(
      Object.entries(about).filter(([key]) => key !== "experience"),
    );
    const text = JSON.stringify({ ...rest, about: aboutWithoutExperience });
    for (const pattern of JOB_SEEKING) expect(text).not.toMatch(pattern);
  });

  it("recusa tecnologia fora do catálogo ou repetida", () => {
    const broken: Dictionary = {
      ...pt,
      technologies: {
        ...pt.technologies,
        groups: [
          {
            name: "X",
            items: [
              { id: "cobol", usage: "x" },
              { id: "git", usage: "x" },
            ],
          },
        ],
      },
    };
    expect(() => assertTechnologiesAreValid(broken, "teste")).toThrow(/cobol/);

    const repeated: Dictionary = {
      ...pt,
      technologies: {
        ...pt.technologies,
        groups: [
          {
            name: "X",
            items: [
              { id: "git", usage: "x" },
              { id: "git", usage: "y" },
            ],
          },
        ],
      },
    };
    expect(() => assertTechnologiesAreValid(repeated, "teste")).toThrow(/repetidas/);
  });
});
