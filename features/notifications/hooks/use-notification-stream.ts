"use client";

import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { readSse } from "@/lib/sse";
import { ApiError } from "@/services/api-error";
import { notificationsApi } from "@/services/notifications/handler/notifications.api";
import { notificationsKeys } from "@/services/notifications/handler/notifications.keys";
import type { AppNotification, NotificationList } from "@/services/notifications/type/notification.type";
import { reconnectDelay, withIncoming } from "../lib/notifications";

/**
 * Keeps the notification event stream open while the workspace is visible (MS-1120).
 *
 * - "ready" (sent on every connect) refetches the list, so one that arrived while the stream was
 *   down is not missed; each "notification" goes straight into the cached list.
 * - Only while the tab is visible: a hidden tab closes its stream, so many open tabs don't use up
 *   the browser's few connections per host (six on HTTP/1.1) and block every other request. It
 *   reopens, and refetches, when the tab is shown again.
 * - The server ends the stream every 15 minutes: it reopens at once. A failed connection, or one
 *   that ended before "ready" (a proxy or a sleeping server answering and closing), waits longer
 *   each time, up to 30 seconds.
 * - A 401 stops it quietly: the expired session is handled by the user's next own action.
 */
export function useNotificationStream(enabled: boolean) {
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!enabled) return;
    let stopped = false;
    let controller: AbortController | null = null;
    let timer: ReturnType<typeof setTimeout> | null = null;

    const close = () => {
      if (timer) clearTimeout(timer);
      timer = null;
      controller?.abort();
      controller = null;
    };

    const connect = (attempt: number) => {
      if (stopped || document.hidden) return;
      const current = new AbortController();
      controller = current;
      let ready = false;
      notificationsApi
        .openStream(current.signal)
        .then(async (response) => {
          for await (const event of readSse(response)) {
            if (event.event === "ready") {
              ready = true;
              void queryClient.invalidateQueries({ queryKey: notificationsKeys.list() });
            } else if (event.event === "notification") {
              const incoming = JSON.parse(event.data) as AppNotification;
              queryClient.setQueryData<NotificationList>(notificationsKeys.list(), (list) => withIncoming(list, incoming));
            }
          }
        })
        .catch((err: unknown) => {
          // Deliberately quiet: the bell keeps its last list and the stream is tried again.
          if (err instanceof ApiError && err.status === 401) stopped = true;
        })
        .finally(() => {
          // Closed on purpose (hidden tab, unmount) or replaced by a newer connection: nothing to do.
          if (stopped || current.signal.aborted || controller !== current) return;
          timer = setTimeout(() => connect(ready ? 0 : attempt + 1), ready ? 0 : reconnectDelay(attempt));
        });
    };

    const onVisibility = () => {
      if (document.hidden) close();
      else if (!controller) connect(0);
    };

    document.addEventListener("visibilitychange", onVisibility);
    connect(0);
    return () => {
      stopped = true;
      document.removeEventListener("visibilitychange", onVisibility);
      close();
    };
  }, [enabled, queryClient]);
}
