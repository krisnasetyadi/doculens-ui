"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { IconButton } from "@/components/icon-button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useToast, errorToast } from "@/hooks/use-toast";
import { notificationsMutations, notificationsQueries } from "@/services/notifications/handler/notifications.queries";
import type { AppNotification } from "@/services/notifications/type/notification.type";
import { NOTIFICATIONS_COPY as COPY, badgeLabel } from "../lib/notifications";
import { useNotificationStream } from "../hooks/use-notification-stream";
import { NotificationItem } from "./notification-item";

/** The bell in the header (MS-1120): the unread count, and a list of what finished. A click opens
 * the result and marks it read. New notifications arrive on the event stream it keeps open. */
export function NotificationBell() {
  const router = useRouter();
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const listQuery = useQuery(notificationsQueries.list());
  const markRead = useMutation(notificationsMutations.markRead());
  const markAllRead = useMutation(notificationsMutations.markAllRead());
  useNotificationStream(true);

  const unread = listQuery.data?.unread_count ?? 0;
  const badge = badgeLabel(unread);
  const items = listQuery.data?.items ?? [];

  const openNotification = (notification: AppNotification) => {
    setOpen(false);
    // Deliberately quiet on failure: opening the result marks it read anyway (useMarkRunRead).
    if (!notification.read) markRead.mutate({ notification_ids: [notification.notification_id] });
    if (notification.link) router.push(notification.link);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <IconButton label={unread ? COPY.bellUnread(unread) : COPY.bell} className="relative">
          <Bell className="size-[18px]" />
          {badge && (
            <span
              aria-hidden="true"
              className="absolute right-1 top-1 flex min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-bold leading-4 text-white"
            >
              {badge}
            </span>
          )}
        </IconButton>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-[min(380px,calc(100vw-24px))] p-0">
        <div className="flex items-center justify-between border-b px-4 py-3">
          <h2 className="font-manrope text-sm font-bold text-foreground">{COPY.title}</h2>
          {unread > 0 && (
            <Button
              variant="ghost"
              size="sm"
              loading={markAllRead.isPending}
              onClick={() => markAllRead.mutate(undefined, { onError: (err) => toast(errorToast("Couldn't mark them read", err)) })}
            >
              {COPY.markAllRead}
            </Button>
          )}
        </div>
        {listQuery.isError ? (
          <div className="flex flex-col items-start gap-2 px-4 py-6 text-sm text-muted-foreground">
            {COPY.loadFailed}
            <Button variant="outline" size="sm" onClick={() => void listQuery.refetch()}>
              {COPY.retry}
            </Button>
          </div>
        ) : items.length === 0 ? (
          <p className="px-4 py-6 text-sm text-muted-foreground">{listQuery.isPending ? "Loading…" : COPY.empty}</p>
        ) : (
          <ul className="max-h-[420px] divide-y divide-border/60 overflow-y-auto">
            {items.map((n) => (
              <NotificationItem key={n.notification_id} notification={n} onOpen={() => openNotification(n)} />
            ))}
          </ul>
        )}
      </PopoverContent>
    </Popover>
  );
}
