'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Plus,
  AlertTriangle,
  CheckCircle2,
  ArrowUpRight,
  Layers,
  ShieldAlert,
  TrendingUp,
  RotateCcw,
} from 'lucide-react';
import { VaultShell } from '@/components/VaultShell';
import {
  loadVaultState,
  resetVaultState,
  formatMoney,
  VaultState,
} from '@/lib/vault-store';

export default function DashboardPage() {
  const [vault, setVault] = useState<VaultState | null>(null);
  const [filter, setFilter] = useState<'ALL' | 'SCOPE_ALERT' | 'ACTIVE'>('ALL');

  useEffect(() => {
    setVault(loadVaultState());
  }, []);

  if (!vault) {
    return (
      <VaultShell>
        <div className="p-8 text-sm font-mono text-slate-400">
          Loading DRIOL // VAULT telemetry...
        </div>
      </VaultShell>
    );
  }

  const usdProjects = vault.projects.filter((p) => p.currency === 'USD');
  const ngnProjects = vault.projects.filter((p) => p.currency === 'NGN');

  const totalUsdValue = usdProjects.reduce((sum, p) => sum + p.totalBudget, 0);
  const totalNgnValue = ngnProjects.reduce((sum, p) => sum + p.totalBudget, 0);
  const alertCount = vault.projects.filter(
    (p) => p.status === 'SCOPE_ALERT' || p.riskScore >= 50
  ).length;

  const paidMilestonesCount = vault.projects.reduce(
    (acc, proj) =>
      acc + proj.milestones.filter((m) => m.status === 'PAID').length,
    0
  );

  const visibleProjects = vault.projects.filter((p) => {
    if (filter === 'SCOPE_ALERT')
      return p.status === 'SCOPE_ALERT' || p.riskScore >= 50;
    if (filter === 'ACTIVE')
      return p.status === 'ACTIVE' || p.status === 'AWAITING_CLIENT';
    return true;
  });

  function handleReset() {
    const fresh = resetVaultState();
    setVault(fresh);
  }

  return (
    <VaultShell>
      <div className="space-y-7">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-mono text-emerald-400 uppercase tracking-wider">
              Command Center • PostHog & Postgres Live
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
              Engineering Contracts & Escrow
            </h1>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleReset}
              className="px-3 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-mono text-slate-300 flex items-center gap-1.5 transition"
              title="Reset sample studio data"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Demo
            </button>
            <Link
              href="/projects/new"
              className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-xs flex items-center gap-1.5 transition"
            >
              <Plus className="w-4 h-4" />
              New AI Scope
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-[#0d1320]/80 border border-white/10">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
              <span>USD Contract Pipeline</span>
              <TrendingUp className="w-4 h-4 text-emerald-400" />
            </div>
            <p className="text-2xl font-extrabold font-mono text-white">
              {formatMoney(totalUsdValue, 'USD')}
            </p>
            <p className="text-[11px] text-emerald-400 mt-1">
              {usdProjects.length} active international builds
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#0d1320]/80 border border-white/10">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
              <span>NGN Escrow Volume</span>
              <Layers className="w-4 h-4 text-cyan-400" />
            </div>
            <p className="text-2xl font-extrabold font-mono text-white">
              {formatMoney(totalNgnValue, 'NGN')}
            </p>
            <p className="text-[11px] text-cyan-400 mt-1">
              Paystack split-milestone ready
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#0d1320]/80 border border-white/10">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
              <span>Scope-Creep Alerts</span>
              <ShieldAlert className="w-4 h-4 text-amber-400" />
            </div>
            <p className="text-2xl font-extrabold font-mono text-amber-300">
              {alertCount}
            </p>
            <p className="text-[11px] text-slate-400 mt-1">
              Unscoped requests isolated from free work
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#0d1320]/80 border border-white/10">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
              <span>Settled Milestones</span>
              <CheckCircle2 className="w-4 h-4 text-violet-400" />
            </div>
            <p className="text-2xl font-extrabold font-mono text-white">
              {paidMilestonesCount}
            </p>
            <p className="text-[11px] text-violet-300 mt-1">
              {vault.memories.length} pgvector scope memories indexed
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {(
              [
                { id: 'ALL', label: `All Projects (${vault.projects.length})` },
                { id: 'ACTIVE', label: 'Active & Pending' },
                { id: 'SCOPE_ALERT', label: 'Scope Alerts' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition ${
                  filter === tab.id
                    ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                    : 'bg-white/[0.03] text-slate-400 border border-white/10 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <span className="text-xs font-mono text-slate-400">
            Click any project to open its Client Approval Portal
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {visibleProjects.map((project) => {
            const paidCount = project.milestones.filter(
              (m) => m.status === 'PAID'
            ).length;
            const progressPct = Math.round(
              (paidCount / Math.max(project.milestones.length, 1)) * 100
            );

            return (
              <div
                key={project.id}
                className="p-5 sm:p-6 rounded-2xl bg-[#0d1320]/80 border border-white/10 hover:border-white/20 transition space-y-4"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-mono text-slate-400">
                        {project.clientName}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono ${
                          project.status === 'SCOPE_ALERT'
                            ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                            : project.status === 'ACTIVE'
                            ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                            : 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30'
                        }`}
                      >
                        {project.status.replace('_', ' ')}
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[11px] font-mono bg-white/[0.04] text-slate-300">
                        Risk Score: {project.riskScore}/100
                      </span>
                    </div>

                    <h2 className="text-lg font-bold text-white">
                      {project.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-400 max-w-3xl">
                      {project.summary}
                    </p>
                  </div>

                  <div className="flex lg:flex-col items-center lg:items-end justify-between gap-3 shrink-0">
                    <div className="text-left lg:text-right">
                      <p className="text-[11px] font-mono text-slate-400">
                        CONTRACT VALUE
                      </p>
                      <p className="text-xl font-extrabold font-mono text-emerald-400">
                        {formatMoney(project.totalBudget, project.currency)}
                      </p>
                    </div>

                    <Link
                      href={`/portal/${project.slug}`}
                      className="px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-emerald-500 hover:text-slate-950 border border-white/15 text-xs font-semibold text-white flex items-center gap-1.5 transition"
                    >
                      Open Client Portal <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>

                <div className="space-y-1.5 pt-1">
                  <div className="flex justify-between text-[11px] font-mono text-slate-400">
                    <span>
                      Milestones Settled: {paidCount} /{' '}
                      {project.milestones.length}
                    </span>
                    <span>{progressPct}% funded</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-white/[0.05] overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-emerald-400 to-cyan-400 transition-all duration-300"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg bg-[#070a12] border border-white/10 text-[11px] font-mono text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {project.changeRequests.some((c) => !c.approved) && (
                    <span className="text-xs text-amber-300 flex items-center gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      Pending Change Order awaiting client sign-off
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </VaultShell>
  );
}
