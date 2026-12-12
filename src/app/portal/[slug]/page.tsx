'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  CheckCircle2,
  Clock,
  PlusCircle,
  ShieldCheck,
  ArrowLeft,
  Send,
} from 'lucide-react';
import { VaultShell } from '@/components/VaultShell';
import {
  loadVaultState,
  saveVaultState,
  formatMoney,
  VaultState,
  VaultProject,
} from '@/lib/vault-store';

export default function ClientPortalPage() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug || 'helios-microgrid-telemetry';

  const [vault, setVault] = useState<VaultState | null>(null);
  const [crTitle, setCrTitle] = useState('');
  const [crDesc, setCrDesc] = useState('');
  const [crAmount, setCrAmount] = useState(450);

  useEffect(() => {
    setVault(loadVaultState());
  }, []);

  if (!vault) {
    return (
      <VaultShell>
        <div className="p-8 text-sm font-mono text-slate-400">
          Loading Client Approval Portal...
        </div>
      </VaultShell>
    );
  }

  const project: VaultProject =
    vault.projects.find((p) => p.slug === slug) || vault.projects[0];

  function updateProject(updater: (p: VaultProject) => VaultProject) {
    if (!vault) return;
    const nextProjects = vault.projects.map((p) =>
      p.id === project.id ? updater(p) : p
    );
    const nextState: VaultState = {
      ...vault,
      projects: nextProjects,
    };
    saveVaultState(nextState);
    setVault(nextState);
  }

  function handleApproveMilestone(milestoneId: string) {
    if (!vault) return;
    updateProject((p) => ({
      ...p,
      status: 'ACTIVE',
      milestones: p.milestones.map((m) =>
        m.id === milestoneId ? { ...m, status: 'PAID' } : m
      ),
    }));

    const ms = project.milestones.find((m) => m.id === milestoneId);
    const updatedWithLogs: VaultState = {
      ...loadVaultState(),
      invoices: [
        {
          id: `inv_${Date.now()}`,
          invoiceCode: `INV-2026-${Math.floor(100 + Math.random() * 899)}`,
          projectTitle: project.title,
          clientName: project.clientName,
          provider: project.currency === 'NGN' ? 'PAYSTACK' : 'STRIPE',
          amount: ms?.amount || 500,
          currency: project.currency,
          status: 'PAID',
          date: new Date().toISOString().slice(0, 10),
        },
        ...loadVaultState().invoices,
      ],
      emails: [
        {
          id: `em_${Date.now()}`,
          recipient: project.clientEmail,
          subject: `Milestone Approved & Receipt Issued: ${ms?.title || 'Deliverable'}`,
          template: 'milestone-paid-receipt',
          status: 'DELIVERED',
          timestamp: 'Just now',
        },
        ...loadVaultState().emails,
      ],
    };
    saveVaultState(updatedWithLogs);
    setVault(updatedWithLogs);
  }

  function handleToggleChangeOrder(crId: string) {
    updateProject((p) => {
      const target = p.changeRequests.find((c) => c.id === crId);
      const nextApproved = target ? !target.approved : true;
      const budgetDelta = target
        ? nextApproved
          ? target.extraAmount
          : -target.extraAmount
        : 0;

      return {
        ...p,
        totalBudget: Math.max(0, p.totalBudget + budgetDelta),
        changeRequests: p.changeRequests.map((c) =>
          c.id === crId ? { ...c, approved: nextApproved } : c
        ),
      };
    });
  }

  function handleSubmitChangeOrder(e: React.FormEvent) {
    e.preventDefault();
    if (!crTitle.trim()) return;

    updateProject((p) => ({
      ...p,
      status: 'SCOPE_ALERT',
      riskScore: Math.min(95, p.riskScore + 18),
      changeRequests: [
        ...p.changeRequests,
        {
          id: `cr_${Date.now()}`,
          title: crTitle.trim(),
          description:
            crDesc.trim() ||
            'Additional client request logged via portal with automatic scope pricing.',
          extraAmount: Number(crAmount) || 250,
          extraDays: 3,
          approved: false,
          createdAt: new Date().toISOString().slice(0, 10),
        },
      ],
    }));

    setCrTitle('');
    setCrDesc('');
  }

  return (
    <VaultShell>
      <div className="space-y-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/dashboard"
            className="text-xs font-mono text-slate-400 hover:text-white flex items-center gap-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Command Dashboard
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            {vault.projects.map((p) => (
              <Link
                key={p.id}
                href={`/portal/${p.slug}`}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition ${
                  p.slug === project.slug
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                    : 'bg-white/[0.03] text-slate-400 border border-white/10 hover:text-white'
                }`}
              >
                {p.clientName.split(' ')[0]}
              </Link>
            ))}
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-[#0d1320]/85 border border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
              <ShieldCheck className="w-4 h-4" />
              CLIENT SIGN-OFF & ESCROW PORTAL • {project.clientName}
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              {project.title}
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 max-w-2xl">
              {project.summary}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#070a12] border border-white/10 shrink-0">
            <p className="text-[11px] font-mono text-slate-400">
              AUTHORIZED CONTRACT TOTAL
            </p>
            <p className="text-2xl font-extrabold font-mono text-emerald-400">
              {formatMoney(project.totalBudget, project.currency)}
            </p>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Client: {project.clientEmail}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
              Project Milestones
            </h2>

            {project.milestones.map((ms, idx) => (
              <div
                key={ms.id}
                className="p-5 rounded-2xl bg-[#0d1320]/80 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-slate-400">
                      MILESTONE 0{idx + 1}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] font-mono ${
                        ms.status === 'PAID'
                          ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                          : ms.status === 'IN_REVIEW'
                          ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30'
                          : 'bg-white/[0.05] text-slate-300'
                      }`}
                    >
                      {ms.status}
                    </span>
                  </div>
                  <h3 className="font-bold text-base text-white">{ms.title}</h3>
                  <p className="text-xs text-slate-400">{ms.deliverable}</p>
                  <p className="text-[11px] font-mono text-slate-500 flex items-center gap-1 pt-0.5">
                    <Clock className="w-3 h-3" /> Target Day {ms.dueDays}
                  </p>
                </div>

                <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2.5 shrink-0">
                  <span className="text-base font-extrabold font-mono text-white">
                    {formatMoney(ms.amount, project.currency)}
                  </span>

                  {ms.status !== 'PAID' ? (
                    <button
                      type="button"
                      onClick={() => handleApproveMilestone(ms.id)}
                      className="px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-xs flex items-center gap-1.5 transition"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Approve & Release
                    </button>
                  ) : (
                    <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4" /> Settled
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
              Change Orders & Scope Guard
            </h2>

            <div className="space-y-3">
              {project.changeRequests.length === 0 ? (
                <div className="p-4 rounded-2xl bg-[#0d1320]/60 border border-white/10 text-xs text-slate-400">
                  No change orders submitted yet. All deliverables match the
                  initial agreement.
                </div>
              ) : (
                project.changeRequests.map((cr) => (
                  <div
                    key={cr.id}
                    className="p-4 rounded-2xl bg-[#0d1320]/80 border border-white/10 space-y-2.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-bold text-white">
                          {cr.title}
                        </p>
                        <p className="text-xs text-slate-400 mt-0.5">
                          {cr.description}
                        </p>
                      </div>
                      <span className="text-xs font-mono font-bold text-violet-300 shrink-0">
                        +{formatMoney(cr.extraAmount, project.currency)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[11px] font-mono text-slate-400">
                        +{cr.extraDays} days timeline
                      </span>
                      <button
                        type="button"
                        onClick={() => handleToggleChangeOrder(cr.id)}
                        className={`px-3 py-1 rounded-lg text-xs font-mono transition ${
                          cr.approved
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                            : 'bg-white/[0.06] hover:bg-white/[0.12] text-white border border-white/15'
                        }`}
                      >
                        {cr.approved ? 'Approved ✓' : 'Approve Change Order'}
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <form
              onSubmit={handleSubmitChangeOrder}
              className="p-5 rounded-2xl bg-[#0d1320]/80 border border-white/10 space-y-3"
            >
              <p className="text-xs font-bold text-white flex items-center gap-1.5">
                <PlusCircle className="w-4 h-4 text-violet-400" />
                Propose Additional Feature / Change Order
              </p>

              <input
                type="text"
                placeholder="e.g., Export PDF audit report"
                value={crTitle}
                onChange={(e) => setCrTitle(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#070a12] border border-white/10 text-xs text-white focus:outline-none focus:border-violet-400"
              />

              <input
                type="text"
                placeholder="Brief note on what is needed..."
                value={crDesc}
                onChange={(e) => setCrDesc(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#070a12] border border-white/10 text-xs text-white focus:outline-none focus:border-violet-400"
              />

              <div className="flex items-center justify-between gap-3">
                <label className="text-xs text-slate-400">
                  Add-on ({project.currency}):
                </label>
                <input
                  type="number"
                  min={50}
                  step={50}
                  value={crAmount}
                  onChange={(e) => setCrAmount(Number(e.target.value))}
                  className="w-32 px-3 py-1.5 rounded-xl bg-[#070a12] border border-white/10 text-xs font-mono text-white"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-violet-500 hover:bg-violet-400 text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition"
              >
                <Send className="w-3.5 h-3.5" />
                Log Change Order
              </button>
            </form>
          </div>
        </div>
      </div>
    </VaultShell>
  );
}
