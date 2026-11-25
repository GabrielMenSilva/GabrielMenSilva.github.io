import { cn } from "./utils";

describe("cn", () => {
  it("mantém o tamanho de fonte do tema junto de uma cor", () => {
    expect(cn("text-label", "text-muted-foreground")).toBe("text-label text-muted-foreground");
    expect(cn("text-lead font-bold", "text-nav-foreground")).toBe(
      "text-lead font-bold text-nav-foreground",
    );
  });

  it("continua resolvendo conflitos reais (o último vence)", () => {
    expect(cn("text-label", "text-lead")).toBe("text-lead");
    expect(cn("px-2", "px-4")).toBe("px-4");
  });
});
