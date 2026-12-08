'use client';

import React, { useState, useRef, useEffect } from 'react';
import {
  ChevronDown,
  ChevronUp,
  ArrowUpRight,
  Trash2,
  Edit3,
  CheckCheck,
  X,
  FileText,
  Save,
  Plus,
  Palette,
  Calendar,
} from 'lucide-react';
import { useTaskContext } from '@/context/TaskContext';
import { DailyTask, TaskColor } from '@/lib/types';
import { TASK_COLOR_PALETTE } from '@/components/TaskInput';
import { COLOR_ACCENTS } from '@/components/TaskItem';

export const TomorrowPreview: React.FC = () => {
  const {
    tomorrowTasks,
    moveTaskToToday,
    deleteDailyTask,
    updateDailyTaskTitle,
    updateDailyTaskNotes,
    updateDailyTaskColor,
  } = useTaskContext();

  const [isOpen, setIsOpen] = useState(false);
  const [movingTaskId, setMovingTaskId] = useState<string | null>(null);

  // Per-task states
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [editingTitleId, setEditingTitleId] = useState<string | null>(null);
  const [editTitleValue, setEditTitleValue] = useState('');
  const [editingNotesId, setEditingNotesId] = useState<string | null>(null);
  const [editNotesValue, setEditNotesValue] = useState('');
  const [editColorValue, setEditColorValue] = useState<TaskColor>('default');

  const titleInputRef = useRef<HTMLInputElement>(null);
  const notesTextareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (editingTitleId && titleInputRef.current) {
      titleInputRef.current.focus();
      titleInputRef.current.select();
    }
  }, [editingTitleId]);

  useEffect(() => {
    if (editingNotesId && notesTextareaRef.current) {
      notesTextareaRef.current.focus();
    }
  }, [editingNotesId]);

  const toggleTaskExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleStartEditTitle = (task: DailyTask) => {
    setEditingTitleId(task.id);
    setEditTitleValue(task.title.replace(/^[💰🎁]\s*/, ''));
  };

  const handleSaveTitle = (id: string) => {
    if (editTitleValue.trim()) {
      updateDailyTaskTitle(id, editTitleValue.trim());
    }
    setEditingTitleId(null);
  };

  const handleStartEditNotes = (task: DailyTask) => {
    setEditingNotesId(task.id);
    setEditNotesValue(task.notes || '');
    setEditColorValue((task.color as TaskColor) || 'default');
    setExpandedIds((prev) => ({ ...prev, [task.id]: true }));
  };

  const handleSaveNotes = (id: string) => {
    updateDailyTaskNotes(id, editNotesValue.trim() || null);
    if (editColorValue !== 'default') {
      updateDailyTaskColor(id, editColorValue);
    } else {
      updateDailyTaskColor(id, null);
    }
    setEditingNotesId(null);
  };

  const handleMoveToToday = async (taskId: string) => {
    setMovingTaskId(taskId);
    try {
      await moveTaskToToday(taskId);
    } finally {
      setMovingTaskId(null);
    }
  };

  return (
    <div className="rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 shadow-xs overflow-hidden transition-all">
      {/* Collapsible Header */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-3.5 sm:p-4 flex items-center justify-between gap-3 text-left hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 shrink-0">
            <Calendar className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-sm sm:text-base text-slate-900 dark:text-white">
                Tomorrow
              </h3>
              <span className="text-xs font-semibold tabular-nums px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                {tomorrowTasks.length}
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Tasks queued for tomorrow
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400 shrink-0">
          <span className="hidden sm:inline">{isOpen ? 'Hide' : 'Show'}</span>
          {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </div>
      </button>

      {/* Collapsible Body */}
      {isOpen && (
        <div className="p-3.5 pt-2.5 border-t border-slate-100 dark:border-slate-800 animate-fade-in space-y-2">
          {tomorrowTasks.length === 0 ? (
            <div className="text-center py-6 px-4 rounded-xl border border-dashed border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/40">
              <p className="font-semibold text-sm text-slate-700 dark:text-slate-200">
                Nothing scheduled for tomorrow
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Switch the input above to &ldquo;Tomorrow&rdquo; to plan ahead.
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {tomorrowTasks.map((task) => {
                const isExpanded = Boolean(expandedIds[task.id]);
                const isEditingTitle = editingTitleId === task.id;
                const isEditingNotes = editingNotesId === task.id;
                const hasNotes = Boolean(task.notes && task.notes.trim().length > 0);
                const taskColorKey = task.color || 'default';
                const accent = COLOR_ACCENTS[taskColorKey] || COLOR_ACCENTS.default;
                const isMoving = movingTaskId === task.id;
                const displayTitle = task.title.replace(/^[💰🎁]\s*/, '');

                return (
                  <div
                    key={task.id}
                    className={`rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-3 transition-all ${accent.borderLeft}`}
                  >
                    {/* Item Row */}
                    <div className="flex items-center justify-between gap-2.5">
                      <div className="min-w-0 flex-1">
                        {isEditingTitle ? (
                          <div className="flex items-center gap-1.5">
                            <input
                              ref={titleInputRef}
                              type="text"
                              value={editTitleValue}
                              onChange={(e) => setEditTitleValue(e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') handleSaveTitle(task.id);
                                if (e.key === 'Escape') setEditingTitleId(null);
                              }}
                              className="w-full bg-white dark:bg-slate-900 border border-emerald-500 rounded-lg px-2.5 py-1 text-sm font-medium text-slate-900 dark:text-white focus:outline-none"
                            />
                            <button
                              type="button"
                              onClick={() => handleSaveTitle(task.id)}
                              className="p-1 text-emerald-600 dark:text-emerald-400"
                              title="Save"
                            >
                              <CheckCheck className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditingTitleId(null)}
                              className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                              title="Cancel"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-medium text-sm text-slate-800 dark:text-slate-100 break-words">
                              {displayTitle}
                            </span>

                            {hasNotes && !isExpanded && (
                              <button
                                type="button"
                                onClick={() => toggleTaskExpand(task.id)}
                                className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400"
                              >
                                <FileText className="w-3 h-3" />
                                <span>Notes</span>
                              </button>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Action Buttons */}
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => toggleTaskExpand(task.id)}
                          className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors"
                          title={isExpanded ? 'Collapse notes' : 'View notes & color'}
                        >
                          {isExpanded ? (
                            <ChevronUp className="w-4 h-4" />
                          ) : (
                            <ChevronDown className="w-4 h-4" />
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => handleMoveToToday(task.id)}
                          disabled={isMoving}
                          className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-emerald-400 hover:border-emerald-300 dark:hover:border-emerald-700 rounded-lg border border-slate-200 dark:border-slate-700 transition-colors"
                          title="Move to Today's list"
                        >
                          <span>{isMoving ? 'Moving...' : 'Move to Today'}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-emerald-500" />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleStartEditTitle(task)}
                          className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-lg transition-colors"
                          title="Edit task title"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>

                        <button
                          type="button"
                          onClick={() => deleteDailyTask(task.id)}
                          className="p-1 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 rounded-lg transition-colors"
                          title="Delete task"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Expandable Notes & Color Drawer */}
                    {isExpanded && (
                      <div className="mt-3 pt-2.5 border-t border-slate-200/70 dark:border-slate-800 animate-fade-in space-y-2.5">
                        {isEditingNotes ? (
                          <div className="space-y-2.5">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1">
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
                              ref={notesTextareaRef}
                              value={editNotesValue}
                              onChange={(e) => setEditNotesValue(e.target.value)}
                              rows={3}
                              placeholder="Add notes or details..."
                              className="w-full bg-white dark:bg-slate-900 p-2.5 rounded-xl text-xs sm:text-sm border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 leading-relaxed resize-y"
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
                                onClick={() => handleSaveNotes(task.id)}
                                className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-3 py-1 rounded-lg flex items-center gap-1"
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
                                onClick={() => handleStartEditNotes(task)}
                                className="cursor-pointer bg-white dark:bg-slate-900 p-2.5 rounded-xl text-xs sm:text-sm text-slate-700 dark:text-slate-200 border border-transparent hover:border-slate-200 dark:hover:border-slate-700 transition-all"
                                title="Click to edit notes"
                              >
                                <div className="whitespace-pre-wrap leading-relaxed">
                                  {task.notes}
                                </div>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => handleStartEditNotes(task)}
                                className="w-full bg-white dark:bg-slate-900 p-2.5 rounded-xl text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 border border-dashed border-slate-200 dark:border-slate-700 transition-colors flex items-center justify-center gap-1.5"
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
      )}
    </div>
  );
};
