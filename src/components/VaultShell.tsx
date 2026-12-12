'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Sparkles,
  ExternalLink,
  CreditCard,
  Activity,
  Menu,
  X,
  Terminal,
  KeyRound,
} from 'lucide-react';

const NAV_ITEMS = [
  { href: '/dashboard', label: 'Command Dashboard', icon: LayoutDashboard },
  { href: '/projects/new', label: 'AI Scope Architect', icon: Sparkles },
  {
    href: '/portal/helios-microgrid-telemetry',
    label: 'Live Client Portal',
    icon: ExternalLink,
  },
  { href: '/billing', label: 'Escrow & Resend Logs', icon: CreditCard },
  { href: '/settings', label: 'Observability & MCP', icon: Activity },
];

export function VaultShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#070a12] text-slate-100 flex flex-col lg:flex-row">
      <div className="lg:hidden flex items-center justify-between px-4 py-3 border-b border-white/10 bg-[#0d1320]/95 backdrop-blur-xl sticky top-0 z-40">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center font-mono font-bold text-emerald-400">
            DØ
          </div>
          <div>
            <span className="font-bold tracking-tight text-sm block leading-none">
              DRIOL // VAULT
            </span>
            <span className="text-[10px] font-mono text-emerald-400">
              SCOPE & ESCROW OS
            </span>
          </div>
        </Link>
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2 rounded-lg border border-white/10 text-slate-300 hover:text-white"
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <aside
        className={`fixed inset-y-0 left-0 z-30 w-68 bg-[#0b101d]/95 border-r border-white/10 backdrop-blur-2xl transform transition-transform duration-200 lg:translate-x-0 lg:static lg:flex lg:flex-col justify-between ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-5">
          <Link href="/" className="hidden lg:flex items-center gap-3 mb-7 group">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center font-mono font-extrabold text-emerald-400 text-base shadow-[0_0_20px_rgba(34,197,94,0.2)] group-hover:border-emerald-400 transition">
              DØ
            </div>
            <div>
              <div className="font-bold tracking-tight text-white text-sm flex items-center gap-1.5">
                DRIOL <span className="text-emerald-400">//</span> VAULT
              </div>
              <div className="text-[11px] font-mono text-slate-400">
                Supabase • Prisma • pgvector
              </div>
            </div>
          </Link>

          <div className="mb-6 p-3 rounded-xl bg-white/[0.03] border border-white/10">
            <div className="flex items-center justify-between text-[11px] font-mono mb-1">
              <span className="text-slate-400 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                STACK ONLINE
              </span>
              <span className="text-cyan-400">12ms</span>
            </div>
            <div className="text-[11px] text-slate-400">
              MCP • Resend • PostHog • Sentry
            </div>
          </div>

          <nav className="space-y-1.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive =
                pathname === item.href ||
                (item.href.startsWith('/portal') && pathname.startsWith('/portal'));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                    isActive
                      ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                      : 'text-slate-400 hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 ${
                      isActive ? 'text-emerald-400' : 'text-slate-500'
                    }`}
                  />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="p-5 border-t border-white/10 space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-emerald-500/30 to-violet-500/30 border border-white/15 flex items-center justify-center font-mono text-xs font-bold text-white">
              DO
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-white truncate">
                Daniel Olusodo
              </p>
              <p className="text-[11px] text-slate-400 truncate">
                400L Comp. Eng • DRIOL
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="https://driol.vercel.app"
              target="_blank"
              rel="noreferrer"
              className="flex-1 flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-[11px] font-mono text-slate-300 transition"
            >
              <Terminal className="w-3.5 h-3.5 text-cyan-400" />
              Portfolio
            </a>
            <Link
              href="/auth"
              className="flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/[0.04] hover:bg-violet-500/15 border border-white/10 hover:border-violet-500/30 text-[11px] font-mono text-slate-300 hover:text-violet-300 transition"
              title="Auth & Studio Session"
            >
              <KeyRound className="w-3.5 h-3.5" />
              Auth
            </Link>
          </div>
        </div>
      </aside>

      <main className="flex-1 min-w-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
          {children}
        </div>
      </main>
    </div>
  );
}
