import { Link } from "@tanstack/react-router";

import type { Articulo } from "@/lib/blog";

export const articulo: Articulo = {
  slug: "presupuesto-evento-tematico",
  titulo: "Qué hay dentro del presupuesto de un evento temático (y cómo evitar sustos)",
  fecha: "12 de noviembre de 2026",
  seoTitle: "Presupuesto de un evento temático: qué incluye | Guion Propio",
  seoDescription:
    "Qué conceptos tiene el presupuesto de un evento temático, dónde suelen aparecer los sustos y cómo calcular una cifra orientativa antes de pedir presupuestos.",
  imagen: "blog-presupuesto-evento-tematico",
  imagenEtiqueta: "blog-presupuesto-evento-tematico.webp · horizontal 16:9",
  imagenAlt: "Mesa de banquete de boda con decoración de El Señor de los Anillos.",
  extracto:
    "Tienes la idea. Tienes la fecha, más o menos. Y tienes una pregunta que no te deja avanzar: ¿cuánto me va a costar esto?",
  Cuerpo,
};

function Cuerpo() {
  return (
    <>
      <p>
        Tienes la idea. Tienes la fecha, más o menos. Y tienes una pregunta que no te deja avanzar: ¿cuánto me va a costar esto?
      </p>
      <p>Así que preguntas. Y la respuesta casi siempre es la misma: "depende".</p>
      <p>
        Es verdad, depende. Pero dicho así no ayuda mucho. Para saber cuánto cuesta una fiesta temática, primero hay que
        entender qué hay dentro del presupuesto de un evento temático: qué conceptos lo forman, qué hace que suba y dónde se
        esconden los sustos.
      </p>
      <p>
        Eso es lo que te voy a contar. Sin cifras mágicas, porque cada evento es distinto. Pero con lo necesario para leer un
        presupuesto sin perderte y hacerte una idea antes de pedirlo.
      </p>

      <h2>Por qué el presupuesto de un evento temático parece un misterio</h2>
      <p>
        Si nunca has organizado algo así, un presupuesto es una lista de conceptos con una cifra al final. Y si no sabes qué
        hay detrás de cada línea, es difícil saber si es razonable.
      </p>
      <p>La buena noticia es que casi todo se explica con dos ideas: qué hace variar el precio y qué parte va a cada quien.</p>

      <h3>«Depende» no es una evasiva</h3>
      <p>El precio de un evento cambia según unas pocas cosas. Y casi siempre son las mismas:</p>
      <ul>
        <li>
          <strong>Cuántas personas seréis.</strong> Más invitados es más comida, más espacio y más coordinación.
        </li>
        <li>
          <strong>Cuántas horas dura.</strong> No es lo mismo una merienda de tarde que una celebración que empieza a mediodía
          y termina de madrugada.
        </li>
        <li>
          <strong>Cuánto quieres delegar.</strong> No cuesta igual que alguien lo organice todo que solo coordine el día.
        </li>
        <li>
          <strong>Hasta dónde llevas la temática.</strong> Un guiño, una ambientación o todo el evento dentro de ese mundo.
        </li>
      </ul>
      <p>
        Cuando alguien te dice «depende», en realidad te está diciendo «necesito saber estas cuatro cosas». Si las tienes más o
        menos claras, ya se puede hablar de números.
      </p>

      <h3>Dos partes que conviene no mezclar</h3>
      <p>Un presupuesto de evento tiene dos bloques muy distintos.</p>
      <p>
        Por un lado, los <strong>honorarios de organización</strong>: lo que cobra la persona que organiza y coordina.
      </p>
      <p>
        Por otro, los <strong>proveedores</strong>: el espacio, el catering, la música, la decoración. Lo que cuesta cada cosa
        que se contrata para el evento.
      </p>
      <p>
        Si las dos partes van juntas en una sola cifra, es imposible saber qué estás pagando. Por eso, en los presupuestos que
        preparo, van separadas. Así sabes desde el principio qué va para mí y qué va para cada proveedor.
      </p>

      <h2>Qué conceptos tiene un presupuesto, uno a uno</h2>
      <p>
        Con esas dos partes en la cabeza, vamos al detalle. No todos los eventos llevan todos estos conceptos, pero conviene
        conocerlos para que ninguno te pille por sorpresa.
      </p>
      <p>Primero los honorarios, después los proveedores y, al final, eso que a veces aparece como «a definir».</p>

      <h3>Los honorarios de organización</h3>
      <p>
        Es el trabajo de organizar: dar forma a la temática, planificar, buscar y coordinar proveedores, hacer el seguimiento y
        estar pendiente el día del evento.
      </p>
      <p>
        Lo que más pesa aquí es cuánto delegas. No es lo mismo organizarlo todo que encargarse solo de una parte o solo de
        coordinar el día. También influyen el número de personas, las horas y lo lejos que quieras llevar la temática.
      </p>

      <h3>Los proveedores</h3>
      <p>Aquí entra todo lo que se contrata para el evento. Los conceptos más habituales son estos:</p>
      <ul>
        <li>
          <strong>Espacio.</strong> Si ya lo tienes, este concepto desaparece. Si hay que buscarlo, depende de la fecha y del
          lugar.
        </li>
        <li>
          <strong>Catering.</strong> Suele calcularse por persona y cambia mucho según el formato: un cóctel no es lo mismo que
          un buffet o un menú sentado.
        </li>
        <li>
          <strong>Decoración y atrezzo temático.</strong> Lo que hace que el espacio parezca parte del universo elegido.
        </li>
        <li>
          <strong>Música o DJ.</strong> Desde una lista bien pensada hasta un DJ con iluminación.
        </li>
        <li>
          <strong>Fotografía o vídeo.</strong> Para que el día quede guardado.
        </li>
        <li>
          <strong>Animación o actividades.</strong> Juegos, talleres o cualquier cosa que meta a la gente dentro de la historia.
        </li>
      </ul>

      <h3>Lo que queda "a definir"</h3>
      <p>
        A veces un presupuesto inicial lleva conceptos sin importe: decoración «a definir», actividades «a definir».
      </p>
      <p>
        No es una trampa. Hay cosas que no se pueden calcular hasta saber qué quieres exactamente. No cuesta lo mismo un mapa en
        la pared que una sala entera ambientada.
      </p>
      <p>
        Lo importante es que esté escrito. Un «a definir» que ves desde el principio no es un susto. Lo que no aparece en
        ninguna parte, sí.
      </p>

      <h2>Dónde suelen aparecer los costes ocultos de un evento</h2>
      <p>
        Los sustos casi nunca vienen de lo grande. El espacio y el catering los tienes en la cabeza desde el primer día.
        Vienen de lo que nadie mencionó, o de lo que fue cambiando poco a poco.
      </p>
      <p>
        Así que vamos con las dos fuentes de sorpresas más habituales: lo que no estaba en la cuenta y los cambios sobre la
        marcha.
      </p>

      <h3>Lo que no estaba en la cuenta</h3>
      <p>Antes de dar un presupuesto por bueno, comprueba si aparecen estas cosas:</p>
      <ul>
        <li>
          <strong>El IVA.</strong> Pregunta si los importes lo incluyen o no.
        </li>
        <li>
          <strong>Los desplazamientos.</strong> Si el evento es lejos, alguien tiene que llegar hasta allí, y eso tiene un
          coste.
        </li>
        <li>
          <strong>Montaje y recogida.</strong> La decoración no se coloca sola. Pregunta si las horas de antes y de después
          están incluidas.
        </li>
        <li>
          <strong>Las condiciones del espacio.</strong> Algunos espacios trabajan con su propio catering o tienen sus normas.
          Conviene saberlo antes de elegir el resto.
        </li>
      </ul>
      <p>
        Nada de esto es raro. El problema solo aparece cuando te enteras al final. En las{" "}
        <Link to="/" className="enlace">
          preguntas frecuentes
        </Link>{" "}
        de la web te cuento cómo lo planteo yo.
      </p>

      <h3>Los cambios sobre la marcha</h3>
      <p>La otra gran fuente de sustos está en las decisiones que se van sumando.</p>
      <p>
        Diez invitados más. Una actividad que no estaba prevista. Una ambientación que empezó siendo un guiño y acabó ocupando
        el salón entero.
      </p>
      <p>
        Cada cambio tiene sentido por separado. Juntos, mueven el presupuesto. Por eso ayuda decidir pronto hasta dónde quieres
        llevar la temática. Si no sabes cómo elegir, en{" "}
        <Link to="/blog/$slug" params={{ slug: "organizar-fiesta-tematica" }} className="enlace">
          Cómo organizar una fiesta temática sin perder la cabeza
        </Link>{" "}
        te explico los tres niveles con un ejemplo.
      </p>
      <p>Y si quieres cambiar algo, sin problema. Lo importante es saber qué supone antes de decidir, no después.</p>

      <h2>Cómo hacerte una idea antes de pedir presupuestos</h2>
      <p>Ya sabes qué hay dentro. Queda la pregunta del principio: ¿cuánto podría costar el tuyo?</p>
      <p>
        No hace falta tenerlo todo decidido para hacerse una idea. Basta con unos pocos datos y una forma sencilla de
        juntarlos.
      </p>

      <h3>Los datos que necesitas</h3>
      <p>Con esto es suficiente para empezar:</p>
      <ul>
        <li>Qué celebras y, más o menos, cuándo.</li>
        <li>Cuántas personas seréis y cuántas horas durará.</li>
        <li>Qué parte quieres delegar.</li>
        <li>Hasta dónde quieres llevar la temática.</li>
        <li>Qué proveedores necesitas y si ya tienes espacio.</li>
      </ul>
      <p>No tienen que ser datos exactos. «Unas cuarenta personas» vale.</p>

      <h3>Una cifra orientativa para empezar</h3>
      <p>
        Para que no tengas que adivinar, he preparado una calculadora de presupuesto. Respondes a unas pocas preguntas sobre tu
        evento y te da un precio orientativo, con los honorarios y los proveedores separados y una lista de lo que queda por
        definir. Puedes descargarlo en PDF.
      </p>
      <p>
        Es orientativo y no vinculante. No es un presupuesto cerrado, sino un punto de partida para saber en qué cifras te
        mueves. Después, si quieres, lo vemos con calma en una videollamada.
      </p>

      <h2>Cuándo compensa pedir ayuda</h2>
      <p>
        Saber leer un presupuesto ya quita buena parte de la incertidumbre. Pero organizarlo todo es otra historia: comparar
        proveedores, cuadrar fechas, vigilar que el gasto no se dispare.
      </p>
      <p>Si te ves sin tiempo o con más dudas que certezas, puedo encargarme de la parte que necesites:</p>
      <ul>
        <li>
          <strong>Organización integral.</strong> Me encargo de la planificación y coordinación del evento de principio a fin.
        </li>
        <li>
          <strong>Organización parcial.</strong> Tú decides qué partes quieres llevar y cuáles prefieres delegar. Yo me
          encargo de las que necesites.
        </li>
        <li>
          <strong>Coordinación del día del evento.</strong> Tú haces la planificación y yo me encargo de que, cuando llegue el
          día, todo siga el plan.
        </li>
      </ul>
      <p>
        Si buscas eventos temáticos en Asturias, trabajo en Oviedo, Gijón, Avilés y alrededores. La planificación y el
        seguimiento también pueden hacerse online.
      </p>
      <p>
        Cada evento tiene un presupuesto personalizado, con mis honorarios separados de lo que corresponde a proveedores y
        otros gastos. La valoración inicial es sin coste y sin compromiso.
      </p>

      <h2>¿Quieres saber cuánto podría costar tu evento?</h2>
      <p>
        Pruébalo con la calculadora. Unas pocas preguntas y tendrás un precio orientativo, con todo desglosado. No hace falta
        que lo tengas todo claro.
      </p>
      <p className="mt-8!">
        <Link to="/contacto" className="btn btn-principal">
          Calcula tu presupuesto orientativo
        </Link>
      </p>
    </>
  );
}
