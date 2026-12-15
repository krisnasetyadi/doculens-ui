import { mutationOptions, queryOptions } from "@tanstack/react-query";
import { notificationsApi } from "./notifications.api";
import { notificationsKeys } from "./notifications.keys";

export const notificationsQueries = {
  /** The bell's list. New ones arrive through the event stream, which puts them in this cache
   * (useNotificationStream); a reconnect refetches it, so nothing is missed while it was down.
   * Fresh for 30 seconds, then refetched when the window regains focus, so a notification read
   * in another tab stops counting here too. */
  list: () =>
    queryOptions({
      queryKey: notificationsKeys.list(),
      queryFn: notificationsApi.list,
      staleTime: 30_000,
      refetchOnWindowFocus: true,
    }),
};

export const notificationsMutations = {
  /** Marking read answers with the list as it now reads, which replaces the cached one. */
  markRead: () =>
    mutationOptions({
      mutationFn: notificationsApi.markRead,
      onSuccess: (list, _vars, _onMutateResult, { client }) => client.setQueryData(notificationsKeys.list(), list),
    }),

  markAllRead: () =>
    mutationOptions({
      mutationFn: notificationsApi.markAllRead,
      onSuccess: (list, _vars, _onMutateResult, { client }) => client.setQueryData(notificationsKeys.list(), list),
    }),
};
