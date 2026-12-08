import { render, screen } from "@testing-library/react";

import { PROFILE } from "@/content/profile";
import { pt } from "@/content/pt";

import { SiteFooter } from "./site-footer";

describe("SiteFooter", () => {
  it("usa o mesmo vidro e a mesma marca da barra de navegação", () => {
    render(<SiteFooter footer={pt.footer} ui={pt.ui} />);
    const footer = screen.getByRole("contentinfo");
    expect(footer).toHaveClass("bg-nav-glass", "border-nav-border", "after:animate-nav-sheen");
    expect(screen.getByRole("link", { name: PROFILE.name })).toHaveAttribute("href", "#inicio");
  });

  it("tem LinkedIn, GitHub e voltar ao topo", () => {
    render(<SiteFooter footer={pt.footer} ui={pt.ui} />);
    expect(screen.getByRole("link", { name: /^LinkedIn/ })).toHaveAttribute(
      "href",
      PROFILE.links.linkedin,
    );
    expect(screen.getByRole("link", { name: /^GitHub/ })).toHaveAttribute(
      "href",
      PROFILE.links.github,
    );
    expect(screen.getByRole("link", { name: "Voltar ao topo" })).toHaveAttribute("href", "#inicio");
    expect(screen.getByText(pt.footer.tagline)).toBeInTheDocument();
  });
});
