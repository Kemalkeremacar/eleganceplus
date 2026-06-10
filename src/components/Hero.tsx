import { useLang } from "../i18n/LangContext";
import { t } from "../i18n/t";

const marqueeItems = [
  "marquee_1", "marquee_2", "marquee_3", "marquee_4",
  "marquee_5", "marquee_6", "marquee_7",
] as const;

export default function Hero() {
  const { lang } = useLang();

  const items = marqueeItems.map((k) => t(k, lang));
  const repeated = [...items, ...items];

  return (
    <section className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/images/yacht-exterior-2.jpeg"
          alt="Elegance Plus — Göcek"
          className="h-full w-full object-cover object-center"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/30 to-navy-950/40" />
      </div>

      <div className="relative z-10 flex min-h-screen flex-col justify-end">
        <div className="px-5 pb-20 sm:px-8 sm:pb-24 lg:px-12">
          <div className="mx-auto w-full max-w-7xl">
            <h1 className="font-display text-[clamp(3rem,8vw,7rem)] font-bold leading-[0.95] text-white">
              Elegance
              <br />
              <span className="italic font-normal text-white/70">Plus</span>
            </h1>

            <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <p className="max-w-sm whitespace-pre-line text-[15px] leading-relaxed text-white/40">
                {t("hero_subtitle", lang)}
              </p>

              <a
                href="#rezervasyon"
                className="inline-flex w-fit items-center gap-2 border-b border-white/25 pb-1 text-sm font-medium text-white/60 transition-colors hover:border-white hover:text-white"
              >
                {t("hero_cta", lang)} &rarr;
              </a>
            </div>
          </div>
        </div>

        <div className="relative overflow-hidden border-t border-white/[0.06] bg-navy-950/60 backdrop-blur-sm">
          <div className="animate-marquee flex whitespace-nowrap py-3.5">
            {repeated.map((item, i) => (
              <span key={i} className="mx-6 flex items-center gap-6 text-[13px] uppercase tracking-[0.2em] text-white/25 sm:mx-8">
                {item}
                <span className="ml-6 block h-1 w-1 rounded-full bg-white/15 sm:ml-8" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
