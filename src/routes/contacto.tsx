import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

import { contactoSchema } from "@/lib/contacto";
import { enviarContacto } from "@/lib/contacto.functions";
import { INSTAGRAM_URL } from "@/lib/config";

const TITLE = "Cuéntame tu idea | Guion Propio";
const DESC = "Cuéntame qué quieres celebrar y con qué temática. La valoración inicial de tu evento es sin coste y sin compromiso.";

export const Route = createFileRoute("/contacto")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contacto,
});

type Campo = {
  name: string;
  label: string;
  type?: "email" | "text";
  area?: "corta" | "larga";
  required?: boolean;
};

const campos: Campo[] = [
  { name: "nombre", label: "Nombre", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "tipo_evento", label: "Tipo de evento" },
  { name: "tematica", label: "Temática o universo" },
  { name: "fecha_aproximada", label: "Fecha aproximada" },
  { name: "lugar", label: "Lugar o municipio" },
  { name: "personas", label: "Número aproximado de personas" },
  { name: "que_necesitas", label: "Qué necesitas que me encargue de organizar", area: "corta" },
  { name: "idea", label: "Cuéntame tu idea", area: "larga" },
];

const inputCls =
  "mt-2 block w-full rounded-md border border-medio bg-crema px-4 py-3 text-base text-tinta focus-visible:outline-guion aria-[invalid=true]:border-destructive";

function Contacto() {
  const [errores, setErrores] = useState<Record<string, string>>({});
  const [estado, setEstado] = useState<"idle" | "enviando" | "ok" | "fallo">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const datos = Object.fromEntries(fd.entries()) as Record<string, unknown>;
    datos["acepta_privacidad"] = fd.get("acepta_privacidad") === "on";
    const r = contactoSchema.safeParse(datos);
    if (!r.success) {
      const errs: Record<string, string> = {};
      for (const i of r.error.issues) errs[String(i.path[0])] ??= i.message;
      setErrores(errs);
      const primero = Object.keys(errs)[0];
      if (primero) document.getElementById(primero)?.focus();
      return;
    }
    setErrores({});
    setEstado("enviando");
    try {
      await enviarContacto({ data: r.data });
      setEstado("ok");
    } catch {
      setEstado("fallo");
    }
  }

  if (estado === "ok") {
    return (
      <div className="contenedor max-w-2xl pt-16 md:pt-24">
        <h1 className="text-4xl md:text-6xl">¿Tienes una idea? Hablemos.</h1>
        <div role="status" className="mt-10 rounded-lg border-l-4 border-mostaza bg-piedra p-6 text-lg">
          Mensaje recibido. Tu idea ya está en buenas manos; en cuanto la revise, te escribo.
        </div>
      </div>
    );
  }

  return (
    <div className="contenedor max-w-2xl pt-12 md:pt-20">
      <h1 className="text-4xl md:text-6xl">
        ¿Tienes una idea? <span className="subrayado">Hablemos.</span>
      </h1>

      <form noValidate onSubmit={onSubmit} className="mt-10 space-y-6">
        {campos.map((c) => {
          const err = errores[c.name];
          const props = {
            id: c.name,
            name: c.name,
            "aria-invalid": err ? true : undefined,
            "aria-describedby": err ? `${c.name}-error` : undefined,
            "aria-required": c.required || undefined,
            className: inputCls,
          };
          return (
            <div key={c.name}>
              <label htmlFor={c.name} className="font-medium text-tinta">
                {c.label}
                {c.required && <span className="text-guion"> (obligatorio)</span>}
              </label>
              {c.area ? (
                <textarea {...props} rows={c.area === "larga" ? 7 : 3} />
              ) : (
                <input {...props} type={c.type ?? "text"} autoComplete={c.name === "nombre" ? "name" : c.name === "email" ? "email" : undefined} />
              )}
              {err && (
                <p id={`${c.name}-error`} className="mt-2 text-[0.95rem] text-destructive">
                  {err}
                </p>
              )}
            </div>
          );
        })}

        {/* Campo trampa contra spam: invisible para las personas */}
        <div aria-hidden="true" className="absolute left-[-9999px] h-px w-px overflow-hidden">
          <label htmlFor="web">No rellenes este campo</label>
          <input id="web" name="web" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <div>
          <div className="flex items-start gap-3">
            <input
              id="acepta_privacidad"
              name="acepta_privacidad"
              type="checkbox"
              className="mt-1 h-6 w-6 shrink-0 accent-guion"
              aria-invalid={errores["acepta_privacidad"] ? true : undefined}
              aria-describedby={errores["acepta_privacidad"] ? "acepta_privacidad-error" : undefined}
            />
            <label htmlFor="acepta_privacidad">
              [TEXTO LEGAL PENDIENTE] ·{" "}
              <Link to="/privacidad" className="enlace">
                Política de privacidad
              </Link>
            </label>
          </div>
          {errores["acepta_privacidad"] && (
            <p id="acepta_privacidad-error" className="mt-2 text-[0.95rem] text-destructive">
              {errores["acepta_privacidad"]}
            </p>
          )}
        </div>

        {estado === "fallo" && (
          <div role="alert" className="rounded-lg border-l-4 border-destructive bg-piedra p-4">
            No se ha podido enviar ahora mismo. Lo que has escrito sigue aquí: prueba de nuevo en un momento.
          </div>
        )}

        <button type="submit" className="btn btn-principal w-full sm:w-auto" disabled={estado === "enviando"}>
          {estado === "enviando" ? "Enviando…" : "Cuéntame tu idea"}
        </button>
      </form>

      <p className="mt-10">
        La valoración inicial es sin coste y sin compromiso. No hace falta que tengas todo cerrado ni que sepas exactamente qué necesitas.
      </p>
      <p className="mt-4">
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener" className="enlace inline-flex min-h-11 items-center">
          Instagram
        </a>
      </p>
    </div>
  );
}
