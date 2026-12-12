'use client';

import React, { useEffect, useState } from 'react';
import {
  CreditCard,
  Mail,
  CheckCircle2,
  Plus,
  Send,
} from 'lucide-react';
import { VaultShell } from '@/components/VaultShell';
import {
  loadVaultState,
  saveVaultState,
  formatMoney,
  VaultState,
} from '@/lib/vault-store';

export default function BillingPage() {
  const [vault, setVault] = useState<VaultState | null>(null);
  const [provider, setProvider] = useState<'STRIPE' | 'PAYSTACK'>('STRIPE');
  const [amount, setAmount] = useState(950);
  const [testRecipient, setTestRecipient] = useState('cto@heliosgrid.io');

  useEffect(() => {
    setVault(loadVaultState());
  }, []);

  if (!vault) {
    return (
      <VaultShell>
        <div className="p-8 text-sm font-mono text-slate-400">
          Loading Escrow & Resend Logs...
        </div>
      </VaultShell>
    );
  }

  const currency: 'USD' | 'NGN' = provider === 'PAYSTACK' ? 'NGN' : 'USD';
  const activeProject = vault.projects[0];

  function handleIssueInvoice(e: React.FormEvent) {
    e.preventDefault();
    if (!vault) return;

    const newInvoice = {
      id: `inv_${Date.now()}`,
      invoiceCode: `INV-2026-${Math.floor(100 + Math.random() * 899)}`,
      projectTitle: activeProject.title,
      clientName: activeProject.clientName,
      provider,
      amount: Number(amount) || 500,
      currency,
      status: 'ESCROW_HELD' as const,
      date: new Date().toISOString().slice(0, 10),
    };

    const nextState: VaultState = {
      ...vault,
      invoices: [newInvoice, ...vault.invoices],
      emails: [
        {
          id: `em_${Date.now()}`,
          recipient: activeProject.clientEmail,
          subject: `Escrow Invoice ${newInvoice.invoiceCode} Issued (${formatMoney(
            newInvoice.amount,
            newInvoice.currency
          )})`,
          template: 'escrow-invoice-dispatch',
          status: 'DELIVERED',
          timestamp: 'Just now',
        },
        ...vault.emails,
      ],
    };

    saveVaultState(nextState);
    setVault(nextState);
  }

  function handleSendResendTest(e: React.FormEvent) {
    e.preventDefault();
    if (!vault || !testRecipient.trim()) return;

    const nextState: VaultState = {
      ...vault,
      emails: [
        {
          id: `em_${Date.now()}`,
          recipient: testRecipient.trim(),
          subject: 'DRIOL // VAULT: Milestone Status & Escrow Update',
          template: 'milestone-digest-v2',
          status: 'DELIVERED',
          timestamp: 'Just now',
        },
        ...vault.emails,
      ],
    };

    saveVaultState(nextState);
    setVault(nextState);
  }

  return (
    <VaultShell>
      <div className="space-y-7">
        <div>
          <p className="text-xs font-mono text-emerald-400 uppercase tracking-wider">
            Payments & Transactional Mail • Stripe + Paystack + Resend
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
            Escrow Invoices & Email Dispatch Logs
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleIssueInvoice}
            className="lg:col-span-5 p-6 rounded-2xl bg-[#0d1320]/80 border border-white/10 space-y-4"
          >
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-emerald-400" />
              Issue Milestone Escrow Invoice
            </h2>

            <div>
              <label className="block text-xs text-slate-400 mb-1">
                Payment Gateway
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(['STRIPE', 'PAYSTACK'] as const).map((gw) => (
                  <button
                    key={gw}
                    type="button"
                    onClick={() => {
                      setProvider(gw);
                      setAmount(gw === 'PAYSTACK' ? 450000 : 950);
                    }}
                    className={`py-2.5 rounded-xl text-xs font-mono font-semibold border transition ${
                      provider === gw
                        ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40'
                        : 'bg-[#070a12] text-slate-400 border-white/10'
                    }`}
                  >
                    {gw} ({gw === 'PAYSTACK' ? 'NGN' : 'USD'})
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs text-slate-400 mb-1">
                Invoice Amount ({currency})
              </label>
              <input
                type="number"
                min={10}
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#070a12] border border-white/10 text-sm font-mono text-white focus:outline-none focus:border-emerald-400"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-xs flex items-center justify-center gap-1.5 transition"
            >
              <Plus className="w-4 h-4" />
              Generate Invoice & Send Resend Notice
            </button>
          </form>

          <div className="lg:col-span-7 p-6 rounded-2xl bg-[#0d1320]/80 border border-white/10 space-y-4">
            <h2 className="text-sm font-bold text-white">Ledger & Escrow Status</h2>

            <div className="space-y-2.5">
              {vault.invoices.map((inv) => (
                <div
                  key={inv.id}
                  className="p-4 rounded-xl bg-[#070a12] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-white">
                        {inv.invoiceCode}
                      </span>
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/[0.05] text-cyan-300">
                        {inv.provider}
                      </span>
                      <span className="text-[11px] font-mono text-slate-500">
                        {inv.date}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 mt-1">
                      {inv.projectTitle} — {inv.clientName}
                    </p>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end justify-between gap-1">
                    <span className="text-sm font-extrabold font-mono text-emerald-400">
                      {formatMoney(inv.amount, inv.currency)}
                    </span>
                    <span className="text-[11px] font-mono text-slate-300 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      {inv.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-[#0d1320]/80 border border-white/10 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <Mail className="w-4 h-4 text-violet-400" />
              Resend Transactional Email Stream
            </h2>

            <form
              onSubmit={handleSendResendTest}
              className="flex items-center gap-2"
            >
              <input
                type="email"
                value={testRecipient}
                onChange={(e) => setTestRecipient(e.target.value)}
                placeholder="recipient@domain.com"
                className="px-3 py-1.5 rounded-xl bg-[#070a12] border border-white/10 text-xs text-white"
              />
              <button
                type="submit"
                className="px-3.5 py-1.5 rounded-xl bg-violet-500 hover:bg-violet-400 text-white text-xs font-semibold flex items-center gap-1 transition"
              >
                <Send className="w-3 h-3" />
                Dispatch Alert
              </button>
            </form>
          </div>

          <div className="divide-y divide-white/10">
            {vault.emails.map((em) => (
              <div
                key={em.id}
                className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
              >
                <div>
                  <p className="font-semibold text-white">{em.subject}</p>
                  <p className="text-[11px] font-mono text-slate-400">
                    To: {em.recipient} • Template: {em.template}
                  </p>
                </div>
                <div className="flex items-center gap-3 font-mono text-[11px]">
                  <span className="text-emerald-400">{em.status}</span>
                  <span className="text-slate-500">{em.timestamp}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </VaultShell>
  );
}
