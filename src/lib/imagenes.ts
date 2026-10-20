// Carpeta única de imágenes: src/assets/imagenes/
// Cada espacio de la web pide su imagen por nombre (sin extensión), p. ej. "fotos-01".
// Si el archivo existe (.jpg, .png, .webp o su puntero .asset.json), se muestra;
// si no, el espacio muestra el marcador piedra con el nombre del archivo.

const archivos = import.meta.glob("/src/assets/imagenes/*", { eager: true }) as Record<
  string,
  { default: string | { url: string } }
>;

const mapa = new Map<string, string>();
for (const [ruta, mod] of Object.entries(archivos)) {
  const base = ruta.split("/").pop()!.toLowerCase();
  const nombre = base.replace(/\.asset\.json$/, "").replace(/\.(jpe?g|png|webp|avif)$/, "");
  const valor = typeof mod.default === "string" ? mod.default : mod.default?.url;
  if (valor) mapa.set(nombre, valor);
}

export function urlImagen(nombre: string): string | undefined {
  return mapa.get(nombre.toLowerCase());
}
