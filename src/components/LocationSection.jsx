import React from "react";

const MAP_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d0!2d30.0!3d27.0"; // TODO: استبدال الرابط بموقع المطعم الحقيقي

const MAP_LINK =
  "https://www.google.com/maps/search/?api=1&query=%D8%AF%D9%8A%D8%B1%D9%88%D8%B7%20-%20%D8%A3%D8%A8%D9%88%20%D8%AC%D9%8A%D9%84"; // TODO: تحديث برابط دقيق

export default function LocationSection() {
  return (
    <section
      id="location"
      className="py-10 md:py-14 bg-white border-t border-black/5"
    >
      <div className="mx-auto max-w-6xl px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-[#1F1F1F]">
              الموقع
            </h2>
            <p className="text-sm text-black/60 mt-1 font-semibold">
              العنوان:{" "}
              <span className="font-extrabold text-black">ديروط - أبو جيل</span>
            </p>

            <div className="mt-3 inline-flex items-center gap-2 rounded-2xl bg-[#FFFBF0] border border-black/10 px-4 py-2">
              <span className="text-sm">📍</span>
              <p className="text-xs font-semibold text-black/55">
                رابط الخريطة الحالي تجريبي —{" "}
                <span className="font-extrabold">
                  TODO: تحديث بالإحداثيات الدقيقة
                </span>
              </p>
            </div>
          </div>

          {/* CTA */}
          <a
            href={MAP_LINK}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-2xl bg-[#F2B705] px-5 py-3 text-sm font-extrabold text-black shadow-sm hover:opacity-90 transition"
          >
            افتح على خرائط Google
          </a>
        </div>

        {/* Map Card */}
        <div className="overflow-hidden rounded-3xl border border-black/5 shadow-sm bg-white">
          <iframe
            title="موقع مطعم التيسير على الخريطة"
            src={MAP_EMBED_URL}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-[260px] md:h-[360px]"
          />
        </div>
      </div>
    </section>
  );
}
