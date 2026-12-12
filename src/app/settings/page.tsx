'use client';

import React, { useEffect, useState } from 'react';
import {
  Activity,
  Cpu,
  Copy,
  Check,
  Terminal,
} from 'lucide-react';
import { VaultShell } from '@/components/VaultShell';
import {
  loadVaultState,
  saveVaultState,
  VaultState,
} from '@/lib/vault-store';

export default function SettingsObservabilityPage() {
  const [vault, setVault] = useState<VaultState | null>(null);
  const [copied, setCopied] = useState(false);
  const [roleTitle, setRoleTitle] = useState('');

  useEffect(() => {
    const loaded = loadVaultState();
    setVault(loaded);
    setRoleTitle(loaded.session.user.role);
  }, []);

  if (!vault) {
    return (
      <VaultShell>
        <div className="p-8 text-sm font-mono text-slate-400">
          Loading Observability & MCP Settings...
        </div>
      </VaultShell>
    );
  }

  function handleCopyKey() {
    if (!vault) return;
    navigator.clipboard?.writeText(vault.mcpApiKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  function handleSaveProfile(e: React.FormEvent) {
    e.preventDefault();
    if (!vault) return;
    const updated: VaultState = {
      ...vault,
      session: {
        ...vault.session,
        user: {
          ...vault.session.user,
          role: roleTitle.trim() || vault.session.user.role,
        },
      },
      telemetry: [
        {
          id: `tel_${Date.now()}`,
          source: 'POSTHOG',
          level: 'INFO',
          message: 'Updated studio engineering title & profile metadata',
          latencyMs: 7,
          timestamp: 'Just now',
        },
        ...vault.telemetry,
      ],
    };
    saveVaultState(updated);
    setVault(updated);
  }

  return (
    <VaultShell>
      <div className="space-y-7">
        <div>
          <p className="text-xs font-mono text-cyan-400 uppercase tracking-wider">
            Observability & AI Tooling • Sentry + PostHog + MCP
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
            MCP Endpoint, Telemetry Logs & Studio Identity
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 p-6 rounded-2xl bg-[#0d1320]/80 border border-white/10 space-y-4">
            <div className="flex items-center gap-2 text-sm font-bold text-white">
              <Cpu className="w-4 h-4 text-emerald-400" />
              MCP (Model Context Protocol) Tool Access
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Connect AI assistants (such as Claude or ChatGPT tool callers) to
              read milestone statuses, check scope-creep alerts, and query
              historical pgvector pricing benchmarks.
            </p>

            <div className="p-3.5 rounded-xl bg-[#070a12] border border-white/10 flex items-center justify-between gap-2">
              <code className="text-xs font-mono text-emerald-300 truncate">
                {vault.mcpApiKey}
              </code>
              <button
                type="button"
                onClick={handleCopyKey}
                className="px-2.5 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] text-xs font-mono text-white flex items-center gap-1 shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" /> Copy
                  </>
                )}
              </button>
            </div>

            <div className="p-4 rounded-xl bg-[#070a12] border border-white/10 text-[11px] font-mono text-slate-300 space-y-1 overflow-x-auto">
              <p className="text-slate-500">// Exposed MCP Tools</p>
              <p>• list_active_projects(status?)</p>
              <p>• get_scope_risk_score(projectSlug)</p>
              <p>• search_pgvector_benchmarks(query)</p>
            </div>
          </div>

          <form
            onSubmit={handleSaveProfile}
            className="lg:col-span-6 p-6 rounded-2xl bg-[#0d1320]/80 border border-white/10 space-y-4"
          >
            <div className="flex items-center gap-2 text-sm font-bold text-white">
              <Terminal className="w-4 h-4 text-violet-400" />
              Studio Operator Profile
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-[#070a12] border border-white/10">
                <span className="text-slate-500 block font-mono">NAME</span>
                <span className="text-white font-semibold">
                  {vault.session.user.fullName} ({vault.session.user.handle})
                </span>
              </div>
              <div className="p-3 rounded-xl bg-[#070a12] border border-white/10">
                <span className="text-slate-500 block font-mono">PORTFOLIO</span>
                <a
                  href={vault.session.user.portfolio}
                  target="_blank"
                  rel="noreferrer"
                  className="text-emerald-400 hover:underline font-mono"
                >
                  driol.vercel.app ↗
                </a>
              </div>
            </div>

            <div>
              <label className="block text-xs text-slate-400 mb-1">
                Engineering Positioning Headline
              </label>
              <input
                type="text"
                value={roleTitle}
                onChange={(e) => setRoleTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#070a12] border border-white/10 text-xs text-white focus:outline-none focus:border-emerald-400"
              />
            </div>

            <button
              type="submit"
              className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-xs transition"
            >
              Save Studio Profile
            </button>
          </form>
        </div>

        <div className="p-6 rounded-2xl bg-[#0d1320]/80 border border-white/10 space-y-4">
          <h2 className="text-sm font-bold text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-cyan-400" />
            Sentry, PostHog & Webhook Health Stream
          </h2>

          <div className="space-y-2.5">
            {vault.telemetry.map((ev) => (
              <div
                key={ev.id}
                className="p-3.5 rounded-xl bg-[#070a12] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
              >
                <div className="flex items-start sm:items-center gap-2.5">
                  <span
                    className={`px-2 py-0.5 rounded font-mono text-[10px] ${
                      ev.level === 'WARN'
                        ? 'bg-amber-500/15 text-amber-300'
                        : ev.level === 'ERROR'
                        ? 'bg-rose-500/15 text-rose-300'
                        : 'bg-cyan-500/15 text-cyan-300'
                    }`}
                  >
                    {ev.source}
                  </span>
                  <span className="text-slate-200">{ev.message}</span>
                </div>

                <div className="flex items-center gap-3 font-mono text-[11px] text-slate-400 shrink-0">
                  <span className="text-emerald-400">{ev.latencyMs}ms</span>
                  <span>{ev.timestamp}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </VaultShell>
  );
}
