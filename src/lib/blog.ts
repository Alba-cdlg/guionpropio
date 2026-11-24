import type { ComponentType } from "react";

import { articulo as ideasEventoTematico } from "@/content/blog/ideas-evento-tematico";
import { articulo as organizarFiestaTematica } from "@/content/blog/organizar-fiesta-tematica";
import { articulo as presupuestoEventoTematico } from "@/content/blog/presupuesto-evento-tematico";

export type Articulo = {
  slug: string;
  titulo: string;
  fecha: string;
  seoTitle: string;
  seoDescription: string;
  /** Nombre del archivo de imagen (sin extensión) en src/assets/imagenes/ */
  imagen: string;
  imagenEtiqueta: string;
  imagenAlt: string;
  /** Primer párrafo del artículo, palabra por palabra. */
  extracto: string;
  Cuerpo: ComponentType;
};

// Para añadir un artículo: crea un archivo en src/content/blog/ y añádelo al principio de esta lista.
export const articulos: Articulo[] = [ideasEventoTematico, presupuestoEventoTematico, organizarFiestaTematica];

export const buscarArticulo = (slug: string) => articulos.find((a) => a.slug === slug);
