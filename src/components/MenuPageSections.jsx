import React from "react";

function TagBadge({ type }) {
  if (type === "spicy") {
    return (
      <span className="inline-flex items-center rounded-full bg-[#F04C32]/10 px-2 py-[2px] text-[10px] font-medium text-[#B72814]">
        حار
      </span>
    );
  }
  if (type === "best") {
    return (
      <span className="inline-flex items-center rounded-full bg-[#F2B705]/15 px-2 py-[2px] text-[10px] font-medium text-[#8A6D36]">
        الأكثر طلبًا
      </span>
    );
  }
  return null;
}

function PriceChips({ item }) {
  if (item.prices && typeof item.prices === "object") {
    return (
      <div className="flex flex-wrap gap-1.5 text-[11px] md:text-xs">
        {Object.entries(item.prices).map(([label, priceKey]) => (
          <span
            key={label}
            className="inline-flex items-center gap-1 rounded-full bg-[#FFFBF0] px-2 py-[2px] text-[#1F1F1F]"
          >
            <span className="text-[10px] text-[#8A6D36]">{label}</span>
            <span className="h-[3px] w-[1px] rounded-full bg-black/10" />
            <span className="font-semibold">{priceKey}ج</span>
          </span>
        ))}
      </div>
    );
  }

  if (item.price) {
    return (
      <div className="text-xs font-semibold text-[#1F1F1F] md:text-sm">
        {item.price}ج
      </div>
    );
  }

  return (
    <div className="text-[11px] text-[#9A8C6F] md:text-xs">
      السعر متغير – اسأل الكاشير
    </div>
  );
}

function ItemRow({ item }) {
  return (
    <div className="flex flex-col gap-1 rounded-xl border border-black/5 bg-white/60 px-3 py-2.5 text-xs shadow-[0_4px_16px_rgba(0,0,0,0.02)] md:flex-row md:items-center md:justify-between md:gap-3 md:px-3.5 md:py-2.5 md:text-sm">
      <div className="flex flex-1 items-center justify-between gap-3 md:justify-start">
        <span className="font-medium text-[#1F1F1F]">{item.name}</span>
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

function renderSectionBody(category) {
  if (category.subcategories && category.subcategories.length) {
    return (
      <div className="mt-4 space-y-4">
        {category.subcategories.map((sub) => (
          <div key={sub.id} className="space-y-2.5 rounded-2xl bg-white/40 p-3.5">
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="text-[13px] font-semibold text-[#1F1F1F] md:text-sm">
                {sub.name}
              </h3>
              {sub.note && (
                <p className="text-[10px] text-[#8A6D36] md:text-[11px]">
                  {sub.note}
                </p>
              )}
            </div>
            <div className="mt-2 space-y-2">
              {sub.items.map((item) => (
                <ItemRow key={item.name} item={item} />
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="mt-3.5 space-y-2.5">
      {(category.items || []).map((item) => (
        <ItemRow key={item.name} item={item} />
      ))}
    </div>
  );
}

function MenuPageSections({ categories, query }) {
  if (!categories.length) {
    return (
      <div className="mt-8 rounded-2xl border border-dashed border-black/10 bg-[#FFF7E4]/80 px-4 py-6 text-center text-xs text-[#8A6D36] md:text-sm">
        لم نعثر على أصناف تطابق{" "}
        <span className="font-semibold">&ldquo;{query}&rdquo;</span>. جرّب كلمة أخرى
        أو جزءًا من اسم الصنف.
      </div>
    );
  }

  return (
    <div className="space-y-6 md:space-y-7">
      {categories.map((category) => (
        <section
          key={category.id}
          id={category.id}
          className="rounded-3xl border border-black/5 bg-[#FFF7E4]/80 p-4 shadow-[0_16px_45px_rgba(0,0,0,0.04)] md:p-5"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2 className="text-[15px] font-extrabold tracking-tight text-[#1F1F1F] md:text-[17px]">
                {category.name}
              </h2>
              {category.note && (
                <p className="mt-0.5 text-[11px] text-[#8A6D36] md:text-xs">
                  {category.note}
                </p>
              )}
            </div>
            <div className="flex items-center gap-1.5 text-[10px] text-[#9A8C6F] md:text-[11px]">
              <span className="h-[3px] w-[16px] rounded-full bg-[#F2B705]" />
              <span>
                {category.subcategories
                  ? `${category.subcategories.length} أقسام فرعية`
                  : `${category.items?.length ?? 0} صنف`}
              </span>
            </div>
          </div>

          {renderSectionBody(category)}
        </section>
      ))}
    </div>
  );
}

export default MenuPageSections;

