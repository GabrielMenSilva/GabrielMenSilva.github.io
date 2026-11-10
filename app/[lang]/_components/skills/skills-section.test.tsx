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

describe("SkillsSection", () => {
  it("mostra as 14 tecnologias, cada uma com um título", () => {
    renderSkills();
    expect(screen.getAllByRole("heading", { level: 4 })).toHaveLength(14);
  });

  it("calcula a frase de contagem a partir dos dados", () => {
    renderSkills();
    expect(screen.getByText(/^14 tecnologias em 5 grupos/)).toBeInTheDocument();
    renderSkills(en);
    expect(screen.getByText(/^14 technologies in 5 groups/)).toBeInTheDocument();
  });

  it("agrupa as tecnologias com o nome do grupo como título", () => {
    renderSkills();
    const backEnd = screen.getByRole("group", { name: "Back-end" });
    expect(within(backEnd).getAllByRole("listitem")).toHaveLength(2);
    expect(within(backEnd).getByRole("heading", { name: "NestJS" })).toBeInTheDocument();
  });

  it("destaca o que ainda falta preencher", () => {
    renderSkills();
    const card = screen.getByRole("heading", { name: "React Native" }).closest("li");
    expect(card).not.toBeNull();
    expect(within(card as HTMLElement).getByText(/\[PREENCHER:/).tagName).toBe("MARK");
  });

  it("traz conhecimentos e soft skills como pares nome → evidência", () => {
    renderSkills();
    expect(screen.getByRole("heading", { level: 3, name: "Conhecimentos" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 3, name: "Soft skills" })).toBeInTheDocument();
    expect(screen.getByText("Comunicação e apresentação")).toBeInTheDocument();
  });
});
