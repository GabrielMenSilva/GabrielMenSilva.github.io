import { render, screen } from "@testing-library/react";

import { pt } from "@/content/pt";

import { JourneySection } from "./journey-section";

describe("JourneySection", () => {
  it("lista a trajetória do mais recente para o mais antigo, com o período de cada item", () => {
    render(<JourneySection journey={pt.journey} opensInNewTab={pt.ui.opensInNewTab} />);
    const titles = screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent);
    expect(titles[0]).toBe("Bacharelado em Sistemas de Informação");
    expect(titles.at(-1)).toBe("Jovem Aprendiz");
    expect(screen.getByText("Março a setembro de 2026")).toBeInTheDocument();
  });

  it("não usa rótulos de tipo acima dos itens", () => {
    render(<JourneySection journey={pt.journey} opensInNewTab={pt.ui.opensInNewTab} />);
    expect(screen.queryByText("Formação")).not.toBeInTheDocument();
    expect(screen.queryByText("Reconhecimento")).not.toBeInTheDocument();
  });
});
