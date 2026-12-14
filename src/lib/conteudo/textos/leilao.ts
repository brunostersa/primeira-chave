import type { Texto } from "../tipos";
import { REGRAS_MES_CURTO } from "../regras";
import { PARAMS } from "../../financiamento/params";

export const TEXTOS_LEILAO: Record<string, Texto> = {
  "imoveis-caixa": {
    tituloSeo: "Imóveis da Caixa à venda: como funciona a compra",
    descricao: "Como funcionam os imóveis à venda pela Caixa: venda direta, Venda Online, licitação e leilão, quem pode comprar, FGTS, financiamento e cuidados.",
    resposta: "A Caixa vende imóveis retomados de quatro jeitos: **venda direta online**, **Venda Online** (uma disputa com data para acabar), **licitação** e **[leilão](g:leilao)**. O anúncio de cada imóvel diz se aceita **FGTS** e **financiamento**, se está **ocupado** e quem paga as dívidas.",
    secoes: [
      {
        titulo: "As quatro modalidades",
        blocos: [
          {
            tabela: {
              cabecalho: ["Modalidade", "Como funciona"],
              linhas: [
                ["Venda direta online", "Preço fixo; quem envia a proposta primeiro leva. Sem comissão de leiloeiro."],
                ["Venda Online", "Disputa pela internet com data de encerramento; vence a maior proposta até lá."],
                ["Licitação aberta", "Propostas em prazo definido; vence a maior. Comissão de 5% do leiloeiro."],
                ["Leilão", "Lances ao vivo ou online, com leiloeiro; comissão de 5% do leiloeiro."],
              ],
            },
          },
        ],
      },
      {
        titulo: "O que conferir em cada anúncio",
        blocos: [
          {
            lista: [
              "Se aceita [FGTS](g:fgts) e financiamento.",
              "Se está **ocupado**: a desocupação pode ficar por sua conta.",
              "Quem paga IPTU e condomínio atrasados: no leilão, ficam com o comprador; nas outras modalidades, veja o edital.",
              "A [matrícula](#certidao-matricula) e os [ônus](g:onus).",
            ],
          },
          { p: "Antes de dar lance, faça [a conta da reforma](#reforma-leilao) e veja [se dá para financiar](#financiar-leilao)." },
        ],
      },
      {
        titulo: "Venda direta, Venda Online, licitação ou leilão: qual escolher",
        blocos: [
          {
            figura: {
              id: "tres-modalidades",
              alt: "As quatro modalidades de venda dos imóveis da Caixa: venda direta com preço fixo, Venda Online com data de encerramento, licitação com propostas e leilão com lances",
              etiqueta: "Imóveis da Caixa à venda",
              titulo: "Quatro jeitos",
              destaque: "de comprar da Caixa.",
              esquema: {
                tipo: "comparar",
                colunas: [
                  { titulo: "Venda direta", tom: "mark", itens: ["Preço fixo", "Quem propõe primeiro leva", "Sem comissão"] },
                  { titulo: "Venda Online", tom: "planta", itens: ["Disputa pela internet", "Vence a maior proposta", "Data de encerramento"] },
                  { titulo: "Licitação", tom: "planta", itens: ["Propostas num prazo", "Vence a maior", "5% de comissão"] },
                  { titulo: "Leilão", tom: "ink", itens: ["Lances com leiloeiro", "5% de comissão", "Data e hora marcadas"] },
                ],
              },
            },
          },
          { p: "Na **venda direta**, o preço já está posto: vale ser rápido, mas sem pular a leitura da [matrícula](#certidao-matricula). Na **Venda Online**, na **licitação** e no **[leilão](#leilao-caixa)**, você disputa: defina o teto antes, com a [conta da reforma](#reforma-leilao)." },
        ],
      },
      {
        titulo: "O desconto é sobre o quê?",
        blocos: [
          { p: "O anúncio mostra o **desconto sobre o valor de avaliação da Caixa**. Essa avaliação pode estar desatualizada ou não refletir o estado real do imóvel, principalmente se ele estiver ocupado. Compare com o preço de imóveis parecidos na região e com o [preço do m²](#quanto-minha-renda-compra) antes de decidir." },
          { aviso: { titulo: "Financiamento sobre o menor valor", texto: "Quando o imóvel aceita financiamento, a Caixa empresta sobre o **menor** entre o preço e a avaliação, como manda a regra para imóveis retomados (Instrução Normativa 48 do Ministério das Cidades, art. 34, § 3º). A regra da avaliação acima do preço não zera a entrada aqui. Veja [financiar imóvel de leilão](#financiar-leilao).", tom: "mark" } },
        ],
      },
    ],
    faq: [{ q: "Qualquer pessoa pode comprar?", a: "Sim, pessoa física ou jurídica, seguindo as regras do edital de cada imóvel." },
      { q: "Onde vejo os imóveis da Caixa à venda?", a: "No site oficial de venda de imóveis da Caixa, com filtro por estado, cidade e modalidade. Desconfie de sites e perfis que vendem 'imóveis da Caixa' por fora." },
      { q: "Dá para usar o FGTS?", a: "Em parte dos imóveis, sim: o anúncio diz se aceita FGTS e financiamento." },
      { q: "O imóvel pode estar ocupado?", a: "Pode, e o anúncio informa. A desocupação costuma ficar por conta de quem compra." },
    ],
  },

  "como-comprar-leilao": {
    tituloSeo: "Como comprar imóvel de leilão sem cair em armadilha",
    descricao: "O passo a passo para comprar imóvel de leilão: edital, matrícula, ocupação, dívidas, lance, pagamento e registro.",
    resposta: "Para comprar imóvel de leilão com segurança, leia o **edital** inteiro, confira a **[matrícula](g:matricula)**, descubra se o imóvel está **ocupado** e quanto há de **dívidas**, defina um **teto de lance** que já inclua reforma e custos — e só então dê o lance.",
    secoes: [
      {
        titulo: "O passo a passo",
        blocos: [
          {
            passos: [
              { titulo: "Edital", texto: "Forma de pagamento, comissão do leiloeiro, quem paga dívidas, prazos." },
              { titulo: "Matrícula", texto: "Peça a [certidão atualizada](#certidao-matricula) e veja [ônus](g:onus) e ações." },
              { titulo: "Ocupação", texto: "Imóvel ocupado pode exigir ação de desocupação, com tempo e custo." },
              { titulo: "Visita", texto: "Nem sempre dá para entrar. Veja a vizinhança e o estado externo." },
              { titulo: "Teto do lance", texto: "Preço + reforma + ITBI + cartório + comissão + dívidas. Veja [a conta](#reforma-leilao)." },
              { titulo: "Pagamento e registro", texto: "À vista, com FGTS ou [financiado](#financiar-leilao), conforme o edital. Depois, [registro](#registro-do-imovel)." },
            ],
          },
          { aviso: { titulo: "O maior risco", texto: "Comprar pelo preço sem somar ocupação, dívidas e reforma. O \"barato\" some rápido se a conta não estiver completa.", tom: "bad" } },
        ],
      },
      {
        titulo: "O teto do lance, de trás para frente",
        blocos: [
          {
            figura: {
              id: "teto-do-lance",
              alt: "Como calcular o teto do lance no leilão de imóvel: do valor de mercado tire a reforma, os custos da compra e a margem de segurança",
              etiqueta: "Comprar imóvel de leilão",
              titulo: "O teto do lance",
              destaque: "se calcula de trás para frente.",
              esquema: {
                tipo: "divisao",
                total: "exemplo: imóvel que vale R$ 300 mil pronto",
                partes: [
                  { rotulo: "teto do lance", valor: 210000, texto: "R$ 210 mil", tom: "mark" },
                  { rotulo: "reforma e desocupação", valor: 30000, texto: "R$ 30 mil", tom: "bad" },
                  { rotulo: "ITBI, registro e comissão", valor: 20000, texto: "R$ 20 mil", tom: "ink" },
                  { rotulo: "margem de segurança", valor: 40000, texto: "R$ 40 mil", tom: "planta" },
                ],
              },
              legenda: "Valores ilustrativos. Comece pelo valor de venda do imóvel pronto, não pelo desconto do anúncio.",
            },
          },
          { p: "Quem começa pelo **desconto** do anúncio costuma pagar caro. Comece pelo **valor de mercado do imóvel pronto** (compare vendas parecidas na região) e desconte reforma, custos e uma margem: o que sobra é o seu teto. Acima dele, deixe o lance passar." },
        ],
      },
    ],
    faq: [{ q: "Posso desistir depois do lance?", a: "Desistir costuma gerar multa e perda de valores, conforme o edital. Decida antes." },
      { q: "Dá para financiar imóvel de leilão?", a: "Em parte dos leilões, sim, conforme o edital. Veja as regras em financiar imóvel de leilão." },
      { q: "Quem paga a comissão do leiloeiro?", a: "Quem arremata. Nos imóveis da Caixa, a comissão é de 5% no leilão e na licitação aberta; na venda direta não há. Em outros leilões, veja o edital. Some ao teto do lance." },
    ],
  },

  "financiar-leilao": {
    tituloSeo: "Dá pra financiar imóvel de leilão da Caixa?",
    descricao: "Quando dá para financiar imóvel de leilão ou venda direta da Caixa, como entra a avaliação e por que a regra é diferente da compra comum.",
    resposta: "**Dá, quando o anúncio diz que aceita financiamento.** Mas, para imóveis retomados, a regra (Instrução Normativa 48 do Ministério das Cidades, art. 34, § 3º) usa o **menor valor entre o preço e a [avaliação](g:avaliacao)** — então, diferente da compra comum, avaliação acima do preço **não** reduz a entrada.",
    secoes: [
      {
        titulo: "A diferença em uma imagem",
        blocos: [
          {
            figura: {
              id: "comum-x-retomado",
              alt: "Financiar imóvel de leilão da Caixa: na compra comum o banco financia sobre a avaliação; no retomado, sobre o menor valor entre preço e avaliação",
              etiqueta: "Financiar imóvel de leilão",
              titulo: "No retomado,",
              destaque: "vale o menor valor.",
              esquema: {
                tipo: "comparar",
                colunas: [
                  { titulo: "Compra comum", tom: "planta", itens: ["80% da avaliação, até o preço", "Avaliação acima reduz a entrada", "Qualquer imóvel aprovado"] },
                  { titulo: "Imóvel da Caixa", tom: "mark", itens: ["Sobre o menor: preço ou avaliação", "Avaliação acima não reduz a entrada", "Só se o anúncio aceitar"] },
                ],
              },
            },
          },
        ],
      },
      {
        titulo: "A regra que muda",
        blocos: [
          { p: `Numa compra comum, na Caixa, pela prática de ${REGRAS_MES_CURTO}, o banco empresta até ${PARAMS.mcmvLtv}% da avaliação, limitado ao preço: avaliação alta pode reduzir ou zerar a entrada ([veja como](#sem-entrada-casa)); confirme com o banco. Nos imóveis retomados pela própria Caixa, a regra (Instrução Normativa 48 do Ministério das Cidades, art. 34, § 3º) usa o menor valor entre o preço e a avaliação.` },
          {
            tabela: {
              cabecalho: ["Imóvel de leilão por R$ 150 mil, avaliado em R$ 220 mil", "Compra comum", "Retomado da Caixa"],
              linhas: [
                ["Base do empréstimo", "R$ 220.000 (avaliação)", "R$ 150.000 (o menor)"],
                ["O banco empresta (80%)", "até R$ 150.000 (limitado ao preço)", "R$ 120.000"],
                ["Sua entrada", "R$ 0", "R$ 30.000"],
              ],
            },
          },
          { p: "Mesmo assim, comprar abaixo do mercado é vantagem: você paga menos pelo mesmo imóvel." },
        ],
      },
      { titulo: "Antes do lance", blocos: [{ p: "Simule a parcela no [simulador](#simulador) com o preço do lance e confirme no anúncio se aceita FGTS e financiamento." }] },
    ],
    faq: [{ q: "E leilão de outros bancos?", a: "Cada banco e edital tem regras próprias. Confirme com o banco que vai financiar." },
      { q: "O prazo para pagar é o mesmo do financiamento comum?", a: "Não: o edital dá prazos curtos para a contratação. Tenha documentos e entrada prontos antes do lance." },
    ],
  },

  "reforma-leilao": {
    tituloSeo: "Imóvel de leilão vale a pena? A conta da reforma",
    descricao: "Quando comprar imóvel de leilão ou abaixo do mercado vale a pena: a conta com preço, reforma, custos, dívidas e o valor de mercado.",
    resposta: "Vale quando **preço + reforma + custos + dívidas** fica bem abaixo do **valor de mercado** do imóvel pronto. Uma folga de 20% ou mais costuma cobrir imprevistos.",
    secoes: [
      {
        titulo: "Quando a conta fecha",
        blocos: [
          {
            figura: {
              id: "conta-que-fecha",
              alt: "Imóvel de leilão vale a pena quando preço, reforma, custos e dívidas ficam bem abaixo do valor de mercado, com folga de 20% para imprevistos",
              etiqueta: "Imóvel de leilão vale a pena?",
              titulo: "Vale quando sobra",
              destaque: "folga de 20%.",
              esquema: {
                tipo: "divisao",
                total: "exemplo: imóvel que vale R$ 300 mil pronto",
                partes: [
                  { rotulo: "preço pago", valor: 180000, texto: "R$ 180 mil", tom: "mark" },
                  { rotulo: "reforma", valor: 30000, texto: "R$ 30 mil", tom: "bad" },
                  { rotulo: "custos e dívidas", valor: 30000, texto: "R$ 30 mil", tom: "ink" },
                  { rotulo: "folga (20%)", valor: 60000, texto: "R$ 60 mil", tom: "planta" },
                ],
              },
              legenda: "Valores ilustrativos. A folga cobre o que só aparece depois de abrir a parede.",
            },
          },
        ],
      },
      {
        titulo: "A conta",
        blocos: [
          {
            tabela: {
              cabecalho: ["Item", "Exemplo"],
              linhas: [
                ["Preço (lance)", "R$ 150.000"],
                ["Reforma", "R$ 35.000"],
                ["ITBI, cartório e comissão", "R$ 15.000"],
                ["Dívidas (IPTU, condomínio)", "R$ 5.000"],
                ["**Custo total**", "**R$ 205.000**"],
                ["Valor de mercado reformado", "R$ 260.000"],
                ["**Folga**", "**R$ 55.000 (21%)**"],
              ],
            },
          },
        ],
      },
      {
        titulo: "Os cuidados",
        blocos: [
          {
            lista: [
              "Orce a reforma com quem entende de obra, com margem para imprevistos.",
              "Some o tempo: meses de reforma são meses pagando sem morar.",
              "O financiamento não cobre reforma: separe esse dinheiro.",
              "Pesquise vendas reais na região, não só anúncios.",
            ],
          },
          { p: "Quem compra para morar ganha casa pronta abaixo do mercado; quem compra para revender vende para alguém que vai financiar — veja [como vender um imóvel pela Caixa](#vender-para-quem-financia)." },
        ],
      },
    ],
    faq: [{ q: "Imóvel reformado é avaliado mais alto?", a: "Em geral sim: estado de conservação pesa na avaliação. Reformas com nota fiscal também reduzem o imposto na venda." },
      { q: "Dá para financiar a reforma junto?", a: "Na compra de leilão, em geral não: o financiamento cobre só a aquisição. Separe o dinheiro da reforma." },
    ],
  },
};
