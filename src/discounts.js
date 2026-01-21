const DESCONTO_TECNOLOGIA = 0.2;

function arredondar(valor) {
  // evita erros de float comuns em JS
  return Math.round((valor + Number.EPSILON) * 100) / 100;
}

function validarLivro(livro) {
  if (!livro || typeof livro !== "object") throw new TypeError("Livro inválido.");
  if (typeof livro.tema !== "string" || livro.tema.trim() === "") throw new TypeError("Tema inválido.");
  if (typeof livro.preco !== "number" || Number.isNaN(livro.preco)) throw new TypeError("Preço inválido.");
  if (livro.preco < 0) throw new RangeError("Preço não pode ser negativo.");
}

function precoComDesconto(livro) {
  validarLivro(livro);

  const temaNormalizado = livro.tema.trim().toLowerCase();
  const aplica = temaNormalizado === "tecnologia";

  const precoFinal = aplica ? livro.preco * (1 - DESCONTO_TECNOLOGIA) : livro.preco;
  return arredondar(precoFinal);
}

function aplicarDescontoEmLista(livros) {
  if (!Array.isArray(livros)) throw new TypeError("Esperado um array de livros.");

  return livros.map((livro) => ({
    ...livro,
    precoFinal: precoComDesconto(livro),
    descontoAplicado: livro.tema.trim().toLowerCase() === "tecnologia" ? 0.2 : 0
  }));
}

module.exports = {
  precoComDesconto,
  aplicarDescontoEmLista,
};
