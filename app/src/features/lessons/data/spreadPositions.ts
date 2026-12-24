export type ExercisePosition = {
  label: string
  meaning: string
}

export const singlePosition: ExercisePosition = {
  label: 'Mensaje de la tirada',
  meaning:
    'La carta se lee como una orientación única para la pregunta: qué conviene atender, qué actitud ayuda o qué paso puede abrir camino.',
}

export const temporalPositionMeta = {
  past: {
    label: 'Pasado',
    meaning:
      'Antecedente o experiencia anterior que ayuda a entender la situación. No es una causa inevitable ni algo que deba repetirse.',
  },
  present: {
    label: 'Presente',
    meaning:
      'Lo que está activo ahora: una necesidad, un recurso o una tensión sobre la que se puede actuar.',
  },
  'possible-future': {
    label: 'Futuro posible',
    meaning:
      'Hacia dónde podría evolucionar la situación si se mantiene el rumbo actual. Es una posibilidad, no una predicción.',
  },
} as const satisfies Record<'past' | 'present' | 'possible-future', ExercisePosition>

export const celticPositionMeta: readonly ExercisePosition[] = [
  {
    label: 'Situación central',
    meaning:
      'Muestra qué está pasando ahora. Es el punto de partida para interpretar las demás cartas.',
  },
  {
    label: 'Desafío',
    meaning:
      'Muestra qué dificulta avanzar o qué tensión hay que resolver. Se lee junto con la carta central.',
  },
  {
    label: 'Raíz',
    meaning:
      'Revela qué sostiene la situación, aunque la persona todavía no sea consciente de ello.',
  },
  {
    label: 'Pasado',
    meaning: 'Indica qué experiencia anterior sigue influyendo en el presente.',
  },
  {
    label: 'Objetivo consciente',
    meaning:
      'Muestra qué quiere conseguir la persona, aunque el resultado pueda ser distinto.',
  },
  {
    label: 'Próximo desarrollo',
    meaning:
      'Señala qué podría ocurrir a continuación. Es un paso cercano, no el desenlace.',
  },
  {
    label: 'Postura personal',
    meaning:
      'Muestra cómo afronta la persona lo que ocurre y qué actitud adopta.',
  },
  {
    label: 'Entorno',
    meaning:
      'Señala cómo influyen otras personas o las circunstancias externas.',
  },
  {
    label: 'Esperanzas o temores',
    meaning:
      'Muestra lo que la persona desea o teme que ocurra y cómo eso puede afectar su mirada.',
  },
  {
    label: 'Resultado posible',
    meaning:
      'Indica hacia dónde podría ir la situación si se mantiene el rumbo actual. No es un destino fijo.',
  },
]
