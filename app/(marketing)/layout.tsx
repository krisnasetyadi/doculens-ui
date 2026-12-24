/** The public site. The attribute turns on the public theme (app/public-theme.css) for the document. */
export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div data-public-theme="" className="min-h-screen bg-background text-foreground">
      {children}
    </div>
  );
}
