export type ProjectStatus =
  | 'DRAFT'
  | 'AWAITING_CLIENT'
  | 'ACTIVE'
  | 'SCOPE_ALERT'
  | 'COMPLETED';

export type MilestoneStatus = 'LOCKED' | 'IN_PROGRESS' | 'IN_REVIEW' | 'PAID';

export interface MilestoneItem {
  id: string;
  title: string;
  deliverable: string;
  amount: number;
  dueDays: number;
  status: MilestoneStatus;
}

export interface ChangeOrderItem {
  id: string;
  title: string;
  description: string;
  extraAmount: number;
  extraDays: number;
  approved: boolean;
  createdAt: string;
}

export interface VaultProject {
  id: string;
  slug: string;
  title: string;
  clientName: string;
  clientEmail: string;
  summary: string;
  rawBrief: string;
  techStack: string[];
  totalBudget: number;
  currency: 'USD' | 'NGN';
  status: ProjectStatus;
  riskScore: number;
  createdAt: string;
  milestones: MilestoneItem[];
  changeRequests: ChangeOrderItem[];
}

export interface ScopeMemoryBenchmark {
  id: string;
  category: string;
  referenceApp: string;
  similarity: number;
  quotedAmount: number;
  actualHours: number;
  notes: string;
}

export interface InvoiceRecord {
  id: string;
  invoiceCode: string;
  projectTitle: string;
  clientName: string;
  provider: 'STRIPE' | 'PAYSTACK';
  amount: number;
  currency: 'USD' | 'NGN';
  status: 'PAID' | 'ESCROW_HELD' | 'PENDING';
  date: string;
}

export interface EmailDispatchLog {
  id: string;
  recipient: string;
  subject: string;
  template: string;
  status: 'DELIVERED' | 'OPENED';
  timestamp: string;
}

export interface TelemetryLog {
  id: string;
  source: 'POSTHOG' | 'SENTRY' | 'MCP_SERVER' | 'WEBHOOK';
  level: 'INFO' | 'WARN' | 'ERROR';
  message: string;
  latencyMs: number;
  timestamp: string;
}

export interface VaultSession {
  authenticated: boolean;
  mode: 'DEMO_STUDIO' | 'SUPABASE_AUTH';
  user: {
    fullName: string;
    handle: string;
    role: string;
    email: string;
    portfolio: string;
    github: string;
    location: string;
  };
}

export interface VaultState {
  session: VaultSession;
  projects: VaultProject[];
  memories: ScopeMemoryBenchmark[];
  invoices: InvoiceRecord[];
  emails: EmailDispatchLog[];
  telemetry: TelemetryLog[];
  mcpApiKey: string;
}

export const INITIAL_VAULT_STATE: VaultState = {
  session: {
    authenticated: true,
    mode: 'DEMO_STUDIO',
    user: {
      fullName: 'Daniel Olusodo',
      handle: 'DRIOL',
      role: '400L Computer Engineering Student & Full-Stack Systems Engineer',
      email: 'daniel@driol.dev',
      portfolio: 'https://driol.vercel.app',
      github: 'https://github.com/Darnee297858',
      location: 'Lagos, Nigeria (Remote Worldwide)',
    },
  },
  mcpApiKey: 'driol_mcp_live_98a4f2c71e0b44d8a19c',
  projects: [
    {
      id: 'proj_01',
      slug: 'helios-microgrid-telemetry',
      title: 'Helios Micro-Grid Telemetry & Alert Engine',
      clientName: 'Helios Energy Labs (Berlin)',
      clientEmail: 'cto@heliosgrid.io',
      summary:
        'Sub-second WebSocket inverter telemetry dashboard with anomaly alerts and load simulation.',
      rawBrief:
        'We need an engineer to build a live hardware monitoring dashboard for 1,400+ solar inverter nodes with WebSocket streams, thermal alerts, and a sandbox to simulate voltage spikes.',
      techStack: ['Next.js', 'WebSockets', 'PostgreSQL', 'Tailwind CSS'],
      totalBudget: 3400,
      currency: 'USD',
      status: 'ACTIVE',
      riskScore: 14,
      createdAt: '2026-11-28',
      milestones: [
        {
          id: 'ms_101',
          title: 'WebSocket Ingestion & Buffer Engine',
          deliverable:
            'Sliding-window telemetry stream handling 500 msg/sec without DOM lag',
          amount: 1200,
          dueDays: 7,
          status: 'PAID',
        },
        {
          id: 'ms_102',
          title: 'Cluster Matrix & Thermal Anomaly UI',
          deliverable:
            'Real-time node health matrix + predictive thermal throttling warnings',
          amount: 1200,
          dueDays: 14,
          status: 'IN_REVIEW',
        },
        {
          id: 'ms_103',
          title: 'What-If Voltage Sandbox & Production Handover',
          deliverable:
            'Interactive load-shift simulator + Sentry/PostHog instrumentation',
          amount: 1000,
          dueDays: 21,
          status: 'IN_PROGRESS',
        },
      ],
      changeRequests: [
        {
          id: 'cr_01',
          title: 'CSV/JSON Telemetry Snapshot Export',
          description:
            'Client requested one-click export of 60-second anomaly logs for compliance.',
          extraAmount: 350,
          extraDays: 2,
          approved: true,
          createdAt: '2026-12-06',
        },
      ],
    },
    {
      id: 'proj_02',
      slug: 'kora-logistics-escrow-hub',
      title: 'Kora Fleet Dispatch & Paystack Escrow Portal',
      clientName: 'KoraMove Logistics (Lagos)',
      clientEmail: 'ops@koramove.ng',
      summary:
        'Multi-stop dispatch Kanban board with automated milestone payouts via Paystack.',
      rawBrief:
        'Build a real-time dispatch board where operations managers drag shipments across stages and automatically trigger vendor payouts upon delivery confirmation.',
      techStack: ['Next.js', 'Supabase', 'Prisma', 'Paystack', 'Resend'],
      totalBudget: 1850000,
      currency: 'NGN',
      status: 'SCOPE_ALERT',
      riskScore: 68,
      createdAt: '2026-12-02',
      milestones: [
        {
          id: 'ms_201',
          title: 'Prisma Relational Schema & Auth Roles',
          deliverable:
            'Dispatcher, Rider, and Finance role-based access via Supabase Auth',
          amount: 650000,
          dueDays: 6,
          status: 'PAID',
        },
        {
          id: 'ms_202',
          title: 'Drag-and-Drop Dispatch Board',
          deliverable:
            'Optimistic Kanban state sync with instant filter matrix',
          amount: 600000,
          dueDays: 12,
          status: 'IN_PROGRESS',
        },
        {
          id: 'ms_203',
          title: 'Paystack Split-Payment Webhooks',
          deliverable:
            'Automated escrow release + Resend email receipt dispatch',
          amount: 600000,
          dueDays: 18,
          status: 'LOCKED',
        },
      ],
      changeRequests: [
        {
          id: 'cr_02',
          title: 'Unscoped WhatsApp Bot Webhook Integration',
          description:
            'Flagged by Scope Guard: Client asked for automated WhatsApp rider pings not in original brief.',
          extraAmount: 420000,
          extraDays: 4,
          approved: false,
          createdAt: '2026-12-10',
        },
      ],
    },
    {
      id: 'proj_03',
      slug: 'aether-topology-visualizer',
      title: 'Aether Cloud Sub-16ms Topology Visualizer',
      clientName: 'StrataScale Cloud (Remote)',
      clientEmail: 'founders@stratascale.dev',
      summary:
        'Hardware-accelerated WebGL node graph visualizer for multi-region Kubernetes clusters.',
      rawBrief:
        'Our SVG cluster graph lags past 300 nodes. We need a 60fps WebGL canvas renderer with memoized node trees and live latency inspection.',
      techStack: ['Next.js', 'WebGL Canvas', 'TypeScript', 'MCP'],
      totalBudget: 2800,
      currency: 'USD',
      status: 'AWAITING_CLIENT',
      riskScore: 12,
      createdAt: '2026-12-11',
      milestones: [
        {
          id: 'ms_301',
          title: 'WebGL Canvas Engine & Spatial Indexing',
          deliverable:
            '60fps rendering benchmark for 2,500+ concurrent cluster nodes',
          amount: 1500,
          dueDays: 10,
          status: 'LOCKED',
        },
        {
          id: 'ms_302',
          title: 'Live Latency Inspector & MCP Query Tool',
          deliverable:
            'Node click inspection drawer + MCP tool endpoint for AI ops queries',
          amount: 1300,
          dueDays: 16,
          status: 'LOCKED',
        },
      ],
      changeRequests: [],
    },
  ],
  memories: [
    {
      id: 'mem_01',
      category: 'Real-Time IoT & WebSockets',
      referenceApp: 'DRIOL // PULSE',
      similarity: 0.96,
      quotedAmount: 3400,
      actualHours: 64,
      notes:
        'Used bounded circular buffers to cap memory usage during sub-second metric streaming.',
    },
    {
      id: 'mem_02',
      category: 'High-FPS Canvas & Graph Rendering',
      referenceApp: 'Aether Cloud',
      similarity: 0.93,
      quotedAmount: 2800,
      actualHours: 52,
      notes:
        'Replaced DOM/SVG nodes with raw WebGL canvas draw calls to stay strictly under 16ms frame time.',
    },
    {
      id: 'mem_03',
      category: 'Kanban Workflow & State Sync',
      referenceApp: 'NexusFlow',
      similarity: 0.89,
      quotedAmount: 1900,
      actualHours: 38,
      notes:
        'Implemented optimistic UI transitions with rollback guards for zero-latency task movement.',
    },
    {
      id: 'mem_04',
      category: 'High-Conversion Storefront & Filtering',
      referenceApp: 'Nexus Luxe Store',
      similarity: 0.85,
      quotedAmount: 2200,
      actualHours: 42,
      notes:
        'Added instant keyboard command palette (Cmd+K) and sub-50ms client-side filter indexing.',
    },
  ],
  invoices: [
    {
      id: 'inv_01',
      invoiceCode: 'INV-2026-089',
      projectTitle: 'Helios Micro-Grid Telemetry & Alert Engine',
      clientName: 'Helios Energy Labs',
      provider: 'STRIPE',
      amount: 1200,
      currency: 'USD',
      status: 'PAID',
      date: '2026-12-01',
    },
    {
      id: 'inv_02',
      invoiceCode: 'INV-2026-092',
      projectTitle: 'Kora Fleet Dispatch & Paystack Escrow Portal',
      clientName: 'KoraMove Logistics',
      provider: 'PAYSTACK',
      amount: 650000,
      currency: 'NGN',
      status: 'PAID',
      date: '2026-12-04',
    },
    {
      id: 'inv_03',
      invoiceCode: 'INV-2026-095',
      projectTitle: 'Helios Micro-Grid Telemetry & Alert Engine',
      clientName: 'Helios Energy Labs',
      provider: 'STRIPE',
      amount: 1200,
      currency: 'USD',
      status: 'ESCROW_HELD',
      date: '2026-12-11',
    },
  ],
  emails: [
    {
      id: 'em_01',
      recipient: 'cto@heliosgrid.io',
      subject:
        'Milestone #2 Ready for Sign-Off: Cluster Matrix & Thermal Anomaly UI',
      template: 'milestone-review-alert',
      status: 'OPENED',
      timestamp: '14 mins ago',
    },
    {
      id: 'em_02',
      recipient: 'ops@koramove.ng',
      subject:
        'Scope Guard Notice: Change Order #CR-02 Requires Approval (₦420,000)',
      template: 'scope-creep-guard',
      status: 'DELIVERED',
      timestamp: '2 hours ago',
    },
    {
      id: 'em_03',
      recipient: 'founders@stratascale.dev',
      subject:
        'Proposal & Live Client Portal Ready: Aether Topology Visualizer',
      template: 'proposal-invite',
      status: 'OPENED',
      timestamp: '1 day ago',
    },
  ],
  telemetry: [
    {
      id: 'tel_01',
      source: 'MCP_SERVER',
      level: 'INFO',
      message:
        'Tool call `get_active_milestones` invoked by Claude Desktop client',
      latencyMs: 11,
      timestamp: '2 mins ago',
    },
    {
      id: 'tel_02',
      source: 'POSTHOG',
      level: 'INFO',
      message:
        'Event `client_portal_viewed` captured for slug `/portal/helios-microgrid-telemetry`',
      latencyMs: 8,
      timestamp: '15 mins ago',
    },
    {
      id: 'tel_03',
      source: 'WEBHOOK',
      level: 'INFO',
      message:
        'Stripe `payment_intent.succeeded` verified ($1,200.00 held in escrow)',
      latencyMs: 24,
      timestamp: '1 hour ago',
    },
    {
      id: 'tel_04',
      source: 'SENTRY',
      level: 'WARN',
      message:
        'Rate limit threshold (82%) approached on OpenAI primary key; Anthropic fallback armed',
      latencyMs: 19,
      timestamp: '3 hours ago',
    },
  ],
};

const STORAGE_KEY = 'driol_vault_state_v1';

export function loadVaultState(): VaultState {
  if (typeof window === 'undefined') return INITIAL_VAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_VAULT_STATE));
      return INITIAL_VAULT_STATE;
    }
    return JSON.parse(raw) as VaultState;
  } catch {
    return INITIAL_VAULT_STATE;
  }
}

export function saveVaultState(next: VaultState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }
}

export function resetVaultState(): VaultState {
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_VAULT_STATE));
  }
  return INITIAL_VAULT_STATE;
}

export function formatMoney(amount: number, currency: 'USD' | 'NGN'): string {
  if (currency === 'NGN') {
    return `₦${amount.toLocaleString('en-NG')}`;
  }
  return `$${amount.toLocaleString('en-US')}`;
}
