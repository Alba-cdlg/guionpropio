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
