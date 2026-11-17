import { createFileRoute, Link } from "@tanstack/react-router";

import { DatosTitular, headLegal, PaginaLegal } from "@/components/site/PaginaLegal";
import { CONTACTO_EMAIL } from "@/lib/config";

export const Route = createFileRoute("/privacidad")({
  head: headLegal("Política de privacidad", "Cómo trata Guion Propio tus datos y qué guarda la web en tu navegador."),
  component: Privacidad,
});

function Privacidad() {
  return (
    <PaginaLegal titulo="Política de privacidad">
      <h2>Quién trata tus datos</h2>
      <DatosTitular titular="Alba Cañedo de la Grana (Guion Propio)" />

      <h2>Qué datos recojo</h2>
      <ul>
        <li>En la calculadora de presupuesto: tu nombre, tu email y las respuestas sobre tu evento. Son el tipo de celebración, el número de personas, la duración, la temática, la fecha, la zona, el espacio, el servicio, el nivel de temática, los servicios que necesitas y la idea que quieras contarme.</li>
        <li>Si reservas una videollamada: los datos que pide la página de reservas, como tu nombre y tu email.</li>
        <li>Si me escribes por email o WhatsApp: lo que me cuentes en tu mensaje.</li>
      </ul>

      <h2>Para qué los uso</h2>
      <ul>
        <li>Para darte el presupuesto orientativo de la calculadora.</li>
        <li>Para enviarte emails. Primero, una serie sobre cómo organizar tu evento, con la invitación a la videollamada. Después, cada dos semanas, ideas y ejemplos de eventos temáticos y consejos para organizar el tuyo.</li>
        <li>Para preparar la videollamada y la valoración de tu evento.</li>
        <li>Para responder a lo que me preguntes.</li>
      </ul>

      <h2>Con qué base legal</h2>
      <p>Tu consentimiento, que das al marcar la casilla de la calculadora. Puedes retirarlo cuando quieras. Lo que ya se hizo antes sigue siendo válido.</p>
      <p>Si me pides una valoración o un presupuesto, uso tus datos para prepararlo, porque me lo has pedido tú.</p>

      <h2>Quién más los trata por mi cuenta</h2>
      <p>No vendo ni cedo tus datos a nadie, salvo obligación legal. Para que todo funcione, uso estos servicios, que los tratan por mi cuenta:</p>
      <ul>
        <li>MailerLite (MailerLite Limited, Irlanda): guarda tu nombre, tu email y tus respuestas, envía los emails y me dice si los abres y en qué enlaces haces clic.</li>
        <li>Google (Google Ireland Ltd.): Gmail para el correo, y Google Calendar y Google Meet para las videollamadas.</li>
        <li>Lovable: aloja esta web y cuenta las visitas de forma anónima.</li>
      </ul>
      <p>Alguno de estos servicios puede tratar datos fuera del Espacio Económico Europeo. Cuando pasa, lo hace con las garantías que pide la normativa, como las cláusulas contractuales tipo.</p>

      <h2>Cuánto tiempo los guardo</h2>
      <p>Mientras sigas recibiendo mis emails o hasta que me pidas borrarlos. Puedes darte de baja con el enlace que va al pie de cada email.</p>
      <p>Los datos de una videollamada o de un presupuesto los guardo el tiempo necesario para gestionarlo y lo que marque la ley.</p>

      <h2>Tus derechos</h2>
      <p>Puedes pedirme acceder a tus datos, corregirlos, borrarlos, limitar su uso, llevártelos u oponerte a que los use. Escríbeme a <a href={`mailto:${CONTACTO_EMAIL}`} className="enlace">{CONTACTO_EMAIL}</a> y dime qué necesitas.</p>
      <p>Si crees que no lo he hecho bien, puedes reclamar ante la Agencia Española de Protección de Datos (aepd.es).</p>

      <h2 id="cookies" className="scroll-mt-28">Cookies</h2>
      <p>Aquí no hay cookies de publicidad ni de analítica. Esta web solo guarda en tu navegador dos cosas técnicas:</p>
      <ul>
        <li>que ya has visto el aviso de cookies, para no enseñártelo cada vez;</li>
        <li>tu acceso a la calculadora de presupuesto, que dura 7 días desde que dejas tus datos.</li>
      </ul>
      <p>Para saber cuántas personas visitan la web, uso las estadísticas de Lovable. Cuentan las páginas vistas, de dónde llega la gente, el país, el dispositivo, el tiempo que pasa en la web y en qué hace clic. No usan cookies, no guardan nada en tu navegador y no te identifican.</p>
      <p>Son necesarias para que la web funcione, no sirven para seguirte y no se comparten con nadie. Puedes borrarlas cuando quieras desde la configuración de tu navegador. Si lo haces, la calculadora te volverá a pedir el nombre y el email.</p>

      <p>Consulta también el <Link to="/aviso-legal" className="enlace">aviso legal</Link>.</p>
    </PaginaLegal>
  );
}
