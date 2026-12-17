import { rendaMinimaPara } from "../../financiamento/engine";
import { PARAMS } from "../../financiamento/params";
import { custosDaCompra } from "../../financiamento/custos";
import { brl, pct } from "../../format";
import { REGRA_BASE_ITBI, REGRA_COTA, REGRA_DESPESAS_NO_FINANCIAMENTO, REGRA_FGTS_CURTA, REGRAS_ANO, REGRAS_MES, REGRAS_MES_CURTO } from "../regras";
import type { Texto } from "../tipos";

// Renda para o imóvel de 300 mil, a busca mais feita: sai do motor validado, como a tabela.
const r300 = rendaMinimaPara(300000)!;
const mil = (v: number) => `R$ ${Math.round(v / 1000)} mil`;
const custos300 = (300000 * (PARAMS.itbi + PARAMS.cartorio + PARAMS.avaliacao)) / 100;
// Renda mínima para cada valor de imóvel, pelo motor validado (pessoa de 30 anos, sem dívidas).
// Custos de um imóvel de R$ 300 mil com R$ 240 mil financiados, pelas tabelas de SP e GO do motor.
const custosUf = (uf: "SP" | "GO", itbiPct: number) => custosDaCompra({ uf, valor: 300000, financiado: 240000, itbiPct, primeiroImovelSfh: false });
const mil1 = (v: number) => `R$ ${(v / 1000).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} mil`;
const regSp = custosUf("SP", 2).registro;
const regGo = custosUf("GO", 2).registro;
const totais300 = (["SP", "GO"] as const).flatMap((uf) => [2, 3].map((i) => custosUf(uf, i).total));
const totalMin = Math.min(...totais300);
const totalMax = Math.max(...totais300);
// SBPE: a Caixa mostra os juros efetivos ao ano.
const efetivo = (nominal: number) => ((1 + nominal / 1200) ** 12 - 1) * 100;
const rendaMax = PARAMS.faixas[PARAMS.faixas.length - 1].rendaAte;
const rendasPorValor = [150000, 200000, 300000, 400000, 500000].map((v) => ({ v, r: rendaMinimaPara(v)! }));

/** "80 anos e 6 meses", de PARAMS.idadeLimite. */
const idadeTexto = `${Math.floor(PARAMS.idadeLimite)} anos${PARAMS.idadeLimite % 1 ? ` e ${Math.round((PARAMS.idadeLimite % 1) * 12)} meses` : ""}`;

export const TEXTOS_FERRAMENTAS: Record<string, Texto> = {
  // Lido pela página própria do simulador (fora da rota única): regras e perguntas abaixo da ferramenta.
  simulador: {
    tituloSeo: "Simulador de financiamento com base nas regras da Caixa e do MCMV",
    h1: "Simulador de financiamento com base nas regras da Caixa e do MCMV",
    descricao: `Simulador de financiamento grátis com base nas regras da Caixa e do MCMV de ${REGRAS_MES_CURTO}: sua faixa do Minha Casa Minha Vida, a parcela e a entrada.`,
    resposta: `Este simulador de financiamento usa **as regras públicas da Caixa e do Minha Casa Minha Vida vigentes em ${REGRAS_MES}**, que podem mudar. Não é o simulador oficial nem aprovação de crédito: é uma estimativa educativa. E explica cada número: por que essa faixa, de onde vem a parcela, quanto falta de [entrada](g:entrada).`,
    secoes: [
      {
        titulo: "Como o simulador calcula",
        blocos: [
          { p: "A conta tem quatro travas, e o resultado é sempre a **menor** delas. Por isso duas pessoas com a mesma renda podem ter resultados diferentes: a idade muda o prazo, e uma parcela de carro muda o quanto sobra para a casa." },
          {
            figura: {
              id: "quatro-travas",
              alt: "As quatro travas do financiamento pelas regras da Caixa: 30% da renda, faixa de juros, prazo pela idade e 80% da avaliação",
              etiqueta: "Como o simulador calcula",
              titulo: "Quatro travas,",
              destaque: "vale a menor.",
              esquema: {
                tipo: "passos",
                itens: [
                  { titulo: "30% da renda", texto: "A parcela cabe em 30% da renda bruta, já tirando outras dívidas." },
                  { titulo: "Faixa e juros", texto: "A renda define a faixa do programa, os juros e o teto do imóvel." },
                  { titulo: "Prazo pela idade", texto: `Até ${PARAMS.prazoMax} meses, e idade + prazo até ${idadeTexto}.` },
                  { titulo: `${PARAMS.mcmvLtv}% da avaliação`, texto: `Na Caixa, pela prática de ${REGRAS_MES_CURTO}, até ${PARAMS.mcmvLtv}% do valor avaliado, sem passar do preço.` },
                ],
              },
              legenda: "A parcela máxima, o prazo e os juros dizem quanto a renda aguenta; a avaliação diz quanto o imóvel aguenta.",
            },
          },
          {
            lista: [
              "**Renda bruta**, não líquida: é o salário antes dos descontos. Quem compra junto soma as rendas.",
              "**Outras parcelas** (carro, empréstimo, cartão parcelado) saem dos 30%. Quitar uma parcela pequena pode liberar dezenas de milhares no crédito: veja [antes de financiar](#preparar-a-casa).",
              "**Idade**: depois dos 45, o prazo encurta e a parcela sobe para o mesmo valor emprestado.",
            ],
          },
        ],
      },
      {
        titulo: `As regras da Caixa usadas aqui (${REGRAS_MES_CURTO})`,
        blocos: [
          { calculo: "faixas-mcmv" },
          {
            lista: [
              "Parcela de até **30% da [renda bruta](g:renda-bruta)**.",
              REGRA_COTA,
              `Prazo de até ${PARAMS.prazoMax} meses, com idade + prazo até ${idadeTexto}.`,
              `Acima de ${brl(rendaMax)} de renda, linha de mercado ([SBPE](g:sbpe)) com ${pct(efetivo(PARAMS.sbpeJuros), 2)} a.a. efetivos, em SAC.`,
            ],
          },
        ],
      },
      {
        titulo: "De onde sai o dinheiro de um imóvel de R$ 300 mil",
        blocos: [
          {
            figura: {
              id: "imovel-300-mil",
              alt: "Divisão do pagamento de um imóvel de R$ 300 mil no financiamento: 80% financiado pelo banco, 20% de entrada e cerca de 5% de ITBI, cartório e avaliação",
              etiqueta: "Exemplo: imóvel de R$ 300 mil",
              titulo: "Quem paga",
              destaque: "cada parte.",
              esquema: {
                tipo: "divisao",
                total: `total da compra: ${mil(300000 + custos300)}`,
                partes: [
                  { rotulo: "o banco financia (80%)", valor: 240000, texto: mil(240000), tom: "planta" },
                  { rotulo: "entrada: seu dinheiro ou FGTS", valor: 60000, texto: mil(60000), tom: "mark" },
                  { rotulo: "ITBI, cartório e avaliação", valor: custos300, texto: mil(custos300), tom: "ink" },
                ],
              },
              legenda: `Do seu bolso saem ${mil(60000 + custos300)} na compra; o resto vira parcela. Pelas regras de ${REGRAS_MES_CURTO}, a estimativa de renda para esse imóvel é a partir de ${brl(r300.renda)} (${r300.programa.curto}).`,
            },
          },
          { p: `Para esse imóvel, a primeira parcela fica perto de **${brl(r300.parcela)}** (${r300.programa.curto}). A [entrada](g:entrada) pode vir do FGTS, e há um caso em que ela pode zerar: na Caixa, pela prática de ${REGRAS_MES_CURTO}, quando o banco avalia o imóvel **25% acima do preço**, ele pode financiar o preço inteiro, se a renda aguentar (confirme com o banco). Veja [o segredo da avaliação](#sem-entrada-casa).` },
          { aviso: { titulo: "Separe dinheiro para ITBI e cartório", texto: `Separe perto de 5% do valor do imóvel para o [ITBI](g:itbi), o registro e a avaliação. O FGTS não paga esses custos. ${REGRA_DESPESAS_NO_FINANCIAMENTO}`, tom: "mark" } },
        ],
      },
      {
        titulo: "Simular pela renda ou pelo valor do imóvel",
        blocos: [
          {
            lista: [
              "**Pela renda** (você ainda não achou o imóvel): o simulador mostra até quanto o banco financia e quanto você precisa juntar.",
              "**Pelo valor do imóvel** (você já achou): mostra a parcela, a entrada e se a renda aguenta. Se o banco avaliar acima do preço, a entrada diminui.",
            ],
          },
          { p: "Nos dois casos, o resultado vem com o **próximo passo**: o que resolver antes de pedir o crédito, os documentos e quanto tempo leva. Quer comparar cidades? Veja [quanto a sua renda compra em cada capital](#quanto-minha-renda-compra)." },
        ],
      },
      {
        titulo: "Por que o banco pode aprovar um valor diferente",
        blocos: [
          {
            lista: [
              "**A avaliação real do imóvel**: se vier abaixo do preço, o banco empresta menos. Veja [como funciona a avaliação](#avaliacao-do-imovel).",
              "**O seu histórico**: dívidas em atraso e restrições no nome pesam mais que o [score](g:score). Confira os empréstimos no [Registrato](#registrato) e as restrições no Serasa e no SPC.",
              "**Os seguros e a TR** da apólice do contrato mudam alguns reais na parcela.",
              "**Renda difícil de comprovar** (autônomo, informal) pode exigir extratos e declaração do imposto de renda.",
            ],
          },
          { calculo: "termometro" },
        ],
      },
    ],
    faq: [
      { q: "Este é o simulador oficial da Caixa?", a: "Não. É um simulador independente e educativo que reproduz as regras da Caixa. A simulação oficial e a aprovação são feitas pelo banco." },
      { q: "Por que meu resultado é diferente no banco?", a: "O banco considera seu histórico, a avaliação real do imóvel, a TR e os seguros da apólice. Aqui usamos as regras médias." },
      { q: "Serve para o Minha Casa Minha Vida?", a: "Sim. O simulador descobre sua faixa pela renda e já usa os juros e o teto de imóvel dela." },
      { q: "A simulação é aprovação?", a: "Não. É uma estimativa educativa; a aprovação depende da análise do banco." },
      { q: "Qual o prazo máximo do financiamento na Caixa?", a: `Até ${PARAMS.prazoMax} meses (${PARAMS.prazoMax / 12} anos), desde que a sua idade mais o prazo não passem de ${idadeTexto}. É a regra da Caixa de ${REGRAS_MES_CURTO}, que pode mudar.` },
      { q: "Precisa de cadastro para simular?", a: "Aqui, não: são 4 perguntas rápidas, sem CPF e sem cadastro. No banco, a simulação oficial e a análise de crédito pedem os seus dados." },
      { q: "Dá para simular financiamento sem entrada?", a: `Dá: informe o preço e a avaliação esperada. Na Caixa, pela prática de ${REGRAS_MES_CURTO}, se o banco avaliar o imóvel 25% ou mais acima do preço, ele pode financiar o preço inteiro, se a renda aguentar. Você ainda paga ITBI, cartório e a tarifa de avaliação. Confirme com o banco.` },
      { q: "O simulador considera o FGTS?", a: `Sim. Com ${REGRA_FGTS_CURTA}, o saldo pode entrar na entrada. E quem tem 3 anos de FGTS tem juros um pouco menores nas faixas 1 a 3 do Minha Casa Minha Vida.` },
    ],
  },

  "calculadora-itbi": {
    tituloSeo: "Calculadora de ITBI: quanto você paga na compra do imóvel",
    descricao: "Calcule o ITBI da compra do imóvel com a alíquota da sua cidade: a base de cálculo, quem paga, quando pagar e os descontos para o primeiro imóvel.",
    resposta: `O [ITBI](g:itbi) é o **valor do imóvel × a alíquota da sua cidade** (em geral de 2% a 3%). ${REGRA_BASE_ITBI} Pague antes do [registro](g:registro).`,
    secoes: [
      { titulo: "Calcule", blocos: [{ calculo: "calculadora-itbi" }] },
      {
        titulo: "O que saber",
        blocos: [
          {
            lista: [
              "É pago à prefeitura onde fica o imóvel, antes do registro no cartório.",
              "O [FGTS](g:fgts) não paga o ITBI.",
              "Algumas cidades dão desconto para [primeiro imóvel ou MCMV](#primeiro-imovel-desconto).",
            ],
          },
          { p: "Some ITBI, cartório e avaliação na [calculadora de custos da compra](#custos-compra)." },
        ],
      },
      {
        titulo: "Como o ITBI é calculado",
        blocos: [
          {
            figura: {
              id: "como-calcula",
              alt: "Como calcular o ITBI na compra do imóvel: base de cálculo vezes a alíquota da cidade, pago antes do registro no cartório",
              etiqueta: "ITBI, passo a passo",
              titulo: "Base × alíquota,",
              destaque: "antes do registro.",
              esquema: {
                tipo: "passos",
                itens: [
                  { titulo: "Ache a base", texto: "Em regra, o valor da compra que você declara. A prefeitura pode contestar se achar baixo." },
                  { titulo: "Ache a alíquota", texto: "Na lei da sua cidade: em geral de 2% a 3%." },
                  { titulo: "Emita a guia", texto: "No site da prefeitura, com os dados do contrato." },
                  { titulo: "Pague e registre", texto: "Leve o comprovante ao cartório com o contrato." },
                ],
              },
            },
          },
          {
            lista: [
              "**Financiado**: algumas cidades cobram alíquota menor sobre a parte financiada. Confira na lei municipal.",
              "**Quem paga**: por lei, o comprador, salvo acordo diferente no contrato.",
              "**Sem ITBI pago, não há registro**: e sem registro o imóvel não é seu, e o banco não paga o vendedor.",
            ],
          },
        ],
      },
    ],
    faq: [{ q: "Quem paga o ITBI, comprador ou vendedor?", a: "Por lei, o comprador, salvo acordo diferente no contrato." },
      { q: "O ITBI pode ser financiado?", a: `${REGRA_DESPESAS_NO_FINANCIAMENTO} Separe perto de 5% do valor para ITBI e cartório.` },
      { q: "Qual a alíquota do ITBI na minha cidade?", a: "Está na lei municipal, e muitas prefeituras mostram no site da guia. Em geral fica entre 2% e 3%." },
    ],
  },

  "custos-compra": {
    tituloSeo: "Calculadora de registro de imóveis e custos da compra",
    h1: "Calculadora de registro de imóveis: quanto custa comprar além da entrada",
    descricao: `Calculadora de registro de imóveis e ITBI pela tabela oficial de ${REGRAS_ANO} de SP e GO, com a avaliação do banco e o desconto de 50% do primeiro imóvel financiado.`,
    resposta: `Esta calculadora de registro de imóveis soma o que você paga **além da entrada**: [ITBI](g:itbi), [registro](g:registro) no cartório e avaliação do banco. Num imóvel de R$ 300 mil financiado, o cartório fica perto de **${mil1(regSp)} em SP** e **${mil1(regGo)} em Goiás**, e cai pela metade no primeiro imóvel pelo SFH.`,
    secoes: [
      { titulo: "Calcule", blocos: [{ calculo: "calculadora-custos" }] },
      {
        titulo: "O que entra na conta",
        blocos: [
          {
            lista: [
              "**ITBI**: imposto da prefeitura, em geral de 2% a 3%. Veja a [calculadora de ITBI](#calculadora-itbi).",
              "**Registro da compra**: valor fixo por faixa do preço, pela tabela do estado.",
              "**Registro da alienação fiduciária**: a garantia do banco, pela mesma tabela, sobre o valor financiado.",
              "**Avaliação do banco**: a tarifa do engenheiro, cobrada no início do processo.",
              "**Escritura**: no financiamento, o contrato do banco já vale como [escritura](g:escritura). Não há tabelião a pagar.",
            ],
          },
          { aviso: { titulo: "O FGTS não paga esses custos", texto: `Em geral, esse dinheiro sai do seu bolso, antes da chave. ${REGRA_DESPESAS_NO_FINANCIAMENTO}`, tom: "mark" } },
        ],
      },
      {
        titulo: "Desconto de 50% no primeiro imóvel",
        blocos: [
          { p: "A primeira compra de imóvel residencial financiada pelo Sistema Financeiro da Habitação tem **metade dos emolumentos** do cartório (Lei 6.015/73, art. 290). O desconto **não é automático**: peça por escrito ao levar o contrato. Detalhes em [primeiro imóvel tem desconto?](#primeiro-imovel-desconto)." },
        ],
      },
      { titulo: `Tabela de registro de imóveis de São Paulo (${REGRAS_ANO})`, blocos: [{ calculo: "tabela-registro-sp" }] },
      { titulo: `Tabela de registro de imóveis de Goiás (${REGRAS_ANO})`, blocos: [{ calculo: "tabela-registro-go" }] },
    ],
    faq: [
      { q: "Quanto custa o registro de um imóvel de 300 mil?", a: `Com financiamento de R$ 240 mil, os dois registros ficam perto de ${mil1(regSp)} em São Paulo e ${mil1(regGo)} em Goiás, já com taxas e ISS. No primeiro imóvel financiado pelo SFH, metade disso.` },
      { q: "Quanto custa a documentação de um apartamento?", a: `Some ITBI (2% a 3%), registro no cartório (sem desconto, de ${mil1(regSp)} em SP a ${mil1(regGo)} em Goiás) e avaliação do banco. Para um imóvel de R$ 300 mil com R$ 240 mil financiados, fica entre ${mil1(totalMin)} e ${mil1(totalMax)}.` },
      { q: "O registro tem o mesmo preço em todo o Brasil?", a: "Não. Cada estado tem a sua tabela, reajustada todo ano. Aqui estão as de SP e GO; nos demais estados mostramos uma estimativa. Confirme no cartório de registro de imóveis da cidade." },
    ],
  },

  "quanto-preciso-ganhar": {
    tituloSeo: "Renda para financiar imóvel de 300 mil (e outros valores)",
    h1: "Quanto preciso ganhar? A renda para financiar imóvel de 300 mil e outros valores",
    descricao: `A renda para financiar imóvel de 300 mil, 500 mil e até 1 milhão, com parcela, entrada e linha de crédito, pelas regras da Caixa de ${REGRAS_MES_CURTO}.`,
    resposta: `Para financiar um **imóvel de 300 mil**, pelas regras de ${REGRAS_MES}, a estimativa de renda bruta da família é de **${brl(r300.renda)}** (${r300.programa.curto}, parcela de ${brl(r300.parcela)}); o banco decide na análise. A parcela tem de caber em **${PARAMS.comp}% da sua [renda bruta](g:renda-bruta)**. Na tabela, a renda para financiar cada valor, de R$ 150 mil a R$ 1 milhão.`,
    secoes: [
      {
        titulo: "A renda para cada valor de imóvel",
        blocos: [
          {
            figura: {
              id: "renda-por-valor",
              alt: `Renda para financiar imóvel de 150 mil a 500 mil em ${REGRAS_ANO}, incluindo a renda para financiar imóvel de 300 mil, pelas regras da Caixa`,
              etiqueta: "Quanto preciso ganhar?",
              titulo: "A renda mínima",
              destaque: "para cada imóvel.",
              esquema: {
                tipo: "barras",
                itens: rendasPorValor.map(({ v, r }) => ({
                  rotulo: `imóvel de ${mil(v)}`,
                  valor: r.renda,
                  texto: `${brl(r.renda)} por mês`,
                  tom: v === 300000 ? ("mark" as const) : ("planta" as const),
                })),
              },
              legenda: `Estimativa de renda bruta da família, para quem tem 30 anos e nenhuma outra dívida, com 20% de entrada, pelas regras da Caixa de ${REGRAS_MES_CURTO}, que podem mudar.`,
            },
          },
        ],
      },
      { titulo: "A tabela", blocos: [{ calculo: "renda-por-valor" }] },
      {
        titulo: "O que muda a conta",
        blocos: [
          {
            lista: [
              "**Idade:** depois dos 45, o prazo encurta e a renda precisa ser maior.",
              "**Outras parcelas:** diminuem o espaço para a casa. Veja [antes de financiar](#preparar-a-casa).",
              "**Comprar junto:** dá para somar rendas.",
              "**FGTS e entrada maior:** diminuem o valor financiado.",
            ],
          },
          { p: "Faça com os seus números no [simulador](#simulador)." },
        ],
      },
    ],
    faq: [{ q: "Posso somar a renda do meu parceiro?", a: "Sim. A renda familiar de quem compra junto é somada." },
      { q: "Qual a renda para financiar um imóvel de 300 mil?", a: `Pelas regras da Caixa de ${REGRAS_MES}, a estimativa é de ${brl(r300.renda)} de renda bruta da família (${r300.programa.curto}), com 20% de entrada e sem outras dívidas; o banco decide na análise. A sua idade e as suas parcelas atuais mudam a conta.` },
      { q: "A entrada muda a renda necessária?", a: "Muda: quanto maior a entrada, menor o valor financiado e menor a parcela, então a renda pedida cai." },
    ],
  },

  "calculadora-ganho-capital": {
    tituloSeo: "Calculadora de ganho de capital na venda de imóvel",
    h1: "Calculadora de ganho de capital na venda de imóvel",
    descricao: "Calcule o ganho de capital na venda do imóvel: o imposto de 15% sobre o lucro, o que entra no custo e as isenções mais comuns, em uma conta rápida.",
    resposta: "Informe quanto pagou, o que gastou na compra e em reformas e por quanto vai vender. A calculadora estima o **[ganho de capital](g:ganho-de-capital) do imóvel** — os **15% sobre o lucro** — já com **tudo o que a Receita deixa abater**, o desconto por tempo de posse e as **isenções**.",
    secoes: [
      { titulo: "Calcule", blocos: [{ calculo: "calculadora-ganho-capital" }] },
      { titulo: "Entenda as regras", blocos: [{ p: "As isenções e como pagar estão em [imposto na venda](#imposto-venda)." }] },
      {
        titulo: "Como o ganho de capital do imóvel é calculado",
        blocos: [
          {
            figura: {
              id: "lucro-da-venda",
              alt: "Como calcular o ganho de capital na venda de imóvel: do valor de venda tire o custo de compra e as reformas com nota; sobre o lucro incidem 15%",
              etiqueta: "Ganho de capital do imóvel",
              titulo: "O imposto é sobre o lucro,",
              destaque: "não sobre a venda.",
              esquema: {
                tipo: "divisao",
                total: "exemplo: venda por R$ 400 mil",
                partes: [
                  { rotulo: "custo de compra", valor: 250000, texto: "R$ 250 mil", tom: "planta" },
                  { rotulo: "reformas com nota fiscal", valor: 30000, texto: "R$ 30 mil", tom: "ink" },
                  { rotulo: "lucro: paga 15% (R$ 18 mil)", valor: 120000, texto: "R$ 120 mil", tom: "mark" },
                ],
              },
              legenda: "Exemplo simplificado. Na conta real entram também ITBI, cartório, corretagem e os redutores por tempo de posse, que a calculadora acima já aplica.",
            },
          },
          {
            lista: [
              "**Custo de compra**: o valor pago na aquisição, como está na declaração do imposto de renda.",
              "**Somam ao custo**: ITBI, escritura e registro da compra, corretagem que você pagou ao comprar, reformas e obras. Só com comprovante e declarados. Os juros do financiamento: consulte um contador antes de somar.",
              "**Corretagem da venda**, paga por você, sai do valor de venda.",
              "**Tempo de posse reduz o imposto**: a lei aplica um desconto que cresce a cada mês desde a compra (em 10 anos, cerca de um terço do ganho). Imóvel comprado até 1988 tem redução extra de 5% por ano; até 1969, é isento.",
              "Até R$ 5 milhões de lucro, a alíquota é de **15%**; acima disso, sobe por faixa até 22,5%.",
            ],
          },
        ],
      },
    ],
    faq: [{ q: "A calculadora substitui o contador?", a: "Não. É uma estimativa com as regras da Receita, mas o cálculo oficial é feito no programa de ganho de capital, e um contador confere o seu caso." },
      { q: "O que posso abater do lucro na venda do imóvel?", a: "Do custo: ITBI, escritura e registro da compra, corretagem paga na compra, reformas e obras. Da venda: a corretagem que você paga. Tudo com comprovante e informado na declaração. Se quiser somar os juros do financiamento, consulte um contador antes." },
      { q: "Quanto o tempo de posse reduz o imposto?", a: "A lei aplica fatores de redução por mês desde a compra. Em 10 anos, o ganho tributado cai para cerca de dois terços. Imóvel comprado até 1988 tem redução extra, e até 1969 é isento." },
      { q: "Reforma sem nota fiscal entra no custo?", a: "Não. Só entram gastos comprovados com nota ou recibo e informados na declaração." },
      { q: "Onde e como pago o imposto da venda?", a: "No GCAP, o programa de ganho de capital da Receita Federal, grátis no site da Receita (gov.br). Você informa a compra, a venda e o que abate; o programa calcula o imposto e gera o DARF, a guia que se paga no app do banco até o último dia útil do mês seguinte à venda. Dá para fazer sozinho ou pedir a um contador. Depois, o arquivo do GCAP é importado na declaração anual do imposto de renda." },
    ],
  },

  "simulador-venda": {
    tituloSeo: "Simulador de venda de imóvel: quanto fica no seu bolso",
    h1: "Simulador de venda de imóvel",
    semLateral: true,
    descricao: "Simulador de venda de imóvel: desconto na negociação, comissão do corretor, certidões, quem paga o cartório, dívidas e imposto, e o que fica no seu bolso.",
    resposta: "Informe o preço e como vai vender. O simulador de venda de imóvel tira o **desconto da negociação**, a **comissão do corretor**, as **certidões** e as dívidas a quitar, e mostra **quanto fica no seu bolso**. Se quiser, inclua no fim o **[imposto sobre o lucro](g:ganho-de-capital)**.",
    secoes: [
      { titulo: "Simule a sua venda", blocos: [{ calculo: "simulador-venda" }] },
      {
        titulo: "O que sai do preço na venda",
        blocos: [
          {
            tabela: {
              cabecalho: ["Custo", "Quem paga", "Quanto costuma custar"],
              linhas: [
                ["Comissão do corretor", "Quem contratou, quase sempre o vendedor", "5% a 6% do preço fechado"],
                ["Certidões e [matrícula](g:matricula) atualizada", "Vendedor", "Algumas centenas de reais, conforme o estado"],
                ["Regularizar obra fora da matrícula", "Vendedor", "Depende da obra: planta, habite-se e averbação"],
                ["Imposto sobre o lucro", "Vendedor", "15% do lucro, com isenções"],
                ["Quitação do financiamento", "Vendedor", "O saldo devedor, no dia da venda"],
                ["ITBI, [escritura](g:escritura) e registro", "Comprador, salvo acordo", "Perto de 4% a 5% do preço"],
              ],
            },
          },
          { p: "Pelo Código Civil, escritura e registro são do comprador, a não ser que o contrato diga outra coisa. Pagar parte deles é uma carta na manga para fechar com quem está curto de dinheiro, mas sai do seu bolso: o simulador mostra quanto." },
        ],
      },
      {
        titulo: "Corretor, imobiliária ou vender sozinho",
        blocos: [
          {
            lista: [
              "**Com corretor**: ele precifica, anuncia, filtra visitas e acompanha os papéis até o banco do comprador pagar. A comissão sai do que você recebe.",
              "**Imobiliária com exclusividade**: só ela anuncia, por um prazo combinado. Em troca, dá para negociar uma comissão menor.",
              "**Vender sozinho**: sem comissão, mas o anúncio, as visitas, as certidões e o contrato ficam com você. Use um [modelo de contrato](#modelos-de-contrato) e peça a um advogado para revisar.",
            ],
          },
          { aviso: { titulo: "Combine a comissão por escrito", texto: "Antes de anunciar, assine com o corretor o percentual, quem paga e quando ele recebe. Evita cobrança dupla se dois corretores trouxerem o mesmo comprador." } },
        ],
      },
      {
        titulo: "Os documentos de quem vende",
        blocos: [
          { p: "O comprador e o banco dele vão pedir os seus documentos, os do imóvel e as certidões. A lista completa está em [documentos para vender](#documentos-vender). Tire as certidões perto da data do contrato: o banco costuma aceitar só as de até 30 dias." },
        ],
      },
    ],
    faq: [
      { q: "Quanto custa vender um imóvel?", a: "Some a comissão do corretor (em geral 5% a 6%), as certidões, o que precisar consertar ou regularizar e o imposto sobre o lucro, se houver. ITBI e cartório são do comprador, salvo acordo." },
      { q: "Quem paga a comissão do corretor na venda?", a: "Quem contratou o corretor, quase sempre o vendedor. Comprador e vendedor podem combinar outra divisão, desde que fique por escrito." },
      { q: "Quem paga a escritura e o registro, o comprador ou o vendedor?", a: "O comprador, pelo Código Civil (art. 490), a não ser que o contrato diga outra coisa. O ITBI também é do comprador." },
      { q: "Dá para vender um imóvel que ainda estou financiando?", a: "Dá. O saldo devedor é quitado com o dinheiro da venda, no dia da venda, e você recebe o que sobra. Veja os caminhos em vender imóvel financiado." },
      { q: "Quando recebo o dinheiro se o comprador financiar?", a: "Em geral o sinal na promessa de compra e venda e o resto quando o banco do comprador paga, depois do registro do contrato no cartório: costuma levar de 30 a 60 dias depois de assinar." },
    ],
  },
};
