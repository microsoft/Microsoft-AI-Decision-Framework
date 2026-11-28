import type { Node, Edge } from '@xyflow/react';
import type { FlowDefinition, NodeData, EdgeData } from '../types';

const DOCS = '/Microsoft-AI-Decision-Framework/docs';

const nodes: Node<NodeData>[] = [
  {
    id: 'Start',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Shortcut: Who Owns\nthe Delivery?',
      description: 'Use persona as a shortcut only after confirming the outcome. Warning: authoring surface does NOT determine the billing wallet.',
      category: 'start',
      branch: 'overview',
      docsUrl: `${DOCS}/decision-framework`,
    },
  },
  {
    id: 'P1',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Primary team role?',
      description: 'P1 is a node ID, not a 1P/3P taxonomy. Microsoft Agent Registry uses four publisher types: Microsoft agents, External partner-built, Published by your org, and Shared by creator.',
      category: 'question',
      branch: 'persona',
      docsUrl: 'https://learn.microsoft.com/en-us/microsoft-agent-365/admin/agent-registry-overview',
    },
  },

  // End User
  {
    id: 'User',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Microsoft Copilot\nChat, Office & Cowork',
      description: 'Check eligible Copilot Chat, M365 Copilot USL work grounding, Office in Copilot (GA), Cowork (GA), and approved Agent Registry plugins before requesting a build.',
      category: 'recommendation',
      branch: 'persona',
      status: 'ga',
      statusScope: 'Chat, Office & Cowork GA; Code & Autopilot Frontier',
      color: '#064e3b',
      docsUrl: 'https://learn.microsoft.com/en-us/copilot/plan/copilot-overview',
    },
  },

  // Business Maker & Fusion Team
  {
    id: 'Maker',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Maker scope &\nUX surface?',
      description: 'Choose between declarative configuration, managed Studio harnesses, or a governed Dataverse / CMR workbench.',
      category: 'question',
      branch: 'persona',
    },
  },
  {
    id: 'MakerDecl',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Declarative Agent\nAgent Builder',
      description: 'Configure instructions, SharePoint/Work IQ grounding, and approved actions inside Microsoft Copilot without managing orchestration.',
      category: 'recommendation',
      branch: 'persona',
      status: 'ga',
      color: '#1e3a5f',
      docsUrl: 'https://learn.microsoft.com/en-us/plugins/agents-overview',
    },
  },
  {
    id: 'MakerStudio',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Copilot Studio Harnesses\nStandard | MS Copilot |\nCustomer Conversation',
      description: 'All three core Studio harnesses are GA. Makers still own environment DLP, connector auth, and ALM. Note: Microsoft Copilot harness bills Copilot Credits even for USL holders.',
      category: 'recommendation',
      branch: 'persona',
      status: 'ga',
      color: '#1e3a5f',
      docsUrl: 'https://learn.microsoft.com/en-us/microsoft-copilot-studio/harnesses-overview',
    },
  },
  {
    id: 'MakerApp',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Plans in Power Apps,\nCode Apps & CMR Apps',
      description: 'Plans in Power Apps (GA), Power Apps Code Apps (GA), Model-Driven App Agent Feed (Preview), and Apps in Studio/Cowork on CMR (announced GA rolling out Nov 2026; Learn pages still badge Studio Apps Preview & Cowork App Builder Frontier; CMR Fabric storage Frontier Preview).',
      category: 'recommendation',
      branch: 'persona',
      status: 'ga',
      statusScope: 'CMR host, Plans & Code Apps GA; Studio/Cowork Apps rolling out; Agent Feed Preview',
      color: '#064e3b',
      docsUrl: 'https://learn.microsoft.com/en-us/microsoft-365/copilot-managed-runtime/overview',
    },
  },

  // Developer
  {
    id: 'Dev',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Engineering problem\nshape?',
      description: 'Choose by runtime ownership, channel contract, and surface rather than developer seniority.',
      category: 'question',
      branch: 'persona',
    },
  },
  {
    id: 'DevEdge',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Teams SDK vs\nM365 Agents SDK',
      description: 'Teams SDK (GA TS/C#/Python) for Teams meetings, tabs, and group chats; M365 Agents SDK (GA C#/JS/Python) for multichannel Activity and OBO routing. Composable together; neither is an orchestrator.',
      category: 'recommendation',
      branch: 'persona',
      status: 'ga',
      color: '#4c1d95',
      docsUrl: 'https://learn.microsoft.com/en-us/microsoft-365/agents-sdk/agents-sdk-overview',
    },
  },
  {
    id: 'DevAzure',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Microsoft Foundry Agents\nPrompt, Ephemeral, Hosted',
      description: 'Prompt/Voice Agents (GA), Ephemeral Responses API (GA), Hosted Agents (GA Python & C# only), or Prompt on Microsoft Copilot harness (Public Preview).',
      category: 'recommendation',
      branch: 'persona',
      status: 'ga',
      statusScope: 'Prompt, Ephemeral & Hosted GA; Copilot harness in Foundry Preview',
      color: '#7f1d1d',
      docsUrl: 'https://learn.microsoft.com/en-us/azure/foundry/agents/overview',
    },
  },
  {
    id: 'DevOrch',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Microsoft Agent\nFramework 1.0',
      description: 'GA in Python and C#/.NET (Go Public Preview) + Durable Task Extension (GA). Direct successor to Semantic Kernel and archived AutoGen.',
      category: 'recommendation',
      branch: 'persona',
      status: 'ga',
      statusScope: 'Python, .NET & Durable Extension GA; Go Public Preview',
      color: '#4c1d95',
      docsUrl: 'https://learn.microsoft.com/en-us/agent-framework/overview/',
    },
  },
  {
    id: 'DevFusion',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Pro-Code CLI Bridges\n@microsoft/cmr-cli & msagent',
      description: 'CMR 4 creation paths include @microsoft/cmr-cli / @microsoft/cmr-apps SDK (GA) and Copilot Code (Frontier). Local Studio agent/workflow CLI (msagent) and Cowork/Code-to-Studio authoring are Public Preview; CMR Code Agents are Early-Access Preview.',
      category: 'recommendation',
      branch: 'persona',
      status: 'public-preview',
      statusScope: 'cmr-cli GA; msagent CLI Preview; Copilot Code Frontier; CMR Code Agents Early-Access',
      color: '#4c1d95',
      docsUrl: 'https://learn.microsoft.com/en-us/microsoft-365/copilot-managed-runtime/developer/apps/',
    },
  },
  {
    id: 'DevAGUI',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'AG-UI Streaming Protocol\n+ Web/Mobile Frontend',
      description: 'Optional SSE UI protocol for shared state and human-in-the-loop approvals. Served natively by Foundry Hosted Agents (Invocations SSE); Agent Framework .NET package remains prerelease Preview.',
      category: 'recommendation',
      branch: 'persona',
      status: 'public-preview',
      color: '#4c1d95',
      docsUrl: 'https://learn.microsoft.com/en-us/agent-framework/integrations/by-component/ui/ag-ui/',
    },
  },

  // Developer Codebase Loop (Bucket 3)
  {
    id: 'DevLoop',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'AI for Your Codebase:\nWhich loop rung?',
      description: 'Bucket 3 (parallel to AI for You and AI as a Product): escalate from inner-loop IDE assist to cloud sandboxes, custom specialists, or embedding the SDK.',
      category: 'question',
      branch: 'persona',
    },
  },
  {
    id: 'DevIDE',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'GitHub Copilot Agent Mode\nin VS Code / Visual Studio',
      description: 'Synchronous inner-loop coding, refactoring, and terminal tool execution inside the IDE.',
      category: 'recommendation',
      branch: 'persona',
      status: 'ga',
      color: '#4c1d95',
      docsUrl: 'https://code.visualstudio.com/docs/agents/overview',
    },
  },
  {
    id: 'DevCloud',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Copilot in the Cloud\n& Azure Repos PR Review',
      description: 'GA cloud sandboxes (Oct 28, paid plans only, not Copilot Free) + GA Azure Repos PR code review + GA Agentic Autofix (Code Security AI Credits). Produces candidate PRs for human review; Copilot Evals is Public Preview.',
      category: 'recommendation',
      branch: 'persona',
      status: 'ga',
      statusScope: 'Cloud sandboxes, Azure Repos review & Agentic Autofix GA; Copilot Evals Preview',
      color: '#4c1d95',
      docsUrl: 'https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-on-github',
    },
  },
  {
    id: 'DevCustom',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Custom Agents &\nAGENTS.md Instructions',
      description: 'Custom agents (.md + YAML) are GA in cloud agent, VS Code, and Visual Studio (Public Preview in JetBrains, Eclipse, Xcode). AGENTS.md support varies by client.',
      category: 'recommendation',
      branch: 'persona',
      status: 'ga',
      statusScope: 'VS Code/VS/Cloud GA; JetBrains/Eclipse/Xcode Public Preview',
      color: '#4c1d95',
      docsUrl: 'https://docs.github.com/en/copilot/concepts/agents/cloud-agent/about-custom-agents',
    },
  },
  {
    id: 'DevGHSDK',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Microsoft Copilot SDK 2.0\nRust Multi-Session Core',
      description: 'Renamed from GitHub Copilot SDK (https://github.com/microsoft/copilot-sdk, 2.0 GA). Rebuilt in Rust for in-process or shared multi-session hosting (mode: "empty"), 6 bindings (Python, TS, Go, .NET, Java, Rust). Foundry Hosted Agents supports Python & C# only; self-host TS/Go/Java/Rust on ACA/AKS.',
      category: 'recommendation',
      branch: 'persona',
      status: 'ga',
      statusScope: 'SDK 2.0 GA (6 languages); Foundry Hosted Agents Python/C# only',
      color: '#78350f',
      docsUrl: 'https://github.com/microsoft/copilot-sdk',
    },
  },

  // Data Scientist / Analyst
  {
    id: 'DS',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Analytics semantics or\ncustom model engineering?',
      category: 'question',
      branch: 'persona',
    },
  },
  {
    id: 'DSFabric',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Fabric Data Agents\n& Semantic Models',
      description: 'Fabric Data Agents are GA (strictly read-only, paid F2+ or P1+ required) alongside Power BI Direct Lake semantic models (GA). Fabric IQ Ontology & Semantic views are Public Preview.',
      category: 'recommendation',
      branch: 'persona',
      status: 'ga',
      statusScope: 'Data Agents & Semantic Models GA; Fabric IQ Ontology Preview',
      color: '#78350f',
      docsUrl: 'https://learn.microsoft.com/en-us/fabric/data-science/concept-data-agent',
    },
  },
  {
    id: 'DSFoundry',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Microsoft Foundry\nModels, Evals & Fine-Tuning',
      description: 'Model catalog selection, multi-turn evaluations & core Agent Optimizer (GA; Insights-to-Optimizer Preview), and fine-tuning.',
      category: 'recommendation',
      branch: 'persona',
      status: 'ga',
      statusScope: 'Core Evals & Optimizer GA; Insights-to-Optimizer Preview',
      color: '#7f1d1d',
      docsUrl: 'https://learn.microsoft.com/en-us/azure/foundry/what-is-foundry',
    },
  },

  // Integration Specialist
  {
    id: 'IntSpec',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Deterministic Flow First,\nThen Logic Apps Agent Loop',
      description: 'Use standard Logic Apps or Power Automate when rules are fixed. Escalate to Logic Apps agentic workflows (Consumption Preview; Standard unbadged; Automation & Decision actions Preview) only for bounded judgment steps.',
      category: 'recommendation',
      branch: 'persona',
      status: 'public-preview',
      statusScope: 'Standard deterministic GA; Consumption agentic & Decision actions Preview',
      color: '#1e3a5f',
      docsUrl: 'https://learn.microsoft.com/en-us/azure/logic-apps/agent-workflows-concepts',
    },
  },

  // Cross-Cutting Wallet Rule & Outcomes
  {
    id: 'WalletGate',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Authoring Surface !=\nBilling Wallet Check',
      description: 'Kill the Authoring Illusion: msagent CLI bills Copilot Credits; @microsoft/cmr-cli requires Power Apps Premium or CMR Copilot Credits; Studio BYOM bills Copilot Credits + Foundry tokens; Copilot SDK 2.0 BYOK bills Azure Foundry + compute.',
      category: 'warning',
      branch: 'persona',
      docsUrl: '/Microsoft-AI-Decision-Framework/explorer/?flow=budget',
    },
  },
  {
    id: 'UserEnd',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Enable / Adopt Copilot\nor Request Extension',
      category: 'outcome',
      branch: 'persona',
    },
  },
  {
    id: 'MakerEnd',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Governed Studio, Declarative,\nor Power Platform Delivery',
      category: 'outcome',
      branch: 'persona',
    },
  },
  {
    id: 'DevEnd',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Code-Owned Engine, Edge,\nor Fusion Artifact',
      category: 'outcome',
      branch: 'persona',
    },
  },
  {
    id: 'CodebaseEnd',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Candidate PRs or Embedded\nCopilot SDK 2.0 Runtime',
      category: 'outcome',
      branch: 'persona',
    },
  },
  {
    id: 'DataIntEnd',
    position: { x: 0, y: 0 },
    type: 'decision',
    data: {
      label: 'Governed Analytics, Model\nEval, or Integration Pipeline',
      category: 'outcome',
      branch: 'persona',
    },
  },
];

const edges: Edge<EdgeData>[] = [
  { id: 'e-start', source: 'Start', target: 'P1', data: { variant: 'default' } },
  { id: 'e-p1-user', source: 'P1', target: 'User', label: 'Business user', data: { variant: 'default' } },
  { id: 'e-p1-maker', source: 'P1', target: 'Maker', label: 'Maker / fusion team', data: { variant: 'default' } },
  { id: 'e-p1-dev', source: 'P1', target: 'Dev', label: 'Application engineer', data: { variant: 'default' } },
  { id: 'e-p1-ds', source: 'P1', target: 'DS', label: 'Data / AI specialist', data: { variant: 'default' } },
  { id: 'e-p1-int', source: 'P1', target: 'IntSpec', label: 'Integration architect', data: { variant: 'default' } },

  // Maker branches
  { id: 'e-maker-decl', source: 'Maker', target: 'MakerDecl', label: 'Scoped M365 assistant', data: { variant: 'default' } },
  { id: 'e-maker-studio', source: 'Maker', target: 'MakerStudio', label: 'Custom harness / workflow', data: { variant: 'default' } },
  { id: 'e-maker-app', source: 'Maker', target: 'MakerApp', label: 'LOB app / workbench', data: { variant: 'default' } },

  // Developer branches
  { id: 'e-dev-edge', source: 'Dev', target: 'DevEdge', label: 'Teams / multichannel edge', data: { variant: 'default' } },
  { id: 'e-dev-azure', source: 'Dev', target: 'DevAzure', label: 'Managed Foundry runtime', data: { variant: 'default' } },
  { id: 'e-dev-orch', source: 'Dev', target: 'DevOrch', label: 'Code-owned orchestration', data: { variant: 'default' } },
  { id: 'e-dev-fusion', source: 'Dev', target: 'DevFusion', label: 'CMR / Studio CLI fusion', data: { variant: 'default' } },
  { id: 'e-dev-agui', source: 'Dev', target: 'DevAGUI', label: 'Interactive web SSE UI', data: { variant: 'default' } },
  { id: 'e-dev-loop', source: 'Dev', target: 'DevLoop', label: 'My own codebase', data: { variant: 'default' } },

  // Codebase loop branches
  { id: 'e-loop-ide', source: 'DevLoop', target: 'DevIDE', label: 'Inner-loop editor', data: { variant: 'default' } },
  { id: 'e-loop-cloud', source: 'DevLoop', target: 'DevCloud', label: 'Delegate issue / PR review', data: { variant: 'default' } },
  { id: 'e-loop-custom', source: 'DevLoop', target: 'DevCustom', label: 'Repo-scoped specialist', data: { variant: 'default' } },
  { id: 'e-loop-sdk', source: 'DevLoop', target: 'DevGHSDK', label: 'Embed harness in app', data: { variant: 'default' } },

  // Data specialist branches
  { id: 'e-ds-bi', source: 'DS', target: 'DSFabric', label: 'Governed BI / analytics', data: { variant: 'default' } },
  { id: 'e-ds-ml', source: 'DS', target: 'DSFoundry', label: 'Model evals / fine-tuning', data: { variant: 'default' } },

  // Wallet check & Outcomes
  { id: 'e-user-end', source: 'User', target: 'UserEnd', data: { variant: 'recommended' } },

  { id: 'e-mdecl-wg', source: 'MakerDecl', target: 'WalletGate', data: { variant: 'default' } },
  { id: 'e-mstud-wg', source: 'MakerStudio', target: 'WalletGate', data: { variant: 'default' } },
  { id: 'e-mapp-wg', source: 'MakerApp', target: 'WalletGate', data: { variant: 'default' } },
  { id: 'e-dfus-wg', source: 'DevFusion', target: 'WalletGate', data: { variant: 'default' } },
  { id: 'e-dghsdk-wg', source: 'DevGHSDK', target: 'WalletGate', data: { variant: 'default' } },

  { id: 'e-wg-makerend', source: 'WalletGate', target: 'MakerEnd', label: 'Managed / LOB wallet', data: { variant: 'default' } },
  { id: 'e-wg-devend', source: 'WalletGate', target: 'DevEnd', label: 'Azure / hybrid wallet', data: { variant: 'default' } },
  { id: 'e-wg-codeend', source: 'WalletGate', target: 'CodebaseEnd', label: 'GitHub / BYOK wallet', data: { variant: 'default' } },

  { id: 'e-dedge-end', source: 'DevEdge', target: 'DevEnd', data: { variant: 'default' } },
  { id: 'e-daz-end', source: 'DevAzure', target: 'DevEnd', data: { variant: 'default' } },
  { id: 'e-dorch-end', source: 'DevOrch', target: 'DevEnd', data: { variant: 'default' } },
  { id: 'e-dagui-end', source: 'DevAGUI', target: 'DevEnd', data: { variant: 'default' } },

  { id: 'e-dide-end', source: 'DevIDE', target: 'CodebaseEnd', data: { variant: 'default' } },
  { id: 'e-dcloud-end', source: 'DevCloud', target: 'CodebaseEnd', data: { variant: 'default' } },
  { id: 'e-dcust-end', source: 'DevCustom', target: 'CodebaseEnd', data: { variant: 'default' } },

  { id: 'e-dsfab-end', source: 'DSFabric', target: 'DataIntEnd', data: { variant: 'default' } },
  { id: 'e-dsfnd-end', source: 'DSFoundry', target: 'DataIntEnd', data: { variant: 'default' } },
  { id: 'e-int-end', source: 'IntSpec', target: 'DataIntEnd', data: { variant: 'default' } },
];

export const personaFlow: FlowDefinition = {
  title: 'Persona-Based Flow',
  description: 'Role-oriented entry shortcut separating authoring surface from runtime ownership and billing wallets.',
  frameworkRef: 'Phase 2: Q2 (Spectrum of control) and Scenarios',
  docsSection: '/docs/visual-framework#persona-based-flow',
  lastValidated: '2026-11-24',
  nodes,
  edges,
};
