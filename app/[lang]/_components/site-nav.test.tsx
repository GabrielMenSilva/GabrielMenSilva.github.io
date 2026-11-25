import { act, fireEvent, render, screen, within } from "@testing-library/react";

import { en } from "@/content/en";
import { pt } from "@/content/pt";

import { getNavItems, toSectionPath } from "./nav-items";
import { SiteNav } from "./site-nav";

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

const items = getNavItems(pt.ui.nav);

function renderNav(dictionary = pt, locale: "pt" | "en" = "pt") {
  return render(
    <SiteNav locale={locale} ui={dictionary.ui} items={getNavItems(dictionary.ui.nav)} />,
  );
}

/** Simula a seção `id` cruzando a linha de leitura da tela. */
function scrollTo(id: string) {
  const section = document.getElementById(id);
  if (!section) throw new Error(`seção ${id} não encontrada`);
  act(() => notifyIntersection([{ isIntersecting: true, target: section }]));
}

function primaryNav() {
  return screen.getByRole("navigation", { name: pt.ui.primaryNavigation });
}

describe("SiteNav", () => {
  beforeEach(() => {
    Object.defineProperty(window, "IntersectionObserver", {
      configurable: true,
      writable: true,
      value: FakeIntersectionObserver,
    });
    document.body.innerHTML = items.map((item) => `<section id="${item.id}"></section>`).join("");
  });

  afterEach(() => {
    window.location.hash = "";
  });

  it("tem os 6 links na ordem das seções", () => {
    renderNav();
    expect(
      within(primaryNav())
        .getAllByRole("link")
        .map((link) => link.textContent),
    ).toEqual(["Início", "Sobre", "Habilidades", "Projetos", "Trajetória", "Contato"]);
  });

  it("marca a seção visível com aria-current e mostra o caminho dela", () => {
    const { container } = renderNav();
    scrollTo("habilidades");

    const links = within(primaryNav());
    expect(links.getByRole("link", { name: "Habilidades" })).toHaveAttribute(
      "aria-current",
      "true",
    );
    expect(links.getByRole("link", { name: "Sobre" })).not.toHaveAttribute("aria-current");
    expect(container).toHaveTextContent("~/habilidades");

    const skills = document.getElementById("habilidades");
    if (!skills) throw new Error("seção não encontrada");
    act(() => notifyIntersection([{ isIntersecting: false, target: skills }]));
    expect(links.getByRole("link", { name: "Habilidades" })).not.toHaveAttribute("aria-current");
  });

  it("o caminho segue o idioma e não tem acento", () => {
    expect(toSectionPath("Trajetória")).toBe("~/trajetoria");
    const { container } = renderNav(en, "en");
    scrollTo("trajetoria");
    expect(container).toHaveTextContent("~/journey");
  });

  it("o PT | EN leva para a seção ativa, mesmo sem hash na URL", () => {
    renderNav();
    scrollTo("projetos");
    expect(screen.getByRole("link", { name: /Inglês/ })).toHaveAttribute("href", "/en/#projetos");
  });

  describe("painel do celular", () => {
    function openDrawer() {
      const button = screen.getByRole("button", { name: pt.ui.openMenu });
      fireEvent.click(button);
      return { button, dialog: screen.getByRole("dialog", { name: pt.ui.primaryNavigation }) };
    }

    it("abre como diálogo modal, com o foco no primeiro link", () => {
      renderNav();
      const { button, dialog } = openDrawer();
      expect(button).toHaveAttribute("aria-expanded", "true");
      expect(dialog).toHaveAttribute("aria-modal", "true");
      expect(within(dialog).getByRole("link", { name: "Início" })).toHaveFocus();
    });

    it("marca a seção ativa também no painel", () => {
      renderNav();
      scrollTo("contato");
      const { dialog } = openDrawer();
      expect(within(dialog).getByRole("link", { name: "Contato" })).toHaveAttribute(
        "aria-current",
        "true",
      );
    });

    it("prende o foco: Tab no último volta ao primeiro, Shift+Tab no primeiro vai ao último", () => {
      renderNav();
      const { dialog } = openDrawer();
      const focusable = Array.from(dialog.querySelectorAll<HTMLElement>("a[href], button"));
      const first = focusable[0];
      const last = focusable.at(-1);
      if (!first || !last) throw new Error("painel sem foco");

      last.focus();
      fireEvent.keyDown(last, { key: "Tab" });
      expect(first).toHaveFocus();

      fireEvent.keyDown(first, { key: "Tab", shiftKey: true });
      expect(last).toHaveFocus();
    });

    it("Esc fecha e devolve o foco ao botão de menu", () => {
      renderNav();
      const { button, dialog } = openDrawer();
      fireEvent.keyDown(dialog, { key: "Escape" });
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
      expect(button).toHaveFocus();
      expect(button).toHaveAttribute("aria-expanded", "false");
    });

    it("fecha ao escolher um link e trava a rolagem só enquanto está aberto", () => {
      renderNav();
      const { dialog } = openDrawer();
      expect(document.documentElement).toHaveClass("overflow-hidden");
      fireEvent.click(within(dialog).getByRole("link", { name: "Projetos" }));
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
      expect(document.documentElement).not.toHaveClass("overflow-hidden");
    });
  });
});
