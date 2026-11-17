import { createFileRoute, Link } from "@tanstack/react-router";

import { DatosTitular, headLegal, PaginaLegal } from "@/components/site/PaginaLegal";

export const Route = createFileRoute("/aviso-legal")({
  head: headLegal("Aviso legal", "Aviso legal de Guion Propio: datos de la titular y condiciones de uso de la web."),
  component: AvisoLegal,
});

function AvisoLegal() {
  const privacidad = <Link to="/privacidad" className="enlace">política de privacidad</Link>;
  return (
    <PaginaLegal titulo="Aviso legal">
      <p>La Ley 34/2002, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI), pide que aparezcan aquí los datos de quien está detrás de guionpropio.lovable.app («esta web»).</p>
      <DatosTitular titular={'Alba Cañedo de la Grana, con el nombre comercial Guion Propio ("la titular")'} />

      <h2>1. Para qué sirve esta web</h2>
      <p>Esta web cuenta qué hago, publica el blog y facilita el contacto. Aquí no se contrata nada. Cualquier servicio se acuerda después, por escrito y con su presupuesto.</p>
      <p>Al usarla, aceptas estas condiciones tal y como están publicadas en ese momento. Declaras ser mayor de edad y te comprometes a usarla de buena fe, sin causar daños a la web, a la titular ni a otras personas.</p>

      <h2>2. La calculadora de presupuesto</h2>
      <p>Para usar la calculadora hay que dejar el nombre y el email y aceptar la {privacidad}.</p>
      <p>El resultado es orientativo y no vinculante. Se calcula con tus respuestas y se muestra sin IVA. No es una oferta ni un presupuesto cerrado. El precio definitivo se fija por escrito, después de valorar el evento.</p>

      <h2>3. Propiedad intelectual</h2>
      <p>Los textos, las imágenes, el logotipo y el diseño de esta web son de la titular. No se pueden copiar, distribuir ni transformar sin su permiso.</p>
      <p>Las fotos están hechas con inteligencia artificial. Son recreaciones de mundos posibles, no eventos reales.</p>
      <p>Los títulos, nombres y logotipos de películas, series, libros o videojuegos que aparecen en ellas pertenecen a sus titulares. Se muestran como ejemplo de temática y no hay relación, patrocinio ni respaldo por su parte.</p>

      <h2>4. Enlaces a otras webs</h2>
      <p>Algunos enlaces llevan a servicios externos, como Instagram, WhatsApp o la página de reservas de Google Calendar. Lo que pase allí depende de sus propias condiciones.</p>

      <h2>5. Legislación aplicable</h2>
      <p>Estas condiciones se rigen por la legislación española. Para el tratamiento de tus datos, consulta la {privacidad}.</p>
    </PaginaLegal>
  );
}
