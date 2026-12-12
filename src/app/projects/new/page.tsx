'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Sparkles,
  Database,
  ShieldAlert,
  CheckCircle2,
  FolderPlus,
  Layers,
} from 'lucide-react';
import { VaultShell } from '@/components/VaultShell';
import {
  loadVaultState,
  saveVaultState,
  formatMoney,
  VaultProject,
  MilestoneItem,
} from '@/lib/vault-store';

export default function NewProjectScopePage() {
  const router = useRouter();
  const [title, setTitle] = useState('Real-Time Fleet & Telemetry Command Suite');
  const [clientName, setClientName] = useState('Northstar Grid Systems');
  const [clientEmail, setClientEmail] = useState('engineering@northstargrid.io');
  const [currency, setCurrency] = useState<'USD' | 'NGN'>('USD');
  const [rawBrief, setRawBrief] = useState(
    'We need a Next.js + PostgreSQL platform with live WebSocket device telemetry, role-based login, milestone billing, and an interactive simulation mode. Also maybe a mobile app and custom analytics exports later.'
  );

  const [generated, setGenerated] = useState<{
    summary: string;
    riskScore: number;
    riskNote: string;
    suggestedStack: string[];
    milestones: MilestoneItem[];
    unscopedAddons: { title: string; extraAmount: number; extraDays: number }[];
  } | null>(null);

  const [benchmarks, setBenchmarks] = useState<
    {
      id: string;
      referenceApp: string;
      category: string;
      similarity: number;
      quotedAmount: number;
      notes: string;
    }[]
  >([]);

  useEffect(() => {
    const state = loadVaultState();
    setBenchmarks(state.memories);
  }, []);

  function handleAnalyzeScope(e: React.FormEvent) {
    e.preventDefault();
    const lower = rawBrief.toLowerCase();
    const hasMobileAsk =
      lower.includes('mobile') || lower.includes('ios') || lower.includes('android');
    const hasRealtimeAsk =
      lower.includes('websocket') ||
      lower.includes('live') ||
      lower.includes('real-time') ||
      lower.includes('telemetry');
    const hasVagueLaterAsk =
      lower.includes('maybe') || lower.includes('later') || lower.includes('etc');

    let riskScore = 22;
    if (hasMobileAsk) riskScore += 28;
    if (hasVagueLaterAsk) riskScore += 24;
    if (hasRealtimeAsk) riskScore += 8;
    riskScore = Math.min(riskScore, 92);

    const multiplier = currency === 'NGN' ? 1500 : 1;
    const m1Amount = 1100 * multiplier;
    const m2Amount = 1400 * multiplier;
    const m3Amount = 1000 * multiplier;

    const milestones: MilestoneItem[] = [
      {
        id: `ms_${Date.now()}_1`,
        title: 'Core Architecture, Auth & Prisma Schema',
        deliverable:
          'Supabase Auth session setup, Postgres/pgvector schema, and base app shell',
        amount: m1Amount,
        dueDays: 6,
        status: 'LOCKED',
      },
      {
        id: `ms_${Date.now()}_2`,
        title: hasRealtimeAsk
          ? 'Live Telemetry Engine & Interactive Workspace'
          : 'Core Feature Modules & Interactive Workspace',
        deliverable:
          'Production workflows, state persistence, and responsive dashboard UI',
        amount: m2Amount,
        dueDays: 13,
        status: 'LOCKED',
      },
      {
        id: `ms_${Date.now()}_3`,
        title: 'Escrow Billing, Resend Alerts & QA Handover',
        deliverable:
          'Payment webhooks, transactional emails, Sentry/PostHog hooks, and docs',
        amount: m3Amount,
        dueDays: 18,
        status: 'LOCKED',
      },
    ];

    const unscopedAddons = [];
    if (hasMobileAsk) {
      unscopedAddons.push({
        title: 'Dedicated Native Mobile App (Separate Codebase)',
        extraAmount: 2200 * multiplier,
        extraDays: 14,
      });
    }
    if (hasVagueLaterAsk) {
      unscopedAddons.push({
        title: 'Custom Post-Launch Analytics & Export Suite',
        extraAmount: 550 * multiplier,
        extraDays: 4,
      });
    }

    setGenerated({
      summary:
        'Structured into 3 milestone gates so payment is released upon verified engineering deliverables while isolating open-ended requests.',
      riskScore,
      riskNote:
        riskScore >= 50
          ? 'High scope-creep signals detected ("maybe/later" or native mobile expansion). Separate these into Change Orders before signing.'
          : 'Well-defined engineering brief with clear milestone boundaries.',
      suggestedStack: [
        'Next.js',
        'TypeScript',
        'Supabase',
        'Prisma',
        'pgvector',
        'Resend',
      ],
      milestones,
      unscopedAddons,
    });
  }

  function handleCreateProject() {
    if (!generated) return;
    const current = loadVaultState();
    const totalBudget = generated.milestones.reduce((s, m) => s + m.amount, 0);
    const slugBase = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    const slug = `${slugBase || 'vault-project'}-${Math.floor(
      100 + Math.random() * 900
    )}`;

    const newProject: VaultProject = {
      id: `proj_${Date.now()}`,
      slug,
      title: title.trim() || 'Untitled Engineering Scope',
      clientName: clientName.trim() || 'Client Partner',
      clientEmail: clientEmail.trim() || 'client@company.com',
      summary: generated.summary,
      rawBrief,
      techStack: generated.suggestedStack,
      totalBudget,
      currency,
      status: 'AWAITING_CLIENT',
      riskScore: generated.riskScore,
      createdAt: new Date().toISOString().slice(0, 10),
      milestones: generated.milestones,
      changeRequests: generated.unscopedAddons.map((addon, idx) => ({
        id: `cr_${Date.now()}_${idx}`,
        title: addon.title,
        description:
          'Flagged during AI Scope Architect scan as an out-of-phase expansion.',
        extraAmount: addon.extraAmount,
        extraDays: addon.extraDays,
        approved: false,
        createdAt: new Date().toISOString().slice(0, 10),
      })),
    };

    const nextState = {
      ...current,
      projects: [newProject, ...current.projects],
      emails: [
        {
          id: `em_${Date.now()}`,
          recipient: newProject.clientEmail,
          subject: `Scope & Milestone Proposal Ready: ${newProject.title}`,
          template: 'proposal-invite',
          status: 'DELIVERED' as const,
          timestamp: 'Just now',
        },
        ...current.emails,
      ],
      telemetry: [
        {
          id: `tel_${Date.now()}`,
          source: 'POSTHOG' as const,
          level: 'INFO' as const,
          message: `Created project scope "${newProject.title}" with ${newProject.milestones.length} milestones`,
          latencyMs: 15,
          timestamp: 'Just now',
        },
        ...current.telemetry,
      ],
    };

    saveVaultState(nextState);
    router.push(`/portal/${newProject.slug}`);
  }

  return (
    <VaultShell>
      <div className="space-y-7">
        <div>
          <p className="text-xs font-mono text-violet-400 uppercase tracking-wider">
            AI Scope Architect • pgvector Similarity + Scope Guard
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
            Turn Raw Client Briefs Into Protected Milestones
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleAnalyzeScope}
            className="lg:col-span-6 p-6 rounded-2xl bg-[#0d1320]/80 border border-white/10 space-y-4"
          >
            <div>
              <label className="block text-xs text-slate-400 mb-1">
                Project Title
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#070a12] border border-white/10 text-sm text-white focus:outline-none focus:border-emerald-400"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-slate-400 mb-1">
                  Client / Company
                </label>
                <input
                  type="text"
                  required
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#070a12] border border-white/10 text-sm text-white focus:outline-none focus:border-emerald-400"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1">
                  Billing Currency
                </label>
                <select
                  value={currency}
                  onChange={(e) =>
                    setCurrency(e.target.value as 'USD' | 'NGN')
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#070a12] border border-white/10 text-sm text-white focus:outline-none focus:border-emerald-400"
                >
                  <option value="USD">USD ($ — Stripe / Global)</option>
                  <option value="NGN">NGN (₦ — Paystack / Local)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs text-slate-400 mb-1">
                Client Email (for Resend Proposal Dispatch)
              </label>
              <input
                type="email"
                required
                value={clientEmail}
                onChange={(e) => setClientEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#070a12] border border-white/10 text-sm text-white focus:outline-none focus:border-emerald-400"
              />
            </div>

            <div>
              <label className="block text-xs text-slate-400 mb-1">
                Raw Client Brief / Chat Notes
              </label>
              <textarea
                rows={5}
                required
                value={rawBrief}
                onChange={(e) => setRawBrief(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#070a12] border border-white/10 text-sm text-white focus:outline-none focus:border-emerald-400"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-violet-500 hover:bg-violet-400 text-white font-semibold text-sm flex items-center justify-center gap-2 transition"
            >
              <Sparkles className="w-4 h-4" />
              Generate Milestones & Risk Audit
            </button>
          </form>

          <div className="lg:col-span-6 space-y-5">
            {generated ? (
              <div className="p-6 rounded-2xl bg-[#0d1320]/90 border border-emerald-500/25 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-emerald-400">
                    GENERATED SCOPE PLAN
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-amber-500/15 text-amber-300 border border-amber-500/30">
                    Risk Score: {generated.riskScore}/100
                  </span>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {generated.summary}
                </p>

                <div className="p-3 rounded-xl bg-amber-500/[0.07] border border-amber-500/20 text-xs text-amber-200 flex items-start gap-2">
                  <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>{generated.riskNote}</span>
                </div>

                <div className="space-y-2.5">
                  <p className="text-xs font-mono text-slate-400">
                    MILESTONE BREAKDOWN
                  </p>
                  {generated.milestones.map((m, i) => (
                    <div
                      key={m.id}
                      className="p-3.5 rounded-xl bg-[#070a12] border border-white/10 flex items-start justify-between gap-3"
                    >
                      <div>
                        <p className="text-xs font-bold text-white">
                          0{i + 1}. {m.title}
                        </p>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          {m.deliverable} • Day {m.dueDays}
                        </p>
                      </div>
                      <span className="text-xs font-mono font-bold text-emerald-400 shrink-0">
                        {formatMoney(m.amount, currency)}
                      </span>
                    </div>
                  ))}
                </div>

                {generated.unscopedAddons.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-xs font-mono text-violet-300">
                      ISOLATED CHANGE ORDERS (NOT IN BASE QUOTE)
                    </p>
                    {generated.unscopedAddons.map((addon) => (
                      <div
                        key={addon.title}
                        className="p-3 rounded-xl bg-violet-500/[0.07] border border-violet-500/20 flex justify-between text-xs"
                      >
                        <span className="text-slate-200">{addon.title}</span>
                        <span className="font-mono text-violet-300 shrink-0 ml-2">
                          +{formatMoney(addon.extraAmount, currency)} (+
                          {addon.extraDays}d)
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleCreateProject}
                  className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-sm flex items-center justify-center gap-2 transition"
                >
                  <FolderPlus className="w-4 h-4" />
                  Publish Project & Open Client Portal
                </button>
              </div>
            ) : (
              <div className="p-6 rounded-2xl bg-[#0d1320]/70 border border-white/10 space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
                  <Layers className="w-4 h-4" />
                  READY TO PARSE BRIEF
                </div>
                <p className="text-sm text-slate-300">
                  Click <strong>Generate Milestones & Risk Audit</strong> on the
                  left to break this brief into gated deliverables and detect
                  scope creep.
                </p>
              </div>
            )}

            <div className="p-5 rounded-2xl bg-[#0d1320]/80 border border-white/10 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-mono text-cyan-400 flex items-center gap-1.5">
                  <Database className="w-4 h-4" />
                  PGVECTOR HISTORICAL BUILD MEMORY
                </h2>
                <span className="text-[11px] font-mono text-slate-400">
                  cosine similarity
                </span>
              </div>

              <div className="space-y-2.5">
                {benchmarks.map((mem) => (
                  <div
                    key={mem.id}
                    className="p-3 rounded-xl bg-[#070a12] border border-white/10 space-y-1"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-white">
                        {mem.referenceApp}{' '}
                        <span className="text-slate-400 font-normal">
                          • {mem.category}
                        </span>
                      </span>
                      <span className="font-mono text-emerald-400">
                        {(mem.similarity * 100).toFixed(0)}% match • $
                        {mem.quotedAmount}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400">{mem.notes}</p>
                  </div>
                ))}
              </div>

              <div className="text-[11px] text-slate-400 flex items-center gap-1.5 pt-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>
                  Grounded in real engineering builds from your portfolio.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </VaultShell>
  );
}
