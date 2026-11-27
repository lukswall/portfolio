import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";

import RootLayout, { metadata } from "@/app/layout";

describe("RootLayout", () => {
  it("define html em pt-BR e renderiza os filhos no body", () => {
    const html = renderToString(
      <RootLayout>
        <main>conteúdo</main>
      </RootLayout>,
    );

    expect(html).toContain('<html lang="pt-BR">');
    expect(html).toContain("<body>");
    expect(html).toContain("<main>conteúdo</main>");
  });

  it("expõe metadata de título e descrição", () => {
    expect(metadata.title).toBe("Lucas Wallace — Desenvolvedor Front-end");
    expect(metadata.description).toMatch(/portfólio de lucas wallace/i);
  });
});
