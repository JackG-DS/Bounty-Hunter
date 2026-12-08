'use client';

import React, { useState, useRef, useEffect } from 'react';
import {
  Plus,
  Trash2,
  CheckCircle2,
  Check,
  RefreshCw,
  FileText,
  ChevronDown,
  ChevronUp,
  Edit3,
  Save,
  X,
  Palette,
  AlertCircle,
  Repeat,
} from 'lucide-react';
import { useTaskContext } from '@/context/TaskContext';
import { RecurringTask, TaskColor } from '@/lib/types';
import { TASK_COLOR_PALETTE } from '@/components/TaskInput';
import { COLOR_ACCENTS } from '@/components/TaskItem';

const DAYS_OF_WEEK = [
  { value: 0, label: 'Sunday', short: 'Sun' },
  { value: 1, label: 'Monday', short: 'Mon' },
  { value: 2, label: 'Tuesday', short: 'Tue' },
  { value: 3, label: 'Wednesday', short: 'Wed' },
  { value: 4, label: 'Thursday', short: 'Thu' },
  { value: 5, label: 'Friday', short: 'Fri' },
  { value: 6, label: 'Saturday', short: 'Sat' },
];

export const RecurringManager: React.FC = () => {
  const {
    recurringTasks,
    addRecurringTask,
    updateRecurringTask,
    deleteRecurringTask,
    pushTemplateToToday,
    addDailyTask,
    setActiveTab,
  } = useTaskContext();

  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');
  const [color, setColor] = useState<TaskColor>('default');
  const [showDetails, setShowDetails] = useState(false);
  const [mode, setMode] = useState<'daily' | 'weekly' | 'once'>('daily');
  const [selectedDow, setSelectedDow] = useState<number>(1);
  const [addedNotice, setAddedNotice] = useState<string | null>(null);
  const [warningNotice, setWarningNotice] = useState<string | null>(null);
  const [pushingTaskId, setPushingTaskId] = useState<string | null>(null);
  const [recentlyPushedIds, setRecentlyPushedIds] = useState<Record<string, boolean>>({});

  // Expanded items in list
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [editingNotesId, setEditingNotesId] = useState<string | null>(null);
  const [editNotesValue, setEditNotesValue] = useState('');
  const [editColorValue, setEditColorValue] = useState<TaskColor>('default');
  const editNotesTextareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (editingNotesId && editNotesTextareaRef.current) {
      editNotesTextareaRef.current.focus();
    }
  }, [editingNotesId]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const startEditNotes = (task: RecurringTask) => {
    setEditingNotesId(task.id);
    setEditNotesValue(task.notes || '');
    setEditColorValue((task.color as TaskColor) || 'default');
    setExpandedIds((prev) => ({ ...prev, [task.id]: true }));
  };

  const saveEditedNotes = async (id: string) => {
    await updateRecurringTask(id, {
      notes: editNotesValue.trim() || null,
      color: editColorValue !== 'default' ? editColorValue : null,
    });
    setEditingNotesId(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const trimmed = title.trim();
    const trimmedNotes = notes.trim() || null;
    const taskColor = color !== 'default' ? color : null;

    if (mode === 'once') {
      const res = await addDailyTask(trimmed, trimmedNotes, taskColor);
      if (res.duplicate) {
        setWarningNotice(`"${trimmed}" is already on today's list.`);
        setTimeout(() => setWarningNotice(null), 3500);
        return;
      }
      setAddedNotice(`Added "${trimmed}" to Today.`);
    } else if (mode === 'daily') {
      await addRecurringTask(trimmed, 'daily', undefined, trimmedNotes, taskColor);
      setAddedNotice(`Added "${trimmed}" as a daily routine.`);
    } else if (mode === 'weekly') {
      await addRecurringTask(trimmed, 'weekly', selectedDow, trimmedNotes, taskColor);
      const dayName = DAYS_OF_WEEK.find((d) => d.value === selectedDow)?.label || 'selected day';
      setAddedNotice(`Added "${trimmed}" to repeat every ${dayName}.`);
    }

    setTitle('');
    setNotes('');
    setColor('default');
    setShowDetails(false);
    setWarningNotice(null);
    setTimeout(() => setAddedNotice(null), 3500);
  };

  const handlePushToToday = async (task: RecurringTask) => {
    setPushingTaskId(task.id);
    try {
      const res = await pushTemplateToToday(task.title, task.notes, task.color);
      if (res.duplicate) {
        setWarningNotice(`"${task.title}" is already on today's list.`);
        setTimeout(() => setWarningNotice(null), 3500);
        return;
      }

      if (res.success) {
        setRecentlyPushedIds((prev) => ({ ...prev, [task.id]: true }));
        setAddedNotice(`Added "${task.title}" to Today.`);
        setTimeout(() => {
          setRecentlyPushedIds((prev) => ({ ...prev, [task.id]: false }));
        }, 2500);
        setTimeout(() => {
          setAddedNotice(null);
        }, 3500);
      }
    } finally {
      setPushingTaskId(null);
    }
  };

  const getDayName = (dow?: number) => {
    return DAYS_OF_WEEK.find((d) => d.value === dow)?.label || 'Weekly';
  };

  return (
    <div className="space-y-5 animate-fade-in pb-12">
      {/* View Header */}
      <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-sky-50 via-white to-slate-50 dark:from-sky-950/40 dark:via-slate-900/90 dark:to-slate-900 border border-sky-200/70 dark:border-sky-800/50 shadow-xs">
        <div className="flex items-start gap-3">
          <div className="p-2.5 rounded-xl bg-sky-600 text-white shadow-xs shrink-0">
            <Repeat className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-bold text-base sm:text-lg text-slate-900 dark:text-white">
              Recurring Tasks
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">
              Set up daily or weekly routines that automatically appear on today&apos;s list.
            </p>
          </div>
        </div>
      </div>

      {/* Duplicate Warning Notice */}
      {warningNotice && (
        <div className="p-3 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 rounded-xl text-rose-700 dark:text-rose-300 text-xs font-medium flex items-center justify-between animate-fade-in">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{warningNotice}</span>
          </div>
          <button
            type="button"
            onClick={() => setWarningNotice(null)}
            className="p-1 hover:opacity-75 transition-opacity"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Success Notification Banner */}
      {addedNotice && (
        <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 rounded-xl text-emerald-700 dark:text-emerald-300 text-xs font-medium flex items-center justify-between animate-fade-in">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{addedNotice}</span>
          </div>
          <button
            type="button"
            onClick={() => setActiveTab('today')}
            className="text-xs font-semibold underline shrink-0 ml-2"
          >
            View Today
          </button>
        </div>
      )}

      {/* Creation Card */}
      <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3.5">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          New Recurring Task
        </h3>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {/* Title Input */}
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
              Task Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Review inbox, Weekly planning..."
              className="w-full font-medium text-sm sm:text-base bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/30 focus:border-sky-500"
            />
          </div>

          {/* Optional Details Toggle / Input */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => setShowDetails(!showDetails)}
                className="text-xs font-medium text-sky-600 dark:text-sky-400 hover:underline flex items-center gap-1"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>
                  {showDetails
                    ? 'Hide details'
                    : notes.trim() || color !== 'default'
                    ? 'Edit notes & color tag'
                    : 'Add notes or color tag'}
                </span>
                {showDetails ? (
                  <ChevronUp className="w-3.5 h-3.5" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" />
                )}
              </button>
              {notes && showDetails && (
                <button
                  type="button"
                  onClick={() => setNotes('')}
                  className="text-xs text-slate-500 hover:text-rose-600 dark:hover:text-rose-400"
                >
                  Clear
                </button>
              )}
            </div>

            {showDetails && (
              <div className="p-3 bg-slate-50 dark:bg-slate-950/50 rounded-xl border border-slate-200/80 dark:border-slate-800 space-y-2.5 animate-fade-in">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
                    <Palette className="w-3.5 h-3.5" />
                    <span>Color Tag</span>
                  </span>
                  <div className="flex items-center gap-1.5">
                    {TASK_COLOR_PALETTE.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setColor(p.id)}
                        title={p.name}
                        className={`w-4 h-4 rounded-full transition-transform ${p.bgClass} ${
                          color === p.id
                            ? 'ring-2 ring-slate-900 dark:ring-white ring-offset-2 ring-offset-white dark:ring-offset-slate-900 scale-110'
                            : 'opacity-75 hover:opacity-100'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={2}
                  placeholder="Add notes, details, or subtasks..."
                  className="w-full text-xs sm:text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-2.5 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/30 focus:border-sky-500 leading-relaxed resize-y"
                />
              </div>
            )}
          </div>

          {/* Frequency Selector */}
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
              Schedule
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setMode('daily')}
                className={`py-2 px-3 rounded-xl border text-xs font-semibold transition-all ${
                  mode === 'daily'
                    ? 'border-sky-600 bg-sky-600 text-white shadow-xs'
                    : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                Daily
              </button>

              <button
                type="button"
                onClick={() => setMode('weekly')}
                className={`py-2 px-3 rounded-xl border text-xs font-semibold transition-all ${
                  mode === 'weekly'
                    ? 'border-sky-600 bg-sky-600 text-white shadow-xs'
                    : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                Weekly
              </button>

              <button
                type="button"
                onClick={() => setMode('once')}
                className={`py-2 px-3 rounded-xl border text-xs font-semibold transition-all ${
                  mode === 'once'
                    ? 'border-emerald-600 bg-emerald-600 text-white shadow-xs'
                    : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                Once Today
              </button>
            </div>
          </div>

          {/* Weekly Day of Week Picker */}
          {mode === 'weekly' && (
            <div className="p-3 bg-slate-50 dark:bg-slate-950/50 rounded-xl border border-slate-200/80 dark:border-slate-800 space-y-2 animate-fade-in">
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                Repeat on:
              </label>
              <div className="grid grid-cols-7 gap-1">
                {DAYS_OF_WEEK.map((d) => (
                  <button
                    key={d.value}
                    type="button"
                    onClick={() => setSelectedDow(d.value)}
                    className={`py-1.5 text-xs font-semibold rounded-lg transition-all ${
                      selectedDow === d.value
                        ? 'bg-sky-600 text-white shadow-xs'
                        : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    {d.short}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={!title.trim()}
            className="w-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:opacity-90 disabled:opacity-40 text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl transition-opacity"
          >
            {mode === 'once'
              ? 'Add to Today'
              : mode === 'daily'
              ? 'Save Daily Routine'
              : `Save Weekly Routine (${DAYS_OF_WEEK.find((d) => d.value === selectedDow)?.short})`}
          </button>
        </form>
      </div>

      {/* Active Recurring Templates List */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200">
            Active Routines ({recurringTasks.length})
          </h3>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Auto-added on schedule
          </span>
        </div>

        {recurringTasks.length === 0 ? (
          <div className="text-center py-10 px-4 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/40">
            <h4 className="font-semibold text-slate-800 dark:text-slate-100 text-sm">
              No recurring tasks yet
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-xs mx-auto">
              Create daily or weekly routines above to automatically add them to your list.
            </p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {recurringTasks.map((task) => {
              const isPushing = pushingTaskId === task.id;
              const isRecentlyPushed = Boolean(recentlyPushedIds[task.id]);
              const isExpanded = Boolean(expandedIds[task.id]);
              const isEditingNotes = editingNotesId === task.id;
              const hasNotes = Boolean(task.notes && task.notes.trim().length > 0);
              const taskColorKey = task.color || 'default';
              const accent = COLOR_ACCENTS[taskColorKey] || COLOR_ACCENTS.default;
              const displayTitle = task.title.replace(/^[💰🎁]\s*/, '');

              return (
                <div
                  key={task.id}
                  className={`rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-3.5 shadow-xs transition-all ${accent.borderLeft}`}
                >
                  {/* Template Header Row */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="font-medium text-sm sm:text-base text-slate-800 dark:text-slate-100 break-words">
                          {displayTitle}
                        </p>

                        {hasNotes && !isExpanded && (
                          <button
                            type="button"
                            onClick={() => toggleExpand(task.id)}
                            className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
                          >
                            <FileText className="w-3 h-3" />
                            <span>Notes</span>
                          </button>
                        )}
                      </div>

                      <div className="flex items-center gap-2 mt-1 flex-wrap">
                        <span className="inline-flex items-center text-[11px] font-semibold px-2 py-0.5 rounded-full bg-sky-50 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300 border border-sky-200/60 dark:border-sky-800/50">
                          {task.frequency === 'daily'
                            ? 'Daily'
                            : `Every ${getDayName(task.day_of_week)}`}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => toggleExpand(task.id)}
                        aria-label={isExpanded ? 'Collapse details' : 'Expand details'}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                        title={isExpanded ? 'Collapse notes' : 'View / Edit details & color'}
                      >
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </button>

                      {/* Quick Action: Add to Today */}
                      <button
                        type="button"
                        onClick={() => handlePushToToday(task)}
                        disabled={isPushing}
                        className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1.5 rounded-xl border transition-colors ${
                          isRecentlyPushed
                            ? 'border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40'
                            : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-sky-300 dark:hover:border-sky-700'
                        }`}
                        aria-label={`Add ${displayTitle} to Today`}
                      >
                        {isPushing ? (
                          <RefreshCw className="w-3 h-3 animate-spin" />
                        ) : isRecentlyPushed ? (
                          <Check className="w-3 h-3" />
                        ) : (
                          <Plus className="w-3 h-3" />
                        )}
                        <span>
                          {isPushing ? 'Adding...' : isRecentlyPushed ? 'Added' : 'Today'}
                        </span>
                      </button>

                      {/* Delete Recurring Task */}
                      <button
                        type="button"
                        onClick={() => deleteRecurringTask(task.id)}
                        className="p-1.5 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg transition-colors"
                        aria-label={`Delete recurring task ${displayTitle}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Expandable Notes & Color Drawer */}
                  {isExpanded && (
                    <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800 animate-fade-in space-y-2.5">
                      {isEditingNotes ? (
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                              <Palette className="w-3.5 h-3.5" />
                              <span>Color Tag</span>
                            </span>
                            <div className="flex items-center gap-1.5">
                              {TASK_COLOR_PALETTE.map((p) => (
                                <button
                                  key={p.id}
                                  type="button"
                                  onClick={() => setEditColorValue(p.id)}
                                  title={p.name}
                                  className={`w-4 h-4 rounded-full transition-transform ${p.bgClass} ${
                                    editColorValue === p.id
                                      ? 'ring-2 ring-slate-900 dark:ring-white ring-offset-2 ring-offset-white dark:ring-offset-slate-900 scale-110'
                                      : 'opacity-75 hover:opacity-100'
                                  }`}
                                />
                              ))}
                            </div>
                          </div>

                          <textarea
                            ref={editNotesTextareaRef}
                            value={editNotesValue}
                            onChange={(e) => setEditNotesValue(e.target.value)}
                            rows={3}
                            placeholder="Add notes or details..."
                            className="w-full bg-slate-50 dark:bg-slate-800 p-2.5 rounded-xl text-xs sm:text-sm border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500/30 focus:border-sky-500 leading-relaxed resize-y"
                          />

                          <div className="flex items-center justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => setEditingNotesId(null)}
                              className="px-3 py-1 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                            >
                              Cancel
                            </button>
                            <button
                              type="button"
                              onClick={() => saveEditedNotes(task.id)}
                              className="bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold px-3 py-1 rounded-lg flex items-center gap-1"
                            >
                              <Save className="w-3 h-3" />
                              <span>Save</span>
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div>
                          {hasNotes ? (
                            <div
                              onClick={() => startEditNotes(task)}
                              className="cursor-pointer bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl text-xs sm:text-sm text-slate-700 dark:text-slate-200 border border-transparent hover:border-slate-200 dark:hover:border-slate-700 transition-all"
                              title="Click to edit notes"
                            >
                              <div className="whitespace-pre-wrap leading-relaxed">
                                {task.notes}
                              </div>
                              <div className="mt-2 pt-1.5 border-t border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between text-[11px] text-slate-400">
                                <span className="flex items-center gap-1">
                                  <Edit3 className="w-3 h-3" /> Edit notes or color tag
                                </span>
                              </div>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => startEditNotes(task)}
                              className="w-full bg-slate-50 dark:bg-slate-800/50 p-2.5 rounded-xl text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 border border-dashed border-slate-200 dark:border-slate-700 transition-colors flex items-center justify-center gap-1.5"
                            >
                              <Plus className="w-3.5 h-3.5" />
                              <span>Add notes or color tag</span>
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
