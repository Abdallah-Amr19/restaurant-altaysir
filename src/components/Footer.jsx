import React from "react";

export default function Footer() {
  return (
    <footer className="mt-10 border-t border-black/5 bg-[#FFFBF0]">
      <div className="mx-auto max-w-6xl px-4 py-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          {/* Rights */}
          <p className="text-xs md:text-sm font-semibold text-black/60">
            © {new Date().getFullYear()} مطعم التيسير — جميع الحقوق محفوظة.
          </p>

          {/* Location / Identity */}
          <p className="text-xs md:text-sm font-semibold text-black/50">
            مطعم مصري يقدم وجبات سريعة بطعم أصيل 🇪🇬
          </p>
        </div>
      </div>
    </footer>
  );
}
