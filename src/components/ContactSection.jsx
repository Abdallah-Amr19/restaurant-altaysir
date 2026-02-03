import React from "react";

const PHONE_NUMBER = "01000000000"; // TODO: استبدال الرقم برقم المطعم الحقيقي
const WHATSAPP_NUMBER = "201000000000"; // TODO: استبدال الرقم برقم الواتساب الحقيقي
const WHATSAPP_MESSAGE = "السلام عليكم، عايز أطلب من المنيو";

const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE,
)}`;

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="py-10 md:py-14 bg-white border-t border-black/5"
    >
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Info Card */}
          <div className="rounded-3xl border border-black/5 bg-[#FFFBF0] shadow-sm p-6">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white border border-black/10">
                <span className="text-xl">📩</span>
              </div>

              <div>
                <h2 className="text-2xl font-extrabold text-[#1F1F1F]">
                  تواصل معنا
                </h2>
                <p className="text-sm text-black/60 font-semibold mt-1">
                  لأي استفسار أو طلبات خاصة، كلمنا مباشرة أو ابعتلنا على
                  الواتساب.
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-3">
              {/* Phone */}
              <div className="rounded-2xl bg-white border border-black/10 p-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-extrabold text-black/45">
                    رقم الهاتف
                  </p>
                  <a
                    href={`tel:${PHONE_NUMBER}`}
                    className="mt-1 inline-flex items-center gap-2 text-sm font-extrabold text-black/85 hover:opacity-80 transition"
                  >
                    <span className="text-lg">📞</span>
                    <span className="truncate">{PHONE_NUMBER}</span>
                  </a>
                </div>

                <a
                  href={`tel:${PHONE_NUMBER}`}
                  className="shrink-0 inline-flex items-center justify-center rounded-2xl bg-[#F2B705] px-4 py-2 text-sm font-extrabold text-black shadow-sm hover:opacity-90 transition"
                >
                  اتصل
                </a>
              </div>

              {/* WhatsApp */}
              <div className="rounded-2xl bg-white border border-black/10 p-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-extrabold text-black/45">واتساب</p>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-flex items-center gap-2 text-sm font-extrabold text-black/85 hover:opacity-80 transition"
                  >
                    <span className="text-lg">💬</span>
                    <span className="truncate">{WHATSAPP_NUMBER}</span>
                  </a>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="shrink-0 inline-flex items-center justify-center rounded-2xl bg-green-500 px-4 py-2 text-sm font-extrabold text-white shadow-sm hover:bg-green-600 transition"
                >
                  واتساب
                </a>
              </div>

              <p className="text-xs text-black/45 font-semibold">
                * الأرقام الحالية تجريبية —{" "}
                <span className="font-extrabold">
                  TODO: استبدالها بأرقام المطعم الحقيقية
                </span>
              </p>
            </div>
          </div>

          {/* Quick Order Card */}
          <div className="rounded-3xl border border-black/5 bg-white shadow-sm p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F2B705]/15 border border-[#F2B705]/25">
                  <span className="text-xl">⚡</span>
                </div>

                <div>
                  <h3 className="text-xl font-extrabold text-[#1F1F1F]">
                    اطلب في ثواني
                  </h3>
                  <p className="text-sm text-black/60 font-semibold mt-1">
                    افتح الواتساب أو اتصل بينا مباشرة، وهنجهز طلبك في أسرع وقت.
                  </p>
                </div>
              </div>

              <div className="mt-5 rounded-2xl bg-[#FFFBF0] border border-black/5 p-4">
                <p className="text-sm font-extrabold text-black/75">
                  رسالة واتساب جاهزة:
                </p>
                <p className="mt-2 text-sm text-black/65 font-semibold leading-relaxed">
                  {WHATSAPP_MESSAGE}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 min-w-[160px] inline-flex items-center justify-center rounded-2xl bg-green-500 px-5 py-3 text-sm font-extrabold text-white shadow-sm hover:bg-green-600 transition"
              >
                واتساب مباشر
              </a>

              <a
                href={`tel:${PHONE_NUMBER}`}
                className="flex-1 min-w-[160px] inline-flex items-center justify-center rounded-2xl bg-[#F2B705] px-5 py-3 text-sm font-extrabold text-black shadow-sm hover:opacity-90 transition"
              >
                اتصال سريع
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
