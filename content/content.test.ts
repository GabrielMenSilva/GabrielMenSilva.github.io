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
  return dictionary.technologies.groups.flatMap((group) => group.items);
}

describe("conteúdo (pt e en)", () => {
  it.each([
    ["pt", "pt"],
    ["en", "en"],
  ] as const)("o dicionário %s passa no schema e nas regras", (_label, locale) => {
    expect(() => getDictionary(locale)).not.toThrow();
  });

  it("exibe 16 tecnologias, contadas a partir dos dados", () => {
    expect(countTechnologies(pt.technologies.groups)).toBe(16);
    expect(countTechnologies(en.technologies.groups)).toBe(16);
    expect(Object.keys(TECHNOLOGIES)).toHaveLength(16);
  });

  it("pt e en têm as mesmas tecnologias, na mesma ordem e nos mesmos grupos", () => {
    expect(technologyIds(en)).toEqual(technologyIds(pt));
    expect(en.technologies.groups.map((group) => group.items.length)).toEqual(
      pt.technologies.groups.map((group) => group.items.length),
    );
  });

  it("agrupa as tecnologias por tópico, na ordem combinada", () => {
    expect(pt.technologies.groups.map((group) => [group.name, group.items])).toEqual([
      ["Linguagens", ["javascript", "java", "python", "php"]],
      ["Banco de dados", ["sql", "postgresql"]],
      ["Front-end", ["html", "css", "react", "react-router", "nextjs"]],
      ["Back-end", ["nodejs", "nestjs"]],
      ["Mobile", ["react-native"]],
      ["Ferramentas", ["git", "github"]],
    ]);
    expect(en.technologies.groups.map((group) => group.name)).toEqual([
      "Languages",
      "Databases",
      "Front-end",
      "Back-end",
      "Mobile",
      "Tools",
    ]);
  });

  it("toda tecnologia tem logo próprio, colorido por tokens fill-tech-*", () => {
    for (const technology of Object.values(TECHNOLOGIES)) {
      expect(technology.icon.paths.length).toBeGreaterThan(0);
      for (const path of technology.icon.paths) {
        expect(path.d.length).toBeGreaterThan(0);
        expect(path.className).toMatch(/^fill-tech-[a-z-]+$/);
      }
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

  it("Conhecimentos tem hard skills e soft skills, cada uma com ícone e explicação", () => {
    expect(pt.knowledge.title).toBe("Conhecimentos");
    expect(pt.knowledge.hardSkills.title).toBe("Hard skills");
    expect(pt.knowledge.softSkills.title).toBe("Soft skills");
    expect(en.knowledge.hardSkills.title).toBe("Hard skills");
    expect(en.knowledge.softSkills.title).toBe("Soft skills");
    const names = (list: Dictionary["knowledge"]["hardSkills"]) =>
      list.items.map((item) => item.name);
    expect(names(pt.knowledge.hardSkills)).toEqual([
      "Programação orientada a objetos",
      "Banco de dados e SQL",
      "APIs REST",
      "Algoritmos e estruturas de dados",
      "Metodologias ágeis",
      "Testes automatizados",
      "Fluxo de trabalho com Git",
      "Suporte de TI",
      "Microsoft 365",
    ]);
    expect(names(pt.knowledge.softSkills)).toEqual([
      "Disciplina e responsabilidade",
      "Trabalho em equipe",
      "Comunicação",
      "Dedicado e curioso",
    ]);
    // Os ids escolhem o ícone e são os mesmos nos dois idiomas.
    const ids = (dictionary: Dictionary) =>
      [...dictionary.knowledge.hardSkills.items, ...dictionary.knowledge.softSkills.items].map(
        (item) => item.id,
      );
    expect(ids(en)).toEqual(ids(pt));
    expect(new Set(ids(pt)).size).toBe(ids(pt).length);
    for (const dictionary of [pt, en]) {
      for (const item of [
        ...dictionary.knowledge.hardSkills.items,
        ...dictionary.knowledge.softSkills.items,
      ]) {
        expect(item.description.length).toBeGreaterThan(0);
      }
      expect(JSON.stringify(dictionary.knowledge)).not.toMatch(/PREENCHER/);
    }
    expect(JSON.stringify(pt.knowledge)).not.toMatch(/situação/);
  });

  it("o hero não tem parágrafo de apoio e o Sobre tem um parágrafo e três fatos sem datas", () => {
    expect(pt.hero).not.toHaveProperty("subtitle");
    expect(pt.about.paragraphs).toHaveLength(1);
    expect(pt.about.facts).toEqual([
      { label: "Formação", value: "Sistemas de Informação, PUC-PR" },
      { label: "Cidade", value: "Curitiba, PR" },
      { label: "Idiomas", value: "Português e Inglês" },
    ]);
    expect(en.about.facts.map((fact) => fact.label)).toEqual(["Education", "City", "Languages"]);
    expect(JSON.stringify(pt.about.facts)).not.toMatch(/d{4}/);
  });

  describe("Trajetória", () => {
    const ids = (dictionary: Dictionary) => dictionary.journey.items.map((item) => item.id);
    const byId = (id: string) => pt.journey.items.find((item) => item.id === id);

    it("só tem os trabalhos do currículo, do mais recente para o mais antigo", () => {
      expect(ids(pt)).toEqual(["cohapar", "servico-militar", "jovem-aprendiz"]);
      expect(ids(en)).toEqual(ids(pt));
      for (const item of [...pt.journey.items, ...en.journey.items]) expect(item.kind).toBe("work");
    });

    it("usa as datas do currículo", () => {
      expect(byId("jovem-aprendiz")?.period).toBe("2022 a 2023");
      expect(byId("servico-militar")?.period).toBe("2024 a 2025");
      expect(byId("cohapar")?.period).toBe("Março a setembro de 2026");
    });

    it("o estágio na Cohapar não aparece como atual", () => {
      const cohapar = JSON.stringify(byId("cohapar"));
      expect(cohapar).not.toMatch(/atual|desde|hoje/i);
    });
  });

  it("Projetos: os 4 escolhidos, todos com código no GitHub, e o certificado da PUCPR", () => {
    const projectIds = (dictionary: Dictionary) =>
      dictionary.projects.items.map((project) => project.id);
    expect(projectIds(pt)).toEqual(["puc-eats", "batalha-pokemon", "fitcore", "rpg-java"]);
    expect(projectIds(en)).toEqual(projectIds(pt));
    for (const dictionary of [pt, en]) {
      for (const project of dictionary.projects.items) {
        // O Batalha Pokémon é de equipe e fica no repositório de um colega.
        expect(project.links.code).toMatch(/^https:\/\/github\.com\/[\w-]+\/[\w-]+$/);
      }
    }
    const certificateIds = (dictionary: Dictionary) =>
      dictionary.projects.certificates.map((certificate) => certificate.id);
    expect(certificateIds(pt)).toEqual(["melhor-apresentacao-puc-eats"]);
    expect(certificateIds(en)).toEqual(certificateIds(pt));
  });

  it("recusa tecnologia fora do catálogo ou repetida", () => {
    const broken: Dictionary = {
      ...pt,
      technologies: {
        ...pt.technologies,
        groups: [
          {
            name: "X",
            items: ["cobol", "git"],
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
            items: ["git", "git"],
          },
        ],
      },
    };
    expect(() => assertTechnologiesAreValid(repeated, "teste")).toThrow(/repetidas/);
  });
});
