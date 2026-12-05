import React, { useState, useEffect } from 'react';
import {
  CheckSquare,
  Sparkles,
  Loader2,
  CheckCircle2,
  XCircle,
  Trophy,
  RotateCcw,
  ArrowLeft,
  ArrowRight,
  HelpCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { generateAIQuiz } from '../services/geminiService';

export default function QuizGenerator() {
  const {
    lang,
    stage,
    apiKey,
    model,
    effectiveDemoMode,
    awardXP,
    quizHistory,
    setQuizHistory,
    toolDraft,
    clearToolDraft,
  } = useApp();

  const [topic, setTopic] = useState('');
  const [questionType, setQuestionType] = useState('mixed'); // mcq | tf | mixed
  const [questionCount, setQuestionCount] = useState(5);
  const [loading, setLoading] = useState(false);

  const [quiz, setQuiz] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (toolDraft?.target === 'quiz' && toolDraft.text) {
      setTopic(toolDraft.text);
      clearToolDraft();
    }
  }, [toolDraft, clearToolDraft]);

  const handleGenerate = async () => {
    const query = topic.trim() || (lang === 'ar' ? 'العلوم العامة وقوانين الحركة' : 'General Science & Motion');
    setLoading(true);
    try {
      const res = await generateAIQuiz({
        apiKey,
        model,
        demoMode: effectiveDemoMode,
        stage: stage || 'middle',
        lang,
        topic: query,
        type: questionType,
        count: questionCount,
      });
      setQuiz(res.data);
      setCurrentIndex(0);
      setAnswers({});
      setFinished(false);
    } finally {
      setLoading(false);
    }
  };

  const currentQ = quiz?.questions?.[currentIndex];
  const selectedOption = currentQ ? answers[currentQ.id] : undefined;
  const hasAnsweredCurrent = selectedOption !== undefined;

  const handleSelect = (optIdx) => {
    if (!currentQ || hasAnsweredCurrent) return;
    setAnswers((prev) => ({ ...prev, [currentQ.id]: optIdx }));
  };

  const handleNext = () => {
    if (!quiz) return;
    if (currentIndex < quiz.questions.length - 1) {
      setCurrentIndex((i) => i + 1);
    } else {
      const correctCount = quiz.questions.filter((q) => answers[q.id] === q.correctIndex).length;
      const pct = Math.round((correctCount / quiz.questions.length) * 100);
      setFinished(true);
      setQuizHistory((prev) => [
        {
          id: `qh-${Date.now()}`,
          title: quiz.title,
          score: correctCount,
          total: quiz.questions.length,
          pct,
          date: new Date().toISOString(),
        },
        ...prev.slice(0, 9),
      ]);
      awardXP(
        20 + correctCount * 5,
        lang === 'ar' ? `أكملت اختباراً بنتيجة ${pct}%!` : `Completed quiz with ${pct}%!`,
        'quiz_ace',
        'quizzes'
      );
    }
  };

  const scoreCount = quiz
    ? quiz.questions.filter((q) => answers[q.id] === q.correctIndex).length
    : 0;
  const scorePct = quiz?.questions?.length ? Math.round((scoreCount / quiz.questions.length) * 100) : 0;

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
          <span className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center shadow-md">
            <CheckSquare className="w-5 h-5" />
          </span>
          {lang === 'ar' ? 'صانع الاختبارات التجريبية الذكي' : 'AI Practice Quiz Generator'}
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          {lang === 'ar'
            ? 'أنشئ اختبارات اختيار من متعدد وصح/خطأ مخصصة لمرحلتك الدراسية مع تصحيح فوري وشرح سبب كل إجابة.'
            : 'Create MCQ & True/False practice quizzes tailored to your stage with instant grading and full explanations.'}
        </p>
      </div>

      {/* Config Panel */}
      <div className="glass-card rounded-3xl p-5 sm:p-6 space-y-4">
        <textarea
          rows={3}
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder={
            lang === 'ar'
              ? 'اكتب اسم الدرس أو الصق النص الذي تريد اختبار نفسك فيه (مثال: قوانين نيوتن، الخلية الحيوانية، الماضي البسيط)...'
              : 'Enter a topic or paste study material to be tested on...'
          }
          className="w-full rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 p-4 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
        />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {/* Type Selector */}
            {[
              { id: 'mixed', ar: 'مختلط (MCQ + صح/خطأ)', en: 'Mixed' },
              { id: 'mcq', ar: 'اختيار من متعدد', en: 'Multiple Choice' },
              { id: 'tf', ar: 'صح / خطأ', en: 'True / False' },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setQuestionType(opt.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition ${
                  questionType === opt.id
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                {opt[lang]}
              </button>
            ))}

            {/* Count Selector */}
            <select
              value={questionCount}
              onChange={(e) => setQuestionCount(Number(e.target.value))}
              className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-extrabold text-slate-700 dark:text-slate-200 focus:outline-none"
            >
              <option value={5}>{lang === 'ar' ? '5 أسئلة' : '5 Questions'}</option>
              <option value={8}>{lang === 'ar' ? '8 أسئلة' : '8 Questions'}</option>
              <option value={10}>{lang === 'ar' ? '10 أسئلة' : '10 Questions'}</option>
            </select>
          </div>

          <button
            type="button"
            disabled={loading}
            onClick={handleGenerate}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:brightness-110 disabled:opacity-50 text-white font-extrabold text-sm shadow-lg shadow-emerald-500/25 transition"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            <span>{lang === 'ar' ? 'ابدأ الاختبار الآن' : 'Generate Quiz'}</span>
          </button>
        </div>
      </div>

      {/* Active Quiz Runner */}
      {quiz && !finished && currentQ && (
        <div className="glass-card rounded-3xl p-5 sm:p-7 space-y-5 animate-pop-in">
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400">
                {quiz.title}
              </span>
              <p className="text-xs text-slate-500 mt-0.5">
                {lang === 'ar'
                  ? `السؤال ${currentIndex + 1} من ${quiz.questions.length}`
                  : `Question ${currentIndex + 1} of ${quiz.questions.length}`}
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-extrabold">
              {currentQ.type === 'tf'
                ? lang === 'ar'
                  ? 'صح / خطأ'
                  : 'True / False'
                : lang === 'ar'
                ? 'اختيار من متعدد'
                : 'MCQ'}
            </span>
          </div>

          {/* Progress Bar */}
          <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-300"
              style={{ width: `${((currentIndex + 1) / quiz.questions.length) * 100}%` }}
            />
          </div>

          <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white leading-relaxed">
            {currentQ.question}
          </h2>

          <div className="space-y-3">
            {currentQ.options.map((opt, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrect = idx === currentQ.correctIndex;
              let btnStyle =
                'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-400';
              if (hasAnsweredCurrent) {
                if (isCorrect) {
                  btnStyle =
                    'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200';
                } else if (isSelected && !isCorrect) {
                  btnStyle =
                    'border-rose-500 bg-rose-50 dark:bg-rose-950/60 text-rose-900 dark:text-rose-200';
                } else {
                  btnStyle = 'border-slate-200/60 dark:border-slate-800/60 opacity-60';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={hasAnsweredCurrent}
                  onClick={() => handleSelect(idx)}
                  className={`w-full text-start p-4 rounded-2xl border-2 font-bold text-sm flex items-center justify-between gap-3 transition ${btnStyle}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-black flex items-center justify-center shrink-0">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{opt}</span>
                  </div>
                  {hasAnsweredCurrent && isCorrect && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                  )}
                  {hasAnsweredCurrent && isSelected && !isCorrect && (
                    <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Instant Explanation */}
          {hasAnsweredCurrent && (
            <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200 dark:border-indigo-800 space-y-1 animate-pop-in">
              <p className="text-xs font-extrabold text-indigo-700 dark:text-indigo-300 flex items-center gap-1.5">
                <HelpCircle className="w-4 h-4" />
                {lang === 'ar' ? 'توضيح الإجابة الصحيحة:' : 'Explanation:'}
              </p>
              <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                {currentQ.explanation}
              </p>
            </div>
          )}

          {hasAnsweredCurrent && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-sm shadow-md transition"
              >
                <span>
                  {currentIndex < quiz.questions.length - 1
                    ? lang === 'ar'
                      ? 'السؤال التالي'
                      : 'Next Question'
                    : lang === 'ar'
                    ? 'عرض النتيجة النهائية'
                    : 'See Final Score'}
                </span>
                {lang === 'ar' ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </button>
            </div>
          )}
        </div>
      )}

      {/* Finished Report */}
      {quiz && finished && (
        <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-6 animate-pop-in">
          <div className="text-center space-y-2">
            <div className="w-16 h-16 mx-auto rounded-3xl bg-gradient-to-br from-amber-400 to-orange-500 text-white flex items-center justify-center shadow-lg">
              <Trophy className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white">
              {scorePct >= 80
                ? lang === 'ar'
                  ? 'أداء مذهل! ممتاز جداً 🎉'
                  : 'Outstanding Score! 🎉'
                : scorePct >= 50
                ? lang === 'ar'
                  ? 'عمل رائع! استمر في التقدم 💪'
                  : 'Good Job! Keep Going 💪'
                : lang === 'ar'
                ? 'محاولة جيدة! راجع الشرح وستتفوق 🚀'
                : 'Nice Try! Review Explanations & Retry 🚀'}
            </h2>
            <p className="text-3xl font-black gradient-text">
              {scoreCount} / {quiz.questions.length} ({scorePct}%)
            </p>
            <button
              type="button"
              onClick={() => {
                setCurrentIndex(0);
                setAnswers({});
                setFinished(false);
              }}
              className="inline-flex items-center gap-2 mt-2 px-5 py-2.5 rounded-2xl bg-indigo-600 text-white text-xs font-extrabold hover:bg-indigo-700 transition"
            >
              <RotateCcw className="w-4 h-4" />
              {lang === 'ar' ? 'إعادة الاختبار' : 'Retake Quiz'}
            </button>
          </div>

          <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
            <h3 className="font-extrabold text-sm text-slate-700 dark:text-slate-200">
              {lang === 'ar' ? 'مراجعة شاملة لجميع الأسئلة:' : 'Full Answer Review:'}
            </h3>
            {quiz.questions.map((q, i) => {
              const userAns = answers[q.id];
              const isRight = userAns === q.correctIndex;
              return (
                <div
                  key={q.id}
                  className={`p-4 rounded-2xl border ${
                    isRight
                      ? 'bg-emerald-50/50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800'
                      : 'bg-rose-50/50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800'
                  }`}
                >
                  <p className="font-extrabold text-sm text-slate-900 dark:text-white">
                    {i + 1}. {q.question}
                  </p>
                  <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400 mt-1.5">
                    ✓ {lang === 'ar' ? 'الإجابة الصحيحة:' : 'Correct:'} {q.options[q.correctIndex]}
                  </p>
                  {!isRight && (
                    <p className="text-xs font-bold text-rose-600 dark:text-rose-400 mt-0.5">
                      ✗ {lang === 'ar' ? 'إجابتك:' : 'Your answer:'} {q.options[userAns]}
                    </p>
                  )}
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                    {q.explanation}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Recent Scores History */}
      {quizHistory.length > 0 && (
        <div className="glass-card rounded-3xl p-5 space-y-3">
          <h3 className="font-extrabold text-sm text-slate-800 dark:text-slate-100">
            {lang === 'ar' ? '📊 سجل اختباراتك السابقة' : '📊 Recent Quiz Scores'}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {quizHistory.slice(0, 6).map((h) => (
              <div
                key={h.id}
                className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/70 dark:border-slate-700 flex items-center justify-between gap-2"
              >
                <p className="text-xs font-bold truncate text-slate-700 dark:text-slate-200">
                  {h.title}
                </p>
                <span className="px-2.5 py-1 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-xs font-black shrink-0">
                  {h.pct}%
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
