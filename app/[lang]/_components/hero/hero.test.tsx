import { act, fireEvent, render, screen } from "@testing-library/react";

import { pt } from "@/content/pt";
import { mockMatchMedia, REDUCED_MOTION_QUERY } from "@/test-utils/match-media";

import { BinaryHeadline } from "./binary-headline";
import { Hero } from "./hero";
import { HeroScene } from "./hero-scene";

/** O canvas real não roda no jsdom; o dublê expõe as props que importam. */
jest.mock("./globe-canvas", () => ({
  __esModule: true,
  default: ({
    prefersReducedMotion,
    isPaused,
  }: {
    prefersReducedMotion: boolean;
    isPaused: boolean;
  }) => (
    <div
      data-testid="globe"
      data-reduced-motion={String(prefersReducedMotion)}
      data-paused={String(isPaused)}
    />
  ),
}));

describe("Hero", () => {
  /** Espera o globo (next/dynamic) terminar de carregar, evitando updates fora do act(). */
  afterEach(async () => {
    await screen.findByTestId("globe");
  });

  it("expõe um h1 legível por leitores de tela, com nome, cargo e frase", () => {
    render(<Hero hero={pt.hero} />);
    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading).toHaveTextContent(pt.hero.eyebrow);
    expect(heading).toHaveTextContent(pt.hero.headline);
  });

  it("descreve a cena animada para leitores de tela", () => {
    render(<Hero hero={pt.hero} />);
    expect(screen.getByRole("img", { name: pt.hero.sceneDescription })).toBeInTheDocument();
  });

  it("leva aos projetos, ao contato e à seção Sobre", () => {
    render(<Hero hero={pt.hero} />);
    expect(screen.getByRole("link", { name: pt.hero.primaryCta })).toHaveAttribute(
      "href",
      "#projetos",
    );
    expect(screen.getByRole("link", { name: pt.hero.secondaryCta })).toHaveAttribute(
      "href",
      "#contato",
    );
    expect(screen.getByRole("link", { name: pt.hero.scrollCue })).toHaveAttribute("href", "#sobre");
  });
});

describe("Hero com prefers-reduced-motion", () => {
  beforeEach(() => {
    mockMatchMedia([REDUCED_MOTION_QUERY]);
  });

  it("entrega o quadro estático do globo e não mostra o botão de pausa", async () => {
    render(<HeroScene description="cena" pauseLabel="Pausar" playLabel="Retomar" />);
    const globe = await screen.findByTestId("globe");
    expect(globe).toHaveAttribute("data-reduced-motion", "true");
    expect(screen.queryByRole("button", { name: "Pausar" })).not.toBeInTheDocument();
  });

  it("não roda a onda binária no título", () => {
    const requestFrame = jest.spyOn(window, "requestAnimationFrame");
    render(<BinaryHeadline text="Código que conecta" />);
    expect(requestFrame).not.toHaveBeenCalled();
    expect(screen.getByTestId("binary-headline").querySelectorAll("[data-bit]")).toHaveLength(0);
    requestFrame.mockRestore();
  });
});

describe("Hero com movimento permitido", () => {
  it("anima o globo e permite pausar e retomar (WCAG 2.2.2)", async () => {
    render(<HeroScene description="cena" pauseLabel="Pausar" playLabel="Retomar" />);
    const globe = await screen.findByTestId("globe");
    expect(globe).toHaveAttribute("data-reduced-motion", "false");

    const pauseButton = screen.getByRole("button", { name: "Pausar" });
    fireEvent.click(pauseButton);
    expect(globe).toHaveAttribute("data-paused", "true");
    expect(screen.getByRole("button", { name: "Retomar" })).toHaveAttribute("aria-pressed", "true");

    fireEvent.click(screen.getByRole("button", { name: "Retomar" }));
    expect(globe).toHaveAttribute("data-paused", "false");
  });

  it("agenda a onda binária no título", () => {
    const requestFrame = jest.spyOn(window, "requestAnimationFrame").mockImplementation(() => 1);
    act(() => {
      render(<BinaryHeadline text="Código" />);
    });
    expect(requestFrame).toHaveBeenCalled();
    requestFrame.mockRestore();
  });
});
