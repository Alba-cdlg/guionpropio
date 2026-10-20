import { urlImagen } from "@/lib/imagenes";
import { cn } from "@/lib/utils";

type Props = {
  /** Nombre fijo del archivo, sin extensión (p. ej. "fotos-01"). */
  nombre: string;
  alt: string;
  /** Proporción fija, p. ej. "3 / 2". Si no se indica, la imagen conserva la suya. */
  ratio?: string;
  /** Texto del marcador mientras no exista la foto. */
  etiqueta: string;
  prioridad?: boolean;
  className?: string;
};

export function Imagen({ nombre, alt, ratio, etiqueta, prioridad, className }: Props) {
  const src = urlImagen(nombre);
  if (!src) {
    return (
      <div
        role="img"
        aria-label={`Espacio para foto: ${etiqueta}`}
        className={cn(
          "flex items-center justify-center rounded-lg bg-piedra p-4 text-center text-sm text-tinta",
          className,
        )}
        style={{ aspectRatio: ratio ?? "3 / 2" }}
      >
        <span className="rounded-full border border-tinta/40 px-3 py-1">{etiqueta}</span>
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      loading={prioridad ? "eager" : "lazy"}
      fetchPriority={prioridad ? "high" : "auto"}
      decoding="async"
      className={cn("w-full rounded-lg object-cover object-center", className)}
      style={ratio ? { aspectRatio: ratio } : undefined}
    />
  );
}
