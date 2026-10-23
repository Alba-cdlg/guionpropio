import { z } from "zod";

const OBLIGATORIO = "Este campo es obligatorio.";
const opcional = (max: number) => z.string().trim().max(max, { message: "Es un poco largo; ¿puedes resumirlo?" }).optional().default("");

export const opcionesAyuda = [
  "Organizar el evento de principio a fin.",
  "Organizar algunas partes.",
  "Coordinar el día del evento.",
  "Todavía no lo sé; necesito orientación.",
] as const;

export const contactoSchema = z.object({
  nombre: z.string().trim().min(1, { message: OBLIGATORIO }).max(120, { message: "Es un poco largo; ¿puedes resumirlo?" }),
  email: z
    .string()
    .trim()
    .min(1, { message: OBLIGATORIO })
    .email({ message: "Revisa el email, parece que falta algo." })
    .max(255),
  tipo_evento: opcional(200),
  tematica: opcional(300),
  fecha_aproximada: opcional(200),
  lugar: opcional(200),
  personas: opcional(100),
  que_necesitas: z.enum(opcionesAyuda, { errorMap: () => ({ message: OBLIGATORIO }) }),
  idea: z.string().trim().min(1, { message: OBLIGATORIO }).max(5000, { message: "Es un poco largo; ¿puedes resumirlo?" }),
  acepta_privacidad: z.literal(true, { errorMap: () => ({ message: OBLIGATORIO }) }),
  /** Campo trampa contra spam: debe llegar vacío. */
  web: z.string().optional().default(""),
});

export type ContactoInput = z.input<typeof contactoSchema>;
