import React, { useState, useEffect, useMemo } from 'react';
import {
  Layers,
  Sparkles,
  Plus,
  RotateCw,
  CheckCircle2,
  RefreshCw,
  Shuffle,
  ChevronLeft,
  ChevronRight,
  Trash2,
  Loader2,
  Lightbulb,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { generateSmartFlashcards } from '../services/geminiService';

export default function SmartFlashcards() {
  const {
    lang,
    stage,
    apiKey,
    model,
    effectiveDemoMode,
    flashcards,
    setFlashcards,
    awardXP,
    toolDraft,
    clearToolDraft,
  } = useApp();

  const [topicInput, setTopicInput] = useState('');
  const [generating, setGenerating] = useState(false);
  const [filter, setFilter] = useState('all'); // all | review | mastered
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [showManualForm, setShowManualForm] = useState(false);
  const [manualCard, setManualCard] = useState({ deck: '', front: '', back: '', hint: '' });

  // Auto-fill if redirected from Summarizer
  useEffect(() => {
    if (toolDraft?.target === 'flashcards' && toolDraft.text) {
      setTopicInput(toolDraft.text);
      clearToolDraft();
    }
  }, [toolDraft, clearToolDraft]);

  const filteredCards = useMemo(() => {
    if (filter === 'review') return flashcards.filter((c) => c.status !== 'mastered');
    if (filter === 'mastered') return flashcards.filter((c) => c.status === 'mastered');
    return flashcards;
  }, [flashcards, filter]);

  const safeIdx = filteredCards.length ? Math.min(currentIdx, filteredCards.length - 1) : 0;
  const activeCard = filteredCards[safeIdx] || null;
  const masteredCount = flashcards.filter((c) => c.status === 'mastered').length;
  const progressPct = flashcards.length ? Math.round((masteredCount / flashcards.length) * 100) : 0;

  const handleGenerate = async () => {
    if (!topicInput.trim()) return;
    setGenerating(true);
    try {
      const res = await generateSmartFlashcards({
        apiKey,
        model,
        demoMode: effectiveDemoMode,
        stage: stage || 'middle',
        lang,
        topic: topicInput,
        count: 5,
      });
      setFlashcards((prev) => [...res.data, ...prev]);
      setFilter('all');
      setCurrentIdx(0);
      setIsFlipped(false);
      setShowHint(false);
      setTopicInput('');
      awardXP(25, lang === 'ar' ? 'توليد بطاقات استذكار ذكية!' : 'Generated AI Flashcards!');
    } finally {
      setGenerating(false);
    }
  };

  const handleAddManual = (e) => {
    e.preventDefault();
    if (!manualCard.front.trim() || !manualCard.back.trim()) return;
    const newCard = {
      id: `manual-${Date.now()}`,
      deck: manualCard.deck.trim() || (lang === 'ar' ? 'بطاقاتي' : 'My Deck'),
      front: manualCard.front.trim(),
      back: manualCard.back.trim(),
      hint: manualCard.hint.trim(),
      status: 'review',
    };
    setFlashcards((prev) => [newCard, ...prev]);
    setManualCard({ deck: '', front: '', back: '', hint: '' });
    setShowManualForm(false);
    setCurrentIdx(0);
    setIsFlipped(false);
  };

  const handleClassify = (status) => {
    if (!activeCard) return;
    const wasMastered = activeCard.status === 'mastered';
    setFlashcards((prev) => prev.map((c) => (c.id === activeCard.id ? { ...c, status } : c)));
    if (status === 'mastered' && !wasMastered) {
      const nextMasteredTotal = masteredCount + 1;
      awardXP(
        10,
        lang === 'ar' ? 'أتقنت بطاقة جديدة!' : 'Flashcard mastered!',
        nextMasteredTotal >= 5 ? 'flashcard_hero' : null,
        'flashcardsMastered'
      );
    }
    setIsFlipped(false);
    setShowHint(false);
    if (safeIdx < filteredCards.length - 1) {
      setCurrentIdx((i) => i + 1);
    }
  };

  const handleShuffle = () => {
    setFlashcards((prev) => [...prev].sort(() => Math.random() - 0.5));
    setCurrentIdx(0);
    setIsFlipped(false);
    setShowHint(false);
  };

  const handleDeleteCard = (id) => {
    setFlashcards((prev) => prev.filter((c) => c.id !== id));
    setIsFlipped(false);
  };

  const goPrev = () => {
    setIsFlipped(false);
    setShowHint(false);
    setCurrentIdx((i) => (i > 0 ? i - 1 : Math.max(0, filteredCards.length - 1)));
  };

  const goNext = () => {
    setIsFlipped(false);
    setShowHint(false);
    setCurrentIdx((i) => (i < filteredCards.length - 1 ? i + 1 : 0));
  };

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
            <span className="w-10 h-10 rounded-2xl bg-gradient-to-br from-sky-500 to-cyan-600 text-white flex items-center justify-center shadow-md">
              <Layers className="w-5 h-5" />
            </span>
            {lang === 'ar' ? 'بطاقات الاستذكار الذكية' : 'Smart 3D Flashcards'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            {lang === 'ar'
              ? 'اقلب البطاقة لاختبار ذاكرتك وصنّفها (حفظتها / أحتاج مراجعتها) — محفوظة بالكامل للعمل بدون إنترنت.'
              : 'Flip cards for active recall, track mastery status, and review completely offline.'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowManualForm((s) => !s)}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-extrabold hover:opacity-90 transition self-start"
        >
          <Plus className="w-4 h-4" />
          {lang === 'ar' ? 'إضافة بطاقة يدوياً' : 'Add Custom Card'}
        </button>
      </div>

      {/* AI Generator Bar */}
      <div className="glass-card rounded-3xl p-4 sm:p-5 space-y-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={topicInput}
            onChange={(e) => setTopicInput(e.target.value)}
            placeholder={
              lang === 'ar'
                ? 'اكتب موضوع الدرس (مثل: الجهاز التنفسي، الحروب الصليبية، أزمنة اللغة الإنجليزية)...'
                : 'Enter any topic or paste notes (e.g., Cell Biology, World War II, English Tenses)...'
            }
            className="flex-1 px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
          <button
            type="button"
            disabled={generating || !topicInput.trim()}
            onClick={handleGenerate}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:brightness-110 disabled:opacity-50 text-white font-extrabold text-sm shadow-md transition"
          >
            {generating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            <span>{lang === 'ar' ? 'ولّد 5 بطاقات ذكية' : 'Generate 5 Cards'}</span>
          </button>
        </div>

        {/* Manual Creation Panel */}
        {showManualForm && (
          <form
            onSubmit={handleAddManual}
            className="pt-3 mt-3 border-t border-slate-100 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-3 animate-pop-in"
          >
            <input
              type="text"
              placeholder={lang === 'ar' ? 'المادة / المجموعة (مثال: الكيمياء)' : 'Deck / Subject'}
              value={manualCard.deck}
              onChange={(e) => setManualCard({ ...manualCard, deck: e.target.value })}
              className="px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs"
            />
            <input
              type="text"
              placeholder={lang === 'ar' ? 'تلميح اختياري' : 'Optional Hint'}
              value={manualCard.hint}
              onChange={(e) => setManualCard({ ...manualCard, hint: e.target.value })}
              className="px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs"
            />
            <input
              type="text"
              required
              placeholder={lang === 'ar' ? 'السؤال (وجه البطاقة)' : 'Front Question'}
              value={manualCard.front}
              onChange={(e) => setManualCard({ ...manualCard, front: e.target.value })}
              className="px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs"
            />
            <input
              type="text"
              required
              placeholder={lang === 'ar' ? 'الإجابة (خلف البطاقة)' : 'Back Answer'}
              value={manualCard.back}
              onChange={(e) => setManualCard({ ...manualCard, back: e.target.value })}
              className="px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs"
            />
            <div className="sm:col-span-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowManualForm(false)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-500"
              >
                {lang === 'ar' ? 'إلغاء' : 'Cancel'}
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-indigo-600 text-white text-xs font-extrabold"
              >
                {lang === 'ar' ? 'حفظ البطاقة' : 'Save Card'}
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Progress & Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: 'all', ar: `الكل (${flashcards.length})`, en: `All (${flashcards.length})` },
            {
              id: 'review',
              ar: `أحتاج مراجعتها (${flashcards.length - masteredCount})`,
              en: `Needs Review (${flashcards.length - masteredCount})`,
            },
            { id: 'mastered', ar: `حفظتها (${masteredCount})`, en: `Mastered (${masteredCount})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setFilter(tab.id);
                setCurrentIdx(0);
                setIsFlipped(false);
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition ${
                filter === tab.id
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {tab[lang]}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 min-w-[140px]">
            <div className="flex-1 h-2.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-teal-500 transition-all duration-500"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <span className="text-xs font-black text-emerald-600 dark:text-emerald-400">
              {progressPct}%
            </span>
          </div>
          <button
            type="button"
            onClick={handleShuffle}
            className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-400 transition"
            title={lang === 'ar' ? 'خلط البطاقات' : 'Shuffle'}
          >
            <Shuffle className="w-4 h-4 text-indigo-500" />
          </button>
        </div>
      </div>

      {/* 3D Interactive Flashcard Stage */}
      {activeCard ? (
        <div className="max-w-2xl mx-auto space-y-5">
          <div
            onClick={() => setIsFlipped((f) => !f)}
            className="perspective-1000 cursor-pointer select-none"
          >
            <div
              className={`relative w-full min-h-[290px] sm:min-h-[320px] transition-transform duration-500 transform-style-3d ${
                isFlipped ? 'rotate-y-180' : ''
              }`}
            >
              {/* Front Side (Question) */}
              <div className="absolute inset-0 backface-hidden rounded-3xl bg-white dark:bg-slate-900 border-2 border-indigo-200/80 dark:border-indigo-800/70 shadow-xl p-6 sm:p-8 flex flex-col justify-between">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-xs font-extrabold">
                    {activeCard.deck}
                  </span>
                  <span
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                      activeCard.status === 'mastered'
                        ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300'
                        : 'bg-amber-100 text-amber-700 dark:bg-amber-950/70 dark:text-amber-300'
                    }`}
                  >
                    {activeCard.status === 'mastered'
                      ? lang === 'ar'
                        ? '✅ محفوظة'
                        : '✅ Mastered'
                      : lang === 'ar'
                      ? '🔄 قيد المراجعة'
                      : '🔄 Reviewing'}
                  </span>
                </div>

                <div className="text-center my-auto py-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    {lang === 'ar' ? 'السؤال' : 'QUESTION'}
                  </p>
                  <h2 className="text-lg sm:text-2xl font-black text-slate-900 dark:text-white leading-relaxed">
                    {activeCard.front}
                  </h2>
                  {showHint && activeCard.hint && (
                    <p className="mt-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 text-xs font-bold">
                      <Lightbulb className="w-3.5 h-3.5" />
                      {activeCard.hint}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between text-xs text-slate-400">
                  {activeCard.hint ? (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowHint((h) => !h);
                      }}
                      className="text-amber-600 dark:text-amber-400 font-bold hover:underline"
                    >
                      {showHint
                        ? lang === 'ar'
                          ? 'إخفاء التلميح'
                          : 'Hide Hint'
                        : lang === 'ar'
                        ? '💡 إظهار تلميح'
                        : '💡 Show Hint'}
                    </button>
                  ) : (
                    <span />
                  )}
                  <span className="inline-flex items-center gap-1 font-bold text-indigo-500">
                    <RotateCw className="w-3.5 h-3.5" />
                    {lang === 'ar' ? 'اضغط لقلب البطاقة' : 'Tap to Flip'}
                  </span>
                </div>
              </div>

              {/* Back Side (Answer) */}
              <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-sky-600 text-white shadow-xl p-6 sm:p-8 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-white/20 text-xs font-extrabold">
                    {lang === 'ar' ? 'الإجابة النموذجية' : 'ANSWER'}
                  </span>
                  <span className="text-xs font-bold text-indigo-100">
                    {safeIdx + 1} / {filteredCards.length}
                  </span>
                </div>

                <div className="text-center my-auto py-4">
                  <p className="text-lg sm:text-xl font-extrabold leading-relaxed">
                    {activeCard.back}
                  </p>
                </div>

                <div className="text-center text-xs text-indigo-100 font-semibold">
                  {lang === 'ar'
                    ? 'قيّم حفظك للبطاقة بالأزرار بالأسفل 👇'
                    : 'Rate your recall using the buttons below 👇'}
                </div>
              </div>
            </div>
          </div>

          {/* Classification & Navigation Controls */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                className="p-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-400 transition"
                aria-label="Previous card"
              >
                {lang === 'ar' ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
              </button>
              <span className="text-xs font-black px-3 text-slate-600 dark:text-slate-300">
                {safeIdx + 1} / {filteredCards.length}
              </span>
              <button
                type="button"
                onClick={goNext}
                className="p-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-400 transition"
                aria-label="Next card"
              >
                {lang === 'ar' ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
              </button>
            </div>

            <div className="flex items-center gap-2.5 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => handleClassify('review')}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-amber-100 dark:bg-amber-950/60 hover:bg-amber-200 text-amber-800 dark:text-amber-300 font-extrabold text-xs sm:text-sm transition"
              >
                <RefreshCw className="w-4 h-4" />
                <span>{lang === 'ar' ? 'أحتاج مراجعتها' : 'Needs Review'}</span>
              </button>
              <button
                type="button"
                onClick={() => handleClassify('mastered')}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-xs sm:text-sm shadow-md shadow-emerald-500/25 transition"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{lang === 'ar' ? 'حفظتها!' : 'Mastered!'}</span>
              </button>
              <button
                type="button"
                onClick={() => handleDeleteCard(activeCard.id)}
                className="p-3 rounded-2xl bg-rose-50 dark:bg-rose-950/40 text-rose-500 hover:bg-rose-100 transition"
                title={lang === 'ar' ? 'حذف البطاقة' : 'Delete Card'}
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="glass-card rounded-3xl p-10 text-center space-y-2">
          <p className="text-3xl">🎉</p>
          <p className="font-extrabold text-slate-800 dark:text-white">
            {lang === 'ar' ? 'لا توجد بطاقات في هذا التصنيف حالياً!' : 'No cards in this filter yet!'}
          </p>
          <button
            type="button"
            onClick={() => setFilter('all')}
            className="text-xs font-extrabold text-indigo-600 dark:text-indigo-400 underline"
          >
            {lang === 'ar' ? 'عرض جميع البطاقات' : 'Show all cards'}
          </button>
        </div>
      )}
    </div>
  );
}
