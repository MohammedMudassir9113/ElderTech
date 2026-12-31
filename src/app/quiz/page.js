"use client";

import { useState } from "react";
import { CheckCircle2, XCircle, RotateCcw, Trophy } from "lucide-react";
import { useApp } from "../../components/AppProvider";
import { QUIZ_QUESTIONS, UI_TEXT } from "../../data/content";

export default function QuizPage() {
  const { lang, highContrast, saveQuizScore } = useApp();
  const t = UI_TEXT[lang];

  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const qObj = QUIZ_QUESTIONS[current];
  const qContent = qObj[lang];

  const handleSelect = (idx) => {
    if (selected !== null) return;
    setSelected(idx);
    if (idx === qObj.answer) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (current + 1 < QUIZ_QUESTIONS.length) {
      setCurrent((c) => c + 1);
      setSelected(null);
    } else {
      saveQuizScore(score);
      setFinished(true);
    }
  };

  const handleRetry = () => {
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  if (finished) {
    const passed = score >= Math.ceil(QUIZ_QUESTIONS.length * 0.6);
    return (
      <div
        className={`max-w-2xl mx-auto rounded-3xl p-10 border text-center space-y-6 ${
          highContrast ? "bg-slate-900 border-yellow-400" : "bg-white border-slate-200 shadow-md"
        }`}
      >
        <Trophy className="w-16 h-16 mx-auto text-emerald-600" />
        <h1 className="text-3xl font-extrabold">{t.quiz.yourScore}</h1>
        <p className="text-5xl font-extrabold text-blue-700">
          {score} / {QUIZ_QUESTIONS.length}
        </p>
        <p className="text-lg opacity-90">
          {passed ? t.quiz.greatJob : t.quiz.keepPracticing}
        </p>
        <button
          onClick={handleRetry}
          className={`inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-bold text-lg ${
            highContrast
              ? "bg-yellow-400 text-black hover:bg-yellow-300"
              : "bg-blue-700 text-white hover:bg-blue-800"
          }`}
        >
          <RotateCcw className="w-5 h-5" />
          {t.quiz.retry}
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl md:text-4xl font-extrabold mb-2">{t.quiz.title}</h1>
        <p className="opacity-80">{t.quiz.subtitle}</p>
      </div>

      <div
        className={`rounded-3xl p-7 border space-y-6 ${
          highContrast ? "bg-slate-900 border-yellow-400" : "bg-white border-slate-200 shadow-sm"
        }`}
      >
        <p className="font-bold text-sm uppercase tracking-wider opacity-70">
          {t.quiz.question} {current + 1} {t.quiz.of} {QUIZ_QUESTIONS.length}
        </p>

        <h2 className="text-2xl font-bold leading-snug">{qContent.q}</h2>

        <div className="space-y-3">
          {qContent.options.map((opt, idx) => {
            const isPicked = selected === idx;
            const isCorrect = idx === qObj.answer;
            let style = highContrast
              ? "border-slate-600 hover:border-yellow-400 bg-black"
              : "border-slate-300 hover:border-blue-500 bg-slate-50";

            if (selected !== null) {
              if (isCorrect) {
                style = "border-emerald-600 bg-emerald-100 text-emerald-950 font-bold";
              } else if (isPicked) {
                style = "border-red-600 bg-red-100 text-red-950 font-bold";
              }
            }

            return (
              <button
                key={idx}
                onClick={() => handleSelect(idx)}
                className={`w-full text-left px-5 py-4 rounded-2xl border-2 transition flex items-center justify-between gap-3 ${style}`}
              >
                <span>{opt}</span>
                {selected !== null && isCorrect && (
                  <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0" />
                )}
                {selected !== null && isPicked && !isCorrect && (
                  <XCircle className="w-6 h-6 text-red-700 shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {selected !== null && (
          <div
            className={`rounded-2xl p-4 border-2 ${
              selected === qObj.answer
                ? "bg-emerald-50 border-emerald-400 text-emerald-950"
                : "bg-amber-50 border-amber-400 text-amber-950"
            }`}
          >
            <p className="font-extrabold mb-1">
              {selected === qObj.answer ? t.quiz.correct : t.quiz.incorrect}
            </p>
            <p>{qContent.explanation}</p>
          </div>
        )}

        {selected !== null && (
          <div className="flex justify-end">
            <button
              onClick={handleNext}
              className={`px-7 py-3 rounded-2xl font-bold text-lg ${
                highContrast
                  ? "bg-yellow-400 text-black hover:bg-yellow-300"
                  : "bg-blue-700 text-white hover:bg-blue-800"
              }`}
            >
              {current + 1 < QUIZ_QUESTIONS.length ? t.quiz.nextQuestion : t.quiz.finishQuiz}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
