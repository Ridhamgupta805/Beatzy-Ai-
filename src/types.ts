export type ViewType = 'generate' | 'remix' | 'master' | 'vocals' | 'assistant' | 'library';

export interface MusicTrack {
  id: string;
  title: string;
  prompt: string;
  url: string;
  createdAt: number;
  genre: string;
  bpm: number;
  mood: string;
  type: 'generation' | 'remix' | 'master' | 'vocal';
}

export interface AssistantMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}
