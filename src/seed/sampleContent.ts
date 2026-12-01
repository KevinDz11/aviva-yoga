import type { Course, Lesson, Membership, SiteSetting } from '@/payload-types'

type RichText = NonNullable<Course['description']>

/** Construye el JSON de Lexical para uno o varios párrafos de texto plano. */
function paragraphs(...texts: string[]): RichText {
  return {
    root: {
      type: 'root',
      format: '',
      indent: 0,
      version: 1,
      direction: 'ltr',
      children: texts.map((text) => ({
        type: 'paragraph',
        format: '',
        indent: 0,
        version: 1,
        direction: 'ltr',
        textFormat: 0,
        children: [{ type: 'text', text, format: 0, style: '', mode: 'normal', detail: 0, version: 1 }],
      })),
    },
  }
}

type SampleLesson = Pick<Lesson, 'title' | 'module' | 'order' | 'durationMinutes' | 'isFreePreview' | 'description'>
type SampleCourse = Pick<
  Course,
  'title' | 'slug' | 'published' | 'shortDescription' | 'description' | 'level' | 'priceMxn' | 'priceUsd'
> & { lessons: SampleLesson[] }

export const SAMPLE_MEMBERSHIP: Omit<Membership, 'id' | 'createdAt' | 'updatedAt'> = {
  enabled: true,
  monthlyPriceMxn: 299,
  monthlyPriceUsd: 17,
  annualPriceMxn: 2490,
  annualPriceUsd: 139,
  benefits: [
    { text: 'Acceso a todos los cursos, incluidos los nuevos' },
    { text: 'Practica desde cualquier dispositivo, cuando quieras' },
    { text: 'Cancela en cualquier momento desde tu cuenta' },
  ],
}

export const SAMPLE_SITE_SETTINGS: Omit<SiteSetting, 'id' | 'createdAt' | 'updatedAt'> = {
  instructorName: '[Nombre de la instructora]',
  instructorTagline: 'Instructora de yoga · texto de ejemplo',
  bio: paragraphs(
    'Este es un texto de ejemplo. Aquí va la historia de la instructora: cómo llegó al yoga, su formación y lo que quiere compartir con sus alumnas.',
    'La clienta lo reemplaza desde el panel, en Configuración → Datos del sitio.',
  ),
  contactEmail: null,
  whatsapp: null,
  instagram: null,
}

export const SAMPLE_COURSES: SampleCourse[] = [
  {
    title: 'Yoga para principiantes',
    slug: 'yoga-para-principiantes',
    published: true,
    level: 'beginner',
    priceMxn: 499,
    priceUsd: 29,
    shortDescription:
      'Tus primeras semanas en el tapete: posturas básicas, respiración y una rutina corta que puedes repetir en casa.',
    description: paragraphs(
      'Curso de ejemplo. Pensado para quien nunca ha practicado o quiere retomar con bases sólidas.',
      'Al terminar tendrás una rutina de 20 minutos que puedes hacer sola, sin miedo a lastimarte.',
    ),
    lessons: [
      { title: 'Bienvenida y cómo usar el curso', module: 'Semana 1 · Bases', order: 1, durationMinutes: 8, isFreePreview: true },
      { title: 'Respiración consciente', module: 'Semana 1 · Bases', order: 2, durationMinutes: 15, isFreePreview: false },
      { title: 'Postura de la montaña y alineación', module: 'Semana 1 · Bases', order: 3, durationMinutes: 18, isFreePreview: false },
      { title: 'Saludo al sol, paso a paso', module: 'Semana 2 · Movimiento', order: 4, durationMinutes: 22, isFreePreview: false },
      { title: 'Tu primera rutina completa', module: 'Semana 2 · Movimiento', order: 5, durationMinutes: 25, isFreePreview: false },
    ],
  },
  {
    title: 'Respiración y calma',
    slug: 'respiracion-y-calma',
    published: true,
    level: 'all',
    priceMxn: 349,
    priceUsd: 19,
    shortDescription:
      'Técnicas de respiración (pranayama) y relajación para bajar el estrés y dormir mejor.',
    description: paragraphs('Curso de ejemplo. Prácticas cortas para hacer en cualquier momento del día.'),
    lessons: [
      { title: 'Por qué respirar cambia cómo te sientes', order: 1, durationMinutes: 10, isFreePreview: true },
      { title: 'Respiración diafragmática', order: 2, durationMinutes: 12, isFreePreview: false },
      { title: 'Respiración alterna (Nadi Shodhana)', order: 3, durationMinutes: 14, isFreePreview: false },
      { title: 'Relajación guiada para dormir', order: 4, durationMinutes: 20, isFreePreview: false },
    ],
  },
  {
    title: 'Vinyasa para despertar',
    slug: 'vinyasa-para-despertar',
    published: true,
    level: 'intermediate',
    priceMxn: 649,
    priceUsd: 37,
    shortDescription:
      'Secuencias fluidas de 30 minutos para empezar el día con energía y ganar fuerza y flexibilidad.',
    description: paragraphs('Curso de ejemplo. Para quien ya conoce las posturas básicas y quiere un reto.'),
    lessons: [
      { title: 'Calentamiento dinámico', module: 'Fundamentos del flujo', order: 1, durationMinutes: 12, isFreePreview: true },
      { title: 'Transiciones con la respiración', module: 'Fundamentos del flujo', order: 2, durationMinutes: 20, isFreePreview: false },
      { title: 'Flujo de fuerza', module: 'Secuencias', order: 3, durationMinutes: 30, isFreePreview: false },
      { title: 'Flujo de apertura de cadera', module: 'Secuencias', order: 4, durationMinutes: 30, isFreePreview: false },
      { title: 'Flujo completo de la mañana', module: 'Secuencias', order: 5, durationMinutes: 35, isFreePreview: false },
    ],
  },
]
