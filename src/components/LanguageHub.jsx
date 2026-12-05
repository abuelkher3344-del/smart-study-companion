import React, { useState, useEffect, useRef } from 'react';
import {
  Languages,
  ArrowLeftRight,
  Volume2,
  Copy,
  Check,
  Sparkles,
  BookOpen,
  SpellCheck,
  MessageCircle,
  Send,
  Mic,
  MicOff,
  Loader2,
  CheckCircle2,
  RefreshCw,
  AlertCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LANGUAGES_LIST, STAGES } from '../i18n/translations';
import { SAMPLE_ENGLISH_ESSAYS } from '../data/demoData';
import {
  translateTextAI,
  generateDailyVocabAI,
  checkEnglishGrammarAI,
  sendEnglishTutorMessage,
} from '../services/geminiService';
import { speakText } from '../utils/audio';

const CHAT_SCENARIOS = [
  { id: 'daily', ar: 'الحياة اليومية', en: 'Daily Life', opener: "Hi there! I'm your English tutor. How is your day going so far?" },
  { id: 'school', ar: 'المدرسة والجامعة', en: 'School & Campus', opener: "Hello! Let's chat about your studies. What subject are you working on today?" },
  { id: 'travel', ar: 'السفر والمطار', en: 'Travel & Airport', opener: "Welcome aboard! Imagine we're at an international airport. Where would you like to travel?" },
  { id: 'interview', ar: 'مقابلة أكاديمية/عمل', en: 'Interview Prep', opener: "Good afternoon! Thanks for joining me today. Could you briefly introduce yourself in English?" },
];

export default function LanguageHub() {
  const {
    lang,
    stage,
    apiKey,
    model,
    effectiveDemoMode,
    awardXP,
    stageVocab,
    learnedWords,
    setLearnedWords,
    translationHistory,
    setTranslationHistory,
  } = useApp();

  const [subTab, setSubTab] = useState('translator'); // translator | vocab | grammar | chat

  // --- 1. Translator State ---
  const [sourceLang, setSourceLang] = useState('en');
  const [targetLang, setTargetLang] = useState('ar');
  const [sourceText, setSourceText] = useState('');
  const [transResult, setTransResult] = useState(null);
  const [transLoading, setTransLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  // --- 2. Daily Vocabulary State ---
  const [vocabList, setVocabList] = useState(stageVocab);
  const [vocabTopic, setVocabTopic] = useState('');
  const [vocabLoading, setVocabLoading] = useState(false);

  useEffect(() => {
    setVocabList(stageVocab);
  }, [stageVocab]);

  // --- 3. Grammar Checker State ---
  const [essayText, setEssayText] = useState('');
  const [grammarResult, setGrammarResult] = useState(null);
  const [grammarLoading, setGrammarLoading] = useState(false);

  // --- 4. AI Chat Tutor State ---
  const [scenario, setScenario] = useState('daily');
  const [messages, setMessages] = useState([
    {
      id: 'welcome-1',
      role: 'tutor',
      text: CHAT_SCENARIOS[0].opener,
      hintAr: 'ابدأ المحادثة بجملة إنجليزية بسيطة، وسأصحح أي خطأ فوراً وأشرحه لك!',
      suggestions: [
        'My day is going great, thank you!',
        'I am studying hard for my exams this week.',
        'I want to practice speaking English fluently.',
      ],
    },
  ]);
  const [chatInput, setChatInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const chatEndRef = useRef(null);
  const recognitionRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Translator handlers
  const handleSwapLangs = () => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    if (transResult?.translatedText) {
      setSourceText(transResult.translatedText);
      setTransResult(null);
    }
  };

  const handleTranslate = async () => {
    if (!sourceText.trim()) return;
    setTransLoading(true);
    try {
      const res = await translateTextAI({
        apiKey,
        model,
        demoMode: effectiveDemoMode,
        text: sourceText,
        sourceLang,
        targetLang,
      });
      setTransResult(res.data);
      setTranslationHistory((prev) => [
        {
          id: `tr-${Date.now()}`,
          sourceLang,
          targetLang,
          sourceText: sourceText.trim(),
          translatedText: res.data.translatedText,
        },
        ...prev.slice(0, 11),
      ]);
      awardXP(10, lang === 'ar' ? 'ترجمة فورية جديدة!' : 'Instant translation!', 'polyglot', 'languageActions');
    } finally {
      setTransLoading(false);
    }
  };

  const handleCopyTranslation = async () => {
    if (!transResult?.translatedText) return;
    try {
      await navigator.clipboard.writeText(transResult.translatedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  // Vocab handlers
  const toggleLearnedWord = (word) => {
    const exists = learnedWords.includes(word);
    if (exists) {
      setLearnedWords((prev) => prev.filter((w) => w !== word));
    } else {
      setLearnedWords((prev) => [...prev, word]);
      awardXP(10, lang === 'ar' ? `حفظت كلمة "${word}"!` : `Learned "${word}"!`, 'polyglot');
    }
  };

  const handleGenerateVocab = async () => {
    setVocabLoading(true);
    try {
      const res = await generateDailyVocabAI({
        apiKey,
        model,
        demoMode: effectiveDemoMode,
        stage: stage || 'middle',
        topic: vocabTopic,
      });
      setVocabList(res.data);
    } finally {
      setVocabLoading(false);
    }
  };

  // Grammar handler
  const handleGrammarCheck = async () => {
    if (!essayText.trim()) return;
    setGrammarLoading(true);
    try {
      const res = await checkEnglishGrammarAI({
        apiKey,
        model,
        demoMode: effectiveDemoMode,
        stage: stage || 'middle',
        text: essayText,
      });
      setGrammarResult(res.data);
      awardXP(20, lang === 'ar' ? 'فحص وتصحيح الكتابة الإنجليزية!' : 'Checked English writing!', 'polyglot');
    } finally {
      setGrammarLoading(false);
    }
  };

  // Chat Tutor handlers
  const handleScenarioChange = (nextScenarioId) => {
    setScenario(nextScenarioId);
    const sc = CHAT_SCENARIOS.find((s) => s.id === nextScenarioId) || CHAT_SCENARIOS[0];
    setMessages([
      {
        id: `sc-${Date.now()}`,
        role: 'tutor',
        text: sc.opener,
        hintAr: 'أجب بالإنجليزية بحرية — سأرد عليك وأصحح أي أخطاء تلقائياً.',
        suggestions: [
          'Hello! I am excited to practice English today.',
          'Yesterday I go to the library with my friend.',
          'Can you help me speak more naturally?',
        ],
      },
    ]);
  };

  const handleSendChat = async (customText = null) => {
    const textToSend = (customText ?? chatInput).trim();
    if (!textToSend || chatLoading) return;

    const userMsg = { id: `u-${Date.now()}`, role: 'user', text: textToSend };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setChatInput('');
    setChatLoading(true);

    try {
      const res = await sendEnglishTutorMessage({
        apiKey,
        model,
        demoMode: effectiveDemoMode,
        stage: stage || 'middle',
        scenario,
        history: nextHistory,
        userMessage: textToSend,
      });

      const tutorMsg = {
        id: `t-${Date.now()}`,
        role: 'tutor',
        text: res.data.replyEn,
        hintAr: res.data.replyArHint,
        correction: res.data.correction,
        suggestions: res.data.suggestions || [],
      };
      setMessages((prev) => [...prev, tutorMsg]);
      awardXP(15, lang === 'ar' ? 'تدرّبت على المحادثة بالإنجليزية!' : 'Practiced English conversation!', 'polyglot');
    } finally {
      setChatLoading(false);
    }
  };

  const toggleVoiceInput = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;
    if (listening && recognitionRef.current) {
      recognitionRef.current.stop();
      setListening(false);
      return;
    }
    const rec = new SpeechRecognition();
    rec.lang = 'en-US';
    rec.interimResults = false;
    rec.onstart = () => setListening(true);
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    rec.onresult = (event) => {
      const spoken = event.results?.[0]?.[0]?.transcript || '';
      if (spoken) setChatInput((prev) => (prev ? `${prev} ${spoken}` : spoken));
    };
    recognitionRef.current = rec;
    rec.start();
  };

  const sourceSpeech = LANGUAGES_LIST.find((l) => l.code === sourceLang)?.speech || 'en-US';
  const targetSpeech = LANGUAGES_LIST.find((l) => l.code === targetLang)?.speech || 'ar-SA';
  const learnedTodayCount = vocabList.filter((v) => learnedWords.includes(v.word)).length;
  const hasSpeechRec =
    typeof window !== 'undefined' && Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
          <span className="w-10 h-10 rounded-2xl bg-gradient-to-br from-fuchsia-500 to-purple-600 text-white flex items-center justify-center shadow-md">
            <Languages className="w-5 h-5" />
          </span>
          {lang === 'ar' ? 'مركز الترجمة وأكاديمية اللغة الإنجليزية' : 'Translation Hub & English Academy'}
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          {lang === 'ar'
            ? 'مترجم فوري لـ 10 لغات بالنطق الصوتي، 10 كلمات يومية حسب مرحلتك، مصحح القواعد بالشرح العربي، ومدرب محادثة ذكي.'
            : '10-language TTS translator, 10 daily stage-matched words, Arabic-explained grammar checker, and interactive AI speaking tutor.'}
        </p>
      </div>

      {/* 4 Sub-Tabs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
        {[
          { id: 'translator', icon: Languages, ar: 'المترجم الفوري', en: 'Translator' },
          { id: 'vocab', icon: BookOpen, ar: '10 كلمات يومية', en: 'Daily 10 Words' },
          { id: 'grammar', icon: SpellCheck, ar: 'مصحح القواعد والكتابة', en: 'Grammar Checker' },
          { id: 'chat', icon: MessageCircle, ar: 'محادثة ذكية بالإنجليزية', en: 'AI Chat Tutor' },
        ].map((tb) => {
          const Icon = tb.icon;
          const active = subTab === tb.id;
          return (
            <button
              key={tb.id}
              type="button"
              onClick={() => setSubTab(tb.id)}
              className={`flex items-center justify-center gap-2 px-4 py-3 rounded-2xl text-xs sm:text-sm font-extrabold transition ${
                active
                  ? 'bg-gradient-to-r from-fuchsia-600 to-indigo-600 text-white shadow-md shadow-fuchsia-500/25'
                  : 'glass-card text-slate-700 dark:text-slate-200 hover:border-fuchsia-400'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate">{tb[lang]}</span>
            </button>
          );
        })}
      </div>

      {/* ==================== TAB 1: MULTI-LANGUAGE TRANSLATOR ==================== */}
      {subTab === 'translator' && (
        <div className="space-y-5 animate-pop-in">
          <div className="glass-card rounded-3xl p-5 sm:p-6 space-y-4">
            {/* Language Picker Bar */}
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <select
                value={sourceLang}
                onChange={(e) => setSourceLang(e.target.value)}
                className="w-full sm:flex-1 px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-extrabold"
              >
                {LANGUAGES_LIST.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.flag} {l[lang]} ({l.en})
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={handleSwapLangs}
                className="p-3 rounded-2xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-300 hover:bg-indigo-100 transition shrink-0"
                title={lang === 'ar' ? 'تبديل اللغتين' : 'Swap languages'}
              >
                <ArrowLeftRight className="w-5 h-5" />
              </button>

              <select
                value={targetLang}
                onChange={(e) => setTargetLang(e.target.value)}
                className="w-full sm:flex-1 px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-extrabold"
              >
                {LANGUAGES_LIST.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.flag} {l[lang]} ({l.en})
                  </option>
                ))}
              </select>
            </div>

            {/* Quick Sample Phrases */}
            <div className="flex flex-wrap gap-2">
              {[
                { text: 'Education is the key to success', src: 'en', tgt: 'ar' },
                { text: 'التعليم هو مفتاح النجاح', src: 'ar', tgt: 'en' },
                { text: 'أحب التعلم والمذاكرة', src: 'ar', tgt: 'fr' },
                { text: 'Good morning', src: 'en', tgt: 'es' },
              ].map((s, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setSourceLang(s.src);
                    setTargetLang(s.tgt);
                    setSourceText(s.text);
                  }}
                  className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-fuchsia-100 dark:hover:bg-fuchsia-950/60 text-[11px] font-bold text-slate-700 dark:text-slate-300 transition"
                >
                  {s.text}
                </button>
              ))}
            </div>

            {/* Split Text Areas */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Source */}
              <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 p-4 flex flex-col justify-between min-h-[190px]">
                <textarea
                  rows={5}
                  dir={sourceLang === 'ar' ? 'rtl' : 'ltr'}
                  value={sourceText}
                  onChange={(e) => setSourceText(e.target.value)}
                  placeholder={lang === 'ar' ? 'اكتب الكلمة أو الجملة المراد ترجمتها...' : 'Type or paste text to translate...'}
                  className="w-full bg-transparent text-base text-slate-900 dark:text-white focus:outline-none resize-none"
                />
                <div className="flex items-center justify-between pt-3 border-t border-slate-200/70 dark:border-slate-700">
                  <button
                    type="button"
                    onClick={() => speakText(sourceText, sourceSpeech)}
                    disabled={!sourceText.trim()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 text-xs font-bold text-indigo-600 dark:text-indigo-400 disabled:opacity-40"
                  >
                    <Volume2 className="w-4 h-4" />
                    {lang === 'ar' ? 'نطق النص' : 'Speak'}
                  </button>
                  <button
                    type="button"
                    disabled={transLoading || !sourceText.trim()}
                    onClick={handleTranslate}
                    className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-gradient-to-r from-fuchsia-600 to-indigo-600 text-white text-xs font-extrabold shadow-md disabled:opacity-50"
                  >
                    {transLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                    <span>{lang === 'ar' ? 'ترجم الآن' : 'Translate'}</span>
                  </button>
                </div>
              </div>

              {/* Result */}
              <div className="rounded-2xl bg-indigo-50/60 dark:bg-indigo-950/30 border border-indigo-200/80 dark:border-indigo-800/70 p-4 flex flex-col justify-between min-h-[190px]">
                {transResult ? (
                  <div className="space-y-3">
                    <p
                      dir={targetLang === 'ar' ? 'rtl' : 'ltr'}
                      className="text-lg font-extrabold text-slate-900 dark:text-white leading-relaxed"
                    >
                      {transResult.translatedText}
                    </p>
                    {transResult.pronunciation && (
                      <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-300">
                        🔊 {transResult.pronunciation}
                      </p>
                    )}
                    {transResult.notes && (
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        💡 {transResult.notes}
                      </p>
                    )}
                  </div>
                ) : (
                  <p className="text-sm text-slate-400 m-auto text-center">
                    {lang === 'ar' ? 'ستظهر الترجمة الدقيقة والنطق الصوتي هنا' : 'Translation and voice pronunciation will appear here'}
                  </p>
                )}

                <div className="flex items-center justify-end gap-2 pt-3 border-t border-indigo-200/60 dark:border-indigo-800/60">
                  <button
                    type="button"
                    disabled={!transResult?.translatedText}
                    onClick={() => speakText(transResult.translatedText, targetSpeech, 0.92)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 text-xs font-bold text-indigo-600 dark:text-indigo-300 disabled:opacity-40"
                  >
                    <Volume2 className="w-4 h-4" />
                    {lang === 'ar' ? 'استماع' : 'Listen'}
                  </button>
                  <button
                    type="button"
                    disabled={!transResult?.translatedText}
                    onClick={handleCopyTranslation}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 text-xs font-bold text-slate-700 dark:text-slate-200 disabled:opacity-40"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                    {copied ? (lang === 'ar' ? 'تم النسخ' : 'Copied') : lang === 'ar' ? 'نسخ' : 'Copy'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Translation History */}
          {translationHistory.length > 0 && (
            <div className="glass-card rounded-3xl p-5 space-y-3">
              <h3 className="font-extrabold text-sm text-slate-800 dark:text-slate-100">
                {lang === 'ar' ? '🕘 سجل الترجمات الأخيرة' : '🕘 Recent Translations'}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {translationHistory.slice(0, 6).map((item) => (
                  <div
                    key={item.id}
                    className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/70 dark:border-slate-700 text-xs space-y-1"
                  >
                    <p className="font-bold text-slate-500 dark:text-slate-400">
                      {item.sourceLang.toUpperCase()} → {item.targetLang.toUpperCase()}
                    </p>
                    <p className="font-bold text-slate-800 dark:text-slate-200 truncate">{item.sourceText}</p>
                    <p className="font-extrabold text-indigo-600 dark:text-indigo-400 truncate">
                      {item.translatedText}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ==================== TAB 2: DAILY 10 WORDS VOCABULARY ==================== */}
      {subTab === 'vocab' && (
        <div className="space-y-5 animate-pop-in">
          <div className="glass-card rounded-3xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-black text-slate-900 dark:text-white">
                {lang === 'ar'
                  ? `📚 10 كلمات إنجليزية يومية — مستوى ${STAGES[stage || 'middle'].ar.short}`
                  : `📚 10 Daily English Words — ${STAGES[stage || 'middle'].en.short}`}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {lang === 'ar'
                  ? `أتقنت ${learnedTodayCount} من ${vocabList.length} كلمات في هذه القائمة`
                  : `You mastered ${learnedTodayCount} of ${vocabList.length} words in this set`}
              </p>
              <div className="mt-2 h-2 w-56 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-emerald-400 to-teal-500 transition-all duration-300"
                  style={{ width: `${vocabList.length ? Math.round((learnedTodayCount / vocabList.length) * 100) : 0}%` }}
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <input
                type="text"
                value={vocabTopic}
                onChange={(e) => setVocabTopic(e.target.value)}
                placeholder={lang === 'ar' ? 'موضوع اختياري (تقنية، طب، سفر)...' : 'Optional theme (Tech, Travel)...'}
                className="px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs"
              />
              <button
                type="button"
                disabled={vocabLoading}
                onClick={handleGenerateVocab}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold transition"
              >
                {vocabLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
                <span>{lang === 'ar' ? 'توليد 10 كلمات جديدة' : 'Generate 10 New Words'}</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {vocabList.map((item, idx) => {
              const isLearned = learnedWords.includes(item.word);
              return (
                <div
                  key={`${item.word}-${idx}`}
                  className={`glass-card rounded-3xl p-5 border-2 transition ${
                    isLearned
                      ? 'border-emerald-400/80 dark:border-emerald-700 bg-emerald-50/40 dark:bg-emerald-950/20'
                      : 'border-transparent'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div dir="ltr" className="text-left">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-xl font-black text-indigo-700 dark:text-indigo-300">
                          {item.word}
                        </h3>
                        <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[10px] font-bold text-slate-500">
                          {item.pos}
                        </span>
                      </div>
                      <p className="text-xs font-mono text-slate-400 mt-0.5">{item.ipa}</p>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => speakText(item.word, 'en-US', 0.95)}
                        className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-300 hover:bg-indigo-100"
                        title={lang === 'ar' ? 'نطق عادي' : 'Normal speed'}
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => speakText(item.word, 'en-US', 0.6)}
                        className="px-2 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-[10px] font-extrabold text-slate-600 dark:text-slate-300 hover:bg-indigo-100"
                        title={lang === 'ar' ? 'نطق بطيء للتعلم' : 'Slow pronunciation'}
                      >
                        🐢 0.6x
                      </button>
                    </div>
                  </div>

                  <p className="text-base font-extrabold text-slate-900 dark:text-white mt-3">
                    {item.meaningAr}
                  </p>

                  <div className="mt-3 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/70 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <p dir="ltr" className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100">
                        “{item.exampleEn}”
                      </p>
                      <button
                        type="button"
                        onClick={() => speakText(item.exampleEn, 'en-US', 0.9)}
                        className="text-indigo-500 hover:text-indigo-700 shrink-0"
                        aria-label="Speak example"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{item.exampleAr}</p>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-2">
                    <span className="text-[11px] text-amber-700 dark:text-amber-300 font-semibold">
                      💡 {item.tipAr}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleLearnedWord(item.word)}
                      className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-extrabold shrink-0 transition ${
                        isLearned
                          ? 'bg-emerald-500 text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-emerald-100'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {isLearned ? (lang === 'ar' ? 'حفظتها' : 'Learned') : lang === 'ar' ? 'علّم كمحفوظة' : 'Mark Learned'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ==================== TAB 3: GRAMMAR & WRITING CHECKER ==================== */}
      {subTab === 'grammar' && (
        <div className="space-y-5 animate-pop-in">
          <div className="glass-card rounded-3xl p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-extrabold text-base text-slate-900 dark:text-white">
                {lang === 'ar'
                  ? '✍️ اكتب فقرة بالإنجليزية وسأصحح الأخطاء وأشرح القاعدة بالعربية'
                  : '✍️ Write an English paragraph to check grammar & learn rules in Arabic'}
              </h2>
              <div className="flex gap-2">
                {SAMPLE_ENGLISH_ESSAYS.map((sample, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setEssayText(sample)}
                    className="px-3 py-1.5 rounded-xl bg-fuchsia-50 dark:bg-fuchsia-950/60 text-fuchsia-700 dark:text-fuchsia-300 text-xs font-extrabold"
                  >
                    {lang === 'ar' ? `فقرة تجريبية ${i + 1}` : `Sample ${i + 1}`}
                  </button>
                ))}
              </div>
            </div>

            <textarea
              dir="ltr"
              rows={5}
              value={essayText}
              onChange={(e) => setEssayText(e.target.value)}
              placeholder="Write your English paragraph here... e.g., Yesterday I go to school and we was very happy..."
              className="w-full rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 p-4 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
            />

            <div className="flex justify-end">
              <button
                type="button"
                disabled={grammarLoading || !essayText.trim()}
                onClick={handleGrammarCheck}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-fuchsia-600 to-indigo-600 text-white font-extrabold text-sm shadow-md disabled:opacity-50"
              >
                {grammarLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <SpellCheck className="w-4 h-4" />}
                <span>{lang === 'ar' ? 'افحص وصحّح الكتابة' : 'Check & Explain Grammar'}</span>
              </button>
            </div>
          </div>

          {grammarResult && (
            <div className="glass-card rounded-3xl p-5 sm:p-6 space-y-5 animate-pop-in">
              {/* Score + Polished Version */}
              <div className="flex flex-col md:flex-row gap-4 items-stretch">
                <div className="md:w-44 rounded-2xl bg-gradient-to-br from-indigo-600 to-fuchsia-600 text-white p-5 flex flex-col items-center justify-center text-center">
                  <span className="text-xs font-bold text-indigo-100">
                    {lang === 'ar' ? 'تقييم الكتابة' : 'Writing Score'}
                  </span>
                  <span className="text-4xl font-black mt-1">{grammarResult.score}%</span>
                </div>

                <div className="flex-1 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-emerald-700 dark:text-emerald-300">
                      ✅ {lang === 'ar' ? 'النص المصحّح والاحترافي:' : 'Corrected Version:'}
                    </span>
                    <button
                      type="button"
                      onClick={() => speakText(grammarResult.correctedText, 'en-US', 0.92)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-emerald-300"
                    >
                      <Volume2 className="w-4 h-4" />
                      {lang === 'ar' ? 'استماع' : 'Listen'}
                    </button>
                  </div>
                  <p dir="ltr" className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-relaxed">
                    {grammarResult.correctedText}
                  </p>
                </div>
              </div>

              {/* Error Explanations in Arabic */}
              <div className="space-y-3">
                <h3 className="text-sm font-black text-slate-900 dark:text-white">
                  {lang === 'ar' ? '🔍 شرح الأخطاء والقواعد النحوية بالعربية:' : '🔍 Detailed Grammar Rules (in Arabic):'}
                </h3>
                {(grammarResult.issues || []).map((iss, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-1 rounded-lg bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 text-xs font-bold line-through">
                        {iss.original}
                      </span>
                      <span className="text-slate-400 font-black">←</span>
                      <span className="px-2.5 py-1 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-xs font-extrabold">
                        {iss.correction}
                      </span>
                      <span className="ms-auto px-2.5 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-300 text-[11px] font-bold">
                        {iss.type}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {iss.explanationAr}
                    </p>
                  </div>
                ))}
              </div>

              {grammarResult.tipsAr?.length > 0 && (
                <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 space-y-1">
                  <p className="text-xs font-extrabold text-amber-800 dark:text-amber-300">
                    💡 {lang === 'ar' ? 'نصائح لتحسين كتابتك:' : 'Writing Tips:'}
                  </p>
                  <ul className="list-disc list-inside text-xs text-amber-900 dark:text-amber-200 space-y-1">
                    {grammarResult.tipsAr.map((tip, idx) => (
                      <li key={idx}>{tip}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* ==================== TAB 4: AI ENGLISH SPEAKING / CHAT TUTOR ==================== */}
      {subTab === 'chat' && (
        <div className="glass-card rounded-3xl p-4 sm:p-6 space-y-4 animate-pop-in">
          {/* Scenarios */}
          <div className="flex flex-wrap items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
            <span className="text-xs font-extrabold text-slate-500">
              {lang === 'ar' ? 'موضوع المحادثة:' : 'Scenario:'}
            </span>
            {CHAT_SCENARIOS.map((sc) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => handleScenarioChange(sc.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition ${
                  scenario === sc.id
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                {sc[lang]}
              </button>
            ))}
          </div>

          {/* Messages Stream */}
          <div className="space-y-4 max-h-[420px] overflow-y-auto px-1 py-2">
            {messages.map((m) => (
              <div key={m.id} className="space-y-2">
                {/* Inline Correction Card if tutor spotted a mistake */}
                {m.correction && (
                  <div className="max-w-xl mx-auto p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300/80 dark:border-amber-800 text-xs space-y-1">
                    <p className="font-extrabold text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                      <AlertCircle className="w-4 h-4" />
                      {lang === 'ar' ? 'تصحيح لطيف لجملتك السابقة:' : 'Friendly Grammar Tip:'}
                    </p>
                    <p dir="ltr" className="font-bold text-emerald-700 dark:text-emerald-300">
                      ✅ {m.correction.corrected}
                    </p>
                    <p className="text-slate-700 dark:text-slate-300">{m.correction.noteAr}</p>
                  </div>
                )}

                <div className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[85%] sm:max-w-[75%] rounded-3xl p-4 space-y-2 ${
                      m.role === 'user'
                        ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white rounded-ee-md'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white rounded-es-md'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <p dir="ltr" className="text-sm font-bold leading-relaxed">
                        {m.text}
                      </p>
                      {m.role === 'tutor' && (
                        <button
                          type="button"
                          onClick={() => speakText(m.text, 'en-US', 0.92)}
                          className="p-1.5 rounded-xl bg-white/80 dark:bg-slate-900/70 text-indigo-600 dark:text-indigo-400 shrink-0"
                          title="Listen"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                    {m.hintAr && (
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 border-t border-slate-200/70 dark:border-slate-700 pt-1.5">
                        💡 {m.hintAr}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
            {chatLoading && (
              <div className="flex justify-start">
                <div className="px-4 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-xs font-bold flex items-center gap-2 text-slate-500">
                  <Loader2 className="w-4 h-4 animate-spin text-indigo-500" />
                  <span>{lang === 'ar' ? 'المعلم يكتب الرد...' : 'Tutor is typing...'}</span>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Quick Suggested Replies */}
          {messages[messages.length - 1]?.suggestions?.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {messages[messages.length - 1].suggestions.map((sug, i) => (
                <button
                  key={i}
                  type="button"
                  dir="ltr"
                  onClick={() => handleSendChat(sug)}
                  className="px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 text-indigo-700 dark:text-indigo-300 text-xs font-bold transition"
                >
                  💬 {sug}
                </button>
              ))}
            </div>
          )}

          {/* Chat Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendChat();
            }}
            className="flex items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-800"
          >
            {hasSpeechRec && (
              <button
                type="button"
                onClick={toggleVoiceInput}
                className={`p-3 rounded-2xl transition shrink-0 ${
                  listening
                    ? 'bg-rose-500 text-white animate-pulse'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-indigo-100'
                }`}
                title={lang === 'ar' ? 'تحدث بالإنجليزية عبر الميكروفون' : 'Voice Input (English)'}
              >
                {listening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
              </button>
            )}
            <input
              type="text"
              dir="ltr"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Type or speak your message in English..."
              className="flex-1 px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              type="submit"
              disabled={chatLoading || !chatInput.trim()}
              className="p-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white shadow-md transition shrink-0"
              aria-label="Send message"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
