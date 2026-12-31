"use client";

import { createContext, useContext, useEffect, useState } from "react";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [lang, setLang] = useState("en");
  const [textSize, setTextSize] = useState("normal"); // normal | large | xlarge
  const [highContrast, setHighContrast] = useState(false);
  const [completedLessons, setCompletedLessons] = useState([]);
  const [bestQuizScore, setBestQuizScore] = useState(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("eldertech-state");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.lang) setLang(parsed.lang);
        if (parsed.textSize) setTextSize(parsed.textSize);
        if (typeof parsed.highContrast === "boolean") setHighContrast(parsed.highContrast);
        if (Array.isArray(parsed.completedLessons)) setCompletedLessons(parsed.completedLessons);
        if (typeof parsed.bestQuizScore === "number") setBestQuizScore(parsed.bestQuizScore);
      }
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(
        "eldertech-state",
        JSON.stringify({ lang, textSize, highContrast, completedLessons, bestQuizScore })
      );
    } catch {}
  }, [lang, textSize, highContrast, completedLessons, bestQuizScore, loaded]);

  const toggleLang = () => setLang((prev) => (prev === "en" ? "kn" : "en"));
  const toggleContrast = () => setHighContrast((prev) => !prev);

  const toggleLessonComplete = (slug) => {
    setCompletedLessons((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  const saveQuizScore = (score) => {
    setBestQuizScore((prev) => (prev === null || score > prev ? score : prev));
  };

  const resetProgress = () => {
    setCompletedLessons([]);
    setBestQuizScore(null);
  };

  const fontSizeClass =
    textSize === "xlarge"
      ? "text-[22px]"
      : textSize === "large"
      ? "text-[19px]"
      : "text-[16px]";

  return (
    <AppContext.Provider
      value={{
        lang,
        toggleLang,
        textSize,
        setTextSize,
        highContrast,
        toggleContrast,
        completedLessons,
        toggleLessonComplete,
        bestQuizScore,
        saveQuizScore,
        resetProgress,
      }}
    >
      <div
        className={`min-h-screen transition-colors ${fontSizeClass} ${
          highContrast
            ? "bg-slate-950 text-yellow-50"
            : "bg-slate-50 text-slate-900"
        }`}
      >
        {children}
      </div>
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
