//components
import { UserProfile } from "@/components/Common/UserProfile";
import { IconButton } from "@/components/Common/IconButton";

//constants
import { CONNECTIONS } from "@/constant/connections";

//enums
import { ICON_PATHS } from "@/types/enums";

//types
import type { User } from "@/types/user";
import type { ReactElement } from "react";
import type { ConnectionId } from "@/types/user";

//libraries
import { memo } from "react";

type ChatHeaderProps = {
  selectedConversationId: ConnectionId;
};

export const ChatHeader = memo(
  ({ selectedConversationId }: ChatHeaderProps): ReactElement => {
    const selectedConversation = CONNECTIONS.find(
      (connection: User) => connection.id === selectedConversationId
    );
    const selectedConversationName = selectedConversation?.name;
    const selectedConversationProfileImg = selectedConversation?.profileImg;

    return (
      <div className="h-20 px-2 sm:px-4 py-2 sm:py-3 flex justify-between items-center bg-header-background border-b border-conversation-border">
        <UserProfile
          imgUrl={selectedConversationProfileImg || ""}
          name={selectedConversationName || ""}
          isOnline={false}
        />
        <div className="flex items-center gap-2 sm:gap-12 pr-1 sm:pr-6">
          <IconButton path={ICON_PATHS.VIDEO_CALL} />
          <IconButton path={ICON_PATHS.VOICE_CALL} />
          <IconButton path={ICON_PATHS.SEARCH} />
        </div>
      </div>
    );
  }
);
