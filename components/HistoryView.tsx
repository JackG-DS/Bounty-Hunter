'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Check, Flame, Calendar, CheckCircle2 } from 'lucide-react';
import { useTaskContext } from '@/context/TaskContext';
import { formatReadableDate, getTodayDateString } from '@/lib/storage';

export const HistoryView: React.FC = () => {
  const { historyDates, getTasksForDate, streakCount, dailyTasks } = useTaskContext();
  const todayStr = getTodayDateString();
  const pastDates = historyDates.filter((d) => d !== todayStr);

  const [expandedDates, setExpandedDates] = useState<Record<string, boolean>>(() => {
    if (pastDates.length > 0) {
      return { [pastDates[0]]: true };
    }
    return {};
  });

  const toggleExpand = (date: string) => {
    setExpandedDates((prev) => ({
      ...prev,
      [date]: !prev[date],
    }));
  };

  const totalCompletedTasks = dailyTasks.filter((t) => t.completed).length;

  return (
    <div className="space-y-5 pb-12">
      {/* Overview Header */}
      <div className="border-b border-[#E2DDD5] dark:border-[#2E2A26] pb-3">
        <h2 className="font-serif font-semibold text-xl text-[#1F1D1A] dark:text-[#EDE8E1]">
          History
        </h2>
        <p className="text-xs sm:text-sm text-[#70685E] dark:text-[#8C8479] mt-0.5">
          Review past days and track your completion consistency.
        </p>
      </div>

      {/* 3-Card Editorial KPI Summary Strip */}
      <div className="grid grid-cols-3 gap-2.5">
        <div className="p-3.5 rounded-md bg-[#FFFDF9] dark:bg-[#1E1C1A] border border-[#E2DDD5] dark:border-[#2E2A26]">
          <div className="flex items-center gap-1.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-[#70685E] dark:text-[#8C8479]">
            <Flame className="w-3.5 h-3.5 text-[#8B5E3C] dark:text-[#D4A373] shrink-0" />
            <span className="truncate">Streak</span>
          </div>
          <p className="font-serif text-2xl sm:text-3xl font-medium text-[#1F1D1A] dark:text-[#EDE8E1] mt-1 tabular-nums">
            {streakCount}d
          </p>
        </div>

        <div className="p-3.5 rounded-md bg-[#FFFDF9] dark:bg-[#1E1C1A] border border-[#E2DDD5] dark:border-[#2E2A26]">
          <div className="flex items-center gap-1.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-[#70685E] dark:text-[#8C8479]">
            <Calendar className="w-3.5 h-3.5 text-[#4A6278] dark:text-[#6C8CA8] shrink-0" />
            <span className="truncate">Days</span>
          </div>
          <p className="font-serif text-2xl sm:text-3xl font-medium text-[#1F1D1A] dark:text-[#EDE8E1] mt-1 tabular-nums">
            {pastDates.length}
          </p>
        </div>

        <div className="p-3.5 rounded-md bg-[#FFFDF9] dark:bg-[#1E1C1A] border border-[#E2DDD5] dark:border-[#2E2A26]">
          <div className="flex items-center gap-1.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-[#70685E] dark:text-[#8C8479]">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#4A6B53] dark:text-[#6B9075] shrink-0" />
            <span className="truncate">Done</span>
          </div>
          <p className="font-serif text-2xl sm:text-3xl font-medium text-[#1F1D1A] dark:text-[#EDE8E1] mt-1 tabular-nums">
            {totalCompletedTasks}
          </p>
        </div>
      </div>

      {/* Past Daily Logs */}
      {pastDates.length === 0 ? (
        <div className="text-center py-10 px-4 rounded-md border border-[#E2DDD5] dark:border-[#2E2A26] bg-[#FFFDF9] dark:bg-[#1E1C1A]">
          <h3 className="font-serif font-semibold text-[#1F1D1A] dark:text-[#EDE8E1] text-base">
            No past days yet
          </h3>
          <p className="font-mono text-xs tracking-wider text-[#70685E] dark:text-[#8C8479] mt-1.5 max-w-xs mx-auto">
            Your completed daily lists will appear here as each day wraps up.
          </p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {pastDates.map((date) => {
            const tasks = getTasksForDate(date);
            const completed = tasks.filter((t) => t.completed).length;
            const total = tasks.length;
            const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
            const isExpanded = !!expandedDates[date];

            return (
              <div
                key={date}
                className="rounded-md border border-[#E2DDD5] dark:border-[#2E2A26] bg-[#FFFDF9] dark:bg-[#1E1C1A] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggleExpand(date)}
                  className="w-full min-h-[52px] px-4 py-3 flex items-center justify-between text-left hover:bg-[#F2EFE9]/50 dark:hover:bg-[#181615] transition-colors"
                >
                  <div>
                    <h4 className="font-serif font-semibold text-sm sm:text-base text-[#1F1D1A] dark:text-[#EDE8E1]">
                      {formatReadableDate(date)}
                    </h4>
                    <p className="font-mono text-[11px] tracking-wider text-[#70685E] dark:text-[#8C8479] mt-0.5 uppercase">
                      {completed} of {total} completed
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={`font-mono text-xs tracking-wider font-semibold px-2 py-0.5 rounded-[4px] border ${
                        pct === 100
                          ? 'border-[#4A6B53]/50 dark:border-[#6B9075]/50 bg-[#F2EFE9]/75 dark:bg-[#151413] text-[#4A6B53] dark:text-[#6B9075]'
                          : 'border-[#E2DDD5] dark:border-[#2E2A26] bg-[#F2EFE9]/75 dark:bg-[#151413] text-[#70685E] dark:text-[#8C8479]'
                      }`}
                    >
                      {completed}/{total} &middot; {pct}%
                    </span>
                    {isExpanded ? (
                      <ChevronDown className="w-4 h-4 text-[#70685E] dark:text-[#8C8479]" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-[#70685E] dark:text-[#8C8479]" />
                    )}
                  </div>
                </button>

                {isExpanded && (
                  <div className="bg-[#F2EFE9]/60 dark:bg-[#181615] border-t border-[#E2DDD5] dark:border-[#2E2A26] divide-y divide-[#E2DDD5]/70 dark:divide-[#2E2A26]/70">
                    {tasks.map((task) => {
                      const displayTitle = task.title.replace(/^[💰🎁]\s*/, '');
                      return (
                        <div
                          key={task.id}
                          className="flex items-center justify-between gap-2.5 px-4 py-2.5"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div
                              className={`w-[18px] h-[18px] rounded-[4px] flex items-center justify-center shrink-0 ${
                                task.completed
                                  ? 'bg-[#1F1D1A] dark:bg-[#EDE8E1] text-[#FFFDF9] dark:text-[#151413]'
                                  : 'border border-[#70685E]/70 dark:border-[#8C8479]/70 bg-[#FFFDF9] dark:bg-[#151413]'
                              }`}
                            >
                              {task.completed && <Check className="w-3 h-3 stroke-[2.75]" />}
                            </div>
                            <span
                              className={`text-sm font-sans font-medium break-words ${
                                task.completed
                                  ? 'text-[#70685E] dark:text-[#8C8479] line-through'
                                  : 'text-[#1F1D1A] dark:text-[#EDE8E1]'
                              }`}
                            >
                              {displayTitle}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
