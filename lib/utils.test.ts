import { cn } from "./utils";

describe("cn", () => {
  it("mantém o tamanho de fonte do tema junto de uma cor", () => {
    expect(cn("text-label", "text-muted-foreground")).toBe("text-label text-muted-foreground");
    expect(cn("text-lead font-bold", "text-nav-foreground")).toBe(
      "text-lead font-bold text-nav-foreground",
    );
  });

  it("mantém a sombra do tema junto da cor da sombra", () => {
    expect(cn("hover:shadow-tile-glow", "hover:shadow-tech-java/40")).toBe(
      "hover:shadow-tile-glow hover:shadow-tech-java/40",
    );
  });

  it("troca a largura máxima do tema pela que vem depois", () => {
    expect(cn("mx-auto max-w-page px-4", "max-w-wide")).toBe("mx-auto px-4 max-w-wide");
  });

  it("continua resolvendo conflitos reais (o último vence)", () => {
    expect(cn("text-label", "text-lead")).toBe("text-lead");
    expect(cn("px-2", "px-4")).toBe("px-4");
  });
});
