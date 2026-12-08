'use client';

import React, { useEffect, useState } from 'react';
import { CheckSquare, Flame, RefreshCw, Moon, Sun, Laptop, User } from 'lucide-react';
import { useTaskContext } from '@/context/TaskContext';
import { formatReadableDate } from '@/lib/storage';

export const Header: React.FC = () => {
  const {
    settings,
    updateSettings,
    streakCount,
    isSyncing,
    syncStatus,
    refreshTasks,
    todaysTasks,
    todaysCompletionPercentage,
    setActiveTab,
    authUser,
  } = useTaskContext();

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const completedCount = todaysTasks.filter((t) => t.completed).length;
  const totalCount = todaysTasks.length;

  const toggleTheme = () => {
    if (settings.theme === 'system') updateSettings({ theme: 'light' });
    else if (settings.theme === 'light') updateSettings({ theme: 'dark' });
    else updateSettings({ theme: 'system' });
  };

  const getThemeIcon = () => {
    if (!mounted) return <Laptop className="w-4 h-4 text-slate-500 dark:text-slate-400" />;
    if (settings.theme === 'light') return <Sun className="w-4 h-4 text-amber-500" />;
    if (settings.theme === 'dark') return <Moon className="w-4 h-4 text-indigo-400" />;
    return <Laptop className="w-4 h-4 text-slate-500 dark:text-slate-400" />;
  };

  return (
    <header className="sticky top-0 z-30 bg-white/85 dark:bg-slate-900/85 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80 transition-colors">
      <div className="max-w-2xl mx-auto px-4 pt-3 pb-2.5">
        {/* Top Row */}
        <div className="flex items-center justify-between gap-2">
          {/* App Mark & Name */}
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center shadow-sm shadow-emerald-500/20 text-white shrink-0">
              <CheckSquare className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-bold tracking-tight text-slate-900 dark:text-white leading-tight truncate">
                  OnDeck
                </h1>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                {mounted ? formatReadableDate(settings.lastActiveDate) : '\u00A0'}
              </p>
            </div>
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-1.5 shrink-0">
            {/* User Profile Pill if Authenticated */}
            {authUser.isAuthenticated && (
              <button
                type="button"
                onClick={() => setActiveTab('settings')}
                className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/60 dark:border-emerald-800/40 text-emerald-700 dark:text-emerald-300 text-xs font-semibold max-w-[130px] truncate hover:bg-emerald-100/70 dark:hover:bg-emerald-900/40 transition-colors"
                title={`Signed in as ${authUser.email}`}
              >
                <User className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{authUser.email?.split('@')[0]}</span>
              </button>
            )}

            {/* Streak Pill */}
            <button
              type="button"
              onClick={() => setActiveTab('history')}
              className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 dark:bg-amber-950/40 border border-amber-200/60 dark:border-amber-800/40 text-amber-700 dark:text-amber-300 text-xs font-semibold tabular-nums hover:bg-amber-100/70 dark:hover:bg-amber-900/40 transition-colors"
              title={`Current streak: ${mounted ? streakCount : 1} day${(mounted ? streakCount : 1) === 1 ? '' : 's'}`}
            >
              <Flame className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              <span>{mounted ? streakCount : 1}d</span>
            </button>

            {/* Manual Refresh/Sync Button */}
            <button
              type="button"
              onClick={() => refreshTasks()}
              disabled={isSyncing}
              className={`p-1.5 rounded-xl text-xs transition-colors border flex items-center justify-center ${
                isSyncing
                  ? 'bg-slate-100 dark:bg-slate-800 text-emerald-600 dark:text-emerald-400 border-slate-200 dark:border-slate-700 cursor-wait'
                  : syncStatus === 'error'
                  ? 'bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 border-rose-200 dark:border-rose-900/50'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 border-slate-200 dark:border-slate-700'
              }`}
              title={isSyncing ? 'Syncing...' : 'Refresh tasks from cloud'}
              aria-label="Refresh tasks"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
            </button>

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              className="p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 transition-colors"
              title={`Current theme: ${mounted ? settings.theme : 'system'}. Click to change.`}
              aria-label="Toggle color theme"
            >
              {getThemeIcon()}
            </button>
          </div>
        </div>

        {/* Progress Bar Row */}
        {totalCount > 0 && (
          <div className="mt-2.5">
            <div className="flex items-center justify-between text-xs mb-1 font-medium text-slate-600 dark:text-slate-400 tabular-nums">
              <span>
                Today&apos;s Progress:{' '}
                <strong className="text-slate-900 dark:text-white">
                  {completedCount}/{totalCount}
                </strong>
              </span>
              <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                {todaysCompletionPercentage}%
              </span>
            </div>
            <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${todaysCompletionPercentage}%` }}
              />
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
