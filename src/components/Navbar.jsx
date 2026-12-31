"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, BookOpen, HelpCircle, BarChart3, Info, Contrast, Languages } from "lucide-react";
import { useApp } from "./AppProvider";
import { UI_TEXT } from "../data/content";

export default function Navbar() {
  const pathname = usePathname();
  const { lang, toggleLang, textSize, setTextSize, highContrast, toggleContrast } = useApp();
  const t = UI_TEXT[lang];

  const links = [
    { href: "/", label: t.nav.home, icon: Home },
    { href: "/learn", label: t.nav.learn, icon: BookOpen },
    { href: "/quiz", label: t.nav.quiz, icon: HelpCircle },
    { href: "/progress", label: t.nav.progress, icon: BarChart3 },
    { href: "/about", label: t.nav.about, icon: Info },
  ];

  return (
    <header
      className={`sticky top-0 z-50 border-b ${
        highContrast
          ? "bg-black border-yellow-400 text-yellow-50"
          : "bg-white border-slate-200 text-slate-900 shadow-sm"
      }`}
    >
      {/* Accessibility Controls Bar */}
      <div
        className={`border-b px-4 py-2 ${
          highContrast ? "bg-slate-900 border-yellow-500/40" : "bg-blue-50 border-blue-100"
        }`}
      >
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2 text-sm">
          <div className="flex items-center gap-2">
            <span className="font-semibold">{t.accessibility.textSize}:</span>
            {["normal", "large", "xlarge"].map((sz, idx) => (
              <button
                key={sz}
                onClick={() => setTextSize(sz)}
                aria-label={`Set text size ${sz}`}
                className={`px-3 py-1 rounded-lg font-bold border transition ${
                  textSize === sz
                    ? highContrast
                      ? "bg-yellow-400 text-black border-yellow-400"
                      : "bg-blue-700 text-white border-blue-700"
                    : highContrast
                    ? "border-yellow-400 text-yellow-100 hover:bg-slate-800"
                    : "bg-white text-slate-800 border-slate-300 hover:bg-slate-100"
                }`}
              >
                {idx === 0 ? "A-" : idx === 1 ? "A" : "A+"}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleContrast}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg font-semibold border transition ${
                highContrast
                  ? "bg-yellow-400 text-black border-yellow-400"
                  : "bg-white text-slate-800 border-slate-300 hover:bg-slate-100"
              }`}
            >
              <Contrast className="w-4 h-4" />
              {highContrast ? t.accessibility.normalContrast : t.accessibility.contrast}
            </button>
            <button
              onClick={toggleLang}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg font-bold border transition ${
                highContrast
                  ? "bg-emerald-400 text-black border-emerald-400"
                  : "bg-emerald-600 text-white border-emerald-600 hover:bg-emerald-700"
              }`}
            >
              <Languages className="w-4 h-4" />
              {t.accessibility.langToggle}
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-2 font-extrabold text-2xl tracking-tight">
          <span
            className={`px-2.5 py-1 rounded-xl text-white ${
              highContrast ? "bg-yellow-400 !text-black" : "bg-blue-700"
            }`}
          >
            ET
          </span>
          <span>{t.brand}</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          {links.map(({ href, label, icon: Icon }) => {
            const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl font-semibold transition border ${
                  active
                    ? highContrast
                      ? "bg-yellow-400 text-black border-yellow-400"
                      : "bg-blue-700 text-white border-blue-700"
                    : highContrast
                    ? "border-slate-700 text-yellow-50 hover:border-yellow-400"
                    : "border-transparent text-slate-700 hover:bg-slate-100"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
