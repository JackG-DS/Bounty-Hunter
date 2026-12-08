'use client';

import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Check,
  History,
  Flame,
  Calendar,
  CheckCircle2,
} from 'lucide-react';
import { useTaskContext } from '@/context/TaskContext';
import { formatReadableDate, getTodayDateString } from '@/lib/storage';

export const HistoryView: React.FC = () => {
  const {
    historyDates,
    getTasksForDate,
    streakCount,
    dailyTasks,
  } = useTaskContext();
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
      <div className="p-4 sm:p-5 rounded-2xl bg-slate-900 text-white dark:bg-slate-900/90 border border-slate-800 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-slate-800 text-emerald-400 border border-slate-700 shrink-0">
            <History className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-white">History</h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
              Review past days and track your completion consistency.
            </p>
          </div>
        </div>
      </div>

      {/* 3-Card KPI Summary Strip */}
      <div className="grid grid-cols-3 gap-2.5">
        <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
            <Flame className="w-3.5 h-3.5 text-amber-500 shrink-0" />
            <span className="truncate">Current Streak</span>
          </div>
          <p className="text-xl sm:text-2xl font-bold tabular-nums text-slate-900 dark:text-white mt-1">
            {streakCount}d
          </p>
        </div>

        <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
            <Calendar className="w-3.5 h-3.5 text-sky-500 shrink-0" />
            <span className="truncate">Days Logged</span>
          </div>
          <p className="text-xl sm:text-2xl font-bold tabular-nums text-slate-900 dark:text-white mt-1">
            {pastDates.length}
          </p>
        </div>

        <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
            <span className="truncate">Tasks Completed</span>
          </div>
          <p className="text-xl sm:text-2xl font-bold tabular-nums text-slate-900 dark:text-white mt-1">
            {totalCompletedTasks}
          </p>
        </div>
      </div>

      {/* Past Daily Logs */}
      {pastDates.length === 0 ? (
        <div className="text-center py-12 px-4 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/40">
          <h3 className="font-semibold text-slate-800 dark:text-slate-100 text-sm sm:text-base">
            No past days yet
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-xs mx-auto">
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
                className="bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 rounded-2xl overflow-hidden shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => toggleExpand(date)}
                  className="w-full p-4 flex items-center justify-between text-left hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
                >
                  <div>
                    <h4 className="font-semibold text-sm sm:text-base text-slate-900 dark:text-white">
                      {formatReadableDate(date)}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                      {completed} of {total} completed
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={`text-xs font-semibold tabular-nums px-2.5 py-0.5 rounded-full ${
                        pct === 100
                          ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-800/50'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {completed}/{total} &middot; {pct}%
                    </span>
                    {isExpanded ? (
                      <ChevronDown className="w-4 h-4 text-slate-400" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    )}
                  </div>
                </button>

                {isExpanded && (
                  <div className="px-4 pb-4 pt-2 border-t border-slate-100 dark:border-slate-800 space-y-1.5">
                    {tasks.map((task) => {
                      const displayTitle = task.title.replace(/^[💰🎁]\s*/, '');
                      return (
                        <div
                          key={task.id}
                          className="flex items-center justify-between gap-2.5 p-2.5 rounded-xl bg-slate-50/80 dark:bg-slate-950/50"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div
                              className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${
                                task.completed
                                  ? 'bg-emerald-500 text-white'
                                  : 'border-2 border-slate-300 dark:border-slate-600'
                              }`}
                            >
                              {task.completed && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                            </div>
                            <span
                              className={`text-sm font-medium break-words ${
                                task.completed
                                  ? 'opacity-55 text-slate-500 dark:text-slate-400 line-through'
                                  : 'text-slate-800 dark:text-slate-100'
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
