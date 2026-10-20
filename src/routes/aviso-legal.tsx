import { createFileRoute } from "@tanstack/react-router";

import { headLegal, PaginaLegal } from "@/components/site/PaginaLegal";

export const Route = createFileRoute("/aviso-legal")({
  head: headLegal("Aviso legal"),
  component: AvisoLegal,
});

function AvisoLegal() {
  return <PaginaLegal titulo="Aviso legal" />;
}
