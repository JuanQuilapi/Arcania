import type { Lesson } from '../../types'
import { bunningChariot } from './sources'

export const chariotAdvancedLesson: Lesson = {
  id: 'chariot-advanced', cardId: 'chariot', level: 3, difficulty: 'advanced', eyebrow: 'Nivel 3 · Avanzado', title: 'Contrasta avance y autodominio.', intro: 'Integra fuerzas opuestas, posiciones y cartas acompañantes para matizar la dirección.', estimatedMinutes: 4,
  completionTitle: 'Una meta también exige equilibrio.', completionCopy: 'Has combinado determinación y contexto sin confundir avance con certeza.',
  questions: [
    { id: 'chariot-advanced-1', prompt: 'En una consulta sobre un cambio profesional, sale el Carro en «recurso» y la Fuerza en «estilo». ¿Qué lectura integra mejor la pareja?', choices: [
      { label: 'Sostener una dirección clara con firmeza y manejo sereno de impulsos', correct: true },
      { label: 'Imponer un rumbo para que ninguna emoción interfiera en el avance', correct: false },
      { label: 'Esperar hasta que la confianza reemplace cualquier incertidumbre', correct: false },
    ], explanation: 'El Carro puede aportar dirección y autodominio; la Fuerza sugiere una forma paciente y no violenta de regular el impulso.', source: bunningChariot },
    { id: 'chariot-advanced-2', prompt: 'Preguntas cómo progresar con un equipo dividido; aparecen el Carro en «meta» y la Templanza en «método». ¿Qué síntesis ayuda?', choices: [
      { label: 'Definir un objetivo y acordar una forma gradual de integrar las diferencias', correct: true },
      { label: 'Elegir una dirección y pedir a quienes discrepan que la sigan', correct: false },
      { label: 'Posponer cualquier meta hasta que el equipo piense igual', correct: false },
    ], explanation: 'El Carro aporta dirección; la Templanza, combinación paciente. Juntas no eliminan el desacuerdo, sino que orientan cómo trabajarlo.', source: bunningChariot },
    { id: 'chariot-advanced-3', prompt: 'En una meta de estudio, el Carro aparece en «plan» junto al Siete de Copas en «distracción». ¿Qué lectura resulta más práctica?', choices: [
      { label: 'Mantener varias metas activas para no perder oportunidades', correct: false },
      { label: 'Elegir una prioridad y revisar qué alternativas dispersan tu esfuerzo', correct: true },
      { label: 'Dejar el plan en pausa hasta sentir certeza sobre cada opción', correct: false },
    ], explanation: 'La concentración del Carro contrasta con las opciones y la dispersión asociadas por Bunning al Siete de Copas.', source: bunningChariot },
    { id: 'chariot-advanced-4', prompt: 'Preguntas cómo manejar un desacuerdo con un colega; el Carro aparece en «riesgo» y la Sacerdotisa en «lo que falta». ¿Qué matiz es importante?', choices: [
      { label: 'La conversación terminará favorablemente si sostienes tu posición', correct: false },
      { label: 'Retirarte por completo es la mejor manera de evitar una disputa', correct: false },
      { label: 'El impulso por dirigir puede dejar poco espacio para escuchar información no expresada', correct: true },
    ], explanation: 'El Carro puede enfatizar control firme y la Sacerdotisa receptividad; juntas sugieren equilibrar dirección con escucha.', source: bunningChariot },
    { id: 'chariot-advanced-5', prompt: 'Una persona pregunta si obtendrá una beca; el Carro aparece en «su preparación» y el Seis de Bastos en «posible desarrollo». ¿Qué conclusión evita asegurar el resultado?', choices: [
      { label: 'Organizar la preparación y avanzar con disciplina, sin dar por hecho la selección', correct: true },
      { label: 'La combinación confirma que superará a las demás postulaciones', correct: false },
      { label: 'El reconocimiento depende de mantener una actitud competitiva', correct: false },
    ], explanation: 'El Carro puede orientar el esfuerzo y el Seis de Bastos representar reconocimiento posible; la decisión depende del proceso de selección.', source: bunningChariot },
  ],
}
