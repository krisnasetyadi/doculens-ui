import type { ReactNode, SVGProps } from "react";

/**
 * The signs for the kinds of source, drawn for this page: the icon library has no page marked "PDF"
 * and no scanner line. They take the colour, size and stroke width of the class they are given.
 */
function icon(drawing: ReactNode) {
  return function SourceIcon(props: SVGProps<SVGSVGElement>) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        {...props}
      >
        {drawing}
      </svg>
    );
  };
}

export type SourceIcon = ReturnType<typeof icon>;

export const PdfIcon = icon(
  <path d="M6 15V4a2 2 0 0 1 2-2h6l6 6v12a2 2 0 0 1-2 2H7m7-20v6h6M2 19v-6h2a1.65 1.65 0 1 1 0 3.3H2M8 13h1.1c3.3 0 3.3 6 0 6H8zm6 6v-6h3m-3 3h2.3" />,
);
export const FileIcon = icon(
  <path d="M13.5 2.5h-8a1.5 1.5 0 0 0-1.5 1.5v16c0 .85.7 1.5 1.5 1.5h13A1.5 1.5 0 0 0 20 20V9Z M13.5 2.5V9H20 M8 13h8 M8 17h6" />,
);
export const SheetIcon = icon(
  <>
    <rect x="2" y="3" width="20" height="18" rx="3" />
    <path d="M2 9h20M2 15h20M9 9v12m6-12v12" />
  </>,
);
export const DatabaseIcon = icon(
  <>
    <ellipse cx="12" cy="5.5" rx="8.75" ry="3.5" />
    <path d="M3.25 5.5v13c0 4.6 17.5 4.6 17.5 0v-13M3.25 12c0 4.6 17.5 4.6 17.5 0" />
  </>,
);
export const ChatIcon = icon(
  <path d="M12 2.5c5.6 0 9.5 3.6 9.5 8.7s-3.9 8.9-9.5 8.9q-1.85 0-3.25-.6l-5.9 2.1L4.5 17a8.5 8.5 0 0 1-2-5.8C2.5 6.1 6.4 2.5 12 2.5ZM8.2 11.6h.1m3.65 0h.1m3.65 0h.1" />,
);
export const WebIcon = icon(
  <>
    <circle cx="12" cy="12" r="9.5" />
    <ellipse cx="12" cy="12" rx="4" ry="9.5" />
    <path d="M2.5 12h19" />
  </>,
);
export const ScanIcon = icon(
  <path d="M3 7V4q0-1 1-1h3m10 0h3q1 0 1 1v3M3 17v3q0 1 1 1h3m10 0h3q1 0 1-1v-3M1 12h22M8 8h8M8 16h5" />,
);
export const SendIcon = icon(
  <path d="M2.2 10.5 20.5 3q2-1 1.5 1l-3 16q-.3 1.5-1.8.4l-6-4.7L8 19v-5.5L2 12q-1.5-.75.2-1.5ZM8 13.5 17.5 7l-8 7.5 2 1.5" />,
);
export const DriveIcon = icon(<path d="M8.5 3h7L23 16l-3.3 5H4.3L1 16zm0 0 7.5 13H1m22 0h-7M15.5 3 5 21" />);
export const SlidesIcon = icon(
  <>
    <rect x="2" y="3" width="20" height="13.5" rx="2.5" />
    <path d="M12 16.5v2.7M7.5 21.5l4.5-2.300 4.5 2.300M7 12.500V9.700m5 2.800V7m5 5.500v-4.200" />
  </>,
);
