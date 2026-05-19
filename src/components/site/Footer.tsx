export function Footer() {
  return (
    <footer className="border-t border-border py-12 px-6">
      <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-sm text-muted-foreground">
        <div>
          <div className="font-display text-xl text-foreground">Unger Roofing Winnipeg Ltd.</div>
          <div className="mt-1">59 Speers Rd · Winnipeg, MB · R2J 1M4 · 204-233-0002</div>
        </div>
        <div className="flex gap-6">
          <a href="#services" className="hover:text-foreground cubic-cinema transition-colors">Services</a>
          <a href="#portfolio" className="hover:text-foreground cubic-cinema transition-colors">Portfolio</a>
          <a href="#contact" className="hover:text-foreground cubic-cinema transition-colors">Contact</a>
        </div>
        <div>© {new Date().getFullYear()} Unger Roofing. Licensed · Insured · WCB.</div>
      </div>
    </footer>
  );
}
