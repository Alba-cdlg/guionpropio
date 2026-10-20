import { createFileRoute, Link } from "@tanstack/react-router";

import { Imagen } from "@/components/site/Imagen";
import { articulos } from "@/lib/blog";

const TITLE = "Blog de eventos temáticos | Guion Propio";
const DESC = "Ideas y pasos para organizar eventos y fiestas temáticas con calma, sin perder la cabeza por el camino.";

export const Route = createFileRoute("/blog/")({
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
  component: Blog,
});

function Blog() {
  return (
    <div className="contenedor pt-12 md:pt-20">
      <h1 className="text-5xl md:text-7xl">
        <span className="subrayado">Blog</span>
      </h1>
      <ul className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
        {articulos.map((a) => (
          <li key={a.slug}>
            <Link to="/blog/$slug" params={{ slug: a.slug }} className="group block rounded-lg">
              <Imagen nombre={a.imagen} alt={a.imagenAlt} ratio="16 / 9" etiqueta={a.imagenEtiqueta} />
              <h2 className="mt-5 text-2xl group-hover:underline group-hover:decoration-mostaza group-hover:decoration-2 group-hover:underline-offset-4">
                {a.titulo}
              </h2>
              <p className="mt-2 text-sm text-medio">{a.fecha}</p>
              <p className="mt-3 text-tinta">{a.extracto}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
