import { createFileRoute, notFound } from "@tanstack/react-router";

import { Imagen } from "@/components/site/Imagen";
import { buscarArticulo } from "@/lib/blog";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const a = buscarArticulo(params.slug);
    if (!a) throw notFound();
    return { slug: a.slug };
  },
  head: ({ params }) => {
    const a = buscarArticulo(params.slug);
    if (!a) return { meta: [{ title: "Artículo no encontrado | Guion Propio" }, { name: "robots", content: "noindex" }] };
    return {
      meta: [
        { title: a.seoTitle },
        { name: "description", content: a.seoDescription },
        { property: "og:title", content: a.seoTitle },
        { property: "og:description", content: a.seoDescription },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ArticuloPage,
});

function ArticuloPage() {
  const { slug } = Route.useLoaderData();
  const a = buscarArticulo(slug)!;
  const { Cuerpo } = a;
  return (
    <article className="contenedor pt-12 md:pt-20">
      <header className="mx-auto max-w-[68ch]">
        <h1 className="text-4xl md:text-6xl">{a.titulo}</h1>
        <p className="mt-5 text-medio">{a.fecha}</p>
      </header>
      <div className="mx-auto mt-10 max-w-5xl">
        <Imagen nombre={a.imagen} alt={a.imagenAlt} ratio="16 / 9" etiqueta={a.imagenEtiqueta} prioridad />
      </div>
      <div className="prosa mx-auto mt-10">
        <Cuerpo />
      </div>
    </article>
  );
}
