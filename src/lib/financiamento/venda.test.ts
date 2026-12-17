import { describe, expect, it } from "vitest";
import { simularVenda, type EntradaVenda } from "./venda";

const base: EntradaVenda = {
  anunciado: 300_000,
  descontoPct: 0,
  corretagemPct: 0,
  anuncios: 0,
  documentos: 0,
  regularizacao: 0,
  preparacao: 0,
  mesesParado: 0,
  custoMes: 0,
  ajudaComprador: 0,
  saldoDevedor: 0,
  dividas: 0,
  imposto: null,
};

describe("simulador de venda", () => {
  it("sem custos, fica tudo", () => {
    const r = simularVenda(base);
    expect(r.liquido).toBe(300_000);
    expect(r.custos).toEqual([]);
    expect(r.fatia).toBe(1);
  });

  it("desconto primeiro, comissão sobre o preço fechado", () => {
    const r = simularVenda({ ...base, descontoPct: 5, corretagemPct: 6 });
    expect(r.fechado).toBe(285_000);
    expect(r.corretagem).toBeCloseTo(17_100, 2);
    expect(r.liquido).toBeCloseTo(267_900, 2);
  });

  it("soma documentos, contas do imóvel parado e ajuda ao comprador", () => {
    const r = simularVenda({ ...base, documentos: 500, mesesParado: 4, custoMes: 700, ajudaComprador: 1 });
    expect(r.totalCustos).toBe(500 + 2_800 + 3_000);
    expect(r.liquido).toBe(300_000 - 6_300);
  });

  it("quitação do financiamento e dívidas saem do preço", () => {
    const r = simularVenda({ ...base, saldoDevedor: 120_000, dividas: 1_500 });
    expect(r.quitacoes.map((q) => q.id)).toEqual(["saldo", "dividas"]);
    expect(r.liquido).toBe(178_500);
  });

  it("imposto usa o preço fechado com a corretagem abatida", () => {
    const mes = { ano: 2026, mes: 12 };
    const r = simularVenda({
      ...base,
      corretagemPct: 5,
      imposto: { compra: 200_000, custosCompra: 0, reformas: 0, aquisicao: mes, alienacao: mes, unicoImovel: false, reaplicado: 0 },
    });
    // 300 mil − 15 mil de corretagem − 200 mil de custo = 85 mil de lucro; 15% = 12.750
    expect(r.ganho?.ganho).toBe(85_000);
    expect(r.imposto).toBeCloseTo(12_750, 2);
    expect(r.liquido).toBeCloseTo(300_000 - 15_000 - 12_750, 2);
  });

  it("único imóvel até R$ 440 mil fica isento", () => {
    const mes = { ano: 2026, mes: 12 };
    const r = simularVenda({ ...base, imposto: { compra: 100_000, custosCompra: 0, reformas: 0, aquisicao: mes, alienacao: mes, unicoImovel: true, reaplicado: 0 } });
    expect(r.ganho?.isencao).toBe("unico-imovel");
    expect(r.imposto).toBe(0);
  });

  it("ignora valores negativos", () => {
    const r = simularVenda({ ...base, documentos: -100, descontoPct: -5 });
    expect(r.liquido).toBe(300_000);
  });
});
