import { z } from "zod";

const OBLIGATORIO = "Este campo es obligatorio.";

export const accesoSchema = z.object({
  nombre: z.string().trim().min(1, { message: OBLIGATORIO }).max(120, { message: "Es un poco largo; ¿puedes resumirlo?" }),
  email: z
    .string()
    .trim()
    .min(1, { message: OBLIGATORIO })
    .email({ message: "Revisa el email, parece que falta algo." })
    .max(255),
  acepta_privacidad: z.literal(true, { errorMap: () => ({ message: OBLIGATORIO }) }),
});

export type AccesoInput = z.input<typeof accesoSchema>;
