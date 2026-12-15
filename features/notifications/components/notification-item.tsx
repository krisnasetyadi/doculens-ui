"use client";

import { CircleCheck, RefreshCw } from "lucide-react";
import { formatRelative } from "@/lib/date";
import type { AppNotification } from "@/services/notifications/type/notification.type";

const KIND_ICON = { analysis_done: CircleCheck, recheck_done: RefreshCw } as const;

/** One notification: what finished, what it found, when. Unread ones carry a dot and a tint. */
export function NotificationItem({ notification, onOpen }: { notification: AppNotification; onOpen: () => void }) {
  const Icon = KIND_ICON[notification.kind as keyof typeof KIND_ICON] ?? CircleCheck;
  return (
    <li>
      <button
        type="button"
        onClick={onOpen}
        className={`flex w-full items-start gap-3 px-4 py-3 text-left transition-colors hover:bg-accent focus-visible:bg-accent focus-visible:outline-none ${
          notification.read ? "" : "bg-info-soft/40"
        }`}
      >
        <Icon aria-hidden="true" className="mt-0.5 size-[18px] shrink-0 text-primary" />
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className={`text-sm text-foreground ${notification.read ? "" : "font-semibold"}`}>{notification.title}</span>
          <span className="line-clamp-2 text-[13px] text-muted-foreground">{notification.body}</span>
          <span className="text-xs text-muted-foreground">{formatRelative(notification.created_at)}</span>
        </span>
        {!notification.read && <span aria-label="Unread" className="mt-1.5 size-2 shrink-0 rounded-full bg-primary" />}
      </button>
    </li>
  );
}
