import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const API = "https://connect.mailerlite.com/api";
const GRUPO = "Generador de presupuesto";
const t = z.string().max(2000);

const Entrada = z.object({
  email: z.string().email().max(255),
  fields: z.object({
    name: t, tipo_celebracion: t, personas: t, duracion: t, tematica: t, fecha_evento: t,
    zona: t, espacio: t, servicio: t, nivel_tematica: t, servicios: t, idea: t,
  }),
});

async function ml(path: string, key: string, init?: RequestInit) {
  const res = await fetch(`${API}${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json", Accept: "application/json" },
  });
  const texto = await res.text();
  if (!res.ok) throw new Error(`MailerLite ${path} [${res.status}]: ${texto}`);
  return JSON.parse(texto || "{}");
}

export const enviarAMailerLite = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => Entrada.parse(d))
  .handler(async ({ data }) => {
    try {
      const key = process.env["MAILERLITE_API_KEY"];
      if (!key) throw new Error("Falta MAILERLITE_API_KEY");
      const grupos = await ml(`/groups?filter[name]=${encodeURIComponent(GRUPO)}&limit=100`, key);
      const grupo = (grupos.data as { id: string; name: string }[]).find((g) => g.name === GRUPO);
      if (!grupo) throw new Error(`No existe el grupo «${GRUPO}»`);
      await ml("/subscribers", key, {
        method: "POST",
        body: JSON.stringify({ email: data.email, status: "active", groups: [grupo.id], fields: data.fields }),
      });
      return { ok: true };
    } catch (e) {
      console.error("[MailerLite]", e);
      return { ok: false };
    }
  });
