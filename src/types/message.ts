export interface Message {
  id: string;
  text: string;
  timestamp: number;
  senderId: string;
}

export interface Messages {
  [conversationId: string]: Message[];
}
