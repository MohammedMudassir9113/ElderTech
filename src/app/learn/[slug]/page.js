"use client";

import { Suspense, use } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, ShieldAlert, Home } from "lucide-react";
import { useApp } from "../../../components/AppProvider";
import ModuleIcon from "../../../components/ModuleIcon";
import { MODULES, UI_TEXT } from "../../../data/content";

export default function LessonDetailPage({ params }) {
  return (
    <Suspense fallback={<div className="py-12 text-center opacity-70">Loading lesson...</div>}>
      <LessonDetailContent params={params} />
    </Suspense>
  );
}

function LessonDetailContent({ params }) {
  const { slug } = use(params);
  const { lang, highContrast, completedLessons, toggleLessonComplete } = useApp();
  const t = UI_TEXT[lang];

  const idx = MODULES.findIndex((m) => m.slug === slug);
  const mod = MODULES[idx];

  if (!mod) {
    return (
      <div className="text-center py-16 space-y-4">
        <h1 className="text-3xl font-bold">Lesson not found</h1>
        <Link href="/learn" className="inline-block px-6 py-3 rounded-xl bg-blue-700 text-white font-bold">
          {t.lesson.allLessons}
        </Link>
      </div>
    );
  }

  const content = mod[lang];
  const isDone = completedLessons.includes(mod.slug);
  const prevMod = idx > 0 ? MODULES[idx - 1] : null;
  const nextMod = idx < MODULES.length - 1 ? MODULES[idx + 1] : null;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl font-semibold border ${
            highContrast
              ? "border-yellow-400 text-yellow-100 hover:bg-slate-800"
              : "bg-white border-slate-300 text-slate-800 hover:bg-slate-100"
          }`}
        >
          <Home className="w-4 h-4" />
          {t.lesson.backHome}
        </Link>
        <Link
          href="/learn"
          className={`font-semibold underline ${highContrast ? "text-yellow-300" : "text-blue-700"}`}
        >
          {t.lesson.allLessons}
        </Link>
      </div>

      {/* Lesson Header */}
      <div
        className={`rounded-3xl p-7 border flex items-start gap-5 ${
          highContrast ? "bg-slate-900 border-yellow-400" : "bg-white border-slate-200 shadow-sm"
        }`}
      >
        <div
          className={`p-4 rounded-2xl border shrink-0 ${
            highContrast ? "bg-black border-yellow-400 text-yellow-300" : mod.color
          }`}
        >
          <ModuleIcon name={mod.icon} className="w-10 h-10" />
        </div>
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold mb-2">{content.title}</h1>
          <p className="text-lg opacity-85">{content.desc}</p>
        </div>
      </div>

      {/* Educational-only safety banner for Digital Payments */}
      {mod.safetyBanner && (
        <div
          className={`rounded-2xl p-5 border-2 flex items-start gap-3 ${
            highContrast
              ? "bg-amber-950 border-yellow-400 text-yellow-100"
              : "bg-amber-50 border-amber-300 text-amber-900"
          }`}
        >
          <ShieldAlert className="w-7 h-7 shrink-0 mt-0.5" />
          <p className="font-semibold">{t.lesson.safetyNote}</p>
        </div>
      )}

      {/* Step-by-Step Cards */}
      <div className="space-y-4">
        {content.steps.map((step, sIdx) => (
          <div
            key={sIdx}
            className={`rounded-2xl p-6 border flex items-start gap-5 ${
              highContrast ? "bg-slate-900 border-yellow-500/60" : "bg-white border-slate-200 shadow-sm"
            }`}
          >
            <div
              className={`w-12 h-12 rounded-2xl flex items-center justify-center font-extrabold text-xl shrink-0 ${
                highContrast ? "bg-yellow-400 text-black" : "bg-blue-700 text-white"
              }`}
            >
              {sIdx + 1}
            </div>
            <div>
              <h2 className="text-xl font-bold mb-1">{step.title}</h2>
              <p className="opacity-90 leading-relaxed">{step.text}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Safe vs Suspicious Examples (Online Safety) */}
      {mod.examples && (
        <div className="space-y-4">
          <h2 className="text-2xl font-extrabold">{t.lesson.examplesHeading}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {mod.examples.map((ex, i) => (
              <div
                key={i}
                className={`rounded-2xl p-5 border-2 ${
                  ex.safe
                    ? highContrast
                      ? "bg-emerald-950 border-emerald-400"
                      : "bg-emerald-50 border-emerald-400"
                    : highContrast
                    ? "bg-red-950 border-red-400"
                    : "bg-red-50 border-red-400"
                }`}
              >
                <span
                  className={`inline-block px-3 py-1 rounded-full text-xs font-extrabold mb-3 ${
                    ex.safe ? "bg-emerald-600 text-white" : "bg-red-600 text-white"
                  }`}
                >
                  {ex.safe ? t.lesson.safeLabel : t.lesson.suspiciousLabel}
                </span>
                <p className="font-medium leading-relaxed">{ex[lang]}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Complete Button & Navigation */}
      <div className="flex flex-col items-center gap-6 pt-4">
        <button
          onClick={() => toggleLessonComplete(mod.slug)}
          className={`inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-extrabold text-lg shadow transition ${
            isDone
              ? "bg-emerald-600 text-white hover:bg-emerald-700"
              : highContrast
              ? "bg-yellow-400 text-black hover:bg-yellow-300"
              : "bg-blue-700 text-white hover:bg-blue-800"
          }`}
        >
          <CheckCircle2 className="w-6 h-6" />
          {isDone ? t.lesson.lessonCompleted : t.lesson.markComplete}
        </button>

        <div className="w-full flex flex-wrap items-center justify-between gap-4">
          {prevMod ? (
            <Link
              href={`/learn/${prevMod.slug}`}
              className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold border ${
                highContrast
                  ? "border-yellow-400 text-yellow-100 hover:bg-slate-800"
                  : "bg-white border-slate-300 hover:bg-slate-100"
              }`}
            >
              <ArrowLeft className="w-5 h-5" />
              {t.lesson.prev}
            </Link>
          ) : (
            <span />
          )}

          {nextMod ? (
            <Link
              href={`/learn/${nextMod.slug}`}
              className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold ${
                highContrast
                  ? "bg-yellow-400 text-black hover:bg-yellow-300"
                  : "bg-emerald-600 text-white hover:bg-emerald-700"
              }`}
            >
              {t.lesson.next}
              <ArrowRight className="w-5 h-5" />
            </Link>
          ) : (
            <Link
              href="/quiz"
              className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold ${
                highContrast
                  ? "bg-emerald-400 text-black hover:bg-emerald-300"
                  : "bg-emerald-600 text-white hover:bg-emerald-700"
              }`}
            >
              {t.home.quizBtn}
              <ArrowRight className="w-5 h-5" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
