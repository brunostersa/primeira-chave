import { describe, expect, it } from "vitest";
import { PARAMS } from "../financiamento/params";
import { REGRAS_MES, REGRAS_MES_CURTO } from "./regras";

describe("regras citadas à mão nos textos", () => {
  // Vários textos e exemplos (guias, Duvide, figuras) citam "30% da renda" e "80% da avaliação"
  // escritos à mão. Se o motor mudar, este teste falha para lembrar de revisá-los (grep por "30%" e "80%").
  it("comprometimento e cota continuam 30% e 80%", () => {
    expect(PARAMS.comp).toBe(30);
    expect(PARAMS.mcmvLtv).toBe(80);
    expect(PARAMS.sbpeLtvUsado).toBe(80);
  });

  it("a data das regras sai formatada", () => {
    expect(REGRAS_MES).toMatch(/^[a-zç]+ de \d{4}$/);
    expect(REGRAS_MES_CURTO).toMatch(/^[a-z]{3}\/\d{4}$/);
  });
});
