"use client";

import Link from "next/link";
import { CheckCircle2, Circle, RotateCcw } from "lucide-react";
import { useApp } from "../../components/AppProvider";
import { MODULES, QUIZ_QUESTIONS, UI_TEXT } from "../../data/content";

export default function ProgressPage() {
  const { lang, highContrast, completedLessons, bestQuizScore, resetProgress } = useApp();
  const t = UI_TEXT[lang];
  const pct = Math.round((completedLessons.length / MODULES.length) * 100);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold mb-2">{t.progress.title}</h1>
          <p className="opacity-80">{t.progress.subtitle}</p>
        </div>
        <button
          onClick={resetProgress}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl font-semibold border ${
            highContrast
              ? "border-red-400 text-red-300 hover:bg-red-950"
              : "border-red-300 text-red-700 hover:bg-red-50"
          }`}
        >
          <RotateCcw className="w-4 h-4" />
          {t.progress.resetBtn}
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div
          className={`rounded-2xl p-6 border ${
            highContrast ? "bg-slate-900 border-yellow-400" : "bg-white border-slate-200 shadow-sm"
          }`}
        >
          <p className="font-semibold opacity-80 mb-2">{t.progress.overall}</p>
          <p className="text-4xl font-extrabold mb-3">{pct}%</p>
          <div className="w-full h-4 rounded-full bg-slate-200 overflow-hidden">
            <div
              className={`h-full transition-all ${highContrast ? "bg-yellow-400" : "bg-emerald-600"}`}
              style={{ width: `${pct}%` }}
            />
          </div>
          <p className="text-sm opacity-80 mt-2">
            {completedLessons.length} / {MODULES.length} {t.progress.lessonsCompleted}
          </p>
        </div>

        <div
          className={`rounded-2xl p-6 border flex flex-col justify-center ${
            highContrast ? "bg-slate-900 border-yellow-400" : "bg-blue-50 border-blue-200 shadow-sm"
          }`}
        >
          <p className="font-semibold opacity-80 mb-2">{t.progress.quizScore}</p>
          <p className="text-4xl font-extrabold">
            {bestQuizScore !== null ? `${bestQuizScore} / ${QUIZ_QUESTIONS.length}` : t.home.notTaken}
          </p>
          <Link
            href="/quiz"
            className={`mt-4 inline-block font-bold underline ${
              highContrast ? "text-yellow-300" : "text-blue-700"
            }`}
          >
            {t.home.quizBtn}
          </Link>
        </div>
      </div>

      {/* Lesson List */}
      <div className="space-y-3">
        {MODULES.map((mod) => {
          const done = completedLessons.includes(mod.slug);
          return (
            <div
              key={mod.slug}
              className={`rounded-2xl p-5 border flex flex-wrap items-center justify-between gap-4 ${
                highContrast ? "bg-slate-900 border-yellow-500/60" : "bg-white border-slate-200 shadow-sm"
              }`}
            >
              <div className="flex items-center gap-3">
                {done ? (
                  <CheckCircle2 className="w-7 h-7 text-emerald-600 shrink-0" />
                ) : (
                  <Circle className="w-7 h-7 opacity-40 shrink-0" />
                )}
                <div>
                  <h2 className="font-bold text-lg">{mod[lang].title}</h2>
                  <p className="text-sm opacity-75">{mod[lang].desc}</p>
                </div>
              </div>
              <Link
                href={`/learn/${mod.slug}`}
                className={`px-5 py-2 rounded-xl font-bold ${
                  highContrast
                    ? "bg-yellow-400 text-black hover:bg-yellow-300"
                    : done
                    ? "bg-emerald-100 text-emerald-900 hover:bg-emerald-200"
                    : "bg-blue-700 text-white hover:bg-blue-800"
                }`}
              >
                {done ? t.progress.reviewBtn : t.progress.continueBtn}
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
