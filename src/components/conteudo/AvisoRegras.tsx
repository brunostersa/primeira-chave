import { AVISO_REGRAS } from "@/lib/conteudo/regras";

/** Aviso legal único: data das regras, "podem mudar", não é aprovação, não é a Caixa nem o governo. */
export function AvisoRegras({ className = "text-sm text-muted" }: { className?: string }) {
  return <p className={className}>{AVISO_REGRAS}</p>;
}
