//types
import type { Messages } from "@/types/message";
import type { User } from "@/types/user";

//constants
import { CONNECTIONS } from "@/constant/connections";

export function initMessagesForAllConnections(): Messages {
  return CONNECTIONS.reduce(
    (accumulator: Messages, connection: User): Messages => {
      accumulator[connection.id] = [];
      return accumulator;
    },
    {} as Messages
  );
}
