export interface ProductVideo {
  /** Files under public/marketing, best format first: { src: "/marketing/tour.webm", type: "video/webm" }. */
  sources: { src: string; type: "video/mp4" | "video/webm" }[];
  /** Shown before the video plays, so the section never opens on an empty box. */
  poster: string;
  /** Subtitles, as a WebVTT file. */
  captions: { src: string; language: string; label: string }[];
  width: number;
  height: number;
}

/**
 * The promo video on the landing page. Null until the file exists, and then the section is not on
 * the page at all. To publish it: put the files in public/marketing and describe them here.
 */
export const PRODUCT_VIDEO: ProductVideo | null = null;
