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
  Settings,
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

-- 2. Create On Deck Pool Tasks Table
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
      <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 shrink-0">
            <Settings className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-bold text-base sm:text-lg text-slate-900 dark:text-white">
              Settings &amp; Sync
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              Manage Neon cloud synchronization, account credentials, and app preferences.
            </p>
          </div>
        </div>
      </div>

      {/* Neon Auth User Authentication Card */}
      <AuthCard />

      {/* Neon Cloud Sync Config Card */}
      <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h3 className="font-semibold text-sm sm:text-base text-slate-900 dark:text-white">
              Neon Cloud Sync
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Powered by Neon Serverless Postgres &amp; Neon Auth.
            </p>
          </div>

          <button
            type="button"
            onClick={handleToggleEnabled}
            className={`text-xs font-semibold px-3 py-1.5 rounded-xl border transition-colors ${
              enabled
                ? 'bg-emerald-600 text-white border-emerald-600'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
            }`}
          >
            {enabled ? 'Enabled' : 'Disabled'}
          </button>
        </div>

        {/* Sync Status Badge */}
        <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 rounded-xl text-xs">
          <div className="flex items-center gap-2">
            <span className="text-slate-500 dark:text-slate-400 font-medium">Status:</span>
            <span
              className={`font-semibold flex items-center gap-1 ${
                isSyncing
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : syncStatus === 'synced'
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : syncStatus === 'error'
                  ? 'text-rose-600 dark:text-rose-400'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {isSyncing ? (
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              ) : syncStatus === 'synced' ? (
                <CheckCircle2 className="w-3.5 h-3.5" />
              ) : syncStatus === 'error' ? (
                <AlertCircle className="w-3.5 h-3.5" />
              ) : null}
              {isSyncing ? 'Syncing...' : syncStatus.charAt(0).toUpperCase() + syncStatus.slice(1)}
            </span>
          </div>

          {enabled && (
            <button
              type="button"
              onClick={() => refreshTasks()}
              disabled={isSyncing}
              className="px-2.5 py-1 text-xs font-semibold bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 rounded-lg hover:border-emerald-400 dark:hover:border-emerald-600 transition-colors flex items-center gap-1"
            >
              <RefreshCw className={`w-3 h-3 ${isSyncing ? 'animate-spin' : ''}`} />
              <span>{isSyncing ? 'Syncing' : 'Sync Now'}</span>
            </button>
          )}
        </div>

        {/* Neon Service Status Summary */}
        {neonStatus && (
          <div className="p-3 bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 rounded-xl text-xs space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <Database className="w-3.5 h-3.5" />
                <span>Neon Postgres ({neonStatus.branch}):</span>
              </span>
              <span
                className={
                  neonStatus.databaseConnected
                    ? 'text-emerald-600 dark:text-emerald-400 font-semibold'
                    : 'text-rose-600 dark:text-rose-400 font-semibold'
                }
              >
                {neonStatus.databaseConnected
                  ? `Connected (${neonStatus.databaseName || 'neondb'})`
                  : 'Disconnected'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500 dark:text-slate-400">Neon Auth:</span>
              <span
                className={
                  neonStatus.authConfigured
                    ? 'text-emerald-600 dark:text-emerald-400 font-semibold'
                    : 'text-rose-600 dark:text-rose-400 font-semibold'
                }
              >
                {neonStatus.authConfigured ? 'Configured' : 'Not Configured'}
              </span>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between pt-1">
          <button
            type="button"
            onClick={() => setShowSql(!showSql)}
            className="text-xs font-medium text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1.5"
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>{showSql ? 'Hide SQL Schema' : 'View SQL Schema'}</span>
          </button>
        </div>

        {/* SQL Snippet View */}
        {showSql && (
          <div className="p-3 bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 rounded-xl text-xs space-y-2 mt-2">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
              <span>Neon Postgres SQL Schema</span>
              <button
                type="button"
                onClick={copySql}
                className="hover:text-slate-900 dark:hover:text-white flex items-center gap-1"
              >
                {copiedSchema ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedSchema ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
            <pre className="overflow-x-auto text-[11px] font-mono leading-relaxed p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl max-h-56 text-slate-800 dark:text-slate-200">
              {schemaSQL}
            </pre>
          </div>
        )}
      </div>

      {/* App Preferences */}
      <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          App Preferences
        </h3>

        {/* Daily Reset Time Picker */}
        <div className="flex items-center justify-between gap-3 py-2 border-b border-slate-100 dark:border-slate-800">
          <div>
            <p className="text-sm font-medium text-slate-900 dark:text-white">
              Daily Reset Time
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Time when completed tasks archive and incomplete tasks roll over
            </p>
          </div>
          <input
            type="time"
            value={settings.reset_time || '04:00'}
            onChange={(e) => updateSettings({ reset_time: e.target.value })}
            className="px-2.5 py-1.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
          />
        </div>

        {/* Sound FX Toggle */}
        <div className="flex items-center justify-between gap-3 py-1.5 border-b border-slate-100 dark:border-slate-800">
          <div>
            <p className="text-sm font-medium text-slate-900 dark:text-white">
              Completion Sounds
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Play a subtle chime when completing tasks
            </p>
          </div>
          <button
            type="button"
            onClick={() => updateSettings({ soundEnabled: !settings.soundEnabled })}
            className={`px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors ${
              settings.soundEnabled
                ? 'bg-emerald-600 text-white border-emerald-600'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
            }`}
          >
            {settings.soundEnabled ? 'On' : 'Off'}
          </button>
        </div>

        {/* Confetti Toggle */}
        <div className="flex items-center justify-between gap-3 py-1">
          <div>
            <p className="text-sm font-medium text-slate-900 dark:text-white">
              Celebration Confetti
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Show confetti when you finish all tasks for the day
            </p>
          </div>
          <button
            type="button"
            onClick={() => updateSettings({ confettiEnabled: !settings.confettiEnabled })}
            className={`px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors ${
              settings.confettiEnabled
                ? 'bg-emerald-600 text-white border-emerald-600'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
            }`}
          >
            {settings.confettiEnabled ? 'On' : 'Off'}
          </button>
        </div>
      </div>

      {/* Data Management */}
      <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Data &amp; Storage
        </h3>

        <div className="grid grid-cols-2 gap-2.5 pt-1">
          <button
            type="button"
            onClick={handleExportData}
            className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export JSON</span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (window.confirm('Reset all local OnDeck data and start fresh?')) {
                clearAllLocalData();
              }
            }}
            className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/70 dark:bg-rose-950/30 hover:bg-rose-600 hover:text-white hover:border-rose-600 text-rose-600 dark:text-rose-400 text-xs font-semibold transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear Local Data</span>
          </button>
        </div>
      </div>
    </div>
  );
};
