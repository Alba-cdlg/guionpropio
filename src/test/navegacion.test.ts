import { describe, expect, it } from "vitest";
import { enlaceActivo } from "@/lib/navegacion";

describe("Active navigation from the current address", () => {
  it("marks Inicio on direct entry", () => {
    expect(enlaceActivo("/")).toBe("/");
  });
  it("marks Inicio with an anchor", () => {
    expect(enlaceActivo("/#que-puedo-hacer-por-ti")).toBe("/");
  });
  it("marks only Fotos on /fotos", () => {
    expect(enlaceActivo("/fotos")).toBe("/fotos");
  });
  it("marks Blog on /blog", () => {
    expect(enlaceActivo("/blog")).toBe("/blog");
  });
  it("marks Blog on article addresses", () => {
    expect(enlaceActivo("/blog/organizar-fiesta-tematica")).toBe("/blog");
  });
  it.each(["/presupuesto", "/aviso-legal", "/privacidad", "/cookies", "/contacto", "/blog-otro"])("marks nothing on %s", (ruta) => {
    expect(enlaceActivo(ruta)).toBeNull();
  });
});