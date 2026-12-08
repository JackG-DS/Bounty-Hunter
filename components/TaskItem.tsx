'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import {
  GripVertical,
  Check,
  Trash2,
  Edit3,
  CheckCheck,
  X,
  ChevronDown,
  ChevronUp,
  FileText,
  Save,
  Plus,
  Palette,
} from 'lucide-react';
import { DailyTask, TaskColor } from '@/lib/types';
import { useTaskContext } from '@/context/TaskContext';
import { TASK_COLOR_PALETTE } from '@/components/TaskInput';

interface TaskItemProps {
  task: DailyTask;
  isDragDisabled?: boolean;
}

export const COLOR_ACCENTS: Record<string, { borderLeft: string }> = {
  red: { borderLeft: 'border-l-4 border-l-rose-500' },
  orange: { borderLeft: 'border-l-4 border-l-orange-500' },
  amber: { borderLeft: 'border-l-4 border-l-amber-500' },
  emerald: { borderLeft: 'border-l-4 border-l-emerald-500' },
  blue: { borderLeft: 'border-l-4 border-l-blue-500' },
  purple: { borderLeft: 'border-l-4 border-l-violet-500' },
  default: { borderLeft: '' },
};

export const TaskItem: React.FC<TaskItemProps> = ({ task, isDragDisabled = false }) => {
  const {
    toggleDailyTask,
    updateDailyTaskTitle,
    updateDailyTaskNotes,
    updateDailyTaskColor,
    deleteDailyTask,
    isTaskBonus,
  } = useTaskContext();

  const isOnDeck = isTaskBonus(task);
  const displayTitle = task.title.replace(/^[💰🎁]\s*/, '');

  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [editTitle, setEditTitle] = useState(displayTitle);

  const [isExpanded, setIsExpanded] = useState(false);
  const [isEditingNotes, setIsEditingNotes] = useState(false);
  const [editNotes, setEditNotes] = useState(task.notes || '');
  const [selectedColor, setSelectedColor] = useState<TaskColor>((task.color as TaskColor) || 'default');

  const titleInputRef = useRef<HTMLInputElement>(null);
  const notesTextareaRef = useRef<HTMLTextAreaElement>(null);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: task.id,
    disabled: isDragDisabled || isEditingTitle || isEditingNotes,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  useEffect(() => {
    setEditTitle(task.title.replace(/^[💰🎁]\s*/, ''));
  }, [task.title]);

  useEffect(() => {
    setEditNotes(task.notes || '');
  }, [task.notes]);

  useEffect(() => {
    setSelectedColor((task.color as TaskColor) || 'default');
  }, [task.color]);

  useEffect(() => {
    if (isEditingTitle && titleInputRef.current) {
      titleInputRef.current.focus();
      titleInputRef.current.select();
    }
  }, [isEditingTitle]);

  useEffect(() => {
    if (isEditingNotes && notesTextareaRef.current) {
      notesTextareaRef.current.focus();
    }
  }, [isEditingNotes]);

  const handleSaveTitle = () => {
    if (editTitle.trim()) {
      updateDailyTaskTitle(task.id, editTitle.trim());
    } else {
      setEditTitle(displayTitle);
    }
    setIsEditingTitle(false);
  };

  const handleSaveNotes = () => {
    updateDailyTaskNotes(task.id, editNotes.trim() || null);
    if (selectedColor !== (task.color || 'default')) {
      updateDailyTaskColor(task.id, selectedColor !== 'default' ? selectedColor : null);
    }
    setIsEditingNotes(false);
  };

  const handleTitleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSaveTitle();
    } else if (e.key === 'Escape') {
      setEditTitle(displayTitle);
      setIsEditingTitle(false);
    }
  };

  const hasNotes = Boolean(task.notes && task.notes.trim().length > 0);
  const taskColorKey = task.color || 'default';
  const accent = COLOR_ACCENTS[taskColorKey] || COLOR_ACCENTS.default;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group relative rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-3.5 shadow-xs transition-all select-none ${
        accent.borderLeft
      } ${
        isDragging
          ? 'z-50 opacity-95 ring-2 ring-emerald-500/50 shadow-lg'
          : 'hover:border-slate-300 dark:hover:border-slate-700'
      }`}
    >
      {/* Main Task Row */}
      <div className="flex items-center gap-2.5">
        {/* Drag Handle */}
        {!isDragDisabled && (
          <button
            type="button"
            aria-label="Drag to reorder task"
            {...attributes}
            {...listeners}
            className="cursor-grab active:cursor-grabbing p-0.5 -ml-1 text-slate-300 dark:text-slate-600 hover:text-slate-500 dark:hover:text-slate-400 transition-colors touch-none focus:outline-none shrink-0"
          >
            <GripVertical className="w-4 h-4" />
          </button>
        )}

        {/* Circular Checkbox */}
        <button
          type="button"
          onClick={() => toggleDailyTask(task.id)}
          aria-label={task.completed ? 'Mark task as incomplete' : 'Mark task as complete'}
          className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 transition-all ${
            task.completed
              ? 'bg-emerald-500 border border-emerald-500 text-white shadow-xs'
              : 'border-2 border-slate-300 dark:border-slate-600 hover:border-emerald-500 dark:hover:border-emerald-400 bg-transparent'
          }`}
        >
          {task.completed && <Check className="w-3 h-3 stroke-[3]" />}
        </button>

        {/* Task Title / Inline Edit */}
        <div className="flex-1 min-w-0">
          {isEditingTitle ? (
            <div className="flex items-center gap-1.5">
              <input
                ref={titleInputRef}
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                onKeyDown={handleTitleKeyDown}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-emerald-500 rounded-xl px-2.5 py-1 text-sm font-medium text-slate-900 dark:text-white focus:outline-none"
              />
              <button
                type="button"
                onClick={handleSaveTitle}
                className="p-1.5 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 rounded-lg"
                title="Save title"
              >
                <CheckCheck className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setEditTitle(displayTitle);
                  setIsEditingTitle(false);
                }}
                className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-lg"
                title="Cancel"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2 flex-wrap">
              <span
                onClick={() => toggleDailyTask(task.id)}
                className={`font-medium text-sm sm:text-base break-words cursor-pointer transition-all ${
                  task.completed
                    ? 'opacity-50 text-slate-400 dark:text-slate-500 line-through'
                    : 'text-slate-800 dark:text-slate-100'
                }`}
              >
                {displayTitle}
              </span>

              {/* On Deck Badge */}
              {isOnDeck && (
                <span className="inline-flex items-center text-[11px] font-semibold px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-300 border border-indigo-200/70 dark:border-indigo-800/50 shrink-0">
                  On Deck
                </span>
              )}

              {/* Note Indicator */}
              {hasNotes && !isExpanded && (
                <button
                  type="button"
                  onClick={() => setIsExpanded(true)}
                  className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-colors"
                  title="View notes"
                >
                  <FileText className="w-3 h-3" />
                  <span>Notes</span>
                </button>
              )}
            </div>
          )}
        </div>

        {/* Action Buttons: Expand Chevron, Edit & Delete */}
        {!isEditingTitle && (
          <div className="flex items-center gap-0.5 shrink-0">
            <button
              type="button"
              onClick={() => setIsExpanded(!isExpanded)}
              aria-label={isExpanded ? 'Collapse notes' : 'Expand notes'}
              title={isExpanded ? 'Collapse details' : 'Expand details & notes'}
              className={`p-1.5 rounded-lg text-xs flex items-center transition-colors ${
                isExpanded || hasNotes
                  ? 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                  : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 opacity-90 sm:opacity-0 group-hover:opacity-100'
              }`}
            >
              {isExpanded ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsEditingTitle(true)}
              aria-label="Edit task title"
              className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors opacity-90 sm:opacity-0 group-hover:opacity-100"
            >
              <Edit3 className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => deleteDailyTask(task.id)}
              aria-label="Delete task"
              className="p-1.5 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg transition-colors opacity-90 sm:opacity-0 group-hover:opacity-100"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Expandable Notes Drawer */}
      {isExpanded && (
        <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 animate-fade-in space-y-2.5">
          {isEditingNotes ? (
            <div className="space-y-2.5">
              {/* Color Selector in Edit Mode */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                  <Palette className="w-3.5 h-3.5" />
                  <span>Color Tag</span>
                </span>
                <div className="flex items-center gap-2">
                  {TASK_COLOR_PALETTE.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setSelectedColor(p.id)}
                      title={p.name}
                      className={`w-4 h-4 rounded-full transition-transform ${p.bgClass} ${
                        selectedColor === p.id
                          ? 'ring-2 ring-slate-900 dark:ring-white ring-offset-2 ring-offset-white dark:ring-offset-slate-900 scale-110'
                          : 'opacity-75 hover:opacity-100'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Notes Textarea */}
              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
                  <span>Notes</span>
                </div>
                <textarea
                  ref={notesTextareaRef}
                  value={editNotes}
                  onChange={(e) => setEditNotes(e.target.value)}
                  rows={3}
                  placeholder="Add notes, details, or subtasks..."
                  className="w-full bg-slate-50 dark:bg-slate-800/80 p-2.5 rounded-xl text-xs sm:text-sm border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 leading-relaxed resize-y"
                />
              </div>

              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setEditNotes(task.notes || '');
                    setSelectedColor((task.color as TaskColor) || 'default');
                    setIsEditingNotes(false);
                  }}
                  className="px-3 py-1.5 text-xs font-medium rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSaveNotes}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-3 py-1.5 rounded-xl transition-colors flex items-center gap-1"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Save</span>
                </button>
              </div>
            </div>
          ) : (
            <div>
              {hasNotes ? (
                <div
                  onClick={() => setIsEditingNotes(true)}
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
                  onClick={() => setIsEditingNotes(true)}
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
};
