"use client";

import { useEffect } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { notificationsMutations, notificationsQueries } from "@/services/notifications/handler/notifications.queries";
import { shouldMarkRunRead } from "../lib/notifications";

/** Opening a result marks its notifications read (MS-1120), however the user got there. Only
 * when one of them may still be unread, so an ordinary visit sends nothing. */
export function useMarkRunRead(runId: string | null) {
  const listQuery = useQuery(notificationsQueries.list());
  const { mutate } = useMutation(notificationsMutations.markRead());
  const unread = !!runId && shouldMarkRunRead(listQuery.data, runId);

  useEffect(() => {
    // Deliberately quiet on failure: the bell still shows it unread and a click marks it read.
    if (unread && runId) mutate({ run_id: runId });
  }, [unread, runId, mutate]);
}
