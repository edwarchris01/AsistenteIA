export interface ResponseLength {
  short: number;
  medium: number;
  long: number;
}

export interface Assistant {
  id: string;
  name: string;
  language: string;
  tone: string;
  responseLength: ResponseLength;
  audioEnabled: boolean;
  rules: string;
}

export interface AssistantFormData {
  name: string;
  language: string;
  tone: string;
  responseLength: ResponseLength;
  audioEnabled: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}
