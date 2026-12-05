import React, { useState, useRef } from 'react';
import {
  Calculator,
  Upload,
  Sparkles,
  Loader2,
  X,
  CheckCircle2,
  Lightbulb,
  BookOpen,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { solveStepByStep } from '../services/geminiService';
import { SAMPLE_PROBLEMS } from '../data/demoData';

export default function StepByStepSolver() {
  const { lang, stage, apiKey, model, effectiveDemoMode, awardXP } = useApp();
  const [problem, setProblem] = useState('');
  const [filePayload, setFilePayload] = useState(null);
  const [loading, setLoading] = useState(false);
  const [solution, setSolution] = useState(null);
  const fileRef = useRef(null);

  const handleImagePick = (e) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || '');
      setFilePayload({
        name: file.name,
        mimeType: file.type,
        base64: dataUrl.split(',')[1] || '',
        previewUrl: dataUrl,
      });
    };
    reader.readAsDataURL(file);
  };

  const handleSolve = async () => {
    if (!problem.trim() && !filePayload) return;
    setLoading(true);
    try {
      const res = await solveStepByStep({
        apiKey,
        model,
        demoMode: effectiveDemoMode,
        stage: stage || 'high',
        lang,
        problem,
        filePayload,
      });
      setSolution(res.data);
      awardXP(
        25,
        lang === 'ar' ? 'حل مسألة بالخطوات التفصيلية!' : 'Solved a problem step-by-step!',
        'problem_solver',
        'problemsSolved'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
          <span className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 text-white flex items-center justify-center shadow-md">
            <Calculator className="w-5 h-5" />
          </span>
          {lang === 'ar' ? 'حل المسائل خطوة بخطوة' : 'Step-by-Step STEM Solver'}
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          {lang === 'ar'
            ? 'اكتب المسألة الرياضية أو العلمية أو ارفع صورتها لتحصل على المعطيات والقانون وشرح كل خطوة حتى النتيجة النهائية.'
            : 'Type or photograph any math or science problem to see givens, formulas, and every reasoning step clearly.'}
        </p>
      </div>

      {/* Quick Sample Problems */}
      <div className="flex flex-wrap gap-2">
        {SAMPLE_PROBLEMS.map((sample, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setProblem(sample)}
            className="px-3.5 py-2 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800/70 text-xs font-bold text-amber-800 dark:text-amber-300 hover:bg-amber-100 transition text-start"
          >
            {lang === 'ar' ? `مثال ${i + 1}: ` : `Sample ${i + 1}: `}
            {sample.slice(0, 44)}...
          </button>
        ))}
      </div>

      {/* Input Card */}
      <div className="glass-card rounded-3xl p-5 sm:p-6 space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2">
            <textarea
              rows={5}
              value={problem}
              onChange={(e) => setProblem(e.target.value)}
              placeholder={
                lang === 'ar'
                  ? 'اكتب المسألة الرياضية أو الفيزيائية أو الكيميائية هنا (مثال: حل المعادلة x² - 5x + 6 = 0)...'
                  : 'Type your math, physics, or chemistry problem here...'
              }
              className="w-full h-full rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 p-4 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none"
            />
          </div>

          <div className="lg:col-span-1">
            <input ref={fileRef} type="file" accept="image/*" onChange={handleImagePick} className="hidden" />
            {!filePayload ? (
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="w-full h-full min-h-[140px] rounded-2xl border-2 border-dashed border-amber-300 dark:border-amber-700 bg-amber-50/40 dark:bg-amber-950/20 hover:bg-amber-50 p-4 flex flex-col items-center justify-center gap-2 text-center transition"
              >
                <Upload className="w-6 h-6 text-amber-600 dark:text-amber-400" />
                <span className="text-xs font-extrabold text-slate-700 dark:text-slate-200">
                  {lang === 'ar' ? 'أو صوّر المسألة من الدفتر/الكتاب' : 'Or Upload Photo of Problem'}
                </span>
              </button>
            ) : (
              <div className="relative h-full min-h-[140px] rounded-2xl border border-amber-300 dark:border-amber-700 bg-slate-50 dark:bg-slate-800 p-3 flex flex-col items-center justify-center">
                <button
                  type="button"
                  onClick={() => setFilePayload(null)}
                  className="absolute top-2 end-2 p-1.5 rounded-xl bg-rose-500 text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
                <img src={filePayload.previewUrl} alt="Problem" className="max-h-28 rounded-xl object-contain" />
                <p className="text-[11px] font-bold mt-1 truncate max-w-full">{filePayload.name}</p>
              </div>
            )}
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            disabled={loading || (!problem.trim() && !filePayload)}
            onClick={handleSolve}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-600 hover:brightness-110 disabled:opacity-50 text-white font-extrabold text-sm shadow-lg shadow-amber-500/25 transition"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            <span>{lang === 'ar' ? 'اشرح الحل خطوة بخطوة' : 'Solve Step-by-Step'}</span>
          </button>
        </div>
      </div>

      {/* Solution Display */}
      {solution && (
        <div className="glass-card rounded-3xl p-5 sm:p-7 space-y-5 animate-pop-in">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 text-xs font-extrabold">
              <BookOpen className="w-3.5 h-3.5" />
              {solution.subject}
            </span>
          </div>

          {/* Givens & Formula */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/70 dark:border-slate-700">
              <h3 className="text-xs font-black text-indigo-600 dark:text-indigo-400 mb-2">
                {lang === 'ar' ? '📋 المعطيات والمطلوب' : '📋 Givens & Target'}
              </h3>
              <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-200">
                {(solution.givens || []).map((g, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-indigo-500">•</span>
                    <span>{g}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200/80 dark:border-indigo-800/70 flex flex-col justify-center">
              <h3 className="text-xs font-black text-indigo-600 dark:text-indigo-400 mb-2">
                {lang === 'ar' ? '📐 القانون / القاعدة المستخدمة' : '📐 Formula / Core Rule'}
              </h3>
              <p dir="ltr" className="text-base font-black text-slate-900 dark:text-white font-mono">
                {solution.formula}
              </p>
            </div>
          </div>

          {/* Ordered Steps */}
          <div className="space-y-3">
            <h3 className="text-sm font-black text-slate-800 dark:text-white">
              {lang === 'ar' ? '🪜 خطوات الحل بالتفصيل:' : '🪜 Detailed Steps:'}
            </h3>
            {(solution.steps || []).map((step, i) => (
              <div
                key={i}
                className="flex items-start gap-3.5 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs"
              >
                <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 text-white font-black text-sm flex items-center justify-center shrink-0">
                  {i + 1}
                </span>
                <div className="space-y-1">
                  <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">
                    {step.title}
                  </h4>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {step.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Final Answer Box */}
          <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-7 h-7 shrink-0" />
              <div>
                <p className="text-xs font-bold text-emerald-100">
                  {lang === 'ar' ? 'النتيجة النهائية' : 'Final Answer'}
                </p>
                <p className="text-xl font-black mt-0.5">{solution.finalAnswer}</p>
              </div>
            </div>
          </div>

          {/* Tip */}
          {solution.checkTip && (
            <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 flex items-start gap-3">
              <Lightbulb className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm font-bold text-amber-900 dark:text-amber-200">
                {solution.checkTip}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
