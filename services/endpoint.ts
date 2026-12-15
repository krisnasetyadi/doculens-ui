const API_V1 = "api/v1";

export const ENDPOINT = {
  // Auth
  AUTH: `${API_V1}/auth`,

  // Health
  HEALTH: "health",

  // Models
  AVAILABLE_MODELS: `${API_V1}/models/available`,

  // Hybrid Search
  HYBRID_QUERY: `${API_V1}/agnostic/query`,

  // PDF collections — list/upload/activate/delete all live under this one
  // prefix; sub-paths live in services/pdf-collections/endpoint.ts.
  PDF_COLLECTIONS: `${API_V1}/pdf-collections`,

  // Public Links
  PUBLIC_LINKS: `${API_V1}/public-links`,

  // Chat collections
  CHAT_COLLECTIONS: `${API_V1}/chat-collections`,

  // Sessions (chat history)
  SESSIONS: `${API_V1}/sessions`,

  // Database Connections (user-connected external databases)
  DATABASE_CONNECTIONS: `${API_V1}/database-connections`,

  // Telegram (live chat connection — Telethon login, not a file upload)
  TELEGRAM_CONNECTIONS: `${API_V1}/telegram-connections`,

  // Uploaded skill instructions
  SKILLS: `${API_V1}/skills`,

  // A document's own bytes (`GET /files/{collection_id}/{file_name}`). The backend keeps this one path
  // outside the pdf-collections prefix on purpose: it is also handed out as an absolute link.
  FILES: `${API_V1}/files`,

  // Source folders (Files tab only) — MS-274
  SOURCE_FOLDERS: `${API_V1}/source-folders`,

  // Skill: Reference Framework Gap Analysis
  GAP_ANALYSIS: `${API_V1}/analysis/gap-analysis`,

  // The header bell (MS-1120): list, read, read-all, and a server-sent event stream.
  NOTIFICATIONS: `${API_V1}/notifications`,

  // Payments (dummy/test-mode Stripe Checkout flow — MS-90)
  PAYMENTS: `${API_V1}/payments`,
} as const;
