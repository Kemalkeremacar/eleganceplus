import { useLang } from "../i18n/LangContext";
import { t } from "../i18n/t";

export default function About() {
  const { lang } = useLang();

  return (
    <section id="tekne" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5 lg:pt-4">
            <h2 className="whitespace-pre-line font-display text-3xl font-bold leading-snug text-white sm:text-4xl">
              {t("about_title", lang)}
            </h2>

            <p className="mt-5 text-[15px] leading-relaxed text-white/45">
              {t("about_desc", lang)}
            </p>

            <div className="mt-10 grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-white/[0.06]">
              {[
                { val: "8", label: t("stat_guest", lang) },
                { val: "3", label: t("stat_cabin", lang) },
                { val: "2", label: t("stat_bath", lang) },
              ].map((s) => (
                <div key={s.label} className="bg-white/[0.02] px-4 py-5 text-center">
                  <p className="font-display text-2xl font-bold text-white">
                    {s.val}
                  </p>
                  <p className="mt-1 text-[11px] uppercase tracking-wider text-white/30">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>

            <ul className="mt-8 space-y-2.5 text-[14px] text-white/40">
              {(["feat_1", "feat_2", "feat_3", "feat_4"] as const).map((k) => (
                <li key={k} className="flex items-start gap-2">
                  <span className="mt-1.5 block h-1 w-1 shrink-0 rounded-full bg-white/20" />
                  {t(k, lang)}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-2.5">
              <div className="overflow-hidden rounded-2xl">
                <img
                  src="/images/yacht-exterior-1.jpeg"
                  alt="Elegance Plus"
                  className="aspect-[4/3] w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="overflow-hidden rounded-2xl">
                <img
                  src="/images/yacht-exterior-3.jpeg"
                  alt={lang === "tr" ? "Tekne yan görünüm" : "Yacht side view"}
                  className="aspect-[4/3] w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="overflow-hidden rounded-2xl">
                <img
                  src="/images/yacht-stern.jpeg"
                  alt={lang === "tr" ? "Tekne arkası" : "Yacht stern"}
                  className="aspect-[4/3] w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="overflow-hidden rounded-2xl">
                <img
                  src="/images/yacht-dining.jpeg"
                  alt={lang === "tr" ? "Güverte yemek alanı" : "On-deck dining"}
                  className="aspect-[4/3] w-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
