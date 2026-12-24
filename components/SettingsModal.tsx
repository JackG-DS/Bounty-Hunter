'use client';

import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Trash2,
  Download,
  Code2,
  Copy,
  Check,
  Database,
  BookOpen,
} from 'lucide-react';
import { useTaskContext } from '@/context/TaskContext';
import { SupabaseConfig } from '@/lib/types';
import { getLocalDateString } from '@/lib/dateUtils';
import { AuthCard } from './AuthCard';

interface NeonStatusInfo {
  configured: boolean;
  databaseConnected: boolean;
  databaseName: string | null;
  authConfigured: boolean;
  branch: string;
  branchId: string;
  error: string | null;
}

export const SettingsModal: React.FC = () => {
  const {
    supabaseConfig,
    updateSupabaseConfig,
    isSyncing,
    syncStatus,
    refreshTasks,
    settings,
    updateSettings,
    clearAllLocalData,
    dailyTasks,
    poolTasks,
    openOnboarding,
  } = useTaskContext();

  const [enabled, setEnabled] = useState(supabaseConfig.enabled);
  const [copiedSchema, setCopiedSchema] = useState(false);
  const [showSql, setShowSql] = useState(false);
  const [neonStatus, setNeonStatus] = useState<NeonStatusInfo | null>(null);

  useEffect(() => {
    setEnabled(supabaseConfig.enabled);
  }, [supabaseConfig.enabled]);

  useEffect(() => {
    fetch('/api/neon/status', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => setNeonStatus(data))
      .catch(() => setNeonStatus(null));
  }, []);

  const handleToggleEnabled = async () => {
    const nextEnabled = !enabled;
    setEnabled(nextEnabled);
    const newConfig: SupabaseConfig = {
      url: 'neon-postgres',
      anonKey: 'neon-auth',
      enabled: nextEnabled,
    };
    await updateSupabaseConfig(newConfig);
  };

  const handleExportData = () => {
    const backup = {
      exportedAt: new Date().toISOString(),
      dailyTasks,
      poolTasks,
      settings,
    };
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
    const blobUrl = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = blobUrl;
    a.download = `ondeck-backup-${getLocalDateString()}.json`;
    a.click();
    URL.revokeObjectURL(blobUrl);
  };

  const schemaSQL = `-- 1. Create Daily Tasks Table
create table if not exists public.daily_tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references neon_auth."user"(id) on delete cascade,
  title text not null,
  notes text,
  color text,
  completed boolean not null default false,
  order_index integer not null default 0,
  date_assigned date not null default current_date,
  created_at timestamptz not null default timezone('utc'::text, now())
);

-- 2. Create Bonus Pool Tasks Table
create table if not exists public.pool_tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references neon_auth."user"(id) on delete cascade,
  title text not null,
  notes text,
  color text,
  created_at timestamptz not null default timezone('utc'::text, now())
);

-- 3. Create Recurring Tasks Table
create table if not exists public.recurring_tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references neon_auth."user"(id) on delete cascade,
  title text not null,
  notes text,
  color text,
  frequency text not null check (frequency in ('daily', 'weekly')),
  day_of_week integer check (day_of_week between 0 and 6),
  created_at timestamptz not null default timezone('utc'::text, now())
);

-- 4. Create User Settings Table
create table if not exists public.user_settings (
  user_id uuid primary key references neon_auth."user"(id) on delete cascade,
  reset_time text not null default '04:00',
  last_reset_date date,
  day_ended_date date,
  updated_at timestamptz not null default timezone('utc'::text, now())
);`;

  const copySql = () => {
    navigator.clipboard.writeText(schemaSQL);
    setCopiedSchema(true);
    setTimeout(() => setCopiedSchema(false), 2000);
  };

  return (
    <div className="space-y-5 pb-12 animate-fade-in">
      {/* Page Title */}
      <div className="border-b border-[#E2DDD5] dark:border-[#2E2A26] pb-3">
        <h2 className="font-serif font-semibold text-xl text-[#1F1D1A] dark:text-[#EDE8E1]">
          Settings &amp; Cloud Sync
        </h2>
        <p className="text-xs sm:text-sm text-[#70685E] dark:text-[#8C8479] mt-0.5">
          Manage Neon Serverless Postgres sync, authentication credentials, and app preferences.
        </p>
      </div>

      {/* Neon Auth User Authentication Card */}
      <AuthCard />

      {/* Neon Cloud Sync Config Card */}
      <div className="p-4 sm:p-5 rounded-md bg-[#FFFDF9] dark:bg-[#1E1C1A] border border-[#E2DDD5] dark:border-[#2E2A26] space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="font-serif font-semibold text-base text-[#1F1D1A] dark:text-[#EDE8E1]">
              Neon Cloud Sync
            </h3>
            <p className="text-xs text-[#70685E] dark:text-[#8C8479] mt-0.5">
              Powered by Neon Serverless Postgres &amp; Better Auth.
            </p>
          </div>

          <button
            type="button"
            onClick={handleToggleEnabled}
            className={`h-10 font-mono text-xs tracking-wider uppercase px-3.5 rounded border transition-colors shrink-0 ${
              enabled
                ? 'bg-[#1F1D1A] dark:bg-[#EDE8E1] text-[#FFFDF9] dark:text-[#151413] border-[#1F1D1A] dark:border-[#EDE8E1] font-semibold'
                : 'bg-[#F7F5F0] dark:bg-[#151413] text-[#70685E] dark:text-[#8C8479] border-[#E2DDD5] dark:border-[#2E2A26]'
            }`}
          >
            {enabled ? 'Enabled' : 'Disabled'}
          </button>
        </div>

        {/* Sync Status Badge */}
        <div className="flex items-center justify-between gap-2 p-2.5 bg-[#F7F5F0] dark:bg-[#151413] border border-[#E2DDD5] dark:border-[#2E2A26] rounded font-mono text-xs tracking-wider">
          <div className="flex items-center gap-2">
            <span className="text-[#70685E] dark:text-[#8C8479] uppercase">Status:</span>
            <span
              className={`font-semibold flex items-center gap-1.5 ${
                isSyncing
                  ? 'text-[#8B5E3C] dark:text-[#D4A373]'
                  : syncStatus === 'synced'
                  ? 'text-[#1F1D1A] dark:text-[#EDE8E1]'
                  : syncStatus === 'error'
                  ? 'text-[#9E2A2B] dark:text-[#C94A4B]'
                  : 'text-[#70685E] dark:text-[#8C8479]'
              }`}
            >
              {isSyncing ? (
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              ) : syncStatus === 'synced' ? (
                <CheckCircle2 className="w-3.5 h-3.5" />
              ) : syncStatus === 'error' ? (
                <AlertCircle className="w-3.5 h-3.5" />
              ) : null}
              {isSyncing ? 'SYNCING...' : syncStatus.toUpperCase()}
            </span>
          </div>

          {enabled && (
            <button
              type="button"
              onClick={() => refreshTasks()}
              disabled={isSyncing}
              className="h-10 px-3 font-mono text-xs uppercase tracking-wider bg-[#FFFDF9] dark:bg-[#1E1C1A] text-[#1F1D1A] dark:text-[#EDE8E1] border border-[#E2DDD5] dark:border-[#2E2A26] rounded hover:border-[#8B5E3C] dark:hover:border-[#D4A373] transition-colors flex items-center gap-1.5"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
              <span>{isSyncing ? 'Syncing' : 'Sync Now'}</span>
            </button>
          )}
        </div>

        {/* Neon Service Status Summary */}
        {neonStatus && (
          <div className="p-3 bg-[#F7F5F0] dark:bg-[#151413] border border-[#E2DDD5] dark:border-[#2E2A26] rounded font-mono text-xs tracking-wider space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[#70685E] dark:text-[#8C8479] flex items-center gap-1.5">
                <Database className="w-3.5 h-3.5" />
                <span>NEON POSTGRES ({neonStatus.branch}):</span>
              </span>
              <span
                className={
                  neonStatus.databaseConnected
                    ? 'text-[#1F1D1A] dark:text-[#EDE8E1] font-semibold'
                    : 'text-[#9E2A2B] dark:text-[#C94A4B] font-semibold'
                }
              >
                {neonStatus.databaseConnected
                  ? `CONNECTED (${neonStatus.databaseName || 'neondb'})`
                  : 'DISCONNECTED'}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[#70685E] dark:text-[#8C8479]">NEON AUTH:</span>
              <span
                className={
                  neonStatus.authConfigured
                    ? 'text-[#1F1D1A] dark:text-[#EDE8E1] font-semibold'
                    : 'text-[#9E2A2B] dark:text-[#C94A4B] font-semibold'
                }
              >
                {neonStatus.authConfigured ? 'CONFIGURED' : 'NOT CONFIGURED'}
              </span>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between pt-1">
          <button
            type="button"
            onClick={() => setShowSql(!showSql)}
            className="min-h-[36px] font-mono text-xs tracking-wider uppercase text-[#8B5E3C] dark:text-[#D4A373] hover:underline flex items-center gap-1.5"
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>{showSql ? 'Hide SQL Schema' : 'View SQL Schema'}</span>
          </button>
        </div>

        {/* SQL Snippet View */}
        {showSql && (
          <div className="p-3 bg-[#F2EFE9]/50 dark:bg-[#181615] border border-[#E2DDD5] dark:border-[#2E2A26] rounded text-xs space-y-2">
            <div className="flex items-center justify-between font-mono text-xs tracking-wider text-[#70685E] dark:text-[#8C8479]">
              <span>NEON POSTGRES SQL SCHEMA</span>
              <button
                type="button"
                onClick={copySql}
                className="h-8 px-2 hover:text-[#1F1D1A] dark:hover:text-[#EDE8E1] flex items-center gap-1"
              >
                {copiedSchema ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedSchema ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
            <pre className="overflow-x-auto text-[11px] font-mono leading-relaxed p-2.5 bg-[#FFFDF9] dark:bg-[#151413] border border-[#E2DDD5] dark:border-[#2E2A26] rounded max-h-56 text-[#1F1D1A] dark:text-[#EDE8E1]">
              {schemaSQL}
            </pre>
          </div>
        )}
      </div>

      {/* App Preferences */}
      <div className="p-4 sm:p-5 rounded-md bg-[#FFFDF9] dark:bg-[#1E1C1A] border border-[#E2DDD5] dark:border-[#2E2A26] space-y-1">
        <h3 className="font-mono tracking-widest uppercase text-xs font-semibold text-[#70685E] dark:text-[#8C8479] pb-2">
          Preferences &amp; Daily Rollover
        </h3>

        {/* Daily Reset Time Picker */}
        <div className="flex items-center justify-between gap-3 py-3 border-t border-[#E2DDD5] dark:border-[#2E2A26]">
          <div className="min-w-0">
            <p className="text-sm font-medium text-[#1F1D1A] dark:text-[#EDE8E1]">
              Daily Rollover Hour
            </p>
            <p className="font-mono text-[11px] tracking-wider text-[#70685E] dark:text-[#8C8479] mt-0.5">
              Time when completed tasks archive and unfinished tasks carry over
            </p>
          </div>
          <input
            type="time"
            value={settings.reset_time || '04:00'}
            onChange={(e) => updateSettings({ reset_time: e.target.value })}
            className="h-10 px-2.5 font-mono text-xs font-semibold rounded border border-[#E2DDD5] dark:border-[#2E2A26] bg-[#F7F5F0] dark:bg-[#151413] text-[#1F1D1A] dark:text-[#EDE8E1] focus:outline-none focus:border-[#8B5E3C] dark:focus:border-[#D4A373] shrink-0"
          />
        </div>

        {/* Sound FX Toggle */}
        <div className="flex items-center justify-between gap-3 py-3 border-t border-[#E2DDD5] dark:border-[#2E2A26]">
          <div className="min-w-0">
            <p className="text-sm font-medium text-[#1F1D1A] dark:text-[#EDE8E1]">
              Audible Chimes
            </p>
            <p className="font-mono text-[11px] tracking-wider text-[#70685E] dark:text-[#8C8479] mt-0.5">
              Subtle audio tone when completing a task
            </p>
          </div>
          <button
            type="button"
            onClick={() => updateSettings({ soundEnabled: !settings.soundEnabled })}
            className={`h-10 min-w-[64px] px-3 rounded border font-mono text-xs tracking-wider uppercase transition-colors shrink-0 ${
              settings.soundEnabled
                ? 'bg-[#1F1D1A] dark:bg-[#EDE8E1] text-[#FFFDF9] dark:text-[#151413] border-[#1F1D1A] dark:border-[#EDE8E1] font-semibold'
                : 'bg-[#F7F5F0] dark:bg-[#151413] text-[#70685E] dark:text-[#8C8479] border-[#E2DDD5] dark:border-[#2E2A26]'
            }`}
          >
            {settings.soundEnabled ? 'ON' : 'OFF'}
          </button>
        </div>

        {/* Confetti Toggle */}
        <div className="flex items-center justify-between gap-3 py-3 border-t border-[#E2DDD5] dark:border-[#2E2A26]">
          <div className="min-w-0">
            <p className="text-sm font-medium text-[#1F1D1A] dark:text-[#EDE8E1]">
              Completion Flourish
            </p>
            <p className="font-mono text-[11px] tracking-wider text-[#70685E] dark:text-[#8C8479] mt-0.5">
              Visual celebration when Today&apos;s Tasks reach 100%
            </p>
          </div>
          <button
            type="button"
            onClick={() => updateSettings({ confettiEnabled: !settings.confettiEnabled })}
            className={`h-10 min-w-[64px] px-3 rounded border font-mono text-xs tracking-wider uppercase transition-colors shrink-0 ${
              settings.confettiEnabled
                ? 'bg-[#1F1D1A] dark:bg-[#EDE8E1] text-[#FFFDF9] dark:text-[#151413] border-[#1F1D1A] dark:border-[#EDE8E1] font-semibold'
                : 'bg-[#F7F5F0] dark:bg-[#151413] text-[#70685E] dark:text-[#8C8479] border-[#E2DDD5] dark:border-[#2E2A26]'
            }`}
          >
            {settings.confettiEnabled ? 'ON' : 'OFF'}
          </button>
        </div>

        {/* Welcome Guide */}
        <div className="flex items-center justify-between gap-3 py-3 border-t border-[#E2DDD5] dark:border-[#2E2A26]">
          <div className="min-w-0">
            <p className="text-sm font-medium text-[#1F1D1A] dark:text-[#EDE8E1]">
              How OnDeck Works
            </p>
            <p className="font-mono text-[11px] tracking-wider text-[#70685E] dark:text-[#8C8479] mt-0.5">
              Reopen the welcome guide
            </p>
          </div>
          <button
            type="button"
            onClick={openOnboarding}
            className="h-10 px-3 rounded border border-[#E2DDD5] dark:border-[#2E2A26] bg-[#F7F5F0] dark:bg-[#151413] hover:border-[#8B5E3C] dark:hover:border-[#D4A373] text-[#1F1D1A] dark:text-[#EDE8E1] font-mono text-xs tracking-wider uppercase transition-colors flex items-center gap-1.5 shrink-0"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>View Guide</span>
          </button>
        </div>
      </div>

      {/* Data Management */}
      <div className="p-4 sm:p-5 rounded-md bg-[#FFFDF9] dark:bg-[#1E1C1A] border border-[#E2DDD5] dark:border-[#2E2A26] space-y-3">
        <h3 className="font-mono tracking-widest uppercase text-xs font-semibold text-[#70685E] dark:text-[#8C8479]">
          Backup &amp; Local Storage
        </h3>

        <div className="grid grid-cols-2 gap-2.5 pt-1">
          <button
            type="button"
            onClick={handleExportData}
            className="h-10 flex items-center justify-center gap-1.5 px-3 rounded border border-[#E2DDD5] dark:border-[#2E2A26] bg-[#F7F5F0] dark:bg-[#151413] hover:border-[#8B5E3C] dark:hover:border-[#D4A373] text-[#1F1D1A] dark:text-[#EDE8E1] font-mono text-xs tracking-wider uppercase transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export JSON</span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (window.confirm('Reset all local task data and start fresh?')) {
                clearAllLocalData();
              }
            }}
            className="h-10 flex items-center justify-center gap-1.5 px-3 rounded border border-[#9E2A2B]/50 dark:border-[#C94A4B]/50 bg-[#F7F5F0] dark:bg-[#151413] hover:bg-[#9E2A2B] hover:text-[#FFFDF9] text-[#9E2A2B] dark:text-[#C94A4B] font-mono text-xs tracking-wider uppercase transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear Local</span>
          </button>
        </div>
      </div>
    </div>
  );
};
