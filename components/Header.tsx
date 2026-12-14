'use client';

import React from 'react';
import { RefreshCw, Moon, Sun, Laptop, User, BookOpen } from 'lucide-react';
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
    currentWeekBountyPool,
    currentWeekRangeLabel,
  } = useTaskContext();

  const completedCount = todaysTasks.filter((t) => t.completed).length;
  const totalCount = todaysTasks.length;

  const toggleTheme = () => {
    if (settings.theme === 'system') updateSettings({ theme: 'light' });
    else if (settings.theme === 'light') updateSettings({ theme: 'dark' });
    else updateSettings({ theme: 'system' });
  };

  const getThemeIcon = () => {
    if (settings.theme === 'light') return <Sun className="w-4 h-4 text-[#8B5E3C]" />;
    if (settings.theme === 'dark') return <Moon className="w-4 h-4 text-[#D4A373]" />;
    return <Laptop className="w-4 h-4 text-[#70685E] dark:text-[#8C8479]" />;
  };

  return (
    <header className="sticky top-0 z-30 bg-[#F7F5F0] dark:bg-[#151413] border-b border-[#E2DDD5] dark:border-[#2E2A26] transition-colors">
      <div className="max-w-xl mx-auto px-4 pt-4 pb-3.5 space-y-3">
        {/* Top Masthead Row */}
        <div className="flex items-start justify-between gap-2">
          {/* Masthead Title & Date */}
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#8B5E3C] dark:text-[#D4A373] shrink-0" />
              <h1 className="font-serif tracking-tight font-semibold text-2xl text-[#1F1D1A] dark:text-[#EDE8E1] leading-none">
                OnDeck
              </h1>
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#70685E] dark:text-[#8C8479] border border-[#E2DDD5] dark:border-[#2E2A26] px-1.5 py-0.5 rounded-[2px] leading-none">
                LEDGER
              </span>
            </div>
            <p className="font-mono text-[11px] tracking-wider text-[#70685E] dark:text-[#8C8479] mt-1.5 uppercase whitespace-nowrap">
              {formatReadableDate(settings.lastActiveDate)} &middot; STREAK {streakCount}D
            </p>
          </div>

          {/* Right Controls & Running Total Ledger Badge */}
          <div className="flex items-center gap-1.5 shrink-0">
            {/* User Profile Pill if Authenticated */}
            {authUser.isAuthenticated && (
              <button
                type="button"
                onClick={() => setActiveTab('settings')}
                className="hidden sm:flex items-center gap-1.5 h-10 px-2.5 rounded bg-[#FFFDF9] dark:bg-[#1E1C1A] border border-[#E2DDD5] dark:border-[#2E2A26] text-[#70685E] dark:text-[#8C8479] hover:text-[#1F1D1A] dark:hover:text-[#EDE8E1] hover:border-[#70685E] dark:hover:border-[#8C8479] font-mono text-xs tracking-wider max-w-[120px] truncate transition-colors"
                title={`Signed in as ${authUser.email}`}
              >
                <User className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{authUser.email?.split('@')[0]}</span>
              </button>
            )}

            {/* Running Total Ledger Badge */}
            <button
              type="button"
              onClick={() => setActiveTab('history')}
              className="h-10 px-2.5 sm:px-3 rounded border border-[#E2DDD5] dark:border-[#2E2A26] bg-[#FFFDF9] dark:bg-[#1E1C1A] hover:border-[#8B5E3C] dark:hover:border-[#D4A373] transition-colors flex items-center gap-1.5 whitespace-nowrap"
              title={`Weekly Bounty Pool (${currentWeekRangeLabel}): $${currentWeekBountyPool.toLocaleString()} — Resets End of Day Sunday`}
            >
              <span className="font-mono text-[10px] tracking-widest uppercase text-[#70685E] dark:text-[#8C8479] hidden xs:inline">
                BOUNTY
              </span>
              <span className="font-mono text-xs font-semibold text-[#8B5E3C] dark:text-[#D4A373] tracking-wider">
                ${currentWeekBountyPool.toLocaleString()}
              </span>
            </button>

            {/* Manual Sync Button (40x40 touch target) */}
            <button
              type="button"
              onClick={() => refreshTasks()}
              disabled={isSyncing}
              className={`w-10 h-10 rounded font-mono text-xs transition-colors border flex items-center justify-center shrink-0 ${
                isSyncing
                  ? 'bg-[#FFFDF9] dark:bg-[#1E1C1A] text-[#8B5E3C] dark:text-[#D4A373] border-[#E2DDD5] dark:border-[#2E2A26] cursor-wait'
                  : syncStatus === 'error'
                  ? 'bg-[#FFFDF9] dark:bg-[#1E1C1A] text-[#9E2A2B] dark:text-[#C94A4B] border-[#9E2A2B]/50 dark:border-[#C94A4B]/50'
                  : 'bg-[#FFFDF9] dark:bg-[#1E1C1A] text-[#70685E] dark:text-[#8C8479] hover:text-[#1F1D1A] dark:hover:text-[#EDE8E1] hover:border-[#70685E] dark:hover:border-[#8C8479] border-[#E2DDD5] dark:border-[#2E2A26]'
              }`}
              title={isSyncing ? 'Syncing with cloud...' : 'Sync board with cloud'}
              aria-label="Sync ledger"
            >
              <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} />
            </button>

            {/* Theme Toggle (40x40 touch target) */}
            <button
              type="button"
              onClick={toggleTheme}
              className="w-10 h-10 rounded bg-[#FFFDF9] dark:bg-[#1E1C1A] text-[#70685E] dark:text-[#8C8479] hover:text-[#1F1D1A] dark:hover:text-[#EDE8E1] hover:border-[#70685E] dark:hover:border-[#8C8479] border border-[#E2DDD5] dark:border-[#2E2A26] transition-colors flex items-center justify-center shrink-0"
              title={`Current theme: ${settings.theme}. Click to cycle.`}
              aria-label="Toggle theme"
            >
              {getThemeIcon()}
            </button>
          </div>
        </div>

        {/* Hairline Progress Rule */}
        {totalCount > 0 && (
          <div className="space-y-1.5">
            <div className="flex items-center justify-between font-mono text-[11px] tracking-wider text-[#70685E] dark:text-[#8C8479]">
              <span className="uppercase">
                RESOLVED <strong className="text-[#1F1D1A] dark:text-[#EDE8E1] font-medium">{completedCount}/{totalCount}</strong>
              </span>
              <span className="text-[#8B5E3C] dark:text-[#D4A373] font-semibold">
                {todaysCompletionPercentage}%
              </span>
            </div>
            <div className="w-full h-[2px] bg-[#E2DDD5] dark:bg-[#2E2A26] overflow-hidden">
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
