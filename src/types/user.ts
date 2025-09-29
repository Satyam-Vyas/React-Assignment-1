import { CONNECTIONS } from "@/constant/connections";

export interface User {
  id: ConnectionId;
  name: string;
  profileImg: string;
}

export type ConnectionId = (typeof CONNECTIONS)[number]["id"];
