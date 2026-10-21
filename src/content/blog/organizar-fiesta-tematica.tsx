import { Link } from "@tanstack/react-router";

import type { Articulo } from "@/lib/blog";

export const articulo: Articulo = {
  slug: "organizar-fiesta-tematica",
  titulo: "Cómo organizar una fiesta temática sin perder la cabeza",
  fecha: "[FECHA DE PUBLICACIÓN DE LA WEB]",
  seoTitle: "Cómo organizar una fiesta temática sin agobios | Guion Propio",
  seoDescription:
    "Organizar una fiesta temática sin perder la cabeza es posible: qué decidir primero, cómo coordinar proveedores y cuándo compensa pedir ayuda.",
  imagen: "blog-organizar-fiesta-tematica",
  imagenEtiqueta: "blog-organizar-fiesta-tematica.jpg · horizontal 16:9 · Foto · mesa o detalle temático, luz cálida",
  imagenAlt:
    "Comedor de boda temática con velas blancas suspendidas, mesas vestidas con mantelería clara, pilas de libros, arreglos florales y sillas decoradas con bufandas de colores.",
  extracto:
    "Empieza siempre igual. Tienes una idea, te hace ilusión y en tu cabeza ya está todo montado: la mesa, la música, la cara de la gente al entrar.",
  Cuerpo,
};

function Cuerpo() {
  return (
    <>
      <p>
        Empieza siempre igual. Tienes una idea, te hace ilusión y en tu cabeza ya está todo montado: la mesa, la música, la cara de la gente al entrar.
      </p>
      <p>Luego abres una nota en el móvil. Y la lista empieza a crecer.</p>
      <p>
        Organizar una fiesta temática tiene algo especial: no solo hay que organizar una celebración, también hay que conseguir que parezca que pertenece a un mundo concreto. Y eso, sin un poco de orden, se convierte enseguida en otro motivo de estrés.
      </p>
      <p>
        No te voy a decir que no te agobies. Te voy a contar cómo lo ordeno yo, paso a paso, para que puedas hacerlo con calma. Y si en algún momento ves que prefieres delegar una parte, también te cuento cuándo compensa.
      </p>

      <h2>Por qué un evento temático agobia más de lo que parece</h2>
      <p>
        Antes de ordenar nada, ayuda saber de dónde viene el agobio. Casi nunca es por falta de ideas. Suele ser justo lo contrario: muchas ideas, muchas decisiones y todo a la vez.
      </p>
      <p>Vamos por partes: qué hace distinto a un evento temático y cómo darte cuenta a tiempo de que se te está yendo de las manos.</p>

      <h3>Organizar y tematizar a la vez</h3>
      <p>Un evento sin temática ya tiene su trabajo: espacio, comida, horarios, invitados, proveedores.</p>
      <p>Uno temático tiene todo eso. Y además, cada decisión pasa por una pregunta extra: ¿esto encaja con el universo?</p>
      <p>
        El catering ya no es solo “qué comemos”. La invitación ya no es solo una fecha y una dirección. Hasta la música tiene que ir en la misma línea.
      </p>
      <p>No es que sea más difícil. Es que hay el doble de decisiones.</p>

      <h3>Señales de que te estás liando</h3>
      <p>Hay algunas pistas bastante claras:</p>
      <ul>
        <li>Todo está en tu cabeza (y repartido en tres chats distintos).</li>
        <li>Decides cosas importantes a última hora porque «ya lo miraré».</li>
        <li>Has comprado decoración antes de saber cuánta gente viene.</li>
        <li>El presupuesto crece solo y no sabes muy bien en qué.</li>
      </ul>
      <p>Si te reconoces en alguna, no pasa nada. Tiene arreglo, y empieza por ordenar.</p>

      <h2>Empieza por lo que no cambia: fecha, invitados y presupuesto</h2>
      <p>
        Hay decisiones que puedes ir ajustando sobre la marcha y otras que sostienen todo lo demás. La fecha, el número de invitados y el presupuesto son de las segundas: si cambian, cambia casi todo.
      </p>
      <p>Por eso van primero. Y una vez cerradas, te ayudan a decidir otra cosa importante: hasta dónde llevar la temática.</p>

      <h3>Lo básico va antes que la decoración</h3>
      <p>
        Lo sé. Lo divertido es elegir el universo y empezar a imaginar la ambientación. Pero si empiezas por ahí, es fácil acabar con un dragón de dos metros que no cabe en el salón.
      </p>
      <p>Antes de nada, cierra tres cosas:</p>
      <ul>
        <li>
          <strong>La fecha</strong>, o al menos una opción principal y otra de reserva.
        </li>
        <li>
          <strong>Cuántas personas seréis</strong>, más o menos.
        </li>
        <li>
          <strong>Cuánto quieres gastar</strong> en total.
        </li>
      </ul>
      <p>Con eso ya puedes buscar espacio, pedir presupuestos y saber qué ideas son realistas. Todo lo demás se apoya en estas tres.</p>

      <h3>Cuánta temática cabe en tu presupuesto</h3>
      <p>La temática no es todo o nada. Puedes quedarte en un guiño, crear una ambientación o meter el evento entero dentro de ese mundo.</p>
      <p>Imagina un cumpleaños de 40 con temática de fantasía:</p>
      <ul>
        <li>
          <strong>Un guiño:</strong> invitaciones con aire de pergamino y un brindis con nombre propio.
        </li>
        <li>
          <strong>Una ambientación:</strong> luz cálida, madera, velas, algún mapa y una carta de bebidas que parezca sacada de una taberna.
        </li>
        <li>
          <strong>Todo el evento dentro de ese mundo:</strong> lo anterior, más una actividad pensada para el grupo y un detalle de recuerdo para cada invitado.
        </li>
      </ul>
      <p>
        Ninguna opción es mejor que otra. Lo importante es elegir el nivel que encaja con tu presupuesto y con tus invitados, y no intentar llegar a todo.
      </p>
      {/* FRASE OCULTA HASTA NUEVO AVISO (activar cuando exista el artículo «Cómo se trabaja la temática de un evento»):
      <p>Si quieres verlo con más detalle, aquí te explico <Link to="/blog/$slug" params={{ slug: "..." }}>Cómo se trabaja la temática de un evento</Link>.</p>
      */}

      <h2>Un calendario realista (con margen para imprevistos)</h2>
      <p>
        Con lo básico cerrado, toca ponerlo en el tiempo. No hace falta un cronograma milimétrico: basta con saber qué va antes, qué va después y dónde dejar un poco de margen.
      </p>
      <p>Porque un calendario que solo funciona si todo sale perfecto no es realista. Es optimista.</p>

      <h3>Qué decidir primero y qué puede esperar</h3>
      <p>No hace falta decidirlo todo a la vez. Ayuda pensar en tres bloques.</p>
      <p>
        <strong>Primero, lo que condiciona todo lo demás:</strong> el espacio, la fecha y los proveedores principales, como el catering. Si se te escapa alguno, te toca replantear el resto.
      </p>
      <p>
        <strong>Después, lo que da forma a la temática:</strong> decoración, papelería, música y actividades.
      </p>
      <p>
        <strong>Al final, los detalles:</strong> el cartel de bienvenida, la distribución de las mesas, el recuerdo para los invitados.
      </p>
      <p>
        ¿Con cuánta antelación? Depende del tipo de celebración, de la fecha y del espacio. Una boda no se prepara con los mismos tiempos que un cumpleaños, y un sábado de junio no es lo mismo que un martes de febrero.
      </p>
      <p>
        Mi consejo: en cuanto tengas la fecha y el número de invitados, ponte con el espacio y el catering. Si alguno no está disponible, cambia todo lo demás, así que cuanto antes lo sepas, mejor.
      </p>

      <h3>Por qué conviene dejar aire entre fases</h3>
      <p>Algo va a cambiar. Un proveedor que tarda en responder, alguien que confirma tarde, un material que no llega a tiempo.</p>
      <p>No es pesimismo. Es organización.</p>
      <p>Si planificas con el calendario justo, cualquier cambio te descoloca. Si dejas margen entre una fase y otra, lo vas encajando sin dramas.</p>

      <h2>Proveedores: menos, mejor coordinados</h2>
      <p>
        Cada proveedor que sumas es una conversación más, más mensajes y otra persona que puede entender la temática a su manera. Si uno mismo puede encargarse de varias cosas, mejor. Y si no, lo importante es que todos trabajen con la misma información.
      </p>
      <p>Para eso bastan dos cosas sencillas: una ficha de la temática para ellos y un documento con todo para ti.</p>

      <h3>Cómo explicarles la temática</h3>
      <p>Cada proveedor ve solo su parte del evento. Si no le cuentas el conjunto, interpretará la temática a su manera.</p>
      <p>
        Y ahí aparece el clásico: pides una tarta de ciencia ficción pensando en algo sobrio, en azul profundo y metal, y te llegan naves de colores.
      </p>
      <p>Para evitarlo, prepara una ficha corta y compártela con todos:</p>
      <ul>
        <li>El universo y el nivel de temática que quieres.</li>
        <li>Los colores.</li>
        <li>Dos o tres imágenes de referencia.</li>
        <li>
          Lo que <strong>no</strong> quieres ver.
        </li>
      </ul>
      <p>Con media página es suficiente.</p>

      <h3>Un solo documento con todo</h3>
      <p>Abre un documento o una hoja de cálculo y reúne ahí:</p>
      <ul>
        <li>El contacto de cada proveedor.</li>
        <li>Qué has contratado a cada uno y qué está ya pagado.</li>
        <li>Horarios de llegada, montaje y recogida.</li>
        <li>Quién tiene las llaves del espacio. (Sí, esto también.)</li>
      </ul>
      <p>
        Parece poca cosa. Pero cuando el día del evento alguien pregunte a qué hora llega la música, la respuesta estará en un sitio y no solo en tu memoria.
      </p>

      <h2>El día del evento: alguien tiene que estar pendiente (y no debes ser tú)</h2>
      <p>
        Llega el día y el trabajo cambia: ya no se trata de decidir, sino de que lo decidido ocurra. Y para eso hace falta alguien atento a los horarios, a lo que va llegando y a los pequeños imprevistos.
      </p>
      <p>Si esa persona eres tú, te pierdes tu propia fiesta. Hay dos cosas que lo evitan: dejar la coordinación en otras manos y tener un plan B a mano.</p>

      <h3>Delegar la coordinación</h3>
      <p>Este es el punto que más se olvida.</p>
      <p>
        Lo has organizado todo, llega el día… y te pasas la celebración contestando al teléfono, buscando una alargadera y comprobando si el catering ha llegado.
      </p>
      <p>Al final, quien más ganas tenía de celebrarlo es quien menos lo disfruta.</p>
      <p>
        Elige a una persona que se encargue de recibir a los proveedores, vigilar los horarios y resolver lo que surja. Puede ser alguien de confianza o una profesional. Lo importante es que no seas tú.
      </p>
      <p>Dale el documento del apartado anterior y explícale el plan unos días antes, no esa misma mañana.</p>

      <h3>El plan B que conviene tener preparado</h3>
      <p>No hace falta prever todos los imprevistos. Basta con los más probables:</p>
      <ul>
        <li>
          <strong>Si una parte es al aire libre:</strong> ¿dónde os metéis si el tiempo no acompaña?
        </li>
        <li>
          <strong>Si falla la música:</strong> una lista descargada en un móvil y un altavoz de reserva.
        </li>
        <li>
          <strong>Si un proveedor se retrasa:</strong> qué se puede adelantar o reordenar mientras tanto.
        </li>
        <li>
          <strong>Un kit básico:</strong> cinta adhesiva, tijeras, alargadera, cargadores, imperdibles.
        </li>
      </ul>
      <p>Con esto los imprevistos no desaparecen. Pero dejas de depender de una tirada de salvación el día del evento.</p>

      <h2>Cuándo compensa pedir ayuda</h2>
      <p>Organizar una fiesta temática por tu cuenta es posible. Con orden, un calendario realista y algo de margen, puede salir muy bien.</p>
      <p>Pero hay momentos en los que compensa contar con alguien:</p>
      <ul>
        <li>Cuando no tienes tiempo para buscar, comparar y coordinar proveedores.</li>
        <li>Cuando tienes clara la idea, pero no sabes cómo llevarla a cada parte del evento.</li>
        <li>Cuando quieres disfrutar del día sin estar pendiente de que todo funcione.</li>
      </ul>
      <p>Y no tiene por qué ser todo o nada. Puedo encargarme de la parte que necesites:</p>
      <ul>
        <li>
          <strong>Organización integral.</strong> Me encargo de la planificación y coordinación del evento de principio a fin.
        </li>
        <li>
          <strong>Organización parcial.</strong> Tú decides qué partes quieres llevar y cuáles prefieres delegar. Yo me encargo de las que necesites.
        </li>
        <li>
          <strong>Coordinación del día del evento.</strong> Tú haces la planificación y yo me encargo de que, cuando llegue el día, todo siga el plan.
        </li>
      </ul>
      <p>
        Si buscas una organizadora de eventos en Asturias, trabajo en Oviedo, Gijón, Avilés y alrededores. La planificación y el seguimiento también pueden hacerse online.
      </p>
      <p>
        Cada evento tiene un presupuesto personalizado, con mis honorarios separados de lo que corresponde a proveedores y otros gastos. Así sabes desde el principio qué estás pagando y a quién.
      </p>
      <p>
        <Link to="/" hash="que-puedo-hacer-por-ti" className="enlace">
          Qué puedo hacer por ti
        </Link>
      </p>

      <h2>¿Tienes una fiesta temática en mente?</h2>
      <p>
        Cuéntamela. No importa si todavía está un poco verde ni si no sabes qué parte quieres delegar. Lo vemos con calma y te digo qué puedo hacer por ti.
      </p>
      <p>La valoración inicial es sin coste y sin compromiso.</p>
      <p className="mt-8!">
        <Link to="/contacto" className="btn btn-principal">
          Cuéntame tu idea
        </Link>
      </p>
    </>
  );
}
