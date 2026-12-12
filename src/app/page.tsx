'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Cpu,
  ShieldAlert,
  Database,
  MailCheck,
  Activity,
  Sparkles,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';

export default function LandingPage() {
  const [hours, setHours] = useState(40);
  const [rate, setRate] = useState(65);
  const [scopeGuardOn, setScopeGuardOn] = useState(true);

  const baseQuote = hours * rate;
  const protectedBuffer = scopeGuardOn ? Math.round(baseQuote * 0.2) : 0;
  const totalQuote = baseQuote + protectedBuffer;

  return (
    <div className="min-h-screen bg-[#070a12] text-slate-100">
      <header className="border-b border-white/10 bg-[#070a12]/85 backdrop-blur-xl sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center font-mono font-bold text-emerald-400">
              DØ
            </div>
            <div>
              <span className="font-bold tracking-tight text-sm block leading-none">
                DRIOL // VAULT
              </span>
              <span className="text-[10px] font-mono text-slate-400">
                by Daniel Olusodo
              </span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-6 text-sm text-slate-400">
            <Link href="/dashboard" className="hover:text-white transition">
              Dashboard
            </Link>
            <Link href="/projects/new" className="hover:text-white transition">
              AI Scope Architect
            </Link>
            <Link href="/billing" className="hover:text-white transition">
              Escrow Billing
            </Link>
            <Link href="/settings" className="hover:text-white transition">
              MCP & Logs
            </Link>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/auth"
              className="px-3.5 py-2 rounded-xl border border-white/10 text-xs font-mono text-slate-300 hover:text-white hover:bg-white/[0.04] transition"
            >
              Sign In
            </Link>
            <Link
              href="/dashboard"
              className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-xs flex items-center gap-1.5 transition"
            >
              Launch Studio <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-xs font-mono">
            <Sparkles className="w-3.5 h-3.5" />
            AI Scope Guard • pgvector Memory • Paystack & Stripe Escrow
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-white">
            Stop scope creep before it{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-400 to-violet-400">
              drains your engineering hours.
            </span>
          </h1>

          <p className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-2xl">
            DRIOL // VAULT turns raw client briefs into structured milestones,
            benchmarks pricing against past builds with{' '}
            <span className="text-slate-200 font-mono text-sm">pgvector</span>,
            opens client approval portals, and ties milestone sign-offs to escrow
            billing.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/projects/new"
              className="px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-sm flex items-center gap-2 transition"
            >
              Generate AI Scope <Sparkles className="w-4 h-4" />
            </Link>
            <Link
              href="/portal/helios-microgrid-telemetry"
              className="px-5 py-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/15 text-white font-medium text-sm flex items-center gap-2 transition"
            >
              Inspect Client Portal <ExternalLink className="w-4 h-4 text-cyan-400" />
            </Link>
          </div>

          <div className="pt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-slate-400">
            <span>Engineered by Daniel Olusodo (400L Comp. Eng)</span>
            <a
              href="https://driol.vercel.app"
              target="_blank"
              rel="noreferrer"
              className="text-emerald-400 hover:underline"
            >
              driol.vercel.app ↗
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="p-6 rounded-2xl bg-[#0d1320]/90 border border-white/10 backdrop-blur-xl space-y-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <p className="text-xs font-mono text-emerald-400">
                  LIVE ESCROW ESTIMATOR
                </p>
                <h2 className="text-base font-bold text-white">
                  Instant Milestone Quote Preview
                </h2>
              </div>
              <span className="px-2.5 py-1 rounded-md bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-[11px] font-mono">
                USD
              </span>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-slate-400">Estimated Build Hours</span>
                  <span className="font-mono text-white font-semibold">
                    {hours} hrs
                  </span>
                </div>
                <input
                  type="range"
                  min={15}
                  max={140}
                  step={5}
                  value={hours}
                  onChange={(e) => setHours(Number(e.target.value))}
                  className="w-full accent-emerald-400 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-slate-400">Hourly Engineering Rate</span>
                  <span className="font-mono text-emerald-400 font-semibold">
                    ${rate}/hr
                  </span>
                </div>
                <input
                  type="range"
                  min={35}
                  max={150}
                  step={5}
                  value={rate}
                  onChange={(e) => setRate(Number(e.target.value))}
                  className="w-full accent-emerald-400 cursor-pointer"
                />
              </div>

              <label className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03] border border-white/10 cursor-pointer">
                <div>
                  <p className="text-xs font-semibold text-white">
                    Enable 20% Scope-Creep Shield
                  </p>
                  <p className="text-[11px] text-slate-400">
                    Isolates unapproved feature requests into paid Change Orders
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={scopeGuardOn}
                  onChange={(e) => setScopeGuardOn(e.target.checked)}
                  className="w-4 h-4 accent-emerald-400"
                />
              </label>
            </div>

            <div className="p-4 rounded-xl bg-[#070a12] border border-white/10 space-y-2">
              <div className="flex justify-between text-xs text-slate-400">
                <span>Core Deliverables</span>
                <span className="font-mono">${baseQuote.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-xs text-slate-400">
                <span>Scope Buffer</span>
                <span className="font-mono text-violet-300">
                  +${protectedBuffer.toLocaleString()}
                </span>
              </div>
              <div className="pt-2 border-t border-white/10 flex justify-between items-baseline">
                <span className="text-xs font-semibold text-white">
                  Protected Contract Value
                </span>
                <span className="text-2xl font-extrabold font-mono text-emerald-400">
                  ${totalQuote.toLocaleString()}
                </span>
              </div>
            </div>

            <Link
              href="/projects/new"
              className="w-full py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] border border-white/15 text-xs font-semibold text-white flex items-center justify-center gap-2 transition"
            >
              Turn Into Full Proposal <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              icon: Database,
              title: 'Supabase + Prisma + pgvector',
              desc: 'Relational milestone storage paired with semantic vector similarity across past engineering builds.',
            },
            {
              icon: ShieldAlert,
              title: 'Scope-Creep Risk Scoring',
              desc: 'Flags vague client requests and converts extra asks into trackable Change Orders.',
            },
            {
              icon: MailCheck,
              title: 'Paystack, Stripe & Resend',
              desc: 'Supports NGN and USD milestone invoices with automated transactional email logs.',
            },
            {
              icon: Activity,
              title: 'MCP Server + Observability',
              desc: 'Exposes milestone tools via MCP and tracks events/errors with PostHog and Sentry.',
            },
          ].map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="p-5 rounded-2xl bg-[#0d1320]/70 border border-white/10 space-y-2.5"
              >
                <Icon className="w-5 h-5 text-emerald-400" />
                <h3 className="font-bold text-sm text-white">{feat.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-8 p-4 rounded-xl bg-emerald-500/[0.06] border border-emerald-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 text-xs text-slate-300">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>
              Pre-seeded with real engineering benchmarks from{' '}
              <strong className="text-white">DRIOL // PULSE</strong>,{' '}
              <strong className="text-white">Aether Cloud</strong>,{' '}
              <strong className="text-white">NexusFlow</strong>, and{' '}
              <strong className="text-white">Nexus Luxe Store</strong>.
            </span>
          </div>
          <Link
            href="/dashboard"
            className="text-xs font-mono text-emerald-400 hover:underline shrink-0 flex items-center gap-1"
          >
            <Cpu className="w-3.5 h-3.5" /> Open Command Dashboard →
          </Link>
        </div>
      </section>
    </div>
  );
}
