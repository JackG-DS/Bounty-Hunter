'use client';

import React, { useState } from 'react';
import { Trash2, ArrowUpRight } from 'lucide-react';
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
    <div className="space-y-5">
      {/* Editorial Header */}
      <div className="p-4 rounded bg-[#FFFDF9] dark:bg-[#1E1C1A] border border-[#E2DDD5] dark:border-[#2E2A26]">
        <div className="flex items-baseline justify-between gap-2 flex-wrap">
          <h2 className="font-serif font-semibold text-lg text-[#1F1D1A] dark:text-[#EDE8E1]">
            On Deck &mdash; Bonus Pool
          </h2>
          <span className="font-mono text-[11px] tracking-wider px-2 py-0.5 rounded-[2px] border border-[#E2DDD5] dark:border-[#2E2A26] bg-[#F7F5F0] dark:bg-[#151413] text-[#8B5E3C] dark:text-[#D4A373] font-semibold">
            {poolTasks.length} {poolTasks.length === 1 ? 'TASK' : 'TASKS'}
          </span>
        </div>
        <p className="text-xs sm:text-sm text-[#70685E] dark:text-[#8C8479] mt-1.5 leading-relaxed">
          Stage supplemental tasks here. Each On Deck bonus task carries a fixed{' '}
          <strong className="font-mono text-[#8B5E3C] dark:text-[#D4A373]">$10</strong>{' '}
          bounty (no hourly decay). When 100% of Today&apos;s Tasks are completed, one task from On Deck is automatically promoted to your board.
        </p>
      </div>

      {/* Integrated Single-Row Add Form */}
      <form
        onSubmit={handleAdd}
        className="bg-[#FFFDF9] dark:bg-[#1E1C1A] rounded border border-[#E2DDD5] dark:border-[#2E2A26] focus-within:border-[#8B5E3C] dark:focus-within:border-[#D4A373] transition-colors flex items-center min-h-[48px] overflow-hidden"
      >
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="Add a $10 bonus task to On Deck..."
          className="flex-1 min-w-0 h-12 bg-transparent text-[#1F1D1A] dark:text-[#EDE8E1] placeholder-[#70685E]/70 dark:placeholder-[#8C8479]/70 font-sans text-sm sm:text-[15px] px-3.5 focus:outline-none"
        />
        <span className="w-px h-6 bg-[#E2DDD5] dark:bg-[#2E2A26] shrink-0" />
        <span className="font-mono text-xs tracking-wider font-semibold text-[#8B5E3C] dark:text-[#D4A373] px-3 select-none shrink-0">
          $10
        </span>
        <button
          type="submit"
          disabled={!newTitle.trim()}
          aria-label="Add task to On Deck"
          className="h-12 px-4 sm:px-5 bg-[#1F1D1A] dark:bg-[#EDE8E1] text-[#FFFDF9] dark:text-[#151413] hover:opacity-90 disabled:opacity-35 font-mono text-xs font-semibold uppercase tracking-wider transition-opacity shrink-0"
        >
          Add
        </button>
      </form>

      {/* Unified Horizontal-Ruled List */}
      {poolTasks.length === 0 ? (
        <div className="text-center py-10 px-4 rounded border border-[#E2DDD5] dark:border-[#2E2A26] bg-[#FFFDF9] dark:bg-[#1E1C1A]">
          <h3 className="font-serif font-semibold text-[#1F1D1A] dark:text-[#EDE8E1] text-base">
            On Deck is Empty
          </h3>
          <p className="font-mono text-xs tracking-wider text-[#70685E] dark:text-[#8C8479] mt-1.5 max-w-xs mx-auto">
            Add secondary tasks above to draw from automatically whenever today&apos;s board is cleared.
          </p>
        </div>
      ) : (
        <div className="rounded border border-[#E2DDD5] dark:border-[#2E2A26] bg-[#FFFDF9] dark:bg-[#1E1C1A] divide-y divide-[#E2DDD5] dark:divide-[#2E2A26] overflow-hidden">
          {poolTasks.map((task) => {
            const cleanTitle = task.title.replace(/^[💰🎁]\s*/, '');
            return (
              <div
                key={task.id}
                className="flex items-center justify-between gap-2.5 px-3.5 py-2 hover:bg-[#F2EFE9]/35 dark:hover:bg-[#2B2A28]/35 transition-colors"
              >
                <div className="flex items-baseline gap-2.5 min-w-0 flex-1 flex-wrap">
                  <span className="font-sans text-sm sm:text-[15px] text-[#1F1D1A] dark:text-[#EDE8E1] break-words">
                    {cleanTitle}
                  </span>
                  <span
                    className="font-mono text-xs tracking-wider font-semibold text-[#8B5E3C] dark:text-[#D4A373] shrink-0"
                    title="Fixed $10 bonus reward (no decay)"
                  >
                    $10
                  </span>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleManualPull(task.id)}
                    className="h-10 inline-flex items-center gap-1 font-mono text-[11px] tracking-wider uppercase px-2.5 bg-[#F7F5F0] dark:bg-[#151413] text-[#1F1D1A] dark:text-[#EDE8E1] hover:border-[#8B5E3C] dark:hover:border-[#D4A373] rounded border border-[#E2DDD5] dark:border-[#2E2A26] transition-colors"
                    title="Move to Today immediately"
                  >
                    <span>Move Today</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#8B5E3C] dark:text-[#D4A373]" />
                  </button>

                  <button
                    type="button"
                    onClick={() => deletePoolTask(task.id)}
                    aria-label="Delete bonus task"
                    className="w-10 h-10 flex items-center justify-center text-[#70685E] dark:text-[#8C8479] hover:text-[#9E2A2B] dark:hover:text-[#C94A4B] rounded transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
