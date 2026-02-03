import React, { useMemo, useState } from "react";
import { menuCategories } from "../data/menuData.js";

/** Helpers */
const formatEGP = (n) => `${n}ج`;

function PricePill({ item }) {
  if (!item || typeof item !== "object") return null;

  // Single price
  if (typeof item.price === "number") {
    return (
      <span className="inline-flex items-center rounded-full border border-black/10 bg-white px-3 py-1 text-xs font-extrabold text-black/75">
        {formatEGP(item.price)}
      </span>
    );
  }

  // Multiple prices (object)
  if (item.prices && typeof item.prices === "object") {
    const entries = Object.entries(item.prices);
    if (!entries.length) return null;

    return (
      <span className="inline-flex items-center rounded-full border border-black/10 bg-white px-3 py-1 text-xs font-extrabold text-black/75">
        {entries.map(([k, v], idx) => (
          <span key={k} className="inline-flex items-center gap-1">
            <span className="text-black/55">{k}</span>
            <span className="text-black/85">{formatEGP(v)}</span>
            {idx !== entries.length - 1 ? (
              <span className="mx-2 h-3 w-px bg-black/10" />
            ) : null}
          </span>
        ))}
      </span>
    );
  }

  return null;
}

function Tag({ label, variant = "default" }) {
  const base =
    "inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-extrabold border";
  const styles =
    variant === "spicy"
      ? "border-red-200 bg-red-50 text-red-600"
      : "border-[#F2B705]/30 bg-[#F2B705]/12 text-[#B77900]";
  return <span className={`${base} ${styles}`}>{label}</span>;
}

function MenuItemRow({ item }) {
  // Supports both string items and object items
  const isObject = typeof item === "object";
  const name = isObject ? item.name : item;

  const bestSeller = isObject && item.bestSeller;
  const spicy = isObject && item.spicy;

  return (
    <div className="flex items-center justify-between gap-3 py-3">
      {/* Right side: name + tags */}
      <div className="min-w-0">
        <p className="text-sm font-extrabold text-black/85 truncate">{name}</p>

        {(bestSeller || spicy) && (
          <div className="mt-1 flex flex-wrap items-center gap-1.5">
            {bestSeller && <Tag label="الأكثر طلبًا" />}
            {spicy && <Tag label="حار 🌶️" variant="spicy" />}
          </div>
        )}
      </div>

      {/* Left side: price */}
      <div className="shrink-0">
        <PricePill item={item} />
      </div>
    </div>
  );
}

export default function MenuSection() {
  const [activeCategoryId, setActiveCategoryId] = useState(
    menuCategories[0]?.id,
  );
  const [activeSubId, setActiveSubId] = useState(null);
  const [search, setSearch] = useState("");

  const activeCategory = useMemo(
    () =>
      menuCategories.find((cat) => cat.id === activeCategoryId) ||
      menuCategories[0],
    [activeCategoryId],
  );

  const effectiveSubId = useMemo(() => {
    if (!activeCategory?.subcategories?.length) return null;
    return activeSubId || activeCategory.subcategories[0].id;
  }, [activeCategory, activeSubId]);

  const itemsToShow = useMemo(() => {
    let allItems = [];

    if (activeCategory?.subcategories?.length) {
      const sub =
        activeCategory.subcategories.find((s) => s.id === effectiveSubId) ||
        activeCategory.subcategories[0];
      allItems = sub?.items || [];
    } else {
      allItems = activeCategory?.items || [];
    }

    // Search
    if (!search.trim()) return allItems;

    const q = search.trim().toLowerCase();
    return allItems.filter((it) => {
      const name = typeof it === "object" ? it.name : it;
      return (name || "").toLowerCase().includes(q);
    });
  }, [activeCategory, effectiveSubId, search]);

  const activeSub = useMemo(() => {
    if (!activeCategory?.subcategories?.length) return null;
    return (
      activeCategory.subcategories.find((s) => s.id === effectiveSubId) ||
      activeCategory.subcategories[0]
    );
  }, [activeCategory, effectiveSubId]);

  const noteText = activeSub?.note || activeCategory?.note || "";

  return (
    <section
      id="menu"
      className="bg-white py-10 md:py-14 border-t border-black/5"
    >
      <div className="mx-auto max-w-6xl px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-[#1F1F1F]">
              المنيو
            </h2>
            <p className="text-sm text-black/60 mt-1 font-semibold">
              اختار صنفك المفضل… والأسعار مكتوبة جنب كل صنف.
            </p>
          </div>

          {/* Search */}
          <div className="w-full md:w-80">
            <label className="relative block">
              <span className="sr-only">بحث في المنيو</span>
              <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-black/35">
                🔍
              </span>
              <input
                type="text"
                placeholder="ابحث باسم الصنف..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-2xl border border-black/10 bg-[#FFFBF0] pr-10 pl-4 py-2.5 text-sm font-semibold placeholder:text-black/35 focus:outline-none focus:ring-4 focus:ring-[#F2B705]/25 focus:border-[#F2B705]/40 transition"
              />
            </label>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="mb-4">
          <div className="flex gap-2 overflow-x-auto whitespace-nowrap pb-2">
            {menuCategories.map((cat) => {
              const active = cat.id === activeCategoryId;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    setActiveCategoryId(cat.id);
                    setActiveSubId(null);
                    setSearch("");
                  }}
                  className={`shrink-0 rounded-2xl border px-4 py-2 text-sm font-extrabold transition ${
                    active
                      ? "bg-[#F2B705] text-black border-[#F2B705] shadow-sm"
                      : "bg-white text-black/70 border-black/10 hover:bg-black/5"
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Subcategory Tabs */}
        {activeCategory?.subcategories?.length ? (
          <div className="mb-5">
            <div className="flex gap-2 overflow-x-auto whitespace-nowrap pb-2">
              {activeCategory.subcategories.map((sub) => {
                const active = sub.id === effectiveSubId;
                return (
                  <button
                    key={sub.id}
                    onClick={() => {
                      setActiveSubId(sub.id);
                      setSearch("");
                    }}
                    className={`shrink-0 rounded-2xl border px-3 py-2 text-xs font-extrabold transition ${
                      active
                        ? "bg-[#F2B705]/18 text-black border-[#F2B705]/35"
                        : "bg-white text-black/70 border-black/10 hover:bg-black/5"
                    }`}
                  >
                    {sub.name}
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}

        {/* Note (e.g. كونو/كبير - سنجل/دبل) */}
        {noteText ? (
          <div className="mb-4">
            <div className="inline-flex items-center gap-2 rounded-2xl border border-black/10 bg-[#FFFBF0] px-4 py-2 text-xs font-extrabold text-black/70">
              <span className="text-base">ℹ️</span>
              <span>{noteText}</span>
            </div>
          </div>
        ) : null}

        {/* Items Card */}
        <div className="rounded-3xl border border-black/5 bg-white shadow-sm overflow-hidden">
          <div className="flex items-center justify-between gap-3 px-5 py-4 bg-[#FFFBF0] border-b border-black/5">
            <div className="min-w-0">
              <p className="text-sm font-extrabold text-black/85 truncate">
                {activeCategory?.name}
                {activeSub?.name ? ` — ${activeSub.name}` : ""}
              </p>
              <p className="text-xs text-black/50 font-semibold mt-0.5">
                اضغط على أي تبويب لتغيير القسم
              </p>
            </div>

            <div className="hidden sm:flex items-center gap-2">
              <Tag label="الأكثر طلبًا" />
              <Tag label="حار 🌶️" variant="spicy" />
            </div>
          </div>

          {itemsToShow.length === 0 ? (
            <div className="px-5 py-8">
              <p className="text-sm font-semibold text-black/60">
                لا توجد أصناف مطابقة لبحثك حاليًا.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-black/5 px-5">
              {itemsToShow.map((item, idx) => (
                <MenuItemRow key={idx} item={item} />
              ))}
            </div>
          )}
        </div>

        {/* Footer Note */}
        <p className="text-[11px] text-black/45 mt-4">
          * لو في صنف ناقص سعره أو تسمية الأسعار (مثلاً عادي/كومبو) قولّي أظبطها
          فورًا.
        </p>
      </div>
    </section>
  );
}
