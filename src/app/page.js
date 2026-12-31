"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, HelpCircle } from "lucide-react";
import { useApp } from "../components/AppProvider";
import ModuleIcon from "../components/ModuleIcon";
import { MODULES, QUIZ_QUESTIONS, UI_TEXT } from "../data/content";

export default function HomePage() {
  const { lang, highContrast, completedLessons, bestQuizScore } = useApp();
  const t = UI_TEXT[lang];
  const pct = Math.round((completedLessons.length / MODULES.length) * 100);

  return (
    <div className="space-y-10">
      {/* Hero Section */}
      <section
        className={`rounded-3xl p-8 md:p-12 border ${
          highContrast
            ? "bg-slate-900 border-yellow-400"
            : "bg-gradient-to-br from-blue-700 to-emerald-600 border-transparent text-white shadow-lg"
        }`}
      >
        <p className="font-semibold uppercase tracking-wider text-sm opacity-90 mb-2">
          {t.tagline}
        </p>
        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4">
          {t.home.welcome}
        </h1>
        <p className="text-xl opacity-95 max-w-2xl mb-8">{t.home.subtitle}</p>
        <div className="flex flex-wrap gap-4">
          <Link
            href="/learn"
            className={`inline-flex items-center gap-2 px-7 py-4 rounded-2xl font-bold text-lg shadow transition ${
              highContrast
                ? "bg-yellow-400 text-black hover:bg-yellow-300"
                : "bg-white text-blue-800 hover:bg-blue-50"
            }`}
          >
            {t.home.startBtn}
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link
            href="/quiz"
            className={`inline-flex items-center gap-2 px-7 py-4 rounded-2xl font-bold text-lg border-2 transition ${
              highContrast
                ? "border-yellow-400 text-yellow-100 hover:bg-slate-800"
                : "border-white text-white hover:bg-white/15"
            }`}
          >
            <HelpCircle className="w-5 h-5" />
            {t.home.quizBtn}
          </Link>
        </div>
      </section>

      {/* Quick Progress Strip */}
      <section
        className={`rounded-2xl p-6 border flex flex-col md:flex-row md:items-center justify-between gap-6 ${
          highContrast ? "bg-slate-900 border-yellow-500/60" : "bg-white border-slate-200 shadow-sm"
        }`}
      >
        <div className="flex-1">
          <h2 className="font-bold text-lg mb-2">{t.home.progressTitle}</h2>
          <div className="w-full h-4 rounded-full bg-slate-200 overflow-hidden mb-2">
            <div
              className={`h-full transition-all ${highContrast ? "bg-yellow-400" : "bg-emerald-600"}`}
              style={{ width: `${pct}%` }}
            />
          </div>
          <p className="text-sm opacity-80">
            <strong>{completedLessons.length}</strong> {t.home.completedOf} ({pct}%)
          </p>
        </div>
        <div
          className={`px-6 py-4 rounded-xl border text-center min-w-[200px] ${
            highContrast ? "border-yellow-400 bg-black" : "bg-blue-50 border-blue-200"
          }`}
        >
          <p className="text-sm font-semibold opacity-80">{t.home.bestScore}</p>
          <p className="text-3xl font-extrabold mt-1">
            {bestQuizScore !== null ? `${bestQuizScore}/${QUIZ_QUESTIONS.length}` : t.home.notTaken}
          </p>
        </div>
      </section>

      {/* Module Cards */}
      <section>
        <h2 className="text-2xl md:text-3xl font-extrabold mb-6">{t.home.modulesHeading}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MODULES.map((mod) => {
            const done = completedLessons.includes(mod.slug);
            const content = mod[lang];
            return (
              <Link
                key={mod.slug}
                href={`/learn/${mod.slug}`}
                className={`group rounded-2xl p-6 border-2 transition flex flex-col justify-between ${
                  highContrast
                    ? "bg-slate-900 border-yellow-500/70 hover:border-yellow-300"
                    : "bg-white border-slate-200 hover:border-blue-500 shadow-sm hover:shadow-md"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`p-3 rounded-xl border ${
                        highContrast ? "bg-black border-yellow-400 text-yellow-300" : mod.color
                      }`}
                    >
                      <ModuleIcon name={mod.icon} />
                    </div>
                    {done && (
                      <span className="inline-flex items-center gap-1 text-sm font-bold text-emerald-600">
                        <CheckCircle2 className="w-5 h-5" />
                        {t.home.completed}
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{content.title}</h3>
                  <p className="opacity-80 mb-5">{content.desc}</p>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 font-bold ${
                    highContrast ? "text-yellow-300" : "text-blue-700"
                  } group-hover:translate-x-1 transition-transform`}
                >
                  {t.home.openLesson} <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            );
          })}

          {/* Practice Quiz Card */}
          <Link
            href="/quiz"
            className={`group rounded-2xl p-6 border-2 transition flex flex-col justify-between ${
              highContrast
                ? "bg-slate-900 border-emerald-400 hover:border-emerald-300"
                : "bg-emerald-50 border-emerald-300 hover:border-emerald-500 shadow-sm hover:shadow-md"
            }`}
          >
            <div>
              <div className="p-3 rounded-xl inline-block bg-emerald-600 text-white mb-4">
                <HelpCircle className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-2">{t.quiz.title}</h3>
              <p className="opacity-80 mb-5">{t.quiz.subtitle}</p>
            </div>
            <span
              className={`inline-flex items-center gap-1.5 font-bold ${
                highContrast ? "text-emerald-300" : "text-emerald-800"
              } group-hover:translate-x-1 transition-transform`}
            >
              {t.home.quizBtn} <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}
