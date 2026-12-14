import type { Node, Edge } from '@xyflow/react';
import type { FlowDefinition, NodeData, EdgeData } from '../types';

const nodes: Node<NodeData>[] = [
  {
    id: 'Start',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Progressive Enhancement\n& Platform Migrations',
      description: 'Diagnose the measured bottleneck or sunset deadline before moving an agent across harnesses or clouds.',
      category: 'start',
      branch: 'overview',
    },
  },
  {
    id: 'Q1',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Starting baseline?',
      category: 'question',
      branch: 'upgrade',
    },
  },

  // 1. Declarative Agent -> Studio
  {
    id: 'DeclCopy',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'One-Way Copy:\nAgent Builder -> Studio',
      description: 'Copies a declarative agent into Copilot Studio (one-way, leaves original intact) when you outgrow M365 Copilot orchestration and need custom harnesses, triggers, or channels.',
      category: 'recommendation',
      branch: 'upgrade',
      status: 'ga',
      color: '#1e3a5f',
      docsUrl: 'https://learn.microsoft.com/en-us/microsoft-copilot-studio/harnesses-overview',
    },
  },

  // 2. Copilot Studio Progressive Seams & Harness Copy Gate
  {
    id: 'Q2',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Studio bottleneck?',
      description: 'Fix instructions, grounding, or narrow APIs before switching harnesses or rewriting in code.',
      category: 'question',
      branch: 'upgrade',
    },
  },
  {
    id: 'HarnessGate',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'FinOps & Channel Gate!\nForfeits USL Waiver &\nDrops Features',
      description: 'Stop and check before copying Standard -> Microsoft Copilot harness: (1) forfeits M365 Copilot USL zero-rated B2E runtime waiver (bills Copilot Credits for build, preview/test, eval, and run), (2) drops native Azure AI Search knowledge, Power Fx, child agents, custom entities, manual auth, and SharePoint / WhatsApp / Dynamics Contact Center channels, (3) requires full Dataverse (not Dataverse for Teams).',
      category: 'warning',
      branch: 'upgrade',
      docsUrl: 'https://learn.microsoft.com/en-us/microsoft-copilot-studio/upgrade-to-microsoft-copilot-from-standard-harness',
    },
  },
  {
    id: 'HarnessCopy',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'One-Way Copy (Preview):\nStandard -> MS Copilot\nHarness (GA)',
      description: 'Preview copy utility creates a new Microsoft Copilot harness agent + migration report (no in-place transfer, no reverse path). Rewire AI Search via Foundry IQ tool (Preview, max 1 connection) or connector actions.',
      category: 'recommendation',
      branch: 'upgrade',
      status: 'public-preview',
      statusScope: 'Copy utility Preview; target MS Copilot harness GA',
      color: '#1e3a5f',
      docsUrl: 'https://learn.microsoft.com/en-us/microsoft-copilot-studio/upgrade-to-microsoft-copilot-from-standard-harness',
    },
  },
  {
    id: 'PathBYOM',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Extend in Place:\nPrompt BYOM, Dataverse\nAPIs, or MCP',
      description: 'Keep Standard harness: add Dataverse Custom APIs (GA), pinned /api/mcp tools (GA), or AI Builder prompt-level BYOM to Foundry (GA, requires Chat Completions endpoint, excludes GPT-5+, NOT a primary orchestrator swap; bills Copilot Credits + Foundry tokens).',
      category: 'recommendation',
      branch: 'upgrade',
      status: 'ga',
      color: '#064e3b',
      docsUrl: 'https://learn.microsoft.com/en-us/microsoft-copilot-studio/bring-your-own-model-prompts',
    },
  },
  {
    id: 'PathSpecialist',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Delegate Specialist:\nStudio -> Foundry Agent',
      description: 'Public Preview on Standard harness: keep Studio front door and delegate narrow reasoning to a Foundry v2 agent over an Activity endpoint (1-hop limit; test identity, citations, and dual wallets).',
      category: 'recommendation',
      branch: 'upgrade',
      status: 'public-preview',
      color: '#7f1d1d',
      docsUrl: 'https://learn.microsoft.com/en-us/microsoft-copilot-studio/add-agent-foundry-agent',
    },
  },

  // 3. Code & Infrastructure Retirement Migrations
  {
    id: 'Q3',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Legacy code or\nservice stack?',
      category: 'question',
      branch: 'upgrade',
    },
  },
  {
    id: 'MigResponses',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Assistants (Aug 26 Passed)\n& Classic v1 (Mar 31, 2027)\n-> Responses API v2',
      description: 'Use the V1 to V2 migration tool (aka.ms/agent/migrate/tool) to copy v1 definitions and attached file_search/code_interpreter files, and follow the Foundry migration guide to refactor code. Zero server-side Thread/Run history migrates (Threads -> Conversations, Messages -> Items, Runs -> Responses). Classic Azure Functions (-> Remote MCP), Connected Agents (-> A2A), and Deep Research (o3-deep-research retired Nov 19) do not carry over.',
      category: 'warning',
      branch: 'upgrade',
      status: 'ga',
      lifecycle: 'retiring',
      statusScope: 'Assistants sunset passed Aug 26; Classic Agents v1 retires Mar 31, 2027',
      docsUrl: 'https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/migrate',
    },
  },
  {
    id: 'MigAgentFW',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'AutoGen (Archived Nov 20)\n& Foundry Workflows (Dec 1)\n-> Agent Framework 1.0',
      description: 'AutoGen was archived Nov 20, 2026 and Foundry portal Workflows retires Dec 1, 2026. Migrate to Microsoft Agent Framework 1.0 (GA .NET/Python; Go Preview) + Durable Task Extension (GA).',
      category: 'recommendation',
      branch: 'upgrade',
      status: 'ga',
      statusScope: 'Agent Framework .NET/Python GA; Go Preview',
      color: '#4c1d95',
      docsUrl: 'https://learn.microsoft.com/en-us/agent-framework/overview/',
    },
  },
  {
    id: 'MigRedis',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Azure Cache for Redis\n-> Azure Managed Redis GA',
      description: 'Azure Cache for Redis Enterprise/Flash retires March 31, 2027 (Basic/Std/Premium Sept 30, 2028). Migrate vector/state caches to Azure Managed Redis (GA; note Flash Optimized tier lacks vector search).',
      category: 'recommendation',
      branch: 'upgrade',
      status: 'ga',
      color: '#1e3a5f',
      docsUrl: 'https://learn.microsoft.com/en-us/azure/azure-cache-for-redis/retirement-faq',
    },
  },

  // Outcomes
  {
    id: 'OutStudio',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Cutover Verified:\nKeep Source Agent Intact\nUntil Evals Pass',
      category: 'outcome',
      branch: 'upgrade',
    },
  },
  {
    id: 'OutCode',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Modern v2 Runtime:\nResponses API, Agent FW\n& Managed Redis',
      category: 'outcome',
      branch: 'upgrade',
    },
  },
];

const edges: Edge<EdgeData>[] = [
  { id: 'e-start-q1', source: 'Start', target: 'Q1', data: { variant: 'default' } },
  { id: 'e-q1-decl', source: 'Q1', target: 'DeclCopy', label: 'Declarative Agent Builder', data: { variant: 'default' } },
  { id: 'e-q1-studio', source: 'Q1', target: 'Q2', label: 'Copilot Studio Standard', data: { variant: 'default' } },
  { id: 'e-q1-code', source: 'Q1', target: 'Q3', label: 'Foundry / OSS / Azure Cache', data: { variant: 'default' } },

  { id: 'e-decl-q2', source: 'DeclCopy', target: 'OutStudio', data: { variant: 'default' } },

  // Studio branches
  { id: 'e-q2-byom', source: 'Q2', target: 'PathBYOM', label: 'Prompt model or Dataverse API', data: { variant: 'recommended' } },
  { id: 'e-q2-spec', source: 'Q2', target: 'PathSpecialist', label: 'Specialist Azure reasoning', data: { variant: 'default' } },
  { id: 'e-q2-hgate', source: 'Q2', target: 'HarnessGate', label: 'Adaptive skills / file sandbox', data: { variant: 'depends' } },
  { id: 'e-hgate-copy', source: 'HarnessGate', target: 'HarnessCopy', label: 'Budget & channels approved', data: { variant: 'yes' } },
  { id: 'e-hgate-stay', source: 'HarnessGate', target: 'PathBYOM', label: 'Need USL waiver / WhatsApp / SP', data: { variant: 'no' } },

  { id: 'e-byom-out', source: 'PathBYOM', target: 'OutStudio', data: { variant: 'default' } },
  { id: 'e-spec-out', source: 'PathSpecialist', target: 'OutStudio', data: { variant: 'default' } },
  { id: 'e-hcopy-out', source: 'HarnessCopy', target: 'OutStudio', data: { variant: 'default' } },

  // Code & Infra Migrations
  { id: 'e-q3-resp', source: 'Q3', target: 'MigResponses', label: 'Assistants / Classic Agents v1', data: { variant: 'default' } },
  { id: 'e-q3-af', source: 'Q3', target: 'MigAgentFW', label: 'AutoGen / SK / Foundry Workflows', data: { variant: 'default' } },
  { id: 'e-q3-redis', source: 'Q3', target: 'MigRedis', label: 'Azure Cache for Redis', data: { variant: 'default' } },

  { id: 'e-resp-out', source: 'MigResponses', target: 'OutCode', data: { variant: 'default' } },
  { id: 'e-af-out', source: 'MigAgentFW', target: 'OutCode', data: { variant: 'default' } },
  { id: 'e-red-out', source: 'MigRedis', target: 'OutCode', data: { variant: 'default' } },
];

export const upgradeFlow: FlowDefinition = {
  title: 'Upgrade Paths',
  description: 'One-way harness copy gates, low-code-to-pro-code seams, Responses API v2 migration, Agent Framework 1.0, and Azure Managed Redis.',
  frameworkRef: 'Implementation Patterns: Pattern 6 & Pattern 11',
  docsSection: '/docs/visual-framework#upgrade-paths',
  lastValidated: '2026-11-24',
  nodes,
  edges,
};
