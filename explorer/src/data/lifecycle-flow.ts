import type { Node, Edge } from '@xyflow/react';
import type { FlowDefinition, NodeData, EdgeData } from '../types';

const nodes: Node<NodeData>[] = [
  {
    id: 'Start',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Pre-Flight Lifecycle &\nRetirement Gate',
      description: 'Check exact API version, model SKU, deployment type, and operating horizon + migration buffer (not just go-live date).',
      category: 'start',
      branch: 'overview',
    },
  },
  {
    id: 'Q0',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Exact capability maturity\n& lifecycle state?',
      description: 'Never inherit a parent brand GA badge onto a Preview tool wrapper or retiring feature.',
      category: 'question',
      branch: 'lifecycle',
    },
  },

  // 1. GA Path + Model Retirement Policy
  {
    id: 'GA_Path',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'GA Candidate\nCheck Model & API Horizon',
      description: 'Foundry model retirement policy: 18-mo standard notice (AOAI/Microsoft GA), 12-mo partner GA (Anthropic, DeepSeek, Fireworks, Mistral), 6-mo minimum for xAI Grok 4.7+. Provisioned (PTU) requires manual migration; retired inference returns 410 Gone (o3-deep-research retired Nov 19, 2026).',
      category: 'decision',
      branch: 'lifecycle',
      status: 'ga',
      color: '#064e3b',
      docsUrl: 'https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-retirements',
    },
  },
  {
    id: 'GA_Deadline',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Sunset within operating\nhorizon + buffer?',
      description: 'Check active GA sunsets: ACS standalone PSTN onboarding limited Oct 23, 2026 (retires Sept 30, 2028); Classic Foundry Agents v1 & Redis Enterprise retire Mar 31, 2027; Jan 1, 2027 MCA-E prepurchase cutoff.',
      category: 'question',
      branch: 'lifecycle',
      docsUrl: 'https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-retirement-schedule',
    },
  },

  // 2. Public Preview Path
  {
    id: 'Preview_Path',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Public Preview Candidate\nNo SLA; Plan Fallback',
      description: 'Keep Preview on the map with explicit risk owner, bounded blast radius, and a GA fallback (e.g., Foundry IQ 2026-10-01 REST fallback for Preview RemoteTool MCP).',
      category: 'decision',
      branch: 'lifecycle',
      status: 'public-preview',
      color: '#78350f',
    },
  },
  {
    id: 'Preview_Gate',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Not retiring & risk\nowner + fallback signed?',
      description: 'Watch Preview + Retiring traps: Foundry portal Workflows is Preview and retires December 1, 2026; legacy Fabric Ontology retires January 31, 2027.',
      category: 'question',
      branch: 'lifecycle',
    },
  },

  // 3. Frontier / Private Preview Path
  {
    id: 'Frontier_Path',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Frontier / Private Preview\nCheck Tenant Eligibility',
      description: 'Examples: Foundry Autopilot / Copilot Autopilot (Frontier), Copilot Code (Frontier), Managed Foundry -> Dataverse MCP OAuth (Frontier), Web IQ Commerce (Private Preview), Microsoft Perception Secure AI agents (Private Preview).',
      category: 'decision',
      branch: 'lifecycle',
      status: 'frontier',
      color: '#4c1d95',
    },
  },

  // 4. Retiring / Passed Sunset Path
  {
    id: 'Dep_Path',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Retiring or Passed Sunset!\nBlock Net-New Builds',
      description: 'Passed 2026 cutoffs: GitHub Models (July 30), Restricted SharePoint Search (July 31), Assistants API & azure-ai-inference (Aug 26), GitHub Spark (Aug 31), AOAI On Your Data (Oct 14), AI Builder legacy credits (Nov 1), Foundry FabricTool (Nov 6), Dataverse for Teams net-new (Nov 15), o3-deep-research (Nov 19), AutoGen archived (Nov 20). Upcoming: Foundry Workflows (Dec 1, 2026), Classic Agents v1 & Redis Enterprise (Mar 31, 2027).',
      category: 'warning',
      branch: 'lifecycle',
      lifecycle: 'retiring',
      color: '#7f1d1d',
      docsUrl: 'https://learn.microsoft.com/en-us/azure/foundry/how-to/navigate-from-classic',
    },
  },
  {
    id: 'Dep_Successor',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Verified successor &\ncutover plan ready?',
      category: 'question',
      branch: 'lifecycle',
    },
  },

  // Outcomes
  {
    id: 'Proceed_GA',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Proceed: Supported GA\nPin Version & Monitor',
      description: 'Subscribe to Azure Service Health / model retirement alerts and complete security/FinOps gates.',
      category: 'outcome',
      branch: 'lifecycle',
      status: 'ga',
    },
  },
  {
    id: 'Proceed_Preview',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Proceed: Scoped Pilot /\nBounded Preview + Fallback',
      description: 'Isolate behind an interface seam so API breaking changes or pricing updates never require a full rewrite.',
      category: 'outcome',
      branch: 'lifecycle',
      status: 'public-preview',
    },
  },
  {
    id: 'Migrate',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Build on Successor &\nSchedule State Cutover',
      description: 'Target Responses API v2, Agent Framework 1.0, Foundry IQ 2026-10-01 REST, RCD, or Azure Managed Redis before proceeding.',
      category: 'warning',
      branch: 'lifecycle',
      docsUrl: '/Microsoft-AI-Decision-Framework/explorer/?flow=upgrade',
    },
  },
  {
    id: 'Block',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Block Deployment:\nIneligible or No Successor',
      description: 'Do not commit production dates on ineligible Frontier/Private Preview features or retiring APIs without a validated replacement.',
      category: 'warning',
      branch: 'lifecycle',
      color: '#7f1d1d',
    },
  },
];

const edges: Edge<EdgeData>[] = [
  { id: 'e-start-q0', source: 'Start', target: 'Q0', data: { variant: 'default' } },

  { id: 'e-q0-ga', source: 'Q0', target: 'GA_Path', label: 'GA', data: { variant: 'recommended' } },
  { id: 'e-q0-prev', source: 'Q0', target: 'Preview_Path', label: 'Public Preview', data: { variant: 'default' } },
  { id: 'e-q0-front', source: 'Q0', target: 'Frontier_Path', label: 'Frontier / Private Preview', data: { variant: 'depends' } },
  { id: 'e-q0-dep', source: 'Q0', target: 'Dep_Path', label: 'Retiring / Retired', data: { variant: 'blocked' } },

  // GA horizon check (both No and Yes wired!)
  { id: 'e-ga-dl', source: 'GA_Path', target: 'GA_Deadline', data: { variant: 'default' } },
  { id: 'e-gad-no', source: 'GA_Deadline', target: 'Proceed_GA', label: 'No, horizon clear', data: { variant: 'yes' } },
  { id: 'e-gad-yes', source: 'GA_Deadline', target: 'Migrate', label: 'Yes, retires inside horizon', data: { variant: 'no' } },

  // Preview & Frontier gates
  { id: 'e-prev-gate', source: 'Preview_Path', target: 'Preview_Gate', data: { variant: 'default' } },
  { id: 'e-front-gate', source: 'Frontier_Path', target: 'Preview_Gate', label: 'Tenant enrolled?', data: { variant: 'depends' } },
  { id: 'e-pg-yes', source: 'Preview_Gate', target: 'Proceed_Preview', label: 'Yes, bounded + fallback', data: { variant: 'yes' } },
  { id: 'e-pg-ret', source: 'Preview_Gate', target: 'Migrate', label: 'Retiring (e.g., Workflows Dec 1)', data: { variant: 'no' } },
  { id: 'e-pg-block', source: 'Preview_Gate', target: 'Block', label: 'Ineligible / GA-only rule', data: { variant: 'blocked' } },

  // Retiring / Retired path
  { id: 'e-dep-succ', source: 'Dep_Path', target: 'Dep_Successor', data: { variant: 'default' } },
  { id: 'e-ds-yes', source: 'Dep_Successor', target: 'Migrate', label: 'Yes, cutover plan', data: { variant: 'yes' } },
  { id: 'e-ds-no', source: 'Dep_Successor', target: 'Block', label: 'No successor', data: { variant: 'no' } },
];

export const lifecycleFlow: FlowDefinition = {
  title: 'Lifecycle Check',
  description: 'Pre-flight readiness gate separating release maturity from retirement horizons, PR #117 model windows (18/12/6-mo), and 2026-2028 cutoffs.',
  frameworkRef: 'Evaluation Criteria: Lifecycle & Operational Readiness',
  docsSection: '/docs/visual-framework#lifecycle-check',
  lastValidated: '2026-11-24',
  nodes,
  edges,
};
