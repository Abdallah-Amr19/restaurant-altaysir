import React, { useEffect, useMemo, useState } from "react";

const slides = [
  {
    id: 1,
    image: "/images/hero-1.jpg", // TODO: استبدال الصور بصور حقيقية
    title: "أكل سريع… وطعم يفرّح",
    subtitle: "اطلب دلوقتي واستمتع بأفضل عروضنا",
  },
  {
    id: 2,
    image: "/images/hero-2.jpg",
    title: "ساندوتشات ساخنة طول اليوم",
    subtitle: "فرنساوي، سوري، كريبات، وجبات غربي والمزيد",
  },
  {
    id: 3,
    image: "/images/hero-3.jpg",
    title: "لك ولعيلتك وأصحابك",
    subtitle: "بوكسات سوري ووجبات توفير عائلية",
  },
];

export default function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeSlide = slides[activeIndex];

  // Autoplay
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const goTo = (index) => setActiveIndex(index);
  const dots = useMemo(() => slides.map((s) => s.id), []);

  return (
    <section id="hero" className="bg-[#FFFBF0]">
      {/* Full width hero */}
      <div className="relative w-full h-[60vh] min-h-[420px] md:h-[70vh] overflow-hidden">
        {/* Image */}
        <img
          key={activeSlide.id}
          src={activeSlide.image}
          alt={activeSlide.title}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Overlay gradient for readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/25 to-black/10" />

        {/* Text overlay (only) */}
        <div className="absolute inset-0">
          <div className="mx-auto max-w-6xl px-4 h-full flex items-end pb-10 md:pb-14">
            <div className="max-w-2xl text-right">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 border border-white/20 px-4 py-2 text-sm font-extrabold text-white backdrop-blur">
                🍽️ مطعم التيسير
              </span>

              <h1 className="mt-4 text-3xl md:text-5xl font-extrabold text-white leading-tight drop-shadow">
                {activeSlide.title}
              </h1>

              <p className="mt-3 text-base md:text-lg text-white/85 font-semibold drop-shadow">
                {activeSlide.subtitle}
              </p>
            </div>
          </div>
        </div>

        {/* Dots (optional) */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-white/15 border border-white/20 backdrop-blur rounded-full px-3 py-2">
          {dots.map((_, index) => (
            <button
              key={index}
              onClick={() => goTo(index)}
              className={`h-2.5 rounded-full transition-all duration-200 ${
                index === activeIndex
                  ? "w-7 bg-[#F2B705]"
                  : "w-2.5 bg-white/50 hover:bg-white/70"
              }`}
              aria-label={`عرض الشريحة رقم ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
