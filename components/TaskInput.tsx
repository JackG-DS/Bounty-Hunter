'use client';

import React, { useState } from 'react';
import {
  FileText,
  X,
  ChevronDown,
  ChevronUp,
  Palette,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { useTaskContext } from '@/context/TaskContext';
import { TaskColor } from '@/lib/types';

export const TASK_COLOR_PALETTE: { id: TaskColor; name: string; bgClass: string }[] = [
  { id: 'default', name: 'Default', bgClass: 'bg-[#70685E]/40 dark:bg-[#8C8479]/40' },
  { id: 'red', name: 'Crimson', bgClass: 'bg-[#9E2A2B] dark:bg-[#C94A4B]' },
  { id: 'orange', name: 'Rust', bgClass: 'bg-[#B85D3B] dark:bg-[#D47A55]' },
  { id: 'amber', name: 'Brass', bgClass: 'bg-[#8B5E3C] dark:bg-[#D4A373]' },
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
    <section aria-label="New task entry" className="space-y-2.5">
      {/* Editorial Underlined Mode Tabs + Decay Rate */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-5">
          <button
            type="button"
            onClick={() => setTargetDateMode('today')}
            className={`min-h-[36px] pb-1 font-mono text-xs tracking-wider uppercase border-b-2 transition-colors ${
              targetDateMode === 'today'
                ? 'border-[#8B5E3C] dark:border-[#D4A373] text-[#1F1D1A] dark:text-[#EDE8E1] font-semibold'
                : 'border-transparent text-[#70685E] dark:text-[#8C8479] hover:text-[#1F1D1A] dark:hover:text-[#EDE8E1]'
            }`}
          >
            Today
          </button>
          <button
            type="button"
            onClick={() => setTargetDateMode('tomorrow')}
            className={`min-h-[36px] pb-1 font-mono text-xs tracking-wider uppercase border-b-2 transition-colors ${
              targetDateMode === 'tomorrow'
                ? 'border-[#8B5E3C] dark:border-[#D4A373] text-[#1F1D1A] dark:text-[#EDE8E1] font-semibold'
                : 'border-transparent text-[#70685E] dark:text-[#8C8479] hover:text-[#1F1D1A] dark:hover:text-[#EDE8E1]'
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
        <div className="p-3 bg-[#FFFDF9] dark:bg-[#1E1C1A] border border-[#9E2A2B] dark:border-[#C94A4B] rounded text-[#9E2A2B] dark:text-[#C94A4B] font-mono text-xs tracking-wider flex items-center justify-between gap-2 animate-fade-in">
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
        <div className="p-3 bg-[#FFFDF9] dark:bg-[#1E1C1A] border border-[#8B5E3C] dark:border-[#D4A373] rounded text-[#8B5E3C] dark:text-[#D4A373] font-mono text-xs tracking-wider flex items-center justify-between gap-2 animate-fade-in">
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

      {/* Docked Single-Row Task + Bounty Command Bar */}
      <form
        onSubmit={handleSubmit}
        className="bg-[#FFFDF9] dark:bg-[#1E1C1A] rounded border border-[#E2DDD5] dark:border-[#2E2A26] focus-within:border-[#8B5E3C] dark:focus-within:border-[#D4A373] transition-colors overflow-hidden"
      >
        <div className="flex items-center min-h-[48px]">
          {/* Task Title Input */}
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={
              targetDateMode === 'today'
                ? 'Add a task for today...'
                : 'Add a task for tomorrow...'
            }
            className="flex-1 min-w-0 h-12 bg-transparent text-[#1F1D1A] dark:text-[#EDE8E1] placeholder-[#70685E]/70 dark:placeholder-[#8C8479]/70 font-sans text-sm sm:text-[15px] px-3.5 focus:outline-none"
          />

          {/* Vertical Hairline Divider */}
          <div className="w-px h-6 bg-[#E2DDD5] dark:bg-[#2E2A26] shrink-0" />

          {/* Integrated Tabular Currency Bounty Field */}
          <div
            className="flex items-center px-2.5 shrink-0 h-12"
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
              className="w-12 bg-transparent font-mono text-xs tracking-wider font-semibold text-[#8B5E3C] dark:text-[#D4A373] placeholder-[#70685E]/50 focus:outline-none text-right px-0.5 py-1"
            />
          </div>

          {/* Toggle Details / Notes Drawer Button (40px+ target) */}
          <button
            type="button"
            onClick={() => setShowDetails(!showDetails)}
            title={showDetails ? 'Hide notes & accent' : 'Add notes or category accent'}
            aria-label={showDetails ? 'Hide notes and accent' : 'Add notes or category accent'}
            className={`w-11 h-12 border-l border-[#E2DDD5] dark:border-[#2E2A26] transition-colors shrink-0 flex items-center justify-center gap-0.5 ${
              showDetails || notes.trim() || color !== 'default'
                ? 'bg-[#F2EFE9]/70 dark:bg-[#181615] text-[#8B5E3C] dark:text-[#D4A373]'
                : 'text-[#70685E] dark:text-[#8C8479] hover:text-[#1F1D1A] dark:hover:text-[#EDE8E1]'
            }`}
          >
            <FileText className="w-4 h-4" />
            {showDetails ? (
              <ChevronUp className="w-3 h-3" />
            ) : (
              <ChevronDown className="w-3 h-3" />
            )}
          </button>

          {/* Submit Button: High-Contrast Solid Ink CTA */}
          <button
            type="submit"
            disabled={!title.trim()}
            aria-label={targetDateMode === 'today' ? 'Add task to today' : 'Add task to tomorrow'}
            className="h-12 px-4 sm:px-5 bg-[#1F1D1A] dark:bg-[#EDE8E1] text-[#FFFDF9] dark:text-[#151413] hover:opacity-90 disabled:opacity-35 font-mono text-xs font-semibold uppercase tracking-wider transition-opacity shrink-0"
          >
            Add
          </button>
        </div>

        {/* Recessed Expandable Details: Notes & Color Accent */}
        {showDetails && (
          <div className="p-3.5 bg-[#F2EFE9]/50 dark:bg-[#181615] border-t border-[#E2DDD5] dark:border-[#2E2A26] animate-fade-in space-y-3">
            {/* Category Accent Swatches */}
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="font-mono text-[11px] tracking-wider uppercase text-[#70685E] dark:text-[#8C8479] flex items-center gap-1.5">
                <Palette className="w-3.5 h-3.5" />
                <span>Left Accent Rule</span>
              </span>
              <div className="flex items-center gap-1.5">
                {TASK_COLOR_PALETTE.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setColor(p.id)}
                    title={p.name}
                    aria-label={`Accent ${p.name}`}
                    className={`w-6 h-6 rounded-[2px] transition-all flex items-center justify-center ${
                      color === p.id
                        ? 'ring-1 ring-[#1F1D1A] dark:ring-[#EDE8E1] bg-[#FFFDF9] dark:bg-[#1E1C1A]'
                        : 'hover:bg-[#FFFDF9]/60 dark:hover:bg-[#1E1C1A]/60'
                    }`}
                  >
                    <span className={`w-3.5 h-3.5 rounded-[2px] ${p.bgClass}`} />
                  </button>
                ))}
              </div>
            </div>

            {/* Notes Input */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between font-mono text-[11px] tracking-wider uppercase text-[#70685E] dark:text-[#8C8479]">
                <span>Ledger Notes &amp; Sub-items</span>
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
                placeholder="Add context, checklist items, or links..."
                className="w-full bg-[#FFFDF9] dark:bg-[#151413] p-2.5 rounded-[4px] text-xs font-mono border border-[#E2DDD5] dark:border-[#2E2A26] text-[#1F1D1A] dark:text-[#EDE8E1] placeholder-[#70685E]/60 dark:placeholder-[#8C8479]/60 focus:outline-none focus:border-[#8B5E3C] dark:focus:border-[#D4A373] leading-relaxed resize-y"
              />
            </div>
          </div>
        )}
      </form>
    </section>
  );
};
