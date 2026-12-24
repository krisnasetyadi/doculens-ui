import dayjs from "dayjs";
import Link from "next/link";
import { BrandLockup } from "@/components/brand-mark";
import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";

/** Only pages that exist: the mockup's Resources and Company columns have nothing behind them yet. */
const COLUMNS = [
  {
    title: "Product",
    links: [
      { href: "/#sources", label: "Sources" },
      { href: "/#ask", label: `Ask ${BRAND.name}` },
      { href: "/#analysis", label: "Policy analysis" },
      { href: "/#review", label: "Review edits" },
    ],
  },
  {
    title: "Plans",
    links: [
      { href: "/pricing", label: "Pricing" },
      { href: "/pricing#compare", label: "Compare plans" },
    ],
  },
  {
    title: "Account",
    links: [
      { href: "/login", label: "Sign In" },
      { href: "/register", label: "Get Started" },
    ],
  },
];

/** The footer of every public page. `joined` drops its top corners, to continue the section above it. */
export function SiteFooter({ joined = false }: { joined?: boolean }) {
  return (
    <footer
      data-header-tone="ink"
      className={cn(
        "on-ink frame mb-(--frame-gap) bg-ink bg-[radial-gradient(ellipse_64%_95%_at_11%_115%,#1135775e,transparent)] px-[clamp(25px,5vw,100px)] font-manrope",
        joined && "rounded-t-none",
      )}
    >
      <div className="mx-auto max-w-[1480px] text-[#b4c4df]">
        <div
          className={cn(
            "grid gap-x-[5%] gap-y-9 py-[clamp(38px,min(4.7vw,6.25svh),82px)] min-[57.25rem]:grid-cols-[31%_1fr]",
            joined && "border-t border-[#e6edff30]",
          )}
        >
          <div>
            <Link href="/" aria-label={`${BRAND.name} home`} className="focus-ring flex w-fit rounded-lg text-white">
              <BrandLockup className="text-[clamp(27px,2.27vw,43px)] font-[670] tracking-[-0.063em]" />
            </Link>
            <p className="mt-4.5 text-[clamp(14px,1.1vw,19px)]/[1.58] font-medium tracking-[-0.02em] text-pretty min-[57.25rem]:max-w-[17.8em]">
              Search files, chats, and databases with a source for every answer.
            </p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-[clamp(16px,2.4vw,60px)] gap-y-7 sm:grid-cols-3">
            {COLUMNS.map((column) => (
              <div key={column.title}>
                <h2 className="text-[clamp(15px,1.1vw,20px)] font-[650] tracking-[-0.03em] text-white">{column.title}</h2>
                <ul className="mt-3">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="focus-ring inline-flex min-h-[clamp(36px,min(2.87vw,5svh),52px)] items-center rounded-md text-[clamp(14px,1.03vw,18px)] font-medium tracking-[-0.02em] transition-colors duration-150 hover:text-white hover:underline hover:decoration-[#ffbd89] hover:underline-offset-6 pointer-coarse:min-h-11"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <p className="border-t border-[#e6edff30] py-[clamp(18px,min(2vw,2.86svh),34px)] text-[clamp(13px,0.96vw,16px)] font-medium tracking-[-0.02em]">
          © {dayjs().year()} {BRAND.name}
        </p>
      </div>
    </footer>
  );
}
