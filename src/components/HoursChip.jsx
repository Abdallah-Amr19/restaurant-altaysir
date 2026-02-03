import React from "react";

function HoursChip({ dark = false }) {
  const base =
    "inline-flex items-center gap-2 rounded-full px-3 py-[6px] text-[11px] md:text-xs border border-black/5 shadow-[0_10px_30px_rgba(0,0,0,0.08)]";

  return (
    <div
      className={`${base} ${
        dark
          ? "bg-black/50 text-[#F5F0E2] border-white/10"
          : "bg-[#FFF7E4] text-[#1F1F1F]"
      }`}
    >
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#F2B705] text-[12px] font-extrabold text-[#1F1F1F] shadow-[0_8px_24px_rgba(0,0,0,0.25)]">
        24
      </span>
      <span className="font-semibold">يوميًا 12 ظهرًا – 2 صباحًا</span>
    </div>
  );
}

export default HoursChip;

