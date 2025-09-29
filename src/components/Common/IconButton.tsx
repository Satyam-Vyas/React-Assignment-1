//enums
import { SIZE_OPTIONS } from "@/types/enums";

//types
import type { ReactElement } from "react";

//constants
import { ICON_BUTTON_SIZE_CLASSES } from "@/constant/sizeClasses";

interface IconButtonProps {
  path: string;
  onClick?: () => void;
  className?: string;
  size?: SIZE_OPTIONS;
}

export function IconButton({
  path,
  onClick,
  className = "",
  size = SIZE_OPTIONS.MEDIUM,
}: IconButtonProps): ReactElement {
  return (
    <button
      onClick={onClick}
      className={`text-icon-color hover:text-white transition-colors ${className}`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className={ICON_BUTTON_SIZE_CLASSES[size]}
      >
        <path d={path} />
      </svg>
    </button>
  );
}
