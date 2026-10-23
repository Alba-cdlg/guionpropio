import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

import { contactoSchema, opcionesAyuda } from "@/lib/contacto";
import { enviarContacto } from "@/lib/contacto.functions";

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
  area?: "larga";
  radio?: boolean;
  required?: boolean;
  placeholder?: string;
};

const campos: Campo[] = [
  { name: "nombre", label: "Nombre", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  {
    name: "tipo_evento",
    label: "Tipo de evento",
    placeholder: "Por ejemplo: cumpleaños, boda, aniversario, graduación, comida familiar…",
  },
  { name: "tematica", label: "Temática o universo" },
  { name: "fecha_aproximada", label: "Fecha aproximada" },
  { name: "lugar", label: "Lugar o municipio" },
  { name: "personas", label: "Número aproximado de personas" },
  { name: "que_necesitas", label: "¿En qué te gustaría que te ayudara?", radio: true, required: true },
  { name: "idea", label: "Cuéntame tu idea", area: "larga", required: true },
];

const inputCls =
  "mt-2 block w-full rounded-md border border-medio bg-crema px-4 py-3 text-base text-tinta placeholder:text-medio focus-visible:outline-guion aria-[invalid=true]:border-destructive";

function Error({ id, msg }: { id: string; msg?: string | undefined }) {
  if (!msg) return null;
  return (
    <p id={`${id}-error`} className="mt-2 text-[0.95rem] text-destructive">
      {msg}
    </p>
  );
}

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
      if (primero) (document.getElementById(primero) ?? document.querySelector<HTMLElement>(`[name="${primero}"]`))?.focus();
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
        <div role="status">
          <h1 className="text-4xl md:text-6xl">¡Gracias por contarme tu idea!</h1>
          <p className="mt-8 text-lg">
            Tu solicitud se ha enviado correctamente. La revisaré con calma y te escribiré con los siguientes pasos.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="contenedor max-w-2xl pt-12 md:pt-20">
      <h1 className="text-4xl md:text-6xl">
        ¿Tienes una idea? <span className="subrayado">Hablemos.</span>
      </h1>

      <p className="mt-8">
        Cuéntame qué te gustaría celebrar y lo que tengas pensado hasta ahora. No hace falta que tengas todo decidido: si algo todavía no lo sabes, puedes dejarlo en blanco o exponerme tus dudas.
      </p>
      <p className="mt-2 text-sm">Los campos con * son obligatorios.</p>

      <form noValidate onSubmit={onSubmit} className="mt-10 space-y-6">
        {campos.map((c) => {
          const err = errores[c.name];
          const asterisco = c.required && <span aria-hidden="true"> *</span>;
          if (c.radio) {
            return (
              <fieldset
                key={c.name}
                aria-required="true"
                aria-invalid={err ? true : undefined}
                aria-describedby={err ? `${c.name}-error` : undefined}
              >
                <legend className="font-medium text-tinta">
                  {c.label}
                  {asterisco}
                </legend>
                <div className="mt-3 space-y-2">
                  {opcionesAyuda.map((op, i) => (
                    <label
                      key={op}
                      className="flex min-h-12 cursor-pointer items-center gap-3 rounded-md border border-medio bg-crema px-4 py-3 has-[:checked]:border-guion has-[:checked]:bg-piedra"
                    >
                      <input
                        type="radio"
                        name={c.name}
                        value={op}
                        id={i === 0 ? c.name : undefined}
                        className="h-5 w-5 shrink-0 accent-guion"
                      />
                      <span>{op}</span>
                    </label>
                  ))}
                </div>
                <Error id={c.name} msg={err} />
              </fieldset>
            );
          }
          const props = {
            id: c.name,
            name: c.name,
            placeholder: c.placeholder,
            "aria-invalid": err ? true : undefined,
            "aria-describedby": err ? `${c.name}-error` : undefined,
            "aria-required": c.required || undefined,
            className: inputCls,
          };
          return (
            <div key={c.name}>
              <label htmlFor={c.name} className="font-medium text-tinta">
                {c.label}
                {asterisco}
              </label>
              {c.area ? (
                <textarea {...props} rows={7} />
              ) : (
                <input {...props} type={c.type ?? "text"} autoComplete={c.name === "nombre" ? "name" : c.name === "email" ? "email" : undefined} />
              )}
              <Error id={c.name} msg={err} />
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
              aria-required="true"
              aria-invalid={errores["acepta_privacidad"] ? true : undefined}
              aria-describedby={errores["acepta_privacidad"] ? "acepta_privacidad-error" : undefined}
            />
            <label htmlFor="acepta_privacidad">
              [TEXTO LEGAL PENDIENTE] ·{" "}
              <Link to="/privacidad" className="enlace">
                Política de privacidad
              </Link>
              <span aria-hidden="true"> *</span>
            </label>
          </div>
          <Error id="acepta_privacidad" msg={errores["acepta_privacidad"]} />
        </div>

        {estado === "fallo" && (
          <div role="alert" className="rounded-lg border-l-4 border-destructive bg-piedra p-4">
            No se ha podido enviar ahora mismo. Lo que has escrito sigue aquí: prueba de nuevo en un momento.
          </div>
        )}

        <button type="submit" className="btn btn-principal w-full sm:w-auto" disabled={estado === "enviando"}>
          {estado === "enviando" ? "Enviando…" : "Enviar mi idea"}
        </button>
      </form>

      <p className="mt-10">
        La valoración inicial es sin coste y sin compromiso. Enviar este formulario no supone una contratación ni una reserva de fecha.
      </p>
    </div>
  );
}
