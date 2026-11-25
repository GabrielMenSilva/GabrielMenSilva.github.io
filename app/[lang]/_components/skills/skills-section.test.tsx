import { render, screen, within } from "@testing-library/react";

import { en } from "@/content/en";
import { pt } from "@/content/pt";

import { SkillsSection } from "./skills-section";

function renderSkills(dictionary = pt) {
  return render(
    <SkillsSection
      technologies={dictionary.technologies}
      knowledge={dictionary.knowledge}
      softSkills={dictionary.softSkills}
    />,
  );
}

function technologyList() {
  return screen.getAllByRole("group").flatMap((group) => within(group).getAllByRole("listitem"));
}

describe("SkillsSection", () => {
  it("abre com o título da seção como h2", () => {
    renderSkills();
    expect(screen.getByRole("heading", { level: 2, name: "Habilidades" })).toBeInTheDocument();
  });

  it("mostra as 14 tecnologias só com nome, sem texto de contexto", () => {
    renderSkills();
    const items = technologyList();
    expect(items).toHaveLength(14);
    expect(items.map((item) => item.textContent)).toContain("React Native");
    expect(screen.queryByText(/Onde usei/)).not.toBeInTheDocument();
    expect(screen.queryByText(/tecnologias em \d+ grupos/)).not.toBeInTheDocument();
    for (const item of items) expect(item.textContent).not.toMatch(/PREENCHER/);
  });

  it("agrupa as tecnologias por área, com o nome do grupo como título", () => {
    renderSkills();
    expect(screen.getAllByRole("group")).toHaveLength(5);
    const backEnd = screen.getByRole("group", { name: "Back-end" });
    expect(
      within(backEnd)
        .getAllByRole("listitem")
        .map((item) => item.textContent),
    ).toEqual(["Node.js", "NestJS"]);
  });

  it("usa os nomes de grupo do inglês na página em inglês", () => {
    renderSkills(en);
    expect(screen.getByRole("group", { name: "Tools" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Skills" })).toBeInTheDocument();
  });

  it("traz conhecimentos e soft skills como pares nome → evidência", () => {
    renderSkills();
    expect(screen.getByRole("heading", { level: 3, name: "Conhecimentos" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 3, name: "Soft skills" })).toBeInTheDocument();
    expect(screen.getByText("Comunicação")).toBeInTheDocument();
  });
});
