const dict = {
  nav_boat: { tr: "Tekne", en: "Boat" },
  nav_gallery: { tr: "Galeri", en: "Gallery" },
  nav_booking: { tr: "Rezervasyon", en: "Booking" },
  nav_contact: { tr: "İletişim", en: "Contact" },

  hero_subtitle: {
    tr: "Göcek koylarında günlük ve haftalık\nözel tekne kiralama.",
    en: "Private daily & weekly\nyacht charter in Göcek bays.",
  },
  hero_cta: { tr: "Rezervasyon", en: "Booking" },

  marquee_1: { tr: "Göcek", en: "Göcek" },
  marquee_2: { tr: "Fethiye", en: "Fethiye" },
  marquee_3: { tr: "Ölüdeniz", en: "Ölüdeniz" },
  marquee_4: { tr: "12 Adalar", en: "12 Islands" },
  marquee_5: { tr: "Günlük Tur", en: "Daily Tour" },
  marquee_6: { tr: "Haftalık Charter", en: "Weekly Charter" },
  marquee_7: { tr: "Özel Organizasyon", en: "Private Events" },

  about_title: {
    tr: "12 metre, 3 kabin,\ntam donanım.",
    en: "12 metres, 3 cabins,\nfully equipped.",
  },
  about_desc: {
    tr: "Elegance Plus, Göcek Marina çıkışlı motor yattır. Üst güvertede güneşlenme ve yemek alanı, alt katta üç yatak kabini ve iki banyo bulunur. Tekne mürettebatlı kiralanır — siz sadece keyfine bakarsınız.",
    en: "Elegance Plus is a motor yacht based at Göcek Marina. The upper deck has sunbathing and dining areas while the lower deck houses three cabins and two bathrooms. The boat is rented with crew — you just enjoy the ride.",
  },
  stat_guest: { tr: "Misafir", en: "Guests" },
  stat_cabin: { tr: "Kabin", en: "Cabins" },
  stat_bath: { tr: "Banyo", en: "Baths" },
  feat_1: { tr: "Ahşap yüzme platformu ve denize kolay giriş", en: "Wooden swim platform with easy sea access" },
  feat_2: { tr: "Güverte üzerinde yemek servisi", en: "On-deck dining service" },
  feat_3: { tr: "Wi-Fi, Bluetooth ses sistemi", en: "Wi-Fi, Bluetooth sound system" },
  feat_4: { tr: "Deneyimli kaptan ve mürettebat", en: "Experienced captain and crew" },

  gallery_title: { tr: "Galeri", en: "Gallery" },
  gallery_count: { tr: "fotoğraf", en: "photos" },

  booking_title: { tr: "Tarih seçin,\nhemen yazalım.", en: "Pick your dates,\nlet's get in touch." },
  booking_desc: {
    tr: "Başlangıç ve bitiş tarihinizi seçin. Rezervasyon butonuna bastığınızda seçtiğiniz tarihlerle birlikte WhatsApp üzerinden bize ulaşırsınız.",
    en: "Select your start and end dates. When you tap the booking button, you'll reach us on WhatsApp with your chosen dates.",
  },
  booking_start: { tr: "Giriş", en: "Check-in" },
  booking_end: { tr: "Çıkış", en: "Check-out" },
  booking_pick: { tr: "Tarih seçin", en: "Pick a date" },
  booking_nights: { tr: "gece", en: "nights" },
  booking_cta: { tr: "Rezervasyon Yap", en: "Book Now" },
  booking_msg_full: {
    tr: (start: string, end: string, nights: number) =>
      `Merhaba, Elegance Plus teknesini ${start} – ${end} tarihleri arasında (${nights} gece) kiralamak istiyorum. Müsaitlik ve fiyat bilgisi alabilir miyim?`,
    en: (start: string, end: string, nights: number) =>
      `Hello, I'd like to rent Elegance Plus from ${start} to ${end} (${nights} nights). Could you let me know about availability and pricing?`,
  },
  booking_msg_start: {
    tr: (start: string) =>
      `Merhaba, Elegance Plus teknesini ${start} tarihinden itibaren kiralamak istiyorum. Müsaitlik ve fiyat bilgisi alabilir miyim?`,
    en: (start: string) =>
      `Hello, I'd like to rent Elegance Plus starting from ${start}. Could you let me know about availability and pricing?`,
  },
  booking_msg_none: {
    tr: "Merhaba, Elegance Plus teknesini kiralamak istiyorum. Müsaitlik ve fiyat bilgisi alabilir miyim?",
    en: "Hello, I'd like to rent Elegance Plus. Could you let me know about availability and pricing?",
  },

  contact_title: { tr: "Fiyat ve müsaitlik için\nbize yazın.", en: "Get in touch for\npricing & availability." },
  contact_desc: {
    tr: "Günlük tur, haftalık charter veya özel organizasyon — programınıza uygun teklif hazırlayalım.",
    en: "Daily tour, weekly charter or private event — let us prepare a tailored offer for your schedule.",
  },
  contact_label: { tr: "İletişim", en: "Contact" },
  contact_location: { tr: "Göcek Marina, Fethiye", en: "Göcek Marina, Fethiye" },
  contact_wa: { tr: "WhatsApp", en: "WhatsApp" },
  contact_call: { tr: "Ara", en: "Call" },
  contact_wa_msg: {
    tr: "Merhaba, Elegance Plus hakkında bilgi almak istiyorum.",
    en: "Hello, I'd like to get information about Elegance Plus.",
  },
} as const;

export type TKey = keyof typeof dict;

export function t(key: TKey, lang: "tr" | "en"): string {
  const v = dict[key];
  if (!v) return key;
  const val = v[lang];
  if (typeof val === "string") return val;
  return key;
}

export function tFn<A extends unknown[]>(
  key: TKey,
  lang: "tr" | "en"
): (...args: A) => string {
  const v = dict[key] as Record<string, unknown>;
  const val = v[lang];
  if (typeof val === "function") return val as (...args: A) => string;
  return () => String(val ?? key);
}
