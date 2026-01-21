const livros = require("../data/books.json");
const { precoComDesconto, aplicarDescontoEmLista } = require("../src/discounts");

describe("Regras de desconto", () => {
  test("deve aplicar 20% apenas para tema tecnologia (validação em lote)", () => {
    for (const livro of livros) {
      const precoFinal = precoComDesconto(livro);

      const tema = livro.tema.trim().toLowerCase();
      const esperado = tema === "tecnologia" ? Number((livro.preco * 0.8).toFixed(2)) : Number(livro.preco.toFixed(2));

      expect(precoFinal).toBe(esperado);
      expect(precoFinal).toBeLessThanOrEqual(Number(livro.preco.toFixed(2)));
    }
  });

  test("aplicarDescontoEmLista deve retornar livros com precoFinal e descontoAplicado", () => {
    const resultado = aplicarDescontoEmLista(livros);

    expect(resultado).toHaveLength(livros.length);

    for (let i = 0; i < resultado.length; i++) {
      const original = livros[i];
      const item = resultado[i];

      expect(item).toMatchObject({
        id: original.id,
        titulo: original.titulo,
        tema: original.tema,
        preco: original.preco
      });

      expect(typeof item.precoFinal).toBe("number");
      expect([0, 0.2]).toContain(item.descontoAplicado);

      const esperado = original.tema.trim().toLowerCase() === "tecnologia"
        ? Number((original.preco * 0.8).toFixed(2))
        : Number(original.preco.toFixed(2));

      expect(item.precoFinal).toBe(esperado);
    }
  });

  test("deve tratar tema com espaços e caixa alta/baixa", () => {
    const livro = { id: 999, titulo: "Teste", tema: "  TeCnOlOgIa  ", preco: 100 };
    expect(precoComDesconto(livro)).toBe(80);
  });

  test("deve lançar erro para preço negativo", () => {
    const livro = { id: 998, titulo: "Teste", tema: "tecnologia", preco: -1 };
    expect(() => precoComDesconto(livro)).toThrow("Preço não pode ser negativo.");
  });

  test("deve lançar erro para dados inválidos", () => {
    expect(() => precoComDesconto(null)).toThrow("Livro inválido.");
    expect(() => precoComDesconto({ tema: "", preco: 10 })).toThrow("Tema inválido.");
    expect(() => precoComDesconto({ tema: "tecnologia", preco: "10" })).toThrow("Preço inválido.");
  });
});