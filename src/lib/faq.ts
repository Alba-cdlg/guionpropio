export type GrupoFaq = { titulo: string; preguntas: { p: string; r: string }[] };

export const faq: GrupoFaq[] = [
  {
    titulo: "Precio y presupuesto",
    preguntas: [
      { p: "¿Cuánto cuesta?", r: "Depende de cada evento: el número de personas, la duración, lo que quieras delegar y cuánto se desarrolle la temática. Por eso cada proyecto tiene un presupuesto personalizado. La valoración inicial es sin coste y sin compromiso." },
      { p: "¿Puede haber costes que no espero?", r: "En el presupuesto separo mis honorarios de lo que corresponde a proveedores, desplazamientos y otros gastos, para que sepas desde el principio qué estás pagando y a quién. El IVA, los desplazamientos y cualquier cambio que apruebes se indican por escrito antes de contratar; no hay sorpresas sobre la marcha." },
      { p: "¿Puedo trabajar con un presupuesto ajustado?", r: "Sí. La temática puede adaptarse a distintos niveles: desde detalles y ambientación sencillos hasta una producción más completa. Antes de comprometernos, vemos qué es realista con el presupuesto del que partes." },
      { p: "¿Cómo se reserva la fecha?", r: "Una vez aprobada la propuesta, la fecha se reserva con la firma del presupuesto o contrato y el pago de una señal. El importe y las condiciones quedan por escrito antes de confirmar nada." },
      { p: "¿Qué pasa si tengo que cambiar la fecha o cancelar?", r: "Depende del momento, de lo que ya se haya gestionado y de los gastos realizados. Las condiciones de cambios y cancelaciones se indican en el presupuesto o contrato antes de reservar." },
      { p: "¿Los pagos a proveedores los hago yo o los gestionas tú?", r: "Depende del alcance que elijamos. En la propuesta queda claro qué gestiono yo, qué contratas directamente y qué parte corresponde a cada proveedor." },
    ],
  },
  {
    titulo: "Servicio y temáticas",
    preguntas: [
      { p: "¿Qué temáticas haces?", r: "La que quieras celebrar: una historia, una época, una afición o un mundo entero. No trabajo con un catálogo cerrado; cada evento parte de tu idea." },
      { p: "¿La temática tiene que ser friki?", r: "No tiene por qué serlo. Trabajo con cultura pop, gaming, anime, cómics, fantasía o ciencia ficción, pero también con otras aficiones, épocas, películas, series o mundos personales. Lo importante es que haya una temática detrás." },
      { p: "¿Qué tipo de celebraciones organizas?", r: "Cumpleaños, bodas, aniversarios, graduaciones, celebraciones familiares… Siempre con una temática detrás." },
      { p: "¿Puedes encargarte de la decoración, el catering o el entretenimiento?", r: "Puedo organizarlo y coordinarlo con proveedores adecuados a tu idea y a tu presupuesto. Mi trabajo es que la temática tenga coherencia en todo el evento, no necesariamente fabricar cada elemento yo misma." },
      { p: "¿Trabajas con proveedores que ya conozco?", r: "Sí. Si ya tienes espacio, catering, fotografía u otros proveedores, podemos incorporarlos al proyecto y yo encargarme de coordinarlos, según el alcance que elijamos." },
      { p: "¿Puedo usar personajes, logotipos o universos con derechos de autor?", r: "Podemos inspirarnos en un universo, una estética o una historia, pero hay que tener cuidado con marcas, personajes e imágenes protegidos. Para elementos muy identificativos, valoramos el caso y, si hace falta, planteamos una versión original inspirada." },
    ],
  },
  {
    titulo: "Cómo trabajo",
    preguntas: [
      { p: "¿Cómo es el proceso desde que te escribo?", r: "Primero hablamos de tu idea, la fecha, el lugar, el número de personas y qué parte quieres delegar. Con eso valoramos las opciones y te envío una propuesta con el alcance del servicio y el presupuesto. Si te encaja, cerramos la fecha y empezamos a organizarlo." },
      { p: "¿Tengo que tener las ideas claras para contratar?", r: "No. Puedes llegar con una idea muy concreta, con varias opciones entre las que dudas o solo con la intención de celebrar algo diferente. Empezamos por entender qué quieres conseguir y vemos cómo darle forma." },
      { p: "¿Con cuánta antelación tengo que contactarte?", r: "Cuanto antes, mejor: algunos espacios, proveedores y fechas señaladas se reservan con tiempo. Aun así, escríbeme aunque tu evento sea pronto y vemos si es viable hacerlo bien." },
      { p: "¿Qué necesito preparar yo?", r: "Al principio, la información básica: tipo de celebración, fecha aproximada, lugar, invitados, presupuesto orientativo y qué quieres delegar. Después, según el servicio, te iré pidiendo solo lo necesario para avanzar." },
      { p: "¿Puedo encargarme yo de una parte?", r: "Sí. Con la organización parcial tú decides qué llevas y qué delegas. Y si lo tienes todo organizado, puedo encargarme solo de la coordinación del día. Primero definimos qué incluye cada parte, para que sepas exactamente qué llevo yo, qué llevas tú y qué gestionan directamente los proveedores." },
      { p: "¿Cómo me aseguro de que el evento será como lo imagino?", r: "Antes de contratar definimos la idea, el alcance y el presupuesto. Durante la organización te mantengo al día y te consulto las decisiones importantes; la coordinación del día existe precisamente para que no tengas que estar pendiente de que todo se cumpla." },
      { p: "¿Y si algo falla el día del evento?", r: "Trabajo con un plan y con margen para imprevistos. Si surge un problema con un proveedor, el tiempo o la logística, me encargo de activar las alternativas posibles y de mantenerte al día de lo que afecte al evento." },
      { p: "¿Qué pasa si el proveedor cancela o no puede venir?", r: "Busco una alternativa lo antes posible. Por eso conviene trabajar con margen, confirmar los servicios por escrito y tener opciones de respaldo para los proveedores clave." },
    ],
  },
  {
    titulo: "Ubicación y condiciones",
    preguntas: [
      { p: "¿Dónde trabajas?", r: "Principalmente en Oviedo, Gijón, Avilés y alrededores, valorando la logística de cada evento. La planificación y el seguimiento pueden hacerse también online, así que si vives fuera pero celebras en Asturias, también puedo ayudarte. Los desplazamientos fuera de la zona habitual pueden afectar al presupuesto." },
      { p: "¿La información de mi evento es confidencial?", r: "Sí. Los detalles personales, el presupuesto y la organización se tratan con discreción. Si quisieras compartir algo del evento en redes o web, te lo consultaría antes." },
      { p: "¿Y si mi idea no se puede hacer?", r: "Te lo diré desde el principio y, si existe una alternativa real, te la propongo. Prefiero ser sincera antes que prometer algo que después no pueda cumplir." },
    ],
  },
];
