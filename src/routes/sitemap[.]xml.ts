import { createFileRoute } from "@tanstack/react-router";

import { articulos } from "@/lib/blog";
import { SITE_URL } from "@/lib/config";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        const rutas = ["/", "/fotos", "/contacto", "/blog", ...articulos.map((a) => `/blog/${a.slug}`)];
        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${rutas.map((r) => `  <url><loc>${SITE_URL}${r}</loc></url>`).join("\n")}
</urlset>`;
        return new Response(xml, { headers: { "content-type": "application/xml; charset=utf-8" } });
      },
    },
  },
});
