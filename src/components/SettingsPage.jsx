import React, { useState } from 'react';
import {
  Settings,
  KeyRound,
  Eye,
  EyeOff,
  CheckCircle2,
  XCircle,
  Sparkles,
  ExternalLink,
  Trash2,
  Download,
  Smartphone,
  ShieldCheck,
  Loader2,
  Globe,
  Moon,
  Sun,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { STAGES } from '../i18n/translations';
import { GEMINI_MODELS, testGeminiConnection } from '../services/geminiService';

export default function SettingsPage() {
  const {
    lang,
    toggleLang,
    theme,
    toggleTheme,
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
    savedSummaries,
    flashcards,
    studyTasks,
    canInstall,
    isInstalled,
    triggerInstall,
    resetAllData,
  } = useApp();

  const [keyInput, setKeyInput] = useState(apiKey);
  const [showKey, setShowKey] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState(null);

  const handleSaveKey = (e) => {
    e.preventDefault();
    const cleaned = keyInput.trim();
    setApiKey(cleaned);
    if (cleaned) setManualDemoMode(false);
    setSavedNotice(true);
    setTestResult(null);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  const handleClearKey = () => {
    setKeyInput('');
    setApiKey('');
    setTestResult(null);
  };

  const handleTestKey = async () => {
    const candidate = keyInput.trim() || apiKey.trim();
    if (!candidate) return;
    setTesting(true);
    setTestResult(null);
    try {
      const res = await testGeminiConnection(candidate, model);
      setTestResult(res);
    } finally {
      setTesting(false);
    }
  };

  const handleExportBackup = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      app: 'Smart Study Companion',
      stage,
      studentName,
      savedSummaries,
      flashcards,
      studyTasks,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `smart-study-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-slide-up">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
          <span className="w-10 h-10 rounded-2xl bg-gradient-to-br from-slate-700 to-indigo-600 text-white flex items-center justify-center shadow-md">
            <Settings className="w-5 h-5" />
          </span>
          {lang === 'ar' ? 'الإعدادات والذكاء الاصطناعي (Gemini AI)' : 'Settings & Gemini AI Configuration'}
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          {lang === 'ar'
            ? 'أضف مفتاح Gemini API Key بأمان داخل متصفحك أو استمر بالوضع التجريبي الذكي، وتحكم في مرحلتك الدراسية والمظهر.'
            : 'Store your Gemini API Key securely in localStorage or stay in Smart Demo Mode, and customize your study profile.'}
        </p>
      </div>

      {/* Gemini API Key Section */}
      <section className="glass-card rounded-3xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <KeyRound className="w-5 h-5 text-indigo-500" />
            <h2 className="text-lg font-black text-slate-900 dark:text-white">
              {lang === 'ar' ? 'إعداد Gemini API Key' : 'Gemini API Key Setup'}
            </h2>
          </div>
          <span
            className={`px-3 py-1 rounded-full text-xs font-extrabold ${
              effectiveDemoMode
                ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
            }`}
          >
            {effectiveDemoMode
              ? lang === 'ar'
                ? '✨ وضع التجربة الذكي نشط'
                : '✨ Smart Demo Mode Active'
              : lang === 'ar'
              ? '🟢 Gemini AI الحي مفعل'
              : '🟢 Live Gemini AI Enabled'}
          </span>
        </div>

        <form onSubmit={handleSaveKey} className="space-y-4">
          <div>
            <label className="block text-xs font-extrabold text-slate-700 dark:text-slate-300 mb-2">
              {lang === 'ar'
                ? 'مفتاح Gemini API Key (يُحفظ محلياً في متصفحك فقط)'
                : 'Gemini API Key (Saved locally in your browser only)'}
            </label>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <div dir="ltr" className="relative flex-1">
                <input
                  type={showKey ? 'text' : 'password'}
                  dir="ltr"
                  value={keyInput}
                  onChange={(e) => setKeyInput(e.target.value)}
                  placeholder="AIzaSy..."
                  className="w-full pl-4 pr-11 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <button
                  type="button"
                  onClick={() => setShowKey((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-indigo-500"
                  aria-label="Show or hide API key"
                >
                  {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              <button
                type="submit"
                className="px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-sm shadow-sm transition"
              >
                {lang === 'ar' ? 'حفظ المفتاح' : 'Save Key'}
              </button>
              <button
                type="button"
                disabled={testing || (!keyInput.trim() && !apiKey.trim())}
                onClick={handleTestKey}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 text-slate-800 dark:text-slate-200 font-extrabold text-xs disabled:opacity-50 transition"
              >
                {testing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4 text-indigo-500" />}
                <span>{lang === 'ar' ? 'اختبار الاتصال' : 'Test Key'}</span>
              </button>
              {apiKey && (
                <button
                  type="button"
                  onClick={handleClearKey}
                  className="p-3 rounded-2xl bg-rose-50 dark:bg-rose-950/50 text-rose-600 hover:bg-rose-100 transition"
                  title={lang === 'ar' ? 'حذف المفتاح' : 'Remove Key'}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {savedNotice && (
            <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              {lang === 'ar' ? 'تم حفظ المفتاح بأمان في المتصفح!' : 'API Key saved securely in localStorage!'}
            </p>
          )}

          {testResult && (
            <div
              className={`p-3 rounded-2xl text-xs font-bold flex items-center gap-2 ${
                testResult.ok
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                  : 'bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800'
              }`}
            >
              {testResult.ok ? <CheckCircle2 className="w-4 h-4 shrink-0" /> : <XCircle className="w-4 h-4 shrink-0" />}
              <span>{testResult.message}</span>
            </div>
          )}

          {/* Model Selector */}
          <div>
            <label className="block text-xs font-extrabold text-slate-700 dark:text-slate-300 mb-2">
              {lang === 'ar' ? 'نموذج Gemini الذكي المستخدم' : 'Selected Gemini Model'}
            </label>
            <select
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold"
            >
              {GEMINI_MODELS.map((m) => (
                <option key={m.id} value={m.id}>
                  {lang === 'ar' ? m.labelAr : m.labelEn}
                </option>
              ))}
            </select>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1.5">
              {lang === 'ar'
                ? 'ملاحظة: يستخدم التطبيق أحدث نموذج Gemini 4 Hydrogen عبر مكتبة @google/genai الرسمية كبديل أسرع وأذكى عن نماذج gemini-2.5 القديمة.'
                : 'Note: Uses the latest Gemini 4 Hydrogen model via official @google/genai Interactions API (upgraded from legacy gemini-2.5-* models).'}
            </p>
          </div>

          {/* Demo Mode Toggle */}
          <div className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/70 dark:border-slate-700">
            <div>
              <p className="text-sm font-extrabold text-slate-900 dark:text-white">
                {lang === 'ar' ? 'الوضع التجريبي الذكي (Demo Mode)' : 'Smart Demo Mode'}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {lang === 'ar'
                  ? 'يعمل تلقائياً عند عدم وجود مفتاح API لتجربة جميع الأدوات فوراً بدون أخطاء أو تكلفة.'
                  : 'Activates automatically when no key is set so every tool works instantly without errors.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setManualDemoMode((d) => !d)}
              className={`relative w-12 h-7 rounded-full transition-colors shrink-0 ${
                effectiveDemoMode ? 'bg-amber-500' : 'bg-slate-300 dark:bg-slate-700'
              }`}
            >
              <span
                className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                  effectiveDemoMode ? 'start-6' : 'start-1'
                }`}
              />
            </button>
          </div>

          {/* Security & Get Key Link */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs">
            <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              {lang === 'ar'
                ? 'مفتاحك لا يُرسل لأي خادم وسيط — الاتصال مباشر بين جهازك و Google Gemini.'
                : 'Your key stays in localStorage — requests go directly from your device to Google Gemini.'}
            </span>
            <a
              href="https://aistudio.google.com/apikey"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-extrabold text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              <span>{lang === 'ar' ? 'احصل على مفتاح من Google AI Studio' : 'Get a Key from Google AI Studio'}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </form>
      </section>

      {/* Profile & Educational Stage */}
      <section className="glass-card rounded-3xl p-5 sm:p-6 space-y-4">
        <h2 className="text-lg font-black text-slate-900 dark:text-white">
          {lang === 'ar' ? '🎓 ملف الطالب والمرحلة الدراسية' : '🎓 Student Profile & Academic Stage'}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-extrabold text-slate-600 dark:text-slate-300 mb-1.5">
              {lang === 'ar' ? 'اسم الطالب' : 'Student Name'}
            </label>
            <input
              type="text"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              placeholder={lang === 'ar' ? 'اكتب اسمك...' : 'Your name...'}
              className="w-full px-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-extrabold text-slate-600 dark:text-slate-300 mb-1.5">
              {lang === 'ar' ? 'المرحلة الدراسية' : 'Educational Stage'}
            </label>
            <select
              value={stage || 'middle'}
              onChange={(e) => setStage(e.target.value)}
              className="w-full px-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold"
            >
              {Object.values(STAGES).map((st) => (
                <option key={st.id} value={st.id}>
                  {st.icon} {st[lang].name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Appearance, Language & PWA */}
      <section className="glass-card rounded-3xl p-5 sm:p-6 space-y-4">
        <h2 className="text-lg font-black text-slate-900 dark:text-white">
          {lang === 'ar' ? '🎨 المظهر واللغة وتطبيق الهاتف (PWA)' : '🎨 Appearance, Language & PWA'}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
          >
            <span className="text-sm font-extrabold flex items-center gap-2">
              {theme === 'dark' ? <Moon className="w-4 h-4 text-indigo-400" /> : <Sun className="w-4 h-4 text-amber-500" />}
              {lang === 'ar' ? 'المظهر الحالي' : 'Theme Mode'}
            </span>
            <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
              {theme === 'dark' ? (lang === 'ar' ? 'ليلي 🌙' : 'Dark 🌙') : lang === 'ar' ? 'نهاري ☀️' : 'Light ☀️'}
            </span>
          </button>

          <button
            type="button"
            onClick={toggleLang}
            className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
          >
            <span className="text-sm font-extrabold flex items-center gap-2">
              <Globe className="w-4 h-4 text-indigo-500" />
              {lang === 'ar' ? 'لغة الواجهة (RTL/LTR)' : 'App Language (RTL/LTR)'}
            </span>
            <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
              {lang === 'ar' ? 'العربية (RTL)' : 'English (LTR)'}
            </span>
          </button>
        </div>

        {/* PWA & Offline Backup */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-300">
            <Smartphone className="w-4 h-4 text-emerald-500" />
            <span>
              {isInstalled
                ? lang === 'ar'
                  ? 'التطبيق مثبّت كـ PWA على جهازك ✅'
                  : 'App is installed as PWA ✅'
                : lang === 'ar'
                ? 'جاهز للتثبيت كتطبيق هاتف (PWA / Google Play TWA)'
                : 'Ready to install as standalone PWA / TWA'}
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {canInstall && (
              <button
                type="button"
                onClick={triggerInstall}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-extrabold"
              >
                <Download className="w-3.5 h-3.5" />
                {lang === 'ar' ? 'تثبيت التطبيق' : 'Install App'}
              </button>
            )}
            <button
              type="button"
              onClick={handleExportBackup}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-extrabold text-slate-700 dark:text-slate-200"
            >
              <Download className="w-3.5 h-3.5" />
              {lang === 'ar' ? 'نسخ احتياطي (JSON)' : 'Export Backup'}
            </button>
            <button
              type="button"
              onClick={() => {
                if (
                  window.confirm(
                    lang === 'ar'
                      ? 'هل تريد إعادة ضبط البيانات التجريبية المحفوظة؟'
                      : 'Reset local saved study data to starter defaults?'
                  )
                ) {
                  resetAllData();
                }
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 text-xs font-extrabold"
            >
              <Trash2 className="w-3.5 h-3.5" />
              {lang === 'ar' ? 'إعادة ضبط البيانات' : 'Reset Data'}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
