import type { ReactNode } from "react";

import { CONTACTO_EMAIL } from "@/lib/config";

export function PaginaLegal({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <div className="contenedor max-w-3xl pt-16 md:pt-24">
      <h1 className="text-4xl md:text-6xl">{titulo}</h1>
      <div className="prosa mt-8">{children}</div>
    </div>
  );
}

export function DatosTitular({ titular }: { titular: string }) {
  return (
    <ul className="!list-none !pl-0">
      <li><strong>Titular:</strong> {titular}</li>
      <li><strong>NIF:</strong> 71000003T</li>
      <li><strong>Email:</strong> <a href={`mailto:${CONTACTO_EMAIL}`} className="enlace">{CONTACTO_EMAIL}</a></li>
      <li><strong>Dirección:</strong> Oviedo, Asturias, España</li>
    </ul>
  );
}

export const headLegal = (titulo: string, descripcion: string) => () => ({
  meta: [
    { title: `${titulo} | Guion Propio` },
    { name: "description", content: descripcion },
    { name: "robots", content: "noindex" },
    { property: "og:title", content: `${titulo} | Guion Propio` },
    { property: "og:description", content: descripcion },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ],
});
