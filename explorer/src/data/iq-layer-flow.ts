import type { Node, Edge } from '@xyflow/react';
import type { FlowDefinition, NodeData, EdgeData } from '../types';

const nodes: Node<NodeData>[] = [
  {
    id: 'Start',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Microsoft IQ Umbrella\n(GA Nov 17, 2026)',
      description: 'Microsoft IQ unites four standalone context layers (Work IQ, Foundry IQ, Fabric IQ, Web IQ). It is an umbrella, never a fifth layer.',
      category: 'start',
      branch: 'overview',
      docsUrl: 'https://azure.microsoft.com/en-us/blog/introducing-the-new-microsoft-iq-putting-your-organizations-intelligence-to-work-in-every-agent/',
    },
  },
  {
    id: 'Domain',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Which intelligence\ndomain?',
      description: 'Choose by authoritative domain and effective identity contract. Note: Dataverse is NOT a native Foundry IQ knowledge-base source; route operational business records through Work IQ Business Applications or Dataverse APIs/MCP.',
      category: 'question',
      branch: 'iq-layer',
    },
  },

  // Column 1: Foundry IQ
  {
    id: 'FIQ',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Foundry IQ\n(Azure AI Search)',
      description: 'Official Nov 2026 rename of Azure AI Search (*.search.windows.net & SDKs unchanged). Agentic retrieval 2026-10-01 REST is GA (minimal/low/medium, synthesis, citations, indexed SharePoint ACLs). Portal authoring, Foundry RemoteTool + 2026-11-01-preview MCP, Retriever 1 (auto), Remote SharePoint/Work IQ/Fabric sources, and Purview label trimming are Public Preview.',
      category: 'recommendation',
      branch: 'iq-layer',
      status: 'ga',
      statusScope: '2026-10-01 REST GA; Portal, RemoteTool MCP & Retriever 1 Preview',
      color: '#1e3a5f',
      docsUrl: 'https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/what-is-foundry-iq',
    },
  },
  {
    id: 'FIQ_Detail',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: '2026-10-01 REST GA vs\nRemoteTool MCP Preview',
      description: 'Use 2026-10-01 REST retrieve for end-to-end GA; Studio Foundry IQ tool (Preview, max 1) works on Microsoft Copilot & Customer Conversation Chat. Serverless Search tier: Learn Nov 2026 says GA vs Ignite blog Dec 2026.',
      category: 'reference',
      branch: 'iq-layer',
    },
  },
  {
    id: 'License1',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Search Capacity + Retrieval\n& AOAI Planning Tokens',
      description: 'Workload RBAC + x-ms-query-source-authorization user token for ACL trimming.',
      category: 'outcome',
      branch: 'iq-layer',
    },
  },

  // Column 2: Work IQ (+ Business Applications in Work IQ)
  {
    id: 'WIQ',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Work IQ\nM365 + Business Apps GA',
      description: 'Work IQ APIs (Chat, Context, Tools, Workspaces GA), Studio Work IQ (GA, writes ON by default on Microsoft Copilot harness), and Business Applications in Work IQ (GA Nov 18: D365 Sales/Service, Power Apps, Dataverse Ask API /api/iq/v1.0/). Foundry native Work IQ tool, D365 ERP, and Cowork Business Apps remain Preview; MCP retrieve has Ignite GA vs Learn Preview banner conflict.',
      category: 'recommendation',
      branch: 'iq-layer',
      status: 'ga',
      statusScope: 'APIs, Studio & CRM Business Apps GA; Foundry tool, ERP & MCP retrieve Preview',
      color: '#4c1d95',
      docsUrl: 'https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/work-iq/api-overview',
    },
  },
  {
    id: 'WIQ_Detail',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Unified REST, A2A, MCP &\nDataverse Ask API',
      description: 'Delegated Entra / OBO mandatory; app-only SPN is unsupported. Whole-workload scoping in Studio; use Copilot Retrieval API for raw deterministic chunks.',
      category: 'reference',
      branch: 'iq-layer',
    },
  },
  {
    id: 'License2',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Copilot Credits (OBO Only)\nFoundry MCP Needs Seat',
      description: 'Direct Work IQ APIs bill Copilot Credits independent of M365 seat; Foundry Work IQ MCP quickstart requires an M365 Copilot seat per user.',
      category: 'outcome',
      branch: 'iq-layer',
    },
  },

  // Column 3: Fabric IQ
  {
    id: 'FBIQ',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Fabric IQ\nBI/Data Agent GA |\nOntology Preview',
      description: 'Power BI Semantic Models (GA), Fabric Data Agent (GA, read-only) + Direct Data Agent MCP (user or SPN), Fabric IQ MCP Server for Power BI (GA Sept 2026, 6 read-only tools, delegated OBO), Graph (GA; NL2GQL Preview), Operations Agent (GA). Parent Fabric IQ workload, Ontology (old retires Jan 31, 2027), Semantic views, and Foundry FabricIQPreviewTool are Public Preview.',
      category: 'recommendation',
      branch: 'iq-layer',
      status: 'public-preview',
      statusScope: 'Data Agent, Graph & IQ MCP GA; Workload, Ontology & Semantic views Preview',
      color: '#7f1d1d',
      docsUrl: 'https://learn.microsoft.com/en-us/fabric/iq/overview',
    },
  },
  {
    id: 'FBIQ_Detail',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Read-Only Data Agent &\nIQ MCP (Link Strips RLS)',
      description: 'Strictly read-only (use Translytical Task Flows + UDFs GA for writes). Warning: Dataverse Link to Fabric strips Dataverse RLS/FLS under System Admin.',
      category: 'reference',
      branch: 'iq-layer',
    },
  },
  {
    id: 'License3',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Paid Fabric F2+ or P1+\nCapacity Units (CUs)',
      category: 'outcome',
      branch: 'iq-layer',
    },
  },

  // Column 4: Web IQ
  {
    id: 'WEBIQ',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Web IQ\nBroadly GA Nov 17, 2026',
      description: 'Waitlist/Limited Access removed Nov 17, 2026: Web, News, Images, Videos, Auto, Places, and Browse APIs are GA (also powering GA Foundry Responses Web Search tool). Scopes on Auto is Public Preview; Commerce is Private Preview. Note: Foundry IQ web KB source still uses Grounding with Bing outside Azure geo boundaries.',
      category: 'recommendation',
      branch: 'iq-layer',
      status: 'ga',
      statusScope: 'Core & Auto GA; Scopes on Auto Preview; Commerce Private Preview',
      color: '#0e5a6f',
      docsUrl: 'https://blogs.bing.com/webiq/2026/11/web-iq-is-now-broadly-available-build-better-agents-that-keep-up-with-the-world/',
    },
  },
  {
    id: 'WEBIQ_Detail',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'REST, MCP & SDKs\nCommerce Private Preview',
      description: 'Public data boundary only (never tenant ACLs). Keep Foundry IQ Bing-backed web KB egress rule distinct.',
      category: 'reference',
      branch: 'iq-layer',
    },
  },
  {
    id: 'License4',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Paid Azure Subscription\n(Azure Credits Excluded)',
      category: 'outcome',
      branch: 'iq-layer',
    },
  },

  // Multi-Domain & Business Plugins
  {
    id: 'Multi',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Multi-Domain Context &\nBusiness Plugins',
      description: 'Combine any subset of standalone IQ layers, or package reusable cross-layer context, skills, and tools with Microsoft IQ Business Plugins (Frontier).',
      category: 'recommendation',
      branch: 'iq-layer',
      status: 'frontier',
      statusScope: 'Standalone layer composition GA; Business Plugins Frontier',
      color: '#064e3b',
    },
  },
  {
    id: 'Combine',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Reconcile Principal, Egress,\nCitations & Multi-Wallet',
      description: 'Verify caller OBO vs SPN compatibility, geo egress, and stacked meters across every combined IQ layer.',
      category: 'outcome',
      branch: 'iq-layer',
      color: '#064e3b',
    },
  },
];

const edges: Edge<EdgeData>[] = [
  { id: 'e-start', source: 'Start', target: 'Domain', data: { variant: 'default' } },

  // Domain fan-out
  { id: 'e-d-fiq', source: 'Domain', target: 'FIQ', label: 'Enterprise docs & corpora', data: { variant: 'default' } },
  { id: 'e-d-wiq', source: 'Domain', target: 'WIQ', label: 'M365 collab + D365/PP records', data: { variant: 'default' } },
  { id: 'e-d-fbiq', source: 'Domain', target: 'FBIQ', label: 'Analytics, BI & ontology', data: { variant: 'default' } },
  { id: 'e-d-webiq', source: 'Domain', target: 'WEBIQ', label: 'Live public web', data: { variant: 'default' } },
  { id: 'e-d-multi', source: 'Domain', target: 'Multi', label: 'Multiple domains', data: { variant: 'default' } },

  // Multi fans into detail nodes
  { id: 'e-m-fiqd', source: 'Multi', target: 'FIQ_Detail', data: { variant: 'optional' } },
  { id: 'e-m-wiqd', source: 'Multi', target: 'WIQ_Detail', data: { variant: 'optional' } },
  { id: 'e-m-fbiqd', source: 'Multi', target: 'FBIQ_Detail', data: { variant: 'optional' } },
  { id: 'e-m-webiqd', source: 'Multi', target: 'WEBIQ_Detail', data: { variant: 'optional' } },

  // Single-layer columns
  { id: 'e-fiq-detail', source: 'FIQ', target: 'FIQ_Detail', data: { variant: 'default' } },
  { id: 'e-fiqd-lic', source: 'FIQ_Detail', target: 'License1', data: { variant: 'default' } },
  { id: 'e-wiq-detail', source: 'WIQ', target: 'WIQ_Detail', data: { variant: 'default' } },
  { id: 'e-wiqd-lic', source: 'WIQ_Detail', target: 'License2', data: { variant: 'default' } },
  { id: 'e-fbiq-detail', source: 'FBIQ', target: 'FBIQ_Detail', data: { variant: 'default' } },
  { id: 'e-fbiqd-lic', source: 'FBIQ_Detail', target: 'License3', data: { variant: 'default' } },
  { id: 'e-webiq-detail', source: 'WEBIQ', target: 'WEBIQ_Detail', data: { variant: 'default' } },
  { id: 'e-webiqd-lic', source: 'WEBIQ_Detail', target: 'License4', data: { variant: 'default' } },

  // Convergence to boundary check
  { id: 'e-lic1-comb', source: 'License1', target: 'Combine', data: { variant: 'default' } },
  { id: 'e-lic2-comb', source: 'License2', target: 'Combine', data: { variant: 'default' } },
  { id: 'e-lic3-comb', source: 'License3', target: 'Combine', data: { variant: 'default' } },
  { id: 'e-lic4-comb', source: 'License4', target: 'Combine', data: { variant: 'default' } },
];

export const iqLayerFlow: FlowDefinition = {
  title: 'IQ Layer Selection',
  description: 'Domain selection across Microsoft IQ (GA Nov 17, 2026): Foundry IQ, Work IQ (incl. Business Apps), Fabric IQ, Web IQ, and Business Plugins.',
  frameworkRef: 'Microsoft AI Stack: Microsoft IQ (Four Intelligence Layers)',
  docsSection: '/docs/visual-framework#iq-layer-selection',
  lastValidated: '2026-11-24',
  nodes,
  edges,
};
