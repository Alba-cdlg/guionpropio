// Lista de tarjetas de la página Fotos.
// Para añadir una foto: sube el archivo a src/assets/imagenes/ con el siguiente número
// (fotos-07, fotos-08…) y añade una entrada AL PRINCIPIO de esta lista (las más recientes primero).

export type Foto = {
  /** Nombre del archivo sin extensión, en src/assets/imagenes/ */
  imagen: string;
  alt: string;
  categoria: string;
  titulo: string;
  /** Opcional: un dato extra. Si se deja vacío, no se muestra nada. */
  etiqueta?: string;
};

export const fotos: Foto[] = [
  {
    imagen: "fotos-06",
    alt: "Mesa de banquete de boda con decoración de El Señor de los Anillos.",
    categoria: "Bodas",
    titulo: "Boda temática con ambientación en El Señor de los Anillos",
  },
  { imagen: "fotos-05", alt: "[TEXTO ALTERNATIVO]", categoria: "[CATEGORÍA]", titulo: "[TÍTULO]", etiqueta: "[ETIQUETA]" },
  { imagen: "fotos-04", alt: "[TEXTO ALTERNATIVO]", categoria: "[CATEGORÍA]", titulo: "[TÍTULO]", etiqueta: "[ETIQUETA]" },
  { imagen: "fotos-03", alt: "[TEXTO ALTERNATIVO]", categoria: "[CATEGORÍA]", titulo: "[TÍTULO]", etiqueta: "[ETIQUETA]" },
  { imagen: "fotos-02", alt: "[TEXTO ALTERNATIVO]", categoria: "[CATEGORÍA]", titulo: "[TÍTULO]", etiqueta: "[ETIQUETA]" },
  { imagen: "fotos-01", alt: "[TEXTO ALTERNATIVO]", categoria: "[CATEGORÍA]", titulo: "[TÍTULO]", etiqueta: "[ETIQUETA]" },
];

const clave = (c: string) => c.trim().toLocaleLowerCase("es");

/** Categorías existentes (sin repetir, sin distinguir mayúsculas), en orden de aparición. */
export function categorias(lista: Foto[]): { clave: string; nombre: string }[] {
  const vistas = new Map<string, string>();
  for (const f of lista) {
    const k = clave(f.categoria);
    if (k && !vistas.has(k)) vistas.set(k, f.categoria.trim());
  }
  return [...vistas].map(([k, nombre]) => ({ clave: k, nombre }));
}

export function filtrar(lista: Foto[], categoria: string | null): Foto[] {
  if (!categoria) return lista;
  return lista.filter((f) => clave(f.categoria) === categoria);
}

/** La fila de filtros solo aparece con dos categorías o más. */
export function mostrarFiltros(lista: Foto[]): boolean {
  return categorias(lista).length >= 2;
}
