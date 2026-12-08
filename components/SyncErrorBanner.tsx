'use client';

import React from 'react';
import { AlertTriangle, RefreshCw, X } from 'lucide-react';
import { useTaskContext } from '@/context/TaskContext';

export const SyncErrorBanner: React.FC = () => {
  const { syncErrorMessage, dismissSyncError, syncWithCloud, isSyncing, syncStatus, authUser } = useTaskContext();

  if (!syncErrorMessage && syncStatus !== 'error') {
    return null;
  }

  return (
    <div className="p-3.5 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 rounded-2xl text-xs sm:text-sm animate-fade-in flex items-start justify-between gap-2.5">
      <div className="flex items-start gap-2.5 min-w-0">
        <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
        <div className="min-w-0">
          <p className="font-semibold text-slate-900 dark:text-white">
            Cloud Sync Unavailable
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">
            {syncErrorMessage || 'Unable to reach the cloud database. Your changes are saved locally.'}
          </p>
          {authUser.isAuthenticated && (
            <button
              type="button"
              onClick={() => syncWithCloud()}
              disabled={isSyncing}
              className="mt-2 inline-flex items-center gap-1.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold px-3 py-1.5 rounded-xl transition-colors"
            >
              <RefreshCw className={`w-3 h-3 ${isSyncing ? 'animate-spin' : ''}`} />
              <span>{isSyncing ? 'Reconnecting...' : 'Retry Sync'}</span>
            </button>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={dismissSyncError}
        className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-lg transition-colors shrink-0"
        aria-label="Dismiss error banner"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
