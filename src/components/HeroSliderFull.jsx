import React, { useEffect, useState } from "react";
import HoursChip from "./HoursChip.jsx";

const slides = [
  {
    id: 1,
    image: "/images/hero-1.png",
    headline: "سندوتشات مصرية بطعم الشارع الأصيل",
    sub: "كبدة وسجق وبرجر على سخونة الجريل، مع عيش طازة وتتبيلة خاصة كل ليلة.",
  },
  {
    id: 2,
    image: "/images/hero-2.jpg",
    headline: "بوكسات ووجبات تشبع العيلة والصحبة",
    sub: "من وجبات الكرسبي والميكس جريل لحد البوكسات العائلية… كل واحد له مزاجه.",
  },
  {
    id: 3,
    image: "/images/hero-3.jpg",
    headline: "كريب وحلو مصري بلمسة عصرية",
    sub: "حلوات شوكولاتة وكريب سخن بعد الأكل، جو يليق بقعدة آخر اليوم.",
  },
];

function HeroSliderFull() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(interval);
  }, []);

  const activeSlide = slides[activeIndex];

  return (
    <div className="relative h-[60vh] min-h-[320px] w-full overflow-hidden rounded-none bg-[#111] md:h-[72vh] md:rounded-3xl">
      <div className="absolute inset-0">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transform bg-contain bg-center transition-opacity duration-700 ease-out ${
              index === activeIndex ? "opacity-100" : "opacity-0"
            }`}
            style={{
              backgroundImage: `url(${slide.image})`,
            }}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/35 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(0,0,0,0.5)_0,_transparent_55%)]" />
      </div>

      <div className="relative z-10 flex h-full items-end">
        <div className="flex w-full flex-col gap-4 px-4 pb-7 pt-10 text-white md:px-10 md:pb-10 md:pt-16 lg:px-16">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-medium tracking-[0.22em] text-[#F2B705]/90 md:text-xs">
                ALTAYSEER • DAMASCUS STREET
              </p>
              <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-white md:text-4xl lg:text-[40px]">
                مطعم التيسير
              </h1>
            </div>
            <div className="hidden md:block">
              <HoursChip dark />
            </div>
          </div>

          <div className="max-w-xl space-y-2 md:max-w-2xl md:space-y-3">
            <p className="text-lg font-bold leading-snug text-[#FFFBF0] md:text-2xl lg:text-[26px]">
              {activeSlide.headline}
            </p>
            <p className="text-xs leading-relaxed text-[#E7E0CC] md:text-sm">
              {activeSlide.sub}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 md:pt-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/7 px-3 py-[6px] text-[11px] text-[#F5F0E2] shadow-[0_14px_40px_rgba(0,0,0,0.25)] backdrop-blur-md md:px-4 md:text-xs">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#F2B705]/95 text-[12px] font-extrabold text-[#1F1F1F] shadow-[0_10px_24px_rgba(0,0,0,0.35)]">
                S
              </span>
              <span className="font-semibold">سوري • كريب • وجبات غربية</span>
              <span className="h-[1px] w-5 rounded-full bg-white/25" />
              <span className="text-[10px] text-[#E0D7C0]">
                مناسب للسهرات حتى ٢ صباحًا
              </span>
            </div>

            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#F2B705] px-3 py-[7px] text-[11px] font-semibold text-[#1F1F1F] shadow-[0_14px_40px_rgba(0,0,0,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_20px_60px_rgba(0,0,0,0.35)] md:px-4 md:text-xs"
            >
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#1F1F1F] text-[12px] text-[#F2B705]">
                ↗
              </span>
              <span>افتح الموقع على Google Maps</span>
            </a>
          </div>

          <div className="mt-2 flex items-center justify-end gap-2 text-[9px] text-[#D8CEBA]/80 md:mt-1 md:text-[10px]">
            {slides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`h-[2px] rounded-full transition-all duration-300 ${
                  index === activeIndex
                    ? "w-8 bg-[#F2B705]"
                    : "w-3 bg-white/25 hover:w-4 hover:bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeroSliderFull;
