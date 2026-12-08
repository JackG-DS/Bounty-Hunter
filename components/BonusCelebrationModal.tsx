'use client';

import React from 'react';
import { ArrowRight, Sparkles, Layers } from 'lucide-react';
import { useTaskContext } from '@/context/TaskContext';

export const BonusCelebrationModal: React.FC = () => {
  const { celebrationModalTask, dismissCelebrationModal, setActiveTab } = useTaskContext();

  if (!celebrationModalTask) return null;

  const cleanTitle = celebrationModalTask.title.replace(/^[💰🎁]\s*/, '');

  const handleGoToTask = () => {
    dismissCelebrationModal();
    setActiveTab('today');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-fade-in">
      <div className="relative w-full max-w-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-2xl text-center space-y-4 animate-scale-up">
        <div className="w-12 h-12 mx-auto rounded-2xl bg-gradient-to-tr from-emerald-500 to-indigo-500 text-white flex items-center justify-center shadow-md shadow-indigo-500/20">
          <Sparkles className="w-6 h-6" />
        </div>

        <div className="space-y-1.5">
          <div className="text-[11px] tracking-wider uppercase font-bold text-indigo-600 dark:text-indigo-400">
            UP NEXT FROM ON DECK
          </div>
          <h2 className="font-bold text-xl text-slate-900 dark:text-white">
            Today&apos;s List Complete!
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            Great work finishing everything on your list. Here&apos;s your next task pulled from On Deck:
          </p>
        </div>

        {/* Unlocked Task Highlight Card */}
        <div className="p-3.5 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200/70 dark:border-indigo-800/50 text-left">
          <div className="inline-flex items-center gap-1 text-[10px] tracking-wider uppercase font-bold text-indigo-600 dark:text-indigo-300">
            <Layers className="w-3 h-3" />
            <span>ON DECK</span>
          </div>
          <p className="font-semibold text-sm sm:text-base text-slate-900 dark:text-white mt-1">
            {cleanTitle}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2 pt-1">
          <button
            type="button"
            onClick={handleGoToTask}
            className="w-full bg-gradient-to-r from-emerald-600 to-indigo-600 hover:opacity-95 text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow-sm transition-opacity flex items-center justify-center gap-2"
          >
            <span>View Today&apos;s List</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={dismissCelebrationModal}
            className="w-full py-1.5 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-colors"
          >
            Dismiss
          </button>
        </div>
      </div>
    </div>
  );
};
