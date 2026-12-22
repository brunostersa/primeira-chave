import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { MODELOS } from "@/lib/modelos/modelos";

/**
 * Data do último commit que mexeu na página. Usar a data do build faria todo
 * deploy anunciar ao Google que todas as páginas mudaram.
 */
export function ultimaAlteracao(caminho: string): Date | undefined {
  try {
    const iso = execFileSync("git", ["log", "-1", "--format=%cI", "--", caminho], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    return iso ? new Date(iso) : undefined;
  } catch {
    return undefined;
  }
}

/** Páginas da rota única: o texto mora em src/lib/conteudo/textos/<arquivo>.ts. */
const PASTA_TEXTOS = "src/lib/conteudo/textos";
const TEXTOS_FONTE = readdirSync(PASTA_TEXTOS).map((f) => ({ f: `${PASTA_TEXTOS}/${f}`, s: readFileSync(`${PASTA_TEXTOS}/${f}`, "utf8") }));
export const fonteDoTexto = (id: string) => TEXTOS_FONTE.find(({ s }) => new RegExp(`\\n  "?${id.replace(/^g-/, "")}"?: \\{`).test(s))?.f;

/** Arquivo da página no app: "/atalhos/registrato/" → src/app/(site)/atalhos/registrato/page.tsx */
export const arquivoDaPagina = (slug: string) => `src/app/(site)${slug.replace(/\/$/, "")}/page.tsx`;

/**
 * De onde vem o texto de uma página da árvore: page.tsx própria, o texto da rota única ou,
 * para os modelos de contrato, a lista de modelos. Usado pelo sitemap e pelo `dateModified`
 * do JSON-LD, para as duas datas baterem.
 */
export function fonteDaPagina(n: { id: string; slug: string; tipo: string }): string {
  if (n.tipo === "modelo" && MODELOS.some((m) => m.id === n.id)) return "src/lib/modelos/modelos.ts";
  const propria = arquivoDaPagina(n.slug);
  return existsSync(propria) ? propria : (fonteDoTexto(n.id) ?? propria);
}

/** Data ISO (AAAA-MM-DD) da última mudança no texto da página, para o `dateModified`. */
export function dataDaPagina(caminho: string, reserva: string): string {
  return ultimaAlteracao(caminho)?.toISOString().slice(0, 10) ?? reserva;
}
