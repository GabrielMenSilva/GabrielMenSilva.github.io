import { act, render, screen } from "@testing-library/react";

import { pt } from "@/content/pt";
import { getLocaleHref } from "@/lib/locale-href";

import { LanguageSwitcher } from "./language-switcher";

describe("getLocaleHref", () => {
  it("leva para a home do idioma mantendo a seção", () => {
    expect(getLocaleHref("en", "#projetos")).toBe("/en/#projetos");
    expect(getLocaleHref("pt", "")).toBe("/pt/");
  });

  it("descarta hashes que não são âncoras simples", () => {
    expect(getLocaleHref("en", "#<script>")).toBe("/en/");
    expect(getLocaleHref("en", "projetos")).toBe("/en/");
  });
});

describe("LanguageSwitcher", () => {
  afterEach(() => {
    window.location.hash = "";
  });

  function renderSwitcher() {
    return render(
      <LanguageSwitcher
        currentLocale="pt"
        labels={pt.ui.languages}
        groupLabel={pt.ui.languageSwitcher}
      />,
    );
  }

  it("marca o idioma atual e oferece o outro", () => {
    renderSwitcher();
    expect(screen.getByRole("link", { name: /Português/ })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: /Inglês/ })).toHaveAttribute("href", "/en/");
  });

  it("o nome acessível contém o texto visível (WCAG 2.5.3)", () => {
    renderSwitcher();
    expect(screen.getByRole("link", { name: "EN (Inglês)" })).toBeInTheDocument();
  });

  it("mantém o hash da seção atual ao trocar de idioma", () => {
    window.location.hash = "#projetos";
    renderSwitcher();
    expect(screen.getByRole("link", { name: /Inglês/ })).toHaveAttribute("href", "/en/#projetos");
  });

  it("prefere a seção ativa do scroll-spy ao hash da URL", () => {
    window.location.hash = "#sobre";
    render(
      <LanguageSwitcher
        currentLocale="pt"
        labels={pt.ui.languages}
        groupLabel={pt.ui.languageSwitcher}
        activeSectionId="trajetoria"
      />,
    );
    expect(screen.getByRole("link", { name: /Inglês/ })).toHaveAttribute("href", "/en/#trajetoria");
  });

  it("atualiza o link quando o usuário navega para outra seção", () => {
    renderSwitcher();
    act(() => {
      window.location.hash = "#contato";
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    });
    expect(screen.getByRole("link", { name: /Inglês/ })).toHaveAttribute("href", "/en/#contato");
  });
});
