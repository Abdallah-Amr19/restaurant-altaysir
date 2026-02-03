import React from "react";
import HeroSliderFull from "../components/HeroSliderFull.jsx";
import MenuPreviewCards from "../components/MenuPreviewCards.jsx";
import HoursChip from "../components/HoursChip.jsx";

function HomePage() {
  return (
    <div className="space-y-10 md:space-y-14">
      <section className="-mx-4 -mt-4 md:-mx-6 md:-mt-6">
        <HeroSliderFull />
      </section>

      <section className="space-y-4 md:space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-extrabold tracking-tight text-[#1F1F1F] md:text-2xl">
              نظرة سريعة على قائمتنا
            </h2>
            <p className="mt-1 text-xs text-[#666] md:text-sm">
              اختر قسمك المفضل وانتقل مباشرة إلى تفاصيله في القائمة الكاملة.
            </p>
          </div>
          <div className="hidden md:block">
            <HoursChip />
          </div>
        </div>
        <MenuPreviewCards />
      </section>
    </div>
  );
}

export default HomePage;

