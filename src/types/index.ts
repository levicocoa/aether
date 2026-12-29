export interface Model {
  id: string;
  name: string;
  description: string;
  tag?: string;
  contextWindow: string;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  model?: string;
}

export interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  createdAt: Date;
  updatedAt: Date;
  model: string;
}

export interface Settings {
  theme: 'dark' | 'darker';
  fontSize: 'small' | 'medium' | 'large';
  model: string;
  temperature: number;
  streamResponses: boolean;
  saveHistory: boolean;
}
