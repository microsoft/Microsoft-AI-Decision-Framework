import type { Node, Edge } from '@xyflow/react';
import type { FlowDefinition, NodeData, EdgeData } from '../types';

const nodes: Node<NodeData>[] = [
  {
    id: 'Start',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Wallet, Entitlement &\nCommitment Routing',
      description: 'Authoring surface does NOT pick the invoice. Route by seat entitlement, runtime meter, load shape, and commitment burn order.',
      category: 'start',
      branch: 'overview',
    },
  },
  {
    id: 'Q1',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Which runtime meter\nbears the load?',
      description: 'Identify every wallet touched by the architecture (a low-code Studio BYOM or Dataverse MCP call can burn multiple wallets at once).',
      category: 'question',
      branch: 'budget',
    },
  },

  // 1. M365 & Copilot Credits Wallet
  {
    id: 'W_M365',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'M365 Copilot USL vs\nCopilot Credits?',
      category: 'question',
      branch: 'budget',
    },
  },
  {
    id: 'M365_Seat',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'M365 Copilot USL ($30/u/mo)\n& Copilot Chat Basic',
      description: 'Chat Basic is included with eligible M365 (fair-use limits). Paid $30 USL unlocks tenant work grounding. Cowork (GA), Copilot Code (Frontier), and personal Autopilot (Frontier) require USL plus enabled Copilot Credits consumption.',
      category: 'recommendation',
      branch: 'budget',
      status: 'ga',
      color: '#064e3b',
      docsUrl: 'https://learn.microsoft.com/en-us/copilot/plan/user-subscription-license-usage-based-billing',
    },
  },
  {
    id: 'Studio_Std',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Studio Standard Harness\nUSL B2E Waiver vs Credits',
      description: 'Authenticated B2E M365 sessions are zero-rated for M365 Copilot USL holders (including When an agent calls the flow). Autonomous triggers, external channels, and Computer Use ALWAYS bill Copilot Credits ($0.01 PAYG or $200 / 25K-credit pack, break-even at 20K). Seeded AI Builder credits ended Nov 1, 2026 on new/renewed licenses.',
      category: 'recommendation',
      branch: 'budget',
      status: 'ga',
      color: '#1e3a5f',
      docsUrl: 'https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management',
    },
  },
  {
    id: 'Studio_Cliff',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Harness Billing Cliff!\nMS Copilot & Customer\nConversation Harnesses',
      description: 'No USL runtime waiver! Studio Microsoft Copilot harness (GA) bills Copilot Credits for building, previewing, testing, evaluating, and runtime. Customer Conversation (GA) and direct Work IQ APIs also meter in Copilot Credits.',
      category: 'warning',
      branch: 'budget',
      status: 'ga',
      docsUrl: 'https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/billing-credit-overview',
    },
  },
  {
    id: 'CMR_Dataverse',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'CMR Licensing &\nDataverse Triple-Meter',
      description: 'CMR apps require Power Apps Premium ($20/u/mo) OR a CMR Copilot Credits policy (0.1 credit/API call; M365 Copilot USL alone does NOT cover CMR). M365 Resources for Agents (Frontier Preview) bills 100 credits/agent/mo + usage. Dataverse MCP triggers Triple-Meter Burn (Copilot Credits + Power Platform API limits + Foundry tokens) plus DB ($48/GB PAYG), Log ($12/GB), and File ($2.40/GB) storage.',
      category: 'recommendation',
      branch: 'budget',
      status: 'ga',
      statusScope: 'CMR & Dataverse GA; M365 Agent Resources Frontier Preview',
      color: '#4c1d95',
      docsUrl: 'https://learn.microsoft.com/en-us/copilot/managed-runtime/admin/apps/licensing-credits',
    },
  },

  // 2. GitHub AI Credits & Code Security Wallets
  {
    id: 'W_GitHub',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Developer Seat Pool vs\nCode Security SKU?',
      description: 'GitHub AI Credits ($0.01/credit) replaced PRUs beginning June 1, 2026.',
      category: 'question',
      branch: 'budget',
    },
  },
  {
    id: 'GH_Credits',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'GitHub AI Credits ($0.01)\n1,900 Bus / 3,900 Ent Pool',
      description: 'Business ($19/seat, 1,900 pooled credits/mo) and Enterprise ($39/seat, 3,900 pooled credits/mo; summer uplift ended Sept 1). Optional enterprise Copilot access ($0 w/ GHEC or $10 Standalone) includes 0 credits and meters from first use. Grandfathered unexpired annual Pro/Pro+ plans retain legacy 300/1,500 PRUs ($0.04/PRU) until term expiry.',
      category: 'recommendation',
      branch: 'budget',
      status: 'ga',
      color: '#4c1d95',
      docsUrl: 'https://docs.github.com/en/copilot/concepts/billing-and-usage/organizations-and-enterprises/billing',
    },
  },
  {
    id: 'GH_Sec',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Code Security AI Credits\n+ Actions Minutes',
      description: 'Agentic Autofix (GA Oct 15, 2026) draws $0.01 AI Credits from a dedicated Advanced Security / Code Security budget plus GitHub Actions minutes, never from developer Business/Enterprise seat pools.',
      category: 'recommendation',
      branch: 'budget',
      status: 'ga',
      color: '#78350f',
      docsUrl: 'https://blog.github.com/changelog/2026-10-15-agentic-autofix-for-code-scanning-alerts-general-availability/',
    },
  },

  // 3. Azure Foundry, AAUs, Security SCUs & Fabric CUs
  {
    id: 'W_Azure',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Azure Foundry, Prebuilt\nAAUs, or Workload CUs?',
      category: 'question',
      branch: 'budget',
    },
  },
  {
    id: 'Foundry_PAYG',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Foundry PAYG Tokens +\nHosted / Sandbox Compute',
      description: 'Standard/Batch/Priority model tokens + Hosted Agent session vCPU/GiB (including pre-suspend idle) + Foundry IQ search/retrieval tokens. Foundry Microsoft Copilot harness (Public Preview) bills sandbox compute from Dec 1 ($0.0994/vCPU-hr + $0.0118/GiB-hr). Copilot SDK 2.0 BYOK bills here.',
      category: 'recommendation',
      branch: 'budget',
      status: 'ga',
      statusScope: 'PAYG & Hosted compute GA; Foundry Copilot harness sandbox Preview',
      color: '#1e3a5f',
      docsUrl: 'https://learn.microsoft.com/en-us/azure/foundry/concepts/billing-concepts',
    },
  },
  {
    id: 'Foundry_PTU',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Foundry PTU Capacity\nMeasured Sustained Load',
      description: 'Buy PTUs only for measured sustained throughput or strict latency SLAs, never by budget tier alone. Billed per deployed PTU-hour even at idle; pair with PTU Reservations.',
      category: 'recommendation',
      branch: 'budget',
      status: 'ga',
      color: '#7f1d1d',
      docsUrl: 'https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/provisioned-throughput',
    },
  },
  {
    id: 'Azure_AAU',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Azure Agent Units (AAUs)\nDelete to Stop 4 AAU/hr!',
      description: 'Standard meter for prebuilt Azure agents (Azure SRE Agent GA: $0.10/AAU). FinOps trap: stopping an SRE Agent halts active-flow AAUs, but the 4 AAU/agent-hour always-on charge continues until the agent is DELETED.',
      category: 'warning',
      branch: 'budget',
      status: 'ga',
      docsUrl: 'https://learn.microsoft.com/en-us/azure/sre-agent/pricing-billing',
    },
  },
  {
    id: 'Workload_CU',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Security SCUs (E5/E7)\n& Fabric CUs (F2+/P1+)',
      description: 'Security Copilot ($4/SCU-hr provisioned, $6 overage) includes 0.4 SCU/seat/mo (400 per 1,000 seats, capped at 10,000) in eligible M365 E5/E7 (separate from outcome-metered Microsoft Perception; E7 $99/u/mo & standalone Agent 365 $15/u/mo GA). Fabric Copilot & Data Agents consume Fabric CUs (100 in / 400 out CU-sec per 1K tokens).',
      category: 'recommendation',
      branch: 'budget',
      status: 'ga',
      color: '#78350f',
      docsUrl: 'https://learn.microsoft.com/en-us/copilot/security/security-copilot-inclusion',
    },
  },

  // Prepurchase Precedence & Jan 1, 2027 Procurement Gate
  {
    id: 'BurnOrder',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Commitment Burn Order\nNarrow Burns Before Broad',
      description: 'Azure/M365/Fabric order: (1) Foundry PTU Reservations -> (2) Fabric Capacity Reservations -> (3) Copilot Credit P3 (CCCU) -> (4) Microsoft Agent Prepurchase (ACU, explicitly covers eligible Cowork; verify Work IQ SKU). GitHub linked-Azure order: GitHub AI Credits Pre-Purchase -> GitHub Pre-Purchase -> ACU.',
      category: 'decision',
      branch: 'budget',
      docsUrl: 'https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/agent-pre-purchase',
    },
  },
  {
    id: 'MCAE_Gate',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Jan 1, 2027 Cutoff!\nEA/CSP vs MCA-E Flex Plan',
      description: 'Starting January 1, 2027, CCCU, ACU, and GitHub prepurchase plans become EA/CSP only (no Web Direct or MCA-E purchase/renewal). Route MCA-E customers to evaluate the monetary Azure AI Flex Plan.',
      category: 'warning',
      branch: 'budget',
      docsUrl: 'https://learn.microsoft.com/en-us/azure/cost-management-billing/benefits/flex-plan/flex-plan-overview',
    },
  },
  {
    id: 'End',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'FinOps Sign-Off:\nSpending Caps & Runway Set',
      description: 'Verify Auto-apply new services toggle, per-user/environment spending caps, eval token overhead, and procurement channel.',
      category: 'outcome',
      branch: 'budget',
    },
  },
];

const edges: Edge<EdgeData>[] = [
  { id: 'e-start-q1', source: 'Start', target: 'Q1', data: { variant: 'default' } },

  { id: 'e-q1-m365', source: 'Q1', target: 'W_M365', label: 'M365 / Studio / CMR / Dataverse', data: { variant: 'default' } },
  { id: 'e-q1-gh', source: 'Q1', target: 'W_GitHub', label: 'GitHub Copilot / Code Security', data: { variant: 'default' } },
  { id: 'e-q1-az', source: 'Q1', target: 'W_Azure', label: 'Azure Foundry / SRE / Sec / Fabric', data: { variant: 'default' } },

  // M365 & Studio
  { id: 'e-wm-seat', source: 'W_M365', target: 'M365_Seat', label: 'Built-in / Declarative', data: { variant: 'default' } },
  { id: 'e-wm-std', source: 'W_M365', target: 'Studio_Std', label: 'Studio Standard harness', data: { variant: 'default' } },
  { id: 'e-wm-cliff', source: 'W_M365', target: 'Studio_Cliff', label: 'MS Copilot / Cust Conv / Work IQ API', data: { variant: 'depends' } },
  { id: 'e-wm-cmr', source: 'W_M365', target: 'CMR_Dataverse', label: 'CMR app or Dataverse MCP', data: { variant: 'default' } },

  // GitHub
  { id: 'e-wgh-dev', source: 'W_GitHub', target: 'GH_Credits', label: 'Developer seats / cloud / CLI', data: { variant: 'default' } },
  { id: 'e-wgh-sec', source: 'W_GitHub', target: 'GH_Sec', label: 'Agentic Autofix / CodeQL', data: { variant: 'default' } },

  // Azure & Workloads
  { id: 'e-waz-payg', source: 'W_Azure', target: 'Foundry_PAYG', label: 'Variable / spiky inference', data: { variant: 'default' } },
  { id: 'e-waz-ptu', source: 'W_Azure', target: 'Foundry_PTU', label: 'Sustained high-volume SLA', data: { variant: 'default' } },
  { id: 'e-waz-aau', source: 'W_Azure', target: 'Azure_AAU', label: 'Prebuilt Azure SRE Agent', data: { variant: 'depends' } },
  { id: 'e-waz-cu', source: 'W_Azure', target: 'Workload_CU', label: 'Security Copilot or Fabric', data: { variant: 'default' } },

  // Convergence to Burn Order -> MCA-E Gate -> End
  { id: 'e-mseat-bo', source: 'M365_Seat', target: 'BurnOrder', data: { variant: 'default' } },
  { id: 'e-sstd-bo', source: 'Studio_Std', target: 'BurnOrder', data: { variant: 'default' } },
  { id: 'e-scliff-bo', source: 'Studio_Cliff', target: 'BurnOrder', data: { variant: 'default' } },
  { id: 'e-cmr-bo', source: 'CMR_Dataverse', target: 'BurnOrder', data: { variant: 'default' } },
  { id: 'e-ghc-bo', source: 'GH_Credits', target: 'BurnOrder', data: { variant: 'default' } },
  { id: 'e-ghs-bo', source: 'GH_Sec', target: 'End', label: 'Separate GHAS budget', data: { variant: 'default' } },
  { id: 'e-fpayg-bo', source: 'Foundry_PAYG', target: 'BurnOrder', data: { variant: 'default' } },
  { id: 'e-fptu-bo', source: 'Foundry_PTU', target: 'BurnOrder', data: { variant: 'default' } },
  { id: 'e-aau-end', source: 'Azure_AAU', target: 'End', label: 'Enforce delete policy', data: { variant: 'default' } },
  { id: 'e-wcu-bo', source: 'Workload_CU', target: 'BurnOrder', data: { variant: 'default' } },

  { id: 'e-bo-mcae', source: 'BurnOrder', target: 'MCAE_Gate', label: 'Check agreement type', data: { variant: 'default' } },
  { id: 'e-mcae-end', source: 'MCAE_Gate', target: 'End', label: 'EA/CSP or AI Flex Plan', data: { variant: 'recommended' } },
];

export const budgetFlow: FlowDefinition = {
  title: 'Budget & Timeline',
  description: 'Multi-wallet FinOps routing covering M365 USLs, Copilot Credits, GitHub AI Credits, Foundry PAYG/PTU, AAUs, SCUs, and the Jan 1 2027 MCA-E cutoff.',
  frameworkRef: 'Evaluation Criteria: Criterion 3 (Budget & Wallets)',
  docsSection: '/docs/visual-framework#budget--timeline-tradeoffs',
  lastValidated: '2026-11-24',
  nodes,
  edges,
};
