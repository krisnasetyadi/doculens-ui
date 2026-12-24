/**
 * The product's identity, in one place: the page titles and every sentence in the app that names the
 * product read from here.
 *
 * The logo is not here: its shape is in lib/logo.ts, drawn by components/brand-mark.tsx. Storage keys
 * and events keep their old `doculens-` prefix on purpose, because renaming them would drop what users
 * have saved.
 */
export const BRAND = {
  name: "Ocullar",
  descriptor: "Document intelligence",
  /** The landing page's title, after the name. */
  tagline: "Ask your files, chats, and databases",
  description:
    "Ask questions across PDFs, Word and Excel files, chats, and databases. Every answer links to the exact passage, and policies can be checked against your own rules.",
} as const;
