import React from 'react';
import {
  FileText,
  Layers,
  CheckSquare,
  Calculator,
  Timer,
  Languages,
  Sparkles,
  Flame,
  Trophy,
  BookOpen,
  ArrowUpLeft,
  ArrowUpRight,
  Settings,
  CheckCircle2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BADGES, STAGES } from '../i18n/translations';

export default function Dashboard() {
  const {
    lang,
    t,
    stage,
    studentName,
    effectiveDemoMode,
    navigateTo,
    gamification,
    levelInfo,
    savedSummaries,
    flashcards,
    studyTasks,
  } = useApp();

  const ArrowIcon = lang === 'ar' ? ArrowUpLeft : ArrowUpRight;
  const stageMeta = STAGES[stage || 'middle'];
  const masteredCount = flashcards.filter((f) => f.status === 'mastered').length;
  const pendingTasks = studyTasks.filter((tk) => !tk.completed).length;
  const dailyPct = Math.min(100, Math.round((gamification.dailyCompleted / gamification.dailyGoal) * 100));

  const studyTools = [
    {
      id: 'summarizer',
      icon: FileText,
      gradient: 'from-indigo-500 to-violet-600',
      titleAr: 'ماسح الدروس والملخصات',
      titleEn: 'Smart Lesson Summarizer',
      descAr: 'صوّر الكتاب أو ارفع PDF أو الصق النص لتحصل على ملخص + خريطة ذهنية تفاعلية + شرح مبسّط وأكاديمي.',
      descEn: 'Upload a book photo, PDF, or text for instant summaries, interactive mind maps, ELI5 & academic modes.',
    },
    {
      id: 'flashcards',
      icon: Layers,
      gradient: 'from-sky-500 to-cyan-600',
      titleAr: 'بطاقات الاستذكار الذكية',
      titleEn: 'Smart 3D Flashcards',
      descAr: 'ولّد بطاقات سؤال وجواب تفاعلية مع تقليب ثلاثي الأبعاد وتصنيف (حفظتها / مراجعة) بدون إنترنت.',
      descEn: 'Generate flip flashcards, track Mastered vs Review cards, and revise completely offline.',
    },
    {
      id: 'quiz',
      icon: CheckSquare,
      gradient: 'from-emerald-500 to-teal-600',
      titleAr: 'صانع الاختبارات التجريبية',
      titleEn: 'AI Quiz Generator',
      descAr: 'اختبارات اختيار من متعدد وصح/خطأ مع تصحيح فوري وشرح سبب كل إجابة صحيحة.',
      descEn: 'Practice MCQ & True/False quizzes with instant grading and clear explanations for every question.',
    },
    {
      id: 'solver',
      icon: Calculator,
      gradient: 'from-amber-500 to-orange-600',
      titleAr: 'حل المسائل خطوة بخطوة',
      titleEn: 'Step-by-Step STEM Solver',
      descAr: 'حل مسائل الرياضيات والفيزياء والكيمياء من النص أو الصورة بالخطوات التفصيلية والقوانين.',
      descEn: 'Solve math and science problems from text or photos with formulas and full step-by-step reasoning.',
    },
    {
      id: 'pomodoro',
      icon: Timer,
      gradient: 'from-rose-500 to-pink-600',
      titleAr: 'مؤقت التركيز وجدول المذاكرة',
      titleEn: 'Pomodoro & Study Planner',
      descAr: 'جلسات بومودورو 25/5 مع أصوات مطر وتركيز هادئة بدون إنترنت ومخطط مهامك اليومي.',
      descEn: '25/5 Pomodoro timer with built-in offline ambient sounds and daily study task planner.',
    },
    {
      id: 'language',
      icon: Languages,
      gradient: 'from-fuchsia-500 to-purple-600',
      titleAr: 'المترجم وأكاديمية الإنجليزية',
      titleEn: 'Translator & English Academy',
      descAr: 'مترجم فوري لـ 10 لغات بنطق صوتي، 10 كلمات يومية، مصحح قواعد، ومحادثة ذكية بالإنجليزية.',
      descEn: '10-language TTS translator, 10 daily vocab words, Arabic-explained grammar checker, and AI chat tutor.',
    },
  ];

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Hero Gamification Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-sky-500 text-white p-6 sm:p-7 shadow-xl shadow-indigo-500/20">
        <div className="pointer-events-none absolute -top-12 -end-12 w-56 h-56 rounded-full bg-white/10 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-16 -start-10 w-64 h-64 rounded-full bg-sky-300/20 blur-2xl" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-xs text-xs font-bold">
              <span>{stageMeta.icon}</span>
              <span>{stageMeta[lang].name}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              {t.dashboard.greeting} {studentName || t.dashboard.defaultStudent}! 👋
            </h1>
            <p className="text-sm text-indigo-100 max-w-xl">
              {lang === 'ar'
                ? 'كل أدوات التفوق في مكان واحد: لخّص دروسك، اصنع خرائط ذهنية، اختبر نفسك، وارتقِ بلغتك الإنجليزية يومياً.'
                : 'All your superpowers in one place: summarize lessons, build mind maps, ace practice quizzes, and level up your English.'}
            </p>
          </div>

          {/* Level & Daily Goal Card */}
          <div className="grid grid-cols-2 gap-3 sm:min-w-[320px]">
            <div className="rounded-2xl bg-white/15 backdrop-blur-md p-4 border border-white/20">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xl">{levelInfo.current.icon}</span>
                <span className="text-xs font-black bg-white/20 px-2 py-0.5 rounded-lg">
                  Lv.{levelInfo.current.level}
                </span>
              </div>
              <p className="text-xs font-bold text-indigo-100 truncate">{levelInfo.current[lang]}</p>
              <p className="text-lg font-black mt-0.5">{gamification.xp} XP</p>
              <div className="mt-2 h-1.5 w-full rounded-full bg-white/25 overflow-hidden">
                <div className="h-full bg-amber-300 rounded-full" style={{ width: `${levelInfo.progressPct}%` }} />
              </div>
            </div>

            <div className="rounded-2xl bg-white/15 backdrop-blur-md p-4 border border-white/20">
              <div className="flex items-center justify-between mb-1">
                <Flame className="w-5 h-5 text-amber-300" />
                <span className="text-xs font-black bg-white/20 px-2 py-0.5 rounded-lg">
                  {gamification.streak} 🔥
                </span>
              </div>
              <p className="text-xs font-bold text-indigo-100">{t.dashboard.todayGoal}</p>
              <p className="text-lg font-black mt-0.5">
                {gamification.dailyCompleted}/{gamification.dailyGoal}
              </p>
              <div className="mt-2 h-1.5 w-full rounded-full bg-white/25 overflow-hidden">
                <div className="h-full bg-emerald-300 rounded-full" style={{ width: `${dailyPct}%` }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Demo Mode Info Callout */}
      {effectiveDemoMode && (
        <div className="glass-card rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-amber-300/70 dark:border-amber-800/70 bg-amber-50/70 dark:bg-amber-950/30">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                {t.dashboard.demoBannerTitle}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                {t.dashboard.demoBannerDesc}
              </p>
            </div>
          </div>
          <button
            onClick={() => navigateTo('settings')}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-xs shrink-0 transition"
          >
            <Settings className="w-4 h-4" />
            <span>{t.dashboard.goSettings}</span>
          </button>
        </div>
      )}

      {/* Quick Offline Stats */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
        <button
          onClick={() => navigateTo('summarizer')}
          className="glass-card rounded-2xl p-4 text-start hover:border-indigo-400 transition group"
        >
          <div className="flex items-center justify-between mb-2">
            <BookOpen className="w-5 h-5 text-indigo-500" />
            <span className="text-2xl font-black text-slate-900 dark:text-white">{savedSummaries.length}</span>
          </div>
          <p className="text-xs font-bold text-slate-500 dark:text-slate-400">{t.dashboard.savedSummaries}</p>
        </button>

        <button
          onClick={() => navigateTo('flashcards')}
          className="glass-card rounded-2xl p-4 text-start hover:border-sky-400 transition group"
        >
          <div className="flex items-center justify-between mb-2">
            <Layers className="w-5 h-5 text-sky-500" />
            <span className="text-2xl font-black text-slate-900 dark:text-white">{flashcards.length}</span>
          </div>
          <p className="text-xs font-bold text-slate-500 dark:text-slate-400">{t.dashboard.savedCards}</p>
        </button>

        <button
          onClick={() => navigateTo('flashcards')}
          className="glass-card rounded-2xl p-4 text-start hover:border-emerald-400 transition group"
        >
          <div className="flex items-center justify-between mb-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
            <span className="text-2xl font-black text-slate-900 dark:text-white">{masteredCount}</span>
          </div>
          <p className="text-xs font-bold text-slate-500 dark:text-slate-400">{t.dashboard.masteredCards}</p>
        </button>

        <button
          onClick={() => navigateTo('pomodoro')}
          className="glass-card rounded-2xl p-4 text-start hover:border-rose-400 transition group"
        >
          <div className="flex items-center justify-between mb-2">
            <Timer className="w-5 h-5 text-rose-500" />
            <span className="text-2xl font-black text-slate-900 dark:text-white">{pendingTasks}</span>
          </div>
          <p className="text-xs font-bold text-slate-500 dark:text-slate-400">{t.dashboard.tasksLeft}</p>
        </button>
      </section>

      {/* Main Tools Grid */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
            {t.dashboard.studyToolsTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {studyTools.map((tool) => {
            const Icon = tool.icon;
            return (
              <button
                key={tool.id}
                onClick={() => navigateTo(tool.id)}
                className="group glass-card rounded-3xl p-5 text-start hover:shadow-lg hover:-translate-y-0.5 hover:border-indigo-400/70 dark:hover:border-indigo-500/60 transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${tool.gradient} text-white flex items-center justify-center shadow-md group-hover:scale-105 transition`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 group-hover:bg-indigo-600 group-hover:text-white transition">
                      <ArrowIcon className="w-4 h-4" />
                    </span>
                  </div>
                  <h3 className="font-extrabold text-base text-slate-900 dark:text-white mb-1.5">
                    {lang === 'ar' ? tool.titleAr : tool.titleEn}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {lang === 'ar' ? tool.descAr : tool.descEn}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 text-xs font-extrabold text-indigo-600 dark:text-indigo-400">
                  {t.dashboard.openTool}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Achievement Badges */}
      <section className="glass-card rounded-3xl p-5 sm:p-6">
        <div className="flex items-center gap-2 mb-4">
          <Trophy className="w-5 h-5 text-amber-500" />
          <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
            {t.dashboard.badgesTitle}
          </h2>
          <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300">
            {gamification.badges.length}/{BADGES.length}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {BADGES.map((b) => {
            const unlocked = gamification.badges.includes(b.id);
            return (
              <div
                key={b.id}
                className={`rounded-2xl p-3.5 text-center border transition ${
                  unlocked
                    ? 'bg-gradient-to-b from-amber-50 to-white dark:from-amber-950/40 dark:to-slate-900 border-amber-300/80 dark:border-amber-700/60 shadow-sm'
                    : 'bg-slate-50/80 dark:bg-slate-900/40 border-slate-200/70 dark:border-slate-800 opacity-60 grayscale'
                }`}
              >
                <div className="text-2xl mb-1.5">{b.icon}</div>
                <p className="text-xs font-extrabold text-slate-900 dark:text-white leading-tight">
                  {b[lang]}
                </p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">
                  {lang === 'ar' ? b.descAr : b.descEn}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
