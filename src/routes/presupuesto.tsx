import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { enviarAMailerLite } from "@/lib/mailerlite.functions";

import { VIDEOLLAMADA_URL } from "@/lib/config";
import {
  CLAVE_RESPUESTAS,
  DURACIONES,
  ESPACIOS,
  FORMATOS_CATERING,
  NIVELES_TEMATICA,
  OPCIONES_DJ,
  RESPUESTAS_VACIAS,
  SERVICIOS,
  SERVICIOS_ESTIMAR,
  TAMANOS,
  TIENE_ESPACIO,
  TIPOS_CELEBRACION,
  TOTAL_PASOS,
  ZONAS,
  calcularPresupuesto,
  euros,
  leerAcceso,
  validarPaso,
  type Acceso,
  type Respuestas,
} from "@/lib/presupuesto";

const TITLE = "Calcula tu presupuesto orientativo | Guion Propio";
const DESC = "Presupuesto orientativo para tu evento temático con Guion Propio.";
const resumenCorto = (r: Respuestas) =>
  [r.tipo_celebracion, r.tematica.trim(), r.fecha.trim(), r.tamano, r.duracion, r.zona]
    .filter(Boolean)
    .join(" · ");

export const Route = createFileRoute("/presupuesto")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Presupuesto,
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

function Opcion({
  nombre,
  valor,
  marcado,
  alElegir,
  descripcion,
}: {
  nombre: string;
  valor: string;
  marcado: boolean;
  alElegir: () => void;
  descripcion?: string;
}) {
  return (
    <label
      className={`flex cursor-pointer items-start gap-3 rounded-md border px-4 py-3 transition-colors ${
        marcado ? "border-guion bg-crema" : "border-medio/60 bg-crema/50"
      }`}
    >
      <input
        type="radio"
        name={nombre}
        value={valor}
        checked={marcado}
        onChange={alElegir}
        className="mt-1 h-5 w-5 shrink-0 accent-guion"
      />
      <span>
        <span className="font-medium text-tinta">{valor}</span>
        {descripcion ? <span className="mt-0.5 block text-[0.95rem] text-medio">{descripcion}</span> : null}
      </span>
    </label>
  );
}

function Casilla({
  valor,
  marcado,
  alCambiar,
}: {
  valor: string;
  marcado: boolean;
  alCambiar: () => void;
}) {
  return (
    <label
      className={`flex cursor-pointer items-center gap-3 rounded-md border px-4 py-3 transition-colors ${
        marcado ? "border-guion bg-crema" : "border-medio/60 bg-crema/50"
      }`}
    >
      <input
        type="checkbox"
        checked={marcado}
        onChange={alCambiar}
        className="h-5 w-5 shrink-0 accent-guion"
      />
      <span className="font-medium text-tinta">{valor}</span>
    </label>
  );
}

function Grupo({
  id,
  etiqueta,
  obligatorio = true,
  error,
  children,
}: {
  id: string;
  etiqueta: string;
  obligatorio?: boolean;
  error?: string | undefined;
  children: React.ReactNode;
}) {
  return (
    <fieldset id={id}>
      <legend className="font-medium text-tinta">
        {etiqueta}
        {obligatorio ? (
          <span aria-hidden="true"> *</span>
        ) : (
          <span className="text-medio"> (opcional)</span>
        )}
      </legend>
      <div className="mt-3 space-y-3">{children}</div>
      <Error id={id} msg={error} />
    </fieldset>
  );
}

const TITULOS_PASO: Record<number, string> = {
  1: "Tu evento",
  2: "Tamaño",
  3: "Duración",
  4: "Lugar",
  5: "Servicio",
  6: "Nivel de temática",
  7: "Servicios a estimar",
  8: "Cuéntame tu idea",
};

function Presupuesto() {
  const navigate = useNavigate();
  const [acceso, setAcceso] = useState<Acceso | null>(null);
  const [comprobado, setComprobado] = useState(false);
  const [generando, setGenerando] = useState(false);
  const [paso, setPaso] = useState(1);
  const [respuestas, setRespuestas] = useState<Respuestas>(RESPUESTAS_VACIAS);
  const [errores, setErrores] = useState<Record<string, string>>({});
  const [resumen, setResumen] = useState(false);

  useEffect(() => {
    const a = leerAcceso();
    if (!a) {
      void navigate({ to: "/contacto" });
      return;
    }
    setAcceso(a);
    setComprobado(true);
  }, [navigate]);

  const ultimoEnvio = useRef<string>("");
  useEffect(() => {
    if (!resumen || !acceso) return;
    const r = respuestas;
    const espacio =
      r.tiene_espacio === "Ya tengo espacio"
        ? r.espacio_concreto === "Otro espacio" ? r.otro_espacio.trim() : r.espacio_concreto
        : r.tiene_espacio;
    const payload = {
      email: acceso.email,
      fields: {
        name: acceso.nombre, tipo_celebracion: r.tipo_celebracion, personas: r.tamano,
        duracion: r.duracion, tematica: r.tematica.trim(), fecha_evento: r.fecha.trim(),
        zona: r.zona, espacio, servicio: r.servicio, nivel_tematica: r.nivel_tematica,
        servicios: r.servicios_estimar.join(", "), idea: r.idea.trim(),
      },
    };
    const firma = JSON.stringify(payload);
    if (firma === ultimoEnvio.current) return;
    ultimoEnvio.current = firma;
    enviarAMailerLite({ data: payload }).catch(() => {});
  }, [resumen, acceso, respuestas]);

  if (!comprobado || !acceso) {
    return <div className="contenedor max-w-2xl pt-12 md:pt-20" aria-hidden="true" />;
  }

  const set = <K extends keyof Respuestas>(campo: K, valor: Respuestas[K]) =>
    setRespuestas((r) => ({ ...r, [campo]: valor }));

  function toggleServicioEstimar(valor: string) {
    setRespuestas((r) => {
      const lista = r.servicios_estimar.includes(valor)
        ? r.servicios_estimar.filter((s) => s !== valor)
        : [...r.servicios_estimar, valor];
      return {
        ...r,
        servicios_estimar: lista,
        formato_catering: lista.includes("Catering") ? r.formato_catering : "",
        opcion_dj: lista.includes("Música o DJ") ? r.opcion_dj : "",
      };
    });
  }

  function guardarBorrador(r: Respuestas) {
    try {
      localStorage.setItem(
        CLAVE_RESPUESTAS,
        JSON.stringify({ nombre: acceso?.nombre ?? "", email: acceso?.email ?? "", ...r }),
      );
    } catch {
      /* sin espacio o modo privado: se pierde el borrador, no pasa nada */
    }
  }

  function siguiente() {
    const errs = validarPaso(paso, respuestas);
    if (Object.keys(errs).length > 0) {
      setErrores(errs);
      document.getElementById("paso")?.scrollIntoView({ block: "start" });
      return;
    }
    setErrores({});
    guardarBorrador(respuestas);
    if (paso === TOTAL_PASOS) {
      setResumen(true);
    } else {
      setPaso(paso + 1);
    }
    window.scrollTo({ top: 0 });
  }

  function anterior() {
    setErrores({});
    if (resumen) {
      setResumen(false);
    } else {
      setPaso(Math.max(1, paso - 1));
    }
    window.scrollTo({ top: 0 });
  }

  const calculo = resumen ? calcularPresupuesto(respuestas) : null;

  return (
    <div className="contenedor max-w-2xl pt-12 md:pt-20">
      <h1 className="text-4xl md:text-5xl">
        Vamos con tu evento, <span className="subrayado">{acceso.nombre}.</span>
      </h1>

      <div className="mt-10 rounded-2xl border border-medio bg-piedra/40 p-6 shadow-sm md:p-10">
        {resumen ? (
          <div>
            {calculo?.tipo === "automatico" && (
              <>
                <h2 className="text-2xl md:text-3xl">Tu presupuesto orientativo, {acceso.nombre}</h2>
                <p className="mt-4 text-tinta">{resumenCorto(respuestas)}</p>
                <dl className="mt-8 space-y-3">
                  <div className="flex flex-wrap justify-between gap-x-4 gap-y-1 border-b border-medio/30 pb-3">
                    <dt className="font-medium text-tinta">Honorarios de organización</dt>
                    <dd className="font-semibold text-guion">{euros(calculo.honorarios)}</dd>
                  </div>
                  <div className="flex flex-wrap justify-between gap-x-4 gap-y-1 border-b border-medio/30 pb-3">
                    <dt className="font-medium text-tinta">Proveedores estimados</dt>
                    <dd className="font-semibold text-guion">{euros(calculo.proveedores)}</dd>
                  </div>
                  {respuestas.servicios_estimar.includes("Catering") && (
                    <div className="flex flex-wrap justify-between gap-x-4 gap-y-1 pl-5 text-[0.95rem]">
                      <dt className="text-medio">Catering</dt>
                      <dd className="font-medium text-guion">{euros(calculo.catering)}</dd>
                    </div>
                  )}
                  {respuestas.servicios_estimar.includes("Música o DJ") && (
                    <div className="flex flex-wrap justify-between gap-x-4 gap-y-1 pl-5 text-[0.95rem]">
                      <dt className="text-medio">Música o DJ</dt>
                      <dd className="font-medium text-guion">{euros(calculo.dj)}</dd>
                    </div>
                  )}
                </dl>
                <div className="mt-6 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 rounded-md border border-guion bg-crema px-4 py-4">
                  <span className="text-lg font-semibold text-tinta">Precio orientativo total</span>
                  <span className="text-3xl font-bold text-guion md:text-4xl">{euros(calculo.total)}</span>
                </div>
                {calculo.personasCatering !== null && (
                  <p className="mt-4 text-[0.95rem] text-tinta">
                    Estimación de catering calculada sobre {calculo.personasCatering} personas dentro del tramo
                    seleccionado.
                  </p>
                )}
                {calculo.avisoCatering && <p className="mt-4 text-[0.95rem] text-tinta">{calculo.avisoCatering}</p>}
                {calculo.pendientes.length > 0 && (
                  <section className="mt-6 rounded-md border border-medio/40 p-4" aria-label="Pendiente de definir">
                    <h3 className="text-lg font-semibold text-tinta">Pendiente de definir</h3>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-[0.95rem] text-tinta">
                      {calculo.pendientes.map((concepto) => (
                        <li key={concepto}>{concepto}</li>
                      ))}
                    </ul>
                    <p className="mt-2 text-[0.95rem] text-tinta">
                      Estos conceptos no están sumados en el precio orientativo total.
                    </p>
                  </section>
                )}
                <p className="mt-6 text-[0.95rem] text-tinta">
                  Importes sin IVA. El IVA y los impuestos aplicables se detallarán en el presupuesto final.
                </p>
                <div className="mt-6 rounded-md border-l-4 border-mostaza bg-crema p-4">
                  <p className="text-[0.95rem] text-tinta">
                    Esta estimación es orientativa y no vinculante. No constituye un presupuesto, contrato ni
                    compromiso de precio. El importe final dependerá de la fecha, disponibilidad, proveedores,
                    necesidades concretas del evento y alcance definitivo del servicio. Las cantidades
                    correspondientes a proveedores son estimaciones y se confirmarán con presupuestos reales.
                  </p>
                </div>
                <div className="mt-8 space-y-3">
                  <a
                    href={VIDEOLLAMADA_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secundario w-full sm:w-auto"
                  >
                    Reserva una videollamada y lo vemos con calma
                  </a>
                  <button
                    type="button"
                    disabled={generando}
                    onClick={async () => {
                      setGenerando(true);
                      try {
                        const { crearPdfPresupuesto, descargarBlob } = await import("@/lib/pdfPresupuesto");
                        const blob = await crearPdfPresupuesto({
                          nombre: acceso.nombre,
                          resumen: resumenCorto(respuestas),
                          respuestas,
                          calculo,
                        });
                        descargarBlob(blob, "estimacion-guion-propio.pdf");
                      } finally {
                        setGenerando(false);
                      }
                    }}
                    className="btn w-full border border-guion text-guion disabled:cursor-wait disabled:opacity-50 sm:w-auto"
                  >
                    Descargar mi estimación en PDF
                  </button>
                  <p className="text-center sm:text-left">
                    <button
                      type="button"
                      onClick={() => {
                        setResumen(false);
                        setPaso(1);
                        window.scrollTo({ top: 0 });
                      }}
                      className="text-[0.95rem] text-medio underline underline-offset-4 transition-colors hover:text-guion"
                    >
                      Cambiar mis respuestas
                    </button>
                  </p>
                </div>
              </>
            )}
            {calculo?.tipo === "personalizada" && (
              <>
                <h2 className="text-2xl md:text-3xl">Tu evento, {acceso.nombre}</h2>
                <p className="mt-4 text-tinta">{resumenCorto(respuestas)}</p>
                <p className="mt-6 font-medium text-guion" role="status">
                  {calculo.mensaje}
                </p>
                <div className="mt-8 space-y-3">
                  <a
                    href={VIDEOLLAMADA_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secundario w-full sm:w-auto"
                  >
                    Reserva una videollamada y lo vemos con calma
                  </a>
                  <p className="text-center sm:text-left">
                    <button
                      type="button"
                      onClick={() => {
                        setResumen(false);
                        setPaso(1);
                        window.scrollTo({ top: 0 });
                      }}
                      className="text-[0.95rem] text-medio underline underline-offset-4 transition-colors hover:text-guion"
                    >
                      Cambiar mis respuestas
                    </button>
                  </p>
                </div>
              </>
            )}
          </div>
        ) : (
          <div id="paso">
            <p className="text-[0.95rem] font-medium text-medio" aria-live="polite">
              Paso {paso} de {TOTAL_PASOS}
            </p>
            <div
              className="mt-2 h-2 w-full overflow-hidden rounded-full bg-piedra"
              role="progressbar"
              aria-valuenow={paso}
              aria-valuemin={1}
              aria-valuemax={TOTAL_PASOS}
              aria-label={`Paso ${paso} de ${TOTAL_PASOS}`}
            >
              <div
                className="h-full rounded-full bg-mostaza transition-all"
                style={{ width: `${(paso / TOTAL_PASOS) * 100}%` }}
              />
            </div>

            <h2 className="mt-6 text-2xl md:text-3xl">{TITULOS_PASO[paso]}</h2>

            <div className="mt-6 space-y-6">
              {paso === 1 && (
                <>
                  <Grupo id="tipo_celebracion" etiqueta="Tipo de celebración" error={errores["tipo_celebracion"]}>
                    {TIPOS_CELEBRACION.map((t) => (
                      <Opcion
                        key={t}
                        nombre="tipo_celebracion"
                        valor={t}
                        marcado={respuestas.tipo_celebracion === t}
                        alElegir={() => set("tipo_celebracion", t)}
                      />
                    ))}
                  </Grupo>
                  <div>
                    <label htmlFor="tematica" className="font-medium text-tinta">
                      Temática o universo<span aria-hidden="true"> *</span>
                    </label>
                    <input
                      id="tematica"
                      type="text"
                      value={respuestas.tematica}
                      onChange={(e) => set("tematica", e.target.value)}
                      className={inputCls}
                      aria-required="true"
                      aria-invalid={errores["tematica"] ? true : undefined}
                      aria-describedby={errores["tematica"] ? "tematica-error" : undefined}
                    />
                    <Error id="tematica" msg={errores["tematica"]} />
                  </div>
                  <div>
                    <label htmlFor="fecha" className="font-medium text-tinta">
                      Fecha aproximada<span aria-hidden="true"> *</span>
                    </label>
                    <input
                      id="fecha"
                      type="text"
                      value={respuestas.fecha}
                      onChange={(e) => set("fecha", e.target.value)}
                      placeholder="Por ejemplo: junio de 2027"
                      className={inputCls}
                      aria-required="true"
                      aria-invalid={errores["fecha"] ? true : undefined}
                      aria-describedby={errores["fecha"] ? "fecha-error" : undefined}
                    />
                    <Error id="fecha" msg={errores["fecha"]} />
                  </div>
                </>
              )}

              {paso === 2 && (
                <Grupo id="tamano" etiqueta="¿Cuántas personas seréis?" error={errores["tamano"]}>
                  {TAMANOS.map((t) => (
                    <Opcion
                      key={t}
                      nombre="tamano"
                      valor={t}
                      marcado={respuestas.tamano === t}
                      alElegir={() => set("tamano", t)}
                    />
                  ))}
                </Grupo>
              )}

              {paso === 3 && (
                <Grupo id="duracion" etiqueta="¿Cuánto durará?" error={errores["duracion"]}>
                  {DURACIONES.map((d) => (
                    <Opcion
                      key={d}
                      nombre="duracion"
                      valor={d}
                      marcado={respuestas.duracion === d}
                      alElegir={() => set("duracion", d)}
                    />
                  ))}
                </Grupo>
              )}

              {paso === 4 && (
                <>
                  <Grupo id="zona" etiqueta="Zona" error={errores["zona"]}>
                    {ZONAS.map((z) => (
                      <Opcion
                        key={z}
                        nombre="zona"
                        valor={z}
                        marcado={respuestas.zona === z}
                        alElegir={() => set("zona", z)}
                      />
                    ))}
                  </Grupo>
                  <Grupo id="tiene_espacio" etiqueta="¿Ya tienes espacio?" error={errores["tiene_espacio"]}>
                    {TIENE_ESPACIO.map((t) => (
                      <Opcion
                        key={t}
                        nombre="tiene_espacio"
                        valor={t}
                        marcado={respuestas.tiene_espacio === t}
                        alElegir={() =>
                          setRespuestas((r) => ({
                            ...r,
                            tiene_espacio: t,
                            espacio_concreto: t === "Ya tengo espacio" ? r.espacio_concreto : "",
                            otro_espacio: t === "Ya tengo espacio" ? r.otro_espacio : "",
                          }))
                        }
                      />
                    ))}
                  </Grupo>
                  {respuestas.tiene_espacio === "Ya tengo espacio" && (
                    <div>
                      <label htmlFor="espacio_concreto" className="font-medium text-tinta">
                        ¿En qué espacio?<span aria-hidden="true"> *</span>
                      </label>
                      <select
                        id="espacio_concreto"
                        value={respuestas.espacio_concreto}
                        onChange={(e) =>
                          setRespuestas((r) => ({
                            ...r,
                            espacio_concreto: e.target.value,
                            otro_espacio: e.target.value === "Otro espacio" ? r.otro_espacio : "",
                          }))
                        }
                        className={inputCls}
                        aria-required="true"
                        aria-invalid={errores["espacio_concreto"] ? true : undefined}
                        aria-describedby={errores["espacio_concreto"] ? "espacio_concreto-error" : undefined}
                      >
                        <option value="" disabled>
                          Elige un espacio
                        </option>
                        {ESPACIOS.map((e) => (
                          <option key={e} value={e}>
                            {e}
                          </option>
                        ))}
                      </select>
                      <Error id="espacio_concreto" msg={errores["espacio_concreto"]} />
                    </div>
                  )}
                  {respuestas.tiene_espacio === "Ya tengo espacio" &&
                    respuestas.espacio_concreto === "Otro espacio" && (
                      <div>
                        <label htmlFor="otro_espacio" className="font-medium text-tinta">
                          ¿Cuál?<span aria-hidden="true"> *</span>
                        </label>
                        <input
                          id="otro_espacio"
                          type="text"
                          value={respuestas.otro_espacio}
                          onChange={(e) => set("otro_espacio", e.target.value)}
                          className={inputCls}
                          aria-required="true"
                          aria-invalid={errores["otro_espacio"] ? true : undefined}
                          aria-describedby={errores["otro_espacio"] ? "otro_espacio-error" : undefined}
                        />
                        <Error id="otro_espacio" msg={errores["otro_espacio"]} />
                      </div>
                    )}
                </>
              )}

              {paso === 5 && (
                <Grupo id="servicio" etiqueta="¿Qué servicio te encaja mejor?" error={errores["servicio"]}>
                  {SERVICIOS.map((s) => (
                    <Opcion
                      key={s.valor}
                      nombre="servicio"
                      valor={s.valor}
                      descripcion={s.descripcion}
                      marcado={respuestas.servicio === s.valor}
                      alElegir={() => set("servicio", s.valor)}
                    />
                  ))}
                </Grupo>
              )}

              {paso === 6 && (
                <Grupo
                  id="nivel_tematica"
                  etiqueta="¿Hasta dónde quieres llevar la temática?"
                  error={errores["nivel_tematica"]}
                >
                  {NIVELES_TEMATICA.map((n) => (
                    <Opcion
                      key={n.valor}
                      nombre="nivel_tematica"
                      valor={n.valor}
                      descripcion={n.descripcion}
                      marcado={respuestas.nivel_tematica === n.valor}
                      alElegir={() => set("nivel_tematica", n.valor)}
                    />
                  ))}
                </Grupo>
              )}

              {paso === 7 && (
                <>
                  <Grupo
                    id="servicios_estimar"
                    etiqueta="¿Qué servicios quieres que incluya en la estimación?"
                    obligatorio={false}
                  >
                    {SERVICIOS_ESTIMAR.map((s) => (
                      <Casilla
                        key={s}
                        valor={s}
                        marcado={respuestas.servicios_estimar.includes(s)}
                        alCambiar={() => toggleServicioEstimar(s)}
                      />
                    ))}
                  </Grupo>
                  {respuestas.servicios_estimar.includes("Catering") && (
                    <Grupo id="formato_catering" etiqueta="¿Qué formato de catering?" error={errores["formato_catering"]}>
                      {FORMATOS_CATERING.map((f) => (
                        <Opcion
                          key={f}
                          nombre="formato_catering"
                          valor={f}
                          marcado={respuestas.formato_catering === f}
                          alElegir={() => set("formato_catering", f)}
                        />
                      ))}
                    </Grupo>
                  )}
                  {respuestas.servicios_estimar.includes("Música o DJ") && (
                    <Grupo id="opcion_dj" etiqueta="¿Qué opción de música?" error={errores["opcion_dj"]}>
                      {OPCIONES_DJ.map((o) => (
                        <Opcion
                          key={o}
                          nombre="opcion_dj"
                          valor={o}
                          marcado={respuestas.opcion_dj === o}
                          alElegir={() => set("opcion_dj", o)}
                        />
                      ))}
                    </Grupo>
                  )}
                </>
              )}

              {paso === 8 && (
                <div>
                  <label htmlFor="idea" className="font-medium text-tinta">
                    Cuéntame lo que tienes en mente: la temática, los guiños que te gustaría incluir, si hay
                    algo imprescindible o cualquier detalle que creas que debería saber. No hace falta que lo
                    tengas todo claro. <span className="text-medio">(opcional)</span>
                  </label>
                  <textarea
                    id="idea"
                    rows={6}
                    value={respuestas.idea}
                    onChange={(e) => set("idea", e.target.value)}
                    className={inputCls}
                  />
                </div>
              )}
            </div>

            <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
              {paso > 1 ? (
                <button type="button" onClick={anterior} className="btn border border-guion text-guion">
                  Anterior
                </button>
              ) : (
                <span aria-hidden="true" />
              )}
              <button type="button" onClick={siguiente} className="btn btn-secundario">
                {paso === TOTAL_PASOS ? "Ver mi presupuesto" : "Siguiente"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
