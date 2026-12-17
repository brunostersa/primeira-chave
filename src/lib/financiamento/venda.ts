/**
 * Quanto sobra para quem vende: do preço anunciado até o dinheiro que fica no bolso.
 *
 * Regras de mercado usadas (conferidas em 17/12/2026):
 * - Escritura e registro são do comprador, salvo combinado diferente: Código Civil, art. 490.
 *   O ITBI também (o imposto é de quem compra, pela lei de cada cidade). Pagar parte é negociação.
 * - Comissão do corretor: em geral 5% a 6% do preço nas cidades; o CRECI de cada estado publica a
 *   tabela de referência. Quem contrata o corretor paga, quase sempre o vendedor.
 * - Imposto sobre o lucro: ganho-capital.ts, com a corretagem da venda já abatida.
 */

import { ganhoDeCapital, type Mes, type ResultadoGanho } from "./ganho-capital";

export type EntradaVenda = {
  /** O preço do anúncio. */
  anunciado: number;
  /** Desconto dado na negociação, em % do anunciado. */
  descontoPct: number;
  /** Comissão do corretor, em % do preço fechado (0 = venda direta). */
  corretagemPct: number;
  /** Anúncios em portais e fotos, no total, para quem vende sem corretor. */
  anuncios: number;
  /** Certidões, matrícula atualizada e cópias. */
  documentos: number;
  /** Averbação de obra, habite-se, planta: o que falta para a matrícula bater com o imóvel. */
  regularizacao: number;
  /** Pintura, reparos e limpeza para vender. */
  preparacao: number;
  /** Meses com o imóvel vazio até vender e o custo de cada mês (IPTU, condomínio, luz, água). */
  mesesParado: number;
  custoMes: number;
  /** % do preço fechado que o vendedor topou pagar do ITBI e do cartório do comprador. */
  ajudaComprador: number;
  /** Saldo do financiamento que precisa ser quitado na venda. */
  saldoDevedor: number;
  /** IPTU e condomínio atrasados. */
  dividas: number;
  /** Dados para o imposto; null = não calcular. */
  imposto: null | {
    compra: number;
    custosCompra: number;
    reformas: number;
    aquisicao: Mes;
    alienacao: Mes;
    unicoImovel: boolean;
    reaplicado: number;
  };
};

export type LinhaVenda = { id: string; rotulo: string; valor: number };

export type ResultadoVenda = {
  fechado: number;
  desconto: number;
  corretagem: number;
  /** Custos da venda, sem o imposto e sem as dívidas: o que a escolha de mercado muda. */
  custos: LinhaVenda[];
  totalCustos: number;
  ganho: ResultadoGanho | null;
  imposto: number;
  /** Dívidas que saem do preço no dia da venda. */
  quitacoes: LinhaVenda[];
  liquido: number;
  /** O líquido em fração do preço anunciado. */
  fatia: number;
};

const positivo = (x: number) => (Number.isFinite(x) && x > 0 ? x : 0);

export function simularVenda(e: EntradaVenda): ResultadoVenda {
  const anunciado = positivo(e.anunciado);
  const desconto = (anunciado * Math.min(100, positivo(e.descontoPct))) / 100;
  const fechado = anunciado - desconto;
  const corretagem = (fechado * positivo(e.corretagemPct)) / 100;
  const ajuda = (fechado * positivo(e.ajudaComprador)) / 100;

  const custos: LinhaVenda[] = [
    { id: "corretagem", rotulo: "Comissão do corretor", valor: corretagem },
    { id: "anuncios", rotulo: "Anúncios e fotos", valor: positivo(e.anuncios) },
    { id: "documentos", rotulo: "Certidões", valor: positivo(e.documentos) },
    { id: "regularizacao", rotulo: "Regularização da matrícula", valor: positivo(e.regularizacao) },
    { id: "preparacao", rotulo: "Reparos e regularização", valor: positivo(e.preparacao) },
    { id: "parado", rotulo: "Contas enquanto não vende", valor: positivo(e.mesesParado) * positivo(e.custoMes) },
    { id: "ajuda", rotulo: "Custos do comprador que você assumiu", valor: ajuda },
  ].filter((l) => l.valor > 0);
  const totalCustos = custos.reduce((s, l) => s + l.valor, 0);

  const ganho = e.imposto
    ? ganhoDeCapital({
        compra: positivo(e.imposto.compra),
        custosCompra: positivo(e.imposto.custosCompra),
        corretagemCompra: 0,
        reformas: positivo(e.imposto.reformas),
        juros: 0,
        venda: fechado,
        corretagemVenda: corretagem,
        aquisicao: e.imposto.aquisicao,
        alienacao: e.imposto.alienacao,
        unicoImovel: e.imposto.unicoImovel,
        reaplicado: positivo(e.imposto.reaplicado),
      })
    : null;
  const imposto = ganho?.imposto ?? 0;

  const quitacoes: LinhaVenda[] = [
    { id: "saldo", rotulo: "Quitação do financiamento", valor: positivo(e.saldoDevedor) },
    { id: "dividas", rotulo: "Dívidas quitadas na venda", valor: positivo(e.dividas) },
  ].filter((l) => l.valor > 0);

  const liquido = fechado - totalCustos - imposto - quitacoes.reduce((s, l) => s + l.valor, 0);
  return { fechado, desconto, corretagem, custos, totalCustos, ganho, imposto, quitacoes, liquido, fatia: anunciado > 0 ? liquido / anunciado : 0 };
}

/** Os jeitos de vender mais comuns, com o que costumam custar. Valores de partida, todos editáveis. */
export const MODOS_VENDA = {
  corretor: { rotulo: "Com corretor", resumo: "Ele anuncia, mostra e cuida dos papéis.", corretagemPct: 5, anuncios: 0, mesesParado: 4 },
  exclusividade: { rotulo: "Imobiliária com exclusividade", resumo: "Só uma imobiliária anuncia, por um prazo.", corretagemPct: 5, anuncios: 0, mesesParado: 4 },
  direto: { rotulo: "Vender sozinho", resumo: "Sem comissão, mas você anuncia, mostra e cuida dos papéis.", corretagemPct: 0, anuncios: 600, mesesParado: 6 },
} as const;

export type ModoVenda = keyof typeof MODOS_VENDA;

/** Certidões do vendedor e do imóvel: estimativa para um casal, varia por estado e cartório. */
export const DOCUMENTOS_PADRAO = 500;

export type EntradaComprador = {
  preco: number;
  /** Comprador financia? Se não, paga tudo à vista. */
  financia: boolean;
  /** Valor que o engenheiro do banco dá ao imóvel. */
  avaliacao: number;
  /** Quanto da avaliação o banco empresta, de 0 a 1. */
  cota: number;
  /** % do preço de ITBI e de cartório (escritura e registro). */
  itbiPct: number;
  cartorioPct: number;
  /** Tarifa de avaliação do banco, em % do preço. */
  tarifaPct: number;
  /** % do preço que o vendedor assumiu dos custos do comprador. */
  assumidoPct: number;
};

export type ResultadoComprador = {
  financiado: number;
  entrada: number;
  itbi: number;
  cartorio: number;
  tarifa: number;
  /** O que o vendedor topou pagar dos custos acima. */
  assumido: number;
  /** Dinheiro do bolso do comprador: entrada + custos − o que o vendedor assumiu. */
  total: number;
  /** Quanto a avaliação abaixo do preço aumentou a entrada (0 se não aumentou). */
  pesoAvaliacao: number;
  /** Avaliação que faria o banco financiar o preço todo. */
  avaliacaoParaZerar: number;
};

/** O lado de quem compra: o banco empresta a cota da avaliação, nunca mais que o preço. */
export function ladoComprador(e: EntradaComprador): ResultadoComprador {
  const preco = positivo(e.preco);
  const cota = Math.min(1, positivo(e.cota));
  const financiado = e.financia ? Math.min(cota * positivo(e.avaliacao), preco) : 0;
  const entrada = preco - financiado;
  const itbi = (preco * positivo(e.itbiPct)) / 100;
  const cartorio = (preco * positivo(e.cartorioPct)) / 100;
  const tarifa = e.financia ? (preco * positivo(e.tarifaPct)) / 100 : 0;
  const assumido = Math.min(itbi + cartorio, (preco * positivo(e.assumidoPct)) / 100);
  const pesoAvaliacao = e.financia ? Math.max(0, Math.min(cota * preco, preco) - financiado) : 0;
  return { financiado, entrada, itbi, cartorio, tarifa, assumido, total: entrada + itbi + cartorio + tarifa - assumido, pesoAvaliacao, avaliacaoParaZerar: cota > 0 ? preco / cota : 0 };
}
