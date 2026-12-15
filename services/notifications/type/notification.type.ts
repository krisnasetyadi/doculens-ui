/** A notification in the header bell (MS-1120). */
export type NotificationKind = "analysis_done" | "recheck_done";

export interface AppNotification {
  notification_id: string;
  kind: NotificationKind | string;
  title: string;
  body: string;
  /** The page it opens, e.g. /analysis/{run_id}. */
  link: string | null;
  payload: { run_id?: string; analysis_id?: string | null } & Record<string, unknown>;
  read: boolean;
  created_at: string;
}

export interface NotificationList {
  items: AppNotification[];
  unread_count: number;
}

/** Mark read: these ids, or every notification that opens this run. */
export interface NotificationReadRequest {
  notification_ids?: string[];
  run_id?: string;
}
