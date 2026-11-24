import { Link } from "@tanstack/react-router";

import { Imagen } from "@/components/site/Imagen";
import type { Articulo } from "@/lib/blog";

export const articulo: Articulo = {
  slug: "ideas-evento-tematico",
  titulo: "Ideas para un evento temático y cómo llevarlo a cabo",
  fecha: "24 de noviembre de 2026",
  seoTitle: "Ideas para un evento temático, de principio a fin | Guion Propio",
  seoDescription:
    "Ideas para un evento temático que va más allá de la decoración: cómo llevar tu universo a la invitación, la mesa, la música y el recuerdo.",
  imagen: "blog-ideas-evento-tematico",
  imagenEtiqueta: "blog-ideas-evento-tematico.webp · horizontal 3:2",
  imagenAlt: "Boda inspirada en Juego de Tronos",
  extracto:
    "Imagina una boda inspirada en Juego de Tronos. Has elegido el universo, has encargado la decoración y el salón está precioso. Parece un castillo del Norte.",
  Cuerpo,
};

const enlaceOrganizar = (
  <Link to="/blog/$slug" params={{ slug: "organizar-fiesta-tematica" }} className="enlace">
    Cómo organizar una fiesta temática sin perder la cabeza
  </Link>
);

function Cuerpo() {
  return (
    <>
      <p>
        Imagina una boda inspirada en Juego de Tronos. Has elegido el universo, has encargado la decoración y el salón está
        precioso. Parece un castillo del Norte.
      </p>
      <p>
        Luego sale la comida. La de cualquier boda. Suena la lista de siempre. Y al final de la noche, nadie se lleva nada que
        recuerde dónde ha estado.
      </p>
      <p>No ha salido mal. Pero la temática se ha quedado en las paredes.</p>
      <p>
        Un evento temático funciona cuando el universo se nota en todo: en la invitación, al entrar, en la mesa, en la música y
        en lo que cada invitado se lleva a casa. Aquí tienes ideas para un evento temático pensado de principio a fin, con esa
        boda como ejemplo, y cómo llevarlo a cabo sin que se te vaya de las manos.
      </p>
      <p>Tranquilidad: esta boda acaba bastante mejor que las de la serie.</p>

      <h2>Por qué la temática no se queda en la decoración</h2>
      <p>La decoración es lo primero que se ve. Por eso es fácil pensar que ahí termina el trabajo.</p>
      <p>
        Pero un evento se vive por partes: se recibe, se entra, se come, se escucha y se recuerda. Antes de ver ideas para cada
        una, conviene tener claras dos cosas: qué une todo y hasta dónde quieres llegar.
      </p>

      <h3>Un hilo que lo une todo</h3>
      <p>La temática no es un adorno que se añade al final. Es el hilo que conecta cada decisión del evento.</p>
      <p>
        Eso no significa llenarlo todo de referencias. Significa que la invitación, la mesa y la música parezcan parte de la
        misma historia.
      </p>
      <p>
        Si alguien llega sin haber visto la serie, debería notar que todo encaja. Si la ha visto, debería encontrar los guiños.
      </p>

      <h3>Antes de las ideas: el universo y el nivel</h3>
      <p>
        Primero, el universo. En el ejemplo, Juego de Tronos. Pero puede ser cualquier historia, una época, una afición o un
        mundo entero.
      </p>
      <p>
        Después, hasta dónde quieres llevarlo. Puede ser un guiño, una ambientación o todo el evento dentro de ese mundo. Te lo
        explico con más detalle en {enlaceOrganizar}.
      </p>
      <p>
        El nivel cambia lo que hace falta preparar. Y también el presupuesto: si quieres ver cómo, aquí te cuento{" "}
        <Link to="/blog/$slug" params={{ slug: "presupuesto-evento-tematico" }} className="enlace">
          qué hay dentro del presupuesto de un evento temático
        </Link>
        .
      </p>
      <p>Las ideas que vienen a continuación sirven para cualquier nivel. Quédate con las que encajen con el tuyo.</p>

      <h2>La invitación y la llegada: donde empieza la historia</h2>
      <p>El evento empieza antes del evento. Empieza el día que tus invitados reciben la invitación.</p>
      <p>
        Y sigue en los primeros minutos, cuando llegan y todavía no saben muy bien qué se van a encontrar. Son dos momentos
        pequeños, pero marcan el tono de todo lo demás.
      </p>

      <h3>Una invitación que ya cuenta de qué va</h3>
      <p>La invitación es la primera pista. No hace falta que lo explique todo. Basta con que se note el universo.</p>
      <ul>
        <li>Un formato que encaje: papel con aire de pergamino y un sello de lacre.</li>
        <li>Un texto escrito como si llegara desde Poniente, sin perder la fecha, la hora y el lugar.</li>
        <li>Los colores de la temática, los mismos que verán después en el salón.</li>
      </ul>
      <p>
        Y una cosa importante: en un evento temático nadie tiene que ir disfrazado. Si te apetece que la gente se anime con algún
        detalle, dilo en la invitación. Y si no, dilo también. Así nadie llega con dudas.
      </p>

      <h3>Los primeros minutos</h3>
      <p>
        Lo que se ve al entrar se queda. Un cartel de bienvenida con el nombre de la boda, unos estandartes en la entrada o la luz
        de las velas bastan para que la gente entienda dónde está.
      </p>
      <p>
        Una idea: que la pareja tenga su propia casa, con su escudo y su lema, y que sea lo primero que vean los invitados.
      </p>
      <p>No hace falta montar un decorado en la puerta. Basta con que el cambio se note desde el primer paso.</p>

      <h2>Cómo ambientar un evento temático sin llenarlo de cosas</h2>
      <p>Aquí es donde suele ir casi todo el esfuerzo. Y donde más fácil es pasarse.</p>
      <p>
        Ambientar no es acumular objetos. Es elegir pocos elementos que trabajen juntos. Dos cosas hacen casi todo el trabajo: la
        luz y los colores, y unas pocas piezas bien elegidas.
      </p>

      <h3>Empieza por la luz y los colores</h3>
      <p>
        Antes de pensar en objetos, piensa en el ambiente. La luz y los colores cambian un espacio más que cualquier pieza
        suelta.
      </p>
      <p>
        Para una boda en Poniente: luz cálida, madera, velas y telas gruesas. Colores de castillo, con uno de acento que salga del
        escudo de la pareja.
      </p>
      <p>
        Elige dos o tres colores y repítelos en todo: invitación, mesas, tarta y detalles. Esa repetición es la que hace que todo
        parezca del mismo mundo.
      </p>

      <h3>Pocas piezas, bien elegidas</h3>
      <p>
        Un mapa de Poniente en la pared, los estandartes de las casas, el nombre de un lugar de la serie en cada mesa en lugar de
        un número. Son cosas pequeñas, pero cuentan la historia.
      </p>
      <p>
        Antes de comprar nada, mira el espacio. Algunos salones ya aportan mucho: la piedra y la madera hacen la mitad del
        trabajo. Otros piden más. Y algunos tienen sus propias normas, así que conviene preguntar antes qué se puede colocar.
      </p>
      <p>
        Si quieres ver cómo puede quedar, en{" "}
        <Link to="/fotos" className="enlace">
          Vuestros mundos
        </Link>{" "}
        tienes esta boda y otras ideas.
      </p>

      <div className="not-prose my-10">
        <Imagen
          nombre="blog-ideas-evento-tematico-interior"
          alt="Salón ambientado para una boda inspirada en Juego de Tronos"
          ratio="3 / 2"
          etiqueta="blog-ideas-evento-tematico-interior.webp · horizontal 3:2"
        />
      </div>

      <h2>Comida, bebida y música: la temática también se come (y se escucha)</h2>
      <p>
        La mesa y la música son dos de los momentos en los que más tiempo pasan tus invitados. Si la temática desaparece ahí, se
        nota.
      </p>
      <p>La buena noticia es que no hace falta un menú medieval. Muchas veces basta con nombrar, presentar y elegir bien.</p>

      <h3>Una carta con nombre propio</h3>
      <p>Da igual si es un cóctel, un buffet o un menú sentado: la temática puede entrar en cualquiera.</p>
      <ul>
        <li>Nombres de platos y bebidas inspirados en lugares y casas de Poniente.</li>
        <li>Un brindis con nombre propio.</li>
        <li>Una carta impresa con los mismos colores que la invitación.</li>
      </ul>
      <p>
        Si el espacio trabaja con su propio catering, pregunta pronto qué se puede adaptar. Así sabes con qué cuentas antes de
        decidir.
      </p>

      <h3>Una tarta que no se interprete a su manera</h3>
      <p>
        La tarta suele ser lo más visible de la mesa. Y también donde más fácil es que la temática se entienda de otra forma.
      </p>
      <p>
        Pides algo sobrio, con el escudo de la pareja, y te llega un dragón de colores. Para evitarlo, comparte con la pastelería
        y el catering una ficha corta: el universo, el nivel de temática, los colores, unas imágenes de referencia y lo que no
        quieres ver. En {enlaceOrganizar} te cuento cómo prepararla.
      </p>

      <h3>Una música que vaya en la misma línea</h3>
      <p>La música no tiene que ser la banda sonora de principio a fin. Pero sí tiene que encajar.</p>
      <p>
        Piensa en momentos: la llegada, la ceremonia, el banquete y la fiesta. La banda sonora en versión instrumental puede
        acompañar la llegada o la entrada de la pareja. Después, la fiesta puede sonar como cualquier otra.
      </p>
      <p>
        Puede ser una lista preparada con calma o un DJ. Si eliges DJ, pásale también la ficha de la temática. Y ten una lista
        descargada en el móvil, por si algo falla.
      </p>

      <h2>Un recuerdo para llevarse el universo a casa</h2>
      <p>Cuando acaba la fiesta, lo que queda son las fotos y lo que cada invitado se lleva a casa.</p>
      <p>Un recuerdo es la forma de cerrar la historia. No tiene que ser grande. Tiene que ser coherente.</p>
      <ul>
        <li>Algo pequeño que encaje con el universo y que se pueda usar o guardar.</li>
        <li>Una tarjeta con el escudo y el lema de la pareja, con los colores de la invitación.</li>
        <li>Un detalle para cada invitado, si quieres llevar la temática a todo el evento.</li>
      </ul>
      <p>Un recuerdo sencillo y bien pensado dice más que uno que no tiene que ver con nada.</p>

      <h2>Cómo llevarlo a cabo: una decisión por cada parte</h2>
      <p>Con tantas ideas, es fácil querer hacerlo todo. Y querer hacerlo todo es el camino más corto al agobio.</p>
      <p>Por eso ayuda tenerlo por escrito. Repasa el evento por partes y apunta una sola decisión en cada una:</p>
      <ul>
        <li>
          <strong>Invitación:</strong> formato, colores y si hay que ir de alguna manera.
        </li>
        <li>
          <strong>Llegada:</strong> qué se ve al entrar.
        </li>
        <li>
          <strong>Espacio:</strong> luz, colores y las pocas piezas que vas a usar.
        </li>
        <li>
          <strong>Comida y bebida:</strong> nombres, carta y tarta.
        </li>
        <li>
          <strong>Música:</strong> qué suena en cada momento.
        </li>
        <li>
          <strong>Recuerdo:</strong> qué se lleva cada invitado.
        </li>
      </ul>
      <p>Si una parte no te dice nada, déjala sencilla. No todas tienen que brillar igual.</p>

      <h2>Cuándo compensa pedir ayuda</h2>
      <p>
        Llevar la temática a todo el evento es posible por tu cuenta. Con una lista y algo de calma, puede salir muy bien.
      </p>
      <p>
        Pero cada parte es una decisión más, y cada proveedor, una conversación más. Si no tienes tiempo, o tienes clara la idea
        pero no sabes cómo llevarla a cada parte, puedo encargarme de la parte que necesites:
      </p>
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

      <h2>¿Quieres saber cuánto costaría tu evento temático?</h2>
      <p>
        Pruébalo con la calculadora. También te pregunta hasta dónde quieres llevar la temática. Responde unas pocas preguntas y
        tendrás un precio orientativo, con todo desglosado. No hace falta que lo tengas todo claro.
      </p>
      <p className="mt-8!">
        <Link to="/contacto" className="btn btn-principal">
          Calcula tu presupuesto orientativo
        </Link>
      </p>
    </>
  );
}
