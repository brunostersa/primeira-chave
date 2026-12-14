import { PARAMS } from "../../financiamento/params";
import { REGRAS_ANO, REGRAS_MES, REGRAS_MES_CURTO } from "../regras";
import type { Texto } from "../tipos";

const milP = (v: number) => `R$ ${Math.round(v / 1000)} mil`;
const rendas = PARAMS.faixas.map((f) => `até R$ ${f.rendaAte.toLocaleString("pt-BR")}`);
const listaRendas = `${rendas.slice(0, -1).join(", ")} e ${rendas[rendas.length - 1]}`;

export const TEXTOS_PROGRAMAS: Record<string, Texto> = {
  "mcmv-faixas": {
    tituloSeo: `Faixas do Minha Casa Minha Vida ${REGRAS_ANO}: renda, teto e juros`,
    descricao: `As ${PARAMS.faixas.length} faixas do Minha Casa Minha Vida em ${REGRAS_ANO}: renda bruta familiar, teto do imóvel e juros de cada uma, com base nas regras de ${REGRAS_MES_CURTO}, que podem mudar.`,
    resposta: `São **${PARAMS.faixas.length} faixas pela renda bruta da família**: ${listaRendas}. Quanto menor a renda, **menores os juros**; nas faixas 1 e 2 pode haver subsídio.`,
    secoes: [
      {
        titulo: "O teto do imóvel em cada faixa",
        blocos: [
          {
            figura: {
              id: "teto-por-faixa",
              alt: `Faixas do Minha Casa Minha Vida em ${REGRAS_ANO}: valor máximo do imóvel em cada faixa de renda, de ${milP(PARAMS.faixas[0].tetoImovel)} na faixa 1 a ${milP(PARAMS.faixas[PARAMS.faixas.length - 1].tetoImovel)} na faixa ${PARAMS.faixas.length}`,
              etiqueta: "Faixas do Minha Casa Minha Vida",
              titulo: "Quanto maior a faixa,",
              destaque: "maior o teto do imóvel.",
              esquema: {
                tipo: "barras",
                itens: PARAMS.faixas.map((f) => ({
                  rotulo: `Faixa ${f.faixa} · até R$ ${f.rendaAte.toLocaleString("pt-BR")}`,
                  valor: f.tetoImovel,
                  texto: `imóvel até ${milP(f.tetoImovel)}${f.faixa <= 2 ? "*" : ""}`,
                  tom: "mark" as const,
                })),
              },
              legenda: "Renda bruta da família por mês. *Nas faixas 1 e 2 o teto depende do tamanho da cidade e pode passar disso nas cidades maiores.",
            },
          },
        ],
      },
      { titulo: "A tabela", blocos: [{ calculo: "faixas-mcmv" }] },
      {
        titulo: "Como ler",
        blocos: [
          {
            lista: [
              "A renda é a **[renda bruta](g:renda-bruta) familiar**: a soma de quem vai comprar junto.",
              "O teto é o valor máximo do imóvel em cada faixa. Nas faixas 1 e 2, ele muda conforme a cidade.",
              "Quem tem 3 anos de [FGTS](g:fgts) ganha desconto nos juros das faixas 1 a 3.",
              "Imóvel acima do teto sai do programa e vai para a linha de mercado ([SBPE](g:sbpe)), com juros maiores.",
            ],
          },
          { p: `Fontes: Portaria MCID 333/2026 (rendas) e Resolução do Conselho Curador do FGTS 1.148/2026 (tetos). Juros com base nas regras da Caixa de ${REGRAS_MES}. Essas regras podem mudar a qualquer momento.` },
        ],
      },
    ],
    faq: [
      { q: "Quem já tem imóvel pode entrar?", a: "Em regra, não. O programa é para quem não tem imóvel residencial nem financiamento habitacional e não recebeu benefício do governo para moradia nos últimos 10 anos (Lei 14.620, art. 9º)." },
      { q: "Autônomo pode participar?", a: "Pode, comprovando a renda com extratos e declaração." },
      { q: "Posso comprar um imóvel acima do teto da minha faixa?", a: "Pelo programa, não. Acima do teto, o financiamento vai para a linha de mercado, com juros maiores." },
    ],
  },

  "casa-verde-amarela": {
    tituloSeo: "Casa Verde e Amarela virou o quê? (agora é Minha Casa Minha Vida)",
    descricao: "O Casa Verde e Amarela foi substituído pelo Minha Casa Minha Vida em 2023. Veja o que mudou e as regras atuais.",
    resposta: "O **Casa Verde e Amarela acabou em 2023**: o programa voltou a se chamar [Minha Casa Minha Vida](#minha-casa-minha-vida), com novas faixas de renda e juros. Quem procura o nome antigo deve olhar as regras do MCMV.",
    secoes: [
      {
        titulo: "A linha do tempo do programa",
        blocos: [
          {
            figura: {
              id: "linha-do-tempo",
              alt: "Linha do tempo do programa habitacional: Minha Casa Minha Vida em 2009, Casa Verde e Amarela em 2020 (MP 996, que virou lei em 2021) e a volta do Minha Casa Minha Vida em 2023",
              etiqueta: "Casa Verde e Amarela",
              titulo: "O nome mudou duas vezes;",
              destaque: "hoje é Minha Casa Minha Vida.",
              esquema: {
                tipo: "linha",
                marcos: [
                  { rotulo: "2009", detalhe: "nasce o Minha Casa Minha Vida" },
                  { rotulo: "2020", detalhe: "vira Casa Verde e Amarela (MP 996; lei em 2021)" },
                  { rotulo: "2023", detalhe: "volta o Minha Casa Minha Vida" },
                ],
                trechos: [
                  { rotulo: "Minha Casa Minha Vida", tom: "mark" },
                  { rotulo: "Casa Verde e Amarela", tom: "planta" },
                ],
              },
            },
          },
        ],
      },
      {
        titulo: "O que mudou",
        blocos: [
          {
            lista: [
              "O nome voltou a ser Minha Casa Minha Vida (Lei 14.620/2023).",
              "As faixas passaram a ser por renda bruta familiar, hoje em 4 faixas.",
              "Os limites de renda e de valor do imóvel são atualizados por portaria.",
            ],
          },
          { calculo: "faixas-mcmv" },
          { p: "Descubra em qual faixa você entra no [simulador](#simulador)." },
        ],
      },
    ],
    faq: [{ q: "Meu contrato do Casa Verde e Amarela muda?", a: "Não: contratos assinados seguem as condições que você assinou." },
      { q: "Ainda dá para se inscrever no Casa Verde e Amarela?", a: "Não. Quem procura o programa hoje entra pelo Minha Casa Minha Vida, com as faixas de renda atuais." },
      { q: "O que acontece com quem comprou pelo Casa Verde e Amarela?", a: "Nada muda no contrato: ele segue com as condições assinadas." },
    ],
  },
};
