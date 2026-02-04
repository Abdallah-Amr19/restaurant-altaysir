import React from "react";
import { FaMapMarkerAlt, FaExternalLinkAlt } from "react-icons/fa";

const MAP_URL = "https://maps.app.goo.gl/83A47LbvUyccRRTbA?g_st=ic";

function MapCard() {
  return (
    <div className="flex h-[260px] flex-col overflow-hidden rounded-3xl border border-black/5 bg-[#0B0B0B] shadow-[0_18px_55px_rgba(0,0,0,0.30)] md:h-[320px]">
      <div className="flex items-center justify-between gap-4 px-4 py-3 text-xs text-[#F5F0E2] md:px-5">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold tracking-[0.18em] text-[#F2B705]/95 md:text-xs">
            LOCATION
          </p>

          <p className="mt-0.5 flex items-center gap-2 text-[12px] font-semibold md:text-sm">
            <FaMapMarkerAlt className="text-[#F2B705]" />
            <span className="truncate">مطعم التيسير – مصر</span>
          </p>

          <p className="mt-0.5 text-[10px] text-[#C9C0AE] md:text-[11px]">
            اضغط لفتح العنوان مباشرة على خرائط Google في التطبيق أو المتصفح.
          </p>
        </div>

        <a
          href={MAP_URL}
          target="_blank"
          rel="noreferrer"
          className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-[#F2B705] px-3 py-[6px] text-[11px] font-semibold text-[#1F1F1F] shadow-[0_12px_38px_rgba(0,0,0,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_52px_rgba(0,0,0,0.60)] md:text-xs"
        >
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#1F1F1F] text-[11px] text-[#F2B705]">
            <FaExternalLinkAlt />
          </span>
          <span className="hidden sm:inline">افتح العنوان على Google Maps</span>
          <span className="sm:hidden">افتح</span>
        </a>
      </div>

      <div className="relative flex-1 overflow-hidden">
        <iframe
          title="موقع مطعم التيسير على الخريطة"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3537.3069432595644!2d30.814343299999994!3d27.5529829!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1444df002e4f6b8d%3A0xa0d65500a9d6d9ee!2z2YXYt9i52YUg2YXYp9mD2YjZhNin2Kog2KfZhNiq2YrYs9mK2LE!5e0!3m2!1sar!2ssa!4v1770201652538!5m2!1sar!2ssa"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full w-full border-0"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
      </div>
    </div>
  );
}

export default MapCard;
