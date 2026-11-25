import { render, screen, within } from "@testing-library/react";

import { en } from "@/content/en";
import { pt } from "@/content/pt";

import { ProjectsSection } from "./projects-section";

function renderProjects(dictionary = pt) {
  return render(
    <ProjectsSection projects={dictionary.projects} opensInNewTab={dictionary.ui.opensInNewTab} />,
  );
}

describe("ProjectsSection", () => {
  it("mostra destaque e cartões como artigos, nessa ordem", () => {
    renderProjects();
    const titles = screen
      .getAllByRole("article")
      .map((article) => within(article).getByRole("heading", { level: 3 }).textContent);
    expect(titles).toEqual(["Puc Eats", "Fitcore", "RPG em Java"]);
  });

  it("cada cartão traz problema, o que fiz e resultado, com a prova em link", () => {
    renderProjects();
    const pucEats = screen.getByRole("heading", { level: 3, name: "Puc Eats" }).closest("article");
    expect(pucEats).not.toBeNull();
    const card = within(pucEats as HTMLElement);
    expect(card.getByText("Problema")).toBeInTheDocument();
    expect(card.getByText("O que fiz")).toBeInTheDocument();
    expect(card.getByText("Resultado")).toBeInTheDocument();
    expect(card.getByRole("link", { name: /Ver online/ })).toHaveAttribute(
      "href",
      "https://gabrielmensilva.github.io/Puc-Eats-Delivery-universitario/",
    );
    expect(card.getByRole("link", { name: /Ver certificado/ })).toBeInTheDocument();
  });

  it("lista os projetos menores em 'Também fiz', sem imagem", () => {
    renderProjects();
    const heading = screen.getByRole("heading", { level: 3, name: "Também fiz" });
    const list = heading.nextElementSibling as HTMLElement;
    expect(within(list).getAllByRole("listitem")).toHaveLength(2);
    expect(within(list).queryByRole("img")).not.toBeInTheDocument();
  });

  it("abre links externos em nova aba e avisa o leitor de tela (en)", () => {
    renderProjects(en);
    const github = screen.getByRole("link", { name: /All on GitHub/ });
    expect(github).toHaveAttribute("target", "_blank");
    expect(github).toHaveTextContent(en.ui.opensInNewTab);
  });
});
