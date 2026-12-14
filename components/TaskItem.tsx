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

export const COLOR_ACCENTS: Record<string, { borderLeft: string; barClass: string }> = {
  red: {
    borderLeft: 'border-l-[3px] border-l-[#9E2A2B] dark:border-l-[#C94A4B]',
    barClass: 'bg-[#9E2A2B] dark:bg-[#C94A4B]',
  },
  orange: {
    borderLeft: 'border-l-[3px] border-l-[#B85D3B] dark:border-l-[#D47A55]',
    barClass: 'bg-[#B85D3B] dark:bg-[#D47A55]',
  },
  amber: {
    borderLeft: 'border-l-[3px] border-l-[#8B5E3C] dark:border-l-[#D4A373]',
    barClass: 'bg-[#8B5E3C] dark:bg-[#D4A373]',
  },
  emerald: {
    borderLeft: 'border-l-[3px] border-l-[#4A6B53] dark:border-l-[#6B9075]',
    barClass: 'bg-[#4A6B53] dark:bg-[#6B9075]',
  },
  blue: {
    borderLeft: 'border-l-[3px] border-l-[#4A6278] dark:border-l-[#6C8CA8]',
    barClass: 'bg-[#4A6278] dark:bg-[#6C8CA8]',
  },
  purple: {
    borderLeft: 'border-l-[3px] border-l-[#6E536E] dark:border-l-[#967596]',
    barClass: 'bg-[#6E536E] dark:bg-[#967596]',
  },
  default: {
    borderLeft: 'border-l-[3px] border-l-[#E2DDD5] dark:border-l-[#2E2A26]',
    barClass: 'bg-[#E2DDD5] dark:bg-[#2E2A26]',
  },
};

export const TaskItem: React.FC<TaskItemProps> = ({ task, isDragDisabled = false }) => {
  const {
    toggleDailyTask,
    updateDailyTaskTitle,
    updateDailyTaskNotes,
    updateDailyTaskColor,
    deleteDailyTask,
    getTaskBountyValue,
    getTaskMinutesUntilDecay,
    isTaskBonus,
  } = useTaskContext();

  const bountyValue = getTaskBountyValue(task);
  const minutesUntilDecay = getTaskMinutesUntilDecay(task);
  const isBonus = isTaskBonus(task);

  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);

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
      setEditTitle(task.title);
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
      setEditTitle(task.title);
      setIsEditingTitle(false);
    }
  };

  const hasNotes = Boolean(task.notes && task.notes.trim().length > 0);
  const taskColorKey = task.color || 'default';
  const accent = COLOR_ACCENTS[taskColorKey] || COLOR_ACCENTS.default;

  return (
    <article
      ref={setNodeRef}
      style={style}
      className={`group relative rounded-md border border-[#E2DDD5] dark:border-[#2E2A26] overflow-hidden select-none transition-colors ${
        task.completed
          ? 'bg-[#F2EFE9]/75 dark:bg-[#181615]'
          : 'bg-[#FFFDF9] dark:bg-[#1E1C1A]'
      } ${
        isDragging
          ? 'z-50 opacity-95 ring-1 ring-[#1F1D1A] dark:ring-[#EDE8E1]'
          : 'hover:border-[#70685E]/50 dark:hover:border-[#8C8479]/50'
      }`}
    >
      {/* Sharp 3px Left Color Accent Bar */}
      <div className={`absolute left-0 top-0 bottom-0 w-[3px] ${accent.barClass}`} />

      {/* Main Slip Row */}
      <div className="flex items-center justify-between gap-1.5 pl-2 pr-2.5 py-2">
        <div className="flex items-center min-w-0 flex-1">
          {/* Drag Handle */}
          {!isDragDisabled && (
            <button
              type="button"
              aria-label="Drag to reorder task"
              {...attributes}
              {...listeners}
              className="cursor-grab active:cursor-grabbing w-7 h-10 flex items-center justify-center text-[#70685E]/55 dark:text-[#8C8479]/55 hover:text-[#1F1D1A] dark:hover:text-[#EDE8E1] transition-colors touch-none focus:outline-none shrink-0"
            >
              <GripVertical className="w-3.5 h-3.5" />
            </button>
          )}

          {/* Square Mechanical Checkbox (40x40 hit target, solid espresso ink when checked) */}
          <button
            type="button"
            onClick={() => toggleDailyTask(task.id)}
            aria-label={task.completed ? 'Mark task as incomplete' : 'Mark task as complete'}
            className="w-10 h-10 flex items-center justify-center shrink-0 focus:outline-none"
          >
            <span
              className={`w-[18px] h-[18px] rounded-[4px] flex items-center justify-center transition-colors ${
                task.completed
                  ? 'border border-[#1F1D1A] dark:border-[#EDE8E1] bg-[#1F1D1A] dark:bg-[#EDE8E1] text-[#FFFDF9] dark:text-[#151413]'
                  : 'border border-[#70685E]/70 dark:border-[#8C8479]/70 hover:border-[#1F1D1A] dark:hover:border-[#EDE8E1] bg-[#FFFDF9] dark:bg-[#151413]'
              }`}
            >
              {task.completed && <Check className="w-3 h-3 stroke-[2.75]" />}
            </span>
          </button>

          {/* Task Title & Sub-Label */}
          <div className="flex-1 min-w-0 py-0.5 pr-1.5">
            {isEditingTitle ? (
              <div className="flex items-center gap-1">
                <input
                  ref={titleInputRef}
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  onKeyDown={handleTitleKeyDown}
                  className="w-full bg-[#F7F5F0] dark:bg-[#151413] border border-[#1F1D1A] dark:border-[#EDE8E1] rounded-md px-2.5 py-1.5 text-sm font-sans font-medium text-[#1F1D1A] dark:text-[#EDE8E1] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleSaveTitle}
                  className="w-10 h-10 flex items-center justify-center text-[#8B5E3C] dark:text-[#D4A373] hover:opacity-80 shrink-0"
                  title="Save title"
                  aria-label="Save title"
                >
                  <CheckCheck className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEditTitle(task.title);
                    setIsEditingTitle(false);
                  }}
                  className="w-10 h-10 flex items-center justify-center text-[#70685E] dark:text-[#8C8479] hover:text-[#1F1D1A] dark:hover:text-[#EDE8E1] shrink-0"
                  title="Cancel"
                  aria-label="Cancel edit"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div>
                <p
                  onClick={() => toggleDailyTask(task.id)}
                  className={`font-sans font-medium text-[15px] leading-snug break-words cursor-pointer transition-colors ${
                    task.completed
                      ? 'text-[#70685E] dark:text-[#8C8479] line-through'
                      : 'text-[#1F1D1A] dark:text-[#EDE8E1]'
                  }`}
                >
                  {task.title}
                </p>

                {hasNotes && (
                  <button
                    type="button"
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="font-mono text-[10px] tracking-wider uppercase text-[#70685E] dark:text-[#8C8479] hover:text-[#1F1D1A] dark:hover:text-[#EDE8E1] mt-0.5 inline-flex items-center gap-1"
                  >
                    <span>NOTES</span>
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right Cluster: [CLAIMED] Stamp, Tabular $ Bounty & Controls */}
        {!isEditingTitle && (
          <div className="flex items-center gap-1.5 shrink-0">
            {task.completed && (
              <span className="font-mono text-[10px] tracking-wider uppercase font-semibold text-[#9E2A2B] dark:text-[#C94A4B] border border-[#9E2A2B] dark:border-[#C94A4B] px-1.5 py-0.5 rounded-[4px] leading-none shrink-0">
                [CLAIMED]
              </span>
            )}

            <span
              className="font-mono text-sm tracking-wider font-semibold text-[#8B5E3C] dark:text-[#D4A373] text-right shrink-0 min-w-[34px]"
              title={
                isBonus
                  ? task.completed
                    ? 'On Deck bonus claimed: +$10 added to weekly ledger'
                    : 'On Deck bonus task: Fixed $10 value (no decay)'
                  : task.completed
                  ? `Task reward claimed: +$${bountyValue} added to weekly ledger`
                  : bountyValue <= 20
                  ? 'Minimum floor reached ($20)'
                  : `Decreases by $1/hr (min $20). Next -$1 in ${minutesUntilDecay ?? 60}m`
              }
            >
              ${bountyValue}
            </span>

            <div className="flex items-center">
              <button
                type="button"
                onClick={() => setIsExpanded(!isExpanded)}
                aria-label={isExpanded ? 'Collapse notes' : 'Expand notes'}
                title={isExpanded ? 'Collapse notes & accent' : 'Notes & accent'}
                className={`w-8 h-10 flex items-center justify-center rounded transition-colors ${
                  isExpanded || hasNotes
                    ? 'text-[#1F1D1A] dark:text-[#EDE8E1]'
                    : 'text-[#70685E] dark:text-[#8C8479] hover:text-[#1F1D1A] dark:hover:text-[#EDE8E1] sm:opacity-60 group-hover:opacity-100'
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
                title="Edit title"
                className="w-8 h-10 flex items-center justify-center text-[#70685E] dark:text-[#8C8479] hover:text-[#1F1D1A] dark:hover:text-[#EDE8E1] rounded transition-colors sm:opacity-0 group-hover:opacity-100"
              >
                <Edit3 className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => deleteDailyTask(task.id)}
                aria-label="Delete task"
                title="Delete task"
                className="w-8 h-10 flex items-center justify-center text-[#70685E] dark:text-[#8C8479] hover:text-[#9E2A2B] dark:hover:text-[#C94A4B] rounded transition-colors sm:opacity-0 group-hover:opacity-100"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Recessed Warm Parchment Expandable Notes Drawer */}
      {isExpanded && (
        <div className="px-4 py-3 bg-[#F2EFE9]/75 dark:bg-[#181615] border-t border-[#E2DDD5] dark:border-[#2E2A26] animate-fade-in space-y-2.5">
          {isEditingNotes ? (
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="font-mono text-[11px] tracking-wider uppercase text-[#70685E] dark:text-[#8C8479] flex items-center gap-1.5">
                  <Palette className="w-3 h-3" />
                  <span>ACCENT</span>
                </span>
                <div className="flex items-center gap-1.5">
                  {TASK_COLOR_PALETTE.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setSelectedColor(p.id)}
                      title={p.name}
                      aria-label={`Accent ${p.name}`}
                      className={`w-6 h-6 rounded-full flex items-center justify-center transition-transform ${
                        selectedColor === p.id
                          ? 'ring-1 ring-[#1F1D1A] dark:ring-[#EDE8E1] ring-offset-1 ring-offset-[#F2EFE9] dark:ring-offset-[#181615] scale-110'
                          : 'opacity-80 hover:opacity-100'
                      }`}
                    >
                      <span className={`w-4 h-4 rounded-full ${p.bgClass}`} />
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                <div className="font-mono text-[11px] tracking-wider uppercase text-[#70685E] dark:text-[#8C8479]">
                  Notes &amp; Checklist
                </div>
                <textarea
                  ref={notesTextareaRef}
                  value={editNotes}
                  onChange={(e) => setEditNotes(e.target.value)}
                  rows={3}
                  placeholder="Add ledger notes, checklist items, or context..."
                  className="w-full bg-[#FFFDF9] dark:bg-[#151413] p-2.5 rounded-md text-xs font-mono border border-[#E2DDD5] dark:border-[#2E2A26] text-[#1F1D1A] dark:text-[#EDE8E1] placeholder-[#70685E]/60 dark:placeholder-[#8C8479]/60 focus:outline-none focus:border-[#1F1D1A] dark:focus:border-[#EDE8E1] leading-relaxed resize-y"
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
                  className="h-10 px-3 font-mono text-xs uppercase tracking-wider rounded-md border border-[#E2DDD5] dark:border-[#2E2A26] bg-[#FFFDF9] dark:bg-[#1E1C1A] text-[#70685E] dark:text-[#8C8479] hover:text-[#1F1D1A] dark:hover:text-[#EDE8E1] transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSaveNotes}
                  className="h-10 bg-[#1F1D1A] dark:bg-[#EDE8E1] text-[#FFFDF9] dark:text-[#151413] hover:opacity-90 font-mono text-xs font-semibold uppercase tracking-wider px-3.5 rounded-md transition-opacity flex items-center gap-1.5"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Save</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-2.5">
              {/* Circular Accent Swatches Preview / Quick Switch */}
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="font-mono text-[11px] tracking-wider uppercase text-[#70685E] dark:text-[#8C8479]">
                  ACCENT
                </span>
                <div className="flex items-center gap-1.5">
                  {TASK_COLOR_PALETTE.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() =>
                        updateDailyTaskColor(task.id, p.id !== 'default' ? p.id : null)
                      }
                      title={p.name}
                      aria-label={`Set accent ${p.name}`}
                      className={`w-6 h-6 rounded-full flex items-center justify-center transition-transform ${
                        taskColorKey === p.id
                          ? 'ring-1 ring-[#1F1D1A] dark:ring-[#EDE8E1] ring-offset-1 ring-offset-[#F2EFE9] dark:ring-offset-[#181615] scale-110'
                          : 'opacity-75 hover:opacity-100'
                      }`}
                    >
                      <span className={`w-4 h-4 rounded-full ${p.bgClass}`} />
                    </button>
                  ))}
                </div>
              </div>

              {hasNotes ? (
                <div
                  onClick={() => setIsEditingNotes(true)}
                  className="cursor-pointer bg-[#FFFDF9] dark:bg-[#151413] p-3 rounded-md text-xs font-mono text-[#1F1D1A] dark:text-[#EDE8E1] border border-[#E2DDD5] dark:border-[#2E2A26] hover:border-[#70685E] dark:hover:border-[#8C8479] transition-colors"
                  title="Click to edit notes"
                >
                  <div className="whitespace-pre-wrap leading-relaxed">
                    {task.notes}
                  </div>
                  <div className="mt-2 pt-2 border-t border-[#E2DDD5]/70 dark:border-[#2E2A26]/70 flex items-center text-[10px] uppercase tracking-wider text-[#70685E] dark:text-[#8C8479]">
                    <span className="flex items-center gap-1">
                      <Edit3 className="w-2.5 h-2.5" /> Edit notes
                    </span>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsEditingNotes(true)}
                  className="w-full min-h-[40px] bg-[#FFFDF9] dark:bg-[#151413] p-2.5 rounded-md text-xs font-mono tracking-wider text-[#70685E] dark:text-[#8C8479] hover:text-[#1F1D1A] dark:hover:text-[#EDE8E1] border border-[#E2DDD5] dark:border-[#2E2A26] hover:border-[#70685E] dark:hover:border-[#8C8479] transition-colors flex items-center justify-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add notes or checklist items</span>
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </article>
  );
};
