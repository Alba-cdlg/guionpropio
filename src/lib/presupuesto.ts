/*
 * Calculadora de presupuesto orientativo.
 * Acceso: la tarjeta de /contacto guarda nombre, email y fecha en localStorage;
 * /presupuesto comprueba esa marca (caduca a los 7 días).
 * Las respuestas se guardan en localStorage para que el bloque de cálculo las use.
 */

export const CLAVE_ACCESO = "gp-acceso";
export const CLAVE_RESPUESTAS = "gp-presupuesto-respuestas";
export const DIAS_ACCESO = 7;

export interface Acceso {
  nombre: string;
  email: string;
  fecha: string; // ISO
}

export function guardarAcceso(nombre: string, email: string) {
  const acceso: Acceso = { nombre, email, fecha: new Date().toISOString() };
  localStorage.setItem(CLAVE_ACCESO, JSON.stringify(acceso));
}

export function leerAcceso(): Acceso | null {
  try {
    const crudo = localStorage.getItem(CLAVE_ACCESO);
    if (!crudo) return null;
    const acceso = JSON.parse(crudo) as Acceso;
    if (!acceso.nombre || !acceso.email || !acceso.fecha) return null;
    const marcada = new Date(acceso.fecha).getTime();
    if (Number.isNaN(marcada)) return null;
    const caduca = marcada + DIAS_ACCESO * 24 * 60 * 60 * 1000;
    if (Date.now() > caduca) return null;
    return acceso;
  } catch {
    return null;
  }
}

export interface Respuestas {
  tipo_celebracion: string;
  tematica: string;
  fecha: string;
  tamano: string;
  duracion: string;
  zona: string;
  tiene_espacio: string;
  espacio_concreto: string;
  otro_espacio: string;
  servicio: string;
  nivel_tematica: string;
  servicios_estimar: string[];
  formato_catering: string;
  opcion_dj: string;
  idea: string;
}

export const RESPUESTAS_VACIAS: Respuestas = {
  tipo_celebracion: "",
  tematica: "",
  fecha: "",
  tamano: "",
  duracion: "",
  zona: "",
  tiene_espacio: "",
  espacio_concreto: "",
  otro_espacio: "",
  servicio: "",
  nivel_tematica: "",
  servicios_estimar: [],
  formato_catering: "",
  opcion_dj: "",
  idea: "",
};

export const TOTAL_PASOS = 8;

export const TIPOS_CELEBRACION = [
  "Cumpleaños",
  "Aniversario",
  "Celebración familiar",
  "Graduación",
  "Despedida",
  "Boda",
  "Otro",
];

export const TAMANOS = [
  "Hasta 20 personas",
  "21–40 personas",
  "41–70 personas",
  "71–120 personas",
  "Más de 120 personas",
];

export const DURACIONES = ["Hasta 4 horas", "5–7 horas", "8–10 horas", "Más de 10 horas"];

export const ZONAS = [
  "Oviedo y alrededores",
  "Gijón y alrededores",
  "Avilés y alrededores",
  "Otra zona de Asturias",
];

export const TIENE_ESPACIO = ["Ya tengo espacio", "Necesito ayuda para encontrarlo"];

/* Son espacios distintos: no agrupar ni eliminar aunque se parezcan. */
export const ESPACIOS = [
  "Marieva Palace",
  "Jardines del Llar",
  "Castillo de San Cucao",
  "Palacio de Villabona – Jardines del Llar",
  "La Quinta del Ynfanzón",
  "Palacio de la Magdalena",
  "Las Caldas Villa Termal",
  "Ruaquince",
  "Mestura",
  "Deloya Latores",
  "URH Zen Balagares",
  "Somió Park",
  "Hotel Oca Palacio de la Llorea",
  "Palacio de Moutas – Deloya",
  "Palacio de Agüera",
  "Palacio Marqués de Casa Estrada",
  "Palacio de la Riega",
  "Otro espacio",
];

export const SERVICIOS = [
  {
    valor: "Coordinación del día",
    descripcion: "Tú haces la planificación y yo me encargo de que, cuando llegue el día, todo siga el plan.",
  },
  {
    valor: "Organización parcial",
    descripcion: "Tú decides qué partes quieres llevar y cuáles prefieres delegar. Yo me encargo de las que necesites.",
  },
  {
    valor: "Organización integral",
    descripcion: "Me encargo de la planificación y coordinación del evento de principio a fin.",
  },
];

export const NIVELES_TEMATICA = [
  {
    valor: "Guiño",
    descripcion: "Invitaciones con aire temático y algún detalle con nombre propio.",
  },
  {
    valor: "Ambientación",
    descripcion: "Luz, decoración y papelería que parezcan sacadas de ese mundo.",
  },
  {
    valor: "Todo el evento dentro del universo",
    descripcion: "Lo anterior, más una actividad pensada para el grupo y un recuerdo para cada invitado.",
  },
];

export const SERVICIOS_ESTIMAR = [
  "Espacio",
  "Catering",
  "Decoración / atrezzo temático",
  "Música o DJ",
  "Fotografía o vídeo",
  "Animación o actividades",
  "Otros",
];

export const FORMATOS_CATERING = ["Cóctel o finger food", "Buffet completo", "Menú sentado"];

export const OPCIONES_DJ = ["DJ básico", "DJ con equipo", "DJ con iluminación y efectos"];

/* Punto de miles y símbolo detrás (2.590 €). Formato fijo: el Intl de es-ES
 * no agrupa las cifras de 4 dígitos y depende de los datos del navegador. */
export function euros(importe: number): string {
  return `${String(Math.round(importe)).replace(/\B(?=(\d{3})+(?!\d))/g, ".")} €`;
}

const OBLIGATORIO = "Este campo es obligatorio.";

export function validarPaso(paso: number, r: Respuestas): Record<string, string> {
  const e: Record<string, string> = {};
  if (paso === 1) {
    if (!r.tipo_celebracion) e["tipo_celebracion"] = OBLIGATORIO;
    if (!r.tematica.trim()) e["tematica"] = OBLIGATORIO;
    if (!r.fecha.trim()) e["fecha"] = OBLIGATORIO;
  }
  if (paso === 2 && !r.tamano) e["tamano"] = OBLIGATORIO;
  if (paso === 3 && !r.duracion) e["duracion"] = OBLIGATORIO;
  if (paso === 4) {
    if (!r.zona) e["zona"] = OBLIGATORIO;
    if (!r.tiene_espacio) e["tiene_espacio"] = OBLIGATORIO;
    if (r.tiene_espacio === "Ya tengo espacio") {
      if (!r.espacio_concreto) e["espacio_concreto"] = OBLIGATORIO;
      else if (r.espacio_concreto === "Otro espacio" && !r.otro_espacio.trim())
        e["otro_espacio"] = OBLIGATORIO;
    }
  }
  if (paso === 5 && !r.servicio) e["servicio"] = OBLIGATORIO;
  if (paso === 6 && !r.nivel_tematica) e["nivel_tematica"] = OBLIGATORIO;
  if (paso === 7) {
    if (r.servicios_estimar.includes("Catering") && !r.formato_catering)
      e["formato_catering"] = OBLIGATORIO;
    if (r.servicios_estimar.includes("Música o DJ") && !r.opcion_dj) e["opcion_dj"] = OBLIGATORIO;
  }
  return e;
}

const BASES: Record<string, number> = {
  "Coordinación del día": 400,
  "Organización parcial": 750,
  "Organización integral": 1500,
};
const MULT_TAMANO: Record<string, number> = {
  "Hasta 20 personas": 100, "21–40 personas": 115,
  "41–70 personas": 130, "71–120 personas": 150,
};
const MULT_DURACION: Record<string, number> = {
  "Hasta 4 horas": 100, "5–7 horas": 120, "8–10 horas": 140,
};
const MULT_TEMATICA: Record<string, number> = {
  "Guiño": 100, "Ambientación": 125, "Todo el evento dentro del universo": 150,
};
const PERSONAS_CATERING: Record<string, number> = {
  "Hasta 20 personas": 20, "21–40 personas": 30,
  "41–70 personas": 55, "71–120 personas": 95,
};
const PRECIOS_CATERING: Record<string, number> = {
  "Cóctel o finger food": 35, "Buffet completo": 50, "Menú sentado": 85,
};
const PRECIOS_DJ: Record<string, number> = {
  "DJ básico": 250, "DJ con equipo": 550, "DJ con iluminación y efectos": 850,
};
const SIN_IMPORTE = [
  "Decoración / atrezzo temático", "Fotografía o vídeo", "Animación o actividades", "Otros",
];

export type CalculoPresupuesto =
  | { tipo: "personalizada"; mensaje: string }
  | { tipo: "incompleto" }
  | {
      tipo: "automatico";
      honorarios: number;
      catering: number;
      dj: number;
      proveedores: number;
      total: number;
      espacio: 0 | null;
      personasCatering: number | null;
      pendientes: string[];
      avisoCatering: string | null;
    };

export function calcularPresupuesto(r: Respuestas): CalculoPresupuesto {
  if (r.tamano === "Más de 120 personas" || r.duracion === "Más de 10 horas") {
    return {
      tipo: "personalizada",
      mensaje: "Para este tipo de evento, prefiero prepararte una valoración personalizada. Reserva una videollamada y lo vemos con calma.",
    };
  }
  const base = BASES[r.servicio];
  const tamano = MULT_TAMANO[r.tamano];
  const duracion = MULT_DURACION[r.duracion];
  const tematica = MULT_TEMATICA[r.nivel_tematica];
  const incluyeCatering = r.servicios_estimar.includes("Catering");
  const incluyeDj = r.servicios_estimar.includes("Música o DJ");
  const personas = PERSONAS_CATERING[r.tamano];
  const precioCatering = PRECIOS_CATERING[r.formato_catering];
  const precioDj = PRECIOS_DJ[r.opcion_dj];
  if (base === undefined || tamano === undefined || duracion === undefined || tematica === undefined ||
      (incluyeCatering && (personas === undefined || precioCatering === undefined)) ||
      (incluyeDj && precioDj === undefined)) return { tipo: "incompleto" };

  // Producto escalado por 100³. Dividir entre 10 € y sumar medio divisor
  // antes del cociente entero implementa el redondeo con empates hacia arriba.
  const producto = base * tamano * duracion * tematica;
  const divisor = 10 * 100 * 100 * 100;
  const honorarios = Math.floor((producto + divisor / 2) / divisor) * 10;
  const catering = incluyeCatering && personas !== undefined && precioCatering !== undefined
    ? personas * precioCatering : 0;
  const dj = incluyeDj && precioDj !== undefined ? precioDj : 0;
  const pendientes = SIN_IMPORTE.filter((s) => r.servicios_estimar.includes(s))
    .map((s) => `${s}: A definir según necesidades y proveedores`);
  if (r.tiene_espacio === "Necesito ayuda para encontrarlo" && r.servicios_estimar.includes("Espacio")) {
    pendientes.push("Espacio: a definir");
  }
  if (r.zona === "Otra zona de Asturias") {
    pendientes.push("Desplazamiento: a definir según ubicación exacta y logística del evento");
  }
  return {
    tipo: "automatico", honorarios, catering, dj,
    proveedores: catering + dj, total: honorarios + catering + dj,
    espacio: r.tiene_espacio === "Ya tengo espacio" ? 0 : null,
    personasCatering: incluyeCatering && personas !== undefined ? personas : null,
    pendientes,
    avisoCatering: incluyeCatering && r.tiene_espacio === "Ya tengo espacio" && ESPACIOS.includes(r.espacio_concreto)
      ? "Algunos espacios trabajan con catering propio; la estimación final se ajustará según el menú y las condiciones del espacio."
      : null,
  };
}
