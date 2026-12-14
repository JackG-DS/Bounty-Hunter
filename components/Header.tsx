'use client';

import React, { useEffect, useState } from 'react';
import { RefreshCw, Moon, Sun, Laptop, User, Flame } from 'lucide-react';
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
    if (settings.theme === 'light') updateSettings({ theme: 'dark' });
    else if (settings.theme === 'dark') updateSettings({ theme: 'system' });
    else updateSettings({ theme: 'light' });
  };

  const getThemeIcon = () => {
    if (!mounted) return <Sun className="w-4 h-4 text-[#8B5E3C]" />;
    if (settings.theme === 'light') return <Sun className="w-4 h-4 text-[#8B5E3C]" />;
    if (settings.theme === 'dark') return <Moon className="w-4 h-4 text-[#D4A373]" />;
    return <Laptop className="w-4 h-4 text-[#70685E] dark:text-[#8C8479]" />;
  };

  const displayStreak = mounted ? streakCount : 1;

  return (
    <header className="sticky top-0 z-30 bg-[#F7F5F0] dark:bg-[#151413] border-b border-[#E2DDD5] dark:border-[#2E2A26] transition-colors">
      <div className="max-w-xl mx-auto px-4 pt-3.5 pb-3 space-y-2.5">
        {/* Top Masthead Row */}
        <div className="flex items-center justify-between gap-2">
          {/* Custom App Icon, Title & Date */}
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src="/icons/icon-192.png"
              alt="OnDeck"
              className="w-9 h-9 rounded-full border border-[#E2DDD5] dark:border-[#2E2A26] shrink-0"
            />
            <div className="min-w-0">
              <h1 className="font-serif tracking-tight font-bold text-[24px] sm:text-[26px] text-[#1F1D1A] dark:text-[#EDE8E1] leading-none">
                OnDeck
              </h1>
              <p className="font-mono text-[11px] tracking-wider text-[#70685E] dark:text-[#8C8479] mt-1 uppercase whitespace-nowrap">
                {mounted ? formatReadableDate(settings.lastActiveDate) : '\u00A0'}
              </p>
            </div>
          </div>

          {/* Right Controls & Streak Pill */}
          <div className="flex items-center gap-1.5 shrink-0">
            {authUser.isAuthenticated && (
              <button
                type="button"
                onClick={() => setActiveTab('settings')}
                className="hidden sm:flex items-center gap-1.5 h-10 px-2.5 rounded-md bg-[#FFFDF9] dark:bg-[#1E1C1A] border border-[#E2DDD5] dark:border-[#2E2A26] text-[#70685E] dark:text-[#8C8479] hover:text-[#1F1D1A] dark:hover:text-[#EDE8E1] hover:border-[#70685E] dark:hover:border-[#8C8479] font-mono text-xs tracking-wider max-w-[120px] truncate transition-colors"
                title={`Signed in as ${authUser.email}`}
              >
                <User className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{authUser.email?.split('@')[0]}</span>
              </button>
            )}

            {/* Editorial Streak Pill */}
            <button
              type="button"
              onClick={() => setActiveTab('history')}
              className="h-10 px-2.5 sm:px-3 rounded-md border border-[#E2DDD5] dark:border-[#2E2A26] bg-[#FFFDF9] dark:bg-[#1E1C1A] hover:border-[#8B5E3C] dark:hover:border-[#D4A373] transition-colors flex items-center gap-1.5 whitespace-nowrap"
              title={`Current streak: ${displayStreak} day${displayStreak === 1 ? '' : 's'}`}
              aria-label={`Current streak: ${displayStreak} days`}
            >
              <Flame className="w-3.5 h-3.5 text-[#8B5E3C] dark:text-[#D4A373] shrink-0" />
              <span className="font-mono text-xs tracking-wider text-[#1F1D1A] dark:text-[#EDE8E1] font-semibold">
                {displayStreak}d
              </span>
            </button>

            {/* Manual Sync Button (40x40 touch target) */}
            <button
              type="button"
              onClick={() => refreshTasks()}
              disabled={isSyncing}
              className={`w-10 h-10 rounded-md font-mono text-xs transition-colors border flex items-center justify-center shrink-0 ${
                isSyncing
                  ? 'bg-[#FFFDF9] dark:bg-[#1E1C1A] text-[#8B5E3C] dark:text-[#D4A373] border-[#E2DDD5] dark:border-[#2E2A26] cursor-wait'
                  : syncStatus === 'error'
                  ? 'bg-[#FFFDF9] dark:bg-[#1E1C1A] text-[#9E2A2B] dark:text-[#C94A4B] border-[#9E2A2B]/50 dark:border-[#C94A4B]/50'
                  : 'bg-[#FFFDF9] dark:bg-[#1E1C1A] text-[#70685E] dark:text-[#8C8479] hover:text-[#1F1D1A] dark:hover:text-[#EDE8E1] hover:border-[#70685E] dark:hover:border-[#8C8479] border-[#E2DDD5] dark:border-[#2E2A26]'
              }`}
              title={isSyncing ? 'Syncing with cloud...' : 'Sync tasks from cloud'}
              aria-label="Sync tasks"
            >
              <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} />
            </button>

            {/* Theme Toggle (40x40 touch target) */}
            <button
              type="button"
              onClick={toggleTheme}
              className="w-10 h-10 rounded-md bg-[#FFFDF9] dark:bg-[#1E1C1A] text-[#70685E] dark:text-[#8C8479] hover:text-[#1F1D1A] dark:hover:text-[#EDE8E1] hover:border-[#70685E] dark:hover:border-[#8C8479] border border-[#E2DDD5] dark:border-[#2E2A26] transition-colors flex items-center justify-center shrink-0"
              title={`Theme: ${mounted ? settings.theme : 'light'}. Click to switch.`}
              aria-label="Toggle theme"
            >
              {getThemeIcon()}
            </button>
          </div>
        </div>

        {/* Hairline 3px Progress Track */}
        {totalCount > 0 && (
          <div className="space-y-1.5">
            <div className="flex items-center justify-between font-mono text-[11px] tracking-wider text-[#70685E] dark:text-[#8C8479]">
              <span className="uppercase">
                COMPLETED <strong className="text-[#1F1D1A] dark:text-[#EDE8E1] font-medium">{completedCount}/{totalCount}</strong>
              </span>
              <span className="text-[#8B5E3C] dark:text-[#D4A373] font-semibold">
                {todaysCompletionPercentage}%
              </span>
            </div>
            <div className="w-full h-[3px] bg-[#E2DDD5] dark:bg-[#2E2A26] overflow-hidden">
              <div
                className="h-full bg-[#8B5E3C] dark:bg-[#D4A373] transition-all duration-300 ease-out"
                style={{ width: `${todaysCompletionPercentage}%` }}
              />
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
