'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#151413]/70 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-sm bg-[#FFFDF9] dark:bg-[#1E1C1A] border border-[#E2DDD5] dark:border-[#2E2A26] rounded-md p-6 text-center space-y-4 animate-scale-up">
        <div className="space-y-1.5">
          <div className="font-mono text-[10px] tracking-widest uppercase font-semibold text-[#8B5E3C] dark:text-[#D4A373]">
            NEXT UP FROM ON DECK
          </div>
          <h2 className="font-serif font-semibold text-xl text-[#1F1D1A] dark:text-[#EDE8E1]">
            Today&apos;s List Complete
          </h2>
          <p className="text-xs sm:text-sm text-[#70685E] dark:text-[#8C8479] leading-relaxed">
            You finished 100% of today&apos;s tasks. OnDeck has automatically moved your next task into Today:
          </p>
        </div>

        {/* Highlight Card */}
        <div className="p-3.5 rounded-md bg-[#F2EFE9]/75 dark:bg-[#181615] border border-[#E2DDD5] dark:border-[#2E2A26] border-l-[3px] border-l-[#8B5E3C] dark:border-l-[#D4A373] text-left">
          <span className="font-mono text-[10px] tracking-widest uppercase text-[#70685E] dark:text-[#8C8479]">
            PULLED FROM ON DECK
          </span>
          <p className="font-sans font-medium text-sm sm:text-base text-[#1F1D1A] dark:text-[#EDE8E1] mt-1">
            {cleanTitle}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2 pt-1">
          <button
            type="button"
            onClick={handleGoToTask}
            className="w-full h-11 bg-[#1F1D1A] dark:bg-[#EDE8E1] text-[#FFFDF9] dark:text-[#151413] hover:opacity-90 font-mono text-xs font-semibold uppercase tracking-wider px-3.5 rounded-md transition-opacity flex items-center justify-center gap-2"
          >
            <span>View on Today&apos;s List</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={dismissCelebrationModal}
            className="w-full h-10 font-mono text-xs tracking-wider uppercase text-[#70685E] dark:text-[#8C8479] hover:text-[#1F1D1A] dark:hover:text-[#EDE8E1] transition-colors"
          >
            Dismiss
          </button>
        </div>
      </div>
    </div>
  );
};
