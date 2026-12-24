import {
  ChatIcon,
  DatabaseIcon,
  DriveIcon,
  FileIcon,
  PdfIcon,
  ScanIcon,
  SendIcon,
  SheetIcon,
  SlidesIcon,
  WebIcon,
  type SourceIcon,
} from "./source-icons";
import styles from "./source-ticker.module.css";

/** Only what can be added as a source today; the mockup's Slack and Teams cannot. */
const SOURCES: [icon: SourceIcon, name: string][] = [
  [PdfIcon, "PDFs"],
  [ChatIcon, "WhatsApp"],
  [SheetIcon, "Excel"],
  [DatabaseIcon, "PostgreSQL"],
  [WebIcon, "Web pages"],
  [ScanIcon, "Scanned pages"],
  [SendIcon, "Telegram"],
  [FileIcon, "Word"],
  [DriveIcon, "Google Drive"],
  [SlidesIcon, "PowerPoint"],
];

/** A slow band of the sources that can be searched. The second copy only fills the loop. */
export function SourceTicker() {
  return (
    <div className={styles.window}>
      <h2 className="sr-only">Supported sources</h2>
      <div className={styles.band}>
        {[false, true].map((copy) => (
          <ul key={String(copy)} aria-hidden={copy || undefined} className={styles.row}>
            {SOURCES.map(([Icon, name]) => (
              <li key={name} className="flex items-center gap-[0.52em] whitespace-nowrap">
                <Icon className="size-[0.95em] shrink-0 stroke-[1.55] text-[#194984] dark:text-link" />
                {name}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
