import type { ExerciseFormat, TemporalPosition } from './types'

type SpreadScene = { context: string; question: string; format: ExerciseFormat; topic: string }

export const temporalScenes: Record<TemporalPosition, readonly SpreadScene[]> = {
  past: [
    {
      context: 'Lucía recuerda una discusión con su hermana que todavía pesa en la conversación de hoy.',
      topic: 'la conversación entre hermanas',
      question: '¿Cómo ayuda lo vivido a entender la conversación de Lucía con su hermana?',
      format: 'direct',
    },
    {
      context: 'Un equipo prepara una feria y revisa la decisión que tomó al reservar el espacio.',
      topic: 'la reserva de la feria',
      question: '¿Qué le dirías al equipo que revisa la reserva de la feria?',
      format: 'consultation',
    },
    {
      context: 'Nicolás intenta estudiar con regularidad y reconoce un hábito de sus años escolares.',
      topic: 'el hábito de estudio de Nicolás',
      question: '¿Qué debería considerar Nicolás antes de cambiar su hábito de estudio?',
      format: 'decision',
    },
    {
      context: 'Una familia vuelve a organizar las visitas después de un acuerdo difícil del año pasado.',
      topic: 'las visitas familiares',
      question: '¿Qué mensaje transmitirías a la familia sobre aquel acuerdo?',
      format: 'reader',
    },
    {
      context: 'Eva compara dos ofertas de trabajo y recuerda lo que esperaba de su empleo anterior.',
      topic: 'las ofertas de Eva',
      question: '¿Cómo influyen las expectativas anteriores en la elección de Eva?',
      format: 'direct',
    },
    {
      context: 'Un taller recupera materiales de su primera exposición para preparar otra muestra.',
      topic: 'la nueva exposición',
      question: '¿Qué le dirías al taller que recupera materiales?',
      format: 'consultation',
    },
    {
      context: 'Marta pone límites a sus horarios después de una experiencia laboral agotadora.',
      topic: 'los límites laborales de Marta',
      question: '¿Qué puede tener en cuenta Marta al poner límites hoy?',
      format: 'decision',
    },
    {
      context: 'Un grupo retoma un huerto y revisa qué funcionó en el intento anterior.',
      topic: 'el huerto retomado',
      question: '¿Qué mensaje darías al grupo sobre su primer huerto?',
      format: 'reader',
    },
    {
      context: 'Raúl terminó un curso y ahora considera una especialidad diferente.',
      topic: 'la especialidad de Raúl',
      question: '¿Cómo ayuda el curso terminado a orientar la decisión de Raúl?',
      format: 'direct',
    },
    {
      context: 'Dos socios aún evitan hablar de una discusión que tuvieron al iniciar el negocio.',
      topic: 'la relación entre socios',
      question: '¿Qué les dirías a los socios sobre aquella discusión?',
      format: 'consultation',
    },
  ],
  present: [
    {
      context: 'Lucía y su hermano deben repartir el cuidado de su padre esta semana.',
      topic: 'el cuidado del padre de Lucía',
      question: '¿Cómo se relaciona lo vivido con el reparto que necesitan Lucía y su hermano?',
      format: 'direct',
    },
    {
      context: 'Un equipo quiere organizar una feria, pero no coincide en el uso del presupuesto.',
      topic: 'el presupuesto de la feria',
      question: '¿Qué le dirías al equipo sobre el presupuesto?',
      format: 'consultation',
    },
    {
      context: 'Nicolás entrena para una caminata y hoy se siente demasiado cansado para salir.',
      topic: 'el entrenamiento de Nicolás',
      question: '¿Qué debería valorar Nicolás ante el cansancio de hoy?',
      format: 'decision',
    },
    {
      context: 'Una familia recibió horarios contradictorios para una visita y necesita aclararlos.',
      topic: 'los horarios de la visita',
      question: '¿Qué mensaje transmitirías a la familia sobre los horarios?',
      format: 'reader',
    },
    {
      context: 'Eva compara dos ofertas de trabajo sin conocer todavía los horarios de una.',
      topic: 'las ofertas de empleo de Eva',
      question: '¿Cómo orienta la lectura la comparación de Eva?',
      format: 'direct',
    },
    {
      context: 'Un taller tiene materiales y personas disponibles, pero falta acordar las tareas.',
      topic: 'el reparto del taller',
      question: '¿Qué le dirías al taller para acordar las tareas?',
      format: 'consultation',
    },
    {
      context: 'Marta piensa cambiar de empleo sin haber definido qué espera del cambio.',
      topic: 'la búsqueda laboral de Marta',
      question: '¿Qué debería aclarar Marta antes de cambiar de empleo?',
      format: 'decision',
    },
    {
      context: 'Un grupo recuperó el huerto, aunque varias plantas no reciben suficiente luz.',
      topic: 'el huerto recuperado',
      question: '¿Qué mensaje transmitirías al grupo sobre las plantas con poca luz?',
      format: 'reader',
    },
    {
      context: 'Raúl quiere responder hoy a una propuesta que acaba de recibir.',
      topic: 'la propuesta de Raúl',
      question: '¿Cómo puede Raúl responder a la propuesta que recibió hoy?',
      format: 'direct',
    },
    {
      context: 'Dos socios deben decidir si mantienen un servicio que ya no refleja sus valores.',
      topic: 'el servicio de los socios',
      question: '¿Qué les dirías a los socios sobre el servicio?',
      format: 'consultation',
    },
  ],
  'possible-future': [
    {
      context: 'Lucía considera mudarse con una amiga y todavía no han acordado cómo convivir.',
      topic: 'la convivencia de Lucía',
      question: '¿Cómo podría evolucionar la convivencia de Lucía y su amiga?',
      format: 'direct',
    },
    {
      context: 'Un equipo prepara su primera feria fuera de la ciudad y debe prever imprevistos.',
      topic: 'la feria fuera de la ciudad',
      question: '¿Qué le dirías al equipo antes de la feria fuera de la ciudad?',
      format: 'consultation',
    },
    {
      context: 'Nicolás espera volver a hablar con su hermano después de una discusión.',
      topic: 'la conversación entre hermanos',
      question: '¿Qué importa considerar si Nicolás retoma la conversación con su hermano?',
      format: 'decision',
    },
    {
      context: 'Una familia podría cambiar sus horarios si el nuevo turno de trabajo se confirma.',
      topic: 'el nuevo turno familiar',
      question: '¿Qué mensaje transmitirías a la familia sobre el posible nuevo turno?',
      format: 'reader',
    },
    {
      context: 'Eva quiere terminar una caminata larga y necesita organizar sus próximos entrenamientos.',
      topic: 'la caminata de Eva',
      question: '¿Qué indica la lectura sobre el entrenamiento de Eva?',
      format: 'direct',
    },
    {
      context: 'Un taller considera cerrar una exposición para iniciar un proyecto distinto.',
      topic: 'el cierre de la exposición',
      question: '¿Qué le dirías al taller sobre el cierre de la exposición?',
      format: 'consultation',
    },
    {
      context: 'Marta explora una colaboración con alguien que tiene horarios diferentes.',
      topic: 'la colaboración de Marta',
      question: '¿Qué debería considerar Marta antes de colaborar?',
      format: 'decision',
    },
    {
      context: 'Un grupo espera recoger su primera cosecha y piensa qué aprendió del cultivo.',
      topic: 'la primera cosecha',
      question: '¿Qué mensaje transmitirías al grupo sobre su primera cosecha?',
      format: 'reader',
    },
    {
      context: 'Raúl considera una beca, aunque todavía no sabe si recibirá respuesta favorable.',
      topic: 'la beca de Raúl',
      question: '¿Cómo podría influir la beca en la siguiente etapa de Raúl?',
      format: 'direct',
    },
    {
      context: 'Dos socios planean conversar sobre un servicio nuevo después de revisar el anterior.',
      topic: 'el nuevo servicio',
      question: '¿Qué les dirías a los socios antes de hablar del servicio nuevo?',
      format: 'consultation',
    },
  ],
}

export const celticScenes: Record<number, readonly SpreadScene[]> = {
  1: [
    {
      context: 'Lucía considera mudarse y necesita entender qué define su situación actual.',
      topic: 'la mudanza de Lucía',
      question: '¿Qué define hoy la situación de Lucía ante la mudanza?',
      format: 'direct',
    },
    {
      context: 'Un equipo no logra cerrar una negociación sobre el alquiler.',
      topic: 'la negociación del alquiler',
      question: '¿Qué le dirías al equipo cuya negociación se estancó?',
      format: 'consultation',
    },
    {
      context: 'Nicolás acaba de mudarse y está reorganizando sus prioridades.',
      topic: 'las prioridades de Nicolás',
      question: '¿Qué necesita valorar Nicolás después de mudarse?',
      format: 'decision',
    },
    {
      context: 'Una familia debe decidir si cambia sus visitas del domingo.',
      topic: 'las visitas del domingo',
      question: '¿Qué mensaje transmitirías a la familia sobre las visitas?',
      format: 'reader',
    },
  ],
  2: [
    {
      context: 'Lucía quiere retomar un curso, pero encuentra resistencia en casa.',
      topic: 'el curso de Lucía',
      question: '¿Qué dificultad encuentra Lucía al retomar el curso?',
      format: 'direct',
    },
    {
      context: 'Un equipo debate cómo repartir el presupuesto de una feria.',
      topic: 'el presupuesto de la feria',
      question: '¿Qué le dirías al equipo que discute el presupuesto?',
      format: 'consultation',
    },
    {
      context: 'Nicolás duda entre responder hoy a una oferta o esperar sus condiciones.',
      topic: 'la oferta a Nicolás',
      question: '¿Qué necesita aclarar Nicolás antes de responder a la oferta?',
      format: 'decision',
    },
    {
      context: 'Una familia discute por horarios sin aclarar qué tensión hay detrás.',
      topic: 'la discusión por horarios',
      question: '¿Qué mensaje transmitirías a la familia sobre la tensión?',
      format: 'reader',
    },
  ],
  3: [
    {
      context: 'Lucía quiere comprender por qué le inquieta aceptar un empleo.',
      topic: 'el empleo de Lucía',
      question: '¿Qué hay en la base de la inquietud de Lucía?',
      format: 'direct',
    },
    {
      context: 'Un equipo pregunta qué necesidad motivó su proyecto de huerto.',
      topic: 'el proyecto de huerto',
      question: '¿Qué le dirías al equipo que prepara el huerto?',
      format: 'consultation',
    },
    {
      context: 'Nicolás busca qué originó el desacuerdo con su socio.',
      topic: 'el desacuerdo entre socios',
      question: '¿Qué aspecto del desacuerdo necesita explorar Nicolás?',
      format: 'decision',
    },
    {
      context: 'Una familia recuerda una mudanza que aún afecta sus conversaciones.',
      topic: 'la mudanza anterior',
      question: '¿Qué mensaje transmitirías a la familia sobre la mudanza anterior?',
      format: 'reader',
    },
  ],
  4: [
    {
      context: 'Lucía recuerda un empleo que influye en su próxima elección.',
      topic: 'la decisión laboral de Lucía',
      question: '¿Cómo influye el empleo anterior en la decisión de Lucía?',
      format: 'direct',
    },
    {
      context: 'Un equipo revisa el método usado en su primera exposición.',
      topic: 'el método de la exposición',
      question: '¿Qué le dirías al equipo sobre el método de su primera exposición?',
      format: 'consultation',
    },
    {
      context: 'Nicolás reconsidera un compromiso que hizo antes de mudarse.',
      topic: 'el compromiso de Nicolás',
      question: '¿Qué puede revisar Nicolás del compromiso anterior?',
      format: 'decision',
    },
    {
      context: 'Una familia recuerda cómo resolvió un conflicto de horarios.',
      topic: 'el conflicto de horarios',
      question: '¿Qué mensaje transmitirías a la familia sobre el conflicto pasado?',
      format: 'reader',
    },
  ],
  5: [
    {
      context: 'Lucía prepara una conversación sobre su reparto de tareas.',
      topic: 'la conversación sobre tareas',
      question: '¿Qué busca conseguir Lucía en la conversación sobre tareas?',
      format: 'direct',
    },
    {
      context: 'Un equipo define qué quiere lograr al negociar el alquiler.',
      topic: 'el alquiler de la feria',
      question: '¿Qué le dirías al equipo al negociar el alquiler?',
      format: 'consultation',
    },
    {
      context: 'Nicolás desea cambiar de trabajo, pero no decide por su pareja.',
      topic: 'el cambio laboral de Nicolás',
      question: '¿Qué necesita distinguir Nicolás antes de decidir?',
      format: 'decision',
    },
    {
      context: 'Una familia explica qué quiere mejorar en sus visitas.',
      topic: 'las visitas familiares',
      question: '¿Qué mensaje transmitirías a la familia sobre sus visitas?',
      format: 'reader',
    },
  ],
  6: [
    {
      context: 'Lucía contempla qué paso dar después de una entrevista.',
      topic: 'la entrevista de Lucía',
      question: '¿Qué podría afrontar Lucía después de la entrevista?',
      format: 'direct',
    },
    {
      context: 'Un equipo prevé qué deberá resolver antes de abrir la feria.',
      topic: 'la apertura de la feria',
      question: '¿Qué le dirías al equipo antes de abrir la feria?',
      format: 'consultation',
    },
    {
      context: 'Nicolás considera cómo retomar una conversación pendiente.',
      topic: 'la conversación de Nicolás',
      question: '¿Qué puede ocurrir si Nicolás retoma la conversación?',
      format: 'decision',
    },
    {
      context: 'Una familia prepara la charla sobre un posible cambio de turno.',
      topic: 'el posible cambio de turno',
      question: '¿Qué mensaje transmitirías a la familia sobre el cambio de turno?',
      format: 'reader',
    },
  ],
  7: [
    {
      context: 'Lucía observa cómo responde cuando le piden ayuda adicional.',
      topic: 'la petición de ayuda a Lucía',
      question: '¿Cómo responde Lucía cuando le piden más ayuda?',
      format: 'direct',
    },
    {
      context: 'Un equipo revisa si su estrategia respeta sus valores.',
      topic: 'la estrategia del equipo',
      question: '¿Qué le dirías al equipo sobre su estrategia?',
      format: 'consultation',
    },
    {
      context: 'Nicolás reconoce que está evitando una conversación difícil.',
      topic: 'la conversación evitada',
      question: '¿Qué necesita reconocer Nicolás sobre su forma de responder?',
      format: 'decision',
    },
    {
      context: 'Una familia examina cómo participa cada persona en el conflicto.',
      topic: 'el conflicto familiar',
      question: '¿Qué mensaje transmitirías a la familia sobre su participación?',
      format: 'reader',
    },
  ],
  8: [
    {
      context: 'Lucía considera qué apoyos tiene para iniciar un curso.',
      topic: 'el curso de Lucía',
      question: '¿Qué apoyos rodean a Lucía al iniciar el curso?',
      format: 'direct',
    },
    {
      context: 'Un equipo identifica las presiones externas sobre su presupuesto.',
      topic: 'el presupuesto del equipo',
      question: '¿Qué le dirías al equipo ante las presiones sobre su presupuesto?',
      format: 'consultation',
    },
    {
      context: 'Nicolás observa cómo responde su entorno a una propuesta.',
      topic: 'la propuesta de Nicolás',
      question: '¿Qué condiciones externas influyen en la propuesta de Nicolás?',
      format: 'decision',
    },
    {
      context: 'Una familia revisa los horarios laborales que condicionan sus visitas.',
      topic: 'los horarios laborales',
      question: '¿Qué mensaje transmitirías a la familia sobre sus horarios laborales?',
      format: 'reader',
    },
  ],
  9: [
    {
      context: 'Lucía distingue su esperanza de ascender de su temor a fallar.',
      topic: 'la expectativa de ascenso de Lucía',
      question: '¿Qué diferencia hay entre la esperanza y el temor de Lucía?',
      format: 'direct',
    },
    {
      context: 'Un equipo detecta expectativas no expresadas sobre la feria.',
      topic: 'las expectativas sobre la feria',
      question: '¿Qué le dirías al equipo sobre sus expectativas no expresadas?',
      format: 'consultation',
    },
    {
      context: 'Nicolás teme repetir un error al elegir otra colaboración.',
      topic: 'la colaboración de Nicolás',
      question: '¿Qué necesita reconocer Nicolás en su temor a colaborar?',
      format: 'decision',
    },
    {
      context: 'Una familia revisa el deseo de que todos acepten el mismo horario.',
      topic: 'el horario familiar',
      question: '¿Qué mensaje transmitirías a la familia sobre su deseo de coincidir?',
      format: 'reader',
    },
  ],
  10: [
    {
      context: 'Lucía explora qué podría aprender si acepta el curso.',
      topic: 'el curso de Lucía',
      question: '¿Qué podría aprender Lucía si acepta el curso?',
      format: 'direct',
    },
    {
      context: 'Un equipo valora adónde conduce su estrategia de negociación.',
      topic: 'la negociación',
      question: '¿Qué le dirías al equipo sobre el posible resultado de negociar?',
      format: 'consultation',
    },
    {
      context: 'Nicolás piensa qué aprendizaje podría llevarse al cerrar el negocio.',
      topic: 'el cierre del negocio',
      question: '¿Qué aprendizaje podría conservar Nicolás al cerrar el negocio?',
      format: 'decision',
    },
    {
      context: 'Una familia contempla cómo podría funcionar el nuevo horario.',
      topic: 'el nuevo horario',
      question: '¿Qué mensaje transmitirías a la familia sobre el nuevo horario?',
      format: 'reader',
    },
  ],
}
