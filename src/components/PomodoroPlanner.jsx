import React, { useState, useEffect } from 'react';
import {
  Timer,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Plus,
  CheckCircle2,
  Circle,
  Trash2,
  CloudRain,
  Waves,
  Trees,
  Radio,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { soundEngine } from '../utils/audio';

const MODES = {
  focus: { minutes: 25, ar: 'مذاكرة مركّزة', en: 'Focus Session', color: '#4F46E5' },
  short: { minutes: 5, ar: 'راحة قصيرة', en: 'Short Break', color: '#10B981' },
  long: { minutes: 15, ar: 'راحة طويلة', en: 'Long Break', color: '#0EA5E9' },
};

const AMBIENT_SOUNDS = [
  { id: 'none', icon: VolumeX, ar: 'صامت', en: 'Silent' },
  { id: 'rain', icon: CloudRain, ar: 'مطر هادئ', en: 'Soft Rain' },
  { id: 'brown', icon: Waves, ar: 'ضوضاء دافئة', en: 'Warm Noise' },
  { id: 'forest', icon: Trees, ar: 'نسيم الغابة', en: 'Forest Wind' },
  { id: 'alpha', icon: Radio, ar: 'موجات التركيز', en: 'Alpha Focus' },
];

export default function PomodoroPlanner() {
  const { lang, studyTasks, setStudyTasks, awardXP } = useApp();

  const [mode, setMode] = useState('focus');
  const [secondsLeft, setSecondsLeft] = useState(MODES.focus.minutes * 60);
  const [running, setRunning] = useState(false);
  const [ambient, setAmbient] = useState('none');
  const [volume, setVolume] = useState(0.4);
  const [sessionsCompleted, setSessionsCompleted] = useState(0);

  const [newTask, setNewTask] = useState('');
  const [newSubject, setNewSubject] = useState('');
  const [newPriority, setNewPriority] = useState('medium');

  const totalSeconds = MODES[mode].minutes * 60;
  const progress = 1 - secondsLeft / totalSeconds;
  const radius = 104;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - progress);

  // Timer countdown effect
  useEffect(() => {
    if (!running) return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setRunning(false);
          soundEngine.playChime();
          if (mode === 'focus') {
            setSessionsCompleted((s) => s + 1);
            awardXP(
              35,
              lang === 'ar' ? 'أكملت جلسة بومودورو كاملة! 🍅' : 'Completed a full Pomodoro session! 🍅',
              'focus_master',
              'pomodoros'
            );
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [running, mode, awardXP, lang]);

  // Stop ambient sound when unmounting
  useEffect(() => {
    return () => {
      soundEngine.stop();
    };
  }, []);

  const handleModeSwitch = (nextMode) => {
    setMode(nextMode);
    setRunning(false);
    setSecondsLeft(MODES[nextMode].minutes * 60);
  };

  const handleAmbientChange = (soundId) => {
    setAmbient(soundId);
    if (soundId === 'none') {
      soundEngine.stop();
    } else {
      soundEngine.setVolume(volume);
      soundEngine.play(soundId);
    }
  };

  const handleVolumeChange = (val) => {
    setVolume(val);
    soundEngine.setVolume(val);
  };

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    setStudyTasks((prev) => [
      {
        id: `task-${Date.now()}`,
        title: newTask.trim(),
        subject: newSubject.trim() || (lang === 'ar' ? 'عام' : 'General'),
        priority: newPriority,
        pomodoros: 1,
        completed: false,
      },
      ...prev,
    ]);
    setNewTask('');
    setNewSubject('');
  };

  const toggleTask = (id) => {
    setStudyTasks((prev) =>
      prev.map((tk) => {
        if (tk.id !== id) return tk;
        const nextCompleted = !tk.completed;
        if (nextCompleted) {
          awardXP(15, lang === 'ar' ? 'أنجزت مهمة دراسية!' : 'Study task completed!', 'focus_master');
        }
        return { ...tk, completed: nextCompleted };
      })
    );
  };

  const deleteTask = (id) => {
    setStudyTasks((prev) => prev.filter((tk) => tk.id !== id));
  };

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');
  const completedTasks = studyTasks.filter((t) => t.completed).length;

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
          <span className="w-10 h-10 rounded-2xl bg-gradient-to-br from-rose-500 to-pink-600 text-white flex items-center justify-center shadow-md">
            <Timer className="w-5 h-5" />
          </span>
          {lang === 'ar' ? 'مؤقت التركيز بومودورو وجدول المذاكرة' : 'Pomodoro Focus Timer & Study Planner'}
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          {lang === 'ar'
            ? 'تقنية 25 دقيقة تركيز + 5 دقائق راحة مع أصوات هادئة تعمل بدون إنترنت ومخطط مهامك اليومي.'
            : '25/5 Pomodoro focus cycles with built-in offline ambient sounds and your daily study checklist.'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Pomodoro Timer + Ambient Sound Studio */}
        <div className="lg:col-span-5 glass-card rounded-3xl p-6 flex flex-col items-center space-y-6">
          {/* Mode Tabs */}
          <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 p-1.5 rounded-2xl w-full">
            {Object.entries(MODES).map(([key, cfg]) => (
              <button
                key={key}
                type="button"
                onClick={() => handleModeSwitch(key)}
                className={`flex-1 py-2 px-2 rounded-xl text-xs font-extrabold transition ${
                  mode === key
                    ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {cfg[lang]}
              </button>
            ))}
          </div>

          {/* Circular Progress SVG */}
          <div className="relative w-60 h-60 flex items-center justify-center">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 240 240">
              <circle
                cx="120"
                cy="120"
                r={radius}
                fill="none"
                stroke="currentColor"
                strokeWidth="12"
                className="text-slate-100 dark:text-slate-800"
              />
              <circle
                cx="120"
                cy="120"
                r={radius}
                fill="none"
                stroke={MODES[mode].color}
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                className="transition-all duration-500"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-5xl font-black tracking-tight tabular-nums text-slate-900 dark:text-white">
                {mins}:{secs}
              </span>
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400 mt-1">
                {MODES[mode][lang]}
              </span>
              <span className="mt-2 px-2.5 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-300 text-[11px] font-extrabold">
                🍅 {sessionsCompleted} {lang === 'ar' ? 'جلسات اليوم' : 'sessions today'}
              </span>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:brightness-110 text-white font-extrabold text-sm shadow-lg shadow-indigo-500/30 transition active:scale-95"
            >
              {running ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              <span>
                {running
                  ? lang === 'ar'
                    ? 'إيقاف مؤقت'
                    : 'Pause'
                  : lang === 'ar'
                  ? 'ابدأ التركيز'
                  : 'Start Focus'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => {
                setRunning(false);
                setSecondsLeft(MODES[mode].minutes * 60);
              }}
              className="p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition"
              title={lang === 'ar' ? 'إعادة ضبط' : 'Reset'}
            >
              <RotateCcw className="w-5 h-5" />
            </button>
          </div>

          {/* Built-in Offline Ambient Sounds */}
          <div className="w-full pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
                <Volume2 className="w-4 h-4 text-indigo-500" />
                {lang === 'ar' ? 'أصوات التركيز الهادئة (بدون إنترنت)' : 'Offline Ambient Focus Sounds'}
              </span>
              {ambient !== 'none' && (
                <input
                  type="range"
                  min={0.05}
                  max={1}
                  step={0.05}
                  value={volume}
                  onChange={(e) => handleVolumeChange(Number(e.target.value))}
                  className="w-20 accent-indigo-600"
                />
              )}
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-3 gap-2">
              {AMBIENT_SOUNDS.map(({ id, icon: Icon, ar, en }) => {
                const active = ambient === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => handleAmbientChange(id)}
                    className={`flex flex-col items-center gap-1 p-2.5 rounded-2xl border text-[11px] font-bold transition ${
                      active
                        ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300'
                        : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-indigo-300'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="truncate max-w-full">{lang === 'ar' ? ar : en}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Daily Study Task Planner */}
        <div className="lg:col-span-7 glass-card rounded-3xl p-5 sm:p-6 flex flex-col space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-black text-slate-900 dark:text-white">
                {lang === 'ar' ? '📅 مخطط مهام المذاكرة اليومي' : '📅 Daily Study Planner'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {lang === 'ar'
                  ? `أنجزت ${completedTasks} من ${studyTasks.length} مهام`
                  : `${completedTasks} of ${studyTasks.length} tasks completed`}
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-xs font-black">
              {studyTasks.length ? Math.round((completedTasks / studyTasks.length) * 100) : 0}%
            </span>
          </div>

          {/* Add Task Form */}
          <form onSubmit={handleAddTask} className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
            <input
              type="text"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              placeholder={lang === 'ar' ? 'أضف مهمة مذاكرة جديدة...' : 'Add a new study task...'}
              className="sm:col-span-6 px-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <input
              type="text"
              value={newSubject}
              onChange={(e) => setNewSubject(e.target.value)}
              placeholder={lang === 'ar' ? 'المادة (رياضيات...)' : 'Subject'}
              className="sm:col-span-3 px-3.5 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <select
              value={newPriority}
              onChange={(e) => setNewPriority(e.target.value)}
              className="sm:col-span-2 px-2.5 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold"
            >
              <option value="high">{lang === 'ar' ? 'عاجل' : 'High'}</option>
              <option value="medium">{lang === 'ar' ? 'متوسط' : 'Med'}</option>
              <option value="low">{lang === 'ar' ? 'عادي' : 'Low'}</option>
            </select>
            <button
              type="submit"
              className="sm:col-span-1 flex items-center justify-center p-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm transition"
              aria-label="Add task"
            >
              <Plus className="w-5 h-5" />
            </button>
          </form>

          {/* Task List */}
          <div className="space-y-2.5 flex-1">
            {studyTasks.map((task) => {
              const priorityBadge =
                task.priority === 'high'
                  ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                  : task.priority === 'medium'
                  ? 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                  : 'bg-sky-100 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300';

              return (
                <div
                  key={task.id}
                  className={`flex items-center justify-between gap-3 p-3.5 rounded-2xl border transition ${
                    task.completed
                      ? 'bg-emerald-50/40 dark:bg-emerald-950/20 border-emerald-200/70 dark:border-emerald-900/50 opacity-75'
                      : 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 hover:border-indigo-300'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleTask(task.id)}
                    className="flex items-start gap-3 text-start flex-1 min-w-0"
                  >
                    {task.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                    )}
                    <div className="min-w-0">
                      <p
                        className={`text-sm font-bold ${
                          task.completed
                            ? 'line-through text-slate-400'
                            : 'text-slate-800 dark:text-slate-100'
                        }`}
                      >
                        {task.title}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400">
                          {task.subject}
                        </span>
                        <span className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold ${priorityBadge}`}>
                          {task.priority === 'high'
                            ? lang === 'ar'
                              ? 'أولوية عالية'
                              : 'High'
                            : task.priority === 'medium'
                            ? lang === 'ar'
                              ? 'متوسطة'
                              : 'Medium'
                            : lang === 'ar'
                            ? 'عادية'
                            : 'Low'}
                        </span>
                      </div>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteTask(task.id)}
                    className="p-2 rounded-xl text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition"
                    aria-label="Delete task"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
