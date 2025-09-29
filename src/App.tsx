//hooks
import { useState, useCallback } from "react";

//components
import { ConversationList } from "@/components/Sidebar/ConversationList";
import { NoConversationSelectedPreview } from "@/components/ChatArea/NoConversationSelectedPreview";
import { ChatContainer } from "@/components/ChatArea/ChatContainer";

//types
import type { ReactElement } from "react";
import type { ConnectionId } from "@/types/user";

export default function ChatApp(): ReactElement {
  const [selectedConversationId, setSelectedConversationId] =
    useState<ConnectionId | null>(null);

  const handleSelectConversation = useCallback(
    (conversationId: ConnectionId): void => {
      setSelectedConversationId(conversationId);
    },
    []
  );

  return (
    <div className="grid grid-cols-mobile sm:grid-cols-main h-screen w-screen max-h-screen max-w-full overflow-hidden">
      <ConversationList
        selectedConversationId={selectedConversationId}
        onSelectConversation={handleSelectConversation}
      />
      {selectedConversationId ? (
        <ChatContainer selectedConversationId={selectedConversationId} />
      ) : (
        <NoConversationSelectedPreview />
      )}
    </div>
  );
}
