import { act, render, screen } from "@testing-library/react";

import { pt } from "@/content/pt";

import { getNavItems } from "./nav-items";
import { PrimaryNav } from "./primary-nav";

type ObserverCallback = (
  entries: Pick<IntersectionObserverEntry, "isIntersecting" | "target">[],
) => void;

/** IntersectionObserver falso: guarda o callback para o teste simular a rolagem. */
let notifyIntersection: ObserverCallback = () => undefined;

class FakeIntersectionObserver {
  constructor(callback: ObserverCallback) {
    notifyIntersection = callback;
  }
  observe() {}
  disconnect() {}
}

describe("PrimaryNav", () => {
  const items = getNavItems(pt.ui.nav);

  beforeEach(() => {
    Object.defineProperty(window, "IntersectionObserver", {
      configurable: true,
      writable: true,
      value: FakeIntersectionObserver,
    });
    document.body.innerHTML = items.map((item) => `<section id="${item.id}"></section>`).join("");
  });

  it("tem Sobre, Habilidades, Projetos e Contatos, nessa ordem", () => {
    render(<PrimaryNav items={items} label="Navegação principal" />);
    expect(screen.getAllByRole("link").map((link) => link.textContent)).toEqual([
      "Sobre",
      "Habilidades",
      "Projetos",
      "Contatos",
    ]);
  });

  it("marca a seção visível com aria-current", () => {
    render(<PrimaryNav items={items} label="Navegação principal" />);
    const skills = document.getElementById("habilidades");
    if (!skills) throw new Error("seção não encontrada");

    act(() => notifyIntersection([{ isIntersecting: true, target: skills }]));
    expect(screen.getByRole("link", { name: "Habilidades" })).toHaveAttribute(
      "aria-current",
      "location",
    );
    expect(screen.getByRole("link", { name: "Sobre" })).not.toHaveAttribute("aria-current");

    act(() => notifyIntersection([{ isIntersecting: false, target: skills }]));
    expect(screen.getByRole("link", { name: "Habilidades" })).not.toHaveAttribute("aria-current");
  });
});
