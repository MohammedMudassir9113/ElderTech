"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useApp } from "../../components/AppProvider";
import ModuleIcon from "../../components/ModuleIcon";
import { MODULES, UI_TEXT } from "../../data/content";

export default function LearnPage() {
  const { lang, highContrast, completedLessons } = useApp();
  const t = UI_TEXT[lang];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl md:text-4xl font-extrabold mb-2">{t.lesson.allLessons}</h1>
        <p className="opacity-80">{t.home.modulesHeading}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {MODULES.map((mod, idx) => {
          const done = completedLessons.includes(mod.slug);
          const content = mod[lang];
          return (
            <Link
              key={mod.slug}
              href={`/learn/${mod.slug}`}
              className={`rounded-2xl p-6 border-2 transition flex items-start gap-5 ${
                highContrast
                  ? "bg-slate-900 border-yellow-500/70 hover:border-yellow-300"
                  : "bg-white border-slate-200 hover:border-blue-500 shadow-sm hover:shadow-md"
              }`}
            >
              <div
                className={`p-4 rounded-2xl border shrink-0 ${
                  highContrast ? "bg-black border-yellow-400 text-yellow-300" : mod.color
                }`}
              >
                <ModuleIcon name={mod.icon} className="w-9 h-9" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-sm font-bold opacity-70">
                    {t.lesson.step} {idx + 1} / {MODULES.length}
                  </span>
                  {done && (
                    <span className="inline-flex items-center gap-1 text-sm font-bold text-emerald-600">
                      <CheckCircle2 className="w-5 h-5" />
                      {t.home.completed}
                    </span>
                  )}
                </div>
                <h2 className="text-xl font-bold mb-1">{content.title}</h2>
                <p className="opacity-80 mb-3">{content.desc}</p>
                <span
                  className={`inline-flex items-center gap-1 font-bold ${
                    highContrast ? "text-yellow-300" : "text-blue-700"
                  }`}
                >
                  {t.home.openLesson} <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
