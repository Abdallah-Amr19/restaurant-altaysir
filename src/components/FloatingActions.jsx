import React from "react";
import { FaWhatsapp, FaPhoneAlt } from "react-icons/fa";

const WHATSAPP_NUMBER = "201024255542";
const WHATSAPP_MESSAGE = encodeURIComponent(
  "أهلاً، أريد عمل طلب من قائمة مطعم التيسير."
);

function FloatingActions() {
  return (
    <div className="pointer-events-none fixed bottom-4 left-4 z-50 flex flex-col gap-3 md:bottom-6 md:left-6">
      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
        target="_blank"
        rel="noreferrer"
        className="group pointer-events-auto inline-flex items-center gap-2"
      >
        <span className="origin-right scale-90 rounded-full bg-[#25D366] px-3 py-[5px] text-[11px] font-medium text-[#04110A] opacity-0 shadow-[0_10px_26px_rgba(0,0,0,0.25)] transition-all duration-200 group-hover:scale-100 group-hover:opacity-100 md:text-xs">
          واتساب
        </span>
        <div className="relative inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-[18px] text-[#04110A] shadow-[0_16px_45px_rgba(0,0,0,0.40)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_60px_rgba(0,0,0,0.55)] md:h-12 md:w-12">
          <span className="absolute inset-0 rounded-full border border-white/30" />
          <FaWhatsapp className="animate-soft-pulse translate-y-[0.5px]" />
        </div>
      </a>

      <a
        href="tel:+201080398485"
        className="group pointer-events-auto inline-flex items-center gap-2"
      >
        <span className="origin-right scale-90 rounded-full bg-[#1F1F1F] px-3 py-[5px] text-[11px] font-medium text-[#FFFBF0] opacity-0 shadow-[0_10px_26px_rgba(0,0,0,0.25)] transition-all duration-200 group-hover:scale-100 group-hover:opacity-100 md:text-xs">
          اتصال ١
        </span>
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#1F1F1F] text-[17px] text-[#F2B705] shadow-[0_16px_45px_rgba(0,0,0,0.40)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_60px_rgba(0,0,0,0.55)] md:h-12 md:w-12">
          <FaPhoneAlt className="translate-y-[0.5px]" />
        </div>
      </a>

      <a
        href="tel:+201080398486"
        className="group pointer-events-auto inline-flex items-center gap-2"
      >
        <span className="origin-right scale-90 rounded-full bg-[#1F1F1F] px-3 py-[5px] text-[11px] font-medium text-[#FFFBF0] opacity-0 shadow-[0_10px_26px_rgba(0,0,0,0.25)] transition-all duration-200 group-hover:scale-100 group-hover:opacity-100 md:text-xs">
          اتصال ٢
        </span>
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#1F1F1F] text-[17px] text-[#F2B705] shadow-[0_16px_45px_rgba(0,0,0,0.40)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_60px_rgba(0,0,0,0.55)] md:h-12 md:w-12">
          <FaPhoneAlt className="translate-y-[0.5px]" />
        </div>
      </a>
    </div>
  );
}

export default FloatingActions;


