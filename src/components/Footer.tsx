export default function Footer() {
  return (
    <footer className="border-t border-white/[0.04] px-5 py-8 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 sm:flex-row">
        <span className="font-display text-sm font-medium text-white/40">
          Elegance Plus
        </span>
        <span className="text-xs text-white/20">
          Göcek, Fethiye &middot; {new Date().getFullYear()}
        </span>
      </div>
    </footer>
  );
}
