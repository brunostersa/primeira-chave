# Revisão de amparo em terceiros: todas as páginas (dez/2026)

Revisão feita em **14/12/2026**. Escopo: rotas em `src/app/(site)`, textos em `src/lib/conteudo` (guias, glossário, Duvide, /para), imóveis de ouro, modelos de contrato, e-mails do Recado, João e o motor (`params.ts`, `engine.ts`, `custos.ts`, `ganho-capital.ts`). **Nada no site foi alterado.**

Para cada afirmação apoiada em terceiros, a revisão olhou três coisas: (1) se tem fonte pública atual, (2) se a redação não sugere vínculo oficial nem promete aprovação e (3) se o número é o mesmo no motor e em todas as páginas.

Ponto de partida: a pesquisa de 27/10/2026 (`docs/pesquisa/amparo-tecnico-juridico-caixa.md`). As fontes foram conferidas de novo em 14/12/2026. As páginas da Caixa foram lidas no navegador, porque a Caixa bloqueia leitura automática. O inventário completo, linha a linha, está no anexo: `docs/revisao-amparo-terceiros-2026-12-anexo.md`.

**Situação:** ✅ ok · 🕒 desatualizado · ❓ sem fonte (não confirmei em fonte pública) · ⚠️ redação arriscada · ↔️ incoerente (o número ou a regra muda de uma página para outra, ou não bate com o motor).

---

## 1. Resumo: os problemas mais graves

**O que está bem.** Nenhum número antigo sobrou: não aparecem as faixas 2.850/4.700/8.600/12.000, os tetos de 264/350/500 mil nem os juros de 4,5/6,5/10,5%. As faixas do MCMV (3.200 / 5.000 / 9.600 / 13.000), os tetos da F3 e da F4 (400 mil e 600 mil), os juros de 10% da F4, o teto do SFH (R$ 2,25 mi), os 30% da renda, os 35 anos e a TA de R$ 25 batem com as fontes oficiais de hoje. Os 33 testes do motor passam. Entre outubro e dezembro não saiu portaria nem resolução nova de faixas ou de tetos. Não há logo, cor nem tipografia da Caixa ou do governo no site.

**O que precisa de correção, por ordem de gravidade:**

1. ⚠️ **Falta aviso legal na maior parte do site.** O rodapé, único aviso que aparece em todas as páginas, diz só "não somos banco nem correspondente, nada aqui é aprovação" (`Footer.tsx:32`). Não diz que não temos vínculo com a Caixa nem com o governo, não dá a data das regras e não diz que elas podem mudar. As guias trazem só a linha "Regras de out/2026 · conferidas no simulador da Caixa" (`Guia.tsx:88`), que, isolada, soa como chancela. A home, `/do-zero-a-chave/`, `/financiar-casa-sem-entrada/`, a lista de imóveis de ouro e os e-mails do Recado não têm aviso próprio (matriz na seção 3).
2. ⚠️ **"Caixa" usada como nome do produto.** Isso aparece em quatro lugares:
   - O simulador se chama "Simulador de financiamento com as regras da **Caixa Habitação**" no title, no H1 e na descrição, e diz usar "**as mesmas regras** do simulador da Caixa" (`ferramentas.ts:16-19`; também `hubs.ts:339`).
   - O imóvel de ouro mostra a parcela como "**Estimativa pela Caixa**" e "Caixa, 8,16% ao ano" (`imoveis-de-ouro/[cidade]/[imovel]/page.tsx:168,172`).
   - O mídia kit fala em "correspondentes Caixa Aqui" e "link de parceiro" no meta (`midia-kit/page.tsx:13-14`).
   - O /para/cca tem o título SEO "Correspondente Caixa Aqui: cliente que chega pronto" (`personas.ts:107`).

   Pela Res. CMN 4.935, art. 14, e pela Lei 9.279 (LPI), o uso precisa ser nominativo: "com base nas regras da Caixa". Nunca pode parecer que é a Caixa ou um parceiro dela.
3. 🕒 **A regra do FGTS está errada em vários lugares.** Pela Caixa e pela Lei 8.036, art. 20, quem usa o FGTS precisa cumprir três condições: 3 anos de FGTS; nenhum financiamento ativo no SFH em qualquer lugar do país; nenhum imóvel residencial no município onde mora ou trabalha, contando os vizinhos e a região metropolitana. O site escreve isso de pelo menos quatro jeitos diferentes:
   - "sem imóvel no nome": `comprar.ts:26,58`, `glossario.ts:51`, `Ajustar.tsx:57`, `hubs.ts:143,153,201`;
   - "na mesma cidade": `sequencias.ts:174,201`;
   - "na região": imóvel de ouro, `:280`;
   - "três regras": `atalhos.ts:149,153`, `personas.ts:120`, carta `fgts-qualquer-imovel`.
4. ↔️ **A tese "avaliação 25% acima do preço zera a entrada" não tem fonte pública e é contradita pelo próprio site.** Home, simulador, `/financiar-casa-sem-entrada/`, Duvide e ferramentas dizem que "o banco empresta 80% da avaliação, sem passar do preço". Já `hubs.ts:237,283` e `leilao.ts:65` dizem que a Caixa financia sobre o **menor valor entre preço e avaliação**. A norma (Res. CMN 4.676, art. 1º, XI) apoia a cota sobre a avaliação. Hoje, porém, a regra prática da Caixa vem só de "Bruno (prática)" (`docs/regras-financiamento.md`); o simulador oficial não testa isso. É a regra central do produto, e a pesquisa de 27/10 já pedia confirmação por escrito com um correspondente. **Decisão do Bruno** (seção 6).
5. ↔️ **ITBI e cartório no financiamento: o site diz as duas coisas.** "O cartório pode ser incluído no financiamento" (`Resultado.tsx:486`, `financiar-casa-sem-entrada/page.tsx:37`). "Esses custos não entram no financiamento" (`sequencias.ts:188,423,439`, `duvide.ts:100`, `ferramentas.ts:183,207`). A Res. 4.676 permite financiar "despesas acessórias" dentro da cota, mas não achei a prática atual da Caixa em fonte pública. ❓
6. 🕒 **A tarifa de avaliação do motor está fora da tabela da Caixa.** O motor usa 0,5% do imóvel (`params.ts:15`). A Tabela de Tarifas da Caixa (divulgada em 01/10/2026) cobra um valor fixo de R$ 841,44 a R$ 954,13 no SBPE e **1,5% do valor financiado** no FGTS/MCMV (sem cobrança se o imóvel for de empreendimento financiado pela Caixa). Num MCMV de R$ 240 mil financiados, a tarifa real é ~R$ 3.600, e o site mostra R$ 1.500. A página de vender (`vender.ts:304-306`) já cita a tabela certa, então hoje há três números para a mesma tarifa.
7. 🕒 **A base do ITBI está descrita como "o maior valor entre o preço e o valor venal"** (`comprar.ts:591`, `glossario.ts:44`, `ferramentas.ts:135,164`). Desde o STJ, Tema 1113 (2022), a base é, em regra, o valor declarado da transação, e a prefeitura só pode contestar por processo. A LC 227/2026 mudou o art. 38 do CTN e reabriu a discussão. São Paulo ainda cobra pelo maior valor. Sugestão: "em regra, o valor declarado; a prefeitura pode contestar".
8. 🕒 **Ganho de capital.**
   - "Comprado **antes de** 1969" está errado: a regra vale para imóvel comprado **até** 1969, inclusive (Lei 7.713, art. 18; `vender.ts:358,367,384`).
   - Falta dizer que a isenção dos 180 dias vale **uma vez a cada 5 anos** (Lei 11.196, art. 39, § 5º; `vender.ts:350,383`, carta `reinvestir-isenta`, `glossario.ts:146`).
   - A alíquota aparece como "15%" fixos, mas vai de 15% a 22,5% (`vender.ts:349,368`).
9. 🕒 **O Registrato não "mostra todas as dívidas"** (`comprar.ts:36,265`, `atalhos.ts:7`, `ferramentas.ts:111`). Ele mostra empréstimos e financiamentos com instituições financeiras (SCR), contas e chaves Pix. Negativação no Serasa ou SPC, protesto e dívida com loja ou conta de consumo ficam de fora.
10. ↔️ **Números e datas escritos à mão**, que vão envelhecer quando o `params.ts` mudar:
    - "out/2026" no aviso do resultado (`Resultado.tsx:190`);
    - "outubro de 2026" e "2026" em `ferramentas.ts:18-19`, `programas.ts:8,48` e `comprar.ts:190`;
    - as rendas das faixas em `programas.ts:10`;
    - 13.000/13.250 em `mercado.ts:15-16` e `secoes.tsx:207`;
    - 0.8/0.2 em `proprias.ts:25`;
    - 11,49% e "R$ 13 mil" em `ferramentas.ts:62` e `hubs.ts:199`;
    - os valores de cartório em SP e GO em `ferramentas.ts:192,220`;
    - o teto F1/F2 de "R$ 210 a 275 mil" em `calculos.tsx:57,163`, que o motor não usa: ele corta tudo em 210 mil.

**Risco a acompanhar.** Em 13/11/2026 a Caixa disse que **estuda subir os juros** do SBPE. Itaú, Bradesco e Santander já passaram de 12% + TR. A média contratada na Caixa em out/2026 foi de 11,97% + TR (Bacen). O governo também estuda acabar com o teto de 12% do SFH. Hoje os 11,49% continuam plausíveis, mas é o número com mais chance de mudar em janeiro.

---

## 2. Fontes: regra, valor no site e situação

Consulta em 14/12/2026. A coluna "Site" mostra o valor do motor (`params.ts`/`custos.ts`) ou do texto.

| # | Regra | Site | Valor vigente e fonte (data) | Situação |
|---|---|---|---|---|
| F1 | Faixas de renda do MCMV | 3.200 / 5.000 / 9.600 / 13.000 | Iguais. [Portaria MCID 333, de 30/03/2026](https://www.gov.br/cidades/pt-br/acesso-a-informacao/institucional/base-juridica/portarias/PORTARIAMCIDN333DE30DEMARODE2026PORTARIAMCIDN333DE30DEMARODE2026DOUImprensaNacional.pdf) (DOU 01/04/2026); [Caixa, MCMV urbano](https://www.caixa.gov.br/voce/habitacao/minha-casa-minha-vida/urbana/Paginas/default.aspx) (lida em 14/12/2026). Não há norma nova desde então; a próxima atualização anual deve sair em mar–abr/2027 (Lei 14.620, art. 5º, § 1º-A) | ✅ |
| F2 | Teto da F3 e da F4 | 400 mil / 600 mil | Iguais. Res. CCFGTS nº **1.148**, de 24/03/2026, DOU 30/03/2026 ([IRIB](https://www.irib.org.br/?p=158761); [Res. 1.116 compilada](https://www.gov.br/cidades/pt-br/acesso-a-informacao/institucional/base-juridica/resolucoes/ccfgts/Res_CCFGTS_2025_1116_Compilada1.pdf)); [Caixa, Classe Média](https://www.caixa.gov.br/voce/habitacao/minha-casa-minha-vida/classe-media/Paginas/default.aspx): "até R$ 600 mil" | ✅ |
| F3 | Teto da F1 e da F2 | Motor: 210 mil. `calculos.tsx`: "210 a 275 mil conforme o município" | Por porte da cidade: mais de 750 mil habitantes, R$ 275 mil; de 300 a 750 mil, R$ 270 mil; de 100 a 300 mil, R$ 245 mil ([Agência Brasil, 11/11/2025](https://agenciabrasil.ebc.com.br/economia/noticia/2025-11/conselho-do-fgts-eleva-teto-de-imoveis-do-minha-casa-minha-vida)). O IRIB (14/01/2026) traz números diferentes. O piso das cidades pequenas e a tabela por município não estão confirmados | ❓ (o piso) · ↔️ (motor × tabela) |
| F4 | Juros do MCMV | F1 5%, F2 7%, F3 8,16%, F4 10% (nominais) | Caixa: "taxa nominal entre 4,00% e 10% a.a., conforme a renda". F3: 6% + 2,16% = 8,16% ([IN MCID 48, compilada em 09/04/2026, art. 38](https://www.gov.br/cidades/pt-br/acesso-a-informacao/institucional/base-juridica/instrucoes-normativas/IN_48_de_19.12.22__compilada_em_09.04.2026_.pdf)). F4: 10%, confirmado na página Classe Média. F1 e F2: o site usa o topo de cada faixa (o piso é 4%) | ✅ F3/F4 · ✅ F1/F2 conservador (dizer que é o teto) |
| F5 | Desconto para cotista | −0,5 p.p. nas F1 a F3 | IN 48, art. 38, § 1º; Res. CCFGTS 702/2012, art. 32, § 1º | ✅ |
| F6 | Parcela até 30% da renda; prazo de 35 anos | 30% / 420 meses | [Caixa, Financiamento de Imóveis](https://www.caixa.gov.br/voce/habitacao/financiamento-de-imoveis/Paginas/default.aspx) (14/12/2026). Os 30% são prática da Caixa, não lei (Res. 4.676, art. 11) | ✅ |
| F7 | Idade + prazo | 80,5 anos | Não encontrei em página pública. A cartilha da Caixa ([PDF](https://www.caixa.gov.br/Downloads/habitacao-documentos-gerais/passos_indexadores_amortizacao.pdf), arquivo de 10/06/2026) não tem texto extraível | ❓ (manter, conferir à mão) |
| F8 | SBPE: juros | 10,93% nominais (11,49% efetivos) + TR | Sem taxa de balcão oficial. Blogs: 10,99% a 11,49% + TR. Média contratada na Caixa em out/2026: 11,97% + TR ([Bacen](https://olinda.bcb.gov.br/olinda/servico/taxaJuros/versao/v2/odata/TaxasJurosMensalPorMes?$format=json&$filter=cnpj8%20eq%20'00360305')). Em 13/11/2026 a Caixa disse que "estuda subir" ([Seu Dinheiro](https://www.seudinheiro.com/2026/financas-pessoais/a-selic-alta-bateu-caixa-estuda-aumentar-juros-no-financiamento-imobiliario-julw/)) | ❓ (plausível; reconferir em jan/2027) |
| F9 | SBPE: cota | 80% em SAC (o motor só simula SAC) | 80% no SAC, 70% na Price ([O Povo/Agência Brasil, 09/12/2025](https://www.opovo.com.br/noticias/economia/2025/12/09/caixa-libera-contratacao-de-mais-de-um-financiamento-imobiliario.html)); teto normativo de 80%, ou 90% no SAC (Res. CMN 4.676, art. 6º) | ✅ (só imprensa para a prática) |
| F10 | Teto do SFH | R$ 2,25 mi | [Res. CMN 5.255/2025](https://www.bcb.gov.br/api/conteudo/app/normativos/exibenormativo?p1=Resolu%C3%A7%C3%A3o%20CMN&p2=5255); também na página do FGTS da Caixa | ✅ |
| F11 | Cota sobre a avaliação, limitada ao preço ("25% acima zera a entrada") | Motor e várias páginas | Norma: a cota é calculada sobre o valor de avaliação (Res. CMN 4.676, art. 1º, XI). Prática da Caixa: sem fonte pública; vem da experiência do Bruno. Para imóveis retomados, vale o menor valor (IN 48, art. 34, § 3º) | ❓ (confirmar por escrito) |
| F12 | Despesas acessórias (ITBI e registro) no financiamento | O site diz as duas coisas | A Res. CMN 4.676, art. 1º, XI, permite, dentro da cota. A prática atual da Caixa não foi confirmada | ❓ · ↔️ |
| F13 | Desconto de 50% no cartório no 1º imóvel | 50% dos emolumentos, 1ª aquisição residencial financiada pelo SFH | [Lei 6.015/73, art. 290](https://www.planalto.gov.br/ccivil_03/leis/l6015compilada.htm). [Lei 11.977/2009](https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2009/Lei/L11977compilado.htm): art. 43, 75% para imóvel do FAR/FDS e 50% no restante do MCMV; art. 43-B, 50% também para imóvel residencial financiado com FGTS desde 26/08/2020 | ✅ (o site pode citar o art. 43-B; ver /primeiro-imovel-tem-desconto/) |
| F14 | Prazo do registro | "até 30 dias" | 30 dias é o prazo do **contrato** para o comprador levar o título ao cartório. O prazo do cartório para registrar é de até 10 dias depois do protocolo (Lei 6.015, art. 188, com a redação da Lei 14.382/2022) | 🕒 (redação) |
| F15 | FGTS na compra | Ver item 3 do resumo | [Caixa, Utilização do FGTS](https://www.caixa.gov.br/voce/habitacao/Paginas/utilizacao-fgts.aspx) (14/12/2026); [Lei 8.036, art. 20, VII e § 17](https://www.planalto.gov.br/ccivil_03/leis/l8036consol.htm) | 🕒 (redação incompleta) |
| F16 | FGTS depois da compra | Amortizar a cada 2 anos; até 80% da prestação por 12 meses | Lei 8.036, art. 20, V e VI, b ("interstício mínimo de 2 anos"); página da Caixa | ✅ |
| F17 | FGTS paga ITBI ou cartório? | "Não" | A lei fala em "preço de aquisição" (art. 20, VII). Não achei um texto que diga isso de forma expressa. O Manual de Moradia Própria (Circular Caixa 1.069/2024) não abriu | ✅ por inferência da lei |
| F18 | Registrato | "Mostra todas as dívidas" | Mostra empréstimos e financiamentos (SCR), contas (CCS) e chaves Pix. É grátis, com conta gov.br prata ou ouro ([gov.br, SCR](https://www.gov.br/pt-br/servicos/obter-relatorio-do-sistema-de-informacoes-de-credito-scr), página de 27/01/2026). Não mostra Serasa, SPC nem protesto | 🕒 (redação) |
| F19 | ITBI | Motor: 3%. Textos: "2% a 3%". Goianira: 2% (`conferido: false`) | Goiânia: **2%**, sem alíquota menor para financiado ([LC 344/2021, art. 203](https://www.goiania.go.gov.br/html/gabinete_civil/sileg/dados/legis/2021/lc_20210930_000000344.html); IN SMF 8, de 17/07/2026). São Paulo: 3%, com 0,5% sobre a parte financiada pelo SFH até R$ 120.968, para imóvel até R$ 725.808, e isenção do 1º imóvel até R$ 245.527,77 ([Prefeitura de SP](https://prefeitura.sp.gov.br/web/fazenda/w/servicos/itbi/2513), 13/01/2026). Goianira: não encontrei | ✅ como estimativa · ❓ Goianira |
| F20 | Base do ITBI | "o maior valor entre o preço e o venal" | STJ, Tema 1113 ([IRIB](https://www.irib.org.br/stj-define-base-de-calculo-para-cobranca-de-itbi/)): o valor declarado se presume verdadeiro. A LC 227/2026 alterou o art. 38 do CTN ([ConJur, 16/05/2026](https://conjur.com.br/2026-mai-16/o-impacto-da-lc-227-2026-na-definicao-da-base-de-calculo-do-itbi-2/)) | 🕒 |
| F21 | Tabelas de registro | SP: ARISP, desde 08/01/2026. GO: Provimento Conjunto 179/2025, mais fundos de 24,25% e ISS de 5% | SP: em vigor desde 08/01/2026 ([Portal do RI, 06/01/2026](https://portaldori.com.br/2026/01/06/anoreg-sp-anoreg-sp-divulga-tabela-de-custas-e-emolumentos-dos-cartorios-do-estado-de-sao-paulo-para-2026/)). GO: [Provimento Conjunto 179/2025](https://www.tjgo.jus.br/files/2026/01%20-%20Janeiro/Provimento%20Conjunto%20179-2026.pdf), em vigor desde 01/01/2026; o valor até R$ 261.523,68 (R$ 2.620,98) confere com `custos.ts`. Fundos de 24,25% ([Lei GO 23.163/2024](https://appasp.economia.go.gov.br/legislacao/arquivos/LEIS/L_23163.htm)): só confirmei o FUNCOMP de 6% | ✅ · ❓ (24,25%) · 🕒 em jan/2027 (tabelas novas) |
| F22 | Tarifa de avaliação | 0,5% do imóvel | SBPE: R$ 841,44 a R$ 954,13. FGTS/MCMV: 1,5% do financiado ([Tabela de Tarifas PF](https://www.caixa.gov.br/Downloads/tabelas-tarifas-pessoa-fisica-pessoa-juridica/tabela-de-tarifas-pessoa-fisica.pdf), divulgada em 01/10/2026; conferir as linhas à mão, porque a extração do PDF embaralha a tabela) | 🕒 |
| F23 | Tarifa de administração | R$ 25/mês | R$ 25, "todas as modalidades" (mesma tabela) | ✅ |
| F24 | Subsídio das F1 e F2 | Não entra no cálculo | Até R$ 55 mil, e até R$ 65 mil no Norte desde 2026 (Agência Brasil, 11/11/2025) | ✅ omissão conservadora; vale citar |
| F25 | MCMV: não ter imóvel nem benefício anterior | "quem não tem imóvel no nome" | [Lei 14.620/2023, art. 9º](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/Lei/L14620.htm): limita o **subsídio** (não pode ter financiamento do FGTS ou do SFH, nem imóvel residencial regular, nem ter recebido benefício nos últimos 10 anos) | 🕒 (redação) |
| F26 | Ganho de capital | 440 mil; 180 dias; 15% a 22,5%; até 1969 | Lei 9.250/95, art. 23 (440 mil, sem venda nos últimos 5 anos); [Lei 11.196/2005, art. 39](https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2005/lei/l11196.htm) (180 dias, uma vez a cada 5 anos, proporcional); Lei 7.713/88, art. 18 (até 1969); a Lei 15.270/2025 não mudou essas regras | ✅ no motor · 🕒 nos textos |
| F27 | Imóveis da Caixa (leilão) | Modalidades, FGTS, condomínio e IPTU | [Caixa, perguntas frequentes](https://www.caixa.gov.br/voce/habitacao/imoveis-venda/perguntas-frequentes/Paginas/default.aspx): FGTS e financiamento dependem de cada imóvel; no leilão, condomínio e IPTU ficam com o comprador; comissão do leiloeiro de 5% (no leilão e na licitação aberta); desocupação por conta do comprador | ✅ (faltam detalhes) |

---

## 3. Aviso legal: onde está e onde falta

| Local | "não é aprovação" | "podem mudar" | mês/ano das regras | "não é a Caixa nem o governo" |
|---|---|---|---|---|
| Rodapé (todas as páginas) | sim | **não** | **não** | **não** |
| Resultado do simulador (`Resultado.tsx:190`) | sim | sim | sim, mas **escrito à mão** ("out/2026") | **não** |
| Ajustar (`Ajustar.tsx:246`) | sim | sim | **não** | **não** |
| Guias, glossário e /para (`Guia.tsx:88`) | **não** | **não** | sim (do motor) | **não** |
| Home | **não** | **não** | **não** | **não** |
| /financiar-casa-sem-entrada/ | **não** | **não** | sim (linha do Guia) | **não** |
| /do-zero-a-chave/ | **não** | **não** | **não** | **não** |
| /imoveis-de-ouro/ (lista) | **não** | **não** | **não** | em parte |
| Imóvel de ouro (`[imovel]/page.tsx:460`) | sim | **não** | sim | **não** (cita a Caixa 6 vezes) |
| Cartas Duvide (legenda, `duvide.ts:39`) | **não** | **não** | **não** | **não** |
| João (`Painel.tsx:66`, `Joao.tsx:65`) | sim | **não** | **não** | em parte |
| E-mails do Recado (`sequencias.ts`) | **não** | **não** | **não** | **não** (conferir o rodapé do template no Hub) |
| /sobre/, /midia-kit/ | sim | em parte | **não** | **sim** |

**Correção sugerida:** criar um único componente `AvisoRegras`, com a data vinda de `PARAMS_ATUALIZADOS_EM`, e usá-lo no rodapé, no topo das guias, no resultado, no Ajustar, nos imóveis de ouro, na home, nas cartas e nos e-mails. Texto curto:

> Conteúdo educativo, com base nas regras públicas da Caixa e do Minha Casa Minha Vida vigentes em {mês/ano}, que podem mudar a qualquer momento. Não é aprovação de crédito. A Primeira Chave não é a Caixa, banco, correspondente nem órgão do governo.

Em `Guia.tsx:88`, trocar "conferidas no simulador da Caixa" por "com base nas regras da Caixa ({mês/ano}), que podem mudar".

---

## 4. Tabelas por página

Só entram aqui as afirmações que pedem correção ou decisão, mais as principais que estão ok. O inventário completo está no anexo. "Fonte" remete à seção 2.

### Rodapé, home e seções da home

| Afirmação (arquivo:linha) | Fonte | Situação | Correção sugerida |
|---|---|---|---|
| "não somos banco nem correspondente, nada aqui é aprovação" (`Footer.tsx:32`) | — | ⚠️ | Usar o `AvisoRegras` (seção 3) |
| H2 "Dá pra comprar sem entrada." e "O segredo que pouca gente conta" (`page.tsx:56,77`) | F11 | ⚠️ ❓ | "Dá pra comprar sem entrada? Às vezes: quando a avaliação do banco fica bem acima do preço e a renda aguenta." Tirar "segredo" |
| FAQ: o banco empresta 80% da avaliação; com 25% acima, financia o preço inteiro (`page.tsx:15,19`, que vai para o JSON-LD) | F9, F11 | ❓ ↔️ | Puxar 80% e 125% de `PARAMS`; dizer "na Caixa, pelas regras de {mês/ano}" |
| "−R$ X de crédito para quem passa de R$ 13.000 para R$ 13.250" (`secoes.tsx:207`) | F1 | ✅ hoje · ↔️ escrito à mão | Usar `PARAMS.faixas[3].rendaAte` |

### /simulador-financiamento-caixa/ (página, resultado e ajustes)

| Afirmação | Fonte | Situação | Correção sugerida |
|---|---|---|---|
| Title e H1 "Simulador de financiamento com as regras da Caixa Habitação"; descrição "regras da Caixa Habitação" (`ferramentas.ts:16-18`) | — | ⚠️ | "Simulador de financiamento imobiliário com base nas regras da Caixa e do MCMV". Manter o slug (decisão na seção 6) |
| "usa as mesmas regras do simulador da Caixa Habitação, conferidas em outubro de 2026" (`ferramentas.ts:19`) | F1–F6 | ⚠️ · ↔️ data escrita à mão | "usa as regras públicas da Caixa e do MCMV vigentes em {mês/ano} (podem mudar). Não é o simulador oficial nem aprovação de crédito." Colocar isso **antes** do resto do texto |
| "Acima de R$ 13 mil, SBPE com 11,49% a.a. efetivos, em SAC" (`ferramentas.ts:62`) | F1, F8 | ❓ (taxa) · ↔️ escrito à mão | Interpolar `rendaAte` e `efetivo(sbpeJuros)`; reconferir a taxa em jan/2027 |
| Entrada zera "quando o banco avalia 25% acima"; "ele financia o valor inteiro, e você paga só ITBI e cartório" (`ferramentas.ts:89,127`) | F11, F22 | ❓ ⚠️ | "pode financiar o preço inteiro, se a renda aguentar"; somar a tarifa de avaliação aos custos |
| "Confira tudo no Registrato" (`ferramentas.ts:111`) | F18 | 🕒 | "Confira os empréstimos no Registrato e as restrições no Serasa/SPC" |
| FGTS: "com 3 anos de carteira, o saldo pode entrar" (`ferramentas.ts:128`) | F15 | 🕒 | Texto único do FGTS (seção 5) |
| Aviso "referência {"out/2026"}" (`Resultado.tsx:190`) | — | ↔️ | Usar `PARAMS_ATUALIZADOS_EM` e acrescentar "não é a Caixa" |
| Manchetes "O banco empresta R$ X", "O banco avaliou acima do preço e empresta o valor inteiro", "sai sem entrada" (`Resultado.tsx:209-249,341,369`) | F11 | ⚠️ | "O banco **pode** emprestar…", "Se o banco avaliar em R$ X…". A avaliação é um palpite que a própria pessoa digitou |
| "O cartório pode ser incluído no financiamento" (`Resultado.tsx:486`) | F12 | ❓ ↔️ | Ficar com uma versão só (seção 6) |
| FGTS "imóvel no nome" (`Ajustar.tsx:57`) | F15 | 🕒 | Pergunta: "Tem imóvel residencial na cidade onde mora ou trabalha (ou nas vizinhas), ou um financiamento ativo?" |
| Faixas, tetos, juros e prazo (motor) | F1–F10 | ✅ | — |

### /financiar-casa-sem-entrada/

| Afirmação | Fonte | Situação | Correção sugerida |
|---|---|---|---|
| Renda X, "o que a Caixa pede para emprestar os R$ … inteiros" (`page.tsx:69`) | F6 | ⚠️ | "a renda que, pelas regras da Caixa, a parcela pede (estimativa)" |
| "É o que diz a Resolução 4.676 do CMN" (`page.tsx:109`) | F9, F11 | ✅ em parte | A Res. 4.676 fixa o **teto** da cota (80%, ou 90% no SAC) calculado sobre a avaliação. O limite pelo preço é prática do banco. Escrever: "A Res. CMN 4.676 calcula a cota sobre a avaliação; na prática a Caixa limita ao preço" |
| "O cartório pode entrar no financiamento" (`page.tsx:37`) | F12 | ❓ ↔️ | Ver seção 6 |
| `preco * 0.8` e `0.2` (`proprias.ts:25`) | F9 | ↔️ | Usar `PARAMS.mcmvLtv` |
| Página sem aviso próprio | — | ⚠️ | Usar o `AvisoRegras` |

### /do-zero-a-chave/ (LP do PDF)

| Afirmação | Fonte | Situação | Correção sugerida |
|---|---|---|---|
| "regras da Caixa" sem data e sem aviso (`page.tsx:14,64,161`) | — | ⚠️ | Usar o `AvisoRegras` |

### Imóveis de ouro (/imoveis-de-ouro/, /[cidade]/, /[cidade]/[imovel]/)

| Afirmação | Fonte | Situação | Correção sugerida |
|---|---|---|---|
| Parcela "Caixa, 8,16% ao ano"; "Estimativa pela Caixa" (`[imovel]/page.tsx:168,172`) | F4 | ⚠️ | "Estimativa da Primeira Chave com as regras da Caixa ({mês/ano}), Faixa 3 do MCMV, 8,16% a.a." |
| "Laudo da Caixa de R$ 244 mil", preço de R$ 225 mil (`imoveis-de-ouro.ts:81,85,157,162`) | dado do imóvel (02/12/2026) | ✅ | Não mexer (já publicado) |
| `analisadoEm: "2026-11-03"`, mas preço e laudo mudaram em 02/12 (`imoveis-de-ouro.ts:164`) | — | ↔️ | Mudar para 2026-12-02 ou dizer "preço atualizado em 02/12/2026" |
| Selo "Cabe no MCMV: abaixo do teto de R$ 400 mil da Faixa 3" (`imoveis-de-ouro.ts:159`) | F2 | ✅ (vale para a F3) | Acrescentar "para renda acima de R$ 5 mil (Faixa 3); nas Faixas 1 e 2 o teto é menor". O `SimuladorCasa` já avisa |
| Selo "João aprova" (`CartaoImovel.tsx:15`, `pecas.tsx:8`) | — | ⚠️ | "Conferido pelo João" ou "Imóvel conferido", para não confundir com aprovação de crédito |
| FGTS "não tem outro imóvel na região" (`[imovel]/page.tsx:280`) | F15 | 🕒 | Texto único do FGTS |
| ITBI de Goianira: 2% (`imoveis-de-ouro.ts:88`, `conferido: false`) | F19 | ❓ | Confirmar com a prefeitura ou o cartório de Goianira; enquanto isso, a página deve mostrar que é estimativa |
| Aviso (`[imovel]/page.tsx:460`) sem "podem mudar" nem "não é a Caixa" | — | ⚠️ | Usar o `AvisoRegras` |

### /mapa, /grupo, /guias, /para (índice), /marca, /privacidade, /recado, /joao

| Afirmação | Fonte | Situação | Correção sugerida |
|---|---|---|---|
| João calcula o cartório sempre com a tabela de Goiás (`joao/estado.ts:129`, `uf: "GO"`) e o ITBI padrão de 3% (`estado.ts:18`), mas Goiânia cobra 2% | F19, F21 | ↔️ | Para Goiânia, usar ITBI de 2%; se a pessoa for de outro estado, usar `uf: "outro"` |
| Link do João para `/simulador/` (`joao/saidas.ts:9`); a rota real é `/simulador-financiamento-caixa/` | — | ↔️ | Corrigir o link (ou conferir se há redirect) |
| Sem data das regras nem "podem mudar" no João | — | ⚠️ | Mostrar `regras_de` no painel |

### /sobre/ e /midia-kit/

| Afirmação | Fonte | Situação | Correção sugerida |
|---|---|---|---|
| "se a regra muda, o site acusa" (`sobre/page.tsx:125`) | — | ⚠️ | "Conferimos as regras todo mês; os testes avisam quando um número sai do que foi conferido" |
| Meta: "Para correspondentes Caixa Aqui… o seu link de parceiro" (`midia-kit/page.tsx:13-14`) | — | ⚠️ | "Para correspondentes bancários, corretores e imobiliárias: o seu link de indicação". Não usar "Caixa Aqui" no title nem na descrição |
| "não tem vínculo com a Caixa" (`midia-kit/page.tsx:235`) | — | ✅ | Bom modelo de texto |

### Guias de compra (`comprar.ts`)

| Página | Afirmação | Fonte | Situação | Correção sugerida |
|---|---|---|---|---|
| /antes-de-financiar/ | "para o banco aprovar" (`:6`) | — | ⚠️ | "para chegar ao banco preparado" |
| /antes-de-financiar/ | FGTS: "3 anos… sem imóvel no nome" (`:26,58`) | F15 | 🕒 | Texto único do FGTS |
| /antes-de-financiar/ | Registrato "mostra todas as dívidas" (`:36`) | F18 | 🕒 | "mostra os empréstimos e financiamentos em bancos; restrições no Serasa/SPC você vê nesses sites" |
| /antes-de-financiar/ | "a restrição sai em até 5 dias úteis" (`:37`) | STJ, Súmula 548 | 🕒 | "o credor tem 5 dias úteis para pedir a baixa" |
| /antes-de-financiar/ | "uns 5% de ITBI e cartório" (`:25`) | F19, F22 | ✅ aproximado | "uns 5% de ITBI, cartório e avaliação" |
| /usar-fgts-para-comprar-imovel/ | 3 anos; sem imóvel na cidade onde mora ou trabalha; não paga ITBI nem cartório (`:73,103`) | F15, F17 | ✅ quase | Acrescentar os municípios vizinhos e a região metropolitana, "nenhum financiamento SFH ativo" e o teto de R$ 2,25 mi |
| /documentos-para-financiar-imovel/ | "É o que um correspondente Caixa Aqui pede hoje (outubro de 2026)" (`:190`) | — | ⚠️ ↔️ | "Lista comum pedida pelos bancos e correspondentes em {mês/ano}" |
| /documentos-para-financiar-imovel/ | certidão da Junta "de até 180 dias" (`:219`) | — | ❓ | Conferir; o comum é 30 dias. Ou escrever "recente (o banco diz o prazo)" |
| /documentos-para-financiar-imovel/ | "Autônomo consegue financiar? Consegue, se…" (`:241`) | — | ⚠️ | "Pode, se…" |
| /score-para-financiamento/ | Registrato: "Tudo o que você deve" (`:265`) | F18 | 🕒 | Igual a `:36` |
| /quanto-tempo-demora-o-financiamento/ | registro "até 30 dias"; "precisa sair em 30 dias" (`:393,416`); a figura não mostra a análise jurídica que a tabela mostra (`calculos.tsx:149`) | F14 | 🕒 ↔️ | "O contrato dá 30 dias para levar ao cartório; o cartório tem até 10 dias depois do protocolo para registrar". Alinhar a figura com a tabela |
| /financiar-apartamento-sem-entrada/ | "o banco empresta até 80% da avaliação, sem passar do preço" (`:423-424`) | F11 | ❓ | "Na Caixa, pela prática de {mês/ano}…" (seção 6) |
| /avaliacao-do-imovel-pela-caixa/ | tarifa "conforme a tabela"; a tabela de custos mostra ~0,5% | F22 | 🕒 ↔️ | Mostrar os valores da tabela (SBPE ~R$ 840–954; MCMV/FGTS 1,5% do financiado) |
| /avaliacao-do-imovel-pela-caixa/ | FAQ duplicada (`:546` e `:548`) | — | ↔️ | Remover uma |
| /registro-do-imovel/ | ITBI "sobre o maior valor entre o preço e o venal" (`:591`) | F20 | 🕒 | "Em regra, sobre o valor da compra declarado; a prefeitura pode contestar se achar baixo (STJ, Tema 1113)" |
| /registro-do-imovel/ | "Primeiro imóvel financiado tem desconto" (`:603`) | F13 | ⚠️ | "1ª compra residencial financiada pelo SFH: 50% nos emolumentos" |
| /primeiro-imovel-tem-desconto/ | 50% nos emolumentos, 1ª aquisição residencial pelo SFH (Lei 6.015, art. 290) | F13 | ✅ | Pode acrescentar: com FGTS (fora do MCMV) também há 50%, pela Lei 11.977, art. 43-B; no MCMV, 50% (75% no FAR/FDS) |
| /amortizar-financiamento-com-fgts/ | 3 anos; a cada 2 anos; até 80% da parcela por 12 meses | F16 | ✅ | — |

### MCMV e programas (`programas.ts`, `hubs.ts`)

| Página | Afirmação | Fonte | Situação | Correção sugerida |
|---|---|---|---|---|
| /minha-casa-minha-vida/faixas/ | rendas 3.200/5.000/9.600/13.000 e "2026" (`programas.ts:8,10`) | F1 | ✅ · ↔️ escrito à mão | Interpolar `PARAMS.faixas` e o ano de `PARAMS_ATUALIZADOS_EM` |
| /minha-casa-minha-vida/faixas/ | "Portaria MCID 333/2026… juros conferidos em outubro de 2026" (`:48`) | F1, F4 | ✅ · ↔️ | Data vinda do motor; citar também a Res. CCFGTS 1.148/2026 para os tetos; acrescentar "podem mudar" |
| /minha-casa-minha-vida/faixas/ e /minha-casa-minha-vida/ | "para quem não tem imóvel no nome" (`programas.ts:53`; `hubs.ts:143,153,201`) | F25 | 🕒 | "para quem não tem imóvel residencial nem financiamento habitacional e não recebeu benefício do governo nos últimos 10 anos (Lei 14.620, art. 9º)" |
| /minha-casa-minha-vida/ | "Em 2026… até R$ 13 mil, faixa 4" (`hubs.ts:199`) | F1 | ✅ · ↔️ | Usar `rendaMax`, como na linha 152 |
| Tabela de faixas (`calculos.tsx:57,163`) | F1/F2 "R$ 210 mil a R$ 275 mil conforme o município" | F3 | ❓ ↔️ | Manter o intervalo só com fonte (Res. CCFGTS ou portaria) e explicar que o simulador usa 210 mil por não saber a cidade |
| /casa-verde-e-amarela/ | "criado em 2021" (`programas.ts:70,78`) | MP 996, de 25/08/2020 (convertida na Lei 14.118/2021) | 🕒 | "criado em 2020 (MP 996), virou lei em 2021" |
| /financiamento-imobiliario/ | "Dá para financiar 100%? Só num caso: avaliação 25% acima" (`hubs.ts:137`) | F11, F24 | ❓ ↔️ | Também zera a entrada: subsídio do MCMV + FGTS. Alinhar com `hubs.ts:237` |
| /leilao-caixa/ | "a Caixa financia sobre o menor valor entre preço e avaliação" (`hubs.ts:237,283`) | F11 (IN 48, art. 34, § 3º, retomados) | ✅ para imóvel da Caixa | Deixar claro que é regra **de imóvel retomado da Caixa**, para não contradizer as outras páginas |
| /ferramentas/ | "usando as mesmas regras do simulador da Caixa" (`hubs.ts:339`) | — | ⚠️ | "com base nas regras da Caixa ({mês/ano})" |

### Financiar (`financiar.ts`)

| Página | Afirmação | Fonte | Situação | Correção sugerida |
|---|---|---|---|---|
| /como-financiar-uma-casa-pela-caixa/ | "registre em até 30 dias" (`:30`) | F14 | 🕒 | "leve ao cartório no prazo do contrato (em geral, 30 dias)" |
| /como-financiar-um-apartamento/ | "Na Caixa, a cota é a mesma (até 80%)" (`:158`) | F9 | ✅ no SAC · ↔️ escrito à mão | "até 80% no SAC (70% na Price)", com valor do motor |
| /financiar-imovel-usado/ | "avaliação acima do preço, a entrada cai, às vezes a zero" (`:187`) | F11 | ❓ | Ver seção 6 |
| /quanto-custa-financiar-um-imovel/ | "o total passa do dobro" (`:234,257,262`) | motor (3,14×) | ↔️ | "passa do triplo" (motor: R$ 754 mil) ou interpolar |
| /quanto-custa-financiar-um-imovel/ | "~5% de ITBI e cartório" (`:223,399`; `hubs.ts:84`) | F19, F21, F22 | ✅ aproximado | "de 4% a 6%, conforme a cidade e o estado" |
| /consorcio-ou-financiamento/ | link "carta de crédito" leva à definição de aprovação do banco (`:323`) | — | ↔️ | Criar um verbete próprio ou tirar o link |
| /alugar-ou-financiar/ | "as avaliações subiram perto de 5% no último ano" (`:423`) | sem fonte | ❓ | Citar a fonte e o mês (Bacen/Abecip, valor médio de avaliação) ou tirar |

### Ferramentas e calculadoras (`ferramentas.ts`, `calculadoras.tsx`)

| Página | Afirmação | Fonte | Situação | Correção sugerida |
|---|---|---|---|---|
| /calculadora-itbi/ | "a base é o maior entre o preço e o valor da prefeitura" (`:135,164`) | F20 | 🕒 | Igual a /registro-do-imovel/ |
| /calculadora-itbi/ | "O ITBI pode ser financiado? Não" (`:183`); "Nem o financiamento" (`:207`) | F12 | ❓ ↔️ | Ver seção 6 |
| /calculadora-itbi/ | "a maioria das cidades cobra entre 2% e 3%" (`calculadoras.tsx:36`) | F19 | ✅ | Citar SP (3%, com 0,5% na parte financiada pelo SFH) e Goiânia (2%) como exemplos |
| /custos-para-comprar-imovel/ | cartório de ~R$ 5,4 mil em SP e ~R$ 7,8 mil em GO (`:192,220`) | F21 | ✅ hoje · ↔️ escrito à mão | Interpolar de `custosDaCompra` |
| /custos-para-comprar-imovel/ | "registro perto de 2%"; total de R$ 12 a 17 mil para R$ 300 mil (`:221`) | motor | ↔️ | O motor dá R$ 12,9 a 18,3 mil; interpolar |
| /quanto-preciso-ganhar-para-financiar/ | "precisa ser de pelo menos R$ 6.010… regras da Caixa de 2026" (`:230,273`) | motor | ⚠️ ↔️ | "pelas regras de {mês/ano}, a estimativa é de R$ 6.010; o banco decide na análise" |
| /calculadora-ganho-de-capital/ | somar ao custo os "juros pagos para comprar" (`:311,321`) | IN SRF 84/2001, art. 17 | ❓ | Conferir na Receita antes de afirmar; enquanto isso, escrever "consulte um contador" |
| /calculadora-ganho-de-capital/ | 440 mil; 180 dias proporcional; redutores (motor) | F26 | ✅ | — |

### Atalhos (`atalhos.ts`)

| Página | Afirmação | Fonte | Situação | Correção sugerida |
|---|---|---|---|---|
| /atalhos/registrato/ | "todas as dívidas, empréstimos e contas" (`:7`) | F18 | 🕒 | "empréstimos, financiamentos, contas e chaves Pix" |
| /atalhos/consultar-fgts/ | "três regras" e "sem imóvel onde mora ou trabalha" (`:149,153`) | F15 | 🕒 | Texto único do FGTS (são 4 condições: 3 anos; nenhum financiamento SFH ativo; nenhum imóvel na cidade, nas vizinhas ou na região metropolitana; imóvel residencial urbano para morar, avaliado em até R$ 2,25 mi) |
| /atalhos/boleto-habitacao-caixa/ | CAIXA Tem tira a 2ª via; dá para mudar o vencimento (`:179,189`) | — | ❓ | "em muitos contratos…"; "pergunte se o seu contrato permite" |
| /atalhos/certidao-de-matricula/ | "O número da matrícula está no IPTU" (`:246`) | — | 🕒 | "na escritura, no contrato anterior ou com o vendedor; o IPTU traz a inscrição, não a matrícula" |
| /atalhos/tempo-de-carteira/ | "3 anos de FGTS: já pode usar" e "ganha desconto nos juros do MCMV" (`:293,324`) | F5, F15 | ⚠️ 🕒 | "cumpre a regra do tempo; as outras condições também contam"; "desconto nas Faixas 1 a 3" |

### Vender (`vender.ts`)

| Página | Afirmação | Fonte | Situação | Correção sugerida |
|---|---|---|---|---|
| /vender-imovel-pela-caixa/ | título SEO "Como vender um imóvel pela Caixa" (`:5`; `arvore.ts:150`) | — | ⚠️ | "Como vender para quem vai financiar pela Caixa" |
| /vender-imovel-financiado/ | exemplo: 130 mil financiados, 35 mil pagos, saldo de 95 mil (`:98,103-104`) | motor (80%) | ↔️ | Com 80%, o saldo daria 69 mil; ajustar o exemplo |
| /vender-imovel-financiado/ | ágio "na prática não existe" (`:142,155`) × a carta `agio` ensina a fazer | — | ↔️ | Alinhar: "existe, mas só com a transferência aprovada pelo banco" |
| /documentos-para-vender-imovel/ | herança só depois do inventário registrado (`:205`) | CPC, art. 619 (alvará) | 🕒 | "em regra; durante o inventário, só com alvará" |
| /como-preparar-imovel-para-vender/ | "certidão da obra no INSS" (`:286`) | Lei 11.457/2007 (a Receita assumiu) | 🕒 | "CND de obra na Receita Federal" |
| /como-preparar-imovel-para-vender/ | tarifa SBPE de R$ 841–954; FGTS/MCMV 1,5% do financiado; "divulgada em 01/10/2026" (`:304-306,319`) | F22 | ✅ (contradiz o motor) | Fazer o motor seguir esta página (seção 6) |
| /imposto-na-venda-de-imovel/ | "antes de 1969" (`:358,367,384`) | F26 | 🕒 | "até 1969" |
| /imposto-na-venda-de-imovel/ | 180 dias sem "uma vez a cada 5 anos"; "15%" fixos (`:349,350,368,383`) | F26 | 🕒 | Acrescentar o limite de 5 anos; "de 15% a 22,5%, conforme o lucro" |
| /contrato-de-compra-e-venda/ | duas FAQs sobre advogado com respostas diferentes (`:513-514`) | — | ↔️ | Unificar |

### Leilão (`leilao.ts`)

| Página | Afirmação | Fonte | Situação | Correção sugerida |
|---|---|---|---|---|
| /imoveis-caixa/ | "três jeitos: venda direta online, licitação e leilão" (`:7,16-18`) | F27 | 🕒 | Incluir a "Venda Online" (disputa com data de encerramento) |
| /imoveis-caixa/ | "quem paga IPTU e condomínio atrasados: o edital diz" (`:31`) | F27 | ✅ incompleto | "No leilão, condomínio e IPTU ficam com o comprador; nas outras modalidades, veja o edital" |
| /imoveis-caixa/, /como-comprar-imovel-de-leilao/ | não cita a comissão do leiloeiro (`:18,126`) | F27 | 🕒 (lacuna) | "5% de comissão no leilão e na licitação aberta; na venda direta não há" |
| /imoveis-caixa/ | "a Caixa empresta sobre o menor valor" (`:65,133,159`) | F11 | ✅ para retomados | Citar a fonte (IN MCID 48, art. 34, § 3º, para o FGTS/MCMV) |
| /como-comprar-imovel-de-leilao/ | lacuna: direito de preferência do ex-dono até o 2º leilão (Lei 9.514, art. 27, § 2º-B) | Lei 9.514 | ❓ (sugestão) | Conteúdo novo, opcional |

### Duvide (`duvide.ts`, /duvide/*)

| Carta | Afirmação | Fonte | Situação | Correção sugerida |
|---|---|---|---|---|
| Rodapé das cartas (`:39`) | sem aviso | — | ⚠️ | Acrescentar uma linha curta do `AvisoRegras` |
| avaliacao-acima-zera-entrada | "O banco empresta até 80% da avaliação… Entrada zero, dentro da regra" (`:95-102`) | F11 | ❓ ⚠️ | "Na Caixa, em {mês/ano}…"; tirar "dentro da regra" da legenda (soa como atalho) |
| avaliacao-acima-zera-entrada | "ITBI e cartório não entram no financiamento" (`:100`) | F12 | ❓ ↔️ | Ver seção 6 |
| agio | ágio seguro só com transferência aprovada (`:64-71`) | — | ✅ | Alinhar a página de vender |
| reinvestir-isenta | 180 dias, só residencial, proporcional (`:215-222`) | F26 | 🕒 | Acrescentar "uma vez a cada 5 anos" |
| fgts-qualquer-imovel | "Só em…" com regras incompletas (`:260-267`) | F15 | 🕒 | Texto único do FGTS |
| sinal-garante | quem desiste perde o sinal; o vendedor devolve em dobro (`:127`) | Código Civil, art. 418 | ✅ | — |

### /para/* (`personas.ts`)

| Página | Afirmação | Fonte | Situação | Correção sugerida |
|---|---|---|---|---|
| /para/cca/ | título SEO "Correspondente Caixa Aqui: cliente que chega pronto" (`:107`) | — | ⚠️ | "Para correspondentes bancários: cliente que chega pronto" |
| /para/cca/ | "As três regras para o FGTS entrar na compra" (`:120`) | F15 | 🕒 | Texto único do FGTS |
| /para/investidor/ | reformado "costuma ser avaliado acima, permitindo comprador sem entrada" (`:195`) | F11 | ⚠️ | "pode ser avaliado acima; não é garantido" |
| /para/corretor/ | usa a carta "Entrada zero, dentro da regra" (`:52,247`) | F11 | ⚠️ | Mesma correção da carta |

### Glossário (`glossario.ts`, `arvore.ts`)

| Verbete | Afirmação | Fonte | Situação | Correção sugerida |
|---|---|---|---|---|
| itbi | base = o maior valor (`:44`) | F20 | 🕒 | Igual a /registro-do-imovel/ |
| fgts | "nenhum imóvel no nome" (`:51`) | F15 | 🕒 | Texto único do FGTS |
| ganho-de-capital | 440 mil e 180 dias sem condições (`:146`) | F26 | 🕒 | Acrescentar "sem outra venda nos últimos 5 anos" e "uma vez a cada 5 anos" |
| registro | "em até 30 dias" (`:121`) | F14 | 🕒 | Ver F14 |
| declaração de 1º imóvel | "desconto de 50% do primeiro imóvel financiado" (`arvore.ts:171`) | F13 | ⚠️ | "50% nos emolumentos, na 1ª compra residencial financiada pelo SFH" |
| sem entrada | "o banco empresta 80% da avaliação" (`glossario.ts:19`; `arvore.ts:68`) | F11 | ❓ | "Na Caixa…" (seção 6) |

### Quanto a renda compra / m² (`mercado.ts`)

| Afirmação | Fonte | Situação | Correção sugerida |
|---|---|---|---|
| "com R$ 6.000 de renda, o banco financia um imóvel de até R$ X" (`:31,38,43`) | motor | ⚠️ | "pelas regras de {mês/ano}, a estimativa é de até R$ X (30 anos de idade, sem dívidas); o banco decide" |
| "O valor do imóvel é o número firme" (`:55`) | — | ⚠️ | "é uma estimativa com base nas regras da Caixa ({mês/ano}), que podem mudar" |
| rendas de 13.000/13.250 no código (`:15-16`) | F1 | ↔️ | Usar `PARAMS.faixas[3].rendaAte` |

### E-mails do Recado (`sequencias.ts`, `feed.ts`)

| Afirmação | Fonte | Situação | Correção sugerida |
|---|---|---|---|
| "Esses custos não entram no financiamento" (`:188,423,439`) | F12 | ❓ ↔️ | Ver seção 6 |
| FGTS "sem outro imóvel na mesma cidade" (`:174,201`) | F15 | 🕒 | Texto único do FGTS |
| "o simulador faz a conta com as regras de hoje da Caixa" (`:408`) | — | ⚠️ | "com as regras de {mês/ano}, que podem mudar" |
| Nenhum e-mail com aviso | — | ⚠️ | Rodapé fixo no template (conferir no Hub) |
| `feed.ts`: 30%, 80%, 11,49%, faixas, 35 anos, "80 anos e meio" (do motor) | F1–F10 | ✅ | — |

### Modelos de contrato (`modelos.ts`)

| Afirmação | Fonte | Situação | Correção sugerida |
|---|---|---|---|
| 50% nos emolumentos, 1º imóvel residencial pelo SFH; não vale à vista; ITBI é da prefeitura (`:555-597`) | F13 | ✅ | — |
| "o contrato do banco vale como escritura (Lei 9.514, art. 38)" (`:86,143`) | Lei 9.514, art. 38 (com a redação da Lei 14.711/2023) | ✅ | — |
| Lei do Inquilinato: uma garantia só, caução de até 3 aluguéis (`:421,452,468`) | Lei 8.245/91, arts. 37 e 38 | ✅ | — |
| Compra na planta: Lei 13.786/2018 (`modelos-de-contrato/page.tsx:123`) | Lei 13.786/2018 | ✅ | — |

---

## 5. Coerência: um texto só para cada regra

Para que o mesmo número e a mesma regra apareçam iguais em todas as páginas:

1. **Texto único do FGTS** (constante em `src/lib/conteudo`, usada em todas as telas): "Dá para usar o FGTS se você tem 3 anos de trabalho com FGTS (somando todos os empregos), não tem financiamento ativo pelo SFH em nenhum lugar do país e não tem imóvel residencial na cidade onde mora ou trabalha (nem nas vizinhas ou na mesma região metropolitana). O imóvel precisa ser residencial, urbano, para você morar, e avaliado em até R$ {sfhTeto}. O FGTS paga parte do preço; ITBI e cartório saem do bolso."
2. **Data das regras:** só `PARAMS_ATUALIZADOS_EM`. Tirar "out/2026", "outubro de 2026" e "2026" escritos à mão (`Resultado.tsx:190`, `ferramentas.ts:18-19,86,191,229,230,251,273`, `programas.ts:8,48`, `comprar.ts:190`, `hubs.ts:144,199`).
3. **Números:** faixas, 80%, 30%, 420 meses, 80,5 anos, 11,49% e custos de cartório sempre interpolados de `PARAMS`/`custosDaCompra` (lista no item 10 do resumo).
4. **Cartório no financiamento** e **cota sobre a avaliação:** uma versão só, depois da decisão da seção 6.

---

## 6. Decisões para o Bruno antes de corrigir

1. **Tese "avaliação 25% acima zera a entrada".** Não achei fonte pública da prática da Caixa (a norma ampara o cálculo sobre a avaliação, mas não o "limitado ao preço"). Opções:
   - (a) manter, com a redação "na Caixa, pela prática de {mês/ano}; confirme com o banco";
   - (b) conseguir uma confirmação por escrito de um correspondente e guardar em `docs/validacao/`.

   Sugestão: (a) agora e (b) em seguida.
2. **ITBI e cartório no financiamento:** qual versão vale hoje na Caixa? Enquanto não houver confirmação, sugiro "em alguns casos o banco aceita incluir o registro no financiamento, dentro do limite; pergunte na proposta", trocando os "não" e os "pode" absolutos.
3. **Nome e URL do simulador.** O slug `/simulador-financiamento-caixa/` é um ativo de SEO. Sugiro manter o slug e mudar o title e o H1 para "Simulador de financiamento com base nas regras da Caixa e do MCMV", sem "Caixa Habitação". Mudar o slug pede redirect e pode custar posição no Google.
4. **Tarifa de avaliação no motor.** Trocar os 0,5% do imóvel pela tabela da Caixa (SBPE ~R$ 900 fixos; FGTS/MCMV 1,5% do financiado). Isso muda números em várias páginas e pede atualização dos testes.
5. **Teto das Faixas 1 e 2.** Manter 210 mil no motor (conservador, sem a cidade) e mostrar o intervalo na tabela só depois de confirmar a fonte, ou já pedir a cidade no simulador.
6. **Selo "João aprova"**, **mídia kit com "Caixa Aqui"** e **/para/cca**: trocar os nomes como sugerido nas tabelas?
7. **SBPE:** reconferir os 11,49% no simulador da Caixa no começo de janeiro, já que a Caixa disse que estuda subir os juros.

---

## 7. O que não foi possível confirmar

- A regra de idade + prazo de 80 anos e 6 meses: não aparece em página pública da Caixa.
- A taxa de balcão do SBPE na Caixa: só blogs e médias do Bacen.
- O piso do teto das Faixas 1 e 2 para cidades pequenas e a tabela por município.
- Se a Caixa financia hoje ITBI e registro, e se aplica a cota sobre a avaliação limitada ao preço.
- A soma de 24,25% dos fundos de Goiás (confirmei só o FUNCOMP de 6%).
- O ITBI de Goianira.
- O texto atual do Manual de Moradia Própria do FGTS (última versão localizada: Circular Caixa 1.069/2024).
- Se os juros do financiamento entram no custo do imóvel para o ganho de capital.
- O prazo da certidão da Junta Comercial (180 dias?).

---

## 8. Próximos passos depois do seu ok

1. Aplicar as correções de texto e as decisões da seção 6.
2. Criar o `AvisoRegras` e o texto único do FGTS, e trocar os números e datas escritos à mão por valores do motor.
3. Conferir no local (`preview_start` "primeira-chave") e rodar os testes.
4. Commit só dos arquivos alterados e push, depois da sua aprovação.

---

## 9. Correções aplicadas (14/12/2026, com o ok do Bruno)

- Textos únicos em `src/lib/conteudo/regras.ts` (aviso legal, data das regras, FGTS, cota, despesas no financiamento, base do ITBI) e o componente `AvisoRegras`. O aviso completo entrou no rodapé, na LP do PDF e na lista de imóveis de ouro. Guias, resultado do simulador, Ajustar, João, cartas e imóvel de ouro trazem a data das regras e "podem mudar".
- Decisões da seção 6 aplicadas como sugerido:
  1. A tese da avaliação passou a valer só como "na Caixa, pela prática de {mês/ano}; confirme com o banco".
  2. ITBI e registro no financiamento: "em alguns casos… pergunte na proposta".
  3. O slug do simulador ficou; o título e o H1 dizem "com base nas regras da Caixa e do MCMV".
  4. O teto das Faixas 1 e 2 segue em 210 mil no motor; a tabela diz "a partir de".
  5. O selo virou "Conferido pelo João"; o mídia kit e o /para/cca não usam mais "Caixa Aqui" no título.
- **Tarifa de avaliação: o motor não mudou.** Não deu para conferir à mão a linha "1,5% do financiado" da tabela da Caixa: o PDF só abre como imagem no navegador e o download automático está bloqueado. O motor segue com 0,5% do imóvel, chamado de "estimativa" nas telas; a página de vender mostra os valores da tabela da Caixa.
- Datas e números escritos à mão foram trocados por valores de `PARAMS` e `regras.ts`. Os "30% da renda" e "80% da avaliação" que ainda estão escritos à mão em exemplos e textos ganharam um teste de guarda (`regras.test.ts`), que falha se o motor mudar.
- Fora do repositório: o template de e-mail do Recado fica no Hub. O feed (`/recado/feed.json`) passou a mandar o campo `aviso`, que o template precisa exibir.
- Pendente: gerar de novo as imagens das figuras e das cartas que mudaram (`npm run figuras`).

## 10. Conferência de 17/12/2026: mudou alguma coisa?

**Regras do motor: nada mudou.** O simulador oficial da Caixa (simulação rápida "pela renda", nascido em 01/01/1995) deu, em 17/12/2026, os mesmos números de 27/10/2026, ao centavo, nos perfis de R$ 2.800 (MCMV F1), R$ 6.000 (F3), R$ 11.000 (F4) e R$ 15.000 (SBPE, 11,49% efetivos). A página do MCMV urbano da Caixa segue com renda até R$ 13 mil e juros nominais de 4% a 10%. Não saiu portaria nem resolução nova de faixas ou tetos.

**Corrigido: tarifa de avaliação.** Conferi as linhas da Tabela de Tarifas PF da Caixa (divulgada em 01/10/2026, vigente desde 14/11/2025), extraindo o texto do PDF no navegador:
- FGTS, Fundo Social, Pró-Cotista e Classe Média, na aquisição: **1,5% do valor de financiamento** (R$ 750 na entrega dos documentos, o resto na assinatura). Dispensada se o imóvel é de empreendimento financiado pela Caixa.
- SBPE residencial individual, aquisição: **R$ 841,44 a R$ 954,13**.
- Tarifa de administração: R$ 25, todas as modalidades.

O motor passou a usar `tarifaAvaliacao()` (`custos.ts`): 1,5% do financiado no MCMV e R$ 954,13 (o teto) no SBPE. Onde só há percentual do imóvel (tabelas e textos de estimativa), `PARAMS.avaliacao` passou de 0,5% para 1,2% do imóvel (1,5% sobre 80% financiado). A conta de custos de um imóvel de R$ 300 mil com R$ 240 mil financiados sobe de R$ 15.925 para R$ 18.025 (SP).

**A acompanhar em jan/2027:**
- Juros do SBPE: a Caixa disse em nov/2026 que "estuda" subir; nada anunciado até 17/12. O governo anunciou em 07/12/2026 IOF sobre novas LCI/LCA (decreto ainda não publicado), o que pode encarecer o crédito fora do MCMV.
- MCMV: o mercado espera, sem data, teto maior na Faixa 2 e juros por renda dentro da Faixa 3 (Conselho Curador do FGTS). A atualização anual das faixas costuma sair em mar–abr.
- Poupança: o novo modelo de direcionamento (Res. CMN 5.255) começa em jan/2027.
- Tabelas de cartório de SP e GO para 2027.
