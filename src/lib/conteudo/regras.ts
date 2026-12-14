import { PARAMS, PARAMS_ATUALIZADOS_EM } from "../financiamento/params";
import { brl } from "../format";

/**
 * Textos únicos para as regras de terceiros que aparecem em várias páginas.
 * Revisão de amparo: docs/revisao-amparo-terceiros-2026-12.md. Mude aqui, não página a página.
 */

const data = new Date(`${PARAMS_ATUALIZADOS_EM}-01T12:00:00`);

/** "outubro de 2026" */
export const REGRAS_MES = data.toLocaleDateString("pt-BR", { month: "long", year: "numeric" });
/** "out/2026" */
export const REGRAS_MES_CURTO = `${data.toLocaleDateString("pt-BR", { month: "short" }).replace(".", "")}/${data.getFullYear()}`;
/** "2026" */
export const REGRAS_ANO = String(data.getFullYear());

/** Aviso legal curto: rodapé, guias, resultado, imóveis de ouro, cartas e e-mails. */
export const AVISO_REGRAS = `Conteúdo educativo, com base nas regras públicas da Caixa e do Minha Casa Minha Vida vigentes em ${REGRAS_MES}, que podem mudar a qualquer momento. Não é aprovação de crédito. A Primeira Chave não é a Caixa, banco, correspondente nem órgão do governo.`;

/** Linha curta para cabeçalhos e legendas. */
export const AVISO_REGRAS_CURTO = `Com base nas regras da Caixa e do MCMV de ${REGRAS_MES_CURTO}, que podem mudar. Não é aprovação de crédito.`;

const rendaMax = PARAMS.faixas[PARAMS.faixas.length - 1].rendaAte;
export const RENDA_MAX_MCMV = rendaMax;

/**
 * Condições do FGTS na compra (Caixa, "Utilização do FGTS"; Lei 8.036/90, art. 20).
 * Versão completa, para o corpo das guias.
 */
export const REGRA_FGTS = `Dá para usar o FGTS se você tem **3 anos de trabalho com FGTS** (somando todos os empregos), **não tem financiamento ativo pelo SFH** em nenhum lugar do país e **não tem imóvel residencial na cidade onde mora ou trabalha** (nem nas cidades vizinhas ou na mesma região metropolitana). O imóvel precisa ser residencial, urbano, para você morar, e avaliado em até ${brl(PARAMS.sfhTeto)}. O FGTS paga parte do preço; ITBI e cartório saem do bolso.`;

/** Versão curta, para listas, legendas e e-mails. */
export const REGRA_FGTS_CURTA = "3 anos de FGTS, nenhum financiamento ativo pelo SFH e nenhum imóvel residencial na cidade onde mora ou trabalha (nem nas vizinhas)";

/** Cota sobre a avaliação: regra do motor, que é prática da Caixa (sem fonte pública). */
export const REGRA_COTA = `Na Caixa, pela prática de ${REGRAS_MES_CURTO}, o banco empresta até ${PARAMS.mcmvLtv}% do valor de avaliação, sem passar do preço. Confirme com o banco: outros bancos e os imóveis retomados usam o menor valor entre o preço e a avaliação.`;

/** ITBI e registro dentro do financiamento: a norma permite, a prática varia. */
export const REGRA_DESPESAS_NO_FINANCIAMENTO = "Em alguns casos o banco aceita incluir o registro (e até o ITBI) no financiamento, dentro do limite da cota. Não conte com isso: pergunte na proposta.";

/** Base do ITBI (STJ, Tema 1113; LC 227/2026). */
export const REGRA_BASE_ITBI = "Em regra, o ITBI é calculado sobre o valor da compra que você declara. A prefeitura pode contestar se achar o valor baixo (STJ, Tema 1113), e algumas cidades ainda cobram sobre o valor de referência delas.";
