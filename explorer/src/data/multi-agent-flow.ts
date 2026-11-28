import type { Node, Edge } from '@xyflow/react';
import type { FlowDefinition, NodeData, EdgeData } from '../types';

const nodes: Node<NodeData>[] = [
  {
    id: 'Start',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Need Multi-Agent\nCoordination?',
      description: 'Default to one agent + tools until separate ownership, security boundaries, or measured quality gains justify splitting.',
      category: 'start',
      branch: 'overview',
    },
  },
  {
    id: 'IsMulti',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Separate principals, owners,\nor specialist runtimes?',
      description: 'Note: M365 Agents SDK and Teams SDK are channel/Activity adapters, NOT multi-agent orchestrators.',
      category: 'question',
      branch: 'multi-agent',
    },
  },
  {
    id: 'SingleExit',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Keep Single Agent or\nEvent-Driven Lane',
      description: 'Avoid the AI Podcast Problem: use one agent with well-scoped tools, or trigger a single invocation from an event.',
      category: 'decision',
      branch: 'multi-agent',
      color: '#4c1d95',
    },
  },
  {
    id: 'Q1',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Coordination topology?',
      category: 'question',
      branch: 'multi-agent',
    },
  },

  // 1. Connected Agents & A2A Handoffs
  {
    id: 'Connected',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Connected Specialists\n& A2A Delegation',
      description: 'Direct handoff or sub-agent invocation; a handoff is NOT deterministic state-graph orchestration.',
      category: 'decision',
      branch: 'multi-agent',
      color: '#064e3b',
    },
  },
  {
    id: 'C_Platform',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Primary caller\nharness?',
      category: 'question',
      branch: 'multi-agent',
    },
  },
  {
    id: 'C_Studio',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Studio Child & Connected\nAgents (1-Hop Limit)',
      description: 'Standard inline child agents & Standard A2A (GA April 2026). Studio -> Foundry connected agent (Preview on Standard, requires Activity endpoint), Studio -> Fabric connected-agent route (Preview; Fabric IQ Data MCP tool is GA), and Microsoft Copilot harness external A2A / MCP-A2A publication (Preview; no cross-harness Studio bridge).',
      category: 'recommendation',
      branch: 'multi-agent',
      status: 'ga',
      statusScope: 'Standard A2A & child agents GA; Foundry/Fabric links & MS Copilot harness A2A Preview',
      color: '#1e3a5f',
      docsUrl: 'https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-add-other-agents',
    },
  },
  {
    id: 'C_CustConv',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Studio Customer\nConversation Sub-Agents',
      description: 'GA harness (Nov 18 per VP Jason Moore; changelog Preview) routing customer voice/chat across specialist sub-agents with context handoff to live human agents (Contact Center Intelligence Public Preview).',
      category: 'recommendation',
      branch: 'multi-agent',
      status: 'ga',
      statusScope: 'Harness & sub-agents GA; Contact Center Intelligence Preview',
      color: '#1e3a5f',
      docsUrl: 'https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/overview-customer-conversation',
    },
  },
  {
    id: 'C_Foundry',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Foundry A2A v1.0 GA\nPrompt vs Hosted Limits',
      description: 'Classic Connected Agents dropped in v2. Prompt Agent inbound & outbound A2A v1.0 is GA (v0.3 Preview, default if version header omitted). Hosted Agents A2A supports single-turn SendMessage only with no async task polling (Learn v1.0 GA vs Nov 18 tools blog Public Preview coming soon; verify region).',
      category: 'recommendation',
      branch: 'multi-agent',
      status: 'ga',
      statusScope: 'Prompt A2A v1.0 GA (v0.3 Preview); Hosted A2A single-turn only',
      color: '#7f1d1d',
      docsUrl: 'https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/enable-agent-to-agent-endpoint',
    },
  },

  // 2. Deterministic & Graph Multi-Agent Workflows
  {
    id: 'Workflows',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Explicit Workflow Graph\n& State Checkpoints',
      category: 'decision',
      branch: 'multi-agent',
      color: '#78350f',
    },
  },
  {
    id: 'WF_Retire',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Foundry Workflows\nRetires Dec 1, 2026!',
      description: 'Portal visual designer and in-portal execution end December 1, 2026. Export YAML now; migrate to Microsoft Agent Framework (YAML reusable as Hosted Agent), Azure Logic Apps, or A2A.',
      category: 'warning',
      branch: 'multi-agent',
      status: 'preview',
      lifecycle: 'retiring',
      docsUrl: 'https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/workflow#migration-guide',
    },
  },
  {
    id: 'W_Framework',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Code Orchestration\nEngine?',
      category: 'question',
      branch: 'multi-agent',
    },
  },
  {
    id: 'W_AgentFW',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Agent Framework 1.0 GA\n+ Durable Task Ext GA',
      description: 'Direct successor to Semantic Kernel and archived AutoGen (Nov 20, 2026). Python & .NET GA (Go Public Preview); Sequential, Concurrent, Handoff, Group Chat, Magentic + Durable Task Extension GA for crash-resilient state.',
      category: 'recommendation',
      branch: 'multi-agent',
      status: 'ga',
      statusScope: '.NET, Python & Durable Task GA; Go Public Preview',
      color: '#4c1d95',
      docsUrl: 'https://learn.microsoft.com/en-us/agent-framework/overview/',
    },
  },
  {
    id: 'W_SK',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Semantic Kernel (Existing)\nAutoGen Archived Nov 20',
      description: 'Semantic Kernel has no announced sunset date, while AutoGen was archived November 20, 2026. Start all net-new Microsoft code orchestrations on Agent Framework 1.0.',
      category: 'recommendation',
      branch: 'multi-agent',
      status: 'ga',
      color: '#4c1d95',
      docsUrl: 'https://learn.microsoft.com/en-us/semantic-kernel/frameworks/agent/',
    },
  },
  {
    id: 'W_LangGraph',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'LangGraph State Graphs\nSelf-Hosted or Hosted Py',
      description: 'Third-party Python/JS state-machine orchestration; Python graphs can run on Foundry Hosted Agents (GA) or ACA/AKS.',
      category: 'recommendation',
      branch: 'multi-agent',
      color: '#78350f',
    },
  },

  // 3. Single-Agent Event-Driven Lane
  {
    id: 'E_Type',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Single-invocation\nevent source?',
      category: 'question',
      branch: 'multi-agent',
    },
  },
  {
    id: 'E_Logic',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Logic Apps Connector\nTrigger -> Single Agent',
      description: 'Deterministic workflow trigger or Consumption agentic loop (Preview). Triggers one bounded run, not a multi-agent mesh.',
      category: 'recommendation',
      branch: 'multi-agent',
      status: 'public-preview',
      statusScope: 'Standard deterministic GA; Consumption agentic Preview',
      color: '#1e3a5f',
      docsUrl: 'https://learn.microsoft.com/en-us/azure/logic-apps/agent-workflows-concepts',
    },
  },
  {
    id: 'E_Functions',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Event Grid / Functions\n-> Foundry Responses API',
      description: 'GA serverless event intake invoking Foundry Responses/Agents v2 (note: classic in-agent Azure Functions tool was dropped in v2; expose tools via Remote MCP instead).',
      category: 'recommendation',
      branch: 'multi-agent',
      status: 'ga',
      color: '#1e3a5f',
      docsUrl: 'https://learn.microsoft.com/en-us/azure/foundry/agents/overview',
    },
  },

  // Outcomes
  {
    id: 'Out_Mesh',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Validated A2A / Sub-Agent\nProtocol, Hop & Auth',
      description: 'Verify A2A version header (v1.0), 1-hop limits, caller identity forwarding, and dual-wallet billing.',
      category: 'outcome',
      branch: 'multi-agent',
    },
  },
  {
    id: 'Out_Graph',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Durable Checkpointed\nWorkflow Host',
      description: 'Deploy on Foundry Hosted Agents (Python/C#) or ACA/AKS with idempotent tool writes and OpenTelemetry.',
      category: 'outcome',
      branch: 'multi-agent',
    },
  },
  {
    id: 'Out_Single',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Bounded Single-Agent\nEvent Consumer',
      description: 'Enforce dead-letter queues, deduplication keys, and explicit service/maker identity guards.',
      category: 'outcome',
      branch: 'multi-agent',
    },
  },
];

const edges: Edge<EdgeData>[] = [
  { id: 'e-start-multi', source: 'Start', target: 'IsMulti', data: { variant: 'default' } },
  { id: 'e-multi-no', source: 'IsMulti', target: 'SingleExit', label: 'No, single agent fits', data: { variant: 'no' } },
  { id: 'e-multi-yes', source: 'IsMulti', target: 'Q1', label: 'Yes, justified split', data: { variant: 'yes' } },

  // Single-agent event lane
  { id: 'e-single-etype', source: 'SingleExit', target: 'E_Type', label: 'Event-triggered?', data: { variant: 'default' } },
  { id: 'e-et-logic', source: 'E_Type', target: 'E_Logic', label: 'SaaS / ERP connectors', data: { variant: 'default' } },
  { id: 'e-et-func', source: 'E_Type', target: 'E_Functions', label: 'Azure events / queues', data: { variant: 'default' } },
  { id: 'e-el-out', source: 'E_Logic', target: 'Out_Single', data: { variant: 'default' } },
  { id: 'e-ef-out', source: 'E_Functions', target: 'Out_Single', data: { variant: 'default' } },

  // Multi-agent pattern split
  { id: 'e-q1-conn', source: 'Q1', target: 'Connected', label: 'Dynamic delegation / A2A', data: { variant: 'default' } },
  { id: 'e-q1-work', source: 'Q1', target: 'Workflows', label: 'Sequential / parallel / Magentic', data: { variant: 'default' } },

  // Connected / A2A
  { id: 'e-conn-plat', source: 'Connected', target: 'C_Platform', data: { variant: 'default' } },
  { id: 'e-cp-studio', source: 'C_Platform', target: 'C_Studio', label: 'Studio B2E / Standard / MCH', data: { variant: 'default' } },
  { id: 'e-cp-cust', source: 'C_Platform', target: 'C_CustConv', label: 'Customer voice / chat', data: { variant: 'default' } },
  { id: 'e-cp-foundry', source: 'C_Platform', target: 'C_Foundry', label: 'Foundry A2A v1.0', data: { variant: 'default' } },
  { id: 'e-cs-out', source: 'C_Studio', target: 'Out_Mesh', data: { variant: 'default' } },
  { id: 'e-cc-out', source: 'C_CustConv', target: 'Out_Mesh', data: { variant: 'default' } },
  { id: 'e-cf-out', source: 'C_Foundry', target: 'Out_Mesh', data: { variant: 'default' } },

  // Workflow Orchestration + Dec 1 Retirement Gate
  { id: 'e-work-retire', source: 'Workflows', target: 'WF_Retire', label: 'Portal visual workflow?', data: { variant: 'blocked' } },
  { id: 'e-work-fw', source: 'Workflows', target: 'W_Framework', label: 'Code state graph', data: { variant: 'recommended' } },
  { id: 'e-retire-fw', source: 'WF_Retire', target: 'W_Framework', label: 'Export YAML -> code', data: { variant: 'default' } },
  { id: 'e-retire-logic', source: 'WF_Retire', target: 'E_Logic', label: 'Keep visual designer', data: { variant: 'default' } },

  { id: 'e-wf-af', source: 'W_Framework', target: 'W_AgentFW', label: 'Microsoft greenfield', data: { variant: 'recommended' } },
  { id: 'e-wf-sk', source: 'W_Framework', target: 'W_SK', label: 'Legacy SK / AutoGen', data: { variant: 'default' } },
  { id: 'e-wf-lg', source: 'W_Framework', target: 'W_LangGraph', label: 'Third-party OSS', data: { variant: 'default' } },

  { id: 'e-waf-out', source: 'W_AgentFW', target: 'Out_Graph', data: { variant: 'default' } },
  { id: 'e-wsk-out', source: 'W_SK', target: 'Out_Graph', data: { variant: 'default' } },
  { id: 'e-wlg-out', source: 'W_LangGraph', target: 'Out_Graph', data: { variant: 'default' } },
];

export const multiAgentFlow: FlowDefinition = {
  title: 'Multi-Agent Orchestration',
  description: 'Multi-agent coordination across Agent Framework 1.0, Durable Task Extension, A2A v1.0, Studio harnesses, and the Dec 1 2026 Foundry Workflows sunset.',
  frameworkRef: 'Quick Reference: Orchestration Complexity & Evaluation Criteria',
  docsSection: '/docs/visual-framework#multi-agent-orchestration',
  lastValidated: '2026-11-24',
  nodes,
  edges,
};
