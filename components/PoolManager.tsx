'use client';

import React, { useState } from 'react';
import { Trash2, ArrowUpRight, Plus, Layers, Sparkles } from 'lucide-react';
import { useTaskContext } from '@/context/TaskContext';

export const PoolManager: React.FC = () => {
  const [newTitle, setNewTitle] = useState('');
  const {
    poolTasks,
    addPoolTask,
    deletePoolTask,
    pullBonusTaskToToday,
    setActiveTab,
  } = useTaskContext();

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTitle.trim()) {
      addPoolTask(newTitle);
      setNewTitle('');
    }
  };

  const handleManualPull = async (id: string) => {
    await pullBonusTaskToToday(id);
    setActiveTab('today');
  };

  return (
    <div className="space-y-4">
      {/* Header card explaining how On Deck works */}
      <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-indigo-50 via-white to-slate-50 dark:from-indigo-950/40 dark:via-slate-900/90 dark:to-slate-900 border border-indigo-200/70 dark:border-indigo-800/50 shadow-xs">
        <div className="flex items-start gap-3">
          <div className="p-2.5 rounded-xl bg-indigo-600 text-white shadow-xs shrink-0">
            <Layers className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <h2 className="font-bold text-base sm:text-lg text-slate-900 dark:text-white">
                On Deck
              </h2>
              <span className="text-xs font-semibold tabular-nums px-2.5 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 border border-indigo-200/70 dark:border-indigo-800/60">
                {poolTasks.length} {poolTasks.length === 1 ? 'task' : 'tasks'}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
              Keep backlog tasks, side projects, and next-up ideas ready to go. Whenever you finish <strong>100%</strong> of today&apos;s tasks, OnDeck automatically pulls one task from here into Today.
            </p>
          </div>
        </div>

        {poolTasks.length > 0 && (
          <div className="mt-3 pt-3 border-t border-indigo-200/50 dark:border-indigo-800/40 flex items-center">
            <span className="text-xs text-indigo-700 dark:text-indigo-300 font-medium flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>Auto-pull ready when today&apos;s list is 100% complete</span>
            </span>
          </div>
        )}
      </div>

      {/* Add new On Deck task */}
      <form
        onSubmit={handleAdd}
        className="bg-white dark:bg-slate-900/90 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs focus-within:ring-2 focus-within:ring-indigo-500/30 focus-within:border-indigo-500 p-2 flex items-center gap-2 transition-all"
      >
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="Add a task to On Deck..."
          className="flex-1 min-w-0 bg-transparent text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 font-medium text-sm sm:text-base px-2.5 py-1.5 focus:outline-none"
        />
        <button
          type="submit"
          disabled={!newTitle.trim()}
          aria-label="Add task to On Deck"
          className="inline-flex items-center gap-1 bg-indigo-600 hover:bg-indigo-700 active:scale-95 disabled:opacity-40 disabled:hover:bg-indigo-600 text-white text-xs sm:text-sm font-semibold px-3.5 py-2 rounded-xl shadow-xs transition-all shrink-0"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>Add</span>
        </button>
      </form>

      {/* List of On Deck tasks */}
      <div className="space-y-2.5">
        {poolTasks.length === 0 ? (
          <div className="text-center py-10 px-4 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/40">
            <div className="w-10 h-10 mx-auto mb-2.5 rounded-2xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-slate-800 dark:text-slate-100 text-sm sm:text-base">
              Nothing on deck yet
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-xs mx-auto">
              Add upcoming tasks or side projects above so they&apos;re ready when you clear today&apos;s list.
            </p>
          </div>
        ) : (
          poolTasks.map((task) => {
            const cleanTitle = task.title.replace(/^[💰🎁]\s*/, '');
            return (
              <div
                key={task.id}
                className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-3.5 shadow-xs hover:border-slate-300 dark:hover:border-slate-700 transition-all"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-2 h-2 rounded-full bg-indigo-500 shrink-0" />
                  <span className="font-medium text-sm sm:text-base text-slate-800 dark:text-slate-100 break-words">
                    {cleanTitle}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {/* Move to Today button */}
                  <button
                    type="button"
                    onClick={() => handleManualPull(task.id)}
                    className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 bg-slate-100 hover:bg-indigo-50 dark:bg-slate-800 dark:hover:bg-indigo-950/50 text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-xl border border-slate-200/80 dark:border-slate-700 transition-colors"
                    title="Move to Today's list immediately"
                  >
                    <span>Move to Today</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-indigo-500" />
                  </button>

                  {/* Delete button */}
                  <button
                    type="button"
                    onClick={() => deletePoolTask(task.id)}
                    aria-label="Delete On Deck task"
                    className="p-1.5 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
