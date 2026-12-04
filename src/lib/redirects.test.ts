import { describe, expect, it } from "vitest";
// O config do Next e JS puro (ESM): importado como esta, sem copia da regra.
import nextConfig from "../../next.config.mjs";

describe("redirects das paginas antigas do studio", () => {
  it("leva Compacto e Duo (nos 3 idiomas) para o Studio 20 m², com 301", async () => {
    const rules = await nextConfig.redirects!();
    const expected = [
      ["/studios/studio-compacto", "/studios/studio-20m2"],
      ["/studios/studio-duo", "/studios/studio-20m2"],
      ["/es/studios/studio-compacto", "/es/studios/studio-20m2"],
      ["/es/studios/studio-duo", "/es/studios/studio-20m2"],
      ["/en/studios/studio-compacto", "/en/studios/studio-20m2"],
      ["/en/studios/studio-duo", "/en/studios/studio-20m2"],
    ];
    for (const [source, destination] of expected) {
      expect(rules, source).toContainEqual({ source, destination, statusCode: 301 });
    }
  });
});
