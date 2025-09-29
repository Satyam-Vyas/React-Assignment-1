//libraries
import { memo } from "react";

//components
import { ConversationListHeader } from "@/components/Sidebar/ConversationListHeader";
import { ConversationListItem } from "@/components/Sidebar/ConversationListItem";

//constants
import { CONNECTIONS } from "@/constant/connections";

//types
import type { ConnectionId, User } from "@/types/user";
import type { ReactElement } from "react";

interface ConversationListProps {
  selectedConversationId: ConnectionId | null;
  onSelectConversation: (id: ConnectionId) => void;
}

export const ConversationList = memo(
  ({
    selectedConversationId,
    onSelectConversation,
  }: ConversationListProps): ReactElement => {
    return (
      <div className="bg-conversation-panel-background flex flex-col max-h-screen border-r-2 border-conversation-border">
        <ConversationListHeader />

        <ul className="flex-auto overflow-auto max-h-full">
          {CONNECTIONS.map((connection: User): ReactElement => {
            return (
              <li key={connection.id}>
                <ConversationListItem
                  user={connection}
                  isSelected={selectedConversationId === connection.id}
                  onClick={(): void => onSelectConversation(connection.id)}
                />
              </li>
            );
          })}
        </ul>
      </div>
    );
  }
);
