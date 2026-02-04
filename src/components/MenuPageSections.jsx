import React from "react";

/**
 * ضع صور الأقسام في:
 * public/images/
 *
 * ملاحظة مهمة:
 * - لازم تضيف _default علشان لو قسم ملوش صورة مايبقاش undefined.
 * - خليك مع أسماء ملفات بدون مسافات قدر الإمكان (أفضل).
 */
const CATEGORY_IMAGES = {
  sandwiches: "/images/sandwiches.jpg",
  mexican_crepe: "/images/mix crep.jpg",
  crepes: "/images/creps.jpg",
  cheese_crepe: "/images/chees crep.jpg",
  sweet_crepe: "/images/sweet crep.jpg",
  western_meals: "/images/غربي.jpg",
  syrian_boxes: "/images/boxes.jpg",
  shawarma_fatteh: "/images/fatta.jpg",
  family_savings: "/images/family.jpg",
  addons: "/images/اضافات.jpg",

  // ✅ الأقسام الجديدة
  taysir_grills: "/images/مشويات.jpg",
  pasta: "/images/مكرونه.jpg",
  hawawshi_kolony: "/images/كليزوني.jpg",
  savory_pies: "/images/فطير حادق.jpg",
  sweet_pies: "/images/فطير حلو.jpg",
  oriental_pizza: "/images/بيتزا شرقي.jpg",
  italian_pizza: "/images/بيتزا.jpg",
  rocket_roll: "/images/صاروخ.jpg",
  taste_addons: "/images/اضافات.jpg",

  // ✅ fallback
  _default: "/images/default.jpg",
};

function getCategoryImage(category) {
  return CATEGORY_IMAGES[category.id] || CATEGORY_IMAGES._default;
}

function TagBadge({ type }) {
  if (type === "spicy") {
    return (
      <span className="inline-flex items-center rounded-full bg-[#F04C32]/10 px-2 py-[2px] text-[10px] font-semibold text-[#B72814]">
        حار 🌶️
      </span>
    );
  }
  if (type === "best") {
    return (
      <span className="inline-flex items-center rounded-full bg-[#F2B705]/18 px-2 py-[2px] text-[10px] font-semibold text-[#8A6D36]">
        الأكثر طلبًا
      </span>
    );
  }
  return null;
}

function PriceChips({ item }) {
  if (item?.prices && typeof item.prices === "object") {
    return (
      <div className="flex flex-wrap gap-1.5 text-[11px] md:text-xs">
        {Object.entries(item.prices).map(([label, priceValue]) => (
          <span
            key={label}
            className="inline-flex items-center gap-1 rounded-full bg-[#FFFBF0] px-2 py-[2px] text-[#1F1F1F] border border-black/5"
          >
            <span className="text-[10px] font-semibold text-[#8A6D36]">
              {label}
            </span>
            <span className="h-[10px] w-[1px] bg-black/10" />
            <span className="font-extrabold">{priceValue}ج</span>
          </span>
        ))}
      </div>
    );
  }

  if (typeof item?.price === "number") {
    return (
      <div className="text-xs font-extrabold text-[#1F1F1F] md:text-sm">
        {item.price}ج
      </div>
    );
  }

  return (
    <div className="text-[11px] font-semibold text-[#9A8C6F] md:text-xs">
      السعر متغير – اسأل الكاشير
    </div>
  );
}

function ItemRow({ item }) {
  return (
    <div className="flex flex-col gap-1 rounded-2xl border border-black/5 bg-white/80 px-3.5 py-3 text-xs shadow-[0_10px_26px_rgba(0,0,0,0.03)] md:flex-row md:items-center md:justify-between md:gap-3 md:text-sm">
      <div className="flex flex-1 items-center justify-between gap-3 md:justify-start">
        <span className="font-semibold text-[#1F1F1F]">{item.name}</span>

        <div className="flex items-center gap-1.5 md:hidden">
          {item.spicy && <TagBadge type="spicy" />}
          {item.bestSeller && <TagBadge type="best" />}
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 md:justify-end">
        <div className="hidden items-center gap-1.5 md:flex">
          {item.spicy && <TagBadge type="spicy" />}
          {item.bestSeller && <TagBadge type="best" />}
        </div>

        <PriceChips item={item} />
      </div>
    </div>
  );
}

function CategoryHeader({ category }) {
  const imageSrc = getCategoryImage(category);

  return (
    <div className="relative overflow-hidden rounded-3xl border border-black/5 bg-white w-60 h-60">
      {/* ✅ Banner image */}
      <img
        src={imageSrc}
        alt={category.name}
        className=" rounded-3xl  w-full object-contain md:object-cover"
        loading="lazy"
      />

      {/* overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />

      <div className="absolute bottom-0 right-0 left-0 p-4 md:p-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-[18px] md:text-[22px] font-extrabold text-white tracking-tight">
              {category.name}
            </h2>

            {category.note ? (
              <p className="mt-1 text-[11px] md:text-xs font-semibold text-white/80">
                {category.note}
              </p>
            ) : null}
          </div>

          <div className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3 py-1.5 text-[10px] md:text-[11px] text-white/85 backdrop-blur">
            <span className="h-[3px] w-[16px] rounded-full bg-[#F2B705]" />
            <span className="font-semibold">
              {category.subcategories
                ? `${category.subcategories.length} أقسام فرعية`
                : `${category.items?.length ?? 0} صنف`}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function SubcategoryBlock({ sub }) {
  return (
    <div className="rounded-3xl border border-black/5 bg-white/60 p-4 md:p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-[14px] md:text-[15px] font-extrabold text-[#1F1F1F]">
          {sub.name}
        </h3>
        {sub.note ? (
          <p className="text-[10px] md:text-[11px] font-semibold text-[#8A6D36]">
            {sub.note}
          </p>
        ) : null}
      </div>

      <div className="mt-3 space-y-2.5">
        {(sub.items || []).map((item) => (
          <ItemRow key={item.name} item={item} />
        ))}
      </div>
    </div>
  );
}

function CategoryBody({ category }) {
  if (category.subcategories && category.subcategories.length) {
    return (
      <div className="mt-5 space-y-4">
        {category.subcategories.map((sub) => (
          <SubcategoryBlock key={sub.id} sub={sub} />
        ))}
      </div>
    );
  }

  return (
    <div className="mt-5 space-y-2.5">
      {(category.items || []).map((item) => (
        <ItemRow key={item.name} item={item} />
      ))}
    </div>
  );
}

function MenuPageSections({ categories, query }) {
  if (!categories.length) {
    return (
      <div className="mt-8 rounded-3xl border border-dashed border-black/10 bg-[#FFF7E4]/80 px-4 py-8 text-center text-xs text-[#8A6D36] md:text-sm">
        لم نعثر على أصناف تطابق{" "}
        <span className="font-extrabold">&ldquo;{query}&rdquo;</span>. جرّب كلمة
        أخرى أو جزءًا من اسم الصنف.
      </div>
    );
  }

  return (
    <div className="space-y-10 md:space-y-12">
      {categories.map((category) => (
        <section key={category.id} id={category.id} className="space-y-5">
          <CategoryHeader category={category} />

          <div className="rounded-3xl border border-black/5 bg-[#FFF7E4]/70 p-4 md:p-5 shadow-[0_16px_45px_rgba(0,0,0,0.04)]">
            <CategoryBody category={category} />
          </div>
        </section>
      ))}
    </div>
  );
}

export default MenuPageSections;
