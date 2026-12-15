import { ENDPOINT } from "@/services/endpoint";

export const NOTIFICATIONS_ENDPOINT = {
  BASE: ENDPOINT.NOTIFICATIONS,
  READ: "read",
  READ_ALL: "read-all",
  STREAM: "stream",
} as const;
