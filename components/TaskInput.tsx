'use client';

import React, { useState } from 'react';
import {
  Plus,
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
  { id: 'default', name: 'Default', bgClass: 'bg-slate-400 dark:bg-slate-500' },
  { id: 'red', name: 'Rose', bgClass: 'bg-rose-500' },
  { id: 'orange', name: 'Orange', bgClass: 'bg-orange-500' },
  { id: 'amber', name: 'Amber', bgClass: 'bg-amber-500' },
  { id: 'emerald', name: 'Emerald', bgClass: 'bg-emerald-500' },
  { id: 'blue', name: 'Blue', bgClass: 'bg-blue-500' },
  { id: 'purple', name: 'Violet', bgClass: 'bg-violet-500' },
];

export const TaskInput: React.FC = () => {
  const [title, setTitle] = useState('');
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

    const result = await addDailyTask(
      trimmedTitle,
      notes.trim() || null,
      color !== 'default' ? color : null,
      targetDate
    );

    if (result.duplicate) {
      setWarningMessage(result.message || `"${trimmedTitle}" is already on this list.`);
      setTimeout(() => setWarningMessage(null), 3500);
      return;
    }

    if (result.success) {
      if (targetDateMode === 'tomorrow') {
        setSuccessMessage(`Added "${trimmedTitle}" to tomorrow's list.`);
        setTimeout(() => setSuccessMessage(null), 3500);
      }

      setTitle('');
      setNotes('');
      setColor('default');
      setShowDetails(false);
      setWarningMessage(null);
    }
  };

  return (
    <div className="space-y-2.5">
      {/* Target Date Mode Switcher */}
      <div className="flex items-center justify-between gap-2">
        <div className="inline-flex items-center p-1 bg-slate-200/70 dark:bg-slate-800/80 rounded-xl border border-slate-200/80 dark:border-slate-700/80">
          <button
            type="button"
            onClick={() => setTargetDateMode('today')}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
              targetDateMode === 'today'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Today
          </button>
          <button
            type="button"
            onClick={() => setTargetDateMode('tomorrow')}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
              targetDateMode === 'tomorrow'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Tomorrow
          </button>
        </div>

        <span className="text-xs text-slate-500 dark:text-slate-400 hidden sm:inline">
          {targetDateMode === 'today' ? "Adds to today's list" : 'Scheduled for tomorrow'}
        </span>
      </div>

      {/* Duplicate Warning Toast */}
      {warningMessage && (
        <div className="p-3 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 rounded-xl text-rose-700 dark:text-rose-300 text-xs font-medium flex items-center justify-between animate-fade-in">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{warningMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setWarningMessage(null)}
            className="p-1 hover:opacity-75 transition-opacity"
            aria-label="Dismiss warning"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Success Feedback for Tomorrow */}
      {successMessage && (
        <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 rounded-xl text-emerald-700 dark:text-emerald-300 text-xs font-medium flex items-center justify-between animate-fade-in">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{successMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setSuccessMessage(null)}
            className="p-1 hover:opacity-75 transition-opacity"
            aria-label="Dismiss notice"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Single-Row Input Card */}
      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-slate-900/90 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs focus-within:ring-2 focus-within:ring-emerald-500/30 focus-within:border-emerald-500 transition-all overflow-hidden"
      >
        <div className="flex items-center gap-1.5 p-2">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={
              targetDateMode === 'today'
                ? 'Add a task for today...'
                : 'Add a task for tomorrow...'
            }
            className="flex-1 min-w-0 bg-transparent text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 font-medium text-sm sm:text-base px-2.5 py-1.5 focus:outline-none"
          />

          {/* Toggle Details / Notes Button */}
          <button
            type="button"
            onClick={() => setShowDetails(!showDetails)}
            title={showDetails ? 'Hide details' : 'Add notes or color tag'}
            aria-label={showDetails ? 'Hide task details' : 'Add notes or color tag'}
            className={`p-2 rounded-xl border transition-colors shrink-0 flex items-center gap-0.5 ${
              showDetails || notes.trim() || color !== 'default'
                ? 'border-emerald-200 dark:border-emerald-800 text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40'
                : 'border-transparent text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <FileText className="w-4 h-4" />
            {showDetails ? (
              <ChevronUp className="w-3 h-3" />
            ) : (
              <ChevronDown className="w-3 h-3" />
            )}
          </button>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={!title.trim()}
            aria-label={targetDateMode === 'today' ? 'Add task to today' : 'Add task to tomorrow'}
            className="inline-flex items-center gap-1 bg-emerald-600 hover:bg-emerald-700 active:scale-95 disabled:opacity-40 disabled:hover:bg-emerald-600 text-white text-xs sm:text-sm font-semibold px-3.5 py-2 rounded-xl shadow-xs transition-all shrink-0"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>Add</span>
          </button>
        </div>

        {/* Expandable Details: Notes & Color Tag */}
        {showDetails && (
          <div className="p-3.5 pt-3 border-t border-slate-100 dark:border-slate-800 animate-fade-in space-y-3 bg-slate-50/60 dark:bg-slate-950/40">
            {/* Color Palette Selector */}
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
                <Palette className="w-3.5 h-3.5" />
                <span>Color Tag</span>
              </span>
              <div className="flex items-center gap-2">
                {TASK_COLOR_PALETTE.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setColor(p.id)}
                    title={p.name}
                    aria-label={`Color ${p.name}`}
                    className={`w-4 h-4 rounded-full transition-transform ${p.bgClass} ${
                      color === p.id
                        ? 'ring-2 ring-slate-900 dark:ring-white ring-offset-2 ring-offset-white dark:ring-offset-slate-900 scale-110'
                        : 'opacity-75 hover:opacity-100'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Notes Input */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-400">
                <span>Notes</span>
                {notes && (
                  <button
                    type="button"
                    onClick={() => setNotes('')}
                    className="text-slate-500 hover:text-rose-600 dark:hover:text-rose-400 flex items-center gap-0.5 transition-colors"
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
                placeholder="Add notes, details, or subtasks..."
                className="w-full bg-white dark:bg-slate-900 p-2.5 rounded-xl text-xs sm:text-sm border border-slate-200 dark:border-slate-700/80 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 leading-relaxed resize-y"
              />
            </div>
          </div>
        )}
      </form>
    </div>
  );
};
