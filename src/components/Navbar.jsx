import React from "react";

const NAV_ITEMS = [
  { id: "hero", label: "الرئيسية" },
  { id: "menu", label: "المنيو" },
  { id: "hours", label: "ساعات العمل" },
  { id: "location", label: "الموقع" },
  { id: "contact", label: "تواصل معنا" },
];

const scrollToSection = (id) => {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
};

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-[#FFFBF0]/85 backdrop-blur border-b border-black/5">
      <nav className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between gap-3">
        {/* Brand */}
        <button
          onClick={() => scrollToSection("hero")}
          className="flex items-center gap-3 text-right"
          aria-label="الانتقال إلى الرئيسية"
        >
          <div className="h-10 w-10 rounded-2xl bg-[#F2B705]/15 flex items-center justify-center border border-[#F2B705]/35">
            <span className="text-[#B77900] text-lg font-extrabold">ت</span>
          </div>

          <div className="flex flex-col leading-tight">
            <span className="text-base sm:text-lg font-extrabold text-[#1F1F1F]">
              مطعم <span className="text-[#F2B705]">التيسير</span>
            </span>
            <span className="text-xs text-black/55 font-semibold">
              أكل سريع… وطعم يفرّح
            </span>
          </div>
        </button>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1 text-sm font-bold">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="px-3 py-2 rounded-xl text-black/70 hover:text-black hover:bg-[#F2B705]/12 transition"
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => scrollToSection("menu")}
            className="inline-flex items-center justify-center rounded-2xl bg-[#F2B705] px-4 py-2 text-sm font-extrabold text-black shadow-sm hover:opacity-90 transition"
          >
            اطلب الآن
          </button>
        </div>
      </nav>

      {/* Mobile quick links (horizontal scroll) */}
      <div className="md:hidden px-4 pb-3">
        <div className="flex gap-2 overflow-x-auto whitespace-nowrap">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="px-3 py-2 rounded-2xl bg-white border border-black/10 text-sm font-bold text-black/70 hover:bg-black/5 transition"
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
