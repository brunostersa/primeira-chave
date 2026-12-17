import { PARAMS } from "../../financiamento/params";
import { REGRAS_MES_CURTO } from "../regras";
import type { Figura } from "../tipos";

/**
 * Figuras das páginas escritas à mão (fora da rota única). Ficam aqui, como dados,
 * para entrarem no mesmo gerador de imagens, no teste e na capa das redes.
 */

const preco = 200_000;
const avaliacaoZero = preco / (PARAMS.mcmvLtv / 100);
const custos = (preco * (PARAMS.itbi + PARAMS.cartorio + PARAMS.avaliacao)) / 100;
const mil = (v: number) => `R$ ${Math.round(v / 1000)} mil`;
const cota = PARAMS.mcmvLtv / 100;

export const FIGURAS_PROPRIAS: Record<string, Figura[]> = {
  "sem-entrada-casa": [
    {
      id: "avaliacao-muda-tudo",
      alt: "Como financiar casa sem entrada: com a avaliação igual ao preço você paga 20% de entrada; com a avaliação 25% acima, o banco financia o preço inteiro",
      etiqueta: "Financiar casa sem entrada",
      titulo: "A mesma casa,",
      destaque: "duas avaliações.",
      esquema: {
        tipo: "comparar",
        colunas: [
          { titulo: `Avaliada em ${mil(preco)}`, tom: "planta", itens: [`Banco financia ${mil(preco * cota)}`, `Entrada de ${mil(preco * (1 - cota))}`, `Mais ~${mil(custos)} de ITBI, cartório e avaliação`] },
          { titulo: `Avaliada em ${mil(avaliacaoZero)}`, tom: "mark", itens: [`Banco financia ${mil(preco)}`, "Entrada pode zerar", `Só ~${mil(custos)} de ITBI, cartório e avaliação`] },
        ],
      },
      legenda: `Casa de ${mil(preco)}. Na Caixa, pela prática de ${REGRAS_MES_CURTO}, o banco empresta até ${PARAMS.mcmvLtv}% da avaliação, sem passar do preço. Confirme com o banco. Custos estimados.`,
    },
    {
      id: "regra-dos-125",
      alt: `A regra para financiar casa sem entrada em números: avaliação de 125% do preço, banco empresta ${PARAMS.mcmvLtv}% da avaliação, entrada zero e cerca de ${(PARAMS.itbi + PARAMS.cartorio + PARAMS.avaliacao).toLocaleString("pt-BR")}% de custos`,
      etiqueta: "A regra da avaliação",
      titulo: "Quatro números",
      destaque: "da regra da avaliação.",
      esquema: {
        tipo: "numeros",
        itens: [
          { valor: `${Math.round(100 / cota)}%`, rotulo: "do preço é a avaliação mínima para zerar a entrada", tom: "mark" },
          { valor: `${PARAMS.mcmvLtv}%`, rotulo: `da avaliação é o máximo que a Caixa empresta (prática de ${REGRAS_MES_CURTO})` },
          { valor: "R$ 0", rotulo: `de entrada quando ${PARAMS.mcmvLtv}% da avaliação cobre o preço` },
          { valor: `~${(PARAMS.itbi + PARAMS.cartorio + PARAMS.avaliacao).toLocaleString("pt-BR")}%`, rotulo: "do preço para ITBI, cartório e avaliação (estimativa), do seu bolso" },
        ],
      },
    },
  ],
};
