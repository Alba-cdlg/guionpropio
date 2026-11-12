import { createFileRoute, Link } from "@tanstack/react-router";

import { Imagen } from "@/components/site/Imagen";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { faq } from "@/lib/faq";

const TITLE = "Eventos temáticos en Asturias | Guion Propio";
const DESC =
  "Organizo eventos temáticos en Oviedo, Gijón, Avilés y alrededores que parten de tu universo y lo llevan a cada detalle. Valoración sin coste.";

export const Route = createFileRoute("/")({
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
  component: Inicio,
});

const pasos = [
  { t: "Me cuentas tu idea.", d: "Qué quieres celebrar, la temática, la fecha, el lugar y cuántas personas seréis, más o menos. No hace falta que lo tengas todo claro." },
  { t: "Lo valoramos.", d: "Te explico qué puedo hacer, qué no y cómo lo plantearía. La valoración inicial es sin coste y sin compromiso." },
  { t: "Propuesta y presupuesto.", d: "Te envío por escrito qué incluye el servicio, qué parte corresponde a los proveedores y el presupuesto previsto. Lo revisas con calma." },
  { t: "Organización y seguimiento.", d: "Me encargo de la parte que hayamos acordado y te mantengo al día. Online o en persona, según lo que haga falta." },
  { t: "El día del evento.", d: "Coordino proveedores, horarios e imprevistos. Tú solo tienes que disfrutarlo." },
];

const servicios = [
  { t: "Organización integral", d: "Me encargo de la planificación y coordinación del evento de principio a fin." },
  { t: "Organización parcial", d: "Tú decides qué partes quieres llevar y cuáles prefieres delegar. Yo me encargo de las que necesites." },
  { t: "Coordinación del día del evento", d: "Tú haces la planificación y yo me encargo de que, cuando llegue el día, todo siga el plan." },
];

function Raya() {
  return (
    <span className="raya mb-4 block" aria-hidden>
      —
    </span>
  );
}

function Inicio() {
  return (
    <>
      {/* 1 · Portada */}
      <section className="contenedor pt-10 pb-16 md:pt-16 md:pb-24">
        <h1 className="titular-portada aparece">
          Eventos escritos <br className="min-[480px]:hidden" />
          <span className="subrayado">a tu manera</span>
        </h1>
        <div className="mt-10 grid items-center gap-10 md:mt-14 md:grid-cols-[5fr_7fr] md:gap-14">
          <div className="aparece">
            <p className="text-xl leading-relaxed text-tinta md:text-2xl">
              Organizo eventos temáticos que parten de tu universo y lo llevan a cada detalle, para que solo tengas que disfrutarlo.
            </p>
            <Link to="/contacto" className="btn btn-principal mt-8">
              Cuéntame tu idea
            </Link>
          </div>
          <Imagen
            nombre="portada"
            alt="Mesa larga de madera al atardecer con un camino de mesa que imita un mapa antiguo, velas encendidas, helechos y tarjetas con forma de arco."
            ratio="3 / 2"
            etiqueta="portada.jpg · horizontal 3:2"
            prioridad
          />
        </div>
      </section>

      {/* 2 · ¿Te suena? */}
      <section className="bg-piedra py-16 md:py-24">
        <div className="contenedor max-w-3xl text-center">
          <h2 className="text-4xl md:text-5xl">¿Te suena?</h2>
          <p className="mt-8 font-display text-xl leading-snug text-tinta md:text-2xl">
            ¿Tienes una idea en mente pero no sabes muy bien por dónde empezar?
          </p>
          <p className="mt-5 font-display text-xl leading-snug text-tinta md:text-2xl">
            ¿O sabes perfectamente lo que quieres, pero no tienes tiempo —ni ganas— de encargarte de todo?
          </p>
        </div>
      </section>

      {/* 3 */}
      <section className="contenedor py-16 md:py-24">
        <div className="max-w-3xl">
          <Raya />
          <h2 className="text-3xl md:text-5xl">Organizar un evento lleva más de lo que parece</h2>
          <p className="mt-6">
            Buscar el espacio, comparar proveedores, cuadrar el presupuesto, coordinar horarios… Y cuando por fin llega el día, estar pendiente de si el catering ha llegado o de quién tiene las llaves.
          </p>
          <p className="mt-4 font-display text-xl text-guion md:text-2xl">
            Al final, quien más ganas tenía de celebrarlo es quien menos lo disfruta.
          </p>
        </div>
      </section>

      {/* 4 */}
      <section className="contenedor pb-16 md:pb-24">
        <div className="grid gap-8 md:grid-cols-[4fr_7fr] md:gap-16">
          <h2 className="text-4xl md:text-6xl">
            <span className="subrayado">Ahí entro yo</span>
          </h2>
          <div className="space-y-4">
            <p>
              Me encargo de organizar y coordinar eventos temáticos en Oviedo, Gijón, Avilés y alrededores (cuando la logística lo permita), para que tú puedas centrarte en lo importante: disfrutar del momento.
            </p>
            <p>
              Cumpleaños, bodas, aniversarios, graduaciones, celebraciones familiares... Si hay una temática detrás, podemos trabajar sobre ella y darle forma.
            </p>
            <p>
              La temática no es un añadido al final. Forma parte del evento desde el principio: universo, ambientación, actividades, detalles y todo aquello que tenga sentido para lo que quieres conseguir.
            </p>
          </div>
        </div>
      </section>

      {/* 5 · Cómo trabajo */}
      <section className="bg-piedra py-16 md:py-24">
        <div className="contenedor">
          <h2 className="text-4xl md:text-5xl">Cómo trabajo</h2>
          <ol className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
            {pasos.map((p, i) => (
              <li key={p.t} className="flex flex-col rounded-lg border border-medio/50 bg-crema p-6">
                <span className="font-display text-4xl text-medio" aria-hidden>
                  {i + 1}
                </span>
                <p className="mt-3">
                  <strong className="block font-semibold text-guion">{p.t}</strong>
                  <span className="mt-2 block text-[1rem]">{p.d}</span>
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 6 · Persona */}
      <section className="contenedor py-16 md:py-24">
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <div className="order-2 md:order-1">
            <h2 className="text-3xl md:text-5xl">
              Detrás de cada evento hay una persona.
              <br />
              <span className="subrayado">Y detrás de este proyecto, estoy yo</span>
            </h2>
            <div className="mt-8 space-y-4">
              <p>
                Me gustan las cosas bien hechas, pero también creo que organizar un evento no debería convertirse en otro motivo de estrés.
              </p>
              <p>Si para ti una temática es importante, para mí también lo será mientras estemos trabajando en ella.</p>
              <p>
                <strong className="font-semibold text-guion">Y si algo no se puede hacer… te lo diré.</strong> Prefiero decirte desde el principio que algo no está a mi alcance antes que prometerte algo que después no pueda cumplir.
              </p>
            </div>
          </div>
          <div className="order-1 mx-auto w-full max-w-md md:order-2">
            <Imagen
              nombre="alba-trabajando"
              alt="Alba, de Guion Propio, trabajando"
              etiqueta="alba-trabajando.jpg · vertical"
            />
          </div>
        </div>
      </section>

      {/* 7 · Servicios */}
      <section id="que-puedo-hacer-por-ti" className="scroll-mt-24 bg-piedra py-16 md:py-24">
        <div className="contenedor">
          <h2 className="text-4xl md:text-5xl">Qué puedo hacer por ti</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {servicios.map((s) => (
              <article key={s.t} className="rounded-lg border-t-4 border-guion bg-crema p-7">
                <h3 className="text-2xl">{s.t}</h3>
                <p className="mt-3">{s.d}</p>
              </article>
            ))}
          </div>
          <p className="mt-10 max-w-3xl">
            Cada evento tiene un presupuesto personalizado. La idea es que durante todo el proceso tengas claro qué estamos haciendo, cuánto cuesta y qué puedes esperar.
          </p>
          <div className="mt-8">
            <Link to="/contacto" className="btn btn-secundario">
              Solicita una valoración de tu evento
            </Link>
            <p className="mt-3 text-[1rem]">Sin coste y sin compromiso.</p>
          </div>
        </div>
      </section>

      {/* 8 · FAQ */}
      <section className="contenedor py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[4fr_8fr] lg:gap-16">
          <div>
            <h2 className="text-4xl md:text-5xl lg:sticky lg:top-28">Preguntas frecuentes</h2>
          </div>
          <div className="space-y-12">
            {faq.map((g) => (
              <div key={g.titulo}>
                <h3 className="font-sans text-sm font-semibold tracking-[0.12em] text-medio uppercase">{g.titulo}</h3>
                <Accordion type="multiple" className="mt-3 border-t border-medio/40">
                  {g.preguntas.map((q) => (
                    <AccordionItem key={q.p} value={q.p} className="border-medio/40">
                      <AccordionTrigger className="min-h-14 gap-4 py-4 font-display text-lg font-medium text-guion hover:no-underline md:text-xl [&>svg]:text-medio">
                        {q.p}
                      </AccordionTrigger>
                      <AccordionContent className="text-base leading-relaxed text-tinta">
                        {q.enlace ? (
                          <>
                            {q.r.slice(0, q.r.indexOf(q.enlace.texto))}
                            <Link to={q.enlace.destino} className="underline">{q.enlace.texto}</Link>
                            {q.r.slice(q.r.indexOf(q.enlace.texto) + q.enlace.texto.length)}
                          </>
                        ) : q.r}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9 · Cierre */}
      <section className="contenedor">
        <div className="bloque-marca rounded-xl bg-guion px-6 py-16 text-center md:px-12 md:py-20">
          <h2 className="text-4xl text-crema md:text-5xl">¿Tienes algo en mente?</h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-crema">
            Cuéntamelo. No importa si todavía está un poco verde. Para eso estoy aquí.
          </p>
          <Link to="/contacto" className="btn btn-secundario mt-8">
            Cuéntame tu idea
          </Link>
        </div>
      </section>
    </>
  );
}
