import RequestHandler from "@/services/request-handler";
import { NOTIFICATIONS_ENDPOINT } from "../endpoint";
import type { NotificationList, NotificationReadRequest } from "../type/notification.type";

const api = new RequestHandler(NOTIFICATIONS_ENDPOINT.BASE);

export const notificationsApi = {
  /** The latest notifications, newest first, and how many are unread. */
  list: (): Promise<NotificationList> => api.find<NotificationList>(""),

  /** Mark these read (clicked), or every one that opens a run (its result was opened). */
  markRead: (body: NotificationReadRequest): Promise<NotificationList> =>
    api.storeAt<NotificationList>(NOTIFICATIONS_ENDPOINT.READ, body),

  markAllRead: (): Promise<NotificationList> => api.storeAt<NotificationList>(NOTIFICATIONS_ENDPOINT.READ_ALL, {}),

  /** The server-sent event stream, body unread; read it with lib/sse readSse. */
  openStream: (signal: AbortSignal): Promise<Response> => api.findRaw(NOTIFICATIONS_ENDPOINT.STREAM, { signal }),
};
