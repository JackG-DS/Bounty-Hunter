'use client';

import React from 'react';
import { CheckSquare, Layers, Repeat, History, Settings } from 'lucide-react';
import { useTaskContext } from '@/context/TaskContext';
import { ActiveTab } from '@/lib/types';

export const BottomNav: React.FC = () => {
  const { activeTab, setActiveTab, todaysTasks, poolTasks, recurringTasks } = useTaskContext();

  const uncompletedTodayCount = todaysTasks.filter((t) => !t.completed).length;

  const navItems: {
    tab: ActiveTab;
    label: string;
    icon: React.ReactNode;
    badge?: number;
    activeClass: string;
    indicatorClass: string;
    badgeClass: string;
  }[] = [
    {
      tab: 'today',
      label: 'Today',
      icon: <CheckSquare className="w-4 h-4 sm:w-5 sm:h-5" />,
      badge: uncompletedTodayCount > 0 ? uncompletedTodayCount : undefined,
      activeClass: 'text-emerald-600 dark:text-emerald-400 font-semibold',
      indicatorClass: 'bg-emerald-500',
      badgeClass: 'bg-emerald-500 text-white',
    },
    {
      tab: 'pool',
      label: 'On Deck',
      icon: <Layers className="w-4 h-4 sm:w-5 sm:h-5" />,
      badge: poolTasks.length > 0 ? poolTasks.length : undefined,
      activeClass: 'text-indigo-600 dark:text-indigo-400 font-semibold',
      indicatorClass: 'bg-indigo-500',
      badgeClass: 'bg-indigo-500 text-white',
    },
    {
      tab: 'recurring',
      label: 'Recurring',
      icon: <Repeat className="w-4 h-4 sm:w-5 sm:h-5" />,
      badge: recurringTasks.length > 0 ? recurringTasks.length : undefined,
      activeClass: 'text-sky-600 dark:text-sky-400 font-semibold',
      indicatorClass: 'bg-sky-500',
      badgeClass: 'bg-sky-500 text-white',
    },
    {
      tab: 'history',
      label: 'History',
      icon: <History className="w-4 h-4 sm:w-5 sm:h-5" />,
      activeClass: 'text-emerald-600 dark:text-emerald-400 font-semibold',
      indicatorClass: 'bg-emerald-500',
      badgeClass: 'bg-slate-600 text-white',
    },
    {
      tab: 'settings',
      label: 'Settings',
      icon: <Settings className="w-4 h-4 sm:w-5 sm:h-5" />,
      activeClass: 'text-emerald-600 dark:text-emerald-400 font-semibold',
      indicatorClass: 'bg-emerald-500',
      badgeClass: 'bg-slate-600 text-white',
    },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur-lg border-t border-slate-200/80 dark:border-slate-800/80 pb-safe transition-colors">
      <div className="max-w-2xl mx-auto px-2 sm:px-4 h-16 flex items-center justify-around">
        {navItems.map((item) => {
          const isActive = activeTab === item.tab;
          return (
            <button
              key={item.tab}
              type="button"
              onClick={() => setActiveTab(item.tab)}
              className={`relative flex flex-col items-center justify-center flex-1 py-1.5 rounded-2xl transition-colors ${
                isActive
                  ? item.activeClass
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
              }`}
            >
              {isActive && (
                <span
                  className={`absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 rounded-full ${item.indicatorClass}`}
                />
              )}
              <div className="relative">
                {item.icon}
                {item.badge !== undefined && (
                  <span
                    className={`absolute -top-1.5 -right-2.5 min-w-[17px] h-[17px] text-[10px] font-bold tabular-nums flex items-center justify-center rounded-full px-1 shadow-xs ${item.badgeClass}`}
                  >
                    {item.badge}
                  </span>
                )}
              </div>
              <span className="text-[10px] sm:text-[11px] mt-1 tracking-tight">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
