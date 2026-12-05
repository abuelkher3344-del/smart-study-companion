import React, { useState } from 'react';
import {
  Home,
  FileText,
  Layers,
  CheckSquare,
  Calculator,
  Timer,
  Languages,
  Settings,
  Sun,
  Moon,
  Globe,
  Flame,
  Sparkles,
  WifiOff,
  Download,
  Menu,
  X,
  ChevronDown,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { STAGES } from '../i18n/translations';

const NAV_ITEMS = [
  { id: 'dashboard', icon: Home },
  { id: 'summarizer', icon: FileText },
  { id: 'flashcards', icon: Layers },
  { id: 'quiz', icon: CheckSquare },
  { id: 'solver', icon: Calculator },
  { id: 'pomodoro', icon: Timer },
  { id: 'language', icon: Languages },
  { id: 'settings', icon: Settings },
];

const MOBILE_NAV = ['dashboard', 'summarizer', 'flashcards', 'pomodoro', 'language'];

export default function Layout({ children }) {
  const {
    lang,
    toggleLang,
    t,
    theme,
    toggleTheme,
    stage,
    setStage,
    effectiveDemoMode,
    activeTab,
    navigateTo,
    gamification,
    levelInfo,
    xpToast,
    isOnline,
    canInstall,
    triggerInstall,
  } = useApp();

  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [stageMenuOpen, setStageMenuOpen] = useState(false);

  const currentStage = STAGES[stage || 'middle'];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-68 xl:w-72 shrink-0 border-e border-slate-200/80 dark:border-slate-800/90 bg-white/95 dark:bg-slate-900/95 sticky top-0 h-screen">
        {/* Brand Header */}
        <div className="p-5 flex items-center gap-3 border-b border-slate-100 dark:border-slate-800">
          <img
            src="./icons/icon-96x96.png"
            alt={t.appName}
            className="w-11 h-11 rounded-2xl shadow-md ring-2 ring-indigo-500/20"
          />
          <div className="min-w-0">
            <h1 className="font-black text-base text-slate-900 dark:text-white truncate">
              {t.appName}
            </h1>
            <p className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 truncate">
              {t.appSubtitle}
            </p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 overflow-y-auto p-3.5 space-y-1.5">
          {NAV_ITEMS.map(({ id, icon: Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                onClick={() => navigateTo(id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold transition-all ${
                  active
                    ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-500/25'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80'
                }`}
              >
                <Icon className={`w-5 h-5 shrink-0 ${active ? 'text-white' : 'text-indigo-500 dark:text-indigo-400'}`} />
                <span className="truncate">{t.nav[id]}</span>
              </button>
            );
          })}
        </nav>

        {/* Mini Gamification Card in Sidebar */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-800">
          <div className="p-3.5 rounded-2xl bg-gradient-to-br from-indigo-50 to-sky-50 dark:from-indigo-950/60 dark:to-slate-800/70 border border-indigo-100 dark:border-indigo-900/50">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-extrabold text-indigo-700 dark:text-indigo-300 flex items-center gap-1.5">
                <span>{levelInfo.current.icon}</span>
                {levelInfo.current[lang]}
              </span>
              <span className="text-xs font-black text-amber-600 dark:text-amber-400">
                {gamification.xp} XP
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-white/80 dark:bg-slate-900 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-sky-400 transition-all duration-500"
                style={{ width: `${levelInfo.progressPct}%` }}
              />
            </div>
            <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
              <span>
                {t.status.level} {levelInfo.current.level}
              </span>
              <span className="inline-flex items-center gap-1 text-orange-500 font-bold">
                <Flame className="w-3.5 h-3.5" />
                {lang === 'ar'
                  ? gamification.streak === 1
                    ? 'يوم واحد'
                    : gamification.streak === 2
                    ? 'يومان متتاليان'
                    : `${gamification.streak} ${t.status.streak}`
                  : `${gamification.streak} ${t.status.streak}`}
              </span>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileDrawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            onClick={() => setMobileDrawerOpen(false)}
          />
          <div className="relative z-10 w-72 max-w-[82vw] bg-white dark:bg-slate-900 h-full shadow-2xl flex flex-col p-4 animate-pop-in">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2.5">
                <img src="./icons/icon-96x96.png" alt={t.appName} className="w-9 h-9 rounded-xl" />
                <span className="font-black text-sm">{t.appName}</span>
              </div>
              <button
                onClick={() => setMobileDrawerOpen(false)}
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto py-3 space-y-1">
              {NAV_ITEMS.map(({ id, icon: Icon }) => {
                const active = activeTab === id;
                return (
                  <button
                    key={id}
                    onClick={() => {
                      navigateTo(id);
                      setMobileDrawerOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold transition ${
                      active
                        ? 'bg-indigo-600 text-white shadow-md'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{t.nav[id]}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col min-h-screen">
        {/* Offline Banner */}
        {!isOnline && (
          <div className="bg-amber-500 text-slate-950 text-xs font-bold py-2 px-4 flex items-center justify-center gap-2">
            <WifiOff className="w-4 h-4 shrink-0" />
            <span>{t.status.offline}</span>
          </div>
        )}

        {/* Top Header */}
        <header className="sticky top-0 z-30 bg-white/85 dark:bg-slate-900/85 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80 px-3.5 sm:px-6 py-3">
          <div className="max-w-6xl mx-auto flex items-center justify-between gap-2">
            {/* Left / Start: Mobile menu + Stage Selector */}
            <div className="flex items-center gap-2 min-w-0">
              <button
                onClick={() => setMobileDrawerOpen(true)}
                aria-label="Open Menu"
                className="lg:hidden p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
              >
                <Menu className="w-5 h-5" />
              </button>

              {/* Stage Quick Switcher */}
              <div className="relative">
                <button
                  onClick={() => setStageMenuOpen((o) => !o)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold transition ${currentStage.badgeBg} hover:brightness-95`}
                >
                  <span>{currentStage.icon}</span>
                  <span className="truncate max-w-[110px] sm:max-w-none">{currentStage[lang].short}</span>
                  <ChevronDown className="w-3.5 h-3.5 opacity-75" />
                </button>
                {stageMenuOpen && (
                  <>
                    <div className="fixed inset-0 z-30" onClick={() => setStageMenuOpen(false)} />
                    <div className="absolute start-0 mt-2 w-60 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl p-2 z-40 animate-pop-in">
                      {Object.values(STAGES).map((st) => (
                        <button
                          key={st.id}
                          onClick={() => {
                            setStage(st.id);
                            setStageMenuOpen(false);
                          }}
                          className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-bold text-start transition ${
                            stage === st.id
                              ? 'bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300'
                              : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          <span className="text-base">{st.icon}</span>
                          <span>{st[lang].name}</span>
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* AI Mode Badge */}
              <button
                onClick={() => navigateTo('settings')}
                className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                  effectiveDemoMode
                    ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800/60'
                    : 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/60'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{effectiveDemoMode ? t.status.demoActive : t.status.liveActive}</span>
              </button>
            </div>

            {/* Right / End: XP, Install, Language, Theme */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              {canInstall && (
                <button
                  onClick={triggerInstall}
                  className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm transition"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{t.status.installApp}</span>
                </button>
              )}

              <div className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 text-xs font-extrabold">
                <span>⚡</span>
                <span>{gamification.xp}</span>
              </div>

              <button
                onClick={toggleLang}
                title="Switch Language"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 text-xs font-extrabold text-slate-700 dark:text-slate-200 transition"
              >
                <Globe className="w-3.5 h-3.5 text-indigo-500" />
                <span>{lang === 'ar' ? 'EN' : 'ع'}</span>
              </button>

              <button
                onClick={toggleTheme}
                aria-label="Toggle Dark Mode"
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 text-slate-700 dark:text-slate-200 transition"
              >
                {theme === 'dark' ? (
                  <Sun className="w-4 h-4 text-amber-400" />
                ) : (
                  <Moon className="w-4 h-4 text-indigo-600" />
                )}
              </button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 w-full max-w-6xl mx-auto px-3.5 sm:px-6 py-5 pb-24 lg:pb-10">
          {children}
        </main>

        {/* Mobile Bottom Navigation */}
        <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200/80 dark:border-slate-800 px-2 pt-2 pb-safe">
          <div className="flex items-center justify-around max-w-md mx-auto">
            {MOBILE_NAV.map((id) => {
              const item = NAV_ITEMS.find((n) => n.id === id);
              const Icon = item.icon;
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  onClick={() => navigateTo(id)}
                  className={`flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-xl transition ${
                    active
                      ? 'text-indigo-600 dark:text-indigo-400 font-extrabold'
                      : 'text-slate-500 dark:text-slate-400 font-medium'
                  }`}
                >
                  <div
                    className={`p-1.5 rounded-xl transition ${
                      active ? 'bg-indigo-100 dark:bg-indigo-950/80' : ''
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] leading-tight whitespace-nowrap">
                    {t.mobileNav?.[id] || t.nav[id]}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>
      </div>

      {/* Floating XP Celebration Toast */}
      {xpToast && (
        <div className="fixed bottom-20 lg:bottom-6 end-4 z-50 animate-slide-up">
          <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 via-violet-600 to-sky-500 text-white shadow-xl shadow-indigo-500/30">
            <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center font-black text-sm">
              +{xpToast.amount}
            </div>
            <div>
              <p className="text-xs font-black">XP {lang === 'ar' ? 'جديدة!' : 'Earned!'}</p>
              <p className="text-[11px] text-indigo-100">{xpToast.reason}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
