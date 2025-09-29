//constants
import { APP_USER } from "@/constant/appUser";

//components
import { UserProfile } from "@/components/Common/UserProfile";
import { IconButton } from "@/components/Common/IconButton";

//enums
import { ICON_PATHS } from "@/types/enums";

//types
import type { ReactElement } from "react";

//libraries
import { memo } from "react";

export const ConversationListHeader = memo((): ReactElement => {
  return (
    <div className="h-20 px-4 py-3 flex justify-between items-center bg-header-background border-b border-conversation-border">
      <UserProfile
        imgUrl={APP_USER.profileImg}
        name={APP_USER.name}
        isOnline={true}
      />

      <div className="flex items-center">
        <IconButton path={ICON_PATHS.MENU} />
      </div>
    </div>
  );
});
