import { fireEvent, render, screen } from "@testing-library/react";

import { mockMatchMedia, REDUCED_MOTION_QUERY } from "@/test-utils/match-media";

import { HeroCta } from "./hero-cta";

const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";

/** Classes que movem o botão: subida/escala (translate, scale) e o brilho (animate). */
const MOVEMENT_CLASS = /(^|:)-?(translate|scale|animate)-/;

function renderCta(variant: "primary" | "secondary" = "primary") {
  render(
    <HeroCta href="#projetos" variant={variant}>
      Ver projetos
    </HeroCta>,
  );
  const link = screen.getByRole("link", { name: "Ver projetos" });
  const wrapper = link.parentElement;
  if (!wrapper) throw new Error("botão sem wrapper");
  wrapper.getBoundingClientRect = () => new DOMRect(100, 100, 200, 48);
  return { link, wrapper };
}

describe("HeroCta", () => {
  afterEach(() => mockMatchMedia([]));

  it.each(["primary", "secondary"] as const)(
    "o botão %s é um link acessível para a âncora, sem seta",
    (variant) => {
      const { link } = renderCta(variant);
      expect(link).toHaveAttribute("href", "#projetos");
      expect(link).toHaveAccessibleName("Ver projetos");
      expect(link).not.toHaveTextContent("→");
    },
  );

  it.each(["primary", "secondary"] as const)(
    "no botão %s, todo movimento fica atrás de motion-safe (some com movimento reduzido)",
    (variant) => {
      const { link } = renderCta(variant);
      const movement = link.className.split(/\s+/).filter((name) => MOVEMENT_CLASS.test(name));
      expect(movement.length).toBeGreaterThan(0);
      for (const name of movement) expect(name).toMatch(/^motion-safe:/);
    },
  );

  it("só o primário tem sombra e brilho", () => {
    const { link } = renderCta("primary");
    expect(link.className).toMatch(/\bshadow-glow\b/);
    expect(link.className).toMatch(/animate-button-shine/);
  });

  it("com mouse, segue o cursor no máximo 6px e volta ao centro ao sair", () => {
    mockMatchMedia([FINE_POINTER_QUERY]);
    const { wrapper } = renderCta();

    fireEvent.mouseMove(wrapper, { clientX: 300, clientY: 100 });
    expect(wrapper.style.getPropertyValue("--magnet-x")).toBe("6.00px");
    expect(wrapper.style.getPropertyValue("--magnet-y")).toBe("-6.00px");

    fireEvent.mouseLeave(wrapper);
    expect(wrapper.style.getPropertyValue("--magnet-x")).toBe("");
  });

  it("sem efeito magnético com movimento reduzido ou em tela de toque", () => {
    mockMatchMedia([FINE_POINTER_QUERY, REDUCED_MOTION_QUERY]);
    const reduced = renderCta();
    fireEvent.mouseMove(reduced.wrapper, { clientX: 300, clientY: 100 });
    expect(reduced.wrapper.style.getPropertyValue("--magnet-x")).toBe("");
  });

  it("sem efeito magnético sem ponteiro fino (celular)", () => {
    mockMatchMedia([]);
    const { wrapper } = renderCta("secondary");
    fireEvent.mouseMove(wrapper, { clientX: 300, clientY: 100 });
    expect(wrapper.style.getPropertyValue("--magnet-x")).toBe("");
  });
});
