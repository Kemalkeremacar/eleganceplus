import { useState, useMemo } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PHONE_WHATSAPP } from "../data/contact";
import { useLang } from "../i18n/LangContext";
import { t, tFn } from "../i18n/t";

const DAYS_TR = ["Pt", "Sa", "Çr", "Pr", "Cu", "Ct", "Pz"];
const DAYS_EN = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
const MONTHS_TR = [
  "Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran",
  "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık",
];
const MONTHS_EN = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function sameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

function isBetween(d: Date, start: Date, end: Date) {
  return d.getTime() > start.getTime() && d.getTime() < end.getTime();
}

function diffDays(a: Date, b: Date) {
  return Math.round(Math.abs(b.getTime() - a.getTime()) / 86400000);
}

function stripTime(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function formatDate(d: Date, lang: "tr" | "en") {
  const months = lang === "tr" ? MONTHS_TR : MONTHS_EN;
  return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
}

export default function Booking() {
  const { lang } = useLang();
  const today = stripTime(new Date());
  const dayNames = lang === "tr" ? DAYS_TR : DAYS_EN;
  const monthNames = lang === "tr" ? MONTHS_TR : MONTHS_EN;

  const [viewDate, setViewDate] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1)
  );
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [picking, setPicking] = useState<"start" | "end">("start");

  const days = useMemo(() => {
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    const firstDay = new Date(year, month, 1);
    let startOffset = firstDay.getDay() - 1;
    if (startOffset < 0) startOffset = 6;
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells: (Date | null)[] = [];
    for (let i = 0; i < startOffset; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d));
    return cells;
  }, [viewDate]);

  const prevMonth = () =>
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1));
  const nextMonth = () =>
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1));

  const canGoPrev =
    viewDate.getFullYear() > today.getFullYear() ||
    (viewDate.getFullYear() === today.getFullYear() && viewDate.getMonth() > today.getMonth());

  function handleDayClick(d: Date) {
    if (d < today) return;
    if (picking === "start") {
      setStartDate(d);
      if (endDate && d >= endDate) setEndDate(null);
      setPicking("end");
    } else {
      if (startDate && d <= startDate) {
        setStartDate(d);
        setEndDate(null);
        setPicking("end");
      } else {
        setEndDate(d);
        setPicking("start");
      }
    }
  }

  function getDayClass(d: Date) {
    const isPast = d < today;
    const isToday = sameDay(d, today);
    const isStart = startDate && sameDay(d, startDate);
    const isEnd = endDate && sameDay(d, endDate);
    const inRange = startDate && endDate && isBetween(d, startDate, endDate);

    if (isPast) return "text-white/10 cursor-not-allowed";
    if (isStart || isEnd) return "bg-white text-navy-950 font-semibold rounded-lg";
    if (inRange) return "bg-white/10 text-white rounded-lg";
    if (isToday) return "text-white ring-1 ring-white/20 rounded-lg";
    return "text-white/60 hover:bg-white/5 rounded-lg";
  }

  const nightCount = startDate && endDate ? diffDays(startDate, endDate) : null;

  function buildWhatsAppUrl() {
    let msg: string;
    if (startDate && endDate && nightCount !== null) {
      const fn = tFn<[string, string, number]>("booking_msg_full", lang);
      msg = fn(formatDate(startDate, lang), formatDate(endDate, lang), nightCount);
    } else if (startDate) {
      const fn = tFn<[string]>("booking_msg_start", lang);
      msg = fn(formatDate(startDate, lang));
    } else {
      msg = t("booking_msg_none", lang);
    }
    return `https://wa.me/${PHONE_WHATSAPP}?text=${encodeURIComponent(msg)}`;
  }

  return (
    <section id="rezervasyon" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="whitespace-pre-line font-display text-3xl font-bold leading-snug text-white sm:text-4xl">
              {t("booking_title", lang)}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-white/40">
              {t("booking_desc", lang)}
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3">
              <button
                onClick={() => setPicking("start")}
                className={`rounded-xl border px-4 py-4 text-left transition-colors ${
                  picking === "start" ? "border-white/20 bg-white/[0.04]" : "border-white/[0.06] bg-white/[0.02]"
                }`}
              >
                <span className="text-[11px] uppercase tracking-wider text-white/30">
                  {t("booking_start", lang)}
                </span>
                <p className="mt-1 text-[15px] font-medium text-white">
                  {startDate ? formatDate(startDate, lang) : t("booking_pick", lang)}
                </p>
              </button>
              <button
                onClick={() => setPicking("end")}
                className={`rounded-xl border px-4 py-4 text-left transition-colors ${
                  picking === "end" ? "border-white/20 bg-white/[0.04]" : "border-white/[0.06] bg-white/[0.02]"
                }`}
              >
                <span className="text-[11px] uppercase tracking-wider text-white/30">
                  {t("booking_end", lang)}
                </span>
                <p className="mt-1 text-[15px] font-medium text-white">
                  {endDate ? formatDate(endDate, lang) : t("booking_pick", lang)}
                </p>
              </button>
            </div>

            {nightCount !== null && (
              <p className="mt-4 text-sm text-white/40">
                {nightCount} {t("booking_nights", lang)} &middot; {formatDate(startDate!, lang)} &ndash; {formatDate(endDate!, lang)}
              </p>
            )}

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-4 text-sm font-semibold text-white transition-opacity hover:opacity-90 sm:w-auto sm:px-10"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              {t("booking_cta", lang)}
            </a>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02]">
              <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-4 sm:px-6">
                <button
                  onClick={prevMonth}
                  disabled={!canGoPrev}
                  className="rounded-lg p-1.5 text-white/40 transition-colors hover:bg-white/5 hover:text-white disabled:opacity-20 disabled:hover:bg-transparent"
                  aria-label={lang === "tr" ? "Önceki ay" : "Previous month"}
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="text-sm font-medium text-white">
                  {monthNames[viewDate.getMonth()]} {viewDate.getFullYear()}
                </span>
                <button
                  onClick={nextMonth}
                  className="rounded-lg p-1.5 text-white/40 transition-colors hover:bg-white/5 hover:text-white"
                  aria-label={lang === "tr" ? "Sonraki ay" : "Next month"}
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <div className="p-4 sm:p-6">
                <div className="mb-2 grid grid-cols-7 text-center">
                  {dayNames.map((d) => (
                    <span key={d} className="py-2 text-[11px] font-medium uppercase tracking-wider text-white/25">
                      {d}
                    </span>
                  ))}
                </div>

                <div className="grid grid-cols-7 gap-y-1">
                  {days.map((d, i) =>
                    d ? (
                      <button
                        key={i}
                        onClick={() => handleDayClick(d)}
                        className={`mx-auto flex h-10 w-10 items-center justify-center text-sm transition-colors ${getDayClass(d)}`}
                      >
                        {d.getDate()}
                      </button>
                    ) : (
                      <span key={i} />
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
