import React, { useMemo, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import FloatingActions from "./FloatingActions.jsx";

const navLinkBase =
  "relative inline-flex items-center text-sm md:text-[15px] tracking-wide transition-all duration-200";

const activeClasses =
  "text-[#1F1F1F] after:absolute after:inset-x-1 after:-bottom-2 after:h-[2px] after:rounded-full after:bg-[#F2B705]";
const inactiveClasses =
  "text-[#555] hover:text-[#1F1F1F] hover:after:absolute hover:after:inset-x-3 hover:after:-bottom-2 hover:after:h-[1.5px] hover:after:rounded-full hover:after:bg-[#F2B705]/70";

const NAV_ITEMS = [
  { to: "/", label: "الرئيسية", end: true },
  { to: "/menu", label: "القائمة" },
  { to: "/contact", label: "تواصل معنا" },
];

const DEV_WA_NUMBER = "201028131744"; // 01028131744 بصيغة دولية للواتساب
const devWhatsappUrl = `https://wa.me/${DEV_WA_NUMBER}?text=${encodeURIComponent(
  "أهلاً Eng Abdallah Amr، محتاجك في انشاء موقع خاص بمطعمي",
)}`;

function Layout({ children }) {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const pageLabel = useMemo(() => {
    if (location.pathname === "/menu") return "قائمة التيسير";
    if (location.pathname === "/contact") return "تواصل معنا";
    return "مطعم التيسير";
  }, [location.pathname]);

  const closeMobile = () => setMobileOpen(false);

  return (
    <div className="font-cairo min-h-screen bg-[#FFFBF0] text-[#1F1F1F]">
      <header className="sticky top-0 z-50 border-b border-black/5 bg-[#FFFBF0]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6 md:py-4">
          {/* Brand */}
          <NavLink
            to="/"
            className="flex items-center gap-3"
            onClick={closeMobile}
            aria-label="الانتقال إلى الرئيسية"
          >
            <img
              src="/images/logo.png"
              alt="شعار مطعم التيسير"
              className="h-20 w-20 rounded-2xl "
            />
            <div className="leading-tight">
              <div className="text-[10px] font-semibold tracking-[0.18em] text-[#666]">
                RESTAURANT
              </div>
              <div className="text-[18px] font-extrabold text-[#1F1F1F]">
                التيسير
              </div>
            </div>
          </NavLink>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-7 md:flex">
            {NAV_ITEMS.map((it) => (
              <NavLink
                key={it.to}
                to={it.to}
                end={it.end}
                className={({ isActive }) =>
                  `${navLinkBase} ${isActive ? activeClasses : inactiveClasses}`
                }
              >
                {it.label}
              </NavLink>
            ))}
          </nav>

          {/* Mobile right side */}
          <div className="flex items-center gap-3 md:hidden">
            <span className="text-[11px] font-semibold text-[#666]">
              {pageLabel}
            </span>

            {/* Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "إغلاق القائمة" : "فتح القائمة"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-black/10 bg-white shadow-sm transition hover:bg-black/5 focus:outline-none focus:ring-4 focus:ring-[#F2B705]/25"
            >
              <span className="text-lg leading-none">
                {mobileOpen ? "✕" : "☰"}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Menu (Dropdown) */}
        <div
          className={`md:hidden overflow-hidden border-t border-black/5 bg-[#FFFBF0]/95 backdrop-blur transition-all duration-200 ${
            mobileOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="mx-auto max-w-6xl px-4 py-3 space-y-2">
            {NAV_ITEMS.map((it) => (
              <NavLink
                key={it.to}
                to={it.to}
                end={it.end}
                onClick={closeMobile}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-2xl border px-4 py-3 text-sm font-extrabold transition
                   ${
                     isActive
                       ? "bg-[#F2B705] border-[#F2B705] text-black"
                       : "bg-white border-black/10 text-black/80 hover:bg-black/5"
                   }`
                }
              >
                <span>{it.label}</span>
                <span className="text-black/50">←</span>
              </NavLink>
            ))}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-16 pt-6 md:px-6 md:pt-8">
        {children}
      </main>

      <footer className="border-t border-black/5 bg-[#FFF7E4]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-4 text-[11px] text-[#555] md:flex-row md:px-6 md:text-xs">
          <span>
            © {new Date().getFullYear()} مطعم التيسير. جميع الحقوق محفوظة.
          </span>

          <span className="flex items-center gap-2">
            <span className="h-[3px] w-[3px] rounded-full bg-[#F2B705]" />
            مطعم مصري – وجبات سريعة بطعم أصيل
          </span>

          <span className="flex items-center gap-2">
            <span className="h-[3px] w-[3px] rounded-full bg-[#F2B705]" />
            <span>تم تنفيذ الموقع بواسطة</span>
            <a
              href={devWhatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="font-extrabold text-[#1F1F1F] underline decoration-[#F2B705] decoration-2 underline-offset-4 hover:opacity-80 transition"
              aria-label="التواصل مع Eng Abdallah Amr على واتساب"
            >
              Abdallah Amr
            </a>
          </span>
        </div>
      </footer>

      <FloatingActions />
    </div>
  );
}

export default Layout;
