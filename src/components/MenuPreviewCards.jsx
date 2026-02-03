import React from "react";
import { useNavigate } from "react-router-dom";
import { menuCategories } from "../data/menuData.js";

const descriptionsById = {
  sandwiches: "ساندوتشات فرنساوي وسوري بحشوات متنوعة تناسب كل المزاجات.",
  mexican_crepe: "كريب مكسيكان بحشوات غنية للقاءات السريعة.",
  crepes: "كريبات فراخ ولحوم مع صوصات خاصة.",
  cheese_crepe: "كريبات جبن ساخنة ومخمليّة.",
  sweet_crepe: "كريب حلو بالشوكولاتة والفواكه.",
  western_meals: "وجبات غربي مشوية مع بطاطس ومشروب.",
};

const iconForId = (id) => {
  if (id.includes("sandwich")) return "🥙";
  if (id.includes("crepe") && !id.includes("sweet")) return "🫓";
  if (id.includes("sweet")) return "🍫";
  if (id.includes("western")) return "🍟";
  if (id.includes("shawarma")) return "🌯";
  return "⭐";
};

function MenuPreviewCards() {
  const navigate = useNavigate();

  const previewCategories = menuCategories.slice(0, 6);

  const handleClick = (categoryId) => {
    navigate(`/menu#${categoryId}`);
  };

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5 lg:grid-cols-3">
      {previewCategories.map((category) => (
        <button
          key={category.id}
          type="button"
          onClick={() => handleClick(category.id)}
          className="group flex flex-col items-stretch rounded-2xl border border-black/5 bg-[#FFF7E4]/80 p-4 text-right shadow-[0_14px_40px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_55px_rgba(0,0,0,0.10)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]/70 md:p-5"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex flex-col gap-1">
              <div className="inline-flex items-center gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-2xl bg-[#1F1F1F] text-lg shadow-[0_10px_30px_rgba(0,0,0,0.35)] md:h-9 md:w-9">
                  <span className="translate-y-[1px]">{iconForId(category.id)}</span>
                </span>
                <h3 className="text-[15px] font-extrabold tracking-tight text-[#1F1F1F] md:text-[16px]">
                  {category.name}
                </h3>
              </div>
              {category.note && (
                <p className="text-[11px] text-[#8A6D36] md:text-xs">
                  {category.note}
                </p>
              )}
            </div>
            <span className="rounded-full bg-[#F2B705]/15 px-2 py-[3px] text-[10px] font-medium text-[#8A6D36]">
              {category.subcategories
                ? `${category.subcategories.length} أقسام فرعية`
                : `${category.items?.length ?? 0} صنف`}
            </span>
          </div>

          <p className="mt-3 line-clamp-3 text-[11px] leading-relaxed text-[#666] md:text-[12px]">
            {descriptionsById[category.id] ??
              "مجموعة مختارة بعناية من الأصناف التي تناسب السهرات واللقاءات."}
          </p>

          <div className="mt-4 flex items-center justify-between">
            <div className="flex items-center gap-1 text-[10px] text-[#8A6D36]">
              <span className="h-[3px] w-[18px] rounded-full bg-[#F2B705]" />
              <span>عرض تفاصيل القسم</span>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#1F1F1F] px-3 py-[5px] text-[11px] font-semibold text-[#FFFBF0] transition-all duration-200 group-hover:bg-[#F2B705] group-hover:text-[#1F1F1F]">
              <span>عرض</span>
              <span className="translate-y-[0.5px] transition-transform duration-200 group-hover:-translate-x-[2px]">
                ↗
              </span>
            </span>
          </div>
        </button>
      ))}
    </div>
  );
}

export default MenuPreviewCards;

