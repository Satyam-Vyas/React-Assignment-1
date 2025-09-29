//types
import type { Message } from "@/types/message";
import type { ReactElement } from "react";

//components
import { ChatMessage } from "@/components/ChatArea/ChatMessage";
import { EmptyChatScreen } from "@/components/ChatArea/EmptyChatScreen";

type ChatMessagesProps = {
  selectedConversationMessages: Message[];
  onDeleteMessage: (messageId: string) => void;
};

export function ChatMessages({
  selectedConversationMessages,
  onDeleteMessage,
}: ChatMessagesProps): ReactElement {
  const hasMessages = selectedConversationMessages.length > 0;

  return (
    <div className="h-[calc(100vh-140px)] flex-grow overflow-y-auto bg-chat-background bg-fixed">
      {hasMessages ? (
        <MessageList
          messages={selectedConversationMessages}
          onDeleteMessage={onDeleteMessage}
        />
      ) : (
        <EmptyChatScreen />
      )}
    </div>
  );
}

interface MessageListProps {
  messages: Message[];
  onDeleteMessage: (messageId: string) => void;
}

function MessageList({
  messages,
  onDeleteMessage,
}: MessageListProps): ReactElement {
  return (
    <div className="h-full z-0">
      <div className="px-4 sm:px-8 py-6 relative z-10">
        <div className="flex flex-col space-y-4">
          {messages.map(
            (message: Message): ReactElement => (
              <ChatMessage
                key={message.id}
                message={message}
                onDelete={onDeleteMessage}
              />
            )
          )}
        </div>
      </div>
    </div>
  );
}
