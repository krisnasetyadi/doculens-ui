// Type-only imports: `node --test` runs this file as is, and it cannot resolve extensionless paths.
import type { AppNotification, NotificationList } from "@/services/notifications/type/notification.type";

/** The header bell (MS-1120): its words, in one place. */
export const NOTIFICATIONS_COPY = {
  bell: "Notifications",
  bellUnread: (n: number) => `Notifications, ${n} unread`,
  title: "Notifications",
  markAllRead: "Mark all as read",
  empty: "Nothing yet. You'll see it here when a check or a recheck finishes.",
  loadFailed: "Couldn't load notifications.",
  retry: "Try again",
} as const;

/** The list the bell keeps: as many as the server sends. */
export const NOTIFICATIONS_SHOWN = 20;

/** "9+" past nine, so the badge stays one small circle. */
export function badgeLabel(unread: number): string | null {
  if (unread <= 0) return null;
  return unread > 9 ? "9+" : String(unread);
}

/** A notification that just arrived on the stream, put at the top of the cached list
 * (once: a reconnect may send it again). */
export function withIncoming(list: NotificationList | undefined, incoming: AppNotification): NotificationList {
  const items = list?.items ?? [];
  if (items.some((n) => n.notification_id === incoming.notification_id)) return list ?? { items, unread_count: 0 };
  return {
    items: [incoming, ...items].slice(0, NOTIFICATIONS_SHOWN),
    unread_count: (list?.unread_count ?? 0) + (incoming.read ? 0 : 1),
  };
}

/** Whether opening this run's result should mark notifications read: one of the cached ones for it
 * is unread, or some unread ones are older than the cached list (which holds only the latest), so
 * one of them may be for this run. */
export function shouldMarkRunRead(list: NotificationList | undefined, runId: string): boolean {
  if (!list) return false;
  if (list.items.some((n) => !n.read && n.payload?.run_id === runId)) return true;
  return list.unread_count > list.items.filter((n) => !n.read).length;
}

/** How long to wait before opening the stream again: 1s, 2s, 4s ... up to 30s. */
export function reconnectDelay(attempt: number): number {
  return Math.min(30_000, 1_000 * 2 ** Math.max(0, attempt));
}
