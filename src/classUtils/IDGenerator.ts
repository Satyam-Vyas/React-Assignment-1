export interface IDGenerator {
  generateId(): string;
}

export class MessageIDGenerator implements IDGenerator {
  generateId(): string {
    const timestamp = Date.now();
    const randomStr = Math.random().toString(36).substring(2, 9);
    return `msg_${timestamp}_${randomStr}`;
  }
}
