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

  it("tecnologias de projetos pessoais dizem isso e pedem nome e link", () => {
    const personal = ["nodejs", "nestjs", "nextjs", "react-router", "react-native", "git"];
    const usageById = new Map(
      pt.technologies.groups.flatMap((group) => group.items.map((item) => [item.id, item.usage])),
    );
    for (const id of personal) {
      expect(usageById.get(id)).toMatch(/^Em projetos pessoais\. \[PREENCHER:/);
    }
  });

  it.each([
    ["pt", pt],
    ["en", en],
  ] as const)("o conteúdo %s não diz que estou procurando vaga", (_label, dictionary) => {
    // A Trajetória (cargos reais do currículo) fica de fora: "Estágio em TI" é fato, não busca.
    const { journey, ...rest } = dictionary;
    const text = JSON.stringify(rest);
    for (const pattern of JOB_SEEKING) expect(text).not.toMatch(pattern);
    expect(journey.items.length).toBeGreaterThan(0);
  });

  it("lista as soft skills que o Gabriel escolheu", () => {
    expect(pt.softSkills.items.map((item) => item.name)).toEqual([
      "Disciplina e responsabilidade",
      "Trabalho em equipe",
      "Comunicação",
      "Dedicado e curioso",
    ]);
  });

  it("lista os conhecimentos que o Gabriel escolheu", () => {
    expect(pt.knowledge.items.map((item) => item.name)).toEqual([
      "Programação orientada a objetos",
      "Banco de dados e SQL",
      "APIs REST",
      "Algoritmos e estruturas de dados",
      "Metodologias ágeis",
      "Testes automatizados",
      "Fluxo de trabalho com Git",
    ]);
  });

  describe("Trajetória", () => {
    const ids = (dictionary: Dictionary) => dictionary.journey.items.map((item) => item.id);
    const byId = (id: string) => pt.journey.items.find((item) => item.id === id);

    it("tem tudo do currículo e o certificado, em ordem cronológica", () => {
      expect(ids(pt)).toEqual([
        "jovem-aprendiz",
        "servico-militar",
        "puc-pr",
        "cohapar",
        "certificado-puc-eats",
      ]);
      expect(ids(en)).toEqual(ids(pt));
    });

    it("usa as datas do currículo e deixa [PREENCHER] no que não está nele", () => {
      expect(byId("jovem-aprendiz")?.period).toBe("2022 a 2023");
      expect(byId("servico-militar")?.period).toBe("2024 a 2025");
      expect(byId("puc-pr")?.period).toMatch(/março de 2026.*novembro de 2029/);
      expect(byId("cohapar")?.period).toMatch(/^2026 \(\[PREENCHER:/);
      expect(byId("certificado-puc-eats")?.period).toMatch(/^\[PREENCHER:/);
    });

    it("o estágio na Cohapar não aparece como atual", () => {
      const cohapar = JSON.stringify(byId("cohapar"));
      expect(cohapar).not.toMatch(/atual|desde|hoje/i);
    });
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
