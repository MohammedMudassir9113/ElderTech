"use client";

import { useApp } from "../../components/AppProvider";
import { TEAM_MEMBERS, UI_TEXT } from "../../data/content";

export default function AboutPage() {
  const { lang, highContrast } = useApp();
  const t = UI_TEXT[lang];

  return (
    <div className="space-y-8">
      <div
        className={`rounded-3xl p-8 border ${
          highContrast ? "bg-slate-900 border-yellow-400" : "bg-white border-slate-200 shadow-sm"
        }`}
      >
        <h1 className="text-3xl md:text-4xl font-extrabold mb-3">{t.about.title}</h1>
        <p className="text-lg font-semibold opacity-85 mb-4">{t.tagline}</p>
        <h2 className="text-xl font-bold mb-2">{t.about.objectiveTitle}</h2>
        <p className="leading-relaxed opacity-90">{t.about.objective}</p>
      </div>

      {/* SDG Mapping */}
      <div
        className={`rounded-3xl p-8 border ${
          highContrast ? "bg-slate-900 border-yellow-400" : "bg-white border-slate-200 shadow-sm"
        }`}
      >
        <h2 className="text-2xl font-extrabold mb-4">{t.about.sdgTitle}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-2xl p-5 bg-red-50 border border-red-200 text-slate-900">
            <p className="font-extrabold text-red-700 text-lg">SDG 4</p>
            <p className="font-bold mt-1">Quality Education</p>
          </div>
          <div className="rounded-2xl p-5 bg-orange-50 border border-orange-200 text-slate-900">
            <p className="font-extrabold text-orange-700 text-lg">SDG 9</p>
            <p className="font-bold mt-1">Industry, Innovation & Infrastructure</p>
          </div>
          <div className="rounded-2xl p-5 bg-pink-50 border border-pink-200 text-slate-900">
            <p className="font-extrabold text-pink-700 text-lg">SDG 10</p>
            <p className="font-bold mt-1">Reduced Inequalities</p>
          </div>
        </div>
      </div>

      {/* Team Table */}
      <div
        className={`rounded-3xl p-8 border ${
          highContrast ? "bg-slate-900 border-yellow-400" : "bg-white border-slate-200 shadow-sm"
        }`}
      >
        <h2 className="text-2xl font-extrabold mb-1">{t.about.teamTitle}</h2>
        <p className="opacity-80 mb-5">{t.about.college}</p>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b-2 border-slate-300">
                <th className="py-3 pr-4">Name</th>
                <th className="py-3 pr-4">USN</th>
                <th className="py-3">Role</th>
              </tr>
            </thead>
            <tbody>
              {TEAM_MEMBERS.map((m) => (
                <tr key={m.usn} className="border-b border-slate-200">
                  <td className="py-3 pr-4 font-semibold">{m.name}</td>
                  <td className="py-3 pr-4 font-mono">{m.usn}</td>
                  <td className="py-3 opacity-90">{m.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
