import { IconDefinition } from "@fortawesome/free-brands-svg-icons";
import { Session } from "next-auth";

export interface AuthButtonProps {
  session: Session | null;
}

export interface AuthButtonItemProps {
  icon: IconDefinition;
  label: string;
  onClick: () => void;
}
