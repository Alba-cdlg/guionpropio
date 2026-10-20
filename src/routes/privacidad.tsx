import { createFileRoute } from "@tanstack/react-router";

import { headLegal, PaginaLegal } from "@/components/site/PaginaLegal";

export const Route = createFileRoute("/privacidad")({
  head: headLegal("Privacidad"),
  component: Privacidad,
});

function Privacidad() {
  return <PaginaLegal titulo="Privacidad" />;
}
