import { isFillMarker, stripFillMarkers, toPublishableText } from "./fill-marker";

describe("fill-marker", () => {
  it("reconhece o marcador inteiro, e só ele", () => {
    expect(isFillMarker("[PREENCHER: data]")).toBe(true);
    expect(isFillMarker("Texto [PREENCHER: data]")).toBe(false);
  });

  it("remove marcadores e o espaço que sobra", () => {
    expect(stripFillMarkers("Serviço Militar, 2024 a 2025. [PREENCHER: uma situação real]")).toBe(
      "Serviço Militar, 2024 a 2025.",
    );
    expect(stripFillMarkers("Antes [PREENCHER: x] depois")).toBe("Antes depois");
  });

  it("em desenvolvimento devolve o texto inteiro, com o marcador", () => {
    expect(toPublishableText("[PREENCHER: x]", true)).toBe("[PREENCHER: x]");
  });

  it("em produção tira o marcador e descarta o que não tem conteúdo real", () => {
    expect(toPublishableText("Noções de MySQL.", false)).toBe("Noções de MySQL.");
    expect(toPublishableText("Projetos no GitHub. [PREENCHER: x]", false)).toBe(
      "Projetos no GitHub.",
    );
    expect(toPublishableText("[PREENCHER: onde você usou]", false)).toBeNull();
  });
});
