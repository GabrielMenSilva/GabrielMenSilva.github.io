import { fireEvent, render, screen, within } from "@testing-library/react";

import { en } from "@/content/en";
import { pt } from "@/content/pt";

import { ProjectsSection } from "./projects-section";

function renderProjects(dictionary = pt) {
  return render(
    <ProjectsSection projects={dictionary.projects} opensInNewTab={dictionary.ui.opensInNewTab} />,
  );
}

function cardTitles(panel: HTMLElement) {
  return within(panel)
    .getAllByRole("article")
    .map((article) => within(article).getByRole("heading", { level: 3 }).textContent);
}

describe("ProjectsSection", () => {
  it("tem duas abas, Projetos e Certificados, com a contagem de cada uma", () => {
    renderProjects();
    const tablist = screen.getByRole("tablist", { name: "Mostrar" });
    const tabs = within(tablist).getAllByRole("tab");
    expect(tabs.map((tab) => tab.textContent)).toEqual([
      `Projetos${pt.projects.items.length}`,
      `Certificados${pt.projects.certificates.length}`,
    ]);
    expect(tabs[0]).toHaveAttribute("aria-selected", "true");
    expect(tabs[1]).toHaveAttribute("aria-selected", "false");
  });

  it("começa em Projetos: todos os projetos em cards, do mesmo tamanho, na mesma grade", () => {
    renderProjects();
    const panel = screen.getByRole("tabpanel", { name: /Projetos/ });
    expect(cardTitles(panel)).toEqual(pt.projects.items.map((project) => project.title));
    expect(screen.queryByRole("tabpanel", { name: /Certificados/ })).not.toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Também fiz" })).not.toBeInTheDocument();
  });

  it("todo projeto tem link para o código no GitHub, em nova aba", () => {
    renderProjects();
    const panel = screen.getByRole("tabpanel", { name: /Projetos/ });
    for (const [index, article] of within(panel).getAllByRole("article").entries()) {
      const github = within(article).getByRole("link", { name: /GitHub/ });
      expect(github).toHaveAttribute("href", pt.projects.items[index].links.code);
      expect(github).toHaveAttribute("target", "_blank");
    }
  });

  it("o projeto premiado ganha o selo e os outros não", () => {
    renderProjects();
    const pucEats = screen.getByRole("heading", { level: 3, name: "Puc Eats" }).closest("article");
    expect(within(pucEats as HTMLElement).getByText("Premiado")).toBeInTheDocument();
    expect(screen.getAllByText("Premiado")).toHaveLength(1);
  });

  it("clicar em Certificados troca o painel", () => {
    renderProjects();
    fireEvent.click(screen.getByRole("tab", { name: /Certificados/ }));
    expect(screen.getByRole("tab", { name: /Certificados/ })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    const panel = screen.getByRole("tabpanel", { name: /Certificados/ });
    expect(cardTitles(panel)).toEqual(pt.projects.certificates.map((item) => item.title));
    expect(within(panel).getByRole("link", { name: /Ver certificado/ })).toHaveAttribute(
      "href",
      "https://lnkd.in/p/dAYDXcTc",
    );
    expect(screen.queryByRole("tabpanel", { name: /Projetos/ })).not.toBeInTheDocument();
  });

  it("as setas do teclado trocam de aba e levam o foco junto", () => {
    renderProjects();
    const [projects, certificates] = screen.getAllByRole("tab");
    expect(projects).toHaveAttribute("tabindex", "0");
    expect(certificates).toHaveAttribute("tabindex", "-1");

    fireEvent.keyDown(projects, { key: "ArrowRight" });
    expect(certificates).toHaveAttribute("aria-selected", "true");
    expect(certificates).toHaveFocus();

    fireEvent.keyDown(certificates, { key: "ArrowRight" });
    expect(projects).toHaveAttribute("aria-selected", "true");
    fireEvent.keyDown(projects, { key: "End" });
    expect(certificates).toHaveAttribute("aria-selected", "true");
  });

  it("abre links externos em nova aba e avisa o leitor de tela (en)", () => {
    renderProjects(en);
    const github = screen.getByRole("link", { name: /All on GitHub/ });
    expect(github).toHaveAttribute("target", "_blank");
    expect(github).toHaveTextContent(en.ui.opensInNewTab);
    expect(screen.getByRole("tab", { name: /Certificates/ })).toBeInTheDocument();
  });
});
