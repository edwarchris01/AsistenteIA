import { Assistant } from '@/types/assistant';

export const LANGUAGES = [
  { value: 'Español', label: 'Español' },
  { value: 'Inglés', label: 'Inglés' },
  { value: 'Portugués', label: 'Portugués' },
];

export const TONES = [
  { value: 'Formal', label: 'Formal' },
  { value: 'Casual', label: 'Casual' },
  { value: 'Profesional', label: 'Profesional' },
  { value: 'Amigable', label: 'Amigable' },
];

export const RESPONSE_LENGTH_OPTIONS = [
  { key: 'short', label: 'Cortas' },
  { key: 'medium', label: 'Medias' },
  { key: 'long', label: 'Largas' },
] as const;

export const INITIAL_ASSISTANTS: Assistant[] = [
  {
    id: '1',
    name: 'Asistente de Ventas',
    language: 'Español',
    tone: 'Profesional',
    responseLength: { short: 30, medium: 50, long: 20 },
    audioEnabled: true,
    rules: 'Eres un asistente especializado en ventas. Siempre sé cordial y enfócate en identificar necesidades del cliente antes de ofrecer productos.',
  },
  {
    id: '2',
    name: 'Soporte Técnico',
    language: 'Inglés',
    tone: 'Amigable',
    responseLength: { short: 20, medium: 30, long: 50 },
    audioEnabled: false,
    rules: 'Ayudas a resolver problemas técnicos de manera clara y paso a paso. Siempre confirma que el usuario haya entendido antes de continuar.',
  },
];

export const SIMULATED_RESPONSES = [
  'Entendido, ¿en qué más puedo ayudarte?',
  'Esa es una excelente pregunta. Déjame explicarte...',
  'Claro, con gusto te ayudo con eso.',
  '¿Podrías darme más detalles sobre tu consulta?',
  'Perfecto, he registrado esa información.',
  'Gracias por compartir esa información.',
  'Estoy aquí para ayudarte en lo que necesites.',
  'Déjame verificar eso por ti.',
];

export const STORAGE_KEY = 'assistants_data';
export const STORAGE_VERSION = 1;
