//constants
import { APP_USER } from "@/constant/appUser";

//types
import type { Message as MessageInterface } from "@/types/message";
import type { IDGenerator } from "@/classUtils/IDGenerator";

//utils
import { MessageIDGenerator } from "@/classUtils/IDGenerator";

export class Message implements MessageInterface {
  id: string;
  text: string;
  timestamp: number;
  senderId: string;

  private static idGenerator: IDGenerator = new MessageIDGenerator();

  constructor(text: string, senderId: string = APP_USER.userId) {
    this.id = Message.idGenerator.generateId();
    this.text = text;
    this.timestamp = Date.now();
    this.senderId = senderId;
  }
}
