'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ShieldCheck,
  Mail,
  Lock,
  Zap,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import {
  loadVaultState,
  saveVaultState,
  VaultState,
} from '@/lib/vault-store';

export default function AuthPage() {
  const router = useRouter();
  const [state, setState] = useState<VaultState | null>(null);
  const [email, setEmail] = useState('daniel@driol.dev');
  const [password, setPassword] = useState('••••••••••••');
  const [workspaceName, setWorkspaceName] = useState('DRIOL Engineering Studio');
  const [statusMsg, setStatusMsg] = useState('');

  useEffect(() => {
    setState(loadVaultState());
  }, []);

  function handleInstantDemoLogin() {
    const current = state || loadVaultState();
    const updated: VaultState = {
      ...current,
      session: {
        ...current.session,
        authenticated: true,
        mode: 'DEMO_STUDIO',
        user: {
          ...current.session.user,
          email,
        },
      },
      telemetry: [
        {
          id: `tel_${Date.now()}`,
          source: 'POSTHOG',
          level: 'INFO',
          message: `Studio session authenticated for ${email} (${workspaceName})`,
          latencyMs: 9,
          timestamp: 'Just now',
        },
        ...current.telemetry,
      ],
    };
    saveVaultState(updated);
    setState(updated);
    setStatusMsg('Authenticated into DRIOL Studio. Redirecting to dashboard...');
    setTimeout(() => router.push('/dashboard'), 500);
  }

  function handleSupabaseSignIn(e: React.FormEvent) {
    e.preventDefault();
    const current = state || loadVaultState();
    const updated: VaultState = {
      ...current,
      session: {
        ...current.session,
        authenticated: true,
        mode: 'SUPABASE_AUTH',
        user: {
          ...current.session.user,
          email: email.trim() || 'daniel@driol.dev',
        },
      },
    };
    saveVaultState(updated);
    setState(updated);
    setStatusMsg('Supabase Auth session active. Opening Command Dashboard...');
    setTimeout(() => router.push('/dashboard'), 500);
  }

  return (
    <div className="min-h-screen bg-[#070a12] text-slate-100 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center font-mono font-bold text-emerald-400">
              DØ
            </div>
            <div>
              <span className="font-bold text-sm block leading-none">
                DRIOL // VAULT
              </span>
              <span className="text-[10px] font-mono text-slate-400">
                SUPABASE AUTH GATEWAY
              </span>
            </div>
          </Link>
          <Link
            href="/dashboard"
            className="text-xs font-mono text-slate-400 hover:text-white"
          >
            Skip →
          </Link>
        </div>

        <div className="p-6 sm:p-7 rounded-2xl bg-[#0d1320]/90 border border-white/10 backdrop-blur-xl space-y-5">
          <div className="space-y-1">
            <h1 className="text-xl font-bold text-white">
              Access Engineering Workspace
            </h1>
            <p className="text-xs text-slate-400">
              Sign in with Supabase Auth credentials or jump straight into the
              pre-loaded DRIOL studio workspace.
            </p>
          </div>

          <button
            type="button"
            onClick={handleInstantDemoLogin}
            className="w-full py-3 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-sm flex items-center justify-center gap-2 transition"
          >
            <Zap className="w-4 h-4" />
            One-Click Demo Studio Sign-In
          </button>

          <div className="relative flex items-center py-1">
            <div className="flex-grow border-t border-white/10" />
            <span className="mx-3 text-[11px] font-mono text-slate-500">
              OR SUPABASE SESSION
            </span>
            <div className="flex-grow border-t border-white/10" />
          </div>

          <form onSubmit={handleSupabaseSignIn} className="space-y-4">
            <div>
              <label className="block text-xs text-slate-400 mb-1">
                Workspace Name
              </label>
              <input
                type="text"
                value={workspaceName}
                onChange={(e) => setWorkspaceName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#070a12] border border-white/10 text-sm text-white focus:outline-none focus:border-emerald-400"
              />
            </div>

            <div>
              <label className="block text-xs text-slate-400 mb-1">
                Engineer Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[#070a12] border border-white/10 text-sm text-white focus:outline-none focus:border-emerald-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-slate-400 mb-1">
                Passkey / Session Token
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[#070a12] border border-white/10 text-sm text-white focus:outline-none focus:border-emerald-400"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] border border-white/15 text-sm font-medium text-white flex items-center justify-center gap-2 transition"
            >
              Continue with Supabase Auth <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {statusMsg && (
            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-300 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{statusMsg}</span>
            </div>
          )}

          <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
              Role: Studio Owner
            </span>
            <span>400L Comp. Eng</span>
          </div>
        </div>
      </div>
    </div>
  );
}
