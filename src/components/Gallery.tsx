import { useState, useCallback, useEffect } from "react";
import { X, ArrowLeft, ArrowRight } from "lucide-react";
import { useLang } from "../i18n/LangContext";
import { t } from "../i18n/t";

const images = [
  { src: "/images/yacht-exterior-2.jpeg", tr: "Denizde", en: "At sea" },
  { src: "/images/yacht-exterior-3.jpeg", tr: "Yan görünüm", en: "Side view" },
  { src: "/images/yacht-stern.jpeg", tr: "Kıç taraf", en: "Stern" },
  { src: "/images/yacht-dining.jpeg", tr: "Yemek alanı", en: "Dining area" },
  { src: "/images/cabin-1.jpeg", tr: "Master kabin", en: "Master cabin" },
  { src: "/images/cabin-2.jpeg", tr: "Kabin", en: "Cabin" },
  { src: "/images/cabin-3.jpeg", tr: "Kabin", en: "Cabin" },
  { src: "/images/bathroom-1.jpeg", tr: "Banyo", en: "Bathroom" },
  { src: "/images/bathroom-2.jpeg", tr: "Banyo", en: "Bathroom" },
];

export default function Gallery() {
  const { lang } = useLang();
  const [active, setActive] = useState<number | null>(null);

  const close = useCallback(() => setActive(null), []);
  const prev = useCallback(
    () =>
      setActive((c) =>
        c !== null ? (c - 1 + images.length) % images.length : null
      ),
    []
  );
  const next = useCallback(
    () => setActive((c) => (c !== null ? (c + 1) % images.length : null)),
    []
  );

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active, close, prev, next]);

  return (
    <section id="galeri" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex items-end justify-between">
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            {t("gallery_title", lang)}
          </h2>
          <p className="hidden text-sm text-white/30 sm:block">
            {images.length} {t("gallery_count", lang)}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-3 gap-2.5">
          {images.map((img, i) => (
            <button
              key={img.src}
              onClick={() => setActive(i)}
              className="group relative overflow-hidden rounded-xl"
            >
              <img
                src={img.src}
                alt={img[lang]}
                loading={i < 3 ? "eager" : "lazy"}
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-0 bg-navy-950/0 transition-colors duration-300 group-hover:bg-navy-950/20" />
              <span className="pointer-events-none absolute bottom-0 left-0 right-0 translate-y-full bg-gradient-to-t from-navy-950/70 to-transparent px-3 pb-3 pt-8 text-left text-xs font-medium text-white/80 transition-transform duration-300 group-hover:translate-y-0">
                {img[lang]}
              </span>
            </button>
          ))}
        </div>
      </div>

      {active !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-navy-950/95 backdrop-blur-sm"
          onClick={close}
        >
          <button
            onClick={close}
            className="absolute right-5 top-5 text-white/40 transition-colors hover:text-white"
            aria-label={lang === "tr" ? "Kapat" : "Close"}
          >
            <X className="h-5 w-5" />
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); prev(); }}
            className="absolute left-4 rounded-full bg-white/5 p-3 text-white/40 transition-colors hover:bg-white/10 hover:text-white sm:left-6"
            aria-label={lang === "tr" ? "Önceki" : "Previous"}
          >
            <ArrowLeft className="h-5 w-5" />
          </button>

          <img
            src={images[active].src}
            alt={images[active][lang]}
            className="max-h-[85vh] max-w-[80vw] rounded-lg object-contain"
            onClick={(e) => e.stopPropagation()}
          />

          <button
            onClick={(e) => { e.stopPropagation(); next(); }}
            className="absolute right-4 rounded-full bg-white/5 p-3 text-white/40 transition-colors hover:bg-white/10 hover:text-white sm:right-6"
            aria-label={lang === "tr" ? "Sonraki" : "Next"}
          >
            <ArrowRight className="h-5 w-5" />
          </button>

          <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-4">
            <span className="text-xs text-white/25">
              {active + 1} / {images.length}
            </span>
            <span className="text-xs text-white/40">
              {images[active][lang]}
            </span>
          </div>
        </div>
      )}
    </section>
  );
}
