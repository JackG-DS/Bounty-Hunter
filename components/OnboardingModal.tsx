'use client';

import React, { useEffect } from 'react';
import { CheckSquare, Layers, Repeat, ArrowRight, X } from 'lucide-react';
import { useTaskContext } from '@/context/TaskContext';

export const OnboardingModal: React.FC = () => {
  const { isOnboardingOpen, dismissOnboarding, celebrationModalTask } = useTaskContext();

  useEffect(() => {
    if (!isOnboardingOpen || celebrationModalTask) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        dismissOnboarding();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOnboardingOpen, celebrationModalTask, dismissOnboarding]);

  if (!isOnboardingOpen || celebrationModalTask) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#151413]/70 backdrop-blur-sm animate-fade-in"
      onClick={dismissOnboarding}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="onboarding-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md bg-[#FFFDF9] dark:bg-[#1E1C1A] border border-[#E2DDD5] dark:border-[#2E2A26] rounded-md p-5 sm:p-6 space-y-5 animate-scale-up max-h-[90vh] overflow-y-auto"
      >
        <button
          type="button"
          onClick={dismissOnboarding}
          aria-label="Close welcome guide"
          className="absolute top-3 right-3 w-10 h-10 flex items-center justify-center rounded-md text-[#70685E] dark:text-[#8C8479] hover:text-[#1F1D1A] dark:hover:text-[#EDE8E1] hover:bg-[#F2EFE9]/75 dark:hover:bg-[#181615] transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="space-y-2 pr-8">
          <div className="flex items-center gap-3">
            <img
              src="/icons/icon-192.png"
              alt="OnDeck"
              className="w-10 h-10 rounded-full border border-[#E2DDD5] dark:border-[#2E2A26] shrink-0"
            />
            <div className="min-w-0">
              <div className="font-mono text-[10px] tracking-widest uppercase font-semibold text-[#8B5E3C] dark:text-[#D4A373]">
                WELCOME TO ONDECK
              </div>
              <h2
                id="onboarding-modal-title"
                className="font-serif font-semibold text-xl text-[#1F1D1A] dark:text-[#EDE8E1] leading-tight"
              >
                How OnDeck Works
              </h2>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-[#70685E] dark:text-[#8C8479] leading-relaxed">
            A simple daily task system built around three lists.
          </p>
        </div>

        {/* Three Feature Slips */}
        <div className="space-y-2.5">
          {/* Today & Tomorrow */}
          <div className="relative overflow-hidden rounded-md bg-[#F2EFE9]/75 dark:bg-[#181615] border border-[#E2DDD5] dark:border-[#2E2A26] p-3.5 pl-4">
            <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#1F1D1A] dark:bg-[#EDE8E1]" />
            <div className="flex items-start gap-3">
              <CheckSquare className="w-4 h-4 text-[#1F1D1A] dark:text-[#EDE8E1] shrink-0 mt-0.5" />
              <div className="space-y-1 min-w-0">
                <div className="font-mono text-[10px] tracking-widest uppercase text-[#70685E] dark:text-[#8C8479]">
                  MAIN PAGE
                </div>
                <h3 className="font-serif font-semibold text-sm sm:text-base text-[#1F1D1A] dark:text-[#EDE8E1] leading-snug">
                  Today &amp; Tomorrow
                </h3>
                <p className="text-xs text-[#70685E] dark:text-[#8C8479] leading-relaxed">
                  The main page holds Today&apos;s Tasks and a Tomorrow section so you can focus on today while staging upcoming tasks for tomorrow. Any unfinished tasks roll over automatically each day.
                </p>
              </div>
            </div>
          </div>

          {/* On Deck */}
          <div className="relative overflow-hidden rounded-md bg-[#F2EFE9]/75 dark:bg-[#181615] border border-[#E2DDD5] dark:border-[#2E2A26] p-3.5 pl-4">
            <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#8B5E3C] dark:bg-[#D4A373]" />
            <div className="flex items-start gap-3">
              <Layers className="w-4 h-4 text-[#8B5E3C] dark:text-[#D4A373] shrink-0 mt-0.5" />
              <div className="space-y-1 min-w-0">
                <div className="font-mono text-[10px] tracking-widest uppercase text-[#70685E] dark:text-[#8C8479]">
                  NEXT-UP QUEUE
                </div>
                <h3 className="font-serif font-semibold text-sm sm:text-base text-[#1F1D1A] dark:text-[#EDE8E1] leading-snug">
                  On Deck
                </h3>
                <p className="text-xs text-[#70685E] dark:text-[#8C8479] leading-relaxed">
                  On Deck holds extra tasks waiting in the wings. Once you finish all of today&apos;s tasks, one is randomly pulled from On Deck onto today&apos;s list.
                </p>
              </div>
            </div>
          </div>

          {/* Recurring */}
          <div className="relative overflow-hidden rounded-md bg-[#F2EFE9]/75 dark:bg-[#181615] border border-[#E2DDD5] dark:border-[#2E2A26] p-3.5 pl-4">
            <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#4A6B53] dark:bg-[#6B9075]" />
            <div className="flex items-start gap-3">
              <Repeat className="w-4 h-4 text-[#4A6B53] dark:text-[#6B9075] shrink-0 mt-0.5" />
              <div className="space-y-1 min-w-0">
                <div className="font-mono text-[10px] tracking-widest uppercase text-[#70685E] dark:text-[#8C8479]">
                  ON A SCHEDULE
                </div>
                <h3 className="font-serif font-semibold text-sm sm:text-base text-[#1F1D1A] dark:text-[#EDE8E1] leading-snug">
                  Recurring
                </h3>
                <p className="text-xs text-[#70685E] dark:text-[#8C8479] leading-relaxed">
                  Recurring holds daily or weekly tasks that automatically appear on your list according to their schedule.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Action & Footer Note */}
        <div className="space-y-2.5 pt-1">
          <button
            type="button"
            onClick={dismissOnboarding}
            className="w-full h-11 bg-[#1F1D1A] dark:bg-[#EDE8E1] text-[#FFFDF9] dark:text-[#151413] hover:opacity-90 font-mono text-xs font-semibold uppercase tracking-wider px-3.5 rounded-md transition-opacity flex items-center justify-center gap-2"
          >
            <span>Get Started</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <p className="text-center font-mono text-[10px] tracking-wider text-[#70685E] dark:text-[#8C8479]">
            You can revisit this guide anytime in Settings.
          </p>
        </div>
      </div>
    </div>
  );
};
