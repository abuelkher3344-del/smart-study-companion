import React, { useState, useRef } from 'react';
import {
  FileText,
  Upload,
  Sparkles,
  Brain,
  Baby,
  GraduationCap,
  Bookmark,
  Trash2,
  Layers,
  CheckSquare,
  X,
  FileImage,
  Lightbulb,
  Loader2,
  Volume2,
  BookMarked,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { generateSmartSummary } from '../services/geminiService';
import { SAMPLE_LESSONS } from '../data/demoData';
import { speakText } from '../utils/audio';
import MindMapView from './MindMapView';

export default function SmartSummarizer() {
  const {
    lang,
    stage,
    apiKey,
    model,
    effectiveDemoMode,
    savedSummaries,
    setSavedSummaries,
    awardXP,
    transferLessonToTool,
  } = useApp();

  const [lessonText, setLessonText] = useState('');
  const [filePayload, setFilePayload] = useState(null);
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState('');
  const [activeSummary, setActiveSummary] = useState(() => savedSummaries[0] || null);
  const [resultTab, setResultTab] = useState('summary'); // summary | mindmap | explain
  const [explainStyle, setExplainStyle] = useState('eli5'); // eli5 | academic
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
    if (!validTypes.includes(file.type)) {
      setNotice(
        lang === 'ar'
          ? 'يرجى اختيار صورة (JPG/PNG/WEBP) أو ملف PDF فقط.'
          : 'Please upload an image (JPG/PNG/WEBP) or a PDF file.'
      );
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      setNotice(lang === 'ar' ? 'حجم الملف كبير جداً (الحد الأقصى 8MB).' : 'File is too large (max 8MB).');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || '');
      const base64 = dataUrl.split(',')[1] || '';
      setFilePayload({
        name: file.name,
        mimeType: file.type,
        base64,
        previewUrl: file.type.startsWith('image/') ? dataUrl : null,
      });
      setNotice('');
    };
    reader.readAsDataURL(file);
  };

  const handleGenerate = async () => {
    if (!lessonText.trim() && !filePayload) {
      setNotice(
        lang === 'ar'
          ? 'الصق نص الدرس أو ارفع صورة/ملف PDF للبدء.'
          : 'Paste lesson text or upload an image/PDF to begin.'
      );
      return;
    }
    setLoading(true);
    setNotice('');
    try {
      const res = await generateSmartSummary({
        apiKey,
        model,
        demoMode: effectiveDemoMode,
        stage: stage || 'middle',
        lang,
        text: lessonText,
        filePayload,
      });

      const entry = {
        ...res.data,
        id: `sum-${Date.now()}`,
        createdAt: new Date().toISOString(),
        stage: stage || 'middle',
        sourceText: lessonText || res.data.overview,
      };
      setActiveSummary(entry);
      setResultTab('summary');
      setSavedSummaries((prev) => [entry, ...prev].slice(0, 25));
      awardXP(30, lang === 'ar' ? 'تلخيص درس جديد!' : 'Lesson summarized!', 'first_summary', 'summaries');
      if (res.fallbackReason) {
        setNotice(
          lang === 'ar'
            ? `تعذر الاتصال الحي بـ Gemini (${res.fallbackReason}) — تم استخدام الوضع التجريبي الذكي تلقائياً.`
            : `Live Gemini call fell back to Smart Demo Mode (${res.fallbackReason}).`
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLoadSample = () => {
    const sample = SAMPLE_LESSONS[stage || 'middle'] || SAMPLE_LESSONS.middle;
    setLessonText(sample);
    setNotice('');
  };

  const handleDeleteSummary = (id) => {
    setSavedSummaries((prev) => {
      const next = prev.filter((s) => s.id !== id);
      if (activeSummary?.id === id) setActiveSummary(next[0] || null);
      return next;
    });
  };

  const lessonForTransfer = activeSummary
    ? `${activeSummary.title}\n${activeSummary.overview}\n${(activeSummary.keyPoints || []).join('\n')}`
    : '';

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
            <span className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white flex items-center justify-center shadow-md">
              <FileText className="w-5 h-5" />
            </span>
            {lang === 'ar' ? 'ماسح الدروس والملخصات الذكي' : 'Smart Lesson Summarizer'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            {lang === 'ar'
              ? 'ارفع صورة من الكتاب أو ملف PDF أو الصق النص لتحصل على ملخص منظم + خريطة ذهنية + شرح مبسط وأكاديمي.'
              : 'Upload a textbook photo, PDF, or paste lesson notes to generate key points, an interactive mind map, and ELI5/Academic explanations.'}
          </p>
        </div>
        <button
          type="button"
          onClick={handleLoadSample}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 text-xs font-extrabold hover:bg-indigo-100 dark:hover:bg-indigo-900/70 transition self-start"
        >
          <Sparkles className="w-4 h-4" />
          {lang === 'ar' ? 'جرّب درساً جاهزاً لمرحلتك' : 'Load Stage Sample Lesson'}
        </button>
      </div>

      {/* Input Card */}
      <div className="glass-card rounded-3xl p-5 sm:p-6 space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* File Upload Box */}
          <div className="lg:col-span-1">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*,application/pdf"
              onChange={handleFileChange}
              className="hidden"
            />
            {!filePayload ? (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full h-full min-h-[168px] rounded-2xl border-2 border-dashed border-indigo-300 dark:border-indigo-700/80 bg-indigo-50/40 dark:bg-indigo-950/30 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 p-5 flex flex-col items-center justify-center text-center gap-2 transition"
              >
                <div className="w-12 h-12 rounded-2xl bg-indigo-100 dark:bg-indigo-900/70 text-indigo-600 dark:text-indigo-300 flex items-center justify-center">
                  <Upload className="w-6 h-6" />
                </div>
                <p className="text-xs font-extrabold text-slate-800 dark:text-slate-100">
                  {lang === 'ar' ? 'ارفع صورة الكتاب أو ملف PDF' : 'Upload Book Photo or PDF'}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  JPG, PNG, WEBP, PDF (Max 8MB)
                </p>
              </button>
            ) : (
              <div className="relative h-full min-h-[168px] rounded-2xl border border-indigo-200 dark:border-indigo-800 bg-slate-50 dark:bg-slate-800/70 p-3 flex flex-col items-center justify-center gap-2 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setFilePayload(null)}
                  className="absolute top-2 end-2 p-1.5 rounded-xl bg-rose-500 text-white hover:bg-rose-600 shadow-sm"
                  aria-label="Remove file"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
                {filePayload.previewUrl ? (
                  <img
                    src={filePayload.previewUrl}
                    alt="Uploaded lesson"
                    className="max-h-32 rounded-xl object-contain"
                  />
                ) : (
                  <FileImage className="w-12 h-12 text-indigo-500" />
                )}
                <p className="text-xs font-bold text-slate-700 dark:text-slate-200 truncate max-w-full px-2">
                  {filePayload.name}
                </p>
              </div>
            )}
          </div>

          {/* Text Paste Box */}
          <div className="lg:col-span-2 flex flex-col">
            <textarea
              rows={6}
              value={lessonText}
              onChange={(e) => setLessonText(e.target.value)}
              placeholder={
                lang === 'ar'
                  ? 'الصق نص الدرس أو ملاحظات المحاضرة هنا، أو ارفع صورة من الكتاب المدرسي...'
                  : 'Paste your lesson text or lecture notes here, or upload a photo/PDF...'
              }
              className="flex-1 w-full rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 p-4 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
            />
          </div>
        </div>

        {notice && (
          <div className="px-4 py-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs font-bold text-amber-800 dark:text-amber-300">
            {notice}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {lang === 'ar'
              ? 'يُحفظ الملخص تلقائياً للعمل بدون إنترنت'
              : 'Summaries are automatically saved for offline reading'}
          </span>
          <button
            type="button"
            disabled={loading}
            onClick={handleGenerate}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 via-violet-600 to-sky-500 hover:brightness-110 disabled:opacity-60 text-white font-extrabold text-sm shadow-lg shadow-indigo-500/25 transition active:scale-95"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            <span>
              {loading
                ? lang === 'ar'
                  ? 'جاري التلخيص وبناء الخريطة الذهنية...'
                  : 'Summarizing & Building Mind Map...'
                : lang === 'ar'
                ? 'لخّص الدرس الآن'
                : 'Summarize Lesson Now'}
            </span>
          </button>
        </div>
      </div>

      {/* Main Content + Offline Library Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-5">
        {/* Active Result View */}
        <div className="xl:col-span-3 space-y-4">
          {activeSummary ? (
            <div className="glass-card rounded-3xl p-5 sm:p-6 space-y-5">
              {/* Summary Header + Actions */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-2.5 py-0.5 rounded-full mb-2">
                    <Bookmark className="w-3 h-3" />
                    {lang === 'ar' ? 'محفوظ للمراجعة بدون إنترنت' : 'Saved Offline'}
                  </span>
                  <h2 className="text-xl font-black text-slate-900 dark:text-white">
                    {activeSummary.title}
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                    {activeSummary.overview}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      speakText(
                        `${activeSummary.title}. ${activeSummary.overview}`,
                        lang === 'ar' ? 'ar-SA' : 'en-US'
                      )
                    }
                    className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 transition"
                    title={lang === 'ar' ? 'استماع صوتي' : 'Listen'}
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => transferLessonToTool('flashcards', lessonForTransfer)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 text-xs font-extrabold hover:bg-sky-100 transition"
                  >
                    <Layers className="w-4 h-4" />
                    {lang === 'ar' ? 'تحويل لبطاقات' : 'Make Flashcards'}
                  </button>
                  <button
                    type="button"
                    onClick={() => transferLessonToTool('quiz', lessonForTransfer)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-xs font-extrabold hover:bg-emerald-100 transition"
                  >
                    <CheckSquare className="w-4 h-4" />
                    {lang === 'ar' ? 'اختبار على الدرس' : 'Quiz Me'}
                  </button>
                </div>
              </div>

              {/* 3 Result Sub-tabs */}
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'summary', icon: FileText, ar: 'الملخص المنظم', en: 'Key Points' },
                  { id: 'mindmap', icon: Brain, ar: 'الخريطة الذهنية التفاعلية', en: 'Interactive Mind Map' },
                  { id: 'explain', icon: GraduationCap, ar: 'الشرح المبسط والأكاديمي', en: 'ELI5 & Academic' },
                ].map((tab) => {
                  const Icon = tab.icon;
                  const active = resultTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setResultTab(tab.id)}
                      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold transition ${
                        active
                          ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/25'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{tab[lang]}</span>
                    </button>
                  );
                })}
              </div>

              {/* Tab 1: Organized Summary */}
              {resultTab === 'summary' && (
                <div className="space-y-5 animate-pop-in">
                  <div>
                    <h3 className="text-sm font-extrabold text-indigo-600 dark:text-indigo-400 mb-3">
                      {lang === 'ar' ? '📌 النقاط الرئيسية المنظمة' : '📌 Key Takeaways'}
                    </h3>
                    <ul className="space-y-2.5">
                      {(activeSummary.keyPoints || []).map((pt, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60"
                        >
                          <span className="w-6 h-6 rounded-lg bg-indigo-600 text-white text-xs font-black flex items-center justify-center shrink-0 mt-0.5">
                            {i + 1}
                          </span>
                          <span className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                            {pt}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {activeSummary.keyTerms?.length > 0 && (
                    <div>
                      <h3 className="text-sm font-extrabold text-violet-600 dark:text-violet-400 mb-3">
                        {lang === 'ar' ? '🔑 مصطلحات ومفاهيم هامة' : '🔑 Key Terms & Definitions'}
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {activeSummary.keyTerms.map((item, idx) => (
                          <div
                            key={idx}
                            className="p-3.5 rounded-2xl bg-violet-50/70 dark:bg-violet-950/30 border border-violet-200/70 dark:border-violet-800/60"
                          >
                            <p className="font-extrabold text-sm text-violet-800 dark:text-violet-300">
                              {item.term}
                            </p>
                            <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                              {item.definition}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeSummary.studyTip && (
                    <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 flex items-start gap-3">
                      <Lightbulb className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                      <p className="text-xs sm:text-sm font-bold text-amber-900 dark:text-amber-200 leading-relaxed">
                        {activeSummary.studyTip}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Tab 2: Interactive Mind Map */}
              {resultTab === 'mindmap' && (
                <div className="animate-pop-in">
                  <MindMapView data={activeSummary.mindMap} />
                </div>
              )}

              {/* Tab 3: ELI5 vs Academic */}
              {resultTab === 'explain' && (
                <div className="space-y-4 animate-pop-in">
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setExplainStyle('eli5')}
                      className={`p-3.5 rounded-2xl border-2 text-start flex items-center gap-3 transition ${
                        explainStyle === 'eli5'
                          ? 'border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/50'
                          : 'border-slate-200 dark:border-slate-800 hover:border-emerald-300'
                      }`}
                    >
                      <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center shrink-0">
                        <Baby className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-extrabold text-xs sm:text-sm text-slate-900 dark:text-white">
                          {lang === 'ar' ? 'اشرح لي كأنني طفل' : "Explain Like I'm 5"}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          {lang === 'ar' ? 'أسلوب قصصي مبسط وممتع' : 'Simple fun analogies'}
                        </p>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setExplainStyle('academic')}
                      className={`p-3.5 rounded-2xl border-2 text-start flex items-center gap-3 transition ${
                        explainStyle === 'academic'
                          ? 'border-indigo-500 bg-indigo-50/80 dark:bg-indigo-950/50'
                          : 'border-slate-200 dark:border-slate-800 hover:border-indigo-300'
                      }`}
                    >
                      <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
                        <GraduationCap className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-extrabold text-xs sm:text-sm text-slate-900 dark:text-white">
                          {lang === 'ar' ? 'شرح أكاديمي معمق' : 'Deep Academic Mode'}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          {lang === 'ar' ? 'مصطلحات دقيقة وتحليل علمي' : 'Formal depth & precision'}
                        </p>
                      </div>
                    </button>
                  </div>

                  <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 leading-8 text-sm sm:text-base text-slate-800 dark:text-slate-100">
                    {explainStyle === 'eli5' ? activeSummary.eli5 : activeSummary.academic}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="glass-card rounded-3xl p-10 text-center text-slate-500">
              {lang === 'ar' ? 'ابدأ بتلخيص أول درس لك بالأعلى!' : 'Summarize your first lesson above!'}
            </div>
          )}
        </div>

        {/* Offline Saved Summaries Sidebar */}
        <div className="xl:col-span-1">
          <div className="glass-card rounded-3xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                <BookMarked className="w-4 h-4 text-indigo-500" />
                {lang === 'ar' ? 'الملخصات المحفوظة' : 'Saved Library'}
              </h3>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-300">
                {savedSummaries.length}
              </span>
            </div>

            <div className="space-y-2 max-h-[460px] overflow-y-auto pe-1">
              {savedSummaries.map((item) => {
                const isSelected = activeSummary?.id === item.id;
                return (
                  <div
                    key={item.id}
                    className={`group rounded-2xl p-3 border transition cursor-pointer ${
                      isSelected
                        ? 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-400 dark:border-indigo-600'
                        : 'bg-slate-50/70 dark:bg-slate-800/50 border-slate-200/70 dark:border-slate-800 hover:border-indigo-300'
                    }`}
                    onClick={() => setActiveSummary(item)}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-xs font-extrabold text-slate-800 dark:text-slate-100 line-clamp-2">
                        {item.title}
                      </p>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteSummary(item.id);
                        }}
                        className="opacity-60 hover:opacity-100 text-rose-500 p-1"
                        aria-label="Delete summary"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">
                      {item.overview}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
