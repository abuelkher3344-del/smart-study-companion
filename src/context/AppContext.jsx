import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { LEVELS, UI_TEXT } from '../i18n/translations';
import {
  INITIAL_SAVED_SUMMARIES,
  INITIAL_FLASHCARDS,
  INITIAL_TASKS,
  DAILY_VOCAB_BY_STAGE,
} from '../data/demoData';
import { DEFAULT_GEMINI_MODEL } from '../services/geminiService';

const STORAGE_KEYS = {
  LANG: 'ssc_lang',
  THEME: 'ssc_theme',
  STAGE: 'ssc_stage',
  NAME: 'ssc_student_name',
  API_KEY: 'ssc_gemini_api_key',
  MODEL: 'ssc_gemini_model',
  DEMO_MODE: 'ssc_demo_mode',
  GAMIFICATION: 'ssc_gamification',
  SUMMARIES: 'ssc_summaries',
  FLASHCARDS: 'ssc_flashcards',
  TASKS: 'ssc_tasks',
  LEARNED_WORDS: 'ssc_learned_words',
  TRANSLATIONS: 'ssc_translations',
  QUIZ_HISTORY: 'ssc_quiz_history',
};

function readLS(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function getTodayStr() {
  return new Date().toISOString().slice(0, 10);
}

const DEFAULT_GAMIFICATION = {
  xp: 40,
  streak: 1,
  lastActiveDate: getTodayStr(),
  dailyCompleted: 1,
  dailyDate: getTodayStr(),
  dailyGoal: 5,
  badges: [],
  stats: {
    summaries: 0,
    flashcardsMastered: 2,
    quizzes: 0,
    problemsSolved: 0,
    pomodoros: 0,
    languageActions: 0,
  },
};

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [lang, setLang] = useState(() => readLS(STORAGE_KEYS.LANG, 'ar'));
  const [theme, setTheme] = useState(() => readLS(STORAGE_KEYS.THEME, 'light'));
  const [stage, setStage] = useState(() => readLS(STORAGE_KEYS.STAGE, null));
  const [studentName, setStudentName] = useState(() => readLS(STORAGE_KEYS.NAME, ''));
  const [apiKey, setApiKey] = useState(() => localStorage.getItem(STORAGE_KEYS.API_KEY) || '');
  const [model, setModel] = useState(() => readLS(STORAGE_KEYS.MODEL, DEFAULT_GEMINI_MODEL));
  const [manualDemoMode, setManualDemoMode] = useState(() => readLS(STORAGE_KEYS.DEMO_MODE, false));

  const [activeTab, setActiveTab] = useState(() => {
    const hash = window.location.hash.replace('#', '').trim();
    const valid = ['dashboard', 'summarizer', 'flashcards', 'quiz', 'solver', 'pomodoro', 'language', 'settings'];
    return valid.includes(hash) ? hash : 'dashboard';
  });

  // Cross-tool draft text (e.g., send summarized lesson directly to Flashcards or Quiz)
  const [toolDraft, setToolDraft] = useState({ target: null, text: '' });

  // Offline persisted collections
  const [savedSummaries, setSavedSummaries] = useState(() => readLS(STORAGE_KEYS.SUMMARIES, INITIAL_SAVED_SUMMARIES));
  const [flashcards, setFlashcards] = useState(() => readLS(STORAGE_KEYS.FLASHCARDS, INITIAL_FLASHCARDS));
  const [studyTasks, setStudyTasks] = useState(() => readLS(STORAGE_KEYS.TASKS, INITIAL_TASKS));
  const [learnedWords, setLearnedWords] = useState(() => readLS(STORAGE_KEYS.LEARNED_WORDS, []));
  const [translationHistory, setTranslationHistory] = useState(() => readLS(STORAGE_KEYS.TRANSLATIONS, []));
  const [quizHistory, setQuizHistory] = useState(() => readLS(STORAGE_KEYS.QUIZ_HISTORY, []));
  const [gamification, setGamification] = useState(() => {
    const saved = readLS(STORAGE_KEYS.GAMIFICATION, DEFAULT_GAMIFICATION);
    const today = getTodayStr();
    let streak = saved.streak || 1;
    let dailyCompleted = saved.dailyDate === today ? saved.dailyCompleted || 0 : 0;
    if (saved.lastActiveDate && saved.lastActiveDate !== today) {
      const prev = new Date(saved.lastActiveDate);
      const curr = new Date(today);
      const diffDays = Math.round((curr - prev) / (1000 * 60 * 60 * 24));
      if (diffDays === 1) streak += 1;
      else if (diffDays > 1) streak = 1;
    }
    return {
      ...DEFAULT_GAMIFICATION,
      ...saved,
      streak,
      lastActiveDate: today,
      dailyCompleted,
      dailyDate: today,
    };
  });

  const [xpToast, setXpToast] = useState(null);
  const [isOnline, setIsOnline] = useState(() => (typeof navigator !== 'undefined' ? navigator.onLine : true));
  const [installPrompt, setInstallPrompt] = useState(null);
  const [isInstalled, setIsInstalled] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(display-mode: standalone)').matches : false
  );

  // Automatically enable Demo Mode if no API key is entered
  const effectiveDemoMode = !apiKey.trim() || manualDemoMode;

  // Apply RTL/LTR and Theme to <html>
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    localStorage.setItem(STORAGE_KEYS.LANG, JSON.stringify(lang));
  }, [lang]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem(STORAGE_KEYS.THEME, JSON.stringify(theme));
  }, [theme]);

  useEffect(() => {
    if (stage) localStorage.setItem(STORAGE_KEYS.STAGE, JSON.stringify(stage));
  }, [stage]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.NAME, JSON.stringify(studentName));
  }, [studentName]);

  useEffect(() => {
    if (apiKey) localStorage.setItem(STORAGE_KEYS.API_KEY, apiKey);
    else localStorage.removeItem(STORAGE_KEYS.API_KEY);
  }, [apiKey]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.MODEL, JSON.stringify(model));
  }, [model]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.DEMO_MODE, JSON.stringify(manualDemoMode));
  }, [manualDemoMode]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.GAMIFICATION, JSON.stringify(gamification));
  }, [gamification]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SUMMARIES, JSON.stringify(savedSummaries));
  }, [savedSummaries]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.FLASHCARDS, JSON.stringify(flashcards));
  }, [flashcards]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(studyTasks));
  }, [studyTasks]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.LEARNED_WORDS, JSON.stringify(learnedWords));
  }, [learnedWords]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.TRANSLATIONS, JSON.stringify(translationHistory));
  }, [translationHistory]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.QUIZ_HISTORY, JSON.stringify(quizHistory));
  }, [quizHistory]);

  // Sync URL hash for PWA shortcuts & browser back button
  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '').trim();
      const valid = ['dashboard', 'summarizer', 'flashcards', 'quiz', 'solver', 'pomodoro', 'language', 'settings'];
      if (valid.includes(hash)) setActiveTab(hash);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = useCallback((tab) => {
    setActiveTab(tab);
    window.location.hash = tab;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Online / Offline & PWA Install listener
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    const handleInstallPrompt = (e) => {
      e.preventDefault();
      setInstallPrompt(e);
    };
    const handleAppInstalled = () => {
      setInstallPrompt(null);
      setIsInstalled(true);
    };
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    window.addEventListener('beforeinstallprompt', handleInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('beforeinstallprompt', handleInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const triggerInstall = useCallback(async () => {
    if (!installPrompt) return false;
    installPrompt.prompt();
    const choice = await installPrompt.userChoice;
    if (choice.outcome === 'accepted') {
      setInstallPrompt(null);
      return true;
    }
    return false;
  }, [installPrompt]);

  const awardXP = useCallback((amount, reason, badgeId = null, statKey = null) => {
    setGamification((prev) => {
      const today = getTodayStr();
      const nextXp = (prev.xp || 0) + amount;
      const nextDaily = prev.dailyDate === today ? (prev.dailyCompleted || 0) + 1 : 1;
      const badges = new Set(prev.badges || []);
      if (badgeId) badges.add(badgeId);
      const nextStats = { ...(prev.stats || {}) };
      if (statKey) nextStats[statKey] = (nextStats[statKey] || 0) + 1;
      return {
        ...prev,
        xp: nextXp,
        dailyCompleted: nextDaily,
        dailyDate: today,
        lastActiveDate: today,
        badges: Array.from(badges),
        stats: nextStats,
      };
    });
    setXpToast({ id: Date.now(), amount, reason });
  }, []);

  useEffect(() => {
    if (!xpToast) return;
    const t = setTimeout(() => setXpToast(null), 3200);
    return () => clearTimeout(t);
  }, [xpToast]);

  const levelInfo = useMemo(() => {
    const xp = gamification.xp || 0;
    let current = LEVELS[0];
    let next = LEVELS[1];
    for (let i = 0; i < LEVELS.length; i++) {
      if (xp >= LEVELS[i].minXp) {
        current = LEVELS[i];
        next = LEVELS[i + 1] || null;
      }
    }
    const progressPct = next
      ? Math.min(100, Math.round(((xp - current.minXp) / (next.minXp - current.minXp)) * 100))
      : 100;
    const xpToNext = next ? Math.max(0, next.minXp - xp) : 0;
    return { current, next, progressPct, xpToNext };
  }, [gamification.xp]);

  const transferLessonToTool = useCallback(
    (targetTab, content) => {
      setToolDraft({ target: targetTab, text: content });
      navigateTo(targetTab);
    },
    [navigateTo]
  );

  const clearToolDraft = useCallback(() => {
    setToolDraft({ target: null, text: '' });
  }, []);

  const resetAllData = useCallback(() => {
    setSavedSummaries(INITIAL_SAVED_SUMMARIES);
    setFlashcards(INITIAL_FLASHCARDS);
    setStudyTasks(INITIAL_TASKS);
    setLearnedWords([]);
    setTranslationHistory([]);
    setQuizHistory([]);
    setGamification(DEFAULT_GAMIFICATION);
  }, []);

  const t = UI_TEXT[lang] || UI_TEXT.ar;
  const stageVocab = DAILY_VOCAB_BY_STAGE[stage || 'middle'] || DAILY_VOCAB_BY_STAGE.middle;

  const value = {
    lang,
    setLang,
    t,
    theme,
    setTheme,
    toggleTheme: () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark')),
    toggleLang: () => setLang((prev) => (prev === 'ar' ? 'en' : 'ar')),
    stage,
    setStage,
    studentName,
    setStudentName,
    apiKey,
    setApiKey,
    model,
    setModel,
    manualDemoMode,
    setManualDemoMode,
    effectiveDemoMode,
    activeTab,
    navigateTo,
    toolDraft,
    transferLessonToTool,
    clearToolDraft,
    savedSummaries,
    setSavedSummaries,
    flashcards,
    setFlashcards,
    studyTasks,
    setStudyTasks,
    learnedWords,
    setLearnedWords,
    translationHistory,
    setTranslationHistory,
    quizHistory,
    setQuizHistory,
    stageVocab,
    gamification,
    levelInfo,
    awardXP,
    xpToast,
    isOnline,
    canInstall: Boolean(installPrompt) && !isInstalled,
    isInstalled,
    triggerInstall,
    resetAllData,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
