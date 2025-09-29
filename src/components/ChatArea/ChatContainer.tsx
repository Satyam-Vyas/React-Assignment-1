//utils
import { initMessagesForAllConnections } from "@/utils/initMessagesForAllUsers";

//components
import { ChatHeader } from "@/components/ChatArea/ChatHeader";
import { ChatMessages } from "@/components/ChatArea/ChatMessages";
import { MessageComposer } from "@/components/ChatArea/MessageComposer";

//types
import type { Messages, Message } from "@/types/message";
import type { ReactElement } from "react";
import type { ConnectionId } from "@/types/user";

//hooks
import { useState, useCallback } from "react";

type ChatContainerProps = {
  selectedConversationId: ConnectionId;
};

export function ChatContainer({
  selectedConversationId,
}: ChatContainerProps): ReactElement {
  const [messages, setMessages] = useState<Messages>(
    initMessagesForAllConnections()
  );

  const handleSendMessage = useCallback(
    (message: Message): void => {
      setMessages((prevMessages: Messages) => ({
        ...prevMessages,
        [selectedConversationId]: [
          ...(prevMessages[selectedConversationId] || []),
          message,
        ],
      }));
    },
    [selectedConversationId]
  );

  const handleDeleteMessage = useCallback(
    (messageId: string): void => {
      setMessages((prevMessages) => ({
        ...prevMessages,
        [selectedConversationId]: prevMessages[selectedConversationId].filter(
          (message) => message.id !== messageId
        ),
      }));
    },
    [selectedConversationId]
  );

  return (
    <div className="w-full flex flex-col h-[100vh]">
      <ChatHeader selectedConversationId={selectedConversationId} />
      <ChatMessages
        selectedConversationMessages={messages[selectedConversationId]}
        onDeleteMessage={handleDeleteMessage}
      />
      <MessageComposer
        onSendMessage={handleSendMessage}
        key={selectedConversationId}
      />
    </div>
  );
}
