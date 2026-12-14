'use client';

import React, { useState } from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { TaskItem } from './TaskItem';
import { useTaskContext } from '@/context/TaskContext';
import { X, RotateCcw } from 'lucide-react';

export const WeeklyBountyLedgerCard: React.FC = () => {
  const {
    currentWeekBountyPool,
    todayBountyEarned,
    currentWeekRangeLabel,
    isSundayPoolReset,
    setActiveTab,
  } = useTaskContext();

  return (
    <section
      aria-label="Weekly bounty ledger summary"
      className="rounded-md border border-[#E2DDD5] dark:border-[#2E2A26] bg-[#FFFDF9] dark:bg-[#1E1C1A] p-4 transition-colors"
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <div>
          <p className="font-mono text-[11px] tracking-wider uppercase text-[#70685E] dark:text-[#8C8479]">
            WEEKLY BOUNTY LEDGER
          </p>
          <p className="font-mono text-xs font-medium text-[#1F1D1A] dark:text-[#EDE8E1] mt-0.5 uppercase">
            {currentWeekRangeLabel}
          </p>
        </div>

        {todayBountyEarned > 0 && (
          <span className="px-2 py-0.5 bg-[#F2EFE9]/75 dark:bg-[#181615] border border-[#E2DDD5] dark:border-[#2E2A26] rounded-[4px] font-mono text-[11px] font-semibold text-[#8B5E3C] dark:text-[#D4A373] shrink-0">
            +${todayBountyEarned} TODAY
          </span>
        )}
      </div>

      <div className="flex items-end justify-between gap-3 mt-3 pt-3 border-t border-[#E2DDD5] dark:border-[#2E2A26]">
        <div>
          <span className="font-serif text-3xl font-medium text-[#8B5E3C] dark:text-[#D4A373] tabular-nums leading-none">
            ${currentWeekBountyPool.toLocaleString()}
          </span>
          <p className="font-mono text-[11px] tracking-wider uppercase text-[#70685E] dark:text-[#8C8479] mt-1">
            {isSundayPoolReset ? 'SUNDAY EOD RESET' : 'RESETS EOD SUNDAY'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setActiveTab('history')}
          className="min-h-[40px] px-1 flex items-center font-mono text-xs font-medium text-[#1F1D1A] dark:text-[#EDE8E1] hover:text-[#8B5E3C] dark:hover:text-[#D4A373] transition-colors shrink-0"
        >
          Inspect Ledger &rarr;
        </button>
      </div>
    </section>
  );
};

export const DailyTaskList: React.FC = () => {
  const {
    todaysTasks,
    reorderDailyTasks,
    rolloverReport,
    dismissRolloverReport,
    isTodayAllCompleted,
    clearAllDailyTasks,
    poolTasks,
    endDay,
    resumeDay,
    isDayEnded,
  } = useTaskContext();

  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [isClearing, setIsClearing] = useState(false);

  const [showEndDayConfirm, setShowEndDayConfirm] = useState(false);
  const [isEndingDay, setIsEndingDay] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(TouchSensor, {
      activationConstraint: {
        delay: 150,
        tolerance: 6,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      reorderDailyTasks(String(active.id), String(over.id));
    }
  };

  const handleConfirmClear = async () => {
    setIsClearing(true);
    try {
      await clearAllDailyTasks();
    } finally {
      setIsClearing(false);
      setShowClearConfirm(false);
    }
  };

  const handleConfirmEndDay = async () => {
    setIsEndingDay(true);
    try {
      await endDay();
    } finally {
      setIsEndingDay(false);
      setShowEndDayConfirm(false);
    }
  };

  return (
    <section aria-label="Daily task board" className="space-y-3">
      {/* Rollover Alert Banner */}
      {rolloverReport && rolloverReport.migratedCount > 0 && (
        <div className="flex items-center justify-between gap-2 p-3.5 bg-[#FFFDF9] dark:bg-[#1E1C1A] border border-[#E2DDD5] dark:border-[#2E2A26] border-l-[3px] border-l-[#8B5E3C] dark:border-l-[#D4A373] rounded-md animate-fade-in">
          <div className="min-w-0">
            <p className="font-serif font-semibold text-sm text-[#1F1D1A] dark:text-[#EDE8E1]">
              Unfinished Tasks Carried Forward
            </p>
            <p className="font-mono text-xs tracking-wider text-[#70685E] dark:text-[#8C8479] mt-0.5">
              {rolloverReport.migratedCount} open{' '}
              {rolloverReport.migratedCount === 1 ? 'task' : 'tasks'} from yesterday moved to today&apos;s ledger.
            </p>
          </div>
          <button
            type="button"
            onClick={dismissRolloverReport}
            className="w-10 h-10 flex items-center justify-center text-[#70685E] dark:text-[#8C8479] hover:text-[#1F1D1A] dark:hover:text-[#EDE8E1] transition-colors shrink-0"
            aria-label="Dismiss banner"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Day Ended Banner */}
      {isDayEnded && (
        <div className="p-4 rounded-md bg-[#FFFDF9] dark:bg-[#1E1C1A] border border-[#E2DDD5] dark:border-[#2E2A26] text-center animate-fade-in space-y-3">
          <div>
            <h3 className="font-serif font-semibold text-base text-[#1F1D1A] dark:text-[#EDE8E1]">
              Day Closed for the Evening
            </h3>
            <p className="text-xs text-[#70685E] dark:text-[#8C8479] mt-1 max-w-sm mx-auto">
              Today&apos;s ledger is closed. Scheduled tasks and hourly bounty decay resume at rollover.
            </p>
          </div>
          <button
            type="button"
            onClick={resumeDay}
            className="h-10 inline-flex items-center gap-1.5 font-mono text-xs tracking-wider uppercase font-semibold px-3.5 rounded-md bg-[#F7F5F0] dark:bg-[#151413] text-[#1F1D1A] dark:text-[#EDE8E1] border border-[#E2DDD5] dark:border-[#2E2A26] hover:border-[#1F1D1A] dark:hover:border-[#EDE8E1] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#8B5E3C] dark:text-[#D4A373]" />
            <span>Reopen Day</span>
          </button>
        </div>
      )}

      {/* All Completed Banner */}
      {!isDayEnded && isTodayAllCompleted && poolTasks.length === 0 && (
        <div className="p-4 rounded-md bg-[#FFFDF9] dark:bg-[#1E1C1A] border border-[#E2DDD5] dark:border-[#2E2A26] border-l-[3px] border-l-[#4A6B53] dark:border-l-[#6B9075] animate-fade-in">
          <h3 className="font-serif font-semibold text-base text-[#1F1D1A] dark:text-[#EDE8E1]">
            Today&apos;s Ledger Complete
          </h3>
          <p className="font-mono text-xs tracking-wider text-[#70685E] dark:text-[#8C8479] mt-0.5">
            Every task and standing bounty on today&apos;s board has been claimed.
          </p>
        </div>
      )}

      {/* Section Header Row with Hairline Rule & 40px Actions */}
      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#E2DDD5] dark:border-[#2E2A26]">
        <h2 className="font-serif font-semibold text-lg tracking-tight uppercase text-[#1F1D1A] dark:text-[#EDE8E1]">
          Today&apos;s Tasks ({todaysTasks.length})
        </h2>

        <div className="flex items-center gap-1.5">
          {!isDayEnded ? (
            <button
              type="button"
              onClick={() => setShowEndDayConfirm(true)}
              className="h-10 px-3 rounded-md border border-[#E2DDD5] dark:border-[#2E2A26] bg-[#FFFDF9] dark:bg-[#1E1C1A] font-mono text-xs tracking-wider text-[#1F1D1A] dark:text-[#EDE8E1] hover:bg-[#F2EFE9]/75 dark:hover:bg-[#181615] transition-colors"
              aria-label="End Day"
              title="Close today's ledger and pause new pool draws"
            >
              End Day
            </button>
          ) : (
            <button
              type="button"
              onClick={resumeDay}
              className="h-10 px-3 rounded-md border border-[#E2DDD5] dark:border-[#2E2A26] bg-[#FFFDF9] dark:bg-[#1E1C1A] font-mono text-xs tracking-wider text-[#8B5E3C] dark:text-[#D4A373] hover:bg-[#F2EFE9]/75 dark:hover:bg-[#181615] transition-colors"
              aria-label="Reopen Day"
            >
              Reopen Day
            </button>
          )}

          {todaysTasks.length > 0 && (
            <button
              type="button"
              onClick={() => setShowClearConfirm(true)}
              className="h-10 px-3 rounded-md border border-[#E2DDD5] dark:border-[#2E2A26] bg-[#FFFDF9] dark:bg-[#1E1C1A] font-mono text-xs tracking-wider text-[#9E2A2B] dark:text-[#C94A4B] hover:bg-[#9E2A2B]/10 dark:hover:bg-[#C94A4B]/10 transition-colors"
              aria-label="Clear all tasks from today"
            >
              Clear All
            </button>
          )}
        </div>
      </div>

      {/* End Day Confirmation Modal */}
      {showEndDayConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#151413]/70 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-sm bg-[#FFFDF9] dark:bg-[#1E1C1A] border border-[#E2DDD5] dark:border-[#2E2A26] rounded-md p-5 text-center space-y-4 animate-scale-up">
            <div className="space-y-1.5">
              <h3 className="font-serif font-semibold text-lg text-[#1F1D1A] dark:text-[#EDE8E1]">
                End Day for Today?
              </h3>
              <p className="text-xs text-[#70685E] dark:text-[#8C8479] leading-relaxed">
                This closes today&apos;s active board and pauses automatic On Deck bonus draws until tomorrow&apos;s rollover.
              </p>
            </div>
            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => setShowEndDayConfirm(false)}
                disabled={isEndingDay}
                className="flex-1 h-10 font-mono text-xs uppercase tracking-wider rounded-md border border-[#E2DDD5] dark:border-[#2E2A26] text-[#70685E] dark:text-[#8C8479] hover:text-[#1F1D1A] dark:hover:text-[#EDE8E1] transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmEndDay}
                disabled={isEndingDay}
                className="flex-1 h-10 bg-[#1F1D1A] dark:bg-[#EDE8E1] text-[#FFFDF9] dark:text-[#151413] hover:opacity-90 font-mono text-xs font-semibold uppercase tracking-wider px-3.5 rounded-md transition-opacity"
              >
                {isEndingDay ? 'Closing...' : 'End Day'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Clear All Confirmation Modal */}
      {showClearConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#151413]/70 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-sm bg-[#FFFDF9] dark:bg-[#1E1C1A] border border-[#E2DDD5] dark:border-[#2E2A26] rounded-md p-5 text-center space-y-4 animate-scale-up">
            <div className="space-y-1.5">
              <h3 className="font-serif font-semibold text-lg text-[#1F1D1A] dark:text-[#EDE8E1]">
                Clear All Tasks for Today?
              </h3>
              <p className="text-xs text-[#70685E] dark:text-[#8C8479] leading-relaxed">
                This removes every entry from today&apos;s ledger. This action cannot be undone.
              </p>
            </div>
            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => setShowClearConfirm(false)}
                disabled={isClearing}
                className="flex-1 h-10 font-mono text-xs uppercase tracking-wider rounded-md border border-[#E2DDD5] dark:border-[#2E2A26] text-[#70685E] dark:text-[#8C8479] hover:text-[#1F1D1A] dark:hover:text-[#EDE8E1] transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmClear}
                disabled={isClearing}
                className="flex-1 h-10 font-mono text-xs font-semibold uppercase tracking-wider rounded-md bg-[#9E2A2B] dark:bg-[#C94A4B] text-[#FFFDF9] hover:opacity-90 transition-opacity"
              >
                {isClearing ? 'Clearing...' : 'Confirm Clear'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Empty State or Separated Archival Task Slips */}
      {todaysTasks.length === 0 ? (
        <div className="text-center py-10 px-4 rounded-md border border-[#E2DDD5] dark:border-[#2E2A26] bg-[#FFFDF9] dark:bg-[#1E1C1A]">
          <h3 className="font-serif font-semibold text-[#1F1D1A] dark:text-[#EDE8E1] text-base">
            Your list is clear
          </h3>
          <p className="font-mono text-xs tracking-wider text-[#70685E] dark:text-[#8C8479] mt-1.5 max-w-xs mx-auto">
            Add a task above to start today&apos;s ledger, or pull one from On Deck.
          </p>
        </div>
      ) : (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={todaysTasks.map((t) => t.id)}
            strategy={verticalListSortingStrategy}
          >
            <div className="space-y-2">
              {todaysTasks.map((task) => (
                <TaskItem key={task.id} task={task} />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      )}
    </section>
  );
};
