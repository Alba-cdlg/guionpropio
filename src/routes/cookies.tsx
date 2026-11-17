import { createFileRoute, redirect } from "@tanstack/react-router";

// Las cookies se explican dentro de la política de privacidad.
export const Route = createFileRoute("/cookies")({
  beforeLoad: () => {
    throw redirect({ to: "/privacidad", hash: "cookies", statusCode: 301 });
  },
});
