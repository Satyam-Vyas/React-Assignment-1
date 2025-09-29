//types
import type { ReactElement } from "react";

interface ProfileAvatarProps {
  imgUrl: string;
  name: string;
  isOnline: boolean;
}

export function UserProfile({
  imgUrl,
  name,
  isOnline,
}: ProfileAvatarProps): ReactElement {
  return (
    <div className="flex items-center gap-3 sm:gap-6">
      <div className="relative">
        <img
          src={imgUrl}
          alt={`${name}'s profile`}
          className="w-4 h-4 sm:w-10 sm:h-10 rounded-full object-cover"
        />
        {isOnline && (
          <span
            className="absolute bottom-0 right-0 w-2 h-2 sm:w-3 sm:h-3 bg-online-status rounded-full
            border-2 border-header-background"
          ></span>
        )}
      </div>
      <h1 className="text-white font-medium text-sm sm:text-lg">{name}</h1>
    </div>
  );
}
