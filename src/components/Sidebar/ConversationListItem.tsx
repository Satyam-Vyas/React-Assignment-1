//types
import type { User } from "@/types/user";
import type { ReactElement } from "react";

//components
import { UserProfile } from "@/components/Common/UserProfile";

type ConversationListItemProps = {
  user: User;
  isSelected: boolean;
  onClick: () => void;
};

export function ConversationListItem({
  user,
  isSelected,
  onClick,
}: ConversationListItemProps): ReactElement {
  return (
    <div
      className={`h-20 p-3 border-b-2 border-conversation-border cursor-pointer flex justify-between items-center transition-all duration-200 
        ${
          isSelected
            ? "bg-selected-item-background"
            : "hover:bg-hover-item-background"
        }`}
      onClick={onClick}
    >
      <UserProfile imgUrl={user.profileImg} name={user.name} isOnline={false} />
    </div>
  );
}
