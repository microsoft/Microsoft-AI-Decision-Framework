import type { Node, Edge } from '@xyflow/react';
import type { FlowDefinition, NodeData, EdgeData } from '../types';

const nodes: Node<NodeData>[] = [
  {
    id: 'Start',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Governance, Identity &\nNetwork Boundary',
      description: 'Verify fleet control plane, effective tool principal, data residency, and network egress independently.',
      category: 'start',
      branch: 'overview',
    },
  },
  {
    id: 'FleetGate',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Fleet Registry & Identity\nAgent 365 GA +\nEntra Agent ID GA',
      description: 'Agent 365 (GA May 1, 2026; E7/G7 or $15/u/mo standalone) governs inventory, approvals, and observability; Dynamic Agent Risk (Public Preview), MCP per-tool blocking (Preview), Shadow AI (Frontier/Preview), Dec Action Center (Private Preview), Business Analytics (Frontier). Entra Agent ID is GA (UserEntraToken GA; AgentOnBehalfOfUser Preview, unsupported on direct Bot Service route). Registration never grants Dataverse or source row access.',
      category: 'decision',
      branch: 'governance',
      status: 'ga',
      statusScope: 'Agent 365 & Entra Agent ID GA; Risk, MCP block & AgentOBO Preview',
      docsUrl: 'https://learn.microsoft.com/en-us/microsoft-agent-365/overview',
    },
  },
  {
    id: 'Q1',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Primary trust &\nisolation boundary?',
      category: 'question',
      branch: 'governance',
    },
  },

  // 1. M365 & Power Platform / Studio Boundary
  {
    id: 'R1',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'M365 Tenant or\nPower Platform Env?',
      category: 'question',
      branch: 'governance',
    },
  },
  {
    id: 'G1',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Microsoft Copilot +\nPurview Unified DSPM & RCD',
      description: 'M365 trust boundary, sensitivity-label inheritance (VIEW + EXTRACT), Purview audit, and Restricted Content Discovery (RCD GA, replacing retired Restricted SharePoint Search blocked July 31, 2026). Check Cowork Purview DLP and GCC coverage gaps.',
      category: 'outcome',
      branch: 'governance',
      status: 'ga',
      docsUrl: 'https://learn.microsoft.com/en-us/copilot/plan/security-microsoft-copilot',
    },
  },
  {
    id: 'G2',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Copilot Studio Governance\nPurview PAYG + Transcripts',
      description: 'Managed Environments + Power Platform DLP. Purview auditing/DSPM incurs PAYG billing on non-Microsoft channels. Separate 3 audit layers: Purview AI interactions, Dataverse ConversationTranscript (30-day default retention, Bot Transcript Viewer role), and Dataverse SDK row audits.',
      category: 'recommendation',
      branch: 'governance',
      status: 'ga',
      color: '#1e3a5f',
      docsUrl: 'https://learn.microsoft.com/en-us/purview/ai-copilot-studio',
    },
  },
  {
    id: 'StudioAcctWarn',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Dedicated Agent Account\nShared-Memory Warning!',
      description: 'Studio Dedicated Agent Accounts (Frontier / Dec 1 Preview) and Standard maker-auth triggers do NOT run as the human caller. Never persist caller-private PII in shared agent memory or post restricted output into shared Teams channels.',
      category: 'warning',
      branch: 'governance',
      status: 'frontier',
      statusScope: 'Dedicated Agent Accounts Frontier/Preview; Maker triggers GA',
      docsUrl: 'https://learn.microsoft.com/en-us/microsoft-copilot-studio/security-and-governance',
    },
  },
  {
    id: 'DataverseGov',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Dataverse Effective\nPrincipal & CLS Gate',
      description: 'Enforce Authenticate with Microsoft (caller OBO) for RLS, Business Units, and Column-Level Security. Manually add Prompt Columns (GA, unaudited) to Column Security Profiles; Filter-based ABAC is Preview; Link to Fabric strips RLS under System Admin.',
      category: 'outcome',
      branch: 'governance',
      status: 'ga',
      statusScope: 'RLS/CLS GA; Filter-based ABAC Preview',
      docsUrl: 'https://learn.microsoft.com/en-us/power-platform/admin/wp-security-cds',
    },
  },

  // 2. Azure Region, Foundry Governance & VNet Boundary
  {
    id: 'R2',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Azure VNet & Channel\nIngress Requirement?',
      description: 'Governed via Microsoft Foundry governance (formerly Control Plane: resource/quota GA; Manage views, fleet policies & Agent Grid Preview). Check regional PTU vs Global/Data Zone deployment residency.',
      category: 'question',
      branch: 'governance',
    },
  },
  {
    id: 'G3',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Foundry Prompt Agents\nPrivate Link + BYO Storage',
      description: 'Entra RBAC required for agents, Private Link ingress, BYO Cosmos DB/Storage/Key Vault, CMK. Verify individual tool VNet compatibility (Web IQ/Bing egresses public web).',
      category: 'outcome',
      branch: 'governance',
      status: 'ga',
      color: '#1e3a5f',
      docsUrl: 'https://learn.microsoft.com/en-us/azure/foundry/control-plane/overview',
    },
  },
  {
    id: 'G4',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Hosted Agents VNet Egress\nGA (RFC1918 Subnets)',
      description: 'Hosted Agents BYO VNet injection, shared subnet IPs, and egress control are GA (use RFC1918 ranges; CGNAT docs conflict). Private CA trust and Azure Policy egress governance are Public Preview.',
      category: 'outcome',
      branch: 'governance',
      status: 'ga',
      statusScope: 'BYO VNet egress GA; Private CA & Policy egress Preview',
      color: '#1e3a5f',
      docsUrl: 'https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/virtual-networks',
    },
  },
  {
    id: 'PubRouteWarn',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Direct-Publish Caveat:\nPublic Activity Route!',
      description: 'No Private Link exists for inbound M365/Teams Bot Service traffic. Private Foundry projects cannot publish from the portal; they must use v1 REST with enable_m365_public_endpoint: true plus BotServiceRbac or BotServiceTenant.',
      category: 'warning',
      branch: 'governance',
      status: 'ga',
      docsUrl: 'https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/publish-copilot-virtual-network',
    },
  },

  // 3. Self-Hosted Code, Security Operations & Incompatible Exit
  {
    id: 'R3',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Self-Hosted Code or\nSecurity Operations?',
      category: 'question',
      branch: 'governance',
    },
  },
  {
    id: 'G6',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Self-Hosted ACA / AKS +\nAgent Governance Toolkit',
      description: 'M365 Agents SDK, Teams SDK, and Agent Framework inherit host network/RBAC controls. Agent Governance Toolkit (v4.1.0 MIT OSS on GitHub) provides code-level policy middleware with zero Microsoft managed SLA; pin verified package hashes.',
      category: 'outcome',
      branch: 'governance',
      status: 'ga',
      statusScope: 'ACA/AKS & SDKs GA; Agent Governance Toolkit OSS middleware',
      color: '#4c1d95',
      docsUrl: 'https://learn.microsoft.com/en-us/microsoft-365/agents-sdk/configure-authentication-msal',
    },
  },
  {
    id: 'G_SecOps',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Security AI: Perception\n& Codename MDASH',
      description: 'Security Copilot (GA) + Microsoft Perception (GA core; Secure AI agents Private Preview) + Codename MDASH (Preview for eligible orgs). Enforce human-approval gates on automated containment actions.',
      category: 'outcome',
      branch: 'governance',
      status: 'private-preview',
      statusScope: 'Security Copilot & Perception core GA; Secure AI agents Private Preview; MDASH Preview',
      color: '#78350f',
      docsUrl: 'https://learn.microsoft.com/en-us/copilot/security/security-compute-units-capacity',
    },
  },
  {
    id: 'NoPath',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'No Supported Path:\nSplit Hop or Redesign',
      description: 'Block when requirements conflict (e.g., app-only unattended Work IQ access, zero-public-endpoint direct M365 channel publish, or cross-geo telemetry mismatch between Foundry and Agent 365).',
      category: 'warning',
      branch: 'governance',
      color: '#7f1d1d',
    },
  },
];

const edges: Edge<EdgeData>[] = [
  { id: 'e-start-fleet', source: 'Start', target: 'FleetGate', data: { variant: 'default' } },
  { id: 'e-fleet-q1', source: 'FleetGate', target: 'Q1', data: { variant: 'default' } },

  { id: 'e-q1-r1', source: 'Q1', target: 'R1', label: 'M365 / Power Platform', data: { variant: 'default' } },
  { id: 'e-q1-r2', source: 'Q1', target: 'R2', label: 'Azure Foundry + VNet', data: { variant: 'default' } },
  { id: 'e-q1-r3', source: 'Q1', target: 'R3', label: 'Self-hosted / SecOps', data: { variant: 'default' } },
  { id: 'e-q1-nopath', source: 'Q1', target: 'NoPath', label: 'Conflicting constraints', data: { variant: 'blocked' } },

  // M365 & Studio
  { id: 'e-r1-g1', source: 'R1', target: 'G1', label: 'In-place M365 only', data: { variant: 'yes' } },
  { id: 'e-r1-g2', source: 'R1', target: 'G2', label: 'Custom Studio / Dataverse', data: { variant: 'default' } },
  { id: 'e-g2-acct', source: 'G2', target: 'StudioAcctWarn', label: 'Agent / maker identity', data: { variant: 'depends' } },
  { id: 'e-g2-dv', source: 'G2', target: 'DataverseGov', label: 'Caller OBO + RLS/CLS', data: { variant: 'recommended' } },
  { id: 'e-acct-dv', source: 'StudioAcctWarn', target: 'DataverseGov', label: 'Isolate memory & rows', data: { variant: 'default' } },

  // Azure Foundry & VNet
  { id: 'e-r2-g3', source: 'R2', target: 'G3', label: 'API / Private Link only', data: { variant: 'default' } },
  { id: 'e-r2-g4', source: 'R2', target: 'G4', label: 'Hosted container VNet egress', data: { variant: 'default' } },
  { id: 'e-r2-pub', source: 'R2', target: 'PubRouteWarn', label: 'Direct publish to M365/Teams', data: { variant: 'depends' } },
  { id: 'e-pub-nopath', source: 'PubRouteWarn', target: 'NoPath', label: 'Public Activity forbidden', data: { variant: 'blocked' } },

  // Self-Hosted & SecOps
  { id: 'e-r3-g6', source: 'R3', target: 'G6', label: 'Custom container / SDK edge', data: { variant: 'default' } },
  { id: 'e-r3-sec', source: 'R3', target: 'G_SecOps', label: 'SOC / Threat defense', data: { variant: 'default' } },
];

export const governanceFlow: FlowDefinition = {
  title: 'Governance & Compliance',
  description: 'Security, identity, residency, and network isolation paths across Agent 365, Entra Agent ID, Purview, Dataverse, and Foundry VNet.',
  frameworkRef: 'Evaluation Criteria: Criterion 5 (Governance & Security Perimeter)',
  docsSection: '/docs/visual-framework#governance--compliance-path',
  lastValidated: '2026-11-24',
  nodes,
  edges,
};
