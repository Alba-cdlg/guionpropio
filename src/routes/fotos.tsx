import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

import { Imagen } from "@/components/site/Imagen";
import { categorias, filtrar, fotos, mostrarFiltros } from "@/lib/fotos";
import { cn } from "@/lib/utils";

const TITLE = "Fotos de eventos temáticos | Guion Propio";
const DESC = "Montajes, procesos y detalles: así se lleva cada universo a una celebración temática en Asturias.";

export const Route = createFileRoute("/fotos")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Fotos,
});

function Fotos() {
  const [activa, setActiva] = useState<string | null>(null);
  const cats = categorias(fotos);
  const visibles = filtrar(fotos, activa);
  const nombreActiva = activa ? cats.find((c) => c.clave === activa)?.nombre : "Todas";

  return (
    <div className="contenedor pt-12 md:pt-20">
      <h1 className="text-5xl md:text-7xl">
        <span className="subrayado">Vuestros mundos</span>
      </h1>
      <p className="mt-6 max-w-2xl">
        Cada celebración puede tener su propio mundo. Aquí tienes algunas ideas de cómo podría verse el tuyo: de una
        boda en la Tierra Media a un cumpleaños en el Reino Champiñón.
      </p>

      {mostrarFiltros(fotos) && (
        <div role="group" aria-label="Filtrar por temática" className="mt-10 flex flex-wrap gap-2">
          {[{ clave: null as string | null, nombre: "Todas" }, ...cats].map((c) => {
            const sel = activa === c.clave;
            return (
              <button
                key={c.clave ?? "todas"}
                type="button"
                aria-pressed={sel}
                onClick={() => setActiva(c.clave)}
                className={cn(
                  "min-h-11 rounded-full border px-5 text-[0.95rem] font-medium transition-colors",
                  sel ? "border-guion bg-guion text-crema" : "border-medio bg-crema text-guion hover:bg-piedra",
                )}
              >
                {c.nombre}
              </button>
            );
          })}
        </div>
      )}
      <p className="sr-only" aria-live="polite">
        Mostrando: {nombreActiva}, {visibles.length} fotos
      </p>

      <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {visibles.map((f) => (
          <li key={f.imagen}>
            <article>
              <Imagen nombre={f.imagen} alt={f.alt} ratio="3 / 2" etiqueta={`${f.imagen}.jpg · horizontal 3:2`} />
              <p className="mt-4 text-sm font-medium text-medio">{f.categoria}</p>
              <h2 className="mt-1 text-2xl">{f.titulo}</h2>
              {f.etiqueta?.trim() && (
                <span className="mt-3 inline-block rounded-full border border-medio bg-crema px-3 py-1 text-sm text-tinta">
                  {f.etiqueta}
                </span>
              )}
            </article>
          </li>
        ))}
      </ul>

      <div className="mt-20 text-center">
        <span className="raya block" aria-hidden>
          —
        </span>
        <p className="mt-4 font-display text-3xl text-guion md:text-4xl">Cada evento parte de una idea.</p>
        <Link to="/contacto" className="btn btn-principal mt-8">
          Cuéntame la tuya
        </Link>
      </div>
    </div>
  );
}
