import { z } from "zod";

const opcional = (max: number) => z.string().trim().max(max, { message: "Es un poco largo; ¿puedes resumirlo?" }).optional().default("");

export const contactoSchema = z.object({
  nombre: z.string().trim().min(1, { message: "Falta tu nombre." }).max(120, { message: "Es un poco largo; ¿puedes resumirlo?" }),
  email: z
    .string()
    .trim()
    .min(1, { message: "Falta tu email, para poder responderte." })
    .email({ message: "Revisa el email: parece que le falta algo." })
    .max(255),
  tipo_evento: opcional(200),
  tematica: opcional(300),
  fecha_aproximada: opcional(200),
  lugar: opcional(200),
  personas: opcional(100),
  que_necesitas: opcional(1000),
  idea: opcional(5000),
  acepta_privacidad: z.literal(true, { errorMap: () => ({ message: "Para enviarlo, marca la casilla de privacidad." }) }),
  /** Campo trampa contra spam: debe llegar vacío. */
  web: z.string().optional().default(""),
});

export type ContactoInput = z.input<typeof contactoSchema>;
