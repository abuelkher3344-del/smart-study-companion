import React, { useState } from 'react';
import { ZoomIn, ZoomOut, RotateCcw, ChevronDown, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';

const BRANCH_COLORS = [
  {
    border: 'border-indigo-400 dark:border-indigo-500',
    bg: 'bg-indigo-50 dark:bg-indigo-950/60',
    dot: 'bg-indigo-500',
    text: 'text-indigo-800 dark:text-indigo-200',
    leafBg: 'bg-white dark:bg-slate-900 border-indigo-200 dark:border-indigo-800/70',
  },
  {
    border: 'border-emerald-400 dark:border-emerald-500',
    bg: 'bg-emerald-50 dark:bg-emerald-950/60',
    dot: 'bg-emerald-500',
    text: 'text-emerald-800 dark:text-emerald-200',
    leafBg: 'bg-white dark:bg-slate-900 border-emerald-200 dark:border-emerald-800/70',
  },
  {
    border: 'border-amber-400 dark:border-amber-500',
    bg: 'bg-amber-50 dark:bg-amber-950/60',
    dot: 'bg-amber-500',
    text: 'text-amber-800 dark:text-amber-200',
    leafBg: 'bg-white dark:bg-slate-900 border-amber-200 dark:border-amber-800/70',
  },
  {
    border: 'border-rose-400 dark:border-rose-500',
    bg: 'bg-rose-50 dark:bg-rose-950/60',
    dot: 'bg-rose-500',
    text: 'text-rose-800 dark:text-rose-200',
    leafBg: 'bg-white dark:bg-slate-900 border-rose-200 dark:border-rose-800/70',
  },
  {
    border: 'border-sky-400 dark:border-sky-500',
    bg: 'bg-sky-50 dark:bg-sky-950/60',
    dot: 'bg-sky-500',
    text: 'text-sky-800 dark:text-sky-200',
    leafBg: 'bg-white dark:bg-slate-900 border-sky-200 dark:border-sky-800/70',
  },
];

export default function MindMapView({ data }) {
  const { lang } = useApp();
  const [zoom, setZoom] = useState(1);
  const [collapsed, setCollapsed] = useState({});
  const [selectedNode, setSelectedNode] = useState(null);

  if (!data || !data.label) return null;

  const toggleBranch = (idx) => {
    setCollapsed((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const branches = Array.isArray(data.children) ? data.children : [];

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
        <p className="text-xs font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-indigo-500" />
          {lang === 'ar'
            ? 'انقر على أي فرع لطيّه أو فتحه، أو اضغط على أي عقدة للتركيز عليها'
            : 'Click any branch to collapse/expand, or click any node to inspect it'}
        </p>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.75, +(z - 0.1).toFixed(2)))}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition"
            title="Zoom out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <span className="text-xs font-extrabold w-12 text-center">{Math.round(zoom * 100)}%</span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.25, +(z + 0.1).toFixed(2)))}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition"
            title="Zoom in"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              setZoom(1);
              setCollapsed({});
              setSelectedNode(null);
            }}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition"
            title="Reset"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Interactive Canvas */}
      <div className="overflow-x-auto rounded-2xl bg-slate-50/90 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-7">
        <div
          className="transition-transform origin-top duration-200 flex flex-col items-center gap-6 min-w-[300px]"
          style={{ transform: `scale(${zoom})` }}
        >
          {/* Central Root Node */}
          <button
            type="button"
            onClick={() =>
              setSelectedNode({
                title: data.label,
                path: lang === 'ar' ? 'العقدة المركزية للدرس' : 'Central Lesson Root',
              })
            }
            className="relative px-7 py-4 rounded-3xl bg-gradient-to-r from-indigo-600 via-violet-600 to-sky-500 text-white font-black text-base sm:text-lg shadow-lg shadow-indigo-500/30 hover:scale-105 transition"
          >
            {data.label}
          </button>

          {/* Vertical connector */}
          <div className="w-0.5 h-5 -my-4 bg-gradient-to-b from-indigo-500 to-slate-300 dark:to-slate-700" />

          {/* Branches Grid */}
          <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4">
            {branches.map((branch, idx) => {
              const palette = BRANCH_COLORS[idx % BRANCH_COLORS.length];
              const isCollapsed = Boolean(collapsed[idx]);
              const leaves = Array.isArray(branch.children) ? branch.children : [];

              return (
                <div
                  key={idx}
                  className={`rounded-2xl border-2 ${palette.border} ${palette.bg} p-4 transition-all`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      toggleBranch(idx);
                      setSelectedNode({
                        title: branch.label,
                        path: `${data.label} ← ${branch.label}`,
                      });
                    }}
                    className="w-full flex items-center justify-between gap-2 text-start"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className={`w-3 h-3 rounded-full shrink-0 ${palette.dot}`} />
                      <span className={`font-extrabold text-sm sm:text-base ${palette.text}`}>
                        {branch.label}
                      </span>
                    </div>
                    <span className="p-1 rounded-lg bg-white/60 dark:bg-slate-900/50 text-slate-600 dark:text-slate-300">
                      {isCollapsed ? (
                        lang === 'ar' ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </span>
                  </button>

                  {!isCollapsed && leaves.length > 0 && (
                    <div className="mt-3 ps-5 space-y-2 border-s-2 border-dashed border-slate-300 dark:border-slate-700">
                      {leaves.map((leaf, leafIdx) => (
                        <button
                          key={leafIdx}
                          type="button"
                          onClick={() =>
                            setSelectedNode({
                              title: leaf.label,
                              path: `${data.label} ← ${branch.label} ← ${leaf.label}`,
                            })
                          }
                          className={`w-full text-start px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 hover:scale-[1.01] hover:shadow-xs transition ${palette.leafBg}`}
                        >
                          {leaf.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Selected Node Inspector */}
      {selectedNode && (
        <div className="p-3.5 rounded-2xl bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200 dark:border-indigo-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 animate-pop-in">
          <div>
            <p className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400">
              {selectedNode.path}
            </p>
            <p className="text-sm font-extrabold text-slate-900 dark:text-white mt-0.5">
              {selectedNode.title}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setSelectedNode(null)}
            className="text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-white self-end sm:self-center"
          >
            {lang === 'ar' ? 'إغلاق' : 'Dismiss'}
          </button>
        </div>
      )}
    </div>
  );
}
