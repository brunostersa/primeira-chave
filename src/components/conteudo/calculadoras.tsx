"use client";

import type React from "react";
import { useState, useSyncExternalStore } from "react";
import { Card } from "@/components/ui/card";
import { cn } from "@/components/ui/utils";
import { CampoDinheiro } from "@/components/simulador/campos";
import { custosDaCompra, TABELAS_REGISTRO, type Uf } from "@/lib/financiamento/custos";
import { ganhoDeCapital, type Mes, type ResultadoGanho } from "@/lib/financiamento/ganho-capital";
import { PARAMS } from "@/lib/financiamento/params";
import { DOCUMENTOS_PADRAO, MODOS_VENDA, simularVenda, type ModoVenda } from "@/lib/financiamento/venda";
import { brl } from "@/lib/format";

/** Calculadora de ITBI: valor × alíquota da cidade. A base é o maior entre preço e valor venal. */
export function CalculadoraItbi({ aliquotaPadrao }: { aliquotaPadrao: number }) {
  const [valor, setValor] = useState(250_000);
  const [aliquota, setAliquota] = useState(aliquotaPadrao);
  const itbi = (valor * aliquota) / 100;
  return (
    <Card variant="strong" className="grid gap-5 md:grid-cols-[1fr_1fr]">
      <div className="flex flex-col gap-4">
        <CampoDinheiro id="itbi-valor" rotulo="Valor do imóvel (o maior entre o preço e o valor da prefeitura)" valor={valor} onChange={setValor} />
        <div className="flex flex-col gap-2">
          <label htmlFor="itbi-aliquota" className="text-[15px] font-semibold">
            Alíquota da sua cidade (%)
          </label>
          <input
            id="itbi-aliquota"
            type="number"
            step="0.1"
            min="0"
            max="10"
            value={aliquota}
            onChange={(e) => setAliquota(Number(e.target.value) || 0)}
            className="w-32 rounded-xl border-[1.5px] border-ink bg-surface px-4 py-3 font-display text-2xl"
          />
          <span className="text-sm text-ink-2">A maioria das cidades cobra entre 2% e 3% (Goiânia, 2%; São Paulo, 3%, com 0,5% na parte financiada pelo SFH em imóveis mais baratos). Confira no site da prefeitura.</span>
        </div>
      </div>
      <div className="flex flex-col justify-center gap-1 rounded-xl bg-mark p-5">
        <span className="text-sm">ITBI a pagar</span>
        <b className="font-display text-5xl leading-none tabular-nums">{brl(itbi)}</b>
        <span className="text-sm">O FGTS não paga o ITBI: esse valor sai do seu bolso.</span>
      </div>
    </Card>
  );
}

const mesTexto = (m: Mes) => `${m.ano}-${String(m.mes).padStart(2, "0")}`;
const lerMes = (v: string): Mes | null => {
  const [ano, mes] = v.split("-").map(Number);
  return ano > 1900 && mes >= 1 && mes <= 12 ? { ano, mes } : null;
};
const semAssinatura = () => () => {};
const MES_DO_BUILD: Mes = { ano: 2026, mes: 11 };
let hojeCache: Mes | null = null;
const mesDeHoje = () => {
  const d = new Date();
  if (!hojeCache || hojeCache.ano !== d.getFullYear() || hojeCache.mes !== d.getMonth() + 1) hojeCache = { ano: d.getFullYear(), mes: d.getMonth() + 1 };
  return hojeCache;
};
const mesDoBuild = () => MES_DO_BUILD;
const pct = (x: number) => `${Math.round(x * 100)}%`;

function CampoMes({ id, rotulo, valor, onChange }: { id: string; rotulo: string; valor: Mes; onChange: (m: Mes) => void }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-[15px] font-semibold">
        {rotulo}
      </label>
      <input
        id={id}
        type="month"
        min="1950-01"
        value={mesTexto(valor)}
        onChange={(e) => {
          const m = lerMes(e.target.value);
          if (m) onChange(m);
        }}
        className="h-[62px] w-full max-w-xs rounded-xl border-[1.5px] border-ink bg-surface px-4 font-display text-xl"
      />
    </div>
  );
}

/** Uma etapa da conta, numerada e separada da anterior por um traço. */
function Grupo({ n, titulo, children }: { n: number; titulo: string; children: React.ReactNode }) {
  return (
    <fieldset className="border-line [&:not(:first-child)]:border-t [&:not(:first-child)]:pt-6">
      {/* float + w-full: a legend vira bloco normal e fica dentro do traço do separador */}
      <legend className="float-left mb-4 flex w-full items-center gap-3">
        <span className="grid size-7 shrink-0 place-items-center rounded-full bg-ink font-mono text-xs text-paper">{n}</span>
        <span className="font-display text-xl font-semibold leading-tight">{titulo}</span>
      </legend>
      <div className="clear-left flex flex-col gap-4">{children}</div>
    </fieldset>
  );
}

/** ITBI + escritura e registro da compra, estimados pelos padrões do simulador. */
const PCT_CUSTOS_COMPRA = PARAMS.itbi + PARAMS.cartorio;

/** Caixa de marcar que, marcada, abre o campo que depende dela. */
function Marcar({ marcado, onChange, extra, children }: { marcado: boolean; onChange: (v: boolean) => void; extra?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <label className="flex items-start gap-3 text-[15px]">
        <input type="checkbox" checked={marcado} onChange={(e) => onChange(e.target.checked)} className="mt-1 size-5 shrink-0 accent-ink" />
        <span>{children}</span>
      </label>
      {marcado && extra}
    </div>
  );
}

type LinhaConta = { sinal: "" | "−" | "=" | "×"; rotulo: string; valor?: number; detalhe?: string; final?: boolean };

/** A conta "de armar": sinal à esquerda, valores alinhados à direita e um traço antes de cada resultado. */
function Conta({ linhas, rotulo = "A conta do imposto" }: { linhas: LinhaConta[]; rotulo?: string }) {
  return (
    <div className="mt-1 flex flex-col rounded-lg bg-paper/60 px-4 py-3 text-[15px]" role="table" aria-label={rotulo}>
      {linhas.map((l, i) => {
        const resultado = l.sinal === "=";
        return (
          <div
            key={i}
            role="row"
            className={cn(
              "grid grid-cols-[1.25rem_minmax(0,1fr)_auto] items-baseline gap-x-2 py-1",
              resultado && "mt-1 border-t-[1.5px] border-ink pt-2 font-semibold",
              l.final && "border-double border-t-4",
            )}
          >
            <span role="cell" aria-hidden className="font-mono text-lg leading-none text-ink-2">
              {l.sinal}
            </span>
            <span role="cell">
              {l.rotulo}
              {l.detalhe && <span className="block text-xs font-normal text-ink-2">{l.detalhe}</span>}
            </span>
            <span role="cell" className={cn("text-right font-mono tabular-nums", l.final && "text-lg")}>
              {l.valor === undefined ? "" : brl(l.valor)}
            </span>
          </div>
        );
      })}
    </div>
  );
}

const MOTIVO: Record<NonNullable<ResultadoGanho["isencao"]>, string> = {
  "pequeno-valor": "Venda de até R$ 35 mil no mês é isenta.",
  "unico-imovel": "Único imóvel vendido por até R$ 440 mil: isento.",
  reaplicacao: "Todo o dinheiro vai para outro residencial em 180 dias: isento.",
  "antes-1969": "Imóvel comprado até 1969 tem redução de 100%: isento.",
};

/**
 * Estimativa do imposto sobre ganho de capital na venda (pessoa física). Tudo o que a Receita
 * deixa abater do custo e da venda, os redutores por tempo de posse e as isenções; regras e
 * fontes em src/lib/financiamento/ganho-capital.ts.
 */
export function CalculadoraGanhoCapital() {
  const [compra, setCompra] = useState(180_000);
  const [aquisicao, setAquisicao] = useState<Mes>({ ano: 2016, mes: 6 });
  const [reformas, setReformas] = useState(30_000);
  const [venda, setVenda] = useState(280_000);
  const [pagouCustos, setPagouCustos] = useState(true);
  const [corretorVenda, setCorretorVenda] = useState(true);
  const [pctCorretorVenda, setPctCorretorVenda] = useState(6);
  const [unico, setUnico] = useState(false);
  const [recompra, setRecompra] = useState(false);
  const [reaplicado, setReaplicado] = useState(0);
  // A venda é "este mês" para quem abre a página, não o mês do build estático.
  const alienacao = useSyncExternalStore(semAssinatura, mesDeHoje, mesDoBuild);

  const custosCompra = pagouCustos ? Math.round((compra * PCT_CUSTOS_COMPRA) / 100) : 0;
  const corretagemVenda = corretorVenda ? (venda * pctCorretorVenda) / 100 : 0;
  const r = ganhoDeCapital({
    compra,
    custosCompra,
    corretagemCompra: 0,
    reformas,
    juros: 0,
    venda,
    corretagemVenda,
    aquisicao,
    alienacao,
    unicoImovel: unico,
    reaplicado: recompra ? reaplicado : 0,
  });
  // A conta armada, de cima para baixo: cada "=" fecha a subtração de cima.
  const conta: LinhaConta[] = [{ sinal: "", rotulo: "Venda", valor: venda }];
  if (corretagemVenda > 0) conta.push({ sinal: "−", rotulo: `Corretagem (${String(pctCorretorVenda).replace(".", ",")}%)`, valor: corretagemVenda });
  conta.push({ sinal: "−", rotulo: "Custo do imóvel", valor: r.custo, detalhe: [`compra ${brl(compra)}`, reformas > 0 && `reformas ${brl(reformas)}`, custosCompra > 0 && `ITBI e cartório ${brl(custosCompra)}`].filter(Boolean).join(" + ") });
  conta.push({ sinal: "=", rotulo: "Lucro (ganho de capital)", valor: r.ganho });
  if (!r.isencao) {
    const reducao = r.ganho * r.reducaoTempo;
    const isentoNovo = (r.ganho - reducao) * r.isentoReaplicacao;
    if (reducao >= 1 || isentoNovo >= 1) {
      if (reducao >= 1) conta.push({ sinal: "−", rotulo: `Desconto por tempo de posse (${pct(r.reducaoTempo)})`, valor: reducao });
      if (isentoNovo >= 1) conta.push({ sinal: "−", rotulo: `Parte isenta pelo novo imóvel (${pct(r.isentoReaplicacao)})`, valor: isentoNovo });
      conta.push({ sinal: "=", rotulo: "Base do imposto", valor: r.base });
    }
    conta.push({ sinal: "×", rotulo: r.base > 5_000_000 ? "Alíquota (15% a 22,5%, por faixa)" : "Alíquota de 15%" });
    conta.push({ sinal: "=", rotulo: "Imposto", valor: r.imposto, final: true });
  }

  return (
    <Card variant="strong" className="grid gap-6 md:grid-cols-[1fr_1fr]">
      <div className="flex flex-col gap-6">
        <Grupo n={1} titulo="Na compra">
          <CampoDinheiro id="gc-compra" rotulo="Quanto você pagou no imóvel" ajuda="O que consta na matrícula ou na escritura" valor={compra} onChange={setCompra} />
          <CampoMes id="gc-aquisicao" rotulo="Quando comprou" valor={aquisicao} onChange={setAquisicao} />
          <CampoDinheiro id="gc-reforma" rotulo="Reformas e obras com nota fiscal" valor={reformas} onChange={setReformas} />
          <Marcar marcado={pagouCustos} onChange={setPagouCustos}>
            Paguei ITBI, escritura e registro <span className="text-ink-2">(estimamos {brl(Math.round((compra * PCT_CUSTOS_COMPRA) / 100))})</span>
          </Marcar>
        </Grupo>
        <Grupo n={2} titulo="Na venda">
          <CampoDinheiro id="gc-venda" rotulo="Por quanto vai vender" valor={venda} onChange={setVenda} />
          <Marcar marcado={corretorVenda} onChange={setCorretorVenda} extra={
              <div className="max-w-xs">
                <div className="flex flex-col gap-3">
                  <div className="flex items-baseline justify-between gap-3">
                    <label htmlFor="gc-pct-venda" className="text-[15px] font-semibold">
                      Comissão do corretor
                    </label>
                    <output htmlFor="gc-pct-venda" className="font-display text-xl font-semibold tabular-nums">
                      {String(pctCorretorVenda).replace(".", ",")}% · {brl(corretagemVenda)}
                    </output>
                  </div>
                  <input
                    id="gc-pct-venda"
                    type="range"
                    min={0}
                    max={10}
                    step={0.5}
                    value={pctCorretorVenda}
                    onChange={(e) => setPctCorretorVenda(Number(e.target.value))}
                    className="h-2 w-full cursor-pointer accent-ink"
                  />
                  <div className="flex justify-between font-mono text-xs text-muted">
                    <span>0%</span>
                    <span>10%</span>
                  </div>
                </div>
              </div>
            }
          >
            Vou pagar corretor
          </Marcar>
        </Grupo>
        <Grupo n={3} titulo="Possíveis cenários de isenção">
          <Marcar marcado={unico} onChange={setUnico}>
            É meu único imóvel e não vendi outro nos últimos 5 anos
          </Marcar>
          <Marcar
            marcado={recompra}
            onChange={(v) => {
              setRecompra(v);
              if (v && !reaplicado) setReaplicado(Math.round(venda - corretagemVenda));
            }}
            extra={<CampoDinheiro id="gc-reaplicado" rotulo="Quanto vai usar nele (a isenção é proporcional)" valor={reaplicado} onChange={setReaplicado} />}
          >
            Vou comprar outro imóvel residencial em até 180 dias <span className="text-ink-2">(uma vez a cada 5 anos)</span>
          </Marcar>
        </Grupo>
        <span className="text-sm text-ink-2">Custos, comissão e reformas só abatem com comprovante e se estiverem na sua declaração do imposto de renda. Corretor pago na compra e juros do financiamento também podem abater: confirme com um contador.</span>
      </div>
      <div className="flex flex-col justify-start gap-3 self-start rounded-xl bg-mark p-5 md:sticky md:top-24">
        <span className="text-sm">Imposto estimado</span>
        <b className="font-display text-5xl leading-none tabular-nums">{r.isencao ? "Isento" : brl(r.imposto)}</b>
        <span className="text-sm">{r.isencao ? MOTIVO[r.isencao] : "Se vender este mês. A conta:"}</span>
        <Conta linhas={conta} />
        <span className="text-sm">Estimativa com as regras da Receita. Confirme com um contador antes de vender e pague por DARF até o último dia útil do mês seguinte.</span>
      </div>
    </Card>
  );
}

/**
 * Custos da compra além da entrada: ITBI + registro pela tabela do estado + avaliação.
 * SP e GO com tabela oficial; os demais estados ficam na estimativa do motor.
 */
export function CalculadoraCustos() {
  const [uf, setUf] = useState<Uf | "outro">("SP");
  const [valor, setValor] = useState(300_000);
  const [financiado, setFinanciado] = useState(240_000);
  const [itbiPct, setItbiPct] = useState(PARAMS.itbi);
  const [primeiro, setPrimeiro] = useState(false);
  const c = custosDaCompra({ uf, valor, financiado, itbiPct, primeiroImovelSfh: primeiro });
  const t = uf === "outro" ? null : TABELAS_REGISTRO[uf];
  const desconto = primeiro && financiado > 0;
  const linhas: [string, number][] = [
    ["ITBI", c.itbi],
    [desconto ? "Cartório (−50%)" : "Cartório", c.registro],
    ["Avaliação do banco", c.avaliacao],
  ];
  return (
    <Card variant="strong" className="grid gap-5 md:grid-cols-[1fr_1fr]">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <label htmlFor="custos-uf" className="text-[15px] font-semibold">
            Estado do imóvel
          </label>
          <select
            id="custos-uf"
            value={uf}
            onChange={(e) => setUf(e.target.value as Uf | "outro")}
            className="h-12 rounded-xl border-[1.5px] border-ink bg-surface px-4 text-[17px]"
          >
            <option value="SP">São Paulo</option>
            <option value="GO">Goiás</option>
            <option value="outro">Outro estado (estimativa)</option>
          </select>
        </div>
        <CampoDinheiro id="custos-valor" rotulo="Valor do imóvel" valor={valor} onChange={setValor} />
        <CampoDinheiro id="custos-financiado" rotulo="Quanto o banco vai financiar (0 se for à vista)" valor={financiado} onChange={setFinanciado} />
        <div className="flex flex-col gap-2">
          <label htmlFor="custos-itbi" className="text-[15px] font-semibold">
            ITBI da sua cidade (%)
          </label>
          <input
            id="custos-itbi"
            type="number"
            step="0.1"
            min="0"
            max="10"
            value={itbiPct}
            onChange={(e) => setItbiPct(Number(e.target.value) || 0)}
            className="w-32 rounded-xl border-[1.5px] border-ink bg-surface px-4 py-3 font-display text-2xl"
          />
        </div>
        <label className="flex items-start gap-3 text-[15px]">
          <input type="checkbox" checked={primeiro} onChange={(e) => setPrimeiro(e.target.checked)} className="mt-1 size-5 accent-ink" />
          É o meu primeiro imóvel residencial e vou financiar pelo SFH
        </label>
      </div>
      <div className="flex flex-col justify-center gap-3 rounded-xl bg-mark p-5">
        <span className="text-sm">Separe, além da entrada</span>
        <b className="font-display text-5xl leading-none tabular-nums">{brl(c.total)}</b>
        <span className="text-sm">{c.pct.toFixed(1).replace(".", ",")}% do valor do imóvel</span>
        <dl className="flex flex-col gap-1 border-t border-ink/20 pt-3 text-[15px]">
          {linhas.map(([rotulo, v]) => (
            <div key={rotulo} className="flex justify-between gap-3">
              <dt>{rotulo}</dt>
              <dd className="font-semibold tabular-nums">{brl(v)}</dd>
            </div>
          ))}
        </dl>
        <span className="text-sm">
          {t ? `Tabela de ${t.estado} 2026, com taxas.` : "Cartório estimado: confira no da sua cidade."}
          {desconto && ` Sem o desconto, ${brl(c.registroSemDesconto)}: peça no cartório.`}
        </span>
      </div>
    </Card>
  );
}

const virgula = (x: number) => String(x).replace(".", ",");

/** Deslizador de porcentagem com o valor em reais ao lado. */
function Porcentagem({ id, rotulo, valor, onChange, max, passo = 0.5, reais }: { id: string; rotulo: string; valor: number; onChange: (v: number) => void; max: number; passo?: number; reais: number }) {
  return (
    <div className="flex max-w-xs flex-col gap-3">
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-[15px] font-semibold">
          {rotulo}
        </label>
        <output htmlFor={id} className="font-display text-xl font-semibold tabular-nums">
          {virgula(valor)}% · {brl(reais)}
        </output>
      </div>
      <input id={id} type="range" min={0} max={max} step={passo} value={valor} onChange={(e) => onChange(Number(e.target.value))} className="h-2 w-full cursor-pointer accent-ink" />
      <div className="flex justify-between font-mono text-xs text-muted">
        <span>0%</span>
        <span>{max}%</span>
      </div>
    </div>
  );
}

/** Escolha única em cartões: o jeito de vender, quem paga o cartório, como o comprador paga. */
function Opcoes<T extends string>({ nome, legenda, valor, onChange, opcoes }: { nome: string; legenda: string; valor: T; onChange: (v: T) => void; opcoes: { id: T; rotulo: string; resumo: string }[] }) {
  return (
    <div role="radiogroup" aria-label={legenda} className="flex flex-col gap-2">
      <span className="text-[15px] font-semibold">{legenda}</span>
      {opcoes.map((o) => (
        <label
          key={o.id}
          className={cn(
            "flex cursor-pointer items-start gap-3 rounded-xl border-[1.5px] px-4 py-3 text-[15px] transition-colors",
            valor === o.id ? "border-ink bg-mark-soft" : "border-line bg-surface hover:border-ink",
          )}
        >
          <input type="radio" name={nome} value={o.id} checked={valor === o.id} onChange={() => onChange(o.id)} className="mt-1 size-4 shrink-0 accent-ink" />
          <span>
            <b className="font-semibold">{o.rotulo}</b>
            <span className="block text-sm text-ink-2">{o.resumo}</span>
          </span>
        </label>
      ))}
    </div>
  );
}

type QuemPaga = "comprador" | "cartorio" | "tudo";
const QUEM_PAGA: Record<QuemPaga, { rotulo: string; resumo: string; pct: number }> = {
  comprador: { rotulo: "O comprador", resumo: "É o padrão da lei: ITBI, escritura e registro ficam com quem compra.", pct: 0 },
  cartorio: { rotulo: "Eu pago o cartório", resumo: `Escritura e registro, perto de ${virgula(PARAMS.cartorio)}% do preço. Ajuda a fechar com quem está sem dinheiro para os custos.`, pct: PARAMS.cartorio },
  tudo: { rotulo: "Eu pago ITBI e cartório", resumo: `Perto de ${virgula(PARAMS.itbi + PARAMS.cartorio)}% do preço. Vira argumento forte, mas sai do seu bolso.`, pct: PARAMS.itbi + PARAMS.cartorio },
};

type Pagamento = "financiado" | "avista";
const QUANDO_RECEBE: Record<Pagamento, string> = {
  financiado: "A parte à vista chega no sinal ou na assinatura; a do banco, depois do registro do contrato (em geral 30 a 60 dias depois de assinar).",
  avista: "Comprador à vista: você recebe na escritura, ou parte no sinal e o resto na escritura, como estiver no contrato.",
};

/**
 * Simulador de venda: do preço anunciado ao que fica no bolso de quem vende. Escolhas de mercado
 * (corretor, desconto, quem paga o cartório), documentos, contas do imóvel parado, dívidas e o
 * imposto sobre o lucro. Regras em src/lib/financiamento/venda.ts.
 */
export function SimuladorVenda() {
  const [anunciado, setAnunciado] = useState(350_000);
  const [descontoPct, setDescontoPct] = useState(5);
  const [modo, setModo] = useState<ModoVenda>("corretor");
  const [corretagemPct, setCorretagemPct] = useState<number>(MODOS_VENDA.corretor.corretagemPct);
  const [anuncios, setAnuncios] = useState<number>(MODOS_VENDA.corretor.anuncios);
  const [quemPaga, setQuemPaga] = useState<QuemPaga>("comprador");
  const [pagamento, setPagamento] = useState<Pagamento>("financiado");
  const [entrada, setEntrada] = useState(70_000);
  const [documentos, setDocumentos] = useState(DOCUMENTOS_PADRAO);
  const [temRegularizar, setTemRegularizar] = useState(false);
  const [regularizacao, setRegularizacao] = useState(3_000);
  const [preparacao, setPreparacao] = useState(0);
  const [vazio, setVazio] = useState(false);
  const [meses, setMeses] = useState<number>(MODOS_VENDA.corretor.mesesParado);
  const [custoMes, setCustoMes] = useState(700);
  const [financiado, setFinanciado] = useState(false);
  const [saldo, setSaldo] = useState(100_000);
  const [atrasados, setAtrasados] = useState(false);
  const [dividas, setDividas] = useState(1_000);
  const [comImposto, setComImposto] = useState(true);
  const [compra, setCompra] = useState(220_000);
  const [aquisicao, setAquisicao] = useState<Mes>({ ano: 2018, mes: 3 });
  const [reformas, setReformas] = useState(0);
  const [unico, setUnico] = useState(false);
  const [recompra, setRecompra] = useState(false);
  const alienacao = useSyncExternalStore(semAssinatura, mesDeHoje, mesDoBuild);

  const escolherModo = (m: ModoVenda) => {
    setModo(m);
    setCorretagemPct(MODOS_VENDA[m].corretagemPct);
    setAnuncios(MODOS_VENDA[m].anuncios);
    setMeses(MODOS_VENDA[m].mesesParado);
  };

  const fechadoAntes = anunciado * (1 - descontoPct / 100);
  const corretagemAntes = (fechadoAntes * corretagemPct) / 100;
  const r = simularVenda({
    anunciado,
    descontoPct,
    corretagemPct,
    anuncios: modo === "direto" ? anuncios : 0,
    documentos,
    regularizacao: temRegularizar ? regularizacao : 0,
    preparacao,
    mesesParado: vazio ? meses : 0,
    custoMes,
    ajudaComprador: QUEM_PAGA[quemPaga].pct,
    saldoDevedor: financiado ? saldo : 0,
    dividas: atrasados ? dividas : 0,
    imposto: comImposto
      ? {
          compra,
          custosCompra: Math.round((compra * PCT_CUSTOS_COMPRA) / 100),
          reformas,
          aquisicao,
          alienacao,
          unicoImovel: unico,
          // Quem compra outro residencial em 180 dias com o dinheiro todo: isento (proporcional na vida real).
          reaplicado: recompra ? Math.round(fechadoAntes - corretagemAntes) : 0,
        }
      : null,
  });

  const conta: LinhaConta[] = [{ sinal: "", rotulo: "Preço anunciado", valor: anunciado }];
  if (r.desconto > 0) {
    conta.push({ sinal: "−", rotulo: `Desconto na negociação (${virgula(descontoPct)}%)`, valor: r.desconto });
    conta.push({ sinal: "=", rotulo: "Preço fechado", valor: r.fechado });
  }
  for (const l of r.custos) conta.push({ sinal: "−", rotulo: l.id === "corretagem" ? `${l.rotulo} (${virgula(corretagemPct)}%)` : l.rotulo, valor: l.valor });
  if (comImposto) {
    const g = r.ganho;
    conta.push({
      sinal: "−",
      rotulo: "Imposto sobre o lucro",
      valor: r.imposto,
      detalhe: g?.isencao ? MOTIVO[g.isencao] : g && g.ganho <= 0 ? "Sem lucro, sem imposto." : g ? `15% sobre ${brl(g.base)} de lucro tributável` : undefined,
    });
  }
  for (const q of r.quitacoes) conta.push({ sinal: "−", rotulo: q.rotulo, valor: q.valor });
  conta.push({ sinal: "=", rotulo: "Fica no seu bolso", valor: r.liquido, final: true });
  const aVista = Math.min(Math.max(0, entrada), r.fechado);
  const doBanco = r.fechado - aVista;

  const modos = (Object.keys(MODOS_VENDA) as ModoVenda[]).map((id) => ({ id, rotulo: MODOS_VENDA[id].rotulo, resumo: MODOS_VENDA[id].resumo }));

  return (
    <Card variant="strong" className="grid gap-6 md:grid-cols-[1fr_1fr]">
      <div className="flex flex-col gap-6">
        <Grupo n={1} titulo="O preço">
          <CampoDinheiro id="sv-anunciado" rotulo="Por quanto vai anunciar" ajuda="Compare com vizinhos parecidos e com a avaliação que o banco do comprador vai fazer" valor={anunciado} onChange={setAnunciado} />
          <Porcentagem id="sv-desconto" rotulo="Desconto na negociação" valor={descontoPct} onChange={setDescontoPct} max={15} reais={r.desconto} />
          <span className="text-sm text-ink-2">Quase todo comprador pede desconto. Entre 3% e 10% é comum; quem anuncia acima do mercado acaba dando mais.</span>
        </Grupo>
        <Grupo n={2} titulo="Como vender">
          <Opcoes nome="sv-modo" legenda="Quem vai vender" valor={modo} onChange={escolherModo} opcoes={modos} />
          {modo === "direto" ? (
            <CampoDinheiro id="sv-anuncios" rotulo="Anúncios em portais e fotos, no total" valor={anuncios} onChange={setAnuncios} />
          ) : (
            <>
              <Porcentagem id="sv-corretagem" rotulo="Comissão" valor={corretagemPct} onChange={setCorretagemPct} max={10} reais={corretagemAntes} />
              <span className="text-sm text-ink-2">Em geral de 5% a 6% do preço fechado; o CRECI do seu estado publica a tabela de referência. Quem contrata o corretor paga. Combine por escrito antes de anunciar.</span>
            </>
          )}
          <Opcoes nome="sv-quem-paga" legenda="Quem paga ITBI, escritura e registro" valor={quemPaga} onChange={setQuemPaga} opcoes={(Object.keys(QUEM_PAGA) as QuemPaga[]).map((id) => ({ id, ...QUEM_PAGA[id] }))} />
          <Opcoes
            nome="sv-pagamento"
            legenda="Como o comprador vai pagar"
            valor={pagamento}
            onChange={setPagamento}
            opcoes={[
              { id: "financiado", rotulo: "Financiado ou com FGTS", resumo: "O caso mais comum. O imóvel passa pela avaliação do banco dele." },
              { id: "avista", rotulo: "À vista", resumo: "Recebe mais rápido. Costuma pedir mais desconto." },
            ]}
          />
          {pagamento === "financiado" && (
            <CampoDinheiro
              id="sv-entrada"
              rotulo="Quanto o comprador paga à vista"
              ajuda="Sinal e entrada, do bolso dele. O banco paga o resto depois do registro"
              valor={entrada}
              onChange={setEntrada}
            />
          )}
        </Grupo>
        <Grupo n={3} titulo="Documentos e preparação">
          <CampoDinheiro id="sv-documentos" rotulo="Certidões e documentos" ajuda="Matrícula atualizada com ônus, certidões de ações e protestos, IPTU e condomínio. Varia por estado e cartório" valor={documentos} onChange={setDocumentos} />
          <Marcar marcado={temRegularizar} onChange={setTemRegularizar} extra={<CampoDinheiro id="sv-regularizacao" rotulo="Quanto custa regularizar" ajuda="Planta, habite-se e averbação no cartório" valor={regularizacao} onChange={setRegularizacao} />}>
            Tem obra ou ampliação que não está na matrícula
          </Marcar>
          <CampoDinheiro id="sv-preparacao" rotulo="Pintura, reparos e limpeza" ajuda="O que vai gastar para o imóvel aparecer bem nas fotos e na visita" valor={preparacao} onChange={setPreparacao} />
          <Marcar
            marcado={vazio}
            onChange={setVazio}
            extra={
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                  <label htmlFor="sv-meses" className="text-[15px] font-semibold">
                    Meses até vender
                  </label>
                  <input
                    id="sv-meses"
                    type="number"
                    min="0"
                    max="36"
                    value={meses}
                    onChange={(e) => setMeses(Math.max(0, Number(e.target.value) || 0))}
                    className="w-32 rounded-xl border-[1.5px] border-ink bg-surface px-4 py-3 font-display text-2xl"
                  />
                </div>
                <CampoDinheiro id="sv-custo-mes" rotulo="IPTU, condomínio, luz e água por mês" valor={custoMes} onChange={setCustoMes} />
              </div>
            }
          >
            O imóvel vai ficar vazio até vender
          </Marcar>
        </Grupo>
        <Grupo n={4} titulo="Dívidas do imóvel">
          <Marcar marcado={financiado} onChange={setFinanciado} extra={<CampoDinheiro id="sv-saldo" rotulo="Saldo para quitar" ajuda="Peça o valor de quitação ao seu banco: ele sai do preço no dia da venda" valor={saldo} onChange={setSaldo} />}>
            Ainda estou pagando o financiamento
          </Marcar>
          <Marcar marcado={atrasados} onChange={setAtrasados} extra={<CampoDinheiro id="sv-dividas" rotulo="IPTU e condomínio atrasados" valor={dividas} onChange={setDividas} />}>
            Tenho IPTU ou condomínio atrasado
          </Marcar>
        </Grupo>
        <Grupo n={5} titulo="Imposto sobre o lucro">
          <Marcar
            marcado={comImposto}
            onChange={setComImposto}
            extra={
              <div className="flex flex-col gap-4">
                <CampoDinheiro id="sv-compra" rotulo="Quanto você pagou no imóvel" ajuda="O que consta na escritura e na sua declaração" valor={compra} onChange={setCompra} />
                <CampoMes id="sv-aquisicao" rotulo="Quando comprou" valor={aquisicao} onChange={setAquisicao} />
                <CampoDinheiro id="sv-reformas" rotulo="Reformas já feitas, com nota fiscal" valor={reformas} onChange={setReformas} />
                <Marcar marcado={unico} onChange={setUnico}>
                  É meu único imóvel e não vendi outro nos últimos 5 anos
                </Marcar>
                <Marcar marcado={recompra} onChange={setRecompra}>
                  Vou usar todo o dinheiro em outro imóvel residencial em até 180 dias
                </Marcar>
              </div>
            }
          >
            Calcular o imposto <span className="text-ink-2">(estimamos ITBI e cartório da sua compra em {virgula(PCT_CUSTOS_COMPRA)}%)</span>
          </Marcar>
        </Grupo>
      </div>
      <div className="flex flex-col justify-start gap-3 self-start rounded-xl bg-mark p-5 md:sticky md:top-24">
        <span className="text-sm">Fica no seu bolso</span>
        <b className="font-display text-5xl leading-none tabular-nums">{brl(r.liquido)}</b>
        <span className="text-sm">
          {Math.round(r.fatia * 100)}% do preço anunciado. Custos da venda: <span className="whitespace-nowrap">{brl(r.totalCustos + r.imposto)}</span>.
        </span>
        <Conta linhas={conta} rotulo="A conta da venda" />
        {pagamento === "financiado" ? (
          <div className="flex flex-col gap-2 border-t border-ink/20 pt-3 text-sm">
            <dl className="flex flex-col gap-1 text-[15px]">
              <div className="flex justify-between gap-3">
                <dt>À vista, do comprador</dt>
                <dd className="font-semibold tabular-nums">{brl(aVista)}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt>Do banco, depois do registro</dt>
                <dd className="font-semibold tabular-nums">{brl(doBanco)}</dd>
              </div>
            </dl>
            {doBanco > r.fechado * 0.8 && <span className="font-semibold">O banco costuma financiar até 80%: a parte à vista precisa ser de pelo menos {brl(Math.ceil(r.fechado * 0.2))}.</span>}
            <span>{QUANDO_RECEBE.financiado} Custos, imposto e quitação saem desses valores.</span>
          </div>
        ) : (
          <span className="text-sm">{QUANDO_RECEBE.avista}</span>
        )}
        <span className="text-sm">Estimativa para você se planejar. Confirme comissão, certidões e imposto com o corretor, o cartório e um contador.</span>
      </div>
    </Card>
  );
}
