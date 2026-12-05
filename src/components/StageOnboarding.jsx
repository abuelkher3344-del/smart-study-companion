import React, { useState } from 'react';
import { Sparkles, CheckCircle2, Globe, Moon, Sun, ArrowLeft, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { STAGES } from '../i18n/translations';

export default function StageOnboarding() {
  const { lang, toggleLang, theme, toggleTheme, t, setStage, setStudentName, awardXP } = useApp();
  const [selectedStage, setSelectedStage] = useState('middle');
  const [nameInput, setNameInput] = useState('');

  const handleStart = (e) => {
    e.preventDefault();
    if (nameInput.trim()) setStudentName(nameInput.trim());
    setStage(selectedStage);
    awardXP(20, lang === 'ar' ? 'أهلاً بك! مكافأة البداية' : 'Welcome bonus!');
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-sky-50 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950/60 flex items-center justify-center p-4 sm:p-6">
      {/* Decorative soft glowing orbs */}
      <div className="pointer-events-none absolute -top-24 -start-24 w-80 h-80 rounded-full bg-indigo-400/20 dark:bg-indigo-600/20 blur-3xl animate-float-slow" />
      <div className="pointer-events-none absolute -bottom-24 -end-24 w-96 h-96 rounded-full bg-sky-400/20 dark:bg-violet-600/20 blur-3xl animate-float-slow" />

      <div className="relative z-10 w-full max-w-3xl glass-card rounded-3xl p-6 sm:p-9 shadow-xl animate-pop-in">
        {/* Top utility bar */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <img
              src="./icons/icon-96x96.png"
              alt={t.appName}
              className="w-12 h-12 rounded-2xl shadow-md ring-2 ring-indigo-500/20"
            />
            <div>
              <h2 className="font-extrabold text-lg text-slate-900 dark:text-white leading-tight">
                {t.appName}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">{t.appSubtitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLang}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 text-xs font-bold text-slate-700 dark:text-slate-200 transition"
            >
              <Globe className="w-4 h-4 text-indigo-500" />
              {lang === 'ar' ? 'English' : 'العربية'}
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 text-slate-700 dark:text-slate-200 transition"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
            </button>
          </div>
        </div>

        {/* Hero text */}
        <div className="text-center mb-7">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-100/80 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 text-xs font-bold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            {lang === 'ar' ? 'مخصّص لمرحلتك الدراسية بالذكاء الاصطناعي' : 'AI-Tailored to Your Academic Stage'}
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mb-2">
            {t.onboarding.welcome}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-xl mx-auto">
            {t.onboarding.subtitle}
          </p>
        </div>

        <form onSubmit={handleStart} className="space-y-6">
          {/* Optional Name */}
          <div>
            <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2">
              {t.onboarding.nameLabel}
            </label>
            <input
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder={t.onboarding.namePlaceholder}
              className="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-900 dark:text-white placeholder:text-slate-400 transition"
            />
          </div>

          {/* Stage Cards */}
          <div>
            <p className="text-sm font-bold text-slate-700 dark:text-slate-200 mb-3">
              {t.onboarding.chooseStage}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {Object.values(STAGES).map((st) => {
                const isSelected = selectedStage === st.id;
                const info = st[lang];
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setSelectedStage(st.id)}
                    className={`relative text-start p-4 rounded-2xl border-2 transition-all duration-200 ${
                      isSelected
                        ? 'border-indigo-500 bg-indigo-50/70 dark:bg-indigo-950/50 shadow-md scale-[1.01]'
                        : 'border-slate-200/90 dark:border-slate-800 bg-white/70 dark:bg-slate-900/50 hover:border-indigo-300 dark:hover:border-indigo-700'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <span
                        className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${st.color} flex items-center justify-center text-2xl shadow-sm`}
                      >
                        {st.icon}
                      </span>
                      {isSelected && (
                        <CheckCircle2 className="w-6 h-6 text-indigo-600 dark:text-indigo-400 shrink-0" />
                      )}
                    </div>
                    <h3 className="font-extrabold text-base text-slate-900 dark:text-white mb-1">
                      {info.name}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {info.desc}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-2 flex flex-col items-center gap-3">
            <button
              type="submit"
              className="w-full sm:w-auto min-w-[240px] inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-indigo-600 via-violet-600 to-sky-500 hover:brightness-110 text-white font-extrabold text-base shadow-lg shadow-indigo-500/30 transition active:scale-95"
            >
              <span>{t.onboarding.startBtn}</span>
              {lang === 'ar' ? <ArrowLeft className="w-5 h-5" /> : <ArrowRight className="w-5 h-5" />}
            </button>
            <p className="text-xs text-slate-500 dark:text-slate-400 text-center">
              {t.onboarding.canChangeLater}
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
