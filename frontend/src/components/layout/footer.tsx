const Footer = () => {
  return (
    <footer className="mt-16 border-t border-border/70 bg-paper">
      <div className="mx-auto flex max-w-[1600px] flex-col items-center justify-between gap-3 px-6 py-8 text-sm text-muted-foreground sm:flex-row">
        <p className="flex items-center gap-1.5 font-display text-base font-bold text-ink">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">I</span>
          Inkline
        </p>
        <p>Pin, save, and read stories worth staying with.</p>
      </div>
    </footer>
  );
};

export default Footer;
