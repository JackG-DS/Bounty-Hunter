'use client';

import React, { useState } from 'react';
import {
  SlidersHorizontal,
  X,
  Palette,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { useTaskContext } from '@/context/TaskContext';
import { TaskColor } from '@/lib/types';

export const TASK_COLOR_PALETTE: { id: TaskColor; name: string; bgClass: string }[] = [
  { id: 'default', name: 'Default', bgClass: 'bg-[#70685E]/50 dark:bg-[#8C8479]/50' },
  { id: 'red', name: 'Crimson', bgClass: 'bg-[#9E2A2B] dark:bg-[#C94A4B]' },
  { id: 'orange', name: 'Rust', bgClass: 'bg-[#B85D3B] dark:bg-[#D47A55]' },
  { id: 'amber', name: 'Saddle', bgClass: 'bg-[#8B5E3C] dark:bg-[#D4A373]' },
  { id: 'emerald', name: 'Sage', bgClass: 'bg-[#4A6B53] dark:bg-[#6B9075]' },
  { id: 'blue', name: 'Slate', bgClass: 'bg-[#4A6278] dark:bg-[#6C8CA8]' },
  { id: 'purple', name: 'Plum', bgClass: 'bg-[#6E536E] dark:bg-[#967596]' },
];

export const TaskInput: React.FC = () => {
  const [title, setTitle] = useState('');
  const [bountyInput, setBountyInput] = useState('100');
  const [notes, setNotes] = useState('');
  const [color, setColor] = useState<TaskColor>('default');
  const [targetDateMode, setTargetDateMode] = useState<'today' | 'tomorrow'>('today');
  const [showDetails, setShowDetails] = useState(false);
  const [warningMessage, setWarningMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const { addDailyTask, todayStr, tomorrowStr } = useTaskContext();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const trimmedTitle = title.trim();
    const targetDate = targetDateMode === 'today' ? todayStr : tomorrowStr;
    const parsedBounty = parseInt(bountyInput, 10);
    const bountyAmount = !Number.isNaN(parsedBounty) && parsedBounty > 0 ? parsedBounty : 100;

    const result = await addDailyTask(
      trimmedTitle,
      notes.trim() || null,
      color !== 'default' ? color : null,
      targetDate,
      bountyAmount
    );

    if (result.duplicate) {
      setWarningMessage(result.message || `"${trimmedTitle}" is already on this list.`);
      setTimeout(() => setWarningMessage(null), 3500);
      return;
    }

    if (result.success) {
      if (targetDateMode === 'tomorrow') {
        setSuccessMessage(`Queued "${trimmedTitle}" for tomorrow.`);
        setTimeout(() => setSuccessMessage(null), 3500);
      }

      setTitle('');
      setBountyInput('100');
      setNotes('');
      setColor('default');
      setShowDetails(false);
      setWarningMessage(null);
    }
  };

  return (
    <section aria-label="Task creation" className="space-y-2.5">
      {/* Segmented Pill Switcher + Decay Caption */}
      <div className="flex items-center justify-between gap-2">
        <div className="inline-flex border border-[#E2DDD5] dark:border-[#2E2A26] rounded-md bg-[#FFFDF9] dark:bg-[#1E1C1A] p-0.5">
          <button
            type="button"
            onClick={() => setTargetDateMode('today')}
            className={`min-h-[34px] px-3 rounded-[4px] font-mono text-xs tracking-wider transition-colors ${
              targetDateMode === 'today'
                ? 'bg-[#1F1D1A] dark:bg-[#EDE8E1] text-[#FFFDF9] dark:text-[#151413] font-semibold'
                : 'text-[#70685E] dark:text-[#8C8479] hover:text-[#1F1D1A] dark:hover:text-[#EDE8E1]'
            }`}
          >
            Today
          </button>
          <button
            type="button"
            onClick={() => setTargetDateMode('tomorrow')}
            className={`min-h-[34px] px-3 rounded-[4px] font-mono text-xs tracking-wider transition-colors ${
              targetDateMode === 'tomorrow'
                ? 'bg-[#1F1D1A] dark:bg-[#EDE8E1] text-[#FFFDF9] dark:text-[#151413] font-semibold'
                : 'text-[#70685E] dark:text-[#8C8479] hover:text-[#1F1D1A] dark:hover:text-[#EDE8E1]'
            }`}
          >
            Tomorrow
          </button>
        </div>

        <span className="font-mono text-[11px] tracking-wider text-[#70685E] dark:text-[#8C8479] uppercase">
          {targetDateMode === 'today'
            ? 'DECAY -$1/HR · MIN $20'
            : 'PAUSED UNTIL TOMORROW'}
        </span>
      </div>

      {/* Duplicate Warning Notice */}
      {warningMessage && (
        <div className="p-3 bg-[#FFFDF9] dark:bg-[#1E1C1A] border border-[#9E2A2B] dark:border-[#C94A4B] rounded-md text-[#9E2A2B] dark:text-[#C94A4B] font-mono text-xs tracking-wider flex items-center justify-between gap-2 animate-fade-in">
          <div className="flex items-center gap-2 min-w-0">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span className="break-words">{warningMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setWarningMessage(null)}
            className="w-8 h-8 flex items-center justify-center shrink-0 hover:opacity-75 transition-opacity"
            aria-label="Dismiss warning"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Success Feedback for Tomorrow */}
      {successMessage && (
        <div className="p-3 bg-[#FFFDF9] dark:bg-[#1E1C1A] border border-[#8B5E3C] dark:border-[#D4A373] rounded-md text-[#8B5E3C] dark:text-[#D4A373] font-mono text-xs tracking-wider flex items-center justify-between gap-2 animate-fade-in">
          <div className="flex items-center gap-2 min-w-0">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span className="break-words">{successMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setSuccessMessage(null)}
            className="w-8 h-8 flex items-center justify-center shrink-0 hover:opacity-75 transition-opacity"
            aria-label="Dismiss confirmation"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Integrated Single-Row Task Input Bar */}
      <form
        onSubmit={handleSubmit}
        className="bg-[#FFFDF9] dark:bg-[#1E1C1A] rounded-md border border-[#E2DDD5] dark:border-[#2E2A26] focus-within:border-[#1F1D1A] dark:focus-within:border-[#EDE8E1] transition-colors overflow-hidden"
      >
        <div className="flex items-center h-12">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={
              targetDateMode === 'today'
                ? 'Add a task for today...'
                : 'Add a task for tomorrow...'
            }
            className="flex-1 min-w-0 h-full bg-transparent text-[#1F1D1A] dark:text-[#EDE8E1] placeholder-[#70685E]/70 dark:placeholder-[#8C8479]/70 font-sans text-sm px-3.5 focus:outline-none"
          />

          <span className="h-6 w-px bg-[#E2DDD5] dark:bg-[#2E2A26] shrink-0" />

          <div
            className="flex items-center px-2.5 shrink-0 h-full"
            title="Starting bounty amount ($)"
          >
            <span className="font-mono text-xs tracking-wider font-semibold text-[#8B5E3C] dark:text-[#D4A373] select-none">
              $
            </span>
            <input
              type="number"
              min={1}
              max={9999}
              value={bountyInput}
              onChange={(e) => setBountyInput(e.target.value)}
              aria-label="Bounty reward amount"
              className="w-11 bg-transparent font-mono text-xs tracking-wider font-semibold text-[#8B5E3C] dark:text-[#D4A373] placeholder-[#70685E]/50 focus:outline-none text-right p-0"
            />
          </div>

          <button
            type="button"
            onClick={() => setShowDetails(!showDetails)}
            title={showDetails ? 'Hide notes & accent' : 'Add notes or category accent'}
            aria-label={showDetails ? 'Hide notes and accent' : 'Add notes or category accent'}
            className={`w-10 h-12 flex items-center justify-center transition-colors shrink-0 ${
              showDetails || notes.trim() || color !== 'default'
                ? 'bg-[#F2EFE9]/75 dark:bg-[#181615] text-[#8B5E3C] dark:text-[#D4A373]'
                : 'text-[#70685E] dark:text-[#8C8479] hover:text-[#1F1D1A] dark:hover:text-[#EDE8E1]'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
          </button>

          <button
            type="submit"
            disabled={!title.trim()}
            aria-label={targetDateMode === 'today' ? 'Add task to today' : 'Add task to tomorrow'}
            className="h-full px-4 sm:px-5 bg-[#1F1D1A] dark:bg-[#EDE8E1] text-[#FFFDF9] dark:text-[#151413] hover:opacity-90 disabled:opacity-40 font-mono text-xs font-semibold tracking-wider transition-opacity shrink-0"
          >
            Add
          </button>
        </div>

        {/* Recessed Parchment Notes & Circular Accent Drawer */}
        {showDetails && (
          <div className="px-4 py-3 bg-[#F2EFE9]/75 dark:bg-[#181615] border-t border-[#E2DDD5] dark:border-[#2E2A26] animate-fade-in space-y-3">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="font-mono text-[11px] tracking-wider uppercase text-[#70685E] dark:text-[#8C8479] flex items-center gap-1.5">
                <Palette className="w-3.5 h-3.5" />
                <span>ACCENT</span>
              </span>
              <div className="flex items-center gap-1.5">
                {TASK_COLOR_PALETTE.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setColor(p.id)}
                    title={p.name}
                    aria-label={`Accent ${p.name}`}
                    className={`w-6 h-6 rounded-full flex items-center justify-center transition-transform ${
                      color === p.id
                        ? 'ring-1 ring-[#1F1D1A] dark:ring-[#EDE8E1] ring-offset-1 ring-offset-[#F2EFE9] dark:ring-offset-[#181615] scale-110'
                        : 'opacity-80 hover:opacity-100'
                    }`}
                  >
                    <span className={`w-4 h-4 rounded-full ${p.bgClass}`} />
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between font-mono text-[11px] tracking-wider uppercase text-[#70685E] dark:text-[#8C8479]">
                <span>Notes &amp; Checklist</span>
                {notes && (
                  <button
                    type="button"
                    onClick={() => setNotes('')}
                    className="hover:text-[#9E2A2B] dark:hover:text-[#C94A4B] flex items-center gap-0.5 py-0.5 px-1"
                  >
                    <X className="w-3 h-3" />
                    <span>Clear</span>
                  </button>
                )}
              </div>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={2}
                placeholder="Add particulars, checklist items, or context..."
                className="w-full bg-[#FFFDF9] dark:bg-[#151413] p-2.5 rounded-md text-xs font-mono border border-[#E2DDD5] dark:border-[#2E2A26] text-[#1F1D1A] dark:text-[#EDE8E1] placeholder-[#70685E]/60 dark:placeholder-[#8C8479]/60 focus:outline-none focus:border-[#1F1D1A] dark:focus:border-[#EDE8E1] leading-relaxed resize-y"
              />
            </div>
          </div>
        )}
      </form>
    </section>
  );
};
