import type { Node, Edge } from '@xyflow/react';
import type { FlowDefinition, NodeData, EdgeData } from '../types';

const nodes: Node<NodeData>[] = [
  {
    id: 'Start',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Assess Architectural\nLoad & Risk',
      description: 'Authority, reversibility, identity, and state recovery decide complexity, not how many data sources you count.',
      category: 'start',
      branch: 'overview',
    },
  },
  {
    id: 'Q1',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Authority & write\nreversibility?',
      description: 'One irreversible payroll write carries higher architectural complexity than four read-only policy repositories.',
      category: 'question',
      branch: 'complexity',
    },
  },
  {
    id: 'Tier1',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Tier 1: Informational\nRead-Only Grounding',
      description: 'Permission-trimmed Q&A or drafting with user-in-the-loop verification and zero autonomous mutations.',
      category: 'decision',
      branch: 'complexity',
      color: '#064e3b',
    },
  },
  {
    id: 'Q2',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Execution control\npattern?',
      description: 'Distinguish deterministic step-by-step transactions from adaptive multi-step planning or custom sandboxes.',
      category: 'question',
      branch: 'complexity',
    },
  },
  {
    id: 'Tier2',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Tier 2: Transactional\nDeterministic Rules',
      description: 'Known sequence of business steps, explicit approvals, idempotent APIs, or Dataverse Custom APIs.',
      category: 'decision',
      branch: 'complexity',
      color: '#78350f',
    },
  },
  {
    id: 'Tier3',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Tier 3: Adaptive\nMulti-Step Reasoning',
      description: 'Model-directed planning over bounded tools, files, or subagents where steps vary per request.',
      category: 'decision',
      branch: 'complexity',
      color: '#78350f',
    },
  },
  {
    id: 'Tier4',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Tier 4: Code-Owned Loop\n& Custom Recovery',
      description: 'Custom state graphs, crash-resilient checkpoints, VNet-isolated containers, or strict latency/SLO guarantees.',
      category: 'decision',
      branch: 'complexity',
      color: '#7f1d1d',
    },
  },

  // Tier 1 paths
  {
    id: 'T1_Copilot',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Microsoft Copilot,\nDeclarative Agent, or\nFabric Data Agent',
      description: 'Built-in Copilot + Work IQ (GA), Declarative Agent (GA), or read-only Fabric Data Agent (GA, F2+/P1+).',
      category: 'recommendation',
      branch: 'complexity',
      status: 'ga',
      color: '#1e3a5f',
      docsUrl: 'https://learn.microsoft.com/en-us/plugins/agents-overview',
    },
  },

  // Tier 2 paths
  {
    id: 'T2_Choice',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Integration surface?',
      category: 'question',
      branch: 'complexity',
    },
  },
  {
    id: 'T2_Studio',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Studio Standard Harness\n+ Dataverse Custom APIs',
      description: 'Topics, Agent Flows (GA), Power Fx, and synchronous Dataverse plug-ins / Custom APIs (GA) enforcing state invariants.',
      category: 'recommendation',
      branch: 'complexity',
      status: 'ga',
      color: '#1e3a5f',
      docsUrl: 'https://learn.microsoft.com/en-us/microsoft-copilot-studio/harnesses-overview',
    },
  },
  {
    id: 'T2_Logic',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Logic Apps Workflows\nDeterministic GA |\nAgentic Loop Preview',
      description: 'Use standard deterministic Logic Apps (GA) first; add Logic Apps agentic workflows (Consumption Preview; Standard unbadged; Automation/Decision actions Preview) only for bounded judgment steps.',
      category: 'recommendation',
      branch: 'complexity',
      status: 'public-preview',
      statusScope: 'Deterministic GA; Consumption agentic & Decision actions Preview',
      color: '#1e3a5f',
      docsUrl: 'https://learn.microsoft.com/en-us/azure/logic-apps/agent-workflows-concepts',
    },
  },

  // Tier 3 paths
  {
    id: 'T3_Choice',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Managed SaaS vs\nAzure Foundry?',
      category: 'question',
      branch: 'complexity',
    },
  },
  {
    id: 'T3_StudioMCH',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Studio MS Copilot or\nCustomer Conversation\nHarness',
      description: 'Both harnesses are GA: Microsoft Copilot harness for multi-step skills/files/Work IQ; Customer Conversation for voice/chat + sub-agent escalation.',
      category: 'recommendation',
      branch: 'complexity',
      status: 'ga',
      color: '#1e3a5f',
      docsUrl: 'https://learn.microsoft.com/en-us/microsoft-copilot-studio/harnesses-overview',
    },
  },
  {
    id: 'T3_Foundry',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Foundry Ephemeral or\nPrompt Agent (+ Copilot\nHarness Preview)',
      description: 'Ephemeral Agents via direct Responses API (GA, config in Git) or persisted Prompt Agents (GA default; Public Preview on Microsoft Copilot harness in Foundry).',
      category: 'recommendation',
      branch: 'complexity',
      status: 'ga',
      statusScope: 'Ephemeral & Prompt GA; Foundry MS Copilot harness Public Preview',
      color: '#7f1d1d',
      docsUrl: 'https://learn.microsoft.com/en-us/azure/foundry/agents/overview',
    },
  },

  // Tier 4 paths & Retirement Warning
  {
    id: 'RetireWarn',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Do NOT Start on\nFoundry Workflows!\nRetires Dec 1, 2026',
      description: 'Foundry portal visual Workflows retires December 1, 2026. Export existing YAML now and build new orchestrations on Microsoft Agent Framework 1.0, Logic Apps, or A2A.',
      category: 'warning',
      branch: 'complexity',
      status: 'preview',
      lifecycle: 'retiring',
      docsUrl: 'https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/workflow#migration-guide',
    },
  },
  {
    id: 'T4_Code',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Agent Framework 1.0 GA\n+ Foundry Hosted Agents\nor Copilot SDK 2.0 GA',
      description: 'Agent Framework 1.0 (.NET & Python GA; Go Public Preview) + Durable Task Extension (GA). Host Python/C# on Foundry Hosted Agents (GA) or TS/Go/Java/Rust (e.g., Microsoft Copilot SDK 2.0 GA) on ACA/AKS.',
      category: 'recommendation',
      branch: 'complexity',
      status: 'ga',
      statusScope: 'AF .NET/Py, Hosted Py/C# & Copilot SDK 2.0 GA; AF Go Preview',
      color: '#4c1d95',
      docsUrl: 'https://learn.microsoft.com/en-us/agent-framework/overview/',
    },
  },

  // Readiness Evidence Outcomes
  {
    id: 'Gate1',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Readiness Gate: ACL\nAudit & Oversharing Check',
      description: 'Schedule depends on SharePoint RCD / Purview DSPM hygiene and Work IQ licensing, not code volume.',
      category: 'outcome',
      branch: 'complexity',
    },
  },
  {
    id: 'Gate2',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Readiness Gate: OBO Auth,\nIdempotency & Approvals',
      description: 'Commit launch dates only after connector DLP, caller OBO vs maker auth, and duplicate-write guards pass.',
      category: 'outcome',
      branch: 'complexity',
    },
  },
  {
    id: 'Gate3',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Readiness Gate: Multi-Turn\nEvals & Cost Caps',
      description: 'Validate multi-turn eval benchmarks, tool blast-radius pins, and token/credit budgets before rollout.',
      category: 'outcome',
      branch: 'complexity',
    },
  },
  {
    id: 'Gate4',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Readiness Gate: VNet, CI/CD,\nCheckpoints & On-Call',
      description: 'Require replay-safe handlers, OpenTelemetry tracing, VNet egress verification, and rollback ownership.',
      category: 'outcome',
      branch: 'complexity',
    },
  },
];

const edges: Edge<EdgeData>[] = [
  { id: 'e-start-q1', source: 'Start', target: 'Q1', data: { variant: 'default' } },
  { id: 'e-q1-t1', source: 'Q1', target: 'Tier1', label: 'Read-only / assistive', data: { variant: 'recommended' } },
  { id: 'e-q1-q2', source: 'Q1', target: 'Q2', label: 'Mutates state / acts', data: { variant: 'default' } },

  { id: 'e-q2-t2', source: 'Q2', target: 'Tier2', label: 'Fixed rules / steps', data: { variant: 'default' } },
  { id: 'e-q2-t3', source: 'Q2', target: 'Tier3', label: 'Adaptive planning', data: { variant: 'default' } },
  { id: 'e-q2-t4', source: 'Q2', target: 'Tier4', label: 'Custom state / VNet / SLO', data: { variant: 'default' } },

  { id: 'e-t1-cop', source: 'Tier1', target: 'T1_Copilot', data: { variant: 'default' } },
  { id: 'e-t1-g1', source: 'T1_Copilot', target: 'Gate1', data: { variant: 'default' } },

  { id: 'e-t2-ch', source: 'Tier2', target: 'T2_Choice', data: { variant: 'default' } },
  { id: 'e-t2-stud', source: 'T2_Choice', target: 'T2_Studio', label: 'M365 / Dataverse', data: { variant: 'default' } },
  { id: 'e-t2-log', source: 'T2_Choice', target: 'T2_Logic', label: 'Enterprise SaaS / ERP', data: { variant: 'default' } },
  { id: 'e-t2s-g2', source: 'T2_Studio', target: 'Gate2', data: { variant: 'default' } },
  { id: 'e-t2l-g2', source: 'T2_Logic', target: 'Gate2', data: { variant: 'default' } },

  { id: 'e-t3-ch', source: 'Tier3', target: 'T3_Choice', data: { variant: 'default' } },
  { id: 'e-t3-mch', source: 'T3_Choice', target: 'T3_StudioMCH', label: 'Managed Studio SaaS', data: { variant: 'default' } },
  { id: 'e-t3-fnd', source: 'T3_Choice', target: 'T3_Foundry', label: 'Azure models / Git config', data: { variant: 'default' } },
  { id: 'e-t3m-g3', source: 'T3_StudioMCH', target: 'Gate3', data: { variant: 'default' } },
  { id: 'e-t3f-g3', source: 'T3_Foundry', target: 'Gate3', data: { variant: 'default' } },

  { id: 'e-t4-warn', source: 'Tier4', target: 'RetireWarn', label: 'Check retirement', data: { variant: 'blocked' } },
  { id: 'e-t4-code', source: 'Tier4', target: 'T4_Code', label: 'Supported build path', data: { variant: 'recommended' } },
  { id: 'e-warn-code', source: 'RetireWarn', target: 'T4_Code', label: 'Migrate YAML / code', data: { variant: 'default' } },
  { id: 'e-t4c-g4', source: 'T4_Code', target: 'Gate4', data: { variant: 'default' } },
];

export const complexityFlow: FlowDefinition = {
  title: 'Complexity Assessment',
  description: 'Four-tier architectural load evaluation driven by authority, write reversibility, runtime control, and readiness gates.',
  frameworkRef: 'Evaluation Criteria: Criterion 1 (Complexity Assessment)',
  docsSection: '/docs/visual-framework#complexity-assessment-flow',
  lastValidated: '2026-11-24',
  nodes,
  edges,
};
