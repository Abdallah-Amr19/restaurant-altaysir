import React, { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { menuCategories } from "../data/menuData.js";
import MenuPageSections from "../components/MenuPageSections.jsx";

function MenuPage() {
  const [query, setQuery] = useState("");
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      const el = document.getElementById(id);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 80);
      }
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [location.hash]);

  const filteredCategories = useMemo(() => {
    const q = query.trim();
    if (!q) return menuCategories;

    const lower = q.toLowerCase();

    return menuCategories
      .map((category) => {
        if (category.subcategories) {
          const subcategories = category.subcategories
            .map((sub) => {
              const items = (sub.items || []).filter((item) => {
                const name = item.name || "";
                return (
                  name.toLowerCase().includes(lower) ||
                  name.includes(q) ||
                  category.name.includes(q)
                );
              });
              if (!items.length) return null;
              return { ...sub, items };
            })
            .filter(Boolean);

          if (!subcategories.length) return null;
          return { ...category, subcategories };
        }

        const items = (category.items || []).filter((item) => {
          const name = item.name || "";
          return (
            name.toLowerCase().includes(lower) ||
            name.includes(q) ||
            category.name.includes(q)
          );
        });

        if (!items.length) return null;
        return { ...category, items };
      })
      .filter(Boolean);
  }, [query]);

  return (
    <div className="space-y-8 md:space-y-10">
      <header className="space-y-2 md:flex md:items-end md:justify-between md:space-y-0">
        <div>
          <h1 className="text-xl font-extrabold tracking-tight text-[#1F1F1F] md:text-[26px]">
            القائمة الكاملة
          </h1>
          <p className="mt-1 text-xs text-[#666] md:text-sm">
            كل ما نقدّمـه من ساندوتشات، كريبات، وجبات، بوكسات، وفتّة… في صفحة واحدة
            منظمة.
          </p>
        </div>
        <p className="text-[10px] text-[#8A6D36] md:text-xs">
          الأسعار بالجنيه المصري – قابلة للتغيير حسب السوق.
        </p>
      </header>

      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="ابحث باسم الصنف أو القسم…"
          className="w-full rounded-2xl border border-black/5 bg-white/70 px-4 py-2.5 text-xs outline-none ring-0 placeholder:text-[#9A8C6F] focus:border-[#F2B705] focus:ring-2 focus:ring-[#F2B705]/35 md:text-sm"
        />
        <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-[11px] text-[#9A8C6F] md:text-xs">
          ⌕
        </span>
      </div>

      <MenuPageSections categories={filteredCategories} query={query} />
    </div>
  );
}

export default MenuPage;

