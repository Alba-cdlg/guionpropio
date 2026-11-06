import { describe, expect, it } from "vitest";
import { calcularPresupuesto, euros, RESPUESTAS_VACIAS, type Respuestas } from "@/lib/presupuesto";

const respuestas = (cambios: Partial<Respuestas> = {}): Respuestas => ({
  ...RESPUESTAS_VACIAS, servicio: "Coordinación del día", tamano: "Hasta 20 personas",
  duracion: "Hasta 4 horas", nivel_tematica: "Guiño", zona: "Oviedo y alrededores",
  tiene_espacio: "Necesito ayuda para encontrarlo", ...cambios,
});
const automatico = (cambios: Partial<Respuestas> = {}) => {
  const r = calcularPresupuesto(respuestas(cambios));
  if (r.tipo !== "automatico") throw new Error("Se esperaba cálculo automático");
  return r;
};

describe("Ejemplos solicitados por Alba", () => {
  it("1: coordinación, hasta 20, hasta 4 h, guiño, sin servicios", () => {
    expect(automatico()).toMatchObject({ honorarios: 400, proveedores: 0, total: 400 });
  });
  it("2: coordinación 21–40, ambientación: empate redondeado hacia arriba", () => {
    expect(automatico({ tamano: "21–40 personas", nivel_tematica: "Ambientación" }))
      .toMatchObject({ honorarios: 580, proveedores: 0, total: 580 });
  });
  it("3: integral 21–40, 5–7 h, ambientación, catering cóctel", () => {
    expect(automatico({ servicio: "Organización integral", tamano: "21–40 personas", duracion: "5–7 horas",
      nivel_tematica: "Ambientación", servicios_estimar: ["Catering"], formato_catering: "Cóctel o finger food" }))
      .toMatchObject({ honorarios: 2590, catering: 1050, personasCatering: 30, proveedores: 1050, total: 3640 });
  });
  it("4: parcial 41–70, 8–10 h, universo, menú sentado y DJ equipo", () => {
    expect(automatico({ servicio: "Organización parcial", tamano: "41–70 personas", duracion: "8–10 horas",
      nivel_tematica: "Todo el evento dentro del universo", servicios_estimar: ["Catering", "Música o DJ"],
      formato_catering: "Menú sentado", opcion_dj: "DJ con equipo" }))
      .toMatchObject({ honorarios: 2050, catering: 4675, dj: 550, personasCatering: 55, proveedores: 5225, total: 7275 });
  });
  it.each(["Coordinación del día", "Organización parcial", "Organización integral"])("5: más de 120, %s, sin importes", (servicio) => {
    expect(calcularPresupuesto(respuestas({ servicio, tamano: "Más de 120 personas", servicios_estimar: ["Catering", "Música o DJ"] })))
      .toEqual({ tipo: "personalizada", mensaje: "Para este tipo de evento, prefiero prepararte una valoración personalizada. Reserva una videollamada y lo vemos con calma." });
  });
  it("6: otra zona de Asturias añade desplazamiento sin importe", () => {
    expect(automatico({ zona: "Otra zona de Asturias" })).toMatchObject({ total: 400,
      pendientes: ["Desplazamiento: a definir según ubicación exacta y logística del evento"] });
  });
});

describe("Reglas del cálculo", () => {
  it("más de 10 horas no devuelve ningún importe", () => {
    const resultado = calcularPresupuesto(respuestas({ duracion: "Más de 10 horas" }));
    expect(resultado.tipo).toBe("personalizada");
    expect(resultado).not.toHaveProperty("total");
  });
  it.each(["Oviedo y alrededores", "Gijón y alrededores", "Avilés y alrededores"])("sin desplazamiento en %s", (zona) => {
    expect(automatico({ zona }).pendientes).toEqual([]);
  });
  it("los servicios sin importe no suman al total", () => {
    const servicios_estimar = ["Decoración / atrezzo temático", "Fotografía o vídeo", "Animación o actividades", "Otros"];
    expect(automatico({ servicios_estimar })).toMatchObject({ total: 400, proveedores: 0,
      pendientes: servicios_estimar.map((s) => `${s}: A definir según necesidades y proveedores`) });
  });
  it("espacio existente cuesta cero y no es pendiente", () => {
    expect(automatico({ tiene_espacio: "Ya tengo espacio", servicios_estimar: ["Espacio"] }))
      .toMatchObject({ espacio: 0, pendientes: [], total: 400 });
  });
  it("espacio pendiente solo cuando se necesita ayuda y se marca", () => {
    expect(automatico({ servicios_estimar: ["Espacio"] })).toMatchObject({ espacio: null, pendientes: ["Espacio: a definir"], total: 400 });
    expect(automatico().pendientes).toEqual([]);
  });
  it.each(["Marieva Palace", "Otro espacio"])("catering y %s activan aviso", (espacio_concreto) => {
    expect(automatico({ tiene_espacio: "Ya tengo espacio", espacio_concreto, servicios_estimar: ["Catering"], formato_catering: "Cóctel o finger food" }).avisoCatering).not.toBeNull();
    expect(automatico({ tiene_espacio: "Ya tengo espacio", espacio_concreto }).avisoCatering).toBeNull();
  });
  it("catering sin espacio elegido no activa aviso", () => {
    expect(automatico({ servicios_estimar: ["Catering"], formato_catering: "Cóctel o finger food" }).avisoCatering).toBeNull();
  });
  it.each([["Hasta 20 personas", 20, 700], ["21–40 personas", 30, 1050], ["41–70 personas", 55, 1925], ["71–120 personas", 95, 3325]] as const)("personas representativas: %s", (tamano, personasCatering, catering) => {
    expect(automatico({ tamano, servicios_estimar: ["Catering"], formato_catering: "Cóctel o finger food" })).toMatchObject({ personasCatering, catering });
  });
  it.each([["Cóctel o finger food", 700], ["Buffet completo", 1000], ["Menú sentado", 1700]])("tarifa catering %s", (formato_catering, catering) => {
    expect(automatico({ servicios_estimar: ["Catering"], formato_catering: String(formato_catering) }).catering).toBe(catering);
  });
  it.each([["DJ básico", 250], ["DJ con equipo", 550], ["DJ con iluminación y efectos", 850]])("tarifa DJ %s", (opcion_dj, dj) => {
    expect(automatico({ servicios_estimar: ["Música o DJ"], opcion_dj: String(opcion_dj) }).dj).toBe(dj);
  });
  it("opciones anteriores no seleccionadas no suman", () => {
    expect(automatico({ formato_catering: "Menú sentado", opcion_dj: "DJ con equipo" }))
      .toMatchObject({ catering: 0, dj: 0, proveedores: 0, personasCatering: null, total: 400 });
  });
  it("no inventa tarifas para respuestas desconocidas o incompletas", () => {
    expect(calcularPresupuesto(respuestas({ servicio: "Desconocido" }))).toEqual({ tipo: "incompleto" });
    expect(calcularPresupuesto(respuestas({ servicios_estimar: ["Catering"] }))).toEqual({ tipo: "incompleto" });
  });
});

describe("Formato de importes pedido por Alba", () => {
  it("punto de miles y símbolo detrás, también con 4 cifras", () => {
    expect(euros(2590)).toBe("2.590 €");
    expect(euros(3640)).toBe("3.640 €");
    expect(euros(7275)).toBe("7.275 €");
  });
  it("sin separador por debajo del millar", () => {
    expect(euros(400)).toBe("400 €");
    expect(euros(1050)).toBe("1.050 €");
  });
});