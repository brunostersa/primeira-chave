# Anexo: inventário linha a linha (revisão de 14/12/2026)

Material de trabalho da revisão `docs/revisao-amparo-terceiros-2026-12.md`: todas as afirmações de terceiros encontradas, por arquivo e página, e o detalhe das fontes consultadas. Linhas citadas referem-se ao código em 14/12/2026.

---

## Primeira Chave: conferência de fontes (consulta em 14/12/2026)

Base de comparação: `docs/pesquisa/amparo-tecnico-juridico-caixa.md` (27/10/2026).
Status: **OFICIAL** = confirmado em fonte oficial · **IMPRENSA** = só imprensa/blog · **NÃO CONF.** = não confirmado · **MUDOU** = diferente do que o site usa ou do que a pesquisa de 27/10 dizia.
Todas as páginas abaixo foram lidas em 14/12/2026. As páginas da Caixa foram lidas pelo navegador (o fetch automático é bloqueado por redirecionamento).

---

### 1. MCMV: faixas de renda e tetos de imóvel

| Ponto | Valor vigente | Fonte (data) | Status |
|---|---|---|---|
| Renda F1/F2/F3 | 3.200 / 5.000 / 9.600 | Portaria MCID 333, de 30/03/2026 (DOU 01/04/2026): https://www.gov.br/cidades/pt-br/acesso-a-informacao/institucional/base-juridica/portarias/PORTARIAMCIDN333DE30DEMARODE2026.pdf · Caixa, MCMV Habitação Urbana ("renda ... até R$ 9.600,00 ... e até R$ 13.000,00 ... Classe Média"): https://www.caixa.gov.br/voce/habitacao/minha-casa-minha-vida/urbana/Paginas/default.aspx | OFICIAL |
| Renda F4 (Classe Média) | até 13.000 | **Res. CCFGTS nº 1.148, de 24/03/2026, DOU 30/03/2026, Ed. 60, Seção 1, p. 225** (vigência imediata): https://www.irib.org.br/?p=158761 · compilada da Res. CCFGTS 1.116/2025 com "redação dada pela Resolução nº 1148": https://www.gov.br/cidades/pt-br/acesso-a-informacao/institucional/base-juridica/resolucoes/ccfgts/Res_CCFGTS_2025_1116_Compilada1.pdf · Caixa Classe Média: https://www.caixa.gov.br/voce/habitacao/minha-casa-minha-vida/classe-media/Paginas/default.aspx | OFICIAL (o número da resolução que faltava é **1.148/2026**) |
| Teto F3 | 400 mil | Res. CCFGTS 1.148/2026 (IRIB: "amplia os limites de valor de imóvel na Faixa 3") + imprensa com o valor | OFICIAL (ato) / valor 400 mil confirmado só por governo-imprensa |
| Teto F4 | 600 mil | Caixa, página Classe Média: "valor de até R$ 600 mil" | OFICIAL |
| Teto F1/F2 | Por porte de município. Desde 2026: >750 mil hab. **R$ 275 mil**; 300–750 mil **R$ 270 mil**; 100–300 mil **R$ 245 mil**; menores: não informado (mínimo de R$ 210 mil segundo a pesquisa de 27/10) | Agência Brasil, 11/11/2025 (CCFGTS): https://agenciabrasil.ebc.com.br/economia/noticia/2025-11/conselho-do-fgts-eleva-teto-de-imoveis-do-minha-casa-minha-vida · IRIB, 14/01/2026, traz números diferentes (255/260/270 mil): https://www.irib.org.br/conselho-do-fgts-complementa-reajuste-dos-tetos-do-mcmv-e-amplia-acesso-a-habitacao-social/ | IMPRENSA (agência pública) / tabela por município NÃO CONF. |
| Norma nova entre out e dez/2026? | **Nenhuma** portaria MCID nova de faixas nem resolução CCFGTS nova de tetos. Em 29/10/2026 o CCFGTS aprovou só o **orçamento 2027** (R$ 144,5 bi habitação, mesmo valor de 2026; classe média R$ 15 bi em 2027 e R$ 10 bi/ano a partir de 2028) | Agência Brasil, 10/2026: https://agenciabrasil.ebc.com.br/economia/noticia/2026-10/fgts-mantem-orcamento-de-r-1445-bilhoes-para-habitacao-em-2027 | IMPRENSA (agência pública); sem mudança de regra |

Observação: a Lei 15.164/2025 deu ao Ministro das Cidades a atualização **anual** das faixas (Lei 14.620, art. 5º, §§ 1º-A e 2º). Esperar nova portaria por volta de mar–abr/2027.

### 2. Juros MCMV por faixa (Caixa)

| Ponto | Valor vigente | Fonte | Status |
|---|---|---|---|
| Faixa geral | "taxa nominal entre **4,00% a.a. e 10% a.a.**, que varia conforme a renda familiar mensal bruta e o ano orçamentário" | Caixa, MCMV Habitação Urbana (link acima) | OFICIAL |
| F4 (Classe Média) | **10% a.a. nominal**, prazo até 35 anos, **entrada mínima de 20%** | Caixa, página Classe Média (link acima) | OFICIAL. Confirma o 10% do site (a pesquisa de 27/10 tinha 10,5% no `params.ts`). |
| F3 | 8,16% (não cotista) / 7,66% (cotista) | IN MCID 48/2022 compilada em 09/04/2026, art. 38: https://www.gov.br/cidades/pt-br/acesso-a-informacao/institucional/base-juridica/instrucoes-normativas/IN_48_de_19.12.22__compilada_em_09.04.2026_.pdf | OFICIAL (sem compilação mais nova encontrada) |
| F1 (~5%) e F2 (~7%) | Taxa-base 3,90–4,84% + diferencial do banco (até 2,16 p.p.) − 0,5 p.p. cotista. Imprensa: F1 4,00–5,25%; F2 4,75–7,00% | IN 48 art. 38; imprensa (IstoÉ Dinheiro, 22/04/2026: https://istoedinheiro.com.br/mcmv-limites-taxas-juros) | OFICIAL base / IMPRENSA taxa final. **Os "~5%" e "~7%" do site são o topo da faixa**; o piso da Caixa é 4%. |
| Desconto cotista | 0,5 p.p. (3+ anos de FGTS) | IN 48 art. 38 §1º; Res. CCFGTS 702/2012 art. 32 §1º | OFICIAL (sem mudança) |

### 3. Caixa SBPE

| Ponto | Valor vigente | Fonte | Status |
|---|---|---|---|
| Taxa de balcão | Sem número oficial publicado. Imprensa/blogs: TR + 10,99% a 11,49% (aquisição SFH); outro guia "a partir de 10,26% + TR" (24/11/2026). **Média contratada na Caixa, Bacen, out/2026: 11,97% a.a. (mercado, TR); 10,94% (prefixado); 7,87% (reguladas, TR)** | Bacen Olinda, Caixa CNPJ 00360305: https://olinda.bcb.gov.br/olinda/servico/taxaJuros/versao/v2/odata/TaxasJurosMensalPorMes?$format=json&$filter=cnpj8%20eq%20'00360305' | Médias OFICIAL / balcão IMPRENSA |
| Alta de juros | **13/11/2026: a Caixa disse que ESTUDA subir os juros** (vice-presidente, resultado do 3º tri), sem data nem tamanho; Itaú, Bradesco e Santander já subiram a mínima para acima de 12% + TR. **Não achei anúncio de alta até 14/12/2026.** | Seu Dinheiro, 13/11/2026: https://www.seudinheiro.com/2026/financas-pessoais/a-selic-alta-bateu-caixa-estuda-aumentar-juros-no-financiamento-imobiliario-julw/ · Cada Minuto, 13/11/2026: https://www.cadaminuto.com.br/noticia/2026/11/13/caixa-estuda-aumentar-juros-do-financiamento-imobiliario-diz-vice-presidente | IMPRENSA. **RISCO DE MUDANÇA IMINENTE** (orçamento 2027). |
| Teto de 12% do SFH | Governo/Fazenda estuda derrubar o limite de 12% a.a. no crédito com poupança; decisão é do CMN; nada mudou ainda. Novas regras do SBPE valem integralmente em jan/2027 | O Globo via Tribuna do Sertão, 14/12/2026: https://tribunadosertao.com.br/financas/2026/12/14/1043916-governo-estuda-derrubar-teto-de-12-nos-juros-do-credito-imobiliario-com-recursos-da-poupanca | IMPRENSA (acompanhar) |
| Cota | **80% no SAC, 70% na Price** (Caixa, desde out–dez/2025). Sem notícia de mudança no 2º semestre de 2026 | Agência Brasil/O Povo, 09/12/2025: https://www.opovo.com.br/noticias/economia/2025/12/09/caixa-libera-contratacao-de-mais-de-um-financiamento-imobiliario.html | IMPRENSA |
| Prazo | até 35 anos (420 meses) | Caixa, Financiamento de Imóveis: https://www.caixa.gov.br/voce/habitacao/financiamento-de-imoveis/Paginas/default.aspx | OFICIAL |
| Comprometimento | "pode ser de até 30% da sua renda familiar bruta" | Mesma página | OFICIAL |
| Idade + prazo ≤ 80a6m | Não encontrei em página pública; a cartilha PDF tem texto não extraível | https://www.caixa.gov.br/Downloads/habitacao-documentos-gerais/passos_indexadores_amortizacao.pdf (arquivo de 10/06/2026) | NÃO CONF. |
| Mais de um financiamento | A Caixa voltou a permitir mais de um contrato SBPE por pessoa (dez/2025) | O Povo, 09/12/2025 (link acima) | IMPRENSA |

### 4. Teto do SFH

R$ 2.250.000 (avaliação), Res. CMN 5.255, de 10/10/2025 (Res. 4.676, art. 13, I): https://www.bcb.gov.br/api/conteudo/app/normativos/exibenormativo?p1=Resolu%C3%A7%C3%A3o%20CMN&p2=5255. Também na página da Caixa "Utilização do FGTS" ("avaliação ... até R$2.250.000,00 para todos os estados"). Nenhuma resolução CMN nova em 2026 sobre o teto. **OFICIAL, vigente.**

### 5. Emolumentos com desconto (Lei 6.015, art. 290; MCMV)

- **Lei 6.015/73, art. 290, caput** (redação da Lei 6.941/1981): emolumentos dos atos da "primeira aquisição imobiliária para fins residenciais, financiada pelo Sistema Financeiro da Habitação, serão reduzidos em 50%". https://www.planalto.gov.br/ccivil_03/leis/l6015compilada.htm. **OFICIAL. Vale só para aquisição financiada pelo SFH** (compra à vista ou SFI não entram). Sem alteração recente.
- **Lei 11.977/2009 (texto vigente)**, https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2009/Lei/L11977compilado.htm:
  - art. 42: abertura de matrícula, incorporação etc.: 75% (FAR/FDS) e 50% (demais do PMCMV); § 4º (red. Lei 14.620/2023): a redução de 50% vale para operações com FGTS a partir de 26/08/2020.
  - **art. 43: escritura e registro da alienação e das garantias: 75% para imóvel adquirido do FAR/FDS; 50% nos demais empreendimentos do PMCMV.** Parágrafo único (isenção antiga para renda até 3 SM) revogado.
  - **art. 43-B (incluído pela Lei 14.620/2023): os 50% do art. 43, II valem também para imóveis residenciais fora do PMCMV contratados com recursos do FGTS a partir de 26/08/2020.**
  - Status: **OFICIAL, vigentes.** Atenção: não é desconto "maior para faixas baixas"; é 75% só para FAR/FDS (Faixa 1 subsidiada/doada) e 50% para o resto do MCMV/FGTS. Tabelas estaduais podem ter valor fixo próprio (ex.: Goiás, escritura MCMV R$ 590,09, item 9).

### 6. FGTS na compra

Fonte principal: Caixa, "Utilização do FGTS na casa própria": https://www.caixa.gov.br/voce/habitacao/Paginas/utilizacao-fgts.aspx (lida em 14/12/2026) · Lei 8.036/1990, art. 20: https://www.planalto.gov.br/ccivil_03/leis/l8036consol.htm

| Regra | Texto vigente | Status |
|---|---|---|
| 3 anos sob o regime do FGTS (somados) | Caixa + Lei 8.036, art. 20, VII, a | OFICIAL |
| Sem financiamento ativo no SFH em qualquer parte do país | Caixa + art. 20, § 17 | OFICIAL |
| Sem imóvel residencial urbano (proprietário, possuidor, promitente comprador, usufrutuário, cessionário) no município de residência **ou** de trabalho, **incluindo limítrofes e a mesma região metropolitana** | Caixa | OFICIAL (a lei, § 17, fala só do "Município onde resida"; o alcance maior vem do CCFGTS/Manual) |
| Imóvel: residencial urbano, para moradia do titular, avaliação até R$ 2,25 mi, sem uso de FGTS nele há menos de 3 anos | Caixa | OFICIAL |
| FGTS paga ITBI/cartório? | **Não.** A lei permite "pagamento total ou parcial do preço de aquisição de moradia própria" (art. 20, VII). A lista "Você não pode usar o FGTS para" da Caixa não cita ITBI de forma expressa; não li o Manual | OFICIAL por inferência da lei / texto expresso NÃO CONF. |
| Amortizar/liquidar: intervalo de 2 anos | Lei 8.036, art. 20, VI, b: "interstício mínimo de 2 (dois) anos para cada movimentação". Exceção (§ 27, Lei 14.620/2023) só para garantia fiduciária do saque | **OFICIAL** (era "não confirmado") |
| Pagar parte da prestação | "diminuir em até 80% o valor das prestações em 12 meses consecutivos" (Caixa); Lei 8.036, art. 20, V, b e c | OFICIAL |
| Compra à vista com FGTS | A Caixa cobra a "Tarifa de Intermediação do FGTS para aquisição de Moradia": **R$ 1.600** (imóvel até R$ 400 mil) ou **R$ 3.200** (acima), vigente desde 03/07/2026 (ver item 14) | OFICIAL |
| Manual de Moradia Própria | Versão mais recente localizada: Circular CAIXA 1.069, de 16/10/2024 (DOU 21/10/2024). Não consegui abrir o PDF (página de downloads dinâmica) | NÃO CONF. (texto) |

### 7. Registrato (Banco Central)

- O que mostra: **Empréstimos e Financiamentos (SCR)**, **Contas e Relacionamentos em bancos (CCS)**, **Chaves Pix** (atuais e histórico), além de outros relatórios. O CCS não mostra agência, número de conta nem saldo.
- Gratuito: sim ("Este serviço é gratuito ao usuário").
- Acesso: conta gov.br **prata ou ouro** com **verificação em duas etapas** ativada (PF).
- Fontes: gov.br, SCR (página modificada em 27/01/2026): https://www.gov.br/pt-br/servicos/obter-relatorio-do-sistema-de-informacoes-de-credito-scr · CCS: https://www.gov.br/pt-br/servicos/gerar-relatorio-de-contas-e-investimentos-ccs · Pix: https://www.gov.br/pt-br/servicos/emitir-relatorio-de-chaves-pix
- A página do BCB (https://www.bcb.gov.br/cidadaniafinanceira/registrato) é renderizada por script e não abriu no fetch.
- Status: **OFICIAL.**

### 8. ITBI

| Município | Alíquota vigente | Fonte | Status |
|---|---|---|---|
| **Goiânia** | **2% sem alíquota menor para financiado/SFH** (LC 344/2021, art. 203: "A alíquota do ITBI é 2%"). IN SMF nº 8, de 17/07/2026 (DOM 20/07/2026), art. 29, repete 2%. As faixas antigas (0,5% / 1% / 2% para SFH) eram do código revogado; reduções de 2020 e 2023 foram temporárias | LC 344/2021: https://www.goiania.go.gov.br/html/gabinete_civil/sileg/dados/legis/2021/lc_20210930_000000344.html · IN SMF 8/2026: https://www.legisweb.com.br/legislacao/?id=498366 | OFICIAL. **Se o site usa alíquota menor para financiado em Goiânia, está errado.** |
| Goiânia: base | Valor de mercado. A **IN SMF 8/2026, art. 21**: o valor declarado presume-se compatível com o mercado, e o valor de referência serve "apenas para triagem", não como base mínima. Atenção: a LC 344, art. 202, § 1º, ainda diz que a base não pode ser menor que o valor venal do IPTU (conflita com o Tema 1113) | mesmos links | OFICIAL |
| Aparecida de Goiânia (vizinha) | 2,5% padrão; redução temporária a 1,5% de 05/10 a 06/11/2026 (encerrada) | Jornal Opção: https://www.jornalopcao.com.br/economia/itbi-aparecida-de-goiania-aliquota-1-5-871930/ | IMPRENSA |
| **São Paulo (capital)** | **3%**. SFH/PAR/HIS/consórcio com imóvel até **R$ 725.808,00**: **0,5% sobre a parte financiada até R$ 120.968,00** e 3% sobre o resto (contratos a partir de 01/01/2026). SFI: 3% em tudo. **Isenção do 1º imóvel (2026): valor até R$ 245.527,77** | Prefeitura de SP, SF/ITBI (página de 13/01/2026): https://prefeitura.sp.gov.br/web/fazenda/w/servicos/itbi/2513 | OFICIAL, vigente em 2026 |
| SP: base | A Prefeitura ainda diz "maior valor entre o da transação e o valor venal de referência" (Decreto 55.196/2014). Isso contraria o Tema 1113 (STJ) | mesmo link | OFICIAL (posição do município) |
| **Goianira-GO** | Não encontrei o Código Tributário nem a alíquota em fonte pública indexada | — | **NÃO CONF.** Pedir à Prefeitura ou ao cartório local |
| Tema 1113 (STJ, REsp 1.937.821/SP) | Base = valor de mercado; o valor declarado se presume verdadeiro (presunção relativa, o fisco só afasta por processo administrativo); não se vincula ao IPTU; o município não pode fixar a base por valor de referência unilateral | IRIB: https://www.irib.org.br/stj-define-base-de-calculo-para-cobranca-de-itbi/ | OFICIAL (tese), via fonte setorial |
| **Novidade: LC 227/2026** | Incluiu §§ 1º a 4º no art. 38 do CTN: valor venal = valor de venda à vista em condições normais de mercado; a administração **pode estimar** com critérios técnicos (preços de mercado, dados de cartórios e agentes financeiros). A doutrina diverge se isso autoriza o valor de referência; TJSP (jun/2026) manteve o valor declarado | Migalhas: https://www.migalhas.com.br/depeso/460596/itbi-a-lei-complementar-227-26-e-o-tema-repetitivo-1-113 · ConJur, 16/05/2026: https://conjur.com.br/2026-mai-16/o-impacto-da-lc-227-2026-na-definicao-da-base-de-calculo-do-itbi-2/ | **MUDOU** (lei nova, texto oficial não lido). O site deve dizer "em regra, o valor declarado; a prefeitura pode contestar". |

### 9. Emolumentos de registro (SP e GO)

- **SP 2026**: tabela em vigor desde **08/01/2026** (5º dia útil). Fonte setorial: Portal do RI/ANOREG-SP, 06/01/2026: https://portaldori.com.br/2026/01/06/anoreg-sp-anoreg-sp-divulga-tabela-de-custas-e-emolumentos-dos-cartorios-do-estado-de-sao-paulo-para-2026/. A tabela de 2027 só sai em jan/2027. **Confirmado (fonte setorial) / valores da tabela não conferidos.**
- **Goiás 2026**: **Provimento Conjunto nº 179/2025** (CGJ-TJGO), DJ de 19/12/2025, **vigente desde 01/01/2026**; reajuste pelo índice da Secretaria da Economia (art. 2º da Lei 19.191/2015). PDF: https://www.tjgo.jus.br/files/2026/01%20-%20Janeiro/Provimento%20Conjunto%20179-2026.pdf. **OFICIAL** (o número é 179/**2025**, publicado no arquivo de jan/2026).
  - Tabela XIV, item 76 (registro com valor): até R$ 261.523,68 = **R$ 2.620,98**; até R$ 392.285,51 = **R$ 3.441,04**; até R$ 523.047,35 = **R$ 4.054,59**; até R$ 784.571,03 = R$ 4.866,70. Matrícula R$ 57,53; prenotação R$ 11,14.
  - Tabela XIII, item 63 (escritura): até R$ 261.523,68 = R$ 4.166,03; até R$ 392.285,51 = R$ 4.923,17; até R$ 523.047,35 = R$ 5.680,28. **Escritura de imóvel do MCMV (com garantias): valor fixo R$ 590,09.**
  - Valores sem fundos e taxa judiciária.
- **Fundos de Goiás (24,25%, Lei 23.163/2024)**: a lei (19/12/2024, DOE 20/12/2024) existe e muda o art. 15 da Lei 19.191/2015; só confirmei o **FUNCOMP em 6%**. A soma de 24,25% está **NÃO CONF.**: https://appasp.economia.go.gov.br/legislacao/arquivos/LEIS/L_23163.htm
- Reajuste novo vigente hoje: **não**. O próximo deve sair no fim de dezembro de 2026 para valer em jan/2027.

### 10. Ganho de capital na venda (IR)

- Isenção do único imóvel até **R$ 440 mil**, sem outra venda nos últimos 5 anos: Lei 9.250/1995, art. 23. Sem mudança.
- Isenção ao comprar outro imóvel residencial em **180 dias** (uma vez a cada 5 anos; uso parcial = tributação proporcional): **Lei 11.196/2005, art. 39, §§ 1º a 5º, sem alteração nem revogação**: https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2005/lei/l11196.htm. Em 08/09/2025 a Receita desmentiu o boato de "fim da isenção": https://borainvestir.b3.com.br/noticias/imposto-de-renda/isencao-de-ir-na-venda-de-imoveis-receita-esclarece-que-nada-mudou-nas-regras-em-2025/. A Receita entende que não vale para construção, reforma ou compra de terreno.
- Alíquotas 15% a 22,5% (Lei 13.259/2016): não reconferi o texto; sem notícia de mudança.
- Reforma do IR (Lei 15.270, de 26/11/2025): o ganho de capital (fora da bolsa) **fica fora** da base do imposto mínimo de altas rendas: https://planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15270.htm. **Novidade relacionada:** lei sancionada em 24/11/2025 (Senado) permite atualizar o valor do imóvel na declaração pagando alíquota reduzida: https://www12.senado.leg.br/noticias/materias/2025/11/24/sancionada-a-atualizacao-de-valor-de-imovel-no-imposto-de-renda (não detalhei).
- Status: **OFICIAL, sem mudança** nas regras do site.

### 11. Subsídio (desconto FGTS) F1/F2 em 2026

**Até R$ 55 mil; até R$ 65 mil na Região Norte, a partir de 2026** (decisão do CCFGTS de 11/11/2025). Agência Brasil, 11/11/2025 (link no item 1); IRIB, 14/01/2026 (link no item 1). O orçamento de descontos de 2026 subiu de R$ 12,5 bi para R$ 13 bi (CCFGTS, set/2026): https://cbic.org.br/habitacao-interesse-social/2026/09/10/conselho-curador-do-fgts-aprova-demanda-da-cbic-e-amplia-em-r-500-milhoes-recursos-para-o-mcmv/. Número da resolução: NÃO CONF. Status: **IMPRENSA (agência pública) / confirmado.**

### 12. MCMV: não ter imóvel nem benefício anterior

**Lei 14.620/2023, art. 9º**: https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/Lei/L14620.htm. A **subvenção** (subsídio) é dada uma vez por beneficiário e é vedada a quem: (I) tenha financiamento do FGTS ou em condições equivalentes às do SFH; (II) seja proprietário, promitente comprador ou titular de direito sobre imóvel residencial regular com infraestrutura básica; (III) tenha recebido benefícios similares **nos últimos 10 anos**. O § 1º traz exceções (fração herdada ou doada de até 40%, perda do único imóvel por calamidade etc.). A MP 1.382/2026 mexeu no inciso III, mas aparece como "vigência encerrada". **OFICIAL.** A regra limita o **subsídio**; para o financiamento com FGTS valem também as regras do item 6.

### 13. Imóveis da Caixa (leilão e venda direta)

Caixa, Perguntas frequentes, Imóveis à venda: https://www.caixa.gov.br/voce/habitacao/imoveis-venda/perguntas-frequentes/Paginas/default.aspx

- **FGTS e financiamento**: dependem do imóvel ("cada imóvel tem suas próprias condições ... detalhadas no anúncio"). Recomenda fazer a análise de crédito e de enquadramento do FGTS **antes** da proposta.
- **Condomínio e IPTU**: "Para imóveis adquiridos em leilão, as despesas de condomínio e IPTU serão totalmente de responsabilidade do comprador." Nas outras modalidades, depende do edital ou do anúncio. Imprensa relata editais de 2026 com divisão diferente (por exemplo, a Caixa paga o que passar de 10% da avaliação), então o edital de cada lote prevalece.
- **Comissão do leiloeiro**: **5%** sobre o valor (leilão e licitação aberta). Na venda online e na compra direta não há comissão (o corretor é pago pela Caixa).
- Entrada mínima: 5% do valor mínimo de venda em até 2 dias úteis após a homologação.
- Desocupação: por conta do comprador.
- Status: **OFICIAL.**

### 14. Tarifas da Caixa (TA e avaliação)

Tabela de Tarifas PF, "Divulgada em 01/10/2026", seção Habitação (pp. 15–16): https://www.caixa.gov.br/Downloads/tabelas-tarifas-pessoa-fisica-pessoa-juridica/tabela-de-tarifas-pessoa-fisica.pdf (lida pelo navegador; a extração do PDF perde o alinhamento da tabela, então a ligação valor↔linha foi reconstruída pela posição).

- **Tarifa de Administração de Contrato Mensal: R$ 25,00, "todas as modalidades"** (página vigente desde 14/11/2025). Cobrada só em contrato no SFH (página Financiamento de Imóveis). **Confirma o R$ 25 do site.**
- **Avaliação, SBPE residencial individual (aquisição): mínimo R$ 841,44, máximo R$ 954,13** (R$ 750 na entrega dos documentos e o resto na assinatura).
- **Avaliação, FGTS / Pró-Cotista / Classe Média: 1,5% do valor financiado** (R$ 750 na entrega dos documentos e o resto na assinatura); **dispensada** se a unidade for de empreendimento financiado pela Caixa.
- Avaliação, SBPE comercial: R$ 3.100.
- Tarifa de Intermediação do FGTS (compra à vista com FGTS), vigente desde 03/07/2026: R$ 1.600 (imóvel até R$ 400 mil) / R$ 3.200 (acima de R$ 400 mil).
- Status: **OFICIAL (documento) / atribuição de cada valor à sua linha com confiança média.** **MUDOU** em relação ao site: o site usa 0,5% do imóvel para avaliação. O valor real é fixo (cerca de R$ 840 a R$ 954) no SBPE e **1,5% do financiado** no FGTS/MCMV (por exemplo, R$ 3.000 num financiamento de R$ 200 mil).

---

## Achados A — revisão de afirmações de terceiros (Primeira Chave)

Arquivos lidos por inteiro: `src/lib/conteudo/textos/{comprar,programas,glossario,mercado,proprias}.ts`.
Conferidos também: `params.ts`, `calculos.tsx` (CustosDaCompra, Prazos, faixas-mcmv), `mercado.ts` (imovelQueARendaCompra), `Guia.tsx`.

Legenda origem: **motor** = interpolado de PARAMS/engine; **à mão** = número escrito no texto.

### Achado transversal (vale para todas as páginas da rota única)
- `src/components/conteudo/Guia.tsx:88` mostra só "Regras de out/2026 · conferidas no simulador da Caixa". **Não há** em Guia.tsx nem TermoPagina.tsx o aviso "educativo / não é aprovação / podem mudar / não somos banco nem correspondente" (ele existe só no simulador `Resultado.tsx:190`, `Ajustar.tsx:246`, `joao/Painel.tsx:66` e nas páginas imoveis-de-ouro). Todos os valores das páginas abaixo aparecem sem esse aviso.
- "conferidas no simulador da Caixa" no cabeçalho de toda guia pode soar como chancela/parceria com a Caixa; melhor "com base nas regras públicas da Caixa (consulta de out/2026)".

---

### /antes-de-financiar/ (comprar.ts, id preparar-a-casa)
| linha | afirmação | número/regra | origem | bate com motor? | observação/risco |
|---|---|---|---|---|---|
| 6 | "para o banco aprovar e você não se apertar" | — | — | — | Promessa implícita de aprovação. Trocar por "para chegar ao banco mais preparado". |
| 8 | entrada e custos "perto de 25% do imóvel" | 20% + 5% | à mão | sim (80% LTV; 3+1,5+0,5=5%) | Não interpolado; se PARAMS mudar, fica velho. |
| 23 | "Registrato e restrições no nome" | — | — | — | ok como checklist. |
| 24 | parcelas "saem dos 30% da renda" | 30% | à mão | sim (comp 30) | Não interpolado. |
| 25 | "20% de entrada e uns 5% de ITBI e cartório" | 20% / 5% | à mão | sim | Os 5% incluem avaliação 0,5% — rótulo "ITBI e cartório" impreciso. |
| 26 | "Com 3 anos de carteira, ele [FGTS] entra na entrada" | 3 anos | à mão | n/a | **Simplificado demais**: omite não ter imóvel no município, não ter financiamento SFH ativo, teto de valor do imóvel. |
| 36 | Registrato "mostra **todas** as dívidas em seu nome" | — | — | — | **Errado**: Registrato (SCR/BCB) mostra operações com instituições financeiras; não mostra negativação Serasa/SPC, protestos, contas de consumo, lojas. Corrigir "todas". |
| 37 | "a restrição sai em até 5 dias úteis depois do pagamento" | 5 dias úteis | à mão | n/a | Base: STJ Súmula 548 / CDC — prazo é do **credor pedir a baixa**; "sai" promete resultado. Ajustar redação. |
| 43 | "O banco aceita até 30% da renda bruta para todas as parcelas somadas" | 30% | à mão | sim | Ok com motor; "o banco" generaliza (é regra Caixa). |
| 44 | quitar parcela "pode liberar dezenas de milhares de reais" | — | à mão | — | Ok com "pode". |
| 50 | "entrada é em geral 20%"; custos "mais uns 5%" | 20% / 5% | à mão | sim | Tabela abaixo (calculo custos-da-compra) é do motor. |
| 58 | FGTS: "3 anos de carteira somados e **sem imóvel no nome**" | 3 anos | à mão | n/a | **Regra errada/simplificada**: a regra é não ter imóvel residencial no município onde mora/trabalha (e limítrofes/RM) + não ter financiamento SFH ativo. Contradiz /usar-fgts (L73, L102). |
| 64 | "3 a 6 meses" de preparo | — | à mão | — | Opinião; ok. |

### /usar-fgts-para-comprar-imovel/ (usar-fgts-comprar)
| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 73 | 3 anos somados + "não tem imóvel residencial na cidade onde mora ou trabalha"; FGTS "não paga ITBI nem cartório" | 3 anos | à mão | n/a | Correto em essência. Falta "municípios limítrofes/região metropolitana" e teto do imóvel (SFH, motor R$ 2,25 mi — não citado). |
| 88 / 118 | "Até 80% da parcela por 12 meses" | 80% / 12 meses | à mão | n/a | Regra FGTS correta. ATENÇÃO: "80%" aqui não é LTV; ok. |
| 89 | Não pode: ITBI/cartório, comercial/aluguel, "quem já tem imóvel na cidade" | — | à mão | n/a | Ok. |
| 101 | "3 anos de trabalho com FGTS, somando todos os empregos (não precisa ser seguido)" | 3 anos | à mão | n/a | Correto. |
| 102 | não ter imóvel no município + nem financiamento ativo SFH | — | à mão | n/a | Correto (SFH: em qualquer lugar do país — explicitar). |
| 103 | imóvel residencial urbano, para morar, na cidade onde trabalha ou mora | — | à mão | n/a | Correto; faltam limítrofes/RM e teto de avaliação. |
| 117 | abater/quitar "com intervalo entre os usos" | — | à mão | n/a | Ok (ver /amortizar L710: 2 anos). |
| 122 | desconto nos juros MCMV faixas 1 a 3 para quem tem 3 anos de FGTS | F1–F3 | à mão | sim (cotistaDesc F1–F3) | Valor 0,5 p.p. não citado; ok. |
| 132 | "O correspondente ou a agência pede a autorização do saque" | — | — | — | Ok. |
| 140 | autônomo só com saldo de empregos anteriores e 3 anos | — | à mão | n/a | Ok. |
| 141 | saque-aniversário: parte antecipada bloqueada | — | à mão | n/a | Correto. |
| 142 | FGTS em imóvel na planta | — | à mão | n/a | Ok genérico. |

### /documentos-para-financiar-imovel/ (documentos-financiamento)
| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 147–150 | "Documentos para financiar imóvel na Caixa", "financiamento na Caixa" | — | — | — | SEO com nome Caixa; ok se houver aviso de que não somos a Caixa (não há — ver transversal). |
| 182 | comprovante de endereço "de até 60 dias" | 60 dias | à mão | n/a | Verificar (muitos pedem 90 ou 60). |
| 185 | todas as páginas com contrato da carteira | — | à mão | — | Ok (CTPS física); com CTPS Digital, ajustar. |
| 186 | extrato do FGTS "obrigatório" para CLT | — | à mão | n/a | Verificar; parece exigência do correspondente, não regra geral. |
| 190 | "É o que um correspondente Caixa Aqui pede hoje (**outubro de 2026**)" | data | à mão | data = PARAMS 2026-10 | **Data escrita à mão**; e "um correspondente Caixa Aqui" pode sugerir vínculo com correspondente. Usar PARAMS_ATUALIZADOS_EM e "lista comum pedida por correspondentes". |
| 201 | CLT: "holerites dos últimos 2 meses" | 2 meses | à mão | n/a | Verificar: Caixa costuma pedir último contracheque (3 se renda variável). |
| 202–205 | MEI/Simples/Lucro/autônomo: 6 meses de extrato; PGDAS, DEFIS, ECF | 6 meses | à mão | n/a | Plausível; verificar. |
| 209 | renda em espécie fora do extrato "não conta" | — | — | — | Ok. |
| 219 | certidão simplificada da Junta "de até 180 dias" | 180 dias | à mão | n/a | **Suspeito**: bancos costumam exigir até 30 dias. Verificar. |
| 230 | matrícula inteiro teor com ônus "de até 30 dias" | 30 dias | à mão | n/a | Ok (prática Caixa). |
| 241 | "Autônomo ou MEI consegue financiar? **Consegue**, se..." | — | — | — | Redação de promessa; trocar por "Pode, se...". |

### /score-para-financiamento/ (score)
| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 250 | não existe score mínimo divulgado | — | — | — | Ok. |
| 265 | Registrato: "**Tudo** o que você deve, banco a banco" | — | — | — | Exagero: só dívidas com instituições financeiras (SCR, em geral acima de R$ 200). |
| 282 | SCR do Banco Central visto no Registrato | — | — | — | Correto. |
| 295 | "Muitas consultas seguidas derrubam a nota" | — | — | — | Ok genérico. |
| 303 | dívidas em bancos no Registrato, de graça | — | — | — | Correto (contradiz o "todas"/"tudo" de L36 e L265). |
| 304 | nome sujo "Em regra, não" | — | — | — | Ok. |

### /financiamento-negado/
| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 313 | "não há prazo fixo de espera" | — | — | — | Ok (Caixa às vezes aplica bloqueio de reanálise interno; "em geral"). |
| 346 | comprometimento "acima de 30%" | 30% | à mão | sim | Não interpolado. |
| 364 | "O banco é obrigado a dizer o motivo?" — resposta evasiva | — | — | — | Poderia citar direito de pedir revisão de decisão automatizada (LGPD art. 20). Opcional. |
| 367 | recusa não vira restrição | — | — | — | Ok. |

### /quanto-tempo-demora-o-financiamento/
| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 375 | "de 30 a 90 dias em média" | 30–90 | à mão | n/a | Soma da tabela Prazos (5–15 + 7–15 + 15–30 + 1 + até 30) = 28–91: coerente. Sem fonte. |
| 390–393 | 5–15 / 7–15 / 1 dia / até 30 dias | — | à mão | n/a | Figura omite a "análise jurídica 15–30 dias" que está na tabela (calculos.tsx:149) — figura e tabela divergem. |
| 393, 416 | registro "até 30 dias"; "precisa sair em até 30 dias da assinatura" | 30 dias | à mão | n/a | **Regra mal enquadrada**: 30 dias é prazo contratual para o comprador **apresentar** o contrato ao cartório; o prazo legal do cartório para registrar é 10 dias úteis (Lei 6.015 art. 188, red. Lei 14.382/2022). "Precisa sair" em 30 dias não é garantido. |
| 417 | validade da aprovação definida pelo banco | — | — | — | Ok. |

### /financiar-apartamento-sem-entrada/ (sem-entrada-apartamento)
| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 423–424 | "Sim, se o banco avaliar o imóvel 25% acima do preço"; "o banco empresta até 80% da avaliação, sem passar do preço" | 80% / 25% | à mão | sim (mcmvLtv/sbpeLtv 80) | **Regra crítica**: vale se a cota for aplicada sobre a avaliação (premissa do motor). Muitos bancos aplicam sobre o **menor** entre preço e avaliação. "O banco" generaliza; dizer "na Caixa, pelas regras de out/2026". Não interpolado. |
| 432–444 | 240 mil / 300 mil / ITBI+cartório R$ 12 mil | 5% | à mão | sim (5%) | 12 mil inclui avaliação 0,5%; rótulo "ITBI e cartório". Não considera desconto 50% emolumentos SFH. |
| 456–458 | tabela 180→225, 240→300, 320→400 | ×1,25 | à mão | sim | Não interpolado (proprias.ts faz via PARAMS; aqui não). |
| 470, 479 | condomínio não entra na conta do banco | — | — | — | Ok (verificar se Caixa considera). |
| 472, 480 | planta: "financiamento é com a construtora ou na obra" | — | — | — | Simplificado (existe financiamento na planta/associativo na Caixa). |
| 481 | "parcela tem de caber em 30% da renda" | 30% | à mão | sim | — |

### /avaliacao-do-imovel-pela-caixa/
| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 489 | "Quem compra paga a tarifa"; "até 80% desse valor" | 80% | à mão | sim | Ok. |
| 517 | tarifa "conforme a tabela de tarifas dele" | — | — | — | Motor usa 0,5% do imóvel; a tarifa da Caixa é valor fixo de tabela (não %). Divergência de modelo: a tabela custos-da-compra mostra "Avaliação e taxas (~0,5%)". |
| 519 | laudo "de 7 a 15 dias" | 7–15 | à mão | n/a | Coerente com Prazos. |
| 531–533 | 200 mil: 180→144/56; 200→160/40; 250→200/0 | 80% | à mão | sim | Contas certas; não interpolado. |
| 546 / 548 | duas FAQs iguais ("Posso contestar" / "Dá para contestar") | — | — | — | **Duplicada**; remover uma. |

### /registro-do-imovel/
| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 555–556, 578, 592 | registrar "em até 30 dias" / "prazo de 30 dias" | 30 dias | à mão | n/a | Ver L393: prazo contratual de apresentação, não prazo do cartório (10 dias úteis). |
| 591 | ITBI "sobre o maior valor entre o preço e o valor venal" | base ITBI | à mão | n/a | **Provavelmente errado/desatualizado**: STJ Tema 1113 (2022) — base é o valor de mercado declarado pelo contribuinte, não vinculado ao venal do IPTU; prefeitura não pode impor valor de referência sem processo. |
| 591 | ITBI "na prefeitura" | — | — | — | Não diz quem paga (comprador, em regra; pode ser convencionado). |
| 602 | tabela custos-da-compra | 3 / 1,5 / 0,5% | motor | sim | — |
| 603 | "Primeiro imóvel financiado tem desconto nos emolumentos" | 50% | à mão | parcial | **Sem condicionar** a SFH + residencial (custos.ts e página do desconto condicionam). |
| 607 | contrato do banco tem força de escritura | — | — | — | Correto (Lei 4.380/64 art. 61; Lei 9.514 art. 38). |
| 609 | custos de cartório podem entrar no financiamento | — | — | — | Ok com "em alguns casos". |

### /primeiro-imovel-tem-desconto/
| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 616–617, 632, 643 | 50% nos emolumentos, 1ª aquisição residencial financiada pelo SFH (Lei 6.015/73 art. 290) | 50% | à mão | sim (custos.ts) | Correto e bem condicionado. |
| 617 | "Primeiro imóvel paga ITBI, sim — o desconto depende da cidade" | — | — | — | Ok. |
| 644 | "não é automático em todo lugar" | — | — | — | Ok. |
| 645 | MCMV "pode haver reduções próprias" | — | — | — | Ok (Lei 11.977 arts. 42–43; poderia citar). |
| 651 | ITBI municipal; algumas cidades dão desconto MCMV/valor baixo | — | — | — | Ok. Poderia citar alíquota reduzida sobre parte financiada pelo SFH (ex.: SP). |
| 655 | "declarar falsamente é crime" | — | — | — | Ok (falsidade ideológica). |

### /amortizar-financiamento-com-fgts/
| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 665 | abater, quitar ou "até 80% da parcela por 12 meses" | 80% / 12 | à mão | n/a | Correto. |
| 702 | pedir pelo app Habitação Caixa ou agência | — | — | — | Ok. |
| 703, 710 | intervalo mínimo; "em geral a cada 2 anos no mesmo contrato" | 2 anos | à mão | n/a | Regra FGTS de intervalo mínimo de 2 anos entre amortizações/liquidação — correta. Ok com "em geral". |
| 711 | regra dos 3 anos vale para amortizar | 3 anos | à mão | n/a | Correto. Falta: contrato no SFH e não ter outro imóvel no município. |
| 709 | juros do financiamento > rendimento do FGTS | — | — | — | Ok (FGTS ~3% + TR + distribuição). |

---

### /minha-casa-minha-vida/faixas/ (programas.ts, mcmv-faixas)
| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 8 | "Faixas do Minha Casa Minha Vida **2026**" | ano | à mão | data ok | Data à mão no título SEO; derivar de PARAMS_ATUALIZADOS_EM. |
| 9 | "conferidos no simulador da Caixa" | — | — | — | Ok, mas reforça impressão de chancela; sem "podem mudar / não é aprovação". |
| 10 | rendas "até R$ 3.200, 5.000, 9.600 e 13.000" | faixas | **à mão** | sim | **Escrito à mão** (deveria interpolar PARAMS.faixas). |
| 18 | alt "de R$ 210 mil na faixa 1 a R$ 600 mil na faixa 4" | tetos | à mão | sim | À mão. |
| 24–29 | barras com renda/teto | — | motor | sim | Ok. |
| 31 | "Nas faixas 1 e 2 o teto vai de R$ 210 mil a R$ 275 mil conforme a cidade" | 210–275 | à mão | parcial (motor só 210; comentário do params cita 210–275) | Repetido em calculos.tsx:163. Confirmar 275 mil na portaria vigente. |
| 44 | desconto cotista F1–F3 | — | à mão | sim | — |
| 48 | "Portaria MCID 333/2026 … Juros conferidos no simulador da Caixa em **outubro de 2026**" | fonte/data | à mão | data = 2026-10 | Data à mão. Falta "podem mudar a qualquer momento". |
| 53 | "O programa é para quem não tem imóvel no nome" | — | à mão | n/a | Simplificado; também não pode ter recebido benefício habitacional federal antes. |
| 10, 57 | "nas faixas 1 e 2 pode haver subsídio" | — | — | — | Ok. |

### /casa-verde-e-amarela/
| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 61–62 | CVA "acabou/substituído em 2023" | 2023 | à mão | n/a | Correto (MP 1.162/2023 → Lei 14.620/2023). |
| 70, 78 | "Casa Verde e Amarela em **2021**" | 2021 | à mão | n/a | Impreciso: criado pela MP 996 em ago/**2020**, convertida na Lei 14.118/2021. |
| 95 | Lei 14.620/2023 | — | à mão | n/a | Correto. |
| 96 | "hoje em 4 faixas" | 4 | à mão | sim | Ok. |
| 100 | calculo faixas-mcmv | — | motor | sim | — |

---

### /glossario/ (glossario.ts)
| linha | termo | afirmação | número | origem | bate? | observação/risco |
|---|---|---|---|---|---|---|
| 10 | avaliacao | 200 mil avaliado 180 → empresta 144, cobre 56 | 80% | à mão | sim | Ok. |
| 15–16 | entrada | "em geral, 20%"; custos "perto de 5%" | 20/5% | à mão | sim | — |
| 18 | entrada | 250 mil: 50 mil + 12,5 mil | — | à mão | sim | — |
| 19 | entrada | entrada zera com avaliação 25% acima | 25% | à mão | sim | Mesma ressalva da regra sobre avaliação (premissa Caixa). |
| 23 | cota | "Na Caixa, até 80% da avaliação, no MCMV e no SBPE" | 80% | à mão | sim | Ok com motor; verificar se SBPE Caixa ainda 80% (houve redução para 70%/50% em 2024–25). |
| 36, 39 | comprometimento | "Na Caixa, até 30%"; 6.000 → 1.800; carro 500 → 1.300 | 30% | à mão | sim | Ok. |
| 43 | itbi | "em geral entre 2% e 3%" | 2–3% | à mão | coerente (motor 3%) | Ok. |
| 44 | itbi | base = "maior valor entre o preço e o valor que a prefeitura atribui" | — | à mão | n/a | **Mesmo problema STJ Tema 1113** (ver registro L591). |
| 46, 53 | itbi/fgts | FGTS não paga ITBI nem cartório | — | — | — | Correto. |
| 51 | fgts | "3 anos de carteira somados e **nenhum imóvel no nome**" | 3 anos | à mão | n/a | **Errado/simplificado**: é no município onde mora/trabalha; contradiz /usar-fgts L73. |
| 57–58 | mcmv | programa federal; "só entra quem não tem imóvel no nome" | — | — | — | Ok. |
| 64–65 | sbpe | linha de mercado; Caixa simula em SAC | — | à mão | sim (sbpeSistema sac) | Ok. |
| 70–71 | tr | TR corrige saldo; simuladores mostram sem TR | — | — | — | Ok. |
| 77 | sac | 1ª parcela cabe em 30% | 30% | à mão | sim | — |
| 89–90 | mip-dfi | seguros obrigatórios; "não é tabelado publicamente" | — | — | — | Ok (motor tem dfi 0,0071%/mês). |
| 108 | alienacao | "o imóvel fica no nome do banco" | — | — | — | Impreciso: o comprador é registrado como devedor-fiduciante; o banco tem a propriedade fiduciária (resolúvel). "No nome do banco" assusta e não é exato. |
| 114 | escritura | contrato do banco tem força de escritura | — | — | — | Correto. |
| 121 | registro | "precisa ser feito em até 30 dias da assinatura" | 30 dias | à mão | n/a | Ver L393 (prazo contratual vs. legal). |
| 126 | score | nota de 0 a 1000 | — | — | — | Ok. |
| 145 | ganho-de-capital | 15% "até R$ 5 milhões" | 15% | à mão | n/a | Correto (Lei 13.259/2016; 17,5/20/22,5% acima). |
| 146 | ganho-de-capital | isenção único imóvel até R$ 440 mil; reinvestir em residencial em 180 dias | 440 mil / 180 dias | à mão | n/a | **Simplificado**: 440 mil exige não ter vendido outro imóvel nos últimos 5 anos (Lei 9.250 art. 23); 180 dias (Lei 11.196 art. 39) só 1 vez a cada 5 anos e só para residencial→residencial. |
| 152 | leilao | imóveis retomados, preços abaixo do mercado | — | — | — | Ok. |

---

### /quanto-minha-renda-compra/ (mercado.ts)
| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 30 | "Até quanto o banco financia para a sua renda, pelas regras da Caixa" | — | motor | sim | Sem "podem mudar / não é aprovação". |
| 31 | "com R$ 6.000 de renda, o banco financia um imóvel de até R$ X" | X | motor (imovelQueARendaCompra, 30 anos, sem dívidas) | sim | **Valor afirmado sem premissas nem aviso** (idade 30, sem dívidas, estimativa). Soa como certeza. |
| 13–16 / 38 / 43 | rendas 8.000, 14.000, 13.000, 13.250 | limite F4 | **à mão no código** | sim hoje (F4 = 13.000) | **Frágil**: 13.000/13.250 escritos à mão; se a faixa 4 mudar, o "degrau" some/erra. Usar PARAMS.faixas[3].rendaAte. |
| 38 | quem sai do MCMV "perde o juro subsidiado e cai na linha de mercado, em SAC" | — | — | sim | Ok. |
| 43 | "R$ X a menos por ganhar R$ 250 a mais" | — | motor | sim | Ok; mesma falta de aviso. |
| 55 | "**O valor do imóvel é o número firme**: sai das regras da Caixa, conferidas no simulador oficial" | — | — | — | **Redação arriscada**: "número firme" soa como garantia. Trocar por "estimativa com base nas regras da Caixa (out/2026), que podem mudar; não é aprovação". |
| 56 vs 68 | capitais com ITBI: lista dinâmica (L56) vs "São Paulo, Recife e Porto Alegre" à mão (L68) | — | motor vs à mão | ? | Pode divergir quando os dados mudarem. |
| 59 | IVG-R "subiram X% em 12 meses (Banco Central)" | — | motor | sim | Ok. |
| 60 | m² em SP "vai de três a quatro vezes entre distritos" | 3–4× | à mão | ? | Não calculado; derivar de spCaro/spBarato. |
| 68 | FipeZAP "56 cidades", média móvel 3 meses | 56 | à mão | n/a | Datar/conferir. |
| 70 | capitais fora do índice (Porto Velho, Rio Branco, Macapá, Boa Vista, Palmas) | — | à mão | ? | Lista fixa; pode divergir dos dados. |
| 71 | "como no simulador da Caixa" | — | — | — | Ok. |

### /metro-quadrado-sao-paulo/
| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 77–78 | n compras, mediana m², imóvel típico, distrito mais barato/caro | — | motor (ITBI_SP) | sim | Ok. "metade das compras … menos de" = mediana: ok. |
| 86 | "% financiadas, a maioria pelo SFH" | — | motor (% ) / à mão ("maioria SFH") | ? | "maioria pelo SFH" não vem de dado no texto; conferir. |
| 87 | MCMV pesa pouco; "teto do programa é baixo" | — | motor | sim | Ok. |
| 98 | guias de ITBI publicadas mensalmente pela Prefeitura de SP, sem nome | — | — | — | Ok. |
| 99 | IPTU usa área construída (inclui áreas comuns) | — | — | — | Ok. |
| 100 | distrito em cinza com "menos de 30 compras" | 30 | à mão | sim (MIN_DISTRITO=30 em scripts/dados/atualizar.py:151) | Ok. |

---

### /financiar-casa-sem-entrada/ — figuras (proprias.ts, sem-entrada-casa)
| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 10–11 | avaliacaoZero = preço / mcmvLtv; custos = itbi+cartório+avaliação | — | motor | sim | Ok. |
| 18 | alt "20% de entrada… 25% acima" | 20/25% | à mão | sim | À mão. |
| 25 | `preco * 0.8` e `preco * 0.2` | 80/20% | **à mão no código** | sim hoje | Usa 0.8 fixo em vez de PARAMS.mcmvLtv (L10 usa PARAMS) — inconsistente. |
| 26, 43 | "ITBI e cartório" = itbi+cartório+avaliação (~5%) | 5% | motor | sim | Rótulo omite avaliação; ignora desconto 50% SFH. |
| 29 | "O banco empresta até 80% da avaliação, sem passar do preço" | 80% | motor | sim | Mesma premissa: "o banco" → "a Caixa". |
| 33, 40, 42 | "125%", "80% da avaliação", "cerca de 5%" | — | à mão (string) | sim hoje | "125%" escrito à mão (devia derivar de 100/mcmvLtv). |
| 36 | "Quatro números do **segredo**" | — | — | — | Tom de "truque"; ok mas pode soar como atalho (a própria página diz "Sem atalhos"). |

---

## Achados B: financiar.ts, ferramentas.ts, atalhos.ts, hubs.ts

Revisão só de leitura, feita em 14/12/2026. Os números do motor foram conferidos rodando `engine.ts`/`custos.ts` com o jiti:
- custo do exemplo da faixa 3 (R$ 240 mil, PRICE, 420 meses) = **R$ 753.946 no total (3,14× o valor emprestado)**
- renda mínima, em R$: 150 mil → 2.180 (F1); 200 mil → 2.880 (F1); **300 mil → 6.010 (F3, parcela 1.803)**; 400 mil → 7.980 (F3); 500 mil → 11.800 (F4); 1 mi → 31.220 (SBPE)
- cartório de um imóvel de R$ 300 mil com R$ 240 mil financiados: **SP R$ 5.425**; **GO R$ 7.850**; outros estados R$ 4.500 (1,5%)
- custos totais com ITBI de 2% a 3%: SP de R$ 12,9 mil a R$ 15,9 mil; GO de R$ 15,3 mil a **R$ 18,3 mil**

Legenda: **motor** = o número vem interpolado de PARAMS/engine; **mão** = escrito no texto à mão.

---

### financiar.ts

#### /como-financiar-uma-casa-pela-caixa/ (como-financiar-casa-caixa)
| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 12-13 | título e descrição "financiar uma casa pela Caixa", "do simulador às chaves" | — | — | — | Tom de guia; não soa como se fosse a Caixa. OK |
| 14 | "A Caixa financia até 80% da avaliação, parcela até 30% da renda" | 80% / 30% | mão | sim | Deveria vir de PARAMS.mcmvLtv/comp |
| 26 | "Numa agência ou num correspondente Caixa Aqui" | — | — | — | OK |
| 28 | "O engenheiro da Caixa vistoria e dá o valor" | — | — | — | OK (pode ser empresa credenciada; simplificação aceitável) |
| 30 | "Pague o ITBI e registre em até 30 dias" | 30 dias | mão | n/a | Prazo de contrato da Caixa; é simplificação, convém dizer "em geral" |
| 40 | parcela até 30% da renda bruta, descontadas outras parcelas | 30% | mão | sim | — |
| 41 | prazo até 35 anos; idade + prazo ≤ 80 anos e 6 meses | 35 anos / 80,5 | mão | sim | Não interpolado |
| 42 | até 80% da avaliação, sem passar do preço | 80% | mão | sim | Ver a contradição com hubs.ts:237 (imóvel da Caixa) |
| 57, 67-69 | "de 30 a 90 dias"; trechos de 5-15, 7-15 e contrato + 30 dias | prazos | mão | n/a | Prazos médios sem fonte; a legenda diz "prazos médios". OK |
| 80 | conta na Caixa não é obrigatória, mas "pode ajudar nas condições" | — | — | — | OK (relacionamento reduz juros na Caixa) |
| 81 | o correspondente é remunerado pelo banco; desconfie de cobrança | — | — | — | OK (Res. CMN 4.935/21) |
| 83 | renda somada; a parcela cabe em 30% da soma | 30% | mão | sim | — |

#### /como-financiar-um-apartamento/ (como-financiar-apartamento)
| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 90 | 80% da avaliação, 30% da renda, 35 anos | 80/30/35 | mão | sim | — |
| 98, 161 | "condomínio não entra nos 30% do banco" | — | — | — | Regra usual da Caixa. OK |
| 123 | legenda "80% da avaliação, 30% da renda, até 35 anos" | idem | mão | sim | — |
| 146, 153, 160 | parcelas da obra corrigidas pelo INCC | INCC | — | — | OK ("costumam") |
| 150, 159 | "em alguns empreendimentos o financiamento começa já na obra" | — | — | — | OK (Plano Associativo/apoio à produção) |
| 158 | "Na Caixa, a cota é a mesma (até 80%)" para usado e novo | 80% | mão | sim (sbpeLtvUsado = Novo = 80) | Se a Caixa voltar a 70%/50% (como em nov/2024), este texto fica desatualizado; deveria vir de PARAMS |

#### /financiar-imovel-usado/ (imovel-usado)
| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 169 | a Caixa financia até 80% da avaliação do usado (MCMV ou SBPE) | 80% | mão | sim | — |
| 178 | IPTU e condomínio atrasados acompanham o imóvel | — | — | — | Correto (obrigação propter rem) |
| 187 | "Se a avaliação vier bem acima do preço, a entrada cai — às vezes a zero" | — | — | — | **Regra a verificar**: na SBPE, muitos bancos (e a própria Caixa em imóvel próprio, hubs:237) aplicam a cota sobre o **menor** entre o preço e a avaliação. É a mesma tese do "25% acima" |
| 213 | imóvel sem habite-se: "em geral não" financia | — | — | — | OK |
| 214 | o MCMV financia usado dentro do teto da faixa | — | — | — | OK |
| 215 | o comprador paga a tarifa de avaliação | — | — | — | OK |

#### /quanto-custa-financiar-um-imovel/ (quanto-custa-financiar)
| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 5-7 | exemplo: R$ 240 mil na F3, 420 meses, PRICE, MIP de 30 anos | F3 8,16% | motor | sim | O total é de R$ 754 mil (3,14×) |
| 223, 399 | ITBI e cartório "perto de 5%" | 5% | mão | ~ | No motor, ITBI 3% + cartório 1,5% = 4,5% (5% só com a avaliação). Em GO o total chega a 6,1% |
| 234, 257, 262 | "o total passa do dobro" / "mais de duas vezes" | 2× | mão | **subestima** | Pelo motor é **3,14×** (R$ 754 mil). Não está errado, mas "mais que o triplo" seria mais preciso |
| 237, 240 | total e parte dos juros | milR(custo) | motor | sim | — |
| 243 | "Calculado com as regras da Caixa conferidas no simulador" | — | — | — | Falta "podem mudar"; sem data (usar PARAMS_ATUALIZADOS_EM) |
| 261 | o banco é obrigado a informar o CET antes da assinatura | — | — | — | OK (Res. CMN 3.517/07) |
| 263 | MIP e DFI obrigatórios em todo financiamento habitacional | — | — | — | OK para o SFH |

#### /sac-ou-price/ (sac-ou-price)
| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 286 | PRICE: "Parcela fixa (mais TR)" | — | — | — | OK |
| 309, 314 | na Caixa, a SBPE é simulada em SAC e o MCMV em PRICE | sistema | mão | sim (sbpeSistema = sac) | Deveria vir de PARAMS.sbpeSistema |
| 313 | "Posso trocar depois? Em geral não… saída é a portabilidade" | — | — | — | OK (a portabilidade é para outra instituição) |
| 315 | no SAC se financia menos com a mesma renda | — | — | — | OK |

#### /consorcio-ou-financiamento/ (consorcio-ou-financiamento)
| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 323 | link para [carta de crédito](g:carta-de-credito) | — | — | — | **Inconsistência**: o glossário (arvore.ts) define a carta de crédito como "A aprovação do banco antes de escolher o imóvel". Aqui ela é a carta do consórcio. O link leva a uma definição errada para o contexto |
| 365 | entrada do financiamento "em geral 20%" | 20% | mão | sim (80% LTV) | — |
| 374 | dá para usar FGTS no consórcio para lance ou complemento | — | — | — | OK, mas faltam as condições (as mesmas da compra: 3 anos, sem imóvel no município etc.) |

#### /alugar-ou-financiar/ (alugar-ou-financiar)
| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 399 | "Entrada e ~5% de custos" | 5% | mão | ~ | Igual à linha 223 |
| 423 | "as avaliações dos bancos subiram perto de 5% no último ano" | 5% a.a. | mão | n/a | **Estatística sem fonte nem data** ("último ano" envelhece). Citar a fonte (ABECIP/BCB, valor médio de avaliação) e o mês |

---

### ferramentas.ts

#### /simulador-financiamento-caixa/ (simulador, página própria)
| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 16-17 | título/H1 "Simulador de financiamento… regras da Caixa Habitação" (slug /simulador-financiamento-caixa/) | — | — | — | **Redação arriscada**: "Caixa Habitação" no título e "caixa" no slug aproximam a página do produto da Caixa. O aviso de que não é oficial só aparece na linha 19 e no FAQ |
| 18 | "conferidas em 2026" | data | mão | ~ | Deveria vir de PARAMS_ATUALIZADOS_EM |
| 19 | "usa **as mesmas regras do simulador da Caixa Habitação**, conferidas em outubro de 2026 em seis perfis" | out/2026 | mão | sim (2026-10) | Data à mão. "As mesmas regras" é afirmação absoluta; melhor "com base nas regras… podem mudar". A frase "Não é o simulador oficial" está correta |
| 29 | etiqueta "Como a Caixa calcula" | — | — | — | Leve; ok com a ressalva |
| 35 | 30% da renda bruta, já tirando outras dívidas | 30% | mão | sim | — |
| 37, 61, 125 | até 420 meses; idade + prazo até 80 anos e meio | 420 / 80,5 | mão | sim | Não interpolado (3 lugares) |
| 38, 60 | 80% da avaliação, sem passar do preço | 80% | mão | sim | — |
| 48 | "depois dos 45, o prazo encurta" | 45 anos | mão | sim (80,5 − 35 = 45,5) | — |
| 56 | cálculo faixas-mcmv | faixas | motor | sim | — |
| 62 | "Acima de R$ 13 mil de renda, SBPE com 11,49% a.a. efetivos, em SAC" | 13 mil; 11,49% ef. | **mão** | sim | Bate (10,93% nominal → 11,49% efetivo), mas está à mão: se PARAMS mudar, fica errado. Interpolar rendaMax e efetivo(sbpeJuros) como em hubs.ts |
| 79-86 | R$ 300 mil: 240 mil financiados, 60 mil de entrada, custos | 80/20; custos de 5% | motor (custos300) / mão (240k/60k) | sim | 240k/60k fixos à mão (80%) |
| 86, 89 | "Pelas regras de 2026, renda a partir de ${r300}" = R$ 6.010 (F3), parcela de R$ 1.803 | — | motor (valor) / mão ("2026") | sim | Ano à mão |
| 89, 127 | entrada zera "quando o banco avalia 25% acima do preço"; "ele financia o valor inteiro, e você paga só ITBI e cartório" | 25% (= 1/0,8) | mão | coerente com o motor | **Regra suspeita e redação de promessa**: (a) muitos bancos e a Caixa em imóvel próprio (hubs:237) usam o menor entre preço e avaliação; (b) "ele financia o valor inteiro" soa garantido; (c) esquece a tarifa de avaliação; (d) depende da renda aguentar |
| 90 | separe perto de 5% para ITBI, registro e avaliação; "O FGTS também não paga" | 5% | mão (custos300 vem do motor) | sim | OK |
| 111 | "dívidas em atraso e restrições no nome… Confira tudo no Registrato" | — | — | — | **Simplificação**: o Registrato (SCR) não mostra negativação de Serasa/SPC, protestos nem dívidas com lojas e contas de consumo. "Confira tudo" é exagero |
| 112 | seguros e TR "mudam alguns reais" | — | — | — | OK |
| 121, 124 | "Não é o oficial… A simulação é aprovação? Não" | — | — | — | Bom |
| 126 | "sem CPF e sem cadastro" | — | — | — | Bom (nada de "criar conta") |
| 128 | "Com 3 anos de carteira assinada, o saldo pode entrar na entrada"; juros menores nas F1-F3 | 3 anos; 0,5 p.p. F1–F3 | mão | sim (cotistaDesc) | **Simplificado**: o uso do FGTS exige também não ter imóvel residencial no município (nem nos limítrofes/RM) e não ter financiamento ativo no SFH |

#### /calculadora-itbi/ (calculadora-itbi)
| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 135, 164 | "A base é o **maior** entre o preço e o valor que a prefeitura atribui" | base de cálculo | mão | n/a | **Provavelmente errado/desatualizado**: o STJ (Tema 1113, REsp 1.937.821, 2022) fixou que a base é o valor da transação declarado, que se presume verdadeiro. O município não pode impor o valor de referência; só contestar por processo administrativo. Várias prefeituras ainda cobram assim, mas o texto apresenta como regra |
| 135, 165, 184 | alíquota "em geral de 2% a 3%" | 2-3% | mão | ~ (motor usa 3%) | OK |
| 144 | o FGTS não paga ITBI | — | — | — | OK |
| 145 | algumas cidades dão desconto para 1º imóvel ou MCMV | — | — | — | OK |
| 174 | alíquota menor na parte financiada em algumas cidades | — | — | — | OK (ex.: SP, 0,5% na parte do SFH até um limite) |
| 175, 182 | "Por lei, o comprador" paga | — | — | — | OK no geral (cada lei municipal define o contribuinte) |
| 176 | sem ITBI pago não há registro | — | — | — | OK na prática (STF Tema 1124: o fato gerador é o registro, mas o cartório exige a guia) |
| 183 | "O ITBI pode ser financiado? **Não**" | — | — | — | **Verificar**: a Caixa já permitiu incluir ITBI e registro ("despesas acessórias") em algumas linhas, dentro da cota. A resposta categórica pode estar errada; melhor "em geral não". O mesmo vale para ferramentas:207 ("Nem o financiamento") |

#### /custos-para-comprar-imovel/ (custos-compra)
| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 191 | "tabela oficial de 2026 de SP e GO"; desconto de 50% do 1º imóvel financiado | 2026; 50% | mão | sim (ARISP 2026 / TJGO) | Ano à mão |
| 192, 220 | cartório de ~R$ 5,4 mil em SP e ~R$ 7,8 mil em GO (300k / 240k) | 5.425 / 7.850 | **mão** | sim | Bate hoje, mas está à mão: quando a tabela de 2027 entrar, fica divergente. Interpolar de custosDaCompra |
| 192, 213, 220 | metade no 1º imóvel pelo SFH (Lei 6.015, art. 290) | 50% | mão | sim | Condicionado corretamente a SFH + 1ª aquisição residencial. "metade disso… já com taxas e ISS" supõe que fundos e ISS também caem pela metade (ok em GO, onde são % dos emolumentos). Não cita que o MCMV pode ter redução maior (Lei 11.977, arts. 42-43) |
| 204 | no financiamento, o contrato do banco vale como escritura; "Não há tabelião a pagar" | — | — | — | OK (art. 61 da Lei 4.380 / Lei 9.514) |
| 207 | "O FGTS não paga esses custos. Nem o financiamento" | — | — | — | Ver a linha 183 |
| 221 | "registro perto de 2% do valor sem desconto"; total entre R$ 12 mil e R$ 17 mil para R$ 300 mil | 2%; 12–17 mil | mão | **não** | O motor usa 1,5% de cartório (SP 1,8%, GO 2,6%). Com ITBI de 2-3% o motor dá **R$ 12,9 mil a R$ 18,3 mil** (GO a 3% passa de 17 mil) |
| 222 | demais estados: estimativa | 1,5% | motor | sim | OK |

#### /quanto-preciso-ganhar-para-financiar/ (quanto-preciso-ganhar)
| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 229 | "até 1 milhão em 2026" | 2026 | mão | — | Ano à mão |
| 230 | renda para R$ 300 mil = R$ 6.010 (F3), parcela de R$ 1.803; "pelas regras da Caixa de 2026" | — | motor / ano à mão | sim | Sem "podem mudar / não é aprovação" no texto. "precisa ser de pelo menos" soa definitivo |
| 238, 251 | figura de 150 mil a 500 mil; "30 anos, sem dívidas, 20% de entrada… regras da Caixa de 2026" | — | motor / ano à mão | sim | Ano à mão |
| 262 | depois dos 45 o prazo encurta | 45 | mão | sim | — |
| 273 | idem 230 | — | motor / ano à mão | sim | — |

#### /calculadora-ganho-de-capital/ (calculadora-ganho-capital)
| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 281-282, 314 | 15% sobre o lucro até R$ 5 mi; acima, até 22,5% | 15–22,5% | mão | n/a | Correto (Lei 13.259/16) |
| 302 | exemplo: lucro de 120 mil, 15% = R$ 18 mil | — | mão | ok | Conta certa; diz que é simplificado |
| 311, 321 | soma ao custo: ITBI, escritura, registro, corretagem, reformas e "**juros pagos para comprar**" | — | — | — | **Verificar**: a inclusão dos juros de financiamento no custo é ponto controverso na Receita (IN SRF 84/01, art. 17). Confirmar antes de afirmar |
| 313, 322 | redutor por tempo de posse: em 10 anos, cerca de 1/3 a menos (fica em ~2/3) | FR1/FR2 | mão | coerente | OK (FR2 = 1/1,0035^120 ≈ 0,66) |
| 313, 322 | comprado até 1988: redução de 5% por ano; até 1969: isento | — | mão | — | OK (Lei 7.713, art. 18; DL 1.510/76) |
| 324 | GCAP, DARF até o último dia útil do mês seguinte | — | — | — | Correto |

---

### atalhos.ts

#### /atalhos/registrato/ (registrato)
| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 7 | mostra "**todas** as dívidas, empréstimos e contas" no CPF | — | — | — | **Exagero**: o SCR só traz operações com instituições financeiras acima de R$ 200. Não traz dívidas com loja, conta de consumo nem negativação Serasa/SPC |
| 7, 14 | link bcb.gov.br/cidadaniafinanceira/registrato | — | — | — | Conferir se o link está vivo |
| 15, 47, 111 | é preciso gov.br prata ou ouro | — | — | — | Correto |
| 27, 50, 74, 81 | parcelas em dia entram no limite de 30% | 30% | mão | sim | — |
| 58 | relatório separado em a vencer, vencido e prejuízo | — | — | — | OK |
| 59-62 | relatórios de contas, chaves Pix, CCF e câmbio | — | — | — | OK |
| 77 | "Limite de crédito… o banco enxerga" | — | — | — | OK |
| 97, 103, 113 | "É o mesmo sistema que o banco consulta" (SCR, com autorização) | — | — | — | OK, mas o banco também consulta birôs e dados internos. Isso já está implícito na linha 103 |
| 98 | score de 0 a 1.000 | — | — | — | OK |
| 112 | o relatório sai na hora, em PDF | — | — | — | OK hoje |

#### /atalhos/consultar-fgts/ (consultar-fgts)
| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 120, 127-128 | app FGTS oficial da Caixa, CPF + gov.br | — | — | — | OK |
| 141, 148 | "3 anos de FGTS somando todos os empregos" | 3 anos | mão | sim | OK |
| 149 | "Sem imóvel na cidade: não ter imóvel residencial onde mora ou trabalha" | — | — | — | **Incompleto**: a regra inclui os municípios limítrofes e a região metropolitana, e falta a regra de **não ter financiamento ativo no SFH em qualquer lugar do país**. A legenda (153) diz "com as três regras cumpridas, o saldo pode virar entrada", e não são só três |
| 150 | dentro do teto do SFH | R$ 2,25 mi (sfhTeto) | sem número | sim | OK |
| 161 | saldo comprometido com antecipação do saque-aniversário fica indisponível | — | — | — | Correto |
| 163 | "O FGTS paga ITBI e cartório? Não" | — | — | — | Correto (consistente com ferramentas:144) |

#### /atalhos/boleto-habitacao-caixa/ (boleto-habitacao)
| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 170, 178 | site Habitação Digital (habitacaodigital.caixa.gov.br/acesso-cliente) → Meu financiamento | URL | mão | — | Conferir se o link está vivo |
| 179 | "App CAIXA Tem" tira a 2ª via | — | — | — | **Verificar**: o CAIXA Tem não serve para todos os contratos habitacionais |
| 180 | "WhatsApp da Caixa: 0800 104 0104" | número | mão | — | É o número público da Caixa. Conferir periodicamente |
| 189 | "dá para mudar a data de vencimento" | — | — | — | **Verificar**: nem todo contrato permite; melhor "pergunte se dá para mudar" |
| 205, 211 | código de barras começa com 104 | 104 | mão | — | Correto para boleto bancário da Caixa |

#### /atalhos/certidao-de-matricula/ (certidao-matricula)
| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 224, 247 | ONR (registradores.onr.org.br), "o serviço oficial dos cartórios" | — | — | — | OK |
| 224, 235 | inteiro teor com ônus e ações reipersecutórias, "é a que o banco pede" | — | — | — | OK |
| 246 | "O número da matrícula está no IPTU" | — | — | — | **Impreciso**: o carnê do IPTU traz a inscrição imobiliária; a matrícula raramente aparece. Melhor "na escritura, no contrato anterior ou com o vendedor" |
| 248 | chega por e-mail "em geral em poucos dias" | — | — | — | OK |
| 256, 276 | emitida há até 30 dias para o banco | 30 dias | mão | — | Exigência usual da Caixa. OK |
| 285 | valor tabelado por estado | — | — | — | OK |

#### /atalhos/tempo-de-carteira/ (carteira-trabalho)
| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 293 | "com 3 anos de FGTS, você usa o saldo na compra **e ganha desconto nos juros do MCMV**" | 3 anos; desconto | mão | **parcial** | O motor só dá o desconto (0,5 p.p.) nas **faixas 1 a 3**; a F4 não tem. O uso do saldo depende das outras regras (imóvel no município, SFH ativo) |
| 302, 316 | o tempo não precisa ser seguido nem no mesmo emprego | — | — | — | Correto |
| 324 | "= 3 anos de FGTS: **já pode usar na compra**" | 36 meses | mão | — | Soa como garantia; faltam as outras condições |
| 333-335 | estágio não conta; doméstica desde 2015; MEI não conta | 2015 | mão | — | Correto (LC 150/2015) |

---

### hubs.ts

#### / (hub comprar, intro do guia)
| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 58 | de 30 a 90 dias do pedido à chave | prazo | mão | — | Prazo médio sem fonte. OK com "em média" |

#### /financiamento-imobiliario/ (financiamento-imobiliario)
| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 64 | o banco empresta até 80% do valor do imóvel; 30%; 35 anos | 80/30/35 | mão | sim | Genérico "o banco": outros bancos financiam até 90%. Melhor "na Caixa" |
| 81-84 | 80%, 30%, 35 anos, "~5% para ITBI e cartório" | — | mão | ~ | 5% inclui a avaliação no motor (ITBI + cartório = 4,5%) |
| 89 | alienação fiduciária até a última parcela | — | — | — | OK |
| 101, 111-113 | 30 a 90 dias; 5-15, 7-15, +30 | — | mão | — | Duplicado de financiar.ts:57. Manter os dois iguais |
| 136 | 80% da avaliação, sem passar do preço | 80% | mão | sim | — |
| 137 | "Dá para financiar 100%? **Só num caso**: avaliação 25% ou mais acima do preço" | 25% | mão | coerente com o motor | **Regra suspeita e contradição interna**: a linha 237 diz que no imóvel da Caixa vale o menor entre preço e avaliação. E "só num caso" ignora o subsídio do MCMV + FGTS, que também zera a entrada |
| 138 | renda somada; 30% da soma | 30% | mão | sim | — |

#### /minha-casa-minha-vida/ (minha-casa-minha-vida)
| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 143, 153, 201 | "para quem… não tem imóvel no nome" / "Não ter imóvel residencial no nome" | — | — | — | **Simplificado**: a regra do programa (e a do FGTS) envolve imóvel residencial e financiamento SFH ativo. Para a F4 a exigência pode ser diferente. Verificar a redação na Portaria MCID vigente |
| 144 | "MCMV 2026… conferidos no simulador da Caixa" | 2026 | mão | — | Ano à mão |
| 152 | renda bruta familiar até R$ ${rendaMax} | 13.000 | motor | sim | Bom |
| 154 | não ter recebido subsídio de outro programa habitacional | — | — | — | OK (simplificado) |
| 155 | parcela dentro de 30% e nome sem restrição | 30% | mão | sim | OK |
| 173-174 | juros efetivos por faixa e SBPE | 5,12 / 7,23 / 8,47 / 10,47 / 11,49% | motor | sim | Bom (calculados) |
| 177 | "para quem não tem 3 anos de FGTS… com 3 anos, as faixas 1 a 3 ganham desconto" | F1–F3 | mão | sim | Correto. Não diz que o juro da F1/F2 varia por renda e região (o motor usa uma taxa só por faixa) |
| 199 | "**Em 2026**, renda… até **R$ 13 mil**, na faixa 4" | 13 mil | **mão** | sim | Deveria usar rendaMax, como a linha 152. Ano à mão |
| 202 | Casa Verde e Amarela voltou a ser MCMV em 2023 | 2023 | mão | — | Correto (Lei 14.620/23) |

#### /leilao-caixa/ (leilao-caixa)
| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 207, 213 | venda direta, licitação e leilão; FGTS e financiamento em parte dos imóveis | — | — | — | OK (simplifica: há também "venda online") |
| 237, 283 | "a Caixa financia sobre o **menor valor entre o preço e a avaliação**… a regra da avaliação acima do preço não zera a entrada" | menor(preço, avaliação) | mão | **contradiz** a regra do motor/ferramentas | É a regra mais conservadora, e é justamente o que coloca em dúvida a tese "avaliação 25% acima zera a entrada" das outras páginas |
| 252-257 | lance de 200 mil + ITBI/registro 10 mil (5%) + leiloeiro 10 mil (5%) + 25 mil = ~245 mil | 5% / 5% | mão | ~ | Comissão de 5% do leiloeiro é a usual. Diz "valores ilustrativos". OK |
| 271-274 | ocupação, dívidas pelo edital, "no estado", prazo curto | — | — | — | OK |

#### /vender/ (hub vender)
| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 318 | o vendedor recebe após o registro, "em geral até 30 dias depois da assinatura" | 30 dias | mão | — | OK |
| 319 | imóvel financiado: quitar o saldo com o dinheiro da venda | — | — | — | OK |

#### /atalhos/ (hub atalhos)
| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 329 | Registrato = "relatório de dívidas no Banco Central" | — | — | — | OK |
| 335 | Registrato, app FGTS, CTPS e 2ª via são gratuitos; a certidão tem taxa | — | — | — | Correto |

#### /ferramentas/ (hub ferramentas)
| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 339 | "usando **as mesmas regras do simulador da Caixa**" | — | — | — | **Redação arriscada**: absoluta, sem "com base em" nem "podem mudar" |
| 340 | "simulador do Minha Casa Minha Vida" | — | — | — | Ok como descrição; evitar que vire nome do produto |
| 358 | "sem cadastro… regras da Caixa conferidas no simulador oficial" | — | — | — | OK. Falta "podem mudar / não é aprovação" |

---

### Fora do escopo, mas visto
- `src/components/simulador/Resultado.tsx:190` traz "out/2026" escrito à mão em vez de PARAMS_ATUALIZADOS_EM.
- `arvore.ts` (glossário, carta-de-credito) define "carta de crédito" como aprovação do banco, mas a página de consórcio usa o termo no sentido do consórcio.

---

## Achados C: vender, leilão, Duvide, /para, ganho de capital, árvore

Revisão só de leitura. Data da revisão: 14/12/2026.
Base: params.ts (PARAMS_ATUALIZADOS_EM "2026-10"), custos.ts, ganho-capital.ts.

**Observação geral:** nenhum dos arquivos revisados interpola número do motor. Todos os números (30%, 80%, 35 anos, 5%, 180 dias, R$ 440 mil, 15%, 3 anos de FGTS, tarifas) estão **escritos à mão**. Se o motor mudar (cota de 80%, 30%), essas páginas não acompanham.

Legenda da coluna "bate?": OK = bate com o motor ou com ganho-capital.ts; DIV = diverge; n/a = o motor não cobre a regra; ? = não deu para confirmar, conferir na fonte.

---

### vender.ts: /vender-imovel-pela-caixa/ (id vender-para-quem-financia)

| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 5 | tituloSeo "Como vender um imóvel pela Caixa" (e arvore.ts:150) | n/a | à mão | n/a | **Risco de marca**: sugere um serviço da Caixa ou que o site vende pela Caixa. A página fala de vender a quem financia em qualquer banco. Sugestão: "...para quem financia pela Caixa". |
| 7 | "o banco dele vai avaliar"; recebe "depois do registro" | regra geral | à mão | OK | |
| 21-27 | preço 300, avaliação 280, banco empresta 224 (80%), entrada 76; com avaliação 300, entrada 60 | cota de 80% | à mão | OK (80% SBPE/MCMV) | Conta certa. Não mostra os custos (ITBI e cartório). |
| 37-41 | tabela: preço 250 com avaliação 220/250/312,5 → empresta 176/200/250 | 80% da avaliação, limitado ao preço | à mão | OK | Conta certa. Repete a regra "avaliação acima zera a entrada" (ver Duvide 95). |
| 56 | "Registrado o contrato (até 30 dias), o banco deposita" | prazo de registro | à mão | ? | Desde a Lei 14.382/2022, a Lei 6.015, art. 188, prevê registro em até 10 dias úteis do protocolo. Do jeito que está escrito, os "30 dias" parecem prazo legal, mas são estimativa prática (ITBI, protocolo, devolução ao banco). Escrever "em geral". |
| 63 | avaliação: o comprador pede e paga | regra Caixa | à mão | OK | |
| 64 | comprador pode usar FGTS "se cumprir as regras" | FGTS | à mão | OK | |

### vender.ts: /vender-imovel-financiado/ (vender-financiado)

| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 71, 126, 153 | interveniente quitante: o banco do comprador quita o saldo do vendedor | prática bancária | à mão | OK | |
| 77, 154 | "É o que acontece quase sempre, porque o imóvel valoriza" | n/a | à mão | n/a | Generaliza: imóvel pode desvalorizar, e no início do SAC o saldo cai devagar. Suavizar. |
| 98, 103-104 | comprado por 130 mil "financiado"; 35 mil abatidos em ~10 anos; saldo 95 mil | cota de 80% | à mão | **DIV** | Com cota de 80%, financiar 130 mil dá 104 mil de dívida, e 104 − 35 = 69, não 95. O exemplo pressupõe 100% financiado. Ajustar para "financiou R$ 130 mil" ou para saldo de R$ 69 mil. |
| 105 | vendido por 290 mil (+123% em 10 anos) | n/a | à mão | n/a | Valorização alta para um "exemplo". A legenda (98) diz "Exemplo", mas não diz "ilustrativo". |
| 114-116 | entrada 58 + financiamento 232 (80%) = 290; 95 ao banco, 195 ao vendedor | 80% | à mão | OK | Soma certa. |
| 130 | atalho do Habitação na Caixa | n/a | à mão | OK | |
| 133, 156 | registro "até 30 dias" | prazo | à mão | ? | Mesmo ponto da linha 56. |
| 142, 155 | ágio: "Hoje o mercado não trabalha assim"; "Ainda existe venda com ágio? Na prática, não." | transferência de dívida | à mão | **inconsistente entre páginas** | A carta Duvide "agio" (duvide.ts:64-71) diz que o ágio é seguro com transferência aprovada pelo banco, e manda levar a proposta ao banco. Uma página diz que não existe, a outra diz como fazer. Alinhar. |
| 148 | imposto: lucro de 290 sobre 130; isenção dos 180 dias | ganho de capital | à mão | parcial | Não cita a isenção mais óbvia do próprio exemplo: único imóvel vendido por até R$ 440 mil (290 ≤ 440) pode ser isento. |
| 157 | FGTS do comprador | FGTS | à mão | OK | |

### vender.ts: /documentos-para-vender-imovel/ (documentos-vender)

| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 171-175 | checklist: estado civil, inteiro teor com ônus, IPTU, condomínio, certidões | cartório e banco | à mão | OK | |
| 205 | herança só "depois do inventário e da partilha registrados" | Código Civil e CPC | à mão | simplificado | Dá para vender durante o inventário com alvará judicial (ou na via extrajudicial). Escrever "em regra". |
| 206 | certidões "em geral de até 30 dias" | prática bancária | à mão | ? | Aceitável como "em geral". |
| 207 | cônjuge assina "conforme o regime de bens" | CC art. 1.647 | à mão | OK | Só na separação absoluta o cônjuge não precisa assinar. |

### vender.ts: /como-preparar-imovel-para-vender/ (preparar-para-vender)

| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 253 | reforma com nota soma ao custo e reduz o imposto | IN SRF 84/2001, art. 17 | à mão | OK (ganho-capital.ts:5) | |
| 259 | "ninguém financia um imóvel com débito aberto" | n/a | à mão | n/a | Absoluto demais. Na prática, o banco exige a certidão ou a quitação no ato. |
| 264, 339 | dívida de IPTU passa ao comprador, salvo prova de quitação na escritura (CTN art. 130) | CTN 130 | à mão | OK | Em arrematação judicial a regra é outra (CTN 130, parágrafo único: o débito fica no preço). Vale citar isso na página de leilão. |
| 265 | condomínio: quem compra responde pelos atrasados (CC art. 1.345) | CC 1.345 | à mão | OK | |
| 266 | água e luz são de quem consumiu | jurisprudência STJ | à mão | OK | |
| 273 | débito parcelado → certidão positiva com efeito de negativa | CTN art. 206 | à mão | OK | |
| 286 | obra nova: "o cartório também pede a certidão da obra no INSS" | CND de obra | à mão | **desatualizado** | Desde 2007 a CND de obra é emitida pela Receita Federal (Sero/CNO), não pelo INSS. Trocar para "certidão da obra na Receita Federal (CND de obra)". |
| 298, 303 | na Caixa, a avaliação vem depois da análise de crédito | fluxo Caixa | à mão | OK | |
| 304-306 | tarifa SBPE de R$ 841,44 a R$ 954,13, com R$ 750 na entrega; FGTS e MCMV "1,5% do valor financiado" | Tabela de Tarifas Caixa | à mão | **DIV com o motor** | O motor usa avaliação = 0,5% (params.ts:15). Aqui aparecem um valor fixo de ~R$ 900 e 1,5% do financiado no MCMV/FGTS: três números diferentes para a mesma despesa. Conferir o 1,5% (parece alto para uma tarifa de avaliação; pode ser a taxa de despesas acessórias). |
| 307, 342 | laudo vale "até 6 meses no mercado" | prática | à mão | ? | Já sinalizado como "fala-se". OK. |
| 319 | "Tabela de Tarifas da Caixa (divulgada em 01/10/2026)" | **data à mão** | à mão | n/a | Data de referência escrita à mão, fora de PARAMS_ATUALIZADOS_EM. Vai envelhecer sozinha. |

### vender.ts: /imposto-na-venda-de-imovel/ (imposto-venda)

| linha | afirmação | número/regra | origem | bate com ganho-capital.ts? | observação/risco |
|---|---|---|---|---|---|
| 349, 350, 368 | "paga 15% de imposto" sobre o lucro | Lei 8.981/95, art. 21 | à mão | parcial | O motor é progressivo: 15% até R$ 5 mi de ganho, depois 17,5/20/22,5% (linhas 50-55). Escrever "a partir de 15%". |
| 350, 365, 382 | único imóvel vendido por até R$ 440 mil, sem outra venda em 5 anos | Lei 9.250/95, art. 23 | à mão | OK (linha 97) | O motor não checa os "5 anos" (depende do boolean unicoImovel). Conferir se a UI pergunta. |
| 350, 366, 383 | comprar outro residencial em 180 dias, "pode ser financiado" | Lei 11.196, art. 39 | à mão | OK no prazo (linha 99); **falta regra** | Falta "uma vez a cada 5 anos" (art. 39, § 5º, que o próprio ganho-capital.ts:12 cita). Também não diz que a isenção é proporcional ao valor reaplicado (o motor faz isso, linha 101), nem que o imóvel vendido também tem de ser residencial. |
| 358, 367, 384 | "imóvel comprado **antes de** 1969" é isento | Lei 7.713/88, art. 18 | à mão | **DIV** | A lei e o motor (linha 82: (1989−1969)×5 = 100%) isentam o imóvel adquirido **até 1969, inclusive**. Trocar "antes de" por "até". |
| 387 | DARF até o último dia útil do mês seguinte, pelo GCAP | IN RFB | à mão | OK | |
| 388 | "fatores de redução por tempo de posse" | Lei 11.196, art. 40 (FR1/FR2) | à mão | OK (linhas 79-86) | No motor, m1 e m2 podem ter diferença de 1 mês na contagem "inclusive" (IN SRF 599/2005). Baixo impacto. |
| 393 | 180 dias vale com o novo financiado | IN SRF 599, art. 2º | à mão | OK | |
| 394 | GCAP grátis, DARF no app do banco, importado na declaração | Receita | à mão | OK | |
| 395 | venda com prejuízo: informar na declaração | Receita | à mão | OK | |
| n/a | isenção de venda até R$ 35 mil | Lei 9.250, art. 22 | só no motor (linha 96) | n/a | A página não menciona. A regra é por mês, somando bens da mesma natureza. O motor olha só a venda isolada: simplificação. |

### vender.ts: /quanto-vale-meu-imovel/ (quanto-vale)

| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 417-422 | anúncio 400 / venda 370 / avaliação 360 | ilustrativo | à mão | OK | Rotulado "ilustrativos". |
| 442 | valor venal fica abaixo do mercado | prefeituras | à mão | OK | "costuma" está bom. |

### vender.ts: /contrato-de-compra-e-venda/ (contrato-compra-venda)

| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 474, 495 | contrato do banco "vale como escritura" | Lei 9.514, art. 38 / Lei 4.380, art. 61 | à mão | OK | |
| 485 | condição suspensiva do financiamento | CC art. 125 | à mão | OK | |
| 492 | declarar preço diferente ao banco é fraude | n/a | à mão | OK | |
| 513-514 | duas perguntas quase iguais sobre advogado, com respostas diferentes ("sim" e "não é obrigatório") | n/a | à mão | n/a | FAQ duplicada e contraditória. Unificar. |

---

### leilao.ts: /imoveis-caixa/ (imoveis-caixa)

| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 7, 16-18, 44-53 | "A Caixa vende imóveis retomados de três jeitos: venda direta online, licitação e leilão" | modalidades Caixa | à mão | ? | **Simplificado ou desatualizado**: o site de imóveis da Caixa também tem a modalidade **"Venda Online"** (disputa online com data de encerramento), diferente da "Venda Direta Online". Rever a lista com o site atual. |
| 16 | venda direta: "quem envia a proposta primeiro leva" | regra Caixa | à mão | OK em geral | Depende da aprovação da proposta e do pagamento. |
| 18, 53 | leilão "pode ter comissão" | Decreto 21.981/32, art. 24 (5%) | à mão | parcial | Não diz o valor usual (5% do arremate, pago pelo arrematante). Na venda direta e na licitação não há leiloeiro. |
| 29, 71 | anúncio diz se aceita FGTS e financiamento | regra Caixa | à mão | OK | Faltam as condições do FGTS: imóvel residencial, comprador elegível e, em geral, imóvel desocupado ou habitável. |
| 30, 72 | desocupação por conta de quem compra | Lei 9.514, art. 30 | à mão | OK | Poderia citar a reintegração de posse com liminar (desocupação em 60 dias) e a taxa de ocupação (art. 37-A). |
| 31 | "Quem paga IPTU e condomínio atrasados (o edital diz)" | edital Caixa | à mão | OK, mas incompleto | Nos editais e anúncios Caixa é comum: condomínio por conta do comprador até 10% do valor de avaliação, e a Caixa paga o excedente; tributos por conta do comprador. Conferir e citar a regra atual, que muda o teto do lance. |
| 64 | desconto sobre a avaliação da Caixa, que pode estar desatualizada | n/a | à mão | OK | Consistente com Duvide 157. |
| 65 | "a Caixa empresta sobre o **menor** entre o preço e a avaliação" | norma Caixa (retomados) | à mão | ? | Regra central sem fonte. Conferir no edital ou normativo Caixa. Também confirmar se o leilão SFI (1º e 2º leilão da Lei 9.514) aceita financiamento: em geral é só à vista. |
| 69 | "Qualquer pessoa pode comprar? Sim, PF ou PJ" | edital | à mão | simplificado | Há vedações no edital: ex-mutuário do próprio imóvel em certos casos, empregados ou dirigentes ligados à venda, incapazes. "Seguindo as regras do edital" atenua. |
| 70 | site oficial; desconfiar de vendas "por fora" | n/a | à mão | OK | Bom aviso antigolpe. |

### leilao.ts: /como-comprar-imovel-de-leilao/ (como-comprar-leilao)

| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 86, 126 | comissão do leiloeiro paga por quem arremata | Decreto 21.981/32 | à mão | OK | Citar os 5%. |
| 88 | imóvel ocupado pode exigir ação de desocupação | Lei 9.514, art. 30 | à mão | OK | |
| 90 | teto = preço + reforma + ITBI + cartório + comissão + dívidas | n/a | à mão | OK | |
| 91 | pagamento à vista, com FGTS ou financiado "conforme o edital" | edital | à mão | OK | |
| 109-117 | teto 210 + reforma 30 + custos 20 + margem 40 = 300 | ilustrativo | à mão | OK (soma) | "Valores ilustrativos" presente. |
| 124 | desistir gera multa e perda de valores | edital | à mão | OK | |
| n/a | **ausente**: direito de preferência do ex-dono até o 2º leilão (Lei 9.514, art. 27, § 2º-B) e mudanças da Lei 14.711/2023 (marco das garantias: regras de 2º leilão e lance mínimo) | Lei 9.514 / 14.711 | n/a | n/a | O arrematante pode perder o negócio para o devedor que exerce a preferência. Sugestão de conteúdo, sem erro no texto atual. |
| n/a | **ausente**: em leilão judicial, IPTU anterior sub-roga no preço (CTN 130, parágrafo único) | CTN | n/a | n/a | Diferença útil entre leilão judicial e leilão da Caixa. |

### leilao.ts: /financiar-imovel-de-leilao/ (financiar-leilao)

| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 133, 148-149, 159 | compra comum: 80% da avaliação limitado ao preço; retomado: menor entre preço e avaliação ("a norma do programa") | cota de 80% | à mão | OK com o motor (80%); fonte ? | "a norma do programa" não diz qual norma. Precisa de fonte. A tabela é coerente. |
| 162-166 | lance 150, avaliação 220: comum entrada 0; retomado 120 emprestado, entrada 30 | 80% | à mão | OK (conta) | |
| 175 | outros bancos têm regras próprias | n/a | à mão | OK | |
| 176 | edital dá prazo curto para contratar | edital | à mão | OK | |

### leilao.ts: /imovel-de-leilao-vale-a-pena/ (reforma-leilao)

| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 183, 194, 202 | folga de 20% "costuma cobrir imprevistos" | regra de bolso | à mão | n/a | Tom aceitável. Não promete lucro. |
| 199-202 | 180 + 30 + 30 + 60 = 300 | ilustrativo | à mão | OK | |
| 217-223 | 150 + 35 + 15 + 5 = 205; mercado 260; folga 55 (21%) | ITBI 3% + cartório 1,5% + comissão 5% ≈ 14,25 mil | à mão | OK (≈ motor) | A folga é calculada sobre o valor de mercado: 55/260 = 21%. Certo. |
| 236, 245 | financiamento não cobre reforma | prática | à mão | OK | |
| 244 | reforma com nota reduz o imposto na venda | IN 84/2001 | à mão | OK | |

---

### duvide.ts: /duvide/<id>/

**Problema transversal (linha 39, RODAPE):** nenhuma legenda pronta para o corretor traz o aviso legal ("com base nas regras da Caixa, podem mudar a qualquer momento, não é aprovação"), mesmo legendas com números (30%, 80%, 25%, 180 dias, 3 anos). Contraria a regra do projeto para legendas. As páginas /duvide também não têm aviso de "regras podem mudar".

| linha | carta | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|---|
| 48-56 | contrato-de-gaveta | imóvel e dívida ficam no nome do vendedor; inventário, penhora, revenda; seguro cobre o vendedor | Lei 9.514 / CC | à mão | OK | |
| 64-71 | agio | ágio só é seguro com transferência aprovada pelo banco, com análise de crédito | prática bancária | à mão | OK | **Contradiz vender.ts:142/155** ("na prática não existe"). |
| 79-87 | preco-por-fora | sonegação e falsidade; valor declarado vira custo de compra | IN 84/2001 | à mão | OK | |
| 85 | preco-por-fora | ITBI acima do mercado: contestar administrativamente | STJ Tema 1.113 | à mão | OK | Pode citar o Tema 1.113 (a base do ITBI é o valor declarado da transação). |
| 95, 97, 102 | avaliacao-acima-zera-entrada | "O banco empresta até 80% da avaliação, sem passar do preço. Avaliado 25% acima do preço, a entrada zera" | cota de 80% (0,8 × 1,25 = 1) | à mão | OK com o motor | **Generalização**: vale para a regra Caixa usada no motor. Outros bancos e os retomados usam o menor valor (o próprio leilao.ts:65 diz isso). Escrever "na Caixa". Legenda 102: "Entrada zero, dentro da regra", sem aviso legal: **risco de soar como promessa**. |
| 100 | avaliacao-acima-zera-entrada | "Separe perto de 5% para ITBI e cartório: eles não entram no financiamento" | ITBI 3% + cartório 1,5% (+ avaliação 0,5%) | à mão | OK (≈ 4,5-5%) | "não entram no financiamento": conferir. A Caixa costuma permitir incluir ITBI e registro no financiamento (despesas acessórias), dentro da cota. Pode estar errado. |
| 110-117 | quitar-parcela-pequena | parcela até 30% da renda bruta, já descontadas as outras parcelas; 35 anos | 30%, 420 meses | à mão | OK | "Quitar uma de R$ 300 pode liberar dezenas de milhares": plausível a 10,93% em 35 anos (~R$ 300 ≈ R$ 30 mil). OK. |
| 115 | quitar-parcela-pequena | Registrato | BCB | à mão | OK | |
| 127 | sinal-garante | quem desiste perde o sinal; se for o vendedor, devolve em dobro | CC art. 418 | à mão | OK | "Em dobro" é simplificação de "mais o equivalente, com correção". Aceitável. |
| 140-147 | banco-avaliou-esta-ok | avaliação é garantia, não vistoria | n/a | à mão | OK | |
| 155-162 | leilao-sempre-barato | desconto sobre avaliação; ocupação, dívidas, reforma; folga 20% | n/a | à mão | OK | Não promete desconto. Bom. |
| 170-177 | planta-preco-fechado | saldo corrigido pelo INCC na obra | contrato | à mão | OK | Depois do habite-se o índice costuma mudar (IPCA/IGP-M + juros). Opcional. |
| 185-192 | anuncio-alto | banco empresta sobre a avaliação | n/a | à mão | OK | |
| 200, 207 | recebo-na-assinatura | banco paga depois do registro, "em geral até 30 dias"; ITBI antes do registro | Lei 6.015 | à mão | ? | "em geral" está bom (ver vender.ts:56). |
| 215-222 | reinvestir-isenta | 180 dias, só residencial; proporcional; terreno, carro e aplicação não contam | Lei 11.196, art. 39 | à mão | OK (motor:99-101) | **Falta "uma vez a cada 5 anos"** (art. 39, § 5º), e falta que o imóvel vendido também deve ser residencial. |
| 232 | cobram-para-aprovar | correspondente é remunerado pelo banco e "não precisa cobrar" | Res. CMN 4.935/2021 | à mão | OK | Pode ser mais firme: a norma veda ao correspondente cobrar tarifa por conta própria. |
| 247 | score-alto-aprova | banco vê dívidas "no sistema do Banco Central" (SCR); 30% | SCR / Registrato | à mão | OK | |
| 260-267 | fgts-qualquer-imovel | 3 anos de carteira (somados); sem imóvel residencial na cidade onde mora ou trabalha; residencial para morar; não paga ITBI nem cartório | regras FGTS (Lei 8.036 / MCFGTS) | à mão | OK com o motor (cotista 3 anos) | **Simplificado**: faltam "municípios limítrofes e região metropolitana", "não ter financiamento ativo no SFH em qualquer lugar do país" e "imóvel dentro do teto do SFH" (R$ 2,25 mi). O resumo diz "Só em...", o que soa completo sem ser. |
| 275-282 | aprovado-fechado | aprovação tem validade | prática | à mão | OK | |

---

### personas.ts: /para/<id>/

| linha | persona | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|---|
| 42, 51 | corretor | "Simulador com as regras da Caixa"; "As regras da Caixa em 4 perguntas" | n/a | à mão | OK | A FAQ 66 diz que a aprovação é do banco: bom. Os cards não dizem que as regras podem mudar. |
| 52, 247 | corretor / imobiliária | "Posts prontos" para o feed do corretor | n/a | à mão | n/a | As legendas que vão para o feed do corretor não têm aviso legal (ver Duvide). |
| 54, 184 | corretor / investidor | "Preço do m² real: preço pago por distrito" | dado SP | à mão | n/a | OK. |
| 105-108 | cca | tituloSeo "Correspondente Caixa Aqui: cliente que chega pronto" | marca Caixa | à mão | n/a | **Risco de marca**: título com a marca "Caixa Aqui" pode parecer página do programa ou parceria. A FAQ 131 esclarece, mas o título do SERP não. Sugestão: "Para correspondentes bancários (CCA)...". |
| 117, 163 | cca / agente | "Conferido no simulador oficial em seis perfis de renda" | n/a | à mão | n/a | Afirmação verificável. Manter atualizada com PARAMS_ATUALIZADOS_EM e dizer a data. |
| 120 | cca | "As três regras para o FGTS entrar na compra" | FGTS | à mão | simplificado | Mesmas lacunas da carta fgts-qualquer-imovel. |
| 126 | cca: passos | (`/para/[persona]/page.tsx:126` "rede de parceiros da Primeira Chave") | n/a | n/a | OK | "Parceiros" da própria marca, não do banco. Sem problema. |
| 131 | cca | "Não somos correspondente bancário. Somos conteúdo educativo." | n/a | à mão | OK | Bom disclaimer. |
| 151 | agente | "O total pago em 35 anos" | 420 meses | à mão | OK | |
| 152, 214 | agente / construtor | faixas MCMV, teto e juros (link) | MCMV | não cita números | n/a | Sem números aqui, sem divergência. |
| 195 | investidor | "Imóvel reformado é avaliado acima do preço de compra? Costuma ser... permite ao comprador final financiar com pouca ou nenhuma entrada" | regra 80% avaliação | à mão | OK com o motor | Tom de lucro quase certo: "costuma ser". Moderar ("pode ser, se a reforma aumentar o valor de mercado"). |
| 207-211, 227 | construtor | sem habite-se ou averbação não financia; "em geral não" | prática bancária | à mão | OK | |

---

### arvore.ts: textos visíveis (títulos, resumos, glossário)

| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 8 | "Volumes: out/2025–set/2026" | data à mão | à mão | n/a | Comentário interno, não aparece na página. |
| 68, 75 | cota de financiamento: "até 80% da avaliação, sem passar do preço" | 80% | à mão | OK | Não vale para imóvel retomado (leilao.ts:65), mas o glossário não ressalva. |
| 70 | comprometimento "em geral, 30%" | 30% | à mão | OK | |
| 71 | ITBI "perto de 2% a 3%" | motor 3% | à mão | OK | |
| 72 | FGTS "não paga ITBI nem cartório" | FGTS | à mão | OK | |
| 79 | alienação fiduciária: "imóvel fica em nome do banco" | Lei 9.514 | à mão | OK | Simplificação aceitável (propriedade fiduciária). |
| 82 | registro: "Só aí o vendedor recebe" | n/a | à mão | OK | |
| 84 | carta de crédito = "aprovação do banco antes de escolher o imóvel" | n/a | à mão | OK | |
| 87 | leilão: "imóveis retomados" | n/a | à mão | simplificado | Também há leilão judicial. |
| 100 | hub "Leilão da Caixa: como funciona" | marca | à mão | n/a | Título com marca Caixa. Aceitável em contexto educativo. |
| 129 | FGTS para abater "a cada 2 anos" | FGTS | à mão | OK | |
| 141 | Casa Verde e Amarela voltou a ser MCMV | Lei 14.620/2023 | à mão | OK | |
| 150 | título "Como vender um imóvel pela Caixa" | marca | à mão | n/a | Ver vender.ts:5. |
| 154 | "Imposto na venda: ganho de capital, isenções" | n/a | à mão | OK | |
| 171 | declaração de 1º imóvel: "desconto de 50% do primeiro imóvel financiado" | Lei 6.015, art. 290 | à mão | parcial | O motor e custos.ts:116 dizem 50% **nos emolumentos**, 1ª aquisição **residencial** financiada **pelo SFH**. O resumo omite "SFH" e "emolumentos": pode parecer 50% do custo total do cartório ou desconto para qualquer financiamento. |

---

### Números divergentes procurados e não achados

Nenhum dos arquivos revisados cita faixas MCMV antigas (2.850/4.700/8.600/12.000), tetos antigos (264/350/500 mil), juros antigos (4,5/6,5/10,5/11,49%) nem cotas de 70%/90%. Os arquivos não trazem números de MCMV, SBPE nem juros. Não aparece "criar conta" nem "cadastro".

---

## Achados D: páginas e componentes fora de src/lib/conteudo/textos

Revisão só de leitura, feita em 14/12/2026. Tomei como referência o motor `src/lib/financiamento/params.ts` (PARAMS_ATUALIZADOS_EM = "2026-10").
Legenda: **motor** = o número vem interpolado de PARAMS ou do engine; **à mão** = está escrito direto no JSX ou nos dados.
Severidade: 🔴 alta · 🟠 média · 🟡 baixa.

Números antigos (2.850/4.700/8.600/12.000; 264/350/500 mil; 4,5/6,5/10,5%): **nenhuma ocorrência** nos arquivos do escopo.
Logos de banco ou governo: **nenhum** em `public/`. Não há cores da Caixa (#005CA9/#F39200) nem do gov.br no código. As figuras com "Caixa" no nome do arquivo (ex.: `como-financiar-casa-caixa-linha-do-tempo.webp`) usam só a marca Primeira Chave. A figura `mcmv-faixas-teto-por-faixa.webp` bate com o motor (3.200/5.000/9.600/13.000; 210/210/400/600 mil).

---

### Rodapé (todas as páginas): src/components/layout/Footer.tsx

| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 32 | "Conteúdo educativo: não somos banco nem correspondente, e nada aqui é aprovação de crédito." | aviso | à mão | n/a | 🔴 É o único aviso presente em todas as páginas, e **falta**: "com base nas regras … vigentes em out/2026", "podem mudar a qualquer momento" e "sem vínculo com a Caixa/governo". O site inteiro cita "regras da Caixa", e o rodapé não diz que não é a Caixa. |

### Home: src/app/(site)/page.tsx (rota /)

| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 15 | FAQ: banco empresta até 80% do que avaliar; com avaliação 25% acima, financia o preço inteiro | 80% / 125% | à mão | sim | Vai para o JSON-LD. Se o LTV mudar no motor, fica desatualizado. |
| 19 | "Em geral, até 30% da renda bruta" | 30% | à mão | sim | Escrito à mão; deveria usar PARAMS.comp. |
| 23 | FGTS não paga ITBI nem cartório; abate a dívida a cada 2 anos | regra FGTS | à mão | n/a | OK. |
| 56 / 77 | "Dá pra comprar sem entrada?" / H2 **"Dá pra comprar sem entrada."** + eyebrow "O segredo que pouca gente conta" | entrada zero | à mão | n/a | 🟠 Manchete afirmativa e sem condição, apresentando a entrada zero como atalho. A condição (avaliação ≥ 25% acima e renda suficiente) só aparece no corpo. |
| 79-80 | imóvel de R$ 100 mil avaliado em R$ 125 mil "é financiado inteiro: você paga só ITBI e cartório" | 80% | à mão | sim | 🟡 Omite que a renda também precisa caber (30%). |
| 60 | selo "Regras conferidas no simulador da Caixa" · "Dados do Banco Central e das prefeituras" | fonte | à mão | n/a | 🟠 Sem data (out/2026) e sem "não somos a Caixa" na mesma tela. |
| 94 | eyebrow "Barro por barro" | tom | à mão | n/a | 🟡 A memória do projeto pede para evitar "barro por barro". |

### Home (seções): src/components/home/secoes.tsx

| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 205 | variação das avaliações em 12 meses, fonte "Banco Central, IVG-R" | IVG-R | dado | n/a | Fonte citada; sem data visível. |
| 206 | % das compras financiadas em SP, fonte "ITBI pago, Prefeitura de SP" | ITBI SP | dado | n/a | OK. |
| 207 | "−R$ X de crédito para quem passa de R$ 13.000 para R$ 13.250", fonte "regras da Caixa, no simulador" | limite da F4 de 13.000 | motor (cálculo) e 13.000 à mão | sim | 🟡 O 13.000 está escrito à mão em `imovelQueARendaCompra(13000)`. Se a F4 mudar, o rótulo e o salto ficam errados. |
| 208 | m² pago em SP, "ITBI × FipeZAP" | dado | dado | n/a | OK. |

### /simulador-financiamento-caixa/: page.tsx, Simulador.tsx, Resultado.tsx, Ajustar.tsx

| arquivo:linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| textos/ferramentas.ts:16-18 (fora do escopo, mas define a rota) | tituloSeo "Simulador de financiamento: regras da Caixa Habitação"; H1 "Simulador … com as regras da Caixa Habitação"; descrição "conferidas em 2026" | marca | à mão | n/a | 🔴 Usa "Caixa Habitação" (nome comercial da Caixa) como parte do nome do produto no title, no H1 e no slug `/simulador-financiamento-caixa/`. Os termos SEO em arvore.ts:94 miram "simulador caixa habitação". Pode sugerir que é o simulador da Caixa. A data é vaga ("2026", não "out/2026"). A página não tem nenhum aviso de "sem vínculo com a Caixa" além do rodapé, que também não traz isso. |
| page.tsx:24 | JSON-LD name "Simulador de financiamento Primeira Chave" | n/a | n/a | n/a | OK, sem Caixa. |
| Simulador.tsx:75 | "1 minuto", "Sem cadastro" | n/a | à mão | n/a | OK (não fala em "criar conta"). |
| Resultado.tsx:190 | "Simulação educativa, não é aprovação de crédito … regras da Caixa e médias de mercado (referência **{"out/2026"}**), que podem mudar a qualquer momento, e não substitui a análise do banco" | data | 🟠 **string à mão** | sim, hoje | O aviso mais completo do site, mas a data está escrita à mão em vez de vir de PARAMS_ATUALIZADOS_EM e vai ficar defasada na próxima atualização. Falta "a Primeira Chave não é a Caixa". Aparece no fim, longe da manchete. |
| Ajustar.tsx:246 | "Estimativa com base nas regras da Caixa, que podem mudar a qualquer momento. Não é aprovação de crédito." | aviso | à mão | n/a | 🟠 Sem mês/ano e sem "não é a Caixa". |
| Resultado.tsx:213-249 | manchetes "Você já pode buscar imóveis de até X", "O banco empresta R$ X", "Esse imóvel **sai sem entrada**", "O banco avaliou acima do preço e empresta o valor inteiro" | motor | motor | sim | 🟠 Indicativo afirmativo ("o banco empresta", "o banco avaliou"), quando a avaliação é um palpite digitado pela pessoa. Melhor usar "emprestaria/pode emprestar". O aviso só vem no rodapé do card. |
| Resultado.tsx:209 / 341 / 369 | "Mas existe um caminho sem entrada", H2 "Dá pra comprar sem entrada.", "o ponto da entrada zero" | entrada zero | motor | sim | 🟠 Mesmo risco de atalho; o bloco depende de avaliação ≥ 125%. |
| Resultado.tsx:428 | parcela até {PARAMS.comp}% da renda | 30% | motor | sim | OK. |
| Resultado.tsx:429 | idade+prazo até {idadeLimite}; máximo {prazoMax/12} anos | 80,5 / 35 anos | motor | sim | OK. |
| Resultado.tsx:430 | juros efetivos; MCMV "programa do governo"; desconto de cotista; TR fora da conta | faixas | motor | sim | OK. |
| Resultado.tsx:431 | "O banco empresta até {ltv}%" | 80% | motor | sim | OK. |
| Resultado.tsx:452-453 | ITBI {PARAMS.itbi}%, cartório {PARAMS.cartorio}% | 3% / 1,5% | motor | sim | 🟡 Não aplica o desconto de 50% do 1º imóvel SFH, que a calculadora de custos e os imóveis de ouro aplicam. Inconsistência entre telas. |
| Resultado.tsx:486 | "O cartório … **pode ser incluído no financiamento**" | regra | à mão | n/a | 🟠 Contradiz o Recado (sequencias.ts:188, 423, 439: "não entram no financiamento"). |
| Resultado.tsx:490 | FGTS abate a cada 2 anos e paga parte da prestação | regra FGTS | à mão | n/a | OK. |
| Resultado.tsx:592-597 | prazos: aprovação 5-15 dias, avaliação 7-15, documentos 15-30, registro até 30 | prazos | à mão | n/a | 🟡 Sem fonte; repetidos em calculos.tsx:147-151 e na figura "30 a 90 dias". |
| Ajustar.tsx:55 / 57 | FGTS exige 3 anos de carteira; "quem já tem imóvel no nome, em geral, não usa o FGTS" | regra FGTS | à mão | n/a | 🟡 Formulação diferente das outras telas (ver o Recado). |
| Ajustar.tsx:307 | "Quem já tem [imóvel] não entra no Minha Casa Minha Vida" | regra MCMV | à mão | n/a | OK. |
| Ajustar.tsx:338-340 | avaliado X% acima: "o banco pode financiar o preço inteiro"; "A partir de 25% acima, ela pode zerar" | 125% | à mão/motor | sim | OK ("pode"). |

### /financiar-casa-sem-entrada/: page.tsx

| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 15-16 | title "Dá pra financiar casa sem entrada?"; descrição "…quando o banco avalia 25% acima… números da Caixa" | 125% | à mão | sim | 🟡 Usa "números da Caixa" no SEO. |
| 33 | "Dá pra financiar 100% do imóvel? Do preço, sim…" | 80%/125% | à mão | sim | OK, com a condição. |
| 37 | FGTS não paga ITBI nem cartório; "o cartório, em alguns casos, pode entrar no financiamento" | regra | à mão | n/a | Coerente com o Resultado e incoerente com o Recado. |
| 45 / 151 | retomados da Caixa: vale o menor valor entre venda e avaliação | regra Caixa | à mão | n/a | OK (repetido em llms.ts:33). |
| 61-62, 109 | até {PARAMS.mcmvLtv}% da avaliação; custos perto de {itbi+cartorio+avaliacao}% | 80% / 5% | motor | sim | 🟡 Usa `mcmvLtv` para uma regra geral (SBPE também é 80%, então bate). |
| 69 | renda de X, "**o que a Caixa pede** para emprestar os R$ … inteiros" | renda mínima | motor | sim | 🟠 Atribui à Caixa um número calculado pelo motor da Primeira Chave. |
| 109-110 | "É o que diz a **Resolução 4.676 do Conselho Monetário Nacional**" | norma | à mão | ? | 🟠 Citação legal escrita à mão. Conferir se a resolução está em vigor e se ela fixa os 80% (cota) que o texto atribui a ela. |
| 175 | "A regra da avaliação vem da norma; o limite pelo preço é política de cada banco" | n/a | à mão | n/a | OK, bom cuidado. |
| (página inteira) | n/a | aviso | n/a | n/a | 🟠 Fora o rodapé, só tem a linha do Guia "Regras de out/2026 · conferidas no simulador da Caixa" (Guia.tsx:88). Falta "não é aprovação" e "podem mudar" numa página de "entrada zero". |

### Guias (todos os guias): src/components/conteudo/Guia.tsx

| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 63 | JSON-LD dateModified = `${PARAMS_ATUALIZADOS_EM}-01` | 2026-10-01 | motor | sim | 🟡 Todos os guias declaram a mesma data de modificação, mesmo os editados depois. |
| 88 | "Regras de {mês PARAMS} · conferidas no simulador da Caixa" | data | motor | sim | Bom, porque a data é dinâmica. Falta "não é a Caixa / não é aprovação". |

### Calculadoras e tabelas: calculos.tsx, calculadoras.tsx

| arquivo:linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| calculos.tsx:52-58 | tabela de faixas MCMV: renda, teto, juros efetivos | 3.200/5.000/9.600/13.000; 210/210/400/600 mil; 5,12/7,23/8,47/10,47% | motor | sim | OK. |
| calculos.tsx:57 e 163 | F1/F2: "R$ 210.000 a **R$ 275.000***"; "o teto varia de R$ 210 mil a **R$ 275 mil** conforme o município" | 275 mil | 🔴 **à mão** | **não está no motor** | O motor e a figura usam só 210 mil. O simulador corta a F1/F2 em 210 mil mesmo onde a tabela diz que vai até 275 mil, então a tabela e o simulador se contradizem. Conferir na portaria se 275 mil está certo. |
| calculos.tsx:84-91 | custos: ITBI ~3%, cartório ~1,5%, avaliação ~0,5% | 3 / 1,5 / 0,5 | motor | sim | 🟡 Sem o desconto de 50% do SFH. |
| calculos.tsx:123-131 | SAC × PRICE com os juros da F3 e 420 meses | 8,16% / 420 | motor (juros) e 420 à mão | sim | 🟡 `n = 420` escrito à mão (deveria ser PARAMS.prazoMax). |
| calculos.tsx:147-151 | prazos típicos das etapas | dias | à mão | n/a | 🟡 Sem fonte. |
| calculos.tsx:65 ss. | "Entrada (20%)" | 20% | à mão | sim (1−80%) | 🟡 Escrito à mão. |
| calculadoras.tsx:36 | "A maioria das cidades cobra entre 2% e 3%. Confira no site da prefeitura." | 2-3% | à mão | ok (motor 3) | 🟡 O feed.ts:71 diz "3% … na maioria das cidades". Leve divergência. |
| calculadoras.tsx:42 | "O FGTS não paga o ITBI" | regra | à mão | n/a | OK. |
| calculadoras.tsx:151-154 | isenções de ganho de capital: venda até R$ 35 mil no mês; único imóvel até R$ 440 mil; reaplicação em 180 dias (1 vez a cada 5 anos); compra até 1969 | Lei 9.250/95 art. 22-23; Lei 11.196/05 | à mão | n/a | Bate com a lei. |
| calculadoras.tsx:204 | alíquota de 15%, de 15% a 22,5% acima de R$ 5 mi | Lei 13.259/16 | à mão | n/a | OK. |
| calculadoras.tsx:276 | "Estimativa com as regras da Receita … DARF até o último dia útil do mês seguinte" | Receita | à mão | n/a | OK. |
| calculadoras.tsx:336, 352-353 | desconto do 1º imóvel SFH; "Tabela de {UF} 2026, com taxas" | 50% / art. 290 | motor (custos.ts) | sim | OK. |

### Imóveis de ouro: /imoveis-de-ouro/, /[cidade]/, /[cidade]/[imovel]/, src/lib/imoveis-de-ouro.ts, components/imoveis

| arquivo:linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| imoveis-de-ouro.ts:81, 85, 157, 162 | "O laudo da Caixa avaliou em R$ 244 mil, R$ 19 mil acima do preço" / "Laudo da Caixa conferido" | 225 / 244 mil | à mão | sim (dado publicado) | 🟡 Falar em "laudo da Caixa" é um fato e, sozinho, não cria vínculo. O risco está no conjunto com as linhas 168-172 abaixo. |
| [imovel]/page.tsx:168 e 172 | ficha "Parcela estimada", sub "**Caixa, 8,16% ao ano**"; ajuda "**Estimativa pela Caixa**, {programa}…" | juros | motor | sim | 🔴 Dá a entender que a parcela foi estimada pela própria Caixa. O certo seria "estimativa da Primeira Chave com as regras da Caixa (out/2026)". |
| [imovel]/page.tsx:142-147 | "Um engenheiro da Caixa vistoriou… Se preferir outro banco, ele faz a própria avaliação" | fato | à mão | n/a | OK. |
| [imovel]/page.tsx:155-161, 280 | financia {ltv}% do laudo; entrada "Pode sair do FGTS de quem tem 3 anos de carteira e não tem outro imóvel **na região**" | 80% | motor | sim | 🟡 A regra do FGTS está escrita de forma diferente aqui ("na região"), no Recado ("na mesma cidade") e no simulador ("imóvel no nome"). |
| [imovel]/page.tsx:262 | "Renda mínima para o banco financiar 80%" | 80% | à mão e motor | sim | 🟡 O "80%" está escrito à mão no texto. |
| [imovel]/page.tsx:283 | ITBI {pct}%, "estimativa: confirme na prefeitura de Goianira" (conferido: false, 2%) | 2% | dado | ≠ motor (3) | OK: está sinalizado como estimativa. |
| [imovel]/page.tsx:286 | cartório "com o desconto de 50% de primeiro imóvel financiado" | 50% | motor | sim | OK. |
| [imovel]/page.tsx:436 | {programa}, {juros}% ({ef}% efetivos), {n/12} anos, 30 anos sem FGTS; "é uma estimativa" | motor | motor | sim | OK. |
| [imovel]/page.tsx:460-461 | "conteúdo educativo: não é banco, correspondente nem imobiliária … simulação com as regras de **10/2026**, não aprovação de crédito; quem aprova é o banco … laudo conferidos pela Primeira Chave em **03/11/2026**" | data | motor | sim | 🟠 Bom aviso, mas falta "sem vínculo com a Caixa" (a página cita a Caixa várias vezes) e "podem mudar". 🟡 `analisadoEm` é 03/11/2026, e o preço e o laudo foram atualizados em 02/12/2026: a data de "laudo conferido" pode estar defasada. |
| imoveis-de-ouro.ts:159 | selo "Cabe no Minha Casa Minha Vida — abaixo do teto de R$ 400 mil da Faixa 3" | 400 mil | à mão | sim | 🟠 Só vale para renda da F3/F4. Com renda até R$ 5.000 (F1/F2, teto de 210 mil) a casa de 225 mil **não** cabe no MCMV (o SimuladorCasa:89 até avisa isso). O selo "ok" exagera. |
| imoveis-de-ouro.ts:158 | "a casa é de alvenaria, com laje, como o banco pede" | regra | à mão | n/a | 🟡 Generalização. |
| imoveis-de-ouro.ts:198 / [imovel]:370 | população pelo IBGE (Censo 2022 de 71.916; estimativa 2025 de 81.495); "quase 10 mil" a mais | IBGE | à mão | conta ok (9.579) | OK. |
| CartaoImovel.tsx:15, pecas.tsx:8, [imovel]:211/226/470 | selo "**João aprova**" / carimbo "JOÃO APROVA" | n/a | à mão | n/a | 🟠 Numa página que fala de crédito, "aprova" pode ser lido como aprovação de financiamento. Vale deixar claro "o João aprova o imóvel (checklist)". |
| imoveis-de-ouro/page.tsx:45 | "não é banco, correspondente nem imobiliária, e não intermedeia a venda" | aviso | à mão | n/a | OK. Falta data e "sem vínculo com a Caixa". |
| SimuladorCasa.tsx:89, 142 | "saiu do MCMV … linha de mercado"; "A casa aceita financiamento pela Caixa ou por outros bancos" | motor | motor | sim | OK. |

### /midia-kit/

| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 13-14 | title "Mídia kit … para parceiros"; descrição "Para **correspondentes Caixa Aqui**, corretores e imobiliárias: o seu **link de parceiro**…" | marca | à mão | n/a | 🔴 "Caixa Aqui" é marca de programa da Caixa e aparece no SEO, junto com "parceiro". Na busca isso pode soar como programa de parceria ligado à Caixa. O aviso de "sem vínculo" só está no corpo (235). Sugestão: tirar "Caixa Aqui" do meta ou trocar por "correspondentes bancários". |
| 105 | eyebrow "Para parceiros · CCA, corretor e imobiliária" | sigla | à mão | n/a | 🟡 CCA = Correspondente Caixa Aqui. |
| 110 | "receba o cliente pronto"; "link de parceiro" | n/a | à mão | n/a | 🟡 "Parceiro" aqui é de indicação da Primeira Chave, não da Caixa. Vale dizer isso de forma explícita. |
| 69 | "O mascote, que constrói a casa barro por barro." | tom | à mão | n/a | 🟡 "barro por barro" (evitar). |
| 92 | "4 perguntas rápidas, sem cadastro" | n/a | à mão | n/a | OK. |
| 228-229 | Não pode: "Dizer que a simulação é aprovação … Apresentar a Primeira Chave como banco, como a Caixa" | regra | à mão | n/a | OK, bom. |
| 235 | "não é banco nem correspondente, e não tem vínculo com a Caixa" | aviso | à mão | n/a | OK. É o melhor aviso de vínculo do site, e só aparece aqui e no /sobre. |

### /sobre/

| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 66-67 | "usa as mesmas regras do simulador da Caixa, conferidas em seis perfis de renda" | n/a | à mão | n/a | 🟡 Sem data. |
| 73 | dados do Banco Central, FipeZAP e ITBI das prefeituras | fontes | à mão | n/a | OK. |
| 125-126 | "Faixas, juros, prazos e limites saem das normas e do simulador da Caixa, e viram testes automáticos: **se a regra muda, o site acusa**" | n/a | à mão | n/a | 🟠 Promete mais do que entrega: os testes pegam mudança no código, não mudança da Caixa ou do governo. |
| 140 | "Não somos banco nem correspondente bancário, e não temos vínculo com a Caixa ou com o governo." | aviso | à mão | n/a | OK. É o aviso completo; deveria estar no rodapé. |
| 146-149 | simuladores são estimativas; confirme na simulação oficial e com o gerente | aviso | à mão | n/a | OK. |

### /do-zero-a-chave/

| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 14, 161 | "com as regras da Caixa explicadas …" | n/a | à mão | n/a | 🟠 Landing page da isca, com "regras da Caixa" no meta e no hero, sem data, sem "podem mudar" e sem "sem vínculo"; só o rodapé. |
| 64 | "Os dez números que decidem a compra, conferidos no simulador da Caixa" | n/a | à mão | n/a | 🟡 Sem data. O PDF vai envelhecer. |
| 100-101 | "Serve para quem não vai pela Caixa? … Onde a Caixa é diferente, o guia avisa." | n/a | à mão | n/a | OK. |

### /grupo/, /guias/, /para/, /marca/, /privacidade/, /modelos-de-contrato/

| arquivo:linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| grupo:18 | "regras da Caixa conferidas no simulador oficial" | n/a | à mão | n/a | 🟡 Sem data. |
| grupo:21, 82 | "Nada de prometer aprovação"; "conteúdo educativo: não é banco nem correspondente" | aviso | à mão | n/a | OK. |
| guias:48 | "números conferidos no simulador da Caixa" | n/a | à mão | n/a | 🟡 Sem data. |
| guias:12 | "aprovar o crédito" (nome da etapa) | n/a | à mão | n/a | OK. |
| para/[persona]:126 | "Estamos montando a rede de parceiros" | n/a | à mão | n/a | 🟡 Mesmo cuidado do mídia kit. |
| marca:379, 386 | "O banco empresta 80% do que ele avaliar"; proíbe "Seu crédito foi pré-aprovado!" | 80% | à mão | sim | OK. |
| marca:55 | "Guia da marca · versão 1 · out/2026" | data | à mão | n/a | OK (é a marca, não regra). |
| privacidade:24, 31, 38, 44 | LGPD; o simulador não sai do navegador; "sem cadastro"; não repassa a bancos | n/a | à mão | n/a | OK. |
| modelos-de-contrato:123 | planta: Lei 13.786/2018 | lei | à mão | n/a | OK. |
| modelos-de-contrato/[modelo]:88 | "Texto das leis no site do Planalto. Lei muda: confira a versão em vigor" | aviso | à mão | n/a | OK, bom. |

### Modelos de contrato: src/lib/modelos/modelos.ts (só lei/cartório/ITBI/FGTS/financiamento)

| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 63 | comprador paga ITBI, escritura, registro e taxas do banco | uso | à mão | n/a | OK (é o costume; dá para combinar diferente). |
| 86, 143 | "No financiamento, o contrato do banco vale como escritura (Lei 9.514/1997, art. 38)" | lei | à mão | ok | 🟡 Conferir a redação depois da Lei 14.711/2023, que alterou o art. 38. Continua valendo para o banco. |
| 124, 228-230 | valor real; "preço por fora" é fraude; ITBI sobre valor declarado, "declarar menos é sonegação" | n/a | à mão | n/a | OK. |
| 131-133, 178, 182 | cláusula de financiamento negado; sinal depois da aprovação/avaliação | n/a | à mão | n/a | OK. |
| 314, 331 | sinal: CC arts. 417, 418, 420 | lei | à mão | ok | OK. |
| 374 | reajuste não pode ser salário mínimo nem moeda estrangeira | Lei 8.245 art. 17 | à mão | ok | OK. |
| 399 | 30 meses: arts. 46/47 | lei | à mão | ok | OK. |
| 421, 452, 468 | uma garantia só (art. 37, par. único); caução até 3 aluguéis | lei | à mão | ok | OK. |
| 525 | cancelamento do compromisso: Lei 6.015 art. 250, II | lei | à mão | ok | OK. |
| 555-597 | 50% nos emolumentos no 1º imóvel residencial financiado pelo SFH (Lei 6.015/73, art. 290); não vale à vista; ITBI é da prefeitura | 50% | à mão | **sim** (custos.ts) | OK. |
| 666 | vício oculto: "em regra, até um ano" (CC 441-446) | lei | à mão | ok | OK. |

### Recado do João: sequencias.ts, feed.ts, ctas.ts

| arquivo:linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| seq:110 | parcela até {comp}% da renda bruta; com R$ 5.000 → R$ 1.500 | 30% | motor | sim | OK. |
| seq:124-125 | até {cota}% da avaliação; "Não é regra, é conta" | 80% | motor | sim | OK, bem dosado. |
| seq:138-139 | "score alto não aprova" | n/a | à mão | n/a | OK. |
| seq:161, 188, 201, 439 | FGTS não paga ITBI nem cartório; "Esses custos **não entram no financiamento**" (188) | regra | à mão | n/a | 🟠 Contradiz Resultado.tsx:394/486 e financiar:37 ("o cartório pode entrar no financiamento"). |
| seq:174, 201 | FGTS: 3 anos de carteira (não precisam ser seguidos) e "sem outro imóvel na **mesma cidade**" | regra FGTS | à mão | n/a | 🟠 Incompleta: a regra também alcança municípios vizinhos e a região metropolitana, e proíbe ter financiamento SFH ativo em qualquer lugar. Hoje cada tela diz de um jeito. |
| seq:175 | cotista com 3+ anos "ganha juros um pouco menores no MCMV" | −0,5 p.p. | à mão | sim (F1-F3) | 🟡 Não diz que é só F1-F3. |
| seq:187 | ITBI ~{itbi}% + registro "passam fácil de 4% do preço" | 3 + 1,5 | motor e "4%" à mão | ~ | 🟡 Com o desconto de 50% do SFH, fica em ~3,75%, abaixo dos 4%. |
| seq:235 | Registrato do Banco Central, de graça | fonte | à mão | n/a | OK. |
| seq:261-262 | ninguém aprova crédito por fora | n/a | à mão | n/a | OK. |
| seq:408 | "O simulador faz essa conta **com as regras de hoje da Caixa**" | n/a | à mão | n/a | 🟠 E-mail sem data e sem aviso. "De hoje" envelhece quando o e-mail é lido meses depois. |
| seq:439 | custos somam perto de {itbi+cartorio+avaliacao}% | 5% | motor | sim | OK. |
| feed.ts:62-72 | 30%; 80%; SBPE {efetivo(10,93)} = 11,49% "que a **Caixa mostra hoje**"; F3 R$ 9.600 até R$ 400 mil; F4 R$ 13.000 até R$ 600 mil; ITBI 3% "na maioria das cidades"; 35 anos e "80 anos e meio" | motor | motor | sim | 🟡 "hoje" sem data no texto; o feed manda `regrasAtualizadasEm` (linha 84), mas não sei se o Hub mostra. |
| (todas as sequências) | n/a | aviso | n/a | n/a | 🟠 Nenhum texto de e-mail tem "não é aprovação / podem mudar / sem vínculo com a Caixa". Conferir se o rodapé do template no Hub tem. |
| ctas.ts:24, 38 | "sem cadastro"; ITBI, cartório e avaliação à vista | n/a | à mão | n/a | OK. |

### João (IA): /joao/, components/joao, lib/joao

| arquivo:linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| Joao.tsx:65 | "Explico a compra do imóvel em Goiânia… Não sou banco e não aprovo crédito" | aviso | à mão | n/a | OK. Falta data/"podem mudar" (o estado manda `regras_de`). |
| Painel.tsx:66 | "Simulação educativa, não é aprovação de crédito. Quem confirma é o banco. O ITBI usa X% como estimativa: confirme na prefeitura." | aviso | à mão | n/a | 🟡 Sem mês/ano das regras e sem "não é a Caixa". |
| estado.ts:129 | custos com `uf: "GO"` fixo | tabela de registro GO | motor | n/a | 🟠 Qualquer pessoa no João recebe o cartório pela tabela de Goiás. O João é anunciado como "Goiânia", mas nada impede quem compra em outro estado. |
| estado.ts:182, 189 | "estimativa: confirmar na prefeitura"; "Simulação educativa com as regras públicas. Não é aprovação de crédito" | aviso | à mão | n/a | OK. |
| Comeco.tsx:19-24 | faixas de renda 3/5/8/12 mil (meio de cada uma) | n/a | à mão | n/a | 🟡 Não são as faixas do MCMV (3,2/5/9,6/13 mil), e o rótulo "faixa" pode confundir. O valor usado é aproximado ("troque pelo valor certo"). |
| jornada.ts:25, 27, 93-96, 107 | Registrato; FGTS 3 anos; "Quanto custa o ITBI em Goiânia?"; "o FGTS não paga"; desconto do 1º imóvel | regra | à mão | n/a | OK. |
| saidas.ts:9 | BANCO: url "/simulador/" | link | à mão | n/a | 🟡 A rota é /simulador-financiamento-caixa/. Não achei redirect de /simulador/ (conferir). |

### llms.ts

| linha | afirmação | número/regra | origem | bate? | observação/risco |
|---|---|---|---|---|---|
| 31 | "Não é banco nem correspondente bancário e não aprova crédito." | aviso | à mão | n/a | OK. Falta "sem vínculo com a Caixa/governo". |
| 32 | 30% da renda, 80% da avaliação "conferidas no simulador oficial da Caixa ({PARAMS_ATUALIZADOS_EM})" | 30/80 | à mão + data do motor | sim | 🟡 30% e 80% escritos à mão. |
| 33 | 125% zera a entrada; retomados: menor valor | regra | à mão | sim | OK. |
| 55 | "Regras conferidas no simulador da Caixa em 2026-10. Conteúdo educativo: confirme o seu caso com o banco." | data | motor | sim | OK. |

---

### Onde o aviso legal está e onde falta

| Local | "não é aprovação" | "podem mudar" | mês/ano | "não é a Caixa/governo" |
|---|---|---|---|---|
| Footer (global) | sim | **não** | **não** | **não** (só "não somos banco nem correspondente") |
| Resultado do simulador (Resultado:190) | sim | sim | sim, mas **à mão** "out/2026" | **não** |
| Ajustar (Ajustar:246) | sim | sim | **não** | **não** |
| Guia (todos os guias, Guia:88) | **não** | **não** | sim (motor) | **não** |
| /financiar-casa-sem-entrada/ | **não** (só a linha do Guia) | **não** | sim | **não** |
| Imóvel de ouro ([imovel]:460) | sim | **não** | sim (motor) | **não** (cita "Caixa" 6+ vezes) |
| /imoveis-de-ouro/ (lista) | **não** | **não** | **não** | parcial (não é banco/correspondente) |
| /midia-kit/ (235) | sim (nas regras de uso) | **não** | **não** | **sim** |
| /sobre/ (140-149) | sim | parcial | **não** | **sim** |
| /do-zero-a-chave/ | **não** | **não** | **não** | **não** |
| Home | **não** | **não** | **não** | **não** |
| João (Painel:66, Joao:65) | sim | **não** | **não** (só no payload) | parcial ("não sou banco") |
| E-mails do Recado (sequencias.ts) | **não** | **não** | **não** | **não** |
