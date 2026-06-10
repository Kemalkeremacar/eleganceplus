import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { useLang } from "../i18n/LangContext";
import { t } from "../i18n/t";

export default function Navbar() {
  const { lang, toggle } = useLang();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const links = [
    { href: "#tekne", label: t("nav_boat", lang) },
    { href: "#galeri", label: t("nav_gallery", lang) },
    { href: "#rezervasyon", label: t("nav_booking", lang) },
    { href: "#iletisim", label: t("nav_contact", lang) },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-navy-950/90 backdrop-blur-md border-b border-white/[0.04]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
        <a
          href="#"
          className="font-display text-lg font-semibold tracking-wide text-white sm:text-xl"
        >
          Elegance Plus
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[13px] font-medium uppercase tracking-[0.15em] text-white/50 transition-colors hover:text-white"
            >
              {l.label}
            </a>
          ))}

          <button
            onClick={toggle}
            className="ml-2 flex items-center gap-1 rounded-full border border-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white/50 transition-colors hover:border-white/20 hover:text-white"
          >
            <span className={lang === "tr" ? "text-white" : ""}>TR</span>
            <span className="text-white/20">/</span>
            <span className={lang === "en" ? "text-white" : ""}>EN</span>
          </button>
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <button
            onClick={toggle}
            className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white/50"
          >
            {lang === "tr" ? "EN" : "TR"}
          </button>
          <button
            onClick={() => setOpen(!open)}
            className="text-white/70"
            aria-label="Menü"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="bg-navy-950/98 backdrop-blur-lg md:hidden">
          <div className="flex flex-col gap-1 px-5 pb-6 pt-2">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-3 text-sm font-medium text-white/60 transition-colors hover:text-white"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
