import { createFileRoute } from "@tanstack/react-router";

import { headLegal, PaginaLegal } from "@/components/site/PaginaLegal";

export const Route = createFileRoute("/cookies")({
  head: headLegal("Cookies"),
  component: Cookies,
});

function Cookies() {
  return <PaginaLegal titulo="Cookies" />;
}
