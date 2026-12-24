import type { Lesson } from '../../types'
import { waitePartTwo } from '../../sources'
import { bunningFool } from './sources'

export const foolBasicLesson: Lesson = {
  id: 'fool-basic',
  cardId: 'fool',
  level: 1,
  difficulty: 'basic',
  eyebrow: 'Nivel 1 · Básico',
  title: 'Reconoce el comienzo.',
  intro: 'Relaciona los detalles visibles de la carta con la apertura, la confianza y el riesgo de empezar.',
  estimatedMinutes: 3,
  completionTitle: 'Ya lees sus señales.',
  completionCopy: 'Reconoces cómo la imagen sugiere un inicio abierto, no una garantía de éxito.',
  questions: [
    {
      id: 'fool-basic-1',
      prompt: 'El Loco camina con la mirada elevada junto a un precipicio. ¿Qué tensión sugiere la escena?',
      choices: [
        { label: 'La curiosidad por avanzar convive con la necesidad de mirar el terreno', correct: false },
        { label: 'La apertura al camino nuevo puede dejar algunos riesgos fuera de vista', correct: true },
        { label: 'La experiencia invita a esperar hasta tener una ruta bien definida', correct: false },
      ],
      explanation: 'La figura abierta y el borde cercano combinan entusiasmo con una posible falta de atención; la carta no garantiza un resultado.',
      source: bunningFool,
    },
    {
      id: 'fool-basic-2',
      prompt: '¿Qué aporta el número cero a una lectura del Loco?',
      choices: [
        { label: 'Un ciclo ya integrado que llega a una conclusión satisfactoria', correct: false },
        { label: 'Una pausa que pide observar la situación antes de actuar', correct: false },
        { label: 'Un potencial inicial que todavía puede tomar distintas formas', correct: true },
      ],
      explanation: 'Bunning vincula el cero con comienzos y potencial. La idea difiere del cierre de ciclo asociado al Mundo o de la pausa del Colgado.',
      source: bunningFool,
    },
    {
      id: 'fool-basic-3',
      prompt: 'En la imagen RWS, el Loco lleva una rosa mientras mira hacia lo desconocido. ¿Qué lectura encaja con la escena que Waite describe?',
      choices: [
        { label: 'Una disposición receptiva ante experiencias que aún no conoce', correct: true },
        { label: 'Una decisión de sostener las normas de su comunidad', correct: false },
        { label: 'La seguridad adquirida para seguir un camino que conoce bien', correct: false },
      ],
      explanation: 'Waite describe la rosa, la postura expectante y al Loco como espíritu en busca de experiencia; la lectura conecta esos detalles sin atribuirles una clave única.',
      source: waitePartTwo,
    },
    {
      id: 'fool-basic-4',
      prompt: 'El perro acompaña al Loco junto al borde. ¿Qué lectura conserva mejor la tensión de la escena?',
      choices: [
        { label: 'El acompañamiento convierte el paso en una decisión ya resuelta', correct: false },
        { label: 'La compañía puede animar el avance y llamar la atención al camino', correct: true },
        { label: 'La escena prioriza la prudencia antes de retomar el camino', correct: false },
      ],
      explanation: 'La imagen permite ver compañía y una invitación a atender el paso; no obliga a interpretar el detalle como aprobación o prohibición.',
      source: bunningFool,
    },
    {
      id: 'fool-basic-5',
      prompt: '¿Qué idea reúne mejor el viaje y la actitud del Loco?',
      choices: [
        { label: 'Una pausa para comprender una experiencia antes de elegir el rumbo', correct: false },
        { label: 'Un cierre que reúne lo aprendido y orienta la siguiente etapa', correct: false },
        { label: 'Un comienzo que se recibe con curiosidad y apertura al camino', correct: true },
      ],
      explanation: 'Bunning relaciona al Loco con comienzos, aventura y confianza; la carta abre una posibilidad, no confirma cómo acabará.',
      source: bunningFool,
    },
  ],
}
