//hooks
import { useState } from "react";

//components
import { IconButton } from "@/components/Common/IconButton";

//enums
import { ICON_PATHS, SIZE_OPTIONS } from "@/types/enums";

//types
import type { Message as MessageInterface } from "@/types/message";
import type { ReactElement } from "react";

//utils
import { Message } from "@/classUtils/Message";
import { isEnterKeyPressed } from "@/utils/isEnterKeyPressed";

interface MessageComposerProps {
  onSendMessage: (message: MessageInterface) => void;
}

export function MessageComposer({
  onSendMessage,
}: MessageComposerProps): ReactElement {
  const [message, setMessage] = useState<string>("");

  const handleSendMessage = (): void => {
    const trimmedMessage = message.trim();

    if (trimmedMessage) {
      onSendMessage(new Message(trimmedMessage));
      setMessage("");
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent): void => {
    if (isEnterKeyPressed(e)) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div
      className="h-20 px-3 py-2 sm:px-8 sm:py-3 bg-input-container-background flex items-center gap-3 sm:gap-6 border-t
     border-conversation-border"
    >
      <div className="flex items-center flex-grow relative">
        <textarea
          className="bg-input-background text-xs sm:text-sm focus:outline-none text-white rounded-lg
          px-4 py-3 w-full resize-none min-h-[40px] sm:min-h-[48px] overflow-y-auto"
          placeholder="Type a message"
          value={message}
          onChange={(e: React.ChangeEvent<HTMLTextAreaElement>): void =>
            setMessage(e.target.value)
          }
          onKeyDown={handleKeyPress}
          rows={1}
        />
      </div>

      <IconButton
        path={ICON_PATHS.SEND}
        onClick={handleSendMessage}
        className="sm:w-10 sm:h-10 sm:pl-0.5 sm:bg-green-500 sm:hover:bg-green-600 sm:rounded-full 
        flex items-center justify-center text-white sm:hover:text-white"
        size={SIZE_OPTIONS.LARGE}
      />
    </div>
  );
}
