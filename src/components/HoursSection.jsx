import React from "react";

export default function HoursSection() {
  return (
    <section
      id="hours"
      className="py-10 md:py-14 bg-[#FFFBF0] border-t border-black/5"
    >
      <div className="mx-auto max-w-6xl px-4">
        <div className="max-w-xl mx-auto rounded-3xl border border-black/5 bg-white shadow-sm p-6 md:p-8">
          <div className="flex items-start gap-4">
            {/* Icon */}
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F2B705]/15 border border-[#F2B705]/30">
              <span className="text-2xl">⏰</span>
            </div>

            {/* Content */}
            <div className="flex-1">
              <h2 className="text-xl md:text-2xl font-extrabold text-[#1F1F1F]">
                ساعات العمل
              </h2>

              <p className="mt-2 text-sm md:text-base font-semibold text-black/70">
                يوميًا من{" "}
                <span className="font-extrabold text-black">
                  12 ظهرًا حتى 2 صباحًا
                </span>
              </p>

              <div className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-[#FFFBF0] border border-black/10 px-4 py-2">
                <span className="text-sm">ℹ️</span>
                <p className="text-xs font-semibold text-black/55">
                  المواعيد قابلة للتعديل حسب المواسم —{" "}
                  <span className="font-extrabold">
                    TODO: تأكيد المواعيد النهائية
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
