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
  {
    imagen: "fotos-05",
    alt: "Banquete de boda con bufandas y estandartes de las casas de Harry Potter, velas flotantes y varitas en cada plato.",
    categoria: "Bodas",
    titulo: "Boda temática con ambientación en Harry Potter",
  },
  {
    imagen: "fotos-04",
    alt: "Fiesta de cumpleaños con decoración de Star Wars: Halcón Milenario colgado del techo, tarta de Darth Vader y globo de R2-D2.",
    categoria: "Cumpleaños",
    titulo: "40 cumpleaños con ambientación en Star Wars",
  },
  {
    imagen: "fotos-03",
    alt: "Cóctel de boda al aire libre con un mapa de Poniente como seating plan y estandartes de las casas de Juego de Tronos.",
    categoria: "Bodas",
    titulo: "Boda temática con ambientación en Juego de Tronos",
  },
  {
    imagen: "fotos-02",
    alt: "Cumpleaños infantil en un jardín con photocall de The Legend of Zelda, globos verdes y dorados y castillo hinchable.",
    categoria: "Cumpleaños",
    titulo: "Cumpleaños de 12 años con ambientación en The Legend of Zelda",
  },
  {
    imagen: "fotos-01",
    alt: "Cumpleaños infantil al aire libre con decoración de Super Mario Bros: tarta de Mario, tuberías verdes, bloques sorpresa e hinchable.",
    categoria: "Cumpleaños",
    titulo: "Cumpleaños de 6 años con ambientación en Super Mario Bros.",
  },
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
