'use client';

import React, { useState } from 'react';
import {
  LogOut,
  AlertCircle,
  CheckCircle2,
  Loader2,
} from 'lucide-react';
import { useTaskContext } from '@/context/TaskContext';

export const AuthCard: React.FC = () => {
  const {
    authUser,
    authLoading,
    authError,
    setAuthError,
    handleSignIn,
    handleSignUp,
    handleSignOut,
    supabaseConfig,
  } = useTaskContext();

  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMessage(null);
    setAuthError(null);

    if (!supabaseConfig.enabled) {
      setAuthError('Please enable Neon Cloud Sync below first.');
      return;
    }

    if (!email.trim() || !password.trim()) {
      setAuthError('Please enter both email and password.');
      return;
    }

    if (password.length < 8) {
      setAuthError('Password must be at least 8 characters.');
      return;
    }

    if (mode === 'signin') {
      const ok = await handleSignIn(email, password);
      if (ok) {
        setSuccessMessage('Signed in successfully.');
      }
    } else {
      const ok = await handleSignUp(email, password);
      if (ok) {
        setSuccessMessage('Account created and signed in.');
      }
    }
  };

  if (authUser.isAuthenticated) {
    return (
      <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              Signed In
            </p>
            <h4 className="font-semibold text-sm sm:text-base text-slate-900 dark:text-white mt-0.5">
              {authUser.email || 'Authenticated User'}
            </h4>
          </div>

          <button
            type="button"
            onClick={handleSignOut}
            disabled={authLoading}
            className="px-3 py-1.5 bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-900/60 rounded-xl text-xs font-semibold hover:bg-rose-100 dark:hover:bg-rose-900/50 transition-colors flex items-center gap-1.5"
          >
            {authLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <LogOut className="w-3.5 h-3.5" />}
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div>
          <h3 className="font-semibold text-sm sm:text-base text-slate-900 dark:text-white">
            Account &amp; Cloud Sync
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Sign in with Neon Auth to sync your tasks across devices.
          </p>
        </div>

        {/* Mode Switcher Tabs */}
        <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200/80 dark:border-slate-700 text-xs font-semibold">
          <button
            type="button"
            onClick={() => {
              setMode('signin');
              setAuthError(null);
              setSuccessMessage(null);
            }}
            className={`px-2.5 py-1 rounded-lg transition-all ${
              mode === 'signin'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('signup');
              setAuthError(null);
              setSuccessMessage(null);
            }}
            className={`px-2.5 py-1 rounded-lg transition-all ${
              mode === 'signup'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Register
          </button>
        </div>
      </div>

      {/* Error and Success alerts */}
      {authError && (
        <div className="p-2.5 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 rounded-xl text-rose-700 dark:text-rose-300 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{authError}</span>
        </div>
      )}

      {successMessage && (
        <div className="p-2.5 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 rounded-xl text-emerald-700 dark:text-emerald-300 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}

      {/* Auth Form */}
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
            Email Address
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
            className="w-full text-sm bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Minimum 8 characters"
            required
            minLength={8}
            className="w-full text-sm bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
          />
        </div>

        <button
          type="submit"
          disabled={authLoading}
          className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors flex items-center justify-center gap-1.5"
        >
          {authLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
          <span>
            {authLoading
              ? 'Authenticating...'
              : mode === 'signin'
              ? 'Sign In'
              : 'Create Account'}
          </span>
        </button>
      </form>
    </div>
  );
};
