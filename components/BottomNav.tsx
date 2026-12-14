'use client';

import React from 'react';
import { CheckSquare, Layers, Repeat, History, Settings } from 'lucide-react';
import { useTaskContext } from '@/context/TaskContext';
import { ActiveTab } from '@/lib/types';

export const BottomNav: React.FC = () => {
  const { activeTab, setActiveTab, todaysTasks, poolTasks, recurringTasks } = useTaskContext();

  const uncompletedTodayCount = todaysTasks.filter((t) => !t.completed).length;

  const navItems: { tab: ActiveTab; label: string; icon: React.ReactNode; badge?: number }[] = [
    {
      tab: 'today',
      label: 'Today',
      icon: <CheckSquare className="w-4 h-4" />,
      badge: uncompletedTodayCount > 0 ? uncompletedTodayCount : undefined,
    },
    {
      tab: 'pool',
      label: 'On Deck',
      icon: <Layers className="w-4 h-4" />,
      badge: poolTasks.length > 0 ? poolTasks.length : undefined,
    },
    {
      tab: 'recurring',
      label: 'Recurring',
      icon: <Repeat className="w-4 h-4" />,
      badge: recurringTasks.length > 0 ? recurringTasks.length : undefined,
    },
    {
      tab: 'history',
      label: 'History',
      icon: <History className="w-4 h-4" />,
    },
    {
      tab: 'settings',
      label: 'Settings',
      icon: <Settings className="w-4 h-4" />,
    },
  ];

  return (
    <nav
      aria-label="Primary navigation"
      className="fixed bottom-0 left-0 right-0 z-40 bg-[#FFFDF9] dark:bg-[#1E1C1A] border-t border-[#E2DDD5] dark:border-[#2E2A26] pb-safe transition-colors"
    >
      <div className="max-w-xl mx-auto px-2 h-14 flex items-center justify-around">
        {navItems.map((item) => {
          const isActive = activeTab === item.tab;
          return (
            <button
              key={item.tab}
              type="button"
              onClick={() => setActiveTab(item.tab)}
              className={`relative flex flex-col items-center justify-center flex-1 h-full min-h-[56px] transition-colors ${
                isActive
                  ? 'text-[#1F1D1A] dark:text-[#EDE8E1] font-semibold'
                  : 'text-[#70685E] dark:text-[#8C8479] hover:text-[#1F1D1A] dark:hover:text-[#EDE8E1]'
              }`}
            >
              {isActive && (
                <span className="absolute top-0 left-3 right-3 h-[2px] bg-[#8B5E3C] dark:bg-[#D4A373]" />
              )}
              <div className="relative">
                {item.icon}
                {item.badge !== undefined && (
                  <span className="absolute -top-1.5 -right-3.5 min-w-[16px] h-[15px] font-mono text-[9px] tracking-wider font-semibold flex items-center justify-center rounded-[2px] px-1 bg-[#F7F5F0] dark:bg-[#151413] text-[#8B5E3C] dark:text-[#D4A373] border border-[#E2DDD5] dark:border-[#2E2A26]">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className="font-mono text-[10px] uppercase tracking-wider mt-1 leading-none">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
