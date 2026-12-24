import type { Lesson } from '../../types'
import {
  bunningDeath,
  bunningDevil,
  bunningEightPentacles,
  bunningFool,
  bunningJustice,
} from './sources'

export const foolAdvancedLesson: Lesson = {
  id: 'fool-advanced',
  cardId: 'fool',
  level: 3,
  difficulty: 'advanced',
  eyebrow: 'Nivel 3 · Avanzado',
  title: 'Contrasta la lectura.',
  intro: 'Pondera posiciones, cartas vecinas y perspectivas sin tratar una interpretación como certeza.',
  estimatedMinutes: 4,
  completionTitle: 'Lees en contexto.',
  completionCopy: 'Has comparado señales y significados sin atribuir a las cartas una predicción segura.',
  questions: [
    {
      id: 'fool-advanced-1',
      prompt: 'En una lectura sobre aceptar una oferta, el Loco y el Hierofante aparecen en «deseo» y «factor externo». ¿Qué síntesis considera ambas cartas?',
      choices: [
        { label: 'La estructura del grupo puede ayudar a concretar una opción para su proyecto personal', correct: false },
        { label: 'La novedad atrae, y las normas del grupo pueden servir de guía o sentirse restrictivas', correct: true },
        { label: 'La opción abierta puede adaptarse a las expectativas y acuerdos de la institución', correct: false },
      ],
      explanation: 'Bunning vincula el Loco con lo nuevo y al Hierofante con grupos, reglas y aprendizaje. La posición externa puede facilitar o limitar la iniciativa.',
      source: bunningFool,
    },
    {
      id: 'fool-advanced-2',
      prompt: 'Preguntas qué tomar en cuenta al independizarte; aparecen el Loco como impulso y el Diablo como patrón a revisar. ¿Qué lectura integra mejor ambas?',
      choices: [
        { label: 'La independencia puede empezar con una prueba pequeña y un plan práctico', correct: false },
        { label: 'La familiaridad puede hacer más atractiva una ruta conocida que una alternativa nueva', correct: false },
        { label: 'La confianza abre opciones mientras observas dependencias o hábitos que reducen tu margen', correct: true },
      ],
      explanation: 'Bunning asocia el Loco con fe y nuevos caminos, y el Diablo con limitaciones o patrones poco sanos; juntos sugieren revisar qué restringe la elección.',
      source: bunningDevil,
    },
    {
      id: 'fool-advanced-3',
      prompt: 'En una lectura sobre un proyecto, el Loco aparece como oportunidad y el Ocho de Oros como trabajo necesario. ¿Qué lectura integra mejor esas posiciones?',
      choices: [
        { label: 'Abrir el proyecto con curiosidad y desarrollar sus habilidades mediante práctica constante', correct: true },
        { label: 'Explorar primero los recursos disponibles antes de elegir una dirección para el proyecto', correct: false },
        { label: 'Tomar el inicio como inspiración antes de decidir si conviene mantener el proyecto', correct: false },
      ],
      explanation: 'Las posiciones permiten leer el Loco como apertura y el Ocho de Oros como práctica. El impulso inicial no elimina el trabajo de desarrollar el proyecto.',
      source: bunningEightPentacles,
    },
    {
      id: 'fool-advanced-4',
      prompt: 'Preguntas por una mudanza: el Loco aparece en «próximo paso» y la Muerte en «lo que queda atrás». ¿Qué lectura respeta ambas posiciones?',
      choices: [
        { label: 'La transición puede pedir cerrar asuntos pendientes antes de explorar otra ruta', correct: false },
        { label: 'Cerrar una etapa puede abrir espacio para explorar una dirección propia', correct: true },
        { label: 'El siguiente paso puede reconstruir gradualmente las rutinas que quedaron atrás', correct: false },
      ],
      explanation: 'Bunning describe la Muerte como final o transición y el Loco como comienzo; sus posiciones permiten una secuencia de cierre y exploración, no una predicción.',
      source: bunningDeath,
    },
    {
      id: 'fool-advanced-5',
      prompt: 'En una tirada sobre cambiar de ciudad, el Loco sale en «deseo» y la Justicia en «factor a considerar». ¿Qué síntesis es más equilibrada?',
      choices: [
        { label: 'Conviene aclarar consecuencias y compromisos antes de elegir una nueva dirección', correct: false },
        { label: 'La decisión puede priorizar una obligación actual antes de revisar otros caminos', correct: false },
        { label: 'El deseo de partir y evaluar responsabilidades pueden orientar juntos la decisión', correct: true },
      ],
      explanation: 'El Loco aporta apertura y la Justicia pide ponderar factores y asumir responsabilidades; ninguna carta decide por la persona.',
      source: bunningJustice,
    },
  ],
}
