import { render, screen, within } from "@testing-library/react";

import { en } from "@/content/en";
import { pt } from "@/content/pt";

import { SkillsSection } from "./skills-section";

function renderSkills(dictionary = pt) {
  return render(
    <SkillsSection technologies={dictionary.technologies} knowledge={dictionary.knowledge} />,
  );
}

/** Grupos de tecnologia (os de conhecimentos têm id lista-*). */
function technologyGroups() {
  return screen
    .getAllByRole("group")
    .filter((group) => group.getAttribute("aria-labelledby")?.startsWith("grupo-"));
}

describe("SkillsSection", () => {
  it("abre com o título da seção como h2", () => {
    renderSkills();
    expect(screen.getByRole("heading", { level: 2, name: "Habilidades" })).toBeInTheDocument();
  });

  it("mostra as 15 tecnologias com logo (decorativo) e nome em texto", () => {
    renderSkills();
    const items = technologyGroups().flatMap((group) => within(group).getAllByRole("listitem"));
    expect(items).toHaveLength(15);
    for (const item of items) {
      const icon = item.querySelector("svg");
      expect(icon).toHaveAttribute("aria-hidden", "true");
      expect(icon?.querySelector("path")?.getAttribute("d")).toBeTruthy();
      expect(item.textContent?.trim().length).toBeGreaterThan(0);
    }
    expect(items.map((item) => item.textContent)).toContain("PostgreSQL");
    expect(screen.queryByText(/Onde usei|PREENCHER/)).not.toBeInTheDocument();
  });

  it("agrupa por tópico, com o rótulo do tópico como título", () => {
    renderSkills();
    expect(technologyGroups()).toHaveLength(6);
    const databases = screen.getByRole("group", { name: "Banco de dados" });
    expect(
      within(databases)
        .getAllByRole("listitem")
        .map((item) => item.textContent),
    ).toEqual(["SQL (MySQL)", "PostgreSQL"]);
  });

  it("o hover muda a cor do ícone e o movimento fica atrás de motion-safe", () => {
    renderSkills();
    const java = screen.getByText("Java").closest("li");
    const icon = java?.querySelector("svg");
    expect(java).toHaveClass("group");
    expect(icon).toHaveClass("group-hover:text-tech-java");
    expect(icon).toHaveClass("motion-safe:group-hover:animate-tech-pop");
    expect(icon?.getAttribute("class")).not.toMatch(/(^|\s)group-hover:animate-/);
  });

  it("Conhecimentos tem as listas Hard skills e Soft skills, só com nomes", () => {
    renderSkills();
    expect(screen.getByRole("heading", { level: 3, name: "Conhecimentos" })).toBeInTheDocument();
    const hard = screen.getByRole("group", { name: "Hard skills" });
    const soft = screen.getByRole("group", { name: "Soft skills" });
    expect(within(hard).getAllByRole("listitem")).toHaveLength(9);
    expect(
      within(soft)
        .getAllByRole("listitem")
        .map((item) => item.textContent),
    ).toEqual(pt.knowledge.softSkills.items);
  });

  it("usa os nomes do inglês na página em inglês", () => {
    renderSkills(en);
    expect(screen.getByRole("group", { name: "Databases" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 3, name: "Knowledge" })).toBeInTheDocument();
  });
});
