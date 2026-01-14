
export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export interface SearchResult {
  title: string;
  uri: string;
}

export interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  timestamp: number;
}

export interface Contact {
  id: string;
  name: string;
  number: string;
  initials: string;
  color: string;
}

export type CallType = 'incoming' | 'outgoing' | 'missed';

export interface CallLog {
  id: string;
  number: string;
  name?: string;
  type: CallType;
  timestamp: number;
}

export enum AppTab {
  HOME = 'home',
  MESSAGES = 'messages',
  PHONE = 'phone',
  CONTACTS = 'contacts'
}

export interface Conversation {
  contactId: string;
  lastMessage?: string;
  timestamp: number;
  unread?: boolean;
}
