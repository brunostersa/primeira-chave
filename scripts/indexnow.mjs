// Avisa Bing, Yandex, Seznam e Naver (IndexNow) das páginas que mudaram neste deploy.
// O Bing alimenta a busca do ChatGPT e do Copilot: sem o aviso, uma página nova pode levar semanas
// para ser lida. O Google não usa IndexNow (lá vale o sitemap no Search Console).
//
//   node scripts/indexnow.mjs            (depois do deploy-ftp.mjs, que grava .deploy-enviados.json)
//   INDEXNOW_SECO=1 node scripts/indexnow.mjs   só mostra a lista
//
// A chave é pública por desenho: o arquivo public/<chave>.txt prova que o site é nosso.
// Falhar aqui nunca derruba o deploy.

import { existsSync, readFileSync } from "node:fs";

const SITE = "https://primeirachave.com.br";
const CHAVE = "e3f7d847cb9488fdf2d4507bd971b52f";
const SECO = process.env.INDEXNOW_SECO === "1";

if (!existsSync(".deploy-enviados.json")) {
  console.log("IndexNow: sem .deploy-enviados.json, nada a avisar.");
  process.exit(0);
}

// Só páginas que estão no sitemap (fora ficam imagens, scripts e rotas internas).
const noSitemap = new Set([...readFileSync("out/sitemap.xml", "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
const enviados = JSON.parse(readFileSync(".deploy-enviados.json", "utf8"));
const urls = [
  ...new Set(
    enviados
      .filter((f) => f === "index.html" || f.endsWith("/index.html"))
      .map((f) => `${SITE}/${f.replace(/index\.html$/, "")}`)
      .filter((u) => noSitemap.has(u)),
  ),
].slice(0, 10000);

if (!urls.length) {
  console.log("IndexNow: nenhuma página mudou.");
  process.exit(0);
}
console.log(`IndexNow: ${urls.length} páginas mudaram.`);
if (SECO) {
  console.log(urls.join("\n"));
  process.exit(0);
}

try {
  const r = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "content-type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: new URL(SITE).host, key: CHAVE, keyLocation: `${SITE}/${CHAVE}.txt`, urlList: urls }),
  });
  // 200 e 202 são aceitos; 403 = chave não encontrada no site (o arquivo ainda não subiu?).
  console.log(`IndexNow: resposta ${r.status}.`);
} catch (e) {
  console.log(`::warning::IndexNow falhou: ${e.message}`);
}
