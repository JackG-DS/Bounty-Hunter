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
    <div className="space-y-4">
      {/* Editorial Header */}
      <div className="p-4 rounded-md bg-[#FFFDF9] dark:bg-[#1E1C1A] border border-[#E2DDD5] dark:border-[#2E2A26]">
        <div className="flex items-baseline justify-between gap-2 flex-wrap">
          <h2 className="font-serif font-semibold text-lg text-[#1F1D1A] dark:text-[#EDE8E1]">
            On Deck
          </h2>
          <span className="font-mono text-[11px] tracking-wider px-2 py-0.5 rounded-[4px] border border-[#E2DDD5] dark:border-[#2E2A26] bg-[#F7F5F0] dark:bg-[#151413] text-[#8B5E3C] dark:text-[#D4A373] font-semibold">
            {poolTasks.length} {poolTasks.length === 1 ? 'TASK' : 'TASKS'}
          </span>
        </div>
        <p className="text-xs sm:text-sm text-[#70685E] dark:text-[#8C8479] mt-1.5 leading-relaxed">
          Keep backlog tasks, side projects, and next-up ideas ready to go. Whenever you finish{' '}
          <strong className="text-[#1F1D1A] dark:text-[#EDE8E1]">100%</strong> of today&apos;s tasks, OnDeck automatically pulls one task from here into Today.
        </p>
      </div>

      {/* Integrated Single-Row Add Form */}
      <form
        onSubmit={handleAdd}
        className="bg-[#FFFDF9] dark:bg-[#1E1C1A] rounded-md border border-[#E2DDD5] dark:border-[#2E2A26] focus-within:border-[#1F1D1A] dark:focus-within:border-[#EDE8E1] transition-colors flex items-center h-12 overflow-hidden"
      >
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="Add a task to On Deck..."
          className="flex-1 min-w-0 h-full bg-transparent text-[#1F1D1A] dark:text-[#EDE8E1] placeholder-[#70685E]/70 dark:placeholder-[#8C8479]/70 font-sans text-sm px-3.5 focus:outline-none"
        />
        <button
          type="submit"
          disabled={!newTitle.trim()}
          aria-label="Add task to On Deck"
          className="h-full px-4 sm:px-5 bg-[#1F1D1A] dark:bg-[#EDE8E1] text-[#FFFDF9] dark:text-[#151413] hover:opacity-90 disabled:opacity-40 font-mono text-xs font-semibold tracking-wider transition-opacity shrink-0"
        >
          Add
        </button>
      </form>

      {/* Separated Archival Slips */}
      {poolTasks.length === 0 ? (
        <div className="text-center py-10 px-4 rounded-md border border-[#E2DDD5] dark:border-[#2E2A26] bg-[#FFFDF9] dark:bg-[#1E1C1A]">
          <h3 className="font-serif font-semibold text-[#1F1D1A] dark:text-[#EDE8E1] text-base">
            On Deck is empty
          </h3>
          <p className="font-mono text-xs tracking-wider text-[#70685E] dark:text-[#8C8479] mt-1.5 max-w-xs mx-auto">
            Add next-up tasks above so they can automatically rotate in when you finish Today&apos;s list.
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {poolTasks.map((task) => {
            const cleanTitle = task.title.replace(/^[💰🎁]\s*/, '');
            return (
              <div
                key={task.id}
                className="flex items-center justify-between gap-2.5 rounded-md border border-[#E2DDD5] dark:border-[#2E2A26] bg-[#FFFDF9] dark:bg-[#1E1C1A] px-3.5 py-2 hover:border-[#70685E]/50 dark:hover:border-[#8C8479]/50 transition-colors"
              >
                <span className="font-sans font-medium text-[15px] text-[#1F1D1A] dark:text-[#EDE8E1] break-words min-w-0 flex-1">
                  {cleanTitle}
                </span>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleManualPull(task.id)}
                    className="h-10 inline-flex items-center gap-1 font-mono text-[11px] tracking-wider uppercase px-2.5 bg-[#F7F5F0] dark:bg-[#151413] text-[#1F1D1A] dark:text-[#EDE8E1] hover:border-[#1F1D1A] dark:hover:border-[#EDE8E1] rounded-md border border-[#E2DDD5] dark:border-[#2E2A26] transition-colors"
                    title="Move to Today immediately"
                  >
                    <span>Move Today</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#8B5E3C] dark:text-[#D4A373]" />
                  </button>

                  <button
                    type="button"
                    onClick={() => deletePoolTask(task.id)}
                    aria-label="Delete queued task"
                    className="w-10 h-10 flex items-center justify-center text-[#70685E] dark:text-[#8C8479] hover:text-[#9E2A2B] dark:hover:text-[#C94A4B] rounded-md transition-colors"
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
