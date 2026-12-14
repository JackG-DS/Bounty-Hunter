'use client';

import React, { useState, useRef, useEffect } from 'react';
import {
  ChevronDown,
  ChevronRight,
  ArrowUpRight,
  Trash2,
  Edit3,
  CheckCheck,
  X,
  FileText,
  Save,
  Plus,
  Palette,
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
    getTaskBountyValue,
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
    setEditTitleValue(task.title);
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

  const totalQueuedBounty = tomorrowTasks.reduce(
    (sum, task) => sum + getTaskBountyValue(task),
    0
  );

  return (
    <section
      aria-label="Tomorrow's queued tasks"
      className="rounded bg-[#FFFDF9] dark:bg-[#1E1C1A] border border-[#E2DDD5] dark:border-[#2E2A26] overflow-hidden transition-colors"
    >
      {/* Collapsible Drawer Header (48px target) */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full min-h-[48px] px-3.5 py-2.5 flex items-center justify-between gap-3 text-left hover:bg-[#F2EFE9]/50 dark:hover:bg-[#181615] transition-colors"
      >
        <div className="flex items-center gap-2 min-w-0">
          {isOpen ? (
            <ChevronDown className="w-4 h-4 text-[#70685E] dark:text-[#8C8479] shrink-0" />
          ) : (
            <ChevronRight className="w-4 h-4 text-[#70685E] dark:text-[#8C8479] shrink-0" />
          )}
          <span className="font-mono text-xs tracking-wider uppercase font-semibold text-[#1F1D1A] dark:text-[#EDE8E1]">
            Tomorrow ({tomorrowTasks.length})
          </span>
        </div>

        <span className="font-mono text-[11px] tracking-wider uppercase text-[#8B5E3C] dark:text-[#D4A373] shrink-0">
          {tomorrowTasks.length > 0
            ? `$${totalQueuedBounty.toLocaleString()} QUEUED`
            : 'DECAY PAUSED'}
        </span>
      </button>

      {/* Collapsible Ruled Body */}
      {isOpen && (
        <div className="border-t border-[#E2DDD5] dark:border-[#2E2A26] animate-fade-in">
          {tomorrowTasks.length === 0 ? (
            <div className="text-center py-6 px-4 bg-[#F2EFE9]/30 dark:bg-[#181615]/50">
              <p className="font-serif font-semibold text-sm text-[#1F1D1A] dark:text-[#EDE8E1]">
                No Tasks Queued for Tomorrow
              </p>
              <p className="font-mono text-[11px] tracking-wider text-[#70685E] dark:text-[#8C8479] mt-1">
                Switch the input toggle above to &ldquo;Tomorrow&rdquo; to stage upcoming work.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#E2DDD5] dark:divide-[#2E2A26]">
              {tomorrowTasks.map((task) => {
                const isExpanded = Boolean(expandedIds[task.id]);
                const isEditingTitle = editingTitleId === task.id;
                const isEditingNotes = editingNotesId === task.id;
                const hasNotes = Boolean(task.notes && task.notes.trim().length > 0);
                const taskColorKey = task.color || 'default';
                const accent = COLOR_ACCENTS[taskColorKey] || COLOR_ACCENTS.default;
                const isMoving = movingTaskId === task.id;
                const bountyVal = getTaskBountyValue(task);

                return (
                  <div
                    key={task.id}
                    className={`bg-[#FFFDF9] dark:bg-[#1E1C1A] transition-colors ${accent.borderLeft}`}
                  >
                    {/* Item Row */}
                    <div className="flex items-center justify-between gap-2 px-3.5 py-2">
                      <div className="min-w-0 flex-1">
                        {isEditingTitle ? (
                          <div className="flex items-center gap-1">
                            <input
                              ref={titleInputRef}
                              type="text"
                              value={editTitleValue}
                              onChange={(e) => setEditTitleValue(e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') handleSaveTitle(task.id);
                                if (e.key === 'Escape') setEditingTitleId(null);
                              }}
                              className="w-full bg-[#F7F5F0] dark:bg-[#151413] border border-[#8B5E3C] dark:border-[#D4A373] rounded px-2.5 py-1.5 text-sm font-medium text-[#1F1D1A] dark:text-[#EDE8E1] focus:outline-none"
                            />
                            <button
                              type="button"
                              onClick={() => handleSaveTitle(task.id)}
                              className="w-10 h-10 flex items-center justify-center text-[#8B5E3C] dark:text-[#D4A373]"
                              aria-label="Save title"
                            >
                              <CheckCheck className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditingTitleId(null)}
                              className="w-10 h-10 flex items-center justify-center text-[#70685E] dark:text-[#8C8479]"
                              aria-label="Cancel edit"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-baseline gap-2 flex-wrap">
                            <span className="font-sans text-sm text-[#1F1D1A] dark:text-[#EDE8E1] break-words">
                              {task.title}
                            </span>

                            <span
                              className="font-mono text-xs tracking-wider font-semibold text-[#8B5E3C] dark:text-[#D4A373] shrink-0"
                              title="Decay paused until moved to Today"
                            >
                              ${bountyVal}
                            </span>

                            {hasNotes && !isExpanded && (
                              <button
                                type="button"
                                onClick={() => toggleTaskExpand(task.id)}
                                className="inline-flex items-center gap-1 font-mono text-[10px] tracking-wider uppercase px-1.5 py-0.5 rounded-[2px] border border-[#E2DDD5] dark:border-[#2E2A26] bg-[#F7F5F0] dark:bg-[#151413] text-[#70685E] dark:text-[#8C8479]"
                              >
                                <FileText className="w-2.5 h-2.5" />
                                <span>Notes</span>
                              </button>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Action Buttons (40px touch height) */}
                      <div className="flex items-center gap-0.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => toggleTaskExpand(task.id)}
                          className="w-9 h-10 flex items-center justify-center rounded text-[#70685E] dark:text-[#8C8479] hover:text-[#1F1D1A] dark:hover:text-[#EDE8E1] transition-colors"
                          title={isExpanded ? 'Collapse notes' : 'Notes & accent'}
                          aria-label={isExpanded ? 'Collapse notes' : 'Notes and accent'}
                        >
                          {isExpanded ? (
                            <ChevronDown className="w-4 h-4 rotate-180" />
                          ) : (
                            <ChevronDown className="w-4 h-4" />
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => handleMoveToToday(task.id)}
                          disabled={isMoving}
                          className="h-10 inline-flex items-center gap-1 font-mono text-[11px] tracking-wider uppercase px-2.5 bg-[#F7F5F0] dark:bg-[#151413] text-[#1F1D1A] dark:text-[#EDE8E1] hover:border-[#8B5E3C] dark:hover:border-[#D4A373] rounded border border-[#E2DDD5] dark:border-[#2E2A26] transition-colors"
                          title="Move to Today immediately"
                        >
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#8B5E3C] dark:text-[#D4A373]" />
                          <span>{isMoving ? 'Moving...' : 'Move Today'}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleStartEditTitle(task)}
                          className="w-9 h-10 flex items-center justify-center text-[#70685E] dark:text-[#8C8479] hover:text-[#1F1D1A] dark:hover:text-[#EDE8E1] rounded transition-colors"
                          title="Edit task title"
                          aria-label="Edit task title"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>

                        <button
                          type="button"
                          onClick={() => deleteDailyTask(task.id)}
                          className="w-9 h-10 flex items-center justify-center text-[#70685E] dark:text-[#8C8479] hover:text-[#9E2A2B] dark:hover:text-[#C94A4B] rounded transition-colors"
                          title="Delete queued task"
                          aria-label="Delete queued task"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Recessed Expandable Notes & Accent Drawer */}
                    {isExpanded && (
                      <div className="px-4 py-3 bg-[#F2EFE9]/50 dark:bg-[#181615] border-t border-[#E2DDD5] dark:border-[#2E2A26] animate-fade-in space-y-2.5">
                        {isEditingNotes ? (
                          <div className="space-y-2.5">
                            <div className="flex items-center justify-between gap-2 flex-wrap">
                              <span className="font-mono text-[11px] tracking-wider uppercase text-[#70685E] dark:text-[#8C8479] flex items-center gap-1">
                                <Palette className="w-3 h-3" />
                                <span>Left Accent Rule</span>
                              </span>
                              <div className="flex items-center gap-1.5">
                                {TASK_COLOR_PALETTE.map((p) => (
                                  <button
                                    key={p.id}
                                    type="button"
                                    onClick={() => setEditColorValue(p.id)}
                                    title={p.name}
                                    aria-label={`Accent ${p.name}`}
                                    className={`w-6 h-6 rounded-[2px] flex items-center justify-center transition-all ${
                                      editColorValue === p.id
                                        ? 'ring-1 ring-[#1F1D1A] dark:ring-[#EDE8E1] bg-[#FFFDF9] dark:bg-[#1E1C1A]'
                                        : 'hover:bg-[#FFFDF9]/60 dark:hover:bg-[#1E1C1A]/60'
                                    }`}
                                  >
                                    <span className={`w-3.5 h-3.5 rounded-[2px] ${p.bgClass}`} />
                                  </button>
                                ))}
                              </div>
                            </div>

                            <textarea
                              ref={notesTextareaRef}
                              value={editNotesValue}
                              onChange={(e) => setEditNotesValue(e.target.value)}
                              rows={3}
                              placeholder="Add ledger notes or checklist items..."
                              className="w-full bg-[#FFFDF9] dark:bg-[#151413] p-2.5 rounded text-xs font-mono border border-[#E2DDD5] dark:border-[#2E2A26] text-[#1F1D1A] dark:text-[#EDE8E1] focus:outline-none focus:border-[#8B5E3C] dark:focus:border-[#D4A373] leading-relaxed resize-y"
                            />

                            <div className="flex items-center justify-end gap-2">
                              <button
                                type="button"
                                onClick={() => setEditingNotesId(null)}
                                className="h-10 px-3 font-mono text-xs uppercase tracking-wider rounded border border-[#E2DDD5] dark:border-[#2E2A26] text-[#70685E] dark:text-[#8C8479]"
                              >
                                Cancel
                              </button>
                              <button
                                type="button"
                                onClick={() => handleSaveNotes(task.id)}
                                className="h-10 px-3.5 bg-[#1F1D1A] dark:bg-[#EDE8E1] text-[#FFFDF9] dark:text-[#151413] hover:opacity-90 font-mono text-xs font-semibold uppercase tracking-wider rounded flex items-center gap-1.5"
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
                                onClick={() => handleStartEditNotes(task)}
                                className="cursor-pointer bg-[#FFFDF9] dark:bg-[#151413] p-2.5 rounded text-xs font-mono text-[#1F1D1A] dark:text-[#EDE8E1] border border-[#E2DDD5] dark:border-[#2E2A26] hover:border-[#8B5E3C] dark:hover:border-[#D4A373] transition-colors"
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
                                className="w-full min-h-[40px] bg-[#FFFDF9] dark:bg-[#151413] p-2.5 rounded text-xs font-mono tracking-wider text-[#70685E] dark:text-[#8C8479] hover:text-[#1F1D1A] dark:hover:text-[#EDE8E1] border border-[#E2DDD5] dark:border-[#2E2A26] transition-colors flex items-center justify-center gap-1.5"
                              >
                                <Plus className="w-3.5 h-3.5" />
                                <span>Add notes or accent color</span>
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
    </section>
  );
};
