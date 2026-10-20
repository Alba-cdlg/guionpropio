import { createServerFn } from "@tanstack/react-start";

import { contactoSchema } from "./contacto";

export const enviarContacto = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => contactoSchema.parse(data))
  .handler(async ({ data }) => {
    // Campo trampa relleno: lo damos por bueno sin guardar nada.
    if (data.web) return { ok: true };

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { web: _web, ...fila } = data;
    const { error } = await supabaseAdmin.from("contact_submissions").insert(fila);
    if (error) {
      console.error("contact_submissions insert failed", error.message);
      throw new Error("No se pudo guardar");
    }
    return { ok: true };
  });
