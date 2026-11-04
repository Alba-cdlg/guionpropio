export function PaginaLegal({ titulo }: { titulo: string }) {
  return (
    <div className="contenedor max-w-3xl pt-16 md:pt-24">
      <h1 className="text-4xl md:text-6xl">{titulo}</h1>
      <p className="mt-8">Contenido pendiente. Esta página se completará antes de publicar la web.</p>
    </div>
  );
}

export const headLegal = (titulo: string) => () => ({
  meta: [
    { title: `${titulo} | Guion Propio` },
    { name: "description", content: `${titulo} de Guion Propio.` },
    { name: "robots", content: "noindex" },
    { property: "og:title", content: `${titulo} | Guion Propio` },
    { property: "og:description", content: `${titulo} de Guion Propio.` },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ],
});
