import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

import { accesoSchema } from "@/lib/contacto";
import { guardarAcceso } from "@/lib/presupuesto";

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
  const navigate = useNavigate();
  const [errores, setErrores] = useState<Record<string, string>>({});

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const r = accesoSchema.safeParse({
      nombre: String(fd.get("nombre") ?? ""),
      email: String(fd.get("email") ?? ""),
      acepta_privacidad: fd.get("acepta_privacidad") === "on",
    });
    if (!r.success) {
      const errs: Record<string, string> = {};
      for (const i of r.error.issues) errs[String(i.path[0])] ??= i.message;
      setErrores(errs);
      const primero = Object.keys(errs)[0];
      if (primero) document.getElementById(primero)?.focus();
      return;
    }
    setErrores({});
    guardarAcceso(r.data.nombre, r.data.email);
    void navigate({ to: "/presupuesto" });
  }

  return (
    <div className="contenedor max-w-2xl pt-12 md:pt-20">
      <h1 className="text-4xl md:text-6xl">
        ¿Tienes una idea? <span className="subrayado">Hablemos.</span>
      </h1>

      <div className="mt-10 rounded-2xl border border-medio bg-piedra/40 p-6 shadow-sm md:p-10">
        <h2 className="text-2xl md:text-3xl">Calcula tu presupuesto orientativo</h2>
        <p className="mt-3">Déjame tu nombre y tu email y empezamos. Son unas pocas preguntas.</p>

        {nombreEnviado ? (
          <div role="status" className="mt-8">
            <p className="font-display text-2xl md:text-3xl">
              Perfecto, {nombreEnviado}. La calculadora estará disponible muy pronto.
            </p>
          </div>
        ) : (
          <form noValidate onSubmit={onSubmit} className="mt-8 space-y-6">
            <div>
              <label htmlFor="nombre" className="font-medium text-tinta">
                Tu nombre<span aria-hidden="true"> *</span>
              </label>
              <input
                id="nombre"
                name="nombre"
                type="text"
                autoComplete="name"
                placeholder="¿Cómo te llamas?"
                className={inputCls}
                aria-required="true"
                aria-invalid={errores["nombre"] ? true : undefined}
                aria-describedby={errores["nombre"] ? "nombre-error" : undefined}
              />
              <Error id="nombre" msg={errores["nombre"]} />
            </div>

            <div>
              <label htmlFor="email" className="font-medium text-tinta">
                Tu email<span aria-hidden="true"> *</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="tunombre@email.com"
                className={inputCls}
                aria-required="true"
                aria-invalid={errores["email"] ? true : undefined}
                aria-describedby={errores["email"] ? "email-error" : undefined}
              />
              <Error id="email" msg={errores["email"]} />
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
                  He leído y acepto la{" "}
                  <Link to="/privacidad" className="enlace">
                    política de privacidad
                  </Link>
                  . Me apunto para recibir emails de Guion Propio y puedo darme de baja cuando quiera.
                  <span aria-hidden="true"> *</span>
                </label>
              </div>
              <Error id="acepta_privacidad" msg={errores["acepta_privacidad"]} />
            </div>

            <button type="submit" className="btn btn-secundario w-full">
              Quiero mi presupuesto
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
