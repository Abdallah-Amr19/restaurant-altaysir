import React from "react";
import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import MapCard from "../components/MapCard.jsx";

const PHONE_1 = "+201080398485";
const PHONE_2 = "+201080398486";
const WHATSAPP = "+201024255542";

function ContactPage() {
  return (
    <div className="space-y-8 md:space-y-10">
      <header className="space-y-2">
        <h1 className="text-xl font-extrabold tracking-tight text-[#1F1F1F] md:text-[26px]">
          تواصل معنا
        </h1>
        <p className="text-xs text-[#666] md:text-sm">
          نجهز طلبك قبل وصولك أو نساعدك في اختيار أفضل ما يناسبك من القائمة.
        </p>
      </header>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
        <div className="space-y-4 md:col-span-1">
          <div className="rounded-2xl border border-black/5 bg-[#FFF7E4]/90 p-4 shadow-[0_14px_40px_rgba(0,0,0,0.04)]">
            <h2 className="text-[14px] font-semibold text-[#1F1F1F] md:text-sm">
              الهاتف
            </h2>
            <p className="mt-1 text-[11px] text-[#666] md:text-xs">
              للطلبات السريعة أو الاستفسارات العامة.
            </p>
            <div className="mt-3 space-y-2">
              <a
                href={`tel:${PHONE_1}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#1F1F1F] px-3 py-[7px] text-[11px] font-semibold text-[#FFFBF0] shadow-[0_12px_36px_rgba(0,0,0,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_48px_rgba(0,0,0,0.45)] md:text-xs"
              >
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#F2B705] text-[12px] text-[#1F1F1F]">
                  <FaPhoneAlt />
                </span>
                <span className="text-white">{PHONE_1}</span>
              </a>
              <a
                href={`tel:${PHONE_2}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#1F1F1F] px-3 py-[7px] text-[11px] font-semibold text-[#FFFBF0] shadow-[0_12px_36px_rgba(0,0,0,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_48px_rgba(0,0,0,0.45)] md:text-xs"
              >
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#F2B705] text-[12px] text-[#1F1F1F]">
                  <FaPhoneAlt />
                </span>
                <span className="text-white">{PHONE_2}</span>
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-black/5 bg-[#FFF7E4]/90 p-4 shadow-[0_14px_40px_rgba(0,0,0,0.04)]">
            <h2 className="text-[14px] font-semibold text-[#1F1F1F] md:text-sm">
              واتساب
            </h2>
            <p className="mt-1 text-[11px] text-[#666] md:text-xs">
              أرسل طلبك مكتوبًا أو صورة لقائمة المفضلات لديك.
            </p>
            <a
              href={`https://wa.me/${WHATSAPP.replace(
                "+",
                "",
              )}?text=${encodeURIComponent(
                "أهلاً، أريد عمل طلب من مطعم التيسير.",
              )}`}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-3 py-[7px] text-[11px] font-semibold text-[#04110A] shadow-[0_12px_36px_rgba(0,0,0,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_48px_rgba(0,0,0,0.35)] md:text-xs"
            >
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#04110A]/10 text-[12px] ">
                <FaWhatsapp />
              </span>
              <span>{WHATSAPP}</span>
            </a>
          </div>
        </div>

        <div className="md:col-span-2">
          <MapCard />
        </div>
      </section>
    </div>
  );
}

export default ContactPage;
