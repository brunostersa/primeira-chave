"use client";

import { useState } from "react";
import { PERFIL_EXEMPLO, type Perfil } from "@/lib/financiamento/engine";
import { evento } from "@/lib/evento";
import { Resultado } from "./Resultado";

/**
 * O simulador abre direto na ferramenta: controles de um lado, resultado do outro, tudo
 * recalculando na hora. Começa com os números do exemplo, que a pessoa troca pelos dela.
 *
 * `titulo`: o H1 da página (com a palavra-chave). Com ele, o simulador ocupa a tela inteira;
 * sem ele (embutido num guia), fica numa coluna só.
 */
export function Simulador({ titulo }: { titulo?: string }) {
  const [perfil, setPerfil] = useState<Perfil>(PERFIL_EXEMPLO);
  const [exemplo, setExemplo] = useState(true);

  return (
    <Resultado
      titulo={titulo}
      perfil={perfil}
      exemplo={exemplo}
      mudar={(patch) => {
        // Mexeu no exemplo: a partir daí os números são os da pessoa.
        setExemplo(false);
        setPerfil((p) => ({ ...p, ...patch }));
      }}
      onRefazer={() => {
        evento("sim_refazer");
        setPerfil(PERFIL_EXEMPLO);
        setExemplo(true);
      }}
    />
  );
}
