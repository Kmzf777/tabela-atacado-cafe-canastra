import { notFound } from "next/navigation";

// Fora do ar desde 05/12/2026 (decisão do Rafael): tabela antiga, sem link, com preços
// diferentes da tabela de atacado e da de distribuidores (/distribuidores, que continua no ar).
// Para voltar: mude para true.
const PAGINA_NO_AR = false;

export default function DistribuidorLayout({ children }: { children: React.ReactNode }) {
  if (!PAGINA_NO_AR) notFound();
  return children;
}
