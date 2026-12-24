import type { SpreadTutorial } from './types'

const questionSource = {
  title: 'Escribir una pregunta — Joan Bunning',
  url: 'https://www.learntarot.com/less7.htm',
}

export const spreadTutorials: readonly SpreadTutorial[] = [
  {
    id: 'single',
    tabLabel: 'Una carta',
    icon: '✷',
    level: 1,
    eyebrow: 'Nivel 1 · Una carta',
    title: 'La tirada de una carta',
    summary:
      'Una sola carta responde a una pregunta concreta. Es la tirada más directa: te ayuda a observar un tema, recibir una orientación y decidir un primer paso.',
    steps: [
      {
        title: 'Prepara una pregunta abierta',
        detail:
          'Que empiece por «qué» o «cómo» y se centre en lo que tú puedes comprender o hacer. Evita las preguntas de sí o no y las que esperan una predicción.',
      },
      {
        title: 'Mira la carta completa',
        detail:
          'Observa la ilustración, su símbolo central y la orientación en que aparece. Una carta invertida no es «mala»: expresa el mismo tema de otra manera, a menudo como bloqueo, exceso o proceso interno.',
      },
      {
        title: 'Relaciona carta y pregunta',
        detail:
          'El significado general de la carta y el contexto de tu pregunta se interpretan juntos. No hay una única respuesta correcta: busca la lectura que te ayude a comprender mejor la situación.',
      },
      {
        title: 'Concreta un paso',
        detail:
          'Convierte la orientación en una acción pequeña y posible. La tirada no decide por ti ni anuncia lo que pasará.',
      },
    ],
    positions: [
      {
        number: 1,
        label: 'Mensaje de la tirada',
        meaning:
          'La carta se lee como una orientación única para la pregunta: qué conviene atender, qué actitud ayuda o qué paso puede abrir camino.',
      },
    ],
    examples: [
      {
        id: 'single-creative',
        question: '¿Qué paso puedo dar hoy para empezar un proyecto creativo?',
        context:
          'Una persona quiere empezar a ilustrar un cuento, pero siente que aún no tiene bastante preparación. Pregunta por un primer paso posible y saca una carta.',
        cards: [
          {
            position: 1,
            cardId: 'fool',
            orientation: 'upright',
            reading:
              'El Loco propone empezar con curiosidad y sin exigir tener todo el camino resuelto. Hoy puede bastar con dedicar un rato a una primera versión sencilla y mostrarla a alguien de confianza para observar qué ocurre.',
          },
        ],
        synthesis:
          'El proyecto no necesita esperar a la versión perfecta: el primer paso es probar una versión pequeña y aprender de lo que ocurra. La curiosidad ayuda, y también conviene ponerle un límite de tiempo para no dispersarse.',
      },
      {
        id: 'single-study',
        question: '¿Qué necesito atender para ordenar mi rutina de estudio?',
        context:
          'Una persona quiere estudiar con regularidad, pero acumula apuntes sin revisarlos y siente que estudia a saltos. Pregunta qué necesita atender y saca El Ermitaño al derecho.',
        cards: [
          {
            position: 1,
            cardId: 'hermit',
            orientation: 'upright',
            reading:
              'El Ermitaño sugiere revisar qué experiencia previa ya te ayuda y reservar un espacio de concentración sin aislarte. Un paso posible es elegir un lugar tranquilo y un bloque breve de estudio, y pedir una guía concreta si te atascas.',
          },
        ],
        synthesis:
          'Ordenar el estudio no exige estudiar más horas de golpe: conviene revisar cómo aprendes, preparar un espacio y pedir apoyo puntual. La reflexión ayuda, siempre que no se convierta en aislamiento.',
      },
      {
        id: 'single-conversation',
        question: '¿Qué actitud me ayuda a cuidar una conversación difícil?',
        context:
          'Dos personas necesitan hablar de un desacuerdo pendiente y una de ellas quiere llegar con una actitud que cuide el vínculo. Pregunta qué actitud le ayuda y saca La Templanza al derecho.',
        cards: [
          {
            position: 1,
            cardId: 'temperance',
            orientation: 'upright',
            reading:
              'La Templanza propone sostener la conversación con calma, escuchar antes de responder y buscar un punto que no borre tus necesidades. Un paso posible es elegir un momento adecuado y hablar desde una necesidad concreta, no desde la acusación.',
          },
        ],
        synthesis:
          'Cuidar la conversación no significa complacer al otro ni callar lo propio: significa ajustar el tono y el ritmo para que ambas partes puedan decir lo que necesitan. La calma no elimina la tensión; la vuelve más manejable.',
      },
    ],
    sources: [
      {
        title: 'Lección 5: La lectura diaria — Joan Bunning',
        url: 'https://www.learntarot.com/less5.htm',
      },
      {
        title: 'Lección 11: Interpretar una sola carta — Joan Bunning',
        url: 'https://www.learntarot.com/less11.htm',
      },
      questionSource,
    ],
  },
  {
    id: 'temporal',
    tabLabel: 'Temporal',
    icon: '⟷',
    level: 2,
    eyebrow: 'Nivel 2 · Tirada temporal',
    title: 'La tirada temporal',
    summary:
      'Tres cartas ordenan una situación en el tiempo: de dónde viene, qué está activo ahora y hacia dónde podría evolucionar. El futuro posible es una tendencia, no una certeza.',
    steps: [
      {
        title: 'Lee el pasado como contexto',
        detail:
          'La primera carta muestra un antecedente o una experiencia que sigue influyendo. Ayuda a comprender, pero no determina el presente.',
      },
      {
        title: 'Lee el presente como lo activo',
        detail:
          'La segunda carta describe qué está en juego hoy: una necesidad, una tensión o un recurso disponible. Es el punto desde el que puedes actuar.',
      },
      {
        title: 'Lee el futuro posible como tendencia',
        detail:
          'La tercera carta señala hacia dónde podría evolucionar la situación si se mantiene el rumbo actual. No es un destino fijo ni una promesa.',
      },
      {
        title: 'Une las tres cartas',
        detail:
          'Comprueba qué historia forman juntas: cómo lo vivido ayuda a entender lo actual y qué posibilidad se abre o se bloquea. El pasado es antecedente, el presente no es resultado y el futuro no es certeza.',
      },
    ],
    positions: [
      {
        number: 1,
        label: 'Pasado',
        meaning:
          'Antecedente o experiencia anterior que ayuda a entender la situación. No es una causa inevitable ni algo que deba repetirse.',
      },
      {
        number: 2,
        label: 'Presente',
        meaning:
          'Lo que está activo ahora: una necesidad, un recurso o una tensión sobre la que se puede actuar.',
      },
      {
        number: 3,
        label: 'Futuro posible',
        meaning:
          'Hacia dónde podría evolucionar la situación si se mantiene el rumbo actual. Es una posibilidad, no una predicción.',
      },
    ],
    examples: [
      {
        id: 'temporal-job',
        question: '¿Cómo puedo orientar mi búsqueda de un nuevo empleo?',
        context:
          'Después de cerrar una etapa laboral, una persona quiere ordenar su búsqueda sin sentir que debe aceptar lo primero que aparezca. Las tres cartas muestran un recorrido posible.',
        cards: [
          {
            position: 1,
            cardId: 'death',
            orientation: 'upright',
            reading:
              'Una etapa laboral anterior llegó a su cierre. Reconocer qué aprendizaje deja y qué forma agotada ya no hace falta permite mirar la búsqueda sin cargar con ella.',
          },
          {
            position: 2,
            cardId: 'magician',
            orientation: 'upright',
            reading:
              'Hoy cuentas con habilidades, experiencia y recursos concretos. El paso útil es organizarlos y usarlos con intención: actualizar el currículum, contactar a alguien, preparar una propuesta.',
          },
          {
            position: 3,
            cardId: 'star',
            orientation: 'upright',
            reading:
              'Una posibilidad inspiradora o una conversación puede renovar la confianza. Para que no quede en expectativa, conviene acompañarla con pasos pequeños y realistas.',
          },
        ],
        synthesis:
          'La búsqueda no parte de cero: el pasado muestra un cierre que libera espacio, el presente invita a poner en juego tus recursos y el futuro posible señala una renovación de la confianza. Ninguna de las tres cartas garantiza un empleo; juntas sugieren un modo de recorrer la búsqueda.',
      },
      {
        id: 'temporal-decision',
        question: '¿Qué necesito entender de una decisión que estoy postergando?',
        context:
          'Una persona lleva semanas aplazando una decisión importante y siente que ya tiene suficiente información, pero no termina de dar el paso. La tirada muestra cómo se relacionan su pausa, sus criterios y una posible dirección.',
        cards: [
          {
            position: 1,
            cardId: 'hanged-man',
            orientation: 'upright',
            reading:
              'La pausa prolongada permitió mirar la situación desde otro ángulo, pero también mantuvo la decisión en suspenso. Reconocer qué costo tuvo esperar ayuda a valorar por qué ahora toca moverse.',
          },
          {
            position: 2,
            cardId: 'justice',
            orientation: 'upright',
            reading:
              'Hoy conviene poner los hechos sobre la mesa y comparar pros, contras y responsabilidades con criterios claros. La decisión no depende de una corazonada: pide ponderar lo que sabes y lo que todavía necesitas averiguar.',
          },
          {
            position: 3,
            cardId: 'chariot',
            orientation: 'upright',
            reading:
              'Si eliges una dirección y ajustas la estrategia sobre la marcha, la decisión puede convertirse en un avance concreto. El Carro no garantiza el resultado, pero muestra que la energía vuelve a moverse.',
          },
        ],
        synthesis:
          'La espera ya cumplió una función: permitió ver el costo de no decidir. El presente pide criterios claros y el futuro posible muestra que, una vez definida una dirección, el movimiento puede volver. Una decisión no tiene por qué ser perfecta para ser suficientemente buena.',
      },
      {
        id: 'temporal-confidence',
        question: '¿Cómo puedo cuidar la confianza en un proyecto que recién empieza?',
        context:
          'Una persona comenzó un proyecto propio hace pocas semanas. Todavía no hay resultados estables y las dudas aparecen a menudo; pregunta cómo cuidar la confianza sin dejar de ser realista.',
        cards: [
          {
            position: 1,
            cardId: 'fool',
            orientation: 'upright',
            reading:
              'El proyecto nació de una apertura y de las ganas de probar algo nuevo. Que aún no tenga garantías no invalida el comienzo: forma parte de su naturaleza.',
          },
          {
            position: 2,
            cardId: 'strength',
            orientation: 'upright',
            reading:
              'Hoy no hace falta una confianza triunfalista, sino firmeza serena: sostener un límite, cuidar el ritmo y responder a la duda sin dureza. La paciencia también es una forma de avanzar.',
          },
          {
            position: 3,
            cardId: 'sun',
            orientation: 'upright',
            reading:
              'Compartir avances pequeños y reconocer lo que ya funciona puede traer más claridad y confianza. El Sol no promete ausencia de problemas, pero señala que la sencillez y lo visible también sostienen el proceso.',
          },
        ],
        synthesis:
          'La confianza no se construye esperando a tener certezas: se cuida sosteniendo el comienzo con paciencia y haciendo visibles los avances reales. La duda puede acompañar el proyecto sin detenerlo.',
      },
    ],
    sources: [
      {
        title: 'Lección 4: La tirada — Joan Bunning',
        url: 'https://www.learntarot.com/less4.htm',
      },
      questionSource,
      {
        title: 'The Quick Insight Spread — Joan Bunning',
        url: 'https://www.learntarot.com/quickinsight.htm',
      },
    ],
  },
  {
    id: 'celtic',
    tabLabel: 'Cruz Celta',
    icon: '✚',
    level: 3,
    eyebrow: 'Nivel 3 · Cruz Celta',
    title: 'La Cruz Celta',
    summary:
      'Diez cartas forman una lectura completa. La cruz central muestra la situación y su dinámica; la columna de la derecha añade perspectiva sobre ti, tu entorno y el resultado posible. Es una tirada para temas con varias dimensiones, no para respuestas rápidas.',
    steps: [
      {
        title: 'Empieza por la cruz central (1–6)',
        detail:
          'Lee la situación central junto con el desafío, la raíz, el pasado, el objetivo consciente y el próximo desarrollo. Es el núcleo de la situación.',
      },
      {
        title: 'Relaciona las parejas',
        detail:
          'Observa 1 y 2 como dinámica central, 3 y 5 como lo inconsciente y lo consciente, y 4 y 6 como el flujo del tiempo. Las cartas se matizan entre sí.',
      },
      {
        title: 'Añade la columna (7–10)',
        detail:
          'La postura personal y el entorno sitúan la lectura; las esperanzas o temores y el resultado posible completan la perspectiva sin cerrarla.',
      },
      {
        title: 'Integra la historia',
        detail:
          'El resultado posible no es un destino fijo: indica hacia dónde apunta la situación si se mantiene el rumbo actual. Termina con una síntesis que puedas llevar a una acción.',
      },
    ],
    positions: [
      {
        number: 1,
        label: 'Situación central',
        meaning:
          'Muestra qué está pasando ahora. Es el punto de partida para interpretar las demás cartas.',
      },
      {
        number: 2,
        label: 'Desafío',
        meaning:
          'Muestra qué dificulta avanzar o qué tensión hay que resolver. Se lee junto con la carta central.',
      },
      {
        number: 3,
        label: 'Raíz',
        meaning:
          'Revela qué sostiene la situación, aunque la persona todavía no sea consciente de ello.',
      },
      {
        number: 4,
        label: 'Pasado',
        meaning: 'Indica qué experiencia anterior sigue influyendo en el presente.',
      },
      {
        number: 5,
        label: 'Objetivo consciente',
        meaning:
          'Muestra qué quiere conseguir la persona, aunque el resultado pueda ser distinto.',
      },
      {
        number: 6,
        label: 'Próximo desarrollo',
        meaning:
          'Señala qué podría ocurrir a continuación. Es un paso cercano, no el desenlace.',
      },
      {
        number: 7,
        label: 'Postura personal',
        meaning:
          'Muestra cómo afronta la persona lo que ocurre y qué actitud adopta.',
      },
      {
        number: 8,
        label: 'Entorno',
        meaning:
          'Señala cómo influyen otras personas o las circunstancias externas.',
      },
      {
        number: 9,
        label: 'Esperanzas o temores',
        meaning:
          'Muestra lo que la persona desea o teme que ocurra y cómo eso puede afectar su mirada.',
      },
      {
        number: 10,
        label: 'Resultado posible',
        meaning:
          'Indica hacia dónde podría ir la situación si se mantiene el rumbo actual. No es un destino fijo.',
      },
    ],
    examples: [
      {
        id: 'celtic-own-project',
        question: '¿Qué necesito considerar para dejar mi empleo actual y desarrollar mi propio proyecto?',
        context:
          'Una persona tiene una idea de negocio y un empleo estable que ya no le motiva. Quiere entender qué fuerzas están en juego antes de decidir si hace la transición. La Cruz Celta reúne diez perspectivas sobre el mismo tema.',
        cards: [
          {
            position: 1,
            cardId: 'magician',
            orientation: 'upright',
            reading:
              'Hay habilidades y recursos para emprender; el punto está en enfocarlos en una acción concreta.',
          },
          {
            position: 2,
            cardId: 'emperor',
            orientation: 'upright',
            reading:
              'La estabilidad y la estructura del empleo actual pesan; el reto es organizar límites y recursos sin volverte rígido.',
          },
          {
            position: 3,
            cardId: 'hermit',
            orientation: 'upright',
            reading:
              'La necesidad profunda es revisar la propia experiencia y encontrar un sentido laboral más coherente.',
          },
          {
            position: 4,
            cardId: 'death',
            orientation: 'upright',
            reading:
              'Una etapa laboral ya cumplió su función; reconocer su cierre permite dejar de sostener una forma agotada.',
          },
          {
            position: 5,
            cardId: 'chariot',
            orientation: 'upright',
            reading:
              'El objetivo consciente es dirigir tu rumbo y ganar autonomía con una dirección clara.',
          },
          {
            position: 6,
            cardId: 'star',
            orientation: 'upright',
            reading:
              'Puede abrirse una posibilidad que renueve la confianza; es un paso posible, no una garantía.',
          },
          {
            position: 7,
            cardId: 'justice',
            orientation: 'upright',
            reading:
              'La postura personal es analítica y busca una decisión equilibrada; conviene revisar números, contratos y límites.',
          },
          {
            position: 8,
            cardId: 'empress',
            orientation: 'upright',
            reading:
              'El entorno ofrece apoyo y condiciones para crear, aunque el proyecto necesita cuidado, tiempo y recursos.',
          },
          {
            position: 9,
            cardId: 'tower',
            orientation: 'upright',
            reading:
              'Esperas liberarte de lo que ya no funciona, aunque temes que el cambio se viva como un derrumbe.',
          },
          {
            position: 10,
            cardId: 'world',
            orientation: 'upright',
            reading:
              'Si la transición se planifica con pasos graduales, el cambio puede conducir a una etapa más integrada. No es un destino fijo.',
          },
        ],
        synthesis:
          'El proyecto tiene recursos para empezar (El Mago), pero el reto es ordenar la estructura y la seguridad que hoy ofrece el empleo (El Emperador). La lectura pide revisar números, contratos y límites (La Justicia), preparar una transición gradual y no confundir el cierre de una etapa con un fracaso (La Muerte y El Mundo). El resultado posible depende de cómo se gestionen esas tensiones, no de una promesa del futuro.',
      },
      {
        id: 'celtic-move',
        question: '¿Cómo puedo encarar un cambio de ciudad con más claridad?',
        context:
          'Una persona considera mudarse a otra ciudad por trabajo, aunque le preocupa perder su red de apoyo y adaptarse a un ritmo distinto. Quiere ordenar lo que está en juego antes de decidir.',
        cards: [
          {
            position: 1,
            cardId: 'fool',
            orientation: 'upright',
            reading:
              'La situación se abre a un comienzo: hay curiosidad y deseo de probar una vida distinta. El impulso es real, pero todavía necesita forma.',
          },
          {
            position: 2,
            cardId: 'emperor',
            orientation: 'upright',
            reading:
              'El desafío es organizar la logística con estructura: presupuesto, vivienda, plazos y condiciones del trabajo. La seguridad ayuda a avanzar, siempre que no se vuelva rigidez.',
          },
          {
            position: 3,
            cardId: 'wheel-of-fortune',
            orientation: 'upright',
            reading:
              'En la raíz hay un cambio de circunstancias que impulsa el movimiento: una oportunidad o un giro que altera el horizonte. Adaptarse al momento importa más que repetir un plan cerrado.',
          },
          {
            position: 4,
            cardId: 'tower',
            orientation: 'upright',
            reading:
              'En el pasado, algo reveló que la base anterior ya no sostenía el plan: una rutina agotada, un límite o una situación que no podía mantenerse igual.',
          },
          {
            position: 5,
            cardId: 'chariot',
            orientation: 'upright',
            reading:
              'El objetivo consciente es dirigir el cambio con dirección: elegir una meta y coordinar los recursos para acercarte a ella sin sentirte arrastrado.',
          },
          {
            position: 6,
            cardId: 'star',
            orientation: 'upright',
            reading:
              'El próximo desarrollo puede traer una posibilidad que renueve la ilusión: una conversación, una oferta o una primera visita. Es un paso posible, no una garantía.',
          },
          {
            position: 7,
            cardId: 'high-priestess',
            orientation: 'upright',
            reading:
              'La postura personal pide escuchar antes de concluir: investigar el barrio, distinguir intuición de suposiciones y darte tiempo para reconocer qué necesitas de verdad.',
          },
          {
            position: 8,
            cardId: 'world',
            orientation: 'upright',
            reading:
              'El entorno ofrece una mirada más amplia y posibilidades de integración: nuevas redes, servicios o una experiencia que puede ampliar tu recorrido. También pide reconocer lo que dejas atrás.',
          },
          {
            position: 9,
            cardId: 'moon',
            orientation: 'upright',
            reading:
              'La esperanza es encontrar un lugar donde sentirte más en tu sitio; el temor es que la incertidumbre o la nostalgia nublen la decisión. Las emociones merecen atención, sin confundirlas con hechos.',
          },
          {
            position: 10,
            cardId: 'sun',
            orientation: 'upright',
            reading:
              'Si planificas la mudanza con pasos claros y visitas el lugar antes de cerrar acuerdos, el resultado posible puede ser una adaptación más luminosa y sencilla. No es un destino fijo.',
          },
        ],
        synthesis:
          'El cambio de ciudad tiene un impulso genuino (El Loco) y un giro de circunstancias que lo favorece (La Rueda de la Fortuna). Para que no se vuelva una huida, conviene ordenar la estructura (El Emperador), escuchar qué necesitas (La Sacerdotisa) y aclarar los temores (La Luna). La decisión no está escrita: depende de cómo prepares el paso.',
      },
      {
        id: 'celtic-project',
        question: '¿Qué pasos ayudan a recomponer un proyecto colectivo que se estancó?',
        context:
          'Un grupo que trabajaba bien en un proyecto lleva meses sin avanzar: las reuniones se repiten, las responsabilidades no están claras y varias personas están desmotivadas. La Cruz Celta explora qué sostiene el estancamiento y qué pasos podrían reabrirlo.',
        cards: [
          {
            position: 1,
            cardId: 'hanged-man',
            orientation: 'upright',
            reading:
              'La situación central es una pausa que ya cuesta sostener: el proyecto mira desde un ángulo que no termina de destrabar la acción. Reconocer el costo de la espera ayuda a salir del punto muerto.',
          },
          {
            position: 2,
            cardId: 'hierophant',
            orientation: 'upright',
            reading:
              'El desafío está en las reglas y costumbres del grupo: reuniones que se repiten, formas de hacer que ya no sirven o expectativas heredadas. El reto es revisar qué práctica sigue siendo útil.',
          },
          {
            position: 3,
            cardId: 'justice',
            orientation: 'upright',
            reading:
              'En la raíz hay acuerdos poco claros o un reparto desigual de responsabilidades. Sin nombrar lo que corresponde a cada persona, la confianza se desgasta.',
          },
          {
            position: 4,
            cardId: 'chariot',
            orientation: 'upright',
            reading:
              'En el pasado hubo un avance inicial con dirección e impulso. Recordar qué funcionó entonces ayuda a distinguir qué se perdió y qué conviene recuperar.',
          },
          {
            position: 5,
            cardId: 'star',
            orientation: 'upright',
            reading:
              'El objetivo consciente es recuperar una visión compartida que ilusione: imaginar cómo sería el proyecto si vuelve a funcionar y qué sentido tiene para el grupo.',
          },
          {
            position: 6,
            cardId: 'magician',
            orientation: 'upright',
            reading:
              'El próximo desarrollo pide un primer paso concreto con los recursos disponibles: una reunión breve con un objetivo claro, una tarea piloto o un acuerdo pequeño que pueda comprobarse.',
          },
          {
            position: 7,
            cardId: 'strength',
            orientation: 'upright',
            reading:
              'La postura personal requiere firmeza serena: sostener los acuerdos sin responder con dureza y escuchar las resistencias sin ceder a todo. La paciencia ayuda a reconstruir el clima.',
          },
          {
            position: 8,
            cardId: 'temperance',
            orientation: 'upright',
            reading:
              'El entorno pide equilibrar tiempos, aportes y necesidades distintas. Integrar perspectivas sin borrar diferencias puede volver más sostenible el trabajo común.',
          },
          {
            position: 9,
            cardId: 'moon',
            orientation: 'upright',
            reading:
              'La esperanza es volver a confiar en el grupo; el temor es que la incertidumbre y los malentendidos paralicen otra vez. Conviene distinguir los hechos de las interpretaciones.',
          },
          {
            position: 10,
            cardId: 'world',
            orientation: 'upright',
            reading:
              'Si se acuerdan responsabilidades, se cuida el clima y se cierra una etapa de desgaste, el resultado posible es un proyecto más integrado y con un ciclo renovado. No está garantizado: depende de los pasos acordados.',
          },
        ],
        synthesis:
          'El estancamiento no se resuelve con más reuniones, sino con acuerdos más claros (La Justicia) y una práctica compartida que vuelva a tener sentido (El Hierofante). Recuperar la visión (La Estrella), dar un primer paso concreto (El Mago) y sostener el clima con calma (La Fuerza y La Templanza) puede devolverle movimiento al proyecto.',
      },
    ],
    sources: [
      {
        title: 'The Celtic Cross — Joan Bunning',
        url: 'https://www.learntarot.com/ccross.htm',
      },
      {
        title: 'Celtic Cross Spread: Keyword Chart — Joan Bunning',
        url: 'https://www.learntarot.com/chcc.htm',
      },
    ],
  },
]
