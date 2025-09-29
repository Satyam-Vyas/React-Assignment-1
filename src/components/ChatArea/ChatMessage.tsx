//types
import type { Message } from "@/types/message";
import type { ReactElement } from "react";

//constants
import { APP_USER } from "@/constant/appUser";

//enums
import { ICON_PATHS, SIZE_OPTIONS } from "@/types/enums";

//components
import { IconButton } from "@/components/Common/IconButton";

//utils
import { formatTimestamp } from "@/utils/formatTimestamp";

type ChatMessageProps = {
  message: Message;
  onDelete: (messageId: string) => void;
};

export function ChatMessage({
  message,
  onDelete,
}: ChatMessageProps): ReactElement {
  const isSentByCurrentUser = message.senderId === APP_USER.userId;

  return (
    <div
      className={`relative group pl-2 pr-2 pt-2 text-sm rounded-lg flex flex-col max-w-[60%] w-fit ${
        isSentByCurrentUser
          ? "bg-message-outgoing self-end rounded-tr-none"
          : "bg-message-incoming self-start rounded-tl-none"
      }`}
    >
      <div className="text-white">
        <pre className="whitespace-pre-wrap break-words font-sans text-sm leading-5">
          {message.text}
        </pre>
        <div className="text-[10px] text-gray-300 text-right">
          {formatTimestamp(message.timestamp)}
        </div>
      </div>

      <div className="flex justify-end items-center">
        {isSentByCurrentUser && (
          <div
            className={`absolute -top-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
              isSentByCurrentUser ? "-right-0" : "-left-0"
            }`}
          >
            <IconButton
              path={ICON_PATHS.DELETE}
              onClick={(): void => onDelete(message.id)}
              className="w-6 h-6 bg-red-500 hover:bg-red-600 rounded-full flex items-center justify-center text-white"
              size={SIZE_OPTIONS.SMALL}
            />
          </div>
        )}
      </div>
    </div>
  );
}
