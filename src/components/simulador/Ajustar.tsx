"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/components/ui/utils";
import type { Bloqueio, Perfil, Resultado as R } from "@/lib/financiamento/engine";
import { evento } from "@/lib/evento";
import { brl, digitos, milhar, pct } from "@/lib/format";
import { REGRAS_MES_CURTO } from "@/lib/conteudo/regras";

type Props = {
  /** O H1 da página: com ele, o painel abre a tela do simulador (e o resumo preso some no computador). */
  titulo?: string;
  /** Os números ainda são os do exemplo. */
  exemplo?: boolean;
  perfil: Perfil;
  r: R | Bloqueio;
  mudar: (patch: Partial<Perfil>) => void;
  /** Volta para os números do exemplo. */
  onRefazer: () => void;
  /** As dívidas já ocupam o limite: os números são os de depois de quitá-las. */
  quitando?: boolean;
  className?: string;
};

/**
 * Os controles do simulador. Só o que mexe de verdade no número fica à vista (quem compra,
 * renda, idade, dinheiro guardado, FGTS e o imóvel); o resto fica em "Mais detalhes".
 * Tudo recalcula na hora.
 */
export function Ajustar({ titulo, exemplo, perfil, r, mudar, onRefazer, quitando, className }: Props) {
  const [detalhes, setDetalhes] = useState(false);
  const avisoFaixa = useAvisoFaixa(r);
  const ajustados = useRef(new Set<string>());

  // Quem chega por um atalho do resultado ("Mudar meus números") vê também os detalhes.
  useEffect(() => {
    const abrir = () => setDetalhes(true);
    window.addEventListener("ajustar:abrir", abrir);
    return () => window.removeEventListener("ajustar:abrir", abrir);
  }, []);

  const ajustar = (campo: string, patch: Partial<Perfil>) => {
    if (!ajustados.current.has(campo)) {
      ajustados.current.add(campo);
      evento("sim_ajuste", { campo });
    }
    mudar(patch);
  };

  const junto = perfil.quem === "junto";
  const temFgts = perfil.fgtsOpt === "sim" || perfil.fgtsOpt === "naosei";
  const extras = respostasExtras(perfil, junto);
  const pendentes = extras.filter((e) => e.valor === null).length + (temFgts && perfil.fgts3 === null ? 1 : 0);

  // Por que o FGTS informado não entrou na conta (a regra pede os 3 anos e nenhum imóvel no nome).
  const fgtsFora =
    perfil.fgtsOpt === "sim" && perfil.fgts > 0 && perfil.fgts3 === "sim" && perfil.imovel === "sim"
      ? "Fora da conta: quem tem imóvel residencial na cidade onde mora ou trabalha (ou nas vizinhas), ou um financiamento ativo pelo SFH, não usa o FGTS na compra. Se o seu imóvel fica em outra cidade, o FGTS pode entrar."
      : null;

  return (
    <section id="ajustar" aria-labelledby="ajustar-titulo" className={cn("scroll-mt-20 rounded-[var(--radius-card)] border-[1.5px] border-ink bg-surface", className)}>
      <Resumo r={r} quitando={quitando} faltam={pendentes} className={titulo ? "lg:hidden" : undefined} />

      <div className="flex flex-col gap-1.5 px-5 pt-4 sm:px-6">
        {titulo && <h1 className="font-mono text-xs uppercase tracking-[0.07em] text-ink-2">{titulo}</h1>}
        <h2 id="ajustar-titulo" className="font-display text-2xl font-semibold">
          Seus números
        </h2>
        <p className="text-[15px] text-ink-2">
          {exemplo ? "Começamos com um exemplo. Troque pelos seus números e o resultado muda na hora." : "Mude qualquer número e o resultado muda na hora."}
        </p>
      </div>

      {avisoFaixa && (
        <p role="status" className="mx-5 mt-3 rounded-lg bg-mark-soft px-3 py-2 text-[15px] sm:mx-6">
          {avisoFaixa}
        </p>
      )}

      <div className="mx-5 mt-4 flex flex-col gap-5 sm:mx-6">
        <Escolha
          rotulo="Vai comprar"
          valor={perfil.quem}
          opcoes={[
            ["sozinho", "Sozinho"],
            ["junto", "Com outra pessoa"],
          ]}
          onChange={(v) => ajustar("quem", { quem: v })}
        />
        <AjusteDinheiro
          id="ajuste-renda"
          rotulo={junto ? "Renda somada por mês" : "Renda por mês"}
          ajuda="Antes dos descontos."
          valor={perfil.renda}
          min={1000}
          max={30000}
          passo={100}
          onChange={(v) => ajustar("renda", { renda: v })}
        />
        <AjusteNumero
          id="ajuste-idade"
          rotulo={junto ? "Idade de quem é mais velho" : "Sua idade"}
          valor={perfil.idade ?? 30}
          min={18}
          max={80}
          onChange={(v) => ajustar("idade", { idade: v })}
        />
        <AjusteDinheiro
          id="ajuste-reserva"
          rotulo="Dinheiro guardado"
          valor={perfil.reservaOpt === "sim" ? perfil.reserva : 0}
          min={0}
          max={300000}
          passo={1000}
          onChange={(v) => ajustar("reserva", { reserva: v, reservaOpt: v > 0 ? "sim" : "nada" })}
        />
        <AjusteDinheiro
          id="ajuste-fgts"
          rotulo="Saldo do FGTS"
          ajuda={fgtsFora ?? (perfil.fgtsOpt === "naosei" ? "Você não sabe o saldo: teste um valor." : undefined)}
          valor={perfil.fgtsOpt === "sim" ? perfil.fgts : 0}
          min={0}
          max={150000}
          passo={1000}
          onChange={(v) =>
            ajustar("fgts", {
              fgts: v,
              // Zerar não apaga o "não sei": só quem informou um saldo volta para "não tem".
              fgtsOpt: v > 0 ? "sim" : perfil.fgtsOpt === "sim" ? "nao" : perfil.fgtsOpt,
            })
          }
        />
        {temFgts && (
          <Escolha
            rotulo="3 anos ou mais de carteira assinada, somando os empregos?"
            ajuda={perfil.fgts3 && perfil.fgts3 !== "sim" ? "Sem os 3 anos, o FGTS fica fora da compra." : "É a regra pra usar o FGTS na compra."}
            valor={perfil.fgts3}
            opcoes={[
              ["sim", "Sim"],
              ["nao", "Não"],
              ["naosei", "Não sei"],
            ]}
            onChange={(v) => ajustar("fgts3", { fgts3: v })}
          />
        )}
      </div>

      <Bloco titulo="O imóvel">
        <Escolha
          rotulo="Já tem um imóvel em vista?"
          valor={perfil.achou ?? "nao"}
          opcoes={[
            ["nao", "Ainda procurando"],
            ["sim", "Sim, já achei"],
          ]}
          onChange={(v) =>
            ajustar("achou", {
              achou: v,
              // Começa num preço que a renda aguenta, pra não abrir em branco.
              ...(v === "sim" && !perfil.valor ? { valor: !r.blocked && r.Vbank ? Math.round(r.Vbank / 5000) * 5000 : 200000 } : {}),
            })
          }
        />
        {perfil.achou === "sim" && (
          <AjusteDinheiro
            id="ajuste-preco"
            rotulo="Preço pedido"
            valor={perfil.valor}
            min={30000}
            max={1500000}
            passo={5000}
            onChange={(v) => ajustar("preco", { valor: v })}
          />
        )}
      </Bloco>

      <details
        id="mais-detalhes"
        open={detalhes}
        onToggle={(e) => setDetalhes((e.currentTarget as HTMLDetailsElement).open)}
        className="group mx-5 mt-5 scroll-mt-24 border-t border-line sm:mx-6"
      >
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 py-3 [&::-webkit-details-marker]:hidden">
          <span className="flex flex-col">
            <span className="font-semibold">Mais detalhes</span>
            <span className="text-sm text-ink-2">
              {pendentes > 0 ? `Opcional. ${pendentes === 1 ? "1 resposta deixa" : `${pendentes} respostas deixam`} o número mais preciso.` : "Dívidas, nome, imóvel no nome e avaliação do banco."}
            </span>
          </span>
          <span aria-hidden className="font-mono text-lg transition-transform group-open:rotate-45">
            +
          </span>
        </summary>
        <div className="flex flex-col gap-5 pb-4">
          {extras.map((e) => (
            <Escolha key={e.chave} rotulo={e.rotulo} ajuda={e.ajuda} valor={e.valor} opcoes={e.opcoes} onChange={(v) => ajustar(e.chave, e.patch(v))} />
          ))}
          {perfil.dividasOpt === "sim" && (
            <AjusteDinheiro
              id="ajuste-dividas"
              rotulo="Parcelas que já paga por mês"
              valor={perfil.dividas}
              min={0}
              max={Math.max(1000, Math.round((perfil.renda * 0.5) / 100) * 100)}
              passo={50}
              onChange={(v) => ajustar("dividas", { dividas: v })}
            />
          )}
          {perfil.achou === "sim" && (
            <>
              <Escolha
                rotulo="O imóvel é"
                valor={perfil.tipo}
                opcoes={[
                  ["usado", "Usado"],
                  ["novo", "Novo"],
                ]}
                onChange={(v) => ajustar("tipo", { tipo: v })}
              />
              <Escolha
                rotulo="O banco já avaliou esse imóvel?"
                ajuda="Ele financia sobre o valor da avaliação, sem passar do preço."
                valor={perfil.avaliou ? "sim" : "nao"}
                opcoes={[
                  ["nao", "Ainda não"],
                  ["sim", "Sim, tenho o laudo"],
                ]}
                onChange={(v) => ajustar("avaliou", { avaliou: v === "sim", ...(v === "sim" && !perfil.avalReal ? { avalReal: perfil.valor } : {}) })}
              />
              {perfil.avaliou && (
                <>
                  <AjusteDinheiro
                    id="ajuste-avaliacao"
                    rotulo="Valor da avaliação"
                    valor={perfil.avalReal}
                    min={Math.round((perfil.valor * 0.5) / 1000) * 1000}
                    max={Math.max(60000, Math.round((perfil.valor * 1.5) / 1000) * 1000)}
                    passo={1000}
                    onChange={(v) => ajustar("avaliacao", { avalReal: v })}
                  />
                  <DicaAvaliacao preco={perfil.valor} avaliacao={perfil.avalReal} />
                </>
              )}
            </>
          )}
        </div>
      </details>

      <div className="flex flex-col gap-2 border-t border-line px-5 py-3 sm:px-6">
        {!exemplo && (
          <button type="button" onClick={onRefazer} className="self-start text-sm font-semibold underline underline-offset-4">
            Voltar aos números do exemplo
          </button>
        )}
        <p className="text-sm text-muted">
          Estimativa com base nas regras da Caixa e do MCMV de {REGRAS_MES_CURTO}, que podem mudar a qualquer momento. Não é aprovação de crédito.
        </p>
      </div>
    </section>
  );
}

function Bloco({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <div className="mx-5 mt-5 flex flex-col gap-5 border-t border-line pt-4 sm:mx-6">
      <p className="font-mono text-xs uppercase tracking-[0.07em] text-ink-2">{titulo}</p>
      {children}
    </div>
  );
}

type Extra = {
  chave: string;
  rotulo: string;
  ajuda?: string;
  valor: string | null;
  opcoes: [string, string][];
  patch: (v: string) => Partial<Perfil>;
};

/** As respostas de "Mais detalhes". `valor === null`: ainda não respondida. */
function respostasExtras(p: Perfil, junto: boolean): Extra[] {
  return [
    {
      chave: "dividasOpt",
      rotulo: junto ? "Vocês pagam alguma parcela hoje?" : "Você paga alguma parcela hoje?",
      ajuda: "Carro, empréstimo, consignado, cartão parcelado. O banco desconta do espaço da parcela.",
      valor: p.dividasOpt,
      opcoes: [
        ["nao", "Não pago"],
        ["sim", "Sim, pago"],
      ],
      patch: (v) => {
        // "Sim" abre o campo do valor logo abaixo: leva a pessoa até ele.
        if (v === "sim") setTimeout(() => irParaAjuste("ajuste-dividas"), 60);
        return { dividasOpt: v as Perfil["dividasOpt"], ...(v === "nao" ? { dividas: 0 } : {}) };
      },
    },
    {
      chave: "imovel",
      rotulo: junto ? "Algum de vocês já tem imóvel no nome?" : "Você já tem algum imóvel no seu nome?",
      ajuda: "Conta imóvel residencial ou financiamento habitacional. Quem tem não entra no Minha Casa Minha Vida.",
      valor: p.imovel,
      opcoes: [
        ["nao", "Não"],
        ["sim", "Sim"],
      ],
      patch: (v) => ({ imovel: v as Perfil["imovel"] }),
    },
    {
      chave: "nome",
      rotulo: "Seu nome está limpo?",
      ajuda: "Com o nome negativado, o banco recusa o crédito.",
      valor: p.nome,
      opcoes: [
        ["sim", "Sim"],
        ["nao", "Tenho restrição"],
        ["naosei", "Não sei"],
      ],
      patch: (v) => ({ nome: v as Perfil["nome"] }),
    },
  ];
}

/** O que a avaliação muda, em uma frase (o banco empresta sobre o laudo, nunca acima do preço). */
function DicaAvaliacao({ preco, avaliacao }: { preco: number; avaliacao: number }) {
  if (!preco || !avaliacao) return null;
  const dif = Math.round((avaliacao / preco - 1) * 100);
  const [cor, texto] =
    dif >= 25
      ? ["bg-mark", <>Avaliado <b>{dif}% acima</b> do preço: o banco pode financiar o preço inteiro. Sobram só ITBI e cartório.</>]
      : dif > 0
        ? ["bg-mark-soft", <>Avaliado <b>{dif}% acima</b> do preço: a sua entrada diminui. A partir de 25% acima, ela pode zerar.</>]
        : dif < 0
          ? ["bg-bad-soft", <>Avaliado <b>{-dif}% abaixo</b> do preço: o banco calcula sobre o laudo, e a entrada sobe.</>]
          : ["bg-paper", <>Avaliado pelo mesmo valor do preço: a conta segue a regra de sempre.</>];
  return (
    <p role="status" className={cn("-mt-2 rounded-lg px-3 py-2.5 text-[15px] [&_b]:font-semibold", cor)}>
      {texto}
    </p>
  );
}

/** O número principal, preso no alto da tela enquanto o painel está à vista. */
function Resumo({ r, quitando, faltam, className }: { r: R | Bloqueio; quitando?: boolean; faltam: number; className?: string }) {
  let rotulo: string;
  let numero: string;
  let fatos: string[] = [];
  if (r.blocked) {
    rotulo = "Com essas respostas";
    numero = { idade: "Prazo curto pela idade", renda: "Parcela não cabe na renda", valor: "Falta o preço do imóvel" }[r.blocked];
  } else {
    const parcela = (r.prog.sistema === "sac" ? r.sac : r.price).first.pg;
    const falta = r.gap === 0 ? "Entrada coberta" : `Falta juntar ${brl(r.gap)}`;
    if (r.modo === "renda") {
      rotulo = quitando ? "Depois de quitar as parcelas, a renda aguenta até" : "A sua renda aguenta um imóvel de até";
      numero = brl(r.Vbank!);
      fatos = [`1ª parcela ${brl(parcela)}`, falta];
    } else {
      rotulo = quitando ? `Depois de quitar as parcelas, imóvel de ${brl(r.V)}` : `Imóvel de ${brl(r.V)}`;
      numero = falta;
      fatos = [`1ª parcela ${brl(parcela)}`, `Banco empresta ${brl(r.P)}`];
    }
  }
  return (
    <div aria-live="polite" className={cn("sticky top-16 z-10 flex flex-col rounded-t-[calc(var(--radius-card)-2px)] border-b-[1.5px] border-ink bg-mark px-5 py-3 sm:px-6 lg:top-0", className)}>
      <span className="text-[13px]">{rotulo}</span>
      <b className="font-display text-[26px] leading-tight tabular-nums">{numero}</b>
      {fatos.length > 0 && (
        <span className="mt-0.5 flex flex-wrap gap-x-3 text-sm tabular-nums">
          {fatos.map((f) => (
            <span key={f}>{f}</span>
          ))}
        </span>
      )}
      {faltam > 0 && (
        <a href="#mais-detalhes" onClick={() => window.dispatchEvent(new Event("ajustar:abrir"))} className="mt-1.5 self-start text-[13px] font-semibold underline underline-offset-2">
          Estimativa inicial: {faltam === 1 ? "falta 1 resposta" : `faltam ${faltam} respostas`} ↓
        </a>
      )}
    </div>
  );
}

/** Quando a mudança troca a linha de crédito ou os juros (ex.: a renda passa do limite da Faixa 2), o número dá um salto: avisa o porquê por alguns segundos. */
function useAvisoFaixa(r: R | Bloqueio): string | null {
  const { curto, juros, mcmv } = r.prog;
  // "SBPE" sozinho não diz nada a quem está começando.
  const linha = mcmv ? curto : "a linha de mercado (SBPE)";
  const chave = `${curto}|${juros}`;
  const anterior = useRef(chave);
  const [aviso, setAviso] = useState<string | null>(null);
  useEffect(() => {
    if (anterior.current === chave) return;
    anterior.current = chave;
    setAviso(`Agora é ${linha}, com juros de ${pct(juros)} ao ano. Por isso o número saltou.`);
    const t = setTimeout(() => setAviso(null), 8000);
    return () => clearTimeout(t);
  }, [chave, linha, juros]);
  return aviso;
}

/** Campo digitável + deslizador, os dois no mesmo valor. Digitar acima do máximo vale: a trilha só fica cheia. */
function AjusteDinheiro({
  id,
  rotulo,
  ajuda,
  valor,
  min,
  max,
  passo,
  onChange,
}: {
  id: string;
  rotulo: string;
  ajuda?: string;
  valor: number;
  min: number;
  max: number;
  passo: number;
  onChange: (v: number) => void;
}) {
  return (
    <Linha id={id} rotulo={rotulo} ajuda={ajuda} valor={valor} min={min} max={max} passo={passo} onChange={onChange}>
      <div className="flex w-36 shrink-0 items-center rounded-lg border-[1.5px] border-ink bg-paper focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-ink">
        <span className="pl-2.5 font-mono text-sm text-muted">R$</span>
        <input
          id={id}
          inputMode="numeric"
          autoComplete="off"
          value={milhar(valor)}
          placeholder="0"
          onChange={(e) => onChange(digitos(e.target.value))}
          className="w-full min-w-0 bg-transparent px-2 py-2 text-right font-display text-lg font-semibold tabular-nums outline-none"
        />
      </div>
    </Linha>
  );
}

function AjusteNumero({ id, rotulo, valor, min, max, onChange }: { id: string; rotulo: string; valor: number; min: number; max: number; onChange: (v: number) => void }) {
  // Rascunho local: enquanto a pessoa apaga e digita ("3" a caminho de "35"), nada vai pro cálculo.
  const [rascunho, setRascunho] = useState<string | null>(null);
  return (
    <Linha id={id} rotulo={rotulo} valor={valor} min={min} max={max} passo={1} onChange={onChange}>
      <div className="flex w-36 shrink-0 items-center rounded-lg border-[1.5px] border-ink bg-paper focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-ink">
        <input
          id={id}
          inputMode="numeric"
          autoComplete="off"
          value={rascunho ?? String(valor)}
          onChange={(e) => {
            const t = e.target.value.replace(/\D/g, "").slice(0, 2);
            setRascunho(t);
            const n = Number(t);
            if (n >= min && n <= max) onChange(n);
          }}
          onBlur={() => setRascunho(null)}
          className="w-full min-w-0 bg-transparent px-2.5 py-2 text-right font-display text-lg font-semibold tabular-nums outline-none"
        />
        <span className="pr-2.5 font-mono text-sm text-muted">anos</span>
      </div>
    </Linha>
  );
}

function Linha({
  id,
  rotulo,
  ajuda,
  valor,
  min,
  max,
  passo,
  onChange,
  children,
}: {
  id: string;
  rotulo: string;
  ajuda?: string;
  valor: number;
  min: number;
  max: number;
  passo: number;
  onChange: (v: number) => void;
  children: ReactNode;
}) {
  const noTrilho = Math.min(max, Math.max(min, valor));
  return (
    <div className="flex flex-col">
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={id} className="flex flex-col text-[15px] font-semibold">
          {rotulo}
          {ajuda && <span className="text-sm font-normal text-ink-2">{ajuda}</span>}
        </label>
        {children}
      </div>
      <input
        type="range"
        aria-label={rotulo}
        min={min}
        max={max}
        step={passo}
        value={noTrilho}
        onChange={(e) => onChange(Number(e.target.value))}
        className="regua mt-2.5"
        style={{ "--pct": `${((noTrilho - min) / (max - min)) * 100}%` } as CSSProperties}
      />
    </div>
  );
}

function Escolha<T extends string>({
  rotulo,
  ajuda,
  valor,
  opcoes,
  onChange,
}: {
  rotulo: string;
  ajuda?: string;
  valor: T | null;
  opcoes: [T, string][];
  onChange: (v: T) => void;
}) {
  return (
    <div role="group" aria-label={rotulo} className="flex flex-col gap-2">
      <span className="flex flex-col text-[15px] font-semibold">
        {rotulo}
        {ajuda && <span className="text-sm font-normal text-ink-2">{ajuda}</span>}
      </span>
      <div className="flex flex-wrap gap-2">
        {opcoes.map(([v, t]) => (
          <button
            key={v}
            type="button"
            aria-pressed={valor === v}
            onClick={() => onChange(v)}
            className={cn(
              "min-h-11 rounded-full border-[1.5px] px-4 text-[15px] font-semibold transition-colors",
              valor === v ? "border-ink bg-mark" : "border-line bg-paper hover:border-ink",
            )}
          >
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}

/** Leva a pessoa ao painel (e ao campo, se dito), abrindo as respostas extras. */
export function irParaAjuste(campo?: string) {
  window.dispatchEvent(new Event("ajustar:abrir"));
  const alvo = document.getElementById(campo ?? "ajustar");
  alvo?.scrollIntoView({ block: campo ? "center" : "start" });
  if (campo) setTimeout(() => (alvo as HTMLInputElement | null)?.focus({ preventScroll: true }), 350);
}
