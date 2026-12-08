import { render, screen } from "@testing-library/react";

import { en } from "@/content/en";
import { pt } from "@/content/pt";

import { JourneySection } from "./journey-section";

describe("JourneySection", () => {
  it("só tem trabalho, do mais recente para o mais antigo, com o período de cada item", () => {
    render(<JourneySection journey={pt.journey} />);
    const titles = screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent);
    expect(titles).toEqual(["Estágio em TI", "Serviço Militar", "Jovem Aprendiz"]);
    expect(screen.getByText("Março a setembro de 2026")).toBeInTheDocument();
  });

  it("não mostra formação nem certificado", () => {
    render(<JourneySection journey={pt.journey} />);
    expect(screen.queryByText(/Bacharelado/)).not.toBeInTheDocument();
    expect(screen.queryByText(/Melhor Apresentação/)).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /certificado/i })).not.toBeInTheDocument();
  });

  it("a linha do tempo anima com a rolagem e é só decoração", () => {
    const { container } = render(<JourneySection journey={en.journey} />);
    const line = container.querySelector(".animate-timeline-draw");
    expect(line).toHaveAttribute("aria-hidden", "true");
    const dots = container.querySelectorAll(".animate-timeline-dot");
    expect(dots).toHaveLength(en.journey.items.length);
    for (const dot of dots) expect(dot).toHaveAttribute("aria-hidden", "true");
  });
});
