import { describe, expect, it } from "vitest";

import { categorias, filtrar, mostrarFiltros, type Foto } from "@/lib/fotos";

const f = (categoria: string): Foto => ({ imagen: "x", alt: "", categoria, titulo: "t" });

describe("Filtros de Fotos", () => {
  it("agrupa categorías sin distinguir mayúsculas", () => {
    expect(categorias([f("Fantasía"), f("fantasía"), f("Gaming")]).map((c) => c.clave)).toEqual([
      "fantasía",
      "gaming",
    ]);
  });

  it("no muestra filtros con una sola categoría", () => {
    expect(mostrarFiltros([f("Fantasía"), f("FANTASÍA")])).toBe(false);
  });

  it("muestra filtros con dos categorías o más", () => {
    expect(mostrarFiltros([f("Fantasía"), f("Gaming")])).toBe(true);
  });

  it("filtra por categoría", () => {
    expect(filtrar([f("Fantasía"), f("Gaming")], "gaming")).toHaveLength(1);
  });
});
