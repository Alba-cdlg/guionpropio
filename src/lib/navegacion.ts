/** Match only the pathname, ignoring query strings and anchors. */
export function enlaceActivo(direccion: string): "/" | "/fotos" | "/blog" | null {
  const ruta = direccion.split(/[?#]/, 1)[0];
  if (ruta === "/") return "/";
  if (ruta === "/fotos") return "/fotos";
  if (ruta === "/blog" || ruta?.startsWith("/blog/")) return "/blog";
  return null;
}