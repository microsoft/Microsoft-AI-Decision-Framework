---
layout: default
title: Visual Framework
nav_order: 10
description: "Decision tree diagrams with Mermaid visualizations"
---

# Visual Framework
{: .no_toc }

Interactive decision trees to guide Microsoft AI technology selection.
{: .page-subtitle }

{: .note }
Use these diagrams after working through the [Decision Framework]({{ '/docs/decision-framework' | relative_url }}) and [Evaluation Criteria]({{ '/docs/evaluation-criteria' | relative_url }}). Every tree follows **Outcome -> Behavior -> Platform**: separate how work starts from how much authority it holds (*The Coin*), decide who owns the runtime (*The Kitchen*), and inspect scoped sub-feature maturity before committing a launch date.

## Table of contents
{: .no_toc .text-delta }

1. TOC
{:toc}

---

## Diagram Index

| Diagram | Purpose | Maps To Framework |
|---------|---------|-------------------|
| **1. Complete Decision Flow** | End-to-end intake, 4-rung M365 ladder, Foundry, Dataverse & doors | [Phase 2: Q0-Q9]({{ '/docs/decision-framework#phase-2-technology-groupings-question-0--nine-critical-questions' | relative_url }}) |
| **2. Persona-Based Flow** | Role shortcut separating authoring surface from billing wallets | [Phase 2: Q2]({{ '/docs/decision-framework#question-2-the-spectrum-of-control-build-style' | relative_url }}) & [Scenarios]({{ '/docs/scenarios' | relative_url }}) |
| **3. Data Grounding Decision** | Authority-first routing across Dataverse, IQ layers, Fabric & vectors | [Phase 2: Q3]({{ '/docs/decision-framework#question-3-data-grounding-pattern' | relative_url }}) |
| **4. Complexity Assessment** | Four-tier architectural load by write reversibility & runtime control | [Evaluation Criteria: Complexity]({{ '/docs/evaluation-criteria#1-complexity-assessment-architectural-load' | relative_url }}) |
| **5. Budget & Timeline** | Multi-wallet FinOps, harness billing cliffs & Jan 2027 MCA-E gate | [Evaluation Criteria: Budget]({{ '/docs/evaluation-criteria#3-budget-assessment' | relative_url }}) |
| **6. Governance & Compliance** | Agent 365, Entra Agent ID, Purview DSPM, Dataverse RLS & Foundry VNet | [Evaluation Criteria: Governance]({{ '/docs/evaluation-criteria#5-governance--compliance-the-security-perimeter' | relative_url }}) |
| **7. Multi-Agent Orchestration** | Single-agent filter, A2A v1.0, Studio sub-agents & Agent Framework 1.0 | [Quick Reference: Orchestration]({{ '/docs/quick-reference#orchestration-complexity-decision-matrix' | relative_url }}) |
| **8. Upgrade Paths** | One-way harness copy gate, BYOM, Responses API v2 & Managed Redis | [Implementation Patterns: Pattern 6 & 11]({{ '/docs/implementation-patterns#pattern-6-progressive-enhancement-low-code-to-pro-code-bridge' | relative_url }}) |
| **9. Lifecycle Check** | Pre-flight maturity vs. horizon gate & PR #117 model retirement tiers | [Evaluation Criteria: Lifecycle]({{ '/docs/evaluation-criteria' | relative_url }}) |
| **10. IQ Layer Selection** | Microsoft IQ umbrella: Foundry IQ, Work IQ, Fabric IQ & Web IQ | [Microsoft AI Stack: Microsoft IQ]({{ '/docs/ai-stack' | relative_url }}) |

---

## Complete Decision Flow

**The Trade-off: Over-climbing vs. Under-scoping.** Most architecture mistakes happen in the first two boxes: teams commission a custom container loop when a built-in Copilot skill, a declarative action, or a deterministic workflow already solves the problem. Walk the four-rung M365 intake ladder before writing orchestration code, route structured operational records to Dataverse before touching a vector store, and match the publication door to your actual channel and network constraints.

{: .note }
> **Interactive version available.** Pan, zoom, and click nodes in the embedded explorer below, or [open the full explorer]({{ site.baseurl }}/explorer/?flow=complete-decision){:target="_blank"}.

<div style="border: 1px solid #1f2937; border-radius: 8px; overflow: hidden; margin-bottom: 1.5rem;">
  <iframe src="{{ site.baseurl }}/explorer/?flow=complete-decision&embed=true" style="width: 100%; height: 520px; border: none; background: #0d1117;" title="Complete Decision Flow - Interactive Explorer" loading="lazy"></iframe>
</div>

<details>
<summary>View as static Mermaid diagram</summary>

```mermaid
%%{init: {'theme':'dark'}}%%
flowchart TD
    Start(["Start: Business Outcome"]) --> Q0{"Existing feature or<br/>deterministic flow fits?"}
    Q0 -->|Yes| NoAgent(["No Agent Needed:<br/>Built-in UI, Search, or Flow"])
    Q0 -->|Needs agent judgment| Q1{"What starts<br/>the work?"}

    Q1 -->|User / Interactive| UI_Path["Interactive Experience"]
    Q1 -->|Event / Schedule| Auto_Path["Autonomous / Event-Driven"]
    Q1 -->|API / Headless| API_Path["Headless / Embedded"]

    UI_Path --> Q2{"Surface &<br/>UX shape?"}
    Q2 -->|M365 work| Rung1["Rung 1: Microsoft Copilot<br/>Chat, Office & Cowork GA<br/>Code & Autopilot <i>Frontier</i>"]
    Q2 -->|Custom chat, voice, multichannel| Q3{"Rung 3 vs 4:<br/>Managed harness or code?"}
    Q2 -->|Workbench / LOB SPA| Workbench["CMR Web Host GA or<br/>Power Apps Code Apps GA<br/>CMR Code Agents <i>Preview</i>"]

    Rung1 --> Q2Ext{"Built-in<br/>sufficient?"}
    Q2Ext -->|Yes| DataQ{"Authoritative<br/>data domain?"}
    Q2Ext -->|Need scoped data/actions| Rung2["Rung 2: Declarative Agent<br/>Agent Builder / Work IQ Dev Tools<br/>+ API / MCP Actions GA"]

    Rung2 --> Q2Orch{"Can Copilot own<br/>orchestration?"}
    Q2Orch -->|Yes| DataQ
    Q2Orch -->|No| Q3

    Q3 -->|Rung 3: Managed SaaS| Studio["Rung 3: Copilot Studio Harnesses<br/>Standard GA | MS Copilot GA<br/>Customer Conversation GA"]
    Q3 -->|Rung 4: Code-owned| Q4{"Channel edge<br/>requirements?"}

    Q4 -->|Teams collab UX| TeamsSDK["Teams SDK GA<br/>Meetings, Tabs, Group Chat"]
    Q4 -->|Multichannel Activity| SDK["M365 Agents SDK GA<br/>Channel & OBO Plumbing"]
    Q4 -->|Custom web / direct API| CodeEngine["Code Engine:<br/>Agent Framework 1.0 GA<br/>MS Copilot SDK 2.0 GA<br/>AF Go <i>Public Preview</i>"]
    TeamsSDK --> CodeEngine
    SDK --> CodeEngine

    Auto_Path --> Q5{"Autonomous runtime<br/>& identity?"}
    Q5 -->|Low-code Studio| StudioAuto["Studio Event Triggers<br/>Standard GA / MS Copilot <i>Preview</i><br/>Agent Accounts <i>Frontier</i>"]
    Q5 -->|Enterprise connectors| LogicApps["Logic Apps Agentic Workflows<br/>Consumption <i>Preview</i><br/>Standard unbadged"]
    Q5 -->|Standing team member| Autopilot["Foundry / Copilot Autopilot<br/>Dedicated Agent User<br/><i>Frontier Preview</i>"]
    Q5 -->|Code worker| Q7{"Foundry, Container,<br/>or Edge pattern?"}

    API_Path --> Q7
    Q7 -->|Persisted prompt/voice| PromptAgent["Foundry Prompt & Voice Agents<br/>Runtime GA / Voice Live <i>Preview</i>"]
    Q7 -->|Managed skills/sandbox| PromptCopilot["Foundry Prompt Agent on<br/>MS Copilot Harness<br/><i>Public Preview</i>"]
    Q7 -->|Git-owned stateless| EphemeralAgent["Foundry Ephemeral Agent<br/>Direct Responses API GA"]
    Q7 -->|Custom container/SDK| HostedAgent["Foundry Hosted Agents Py/C# GA<br/>or Self-Hosted ACA / AKS<br/>Customer AKS <i>Dec Preview</i>"]
    Q7 -->|Device / disconnected| WinAI["Windows AI / Foundry Local GA<br/>Azure Local Agent Svc <i>Preview</i>"]

    Workbench --> DataQ
    Studio --> DataQ
    CodeEngine --> DataQ
    StudioAuto --> DataQ
    LogicApps --> DataQ
    Autopilot --> DataQ
    PromptAgent --> DataQ
    PromptCopilot --> DataQ
    EphemeralAgent --> DataQ
    HostedAgent --> DataQ
    WinAI --> DataQ

    DataQ -->|M365 & SaaS| WorkIQNode["Work IQ & Copilot Connectors<br/>Synced GA / Federated MCP <i>Preview</i>"]
    DataQ -->|Business records| Dataverse["Microsoft Dataverse<br/>RLS/FLS, Work IQ Ask GA, /api/mcp GA<br/>Foundry OAuth <i>Frontier</i>"]
    DataQ -->|Documents & multimodal| AISearch["Foundry IQ: 2026-10-01 REST GA<br/>Portal & RemoteTool MCP <i>Preview</i><br/>Content Understanding Core GA"]
    DataQ -->|Analytics & semantics| Fabric["Fabric Data Agent & IQ MCP GA<br/>Ontology & Views <i>Public Preview</i>"]
    DataQ -->|Custom DB / vectors| VectorDB["Cosmos DiskANN, pgvector,<br/>Azure SQL DB GA<br/>SQL 2025 <i>Preview</i>"]
    DataQ -->|No tenant retrieval| DirectDeploy["Web IQ GA or Tools Only"]

    WorkIQNode --> Q8{"Publication &<br/>host door?"}
    Dataverse --> Q8
    AISearch --> Q8
    Fabric --> Q8
    VectorDB --> Q8
    DirectDeploy --> Q8

    Q8 -->|Foundry direct publish| Deploy_M365(["Foundry Direct Publish to M365/Teams GA<br/>4 channel & VNet caveats"])
    Q8 -->|Managed channels| Deploy_Studio(["Copilot / Studio Channels<br/>& Agent Registry GA"])
    Q8 -->|Custom channel edge| Deploy_SDK(["M365 Agents SDK or<br/>Teams SDK Edge GA"])
    Q8 -->|Interactive web SSE| Deploy_AGUI(["Web/Mobile UI + Optional AG-UI<br/>Hosted SSE GA / .NET <i>Preview</i>"])
    Q8 -->|SPA, container, edge| Deploy_App(["CMR Host GA, Code Apps GA,<br/>ACA / AKS, or Edge"])

    Deploy_M365 --> Monitor["Governance & FinOps Gate:<br/>Agent 365 GA, Entra Agent ID GA,<br/>Wallet & Lifecycle Check"]
    Deploy_Studio --> Monitor
    Deploy_SDK --> Monitor
    Deploy_AGUI --> Monitor
    Deploy_App --> Monitor
    Monitor --> End(["Approved Production Architecture"])

    style NoAgent fill:#0b6a0b,color:#fff
    style Rung1 fill:#004578,color:#fff
    style Rung2 fill:#004578,color:#fff
    style Workbench fill:#0b6a0b,color:#fff
    style Studio fill:#004578,color:#fff
    style TeamsSDK fill:#4b2070,color:#fff
    style SDK fill:#4b2070,color:#fff
    style CodeEngine fill:#a52617,color:#fff
    style StudioAuto fill:#8c5e00,color:#fff
    style LogicApps fill:#8c5e00,color:#fff
    style Autopilot fill:#4b2070,color:#fff
    style PromptAgent fill:#a52617,color:#fff
    style PromptCopilot fill:#8c5e00,color:#fff
    style EphemeralAgent fill:#a52617,color:#fff
    style HostedAgent fill:#a52617,color:#fff
    style WinAI fill:#004578,color:#fff
    style WorkIQNode fill:#4b2070,color:#fff
    style Dataverse fill:#4b2070,color:#fff
    style AISearch fill:#004578,color:#fff
    style Fabric fill:#8c5e00,color:#fff
    style VectorDB fill:#004578,color:#fff
    style Monitor fill:#004578,color:#fff
    style End fill:#0b6a0b,color:#fff
```

</details>

### Validation Summary: Complete Decision Flow
{: .no_toc }

**Last Validated:** November 24, 2026

{: .warning }
> **Read the exact sub-feature status, never the parent brand.** Copilot Studio ships three GA core harnesses: **Standard**, **Microsoft Copilot** (renamed Oct 28, 2026 from *GitHub Copilot harness*), and **Customer Conversation** (announced GA Nov 18, 2026 by VP Jason Moore; Learn's `whats-new` changelog still lists its Oct preview launch, and live **Microsoft Contact Center Intelligence** is separately **Public Preview**). Standard-harness autonomous triggers are **GA** (maker credentials only), while Microsoft Copilot harness event triggers, external A2A, and one-way harness copy remain **Preview**. ([Harnesses overview](https://learn.microsoft.com/en-us/microsoft-copilot-studio/harnesses-overview) \| [Ignite Studio blog](https://www.microsoft.com/en-us/copilot/blog/copilot-studio/build-and-manage-business-processes-with-microsoft-copilot-studio/))

| Rung or Path | Verified Status (Nov 2026) | Key Architectural & Channel Constraints | Documentation |
|--------------|----------------------------|-----------------------------------------|---------------|
| **Rung 1: Microsoft Copilot** | Chat, Home, Office in Copilot & **Cowork GA**; Code & Autopilot **Frontier** | **Microsoft Copilot** is the app; **Microsoft 365 Copilot** is the paid USL. Chat-to-Cowork handoff is GA; Auto adaptive effort inside Cowork is Frontier | [Copilot at Ignite](https://www.microsoft.com/en-us/copilot/blog/2026/11/17/copilot-at-microsoft-ignite-expanding-whats-possible-with-intelligence-built-for-work/) |
| **Rung 2: Declarative Agents** | **GA** (`wiqd` docs conflict: GA vs experimental preview) | Author via Agent Builder or pro-code **Work IQ Dev Tools**. Embed OpenAPI/MCP actions inside the declarative agent; `manifest.json` -> `agentConnectors` is a separate installable plugin route | [Agents overview](https://learn.microsoft.com/en-us/plugins/agents-overview) |
| **Rung 3: Copilot Studio** | **3 Harnesses GA**; sub-features scoped | **Standard** (topics/flows, USL B2E M365 waiver, CUA **GA**); **Microsoft Copilot** (skills/files/Work IQ, **no USL waiver**); **Customer Conversation** (Speech lacks end-user sign-in) | [Harnesses in Studio](https://learn.microsoft.com/en-us/microsoft-copilot-studio/harnesses-overview) |
| **Rung 4: Edge & Code Engines** | **GA** (Agent Framework Go & .NET AG-UI **Preview**) | **Teams SDK** (GA TS/C#/Py) for Teams collaboration UX; **M365 Agents SDK** (GA) for multichannel Activity/OBO; **Agent Framework 1.0** (GA .NET/Py) & **Microsoft Copilot SDK 2.0** (GA, 6 languages) | [Agent Framework](https://learn.microsoft.com/en-us/agent-framework/overview/) \| [M365 Agents SDK](https://learn.microsoft.com/en-us/microsoft-365/agents-sdk/agents-sdk-overview) |
| **Workbench SPAs: CMR & Code Apps** | **GA** host; Studio/Cowork apps rolling out (**Preview/Frontier** on Learn) | **Copilot Managed Runtime** (`managedapps.cloud.microsoft`) & **Power Apps Code Apps** host Entra-governed LOB SPAs, not custom-engine chat bots. CMR Code Agents are **Early-Access Preview** | [CMR overview](https://learn.microsoft.com/en-us/microsoft-365/copilot-managed-runtime/overview) |
| **Foundry 4 Server Patterns** | Prompt, Ephemeral & Hosted **GA**; Foundry Copilot harness **Public Preview** | (1) **Prompt/Voice Agents** (core/API GA; portal Voice Live & `V1Preview` opt-ins Preview), (2) **Prompt on MS Copilot harness** (Public Preview), (3) **Ephemeral Responses API** (GA, config in Git), (4) **Hosted Agents** (GA, **Python & C# only**; native **AG-UI** SSE; customer AKS targeted Dec Preview) | [Foundry Agents](https://learn.microsoft.com/en-us/azure/foundry/agents/overview) \| [Hosted Agents](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/hosted-agents) |
| **Foundry Direct Publish to M365/Teams** | Standard **GA**; Foundry Autopilot **Frontier Preview** | 4 hard limits on GA direct publish: (1) **no citations**, (2) **no streaming** on Activity-to-Responses translation (native Activity Python GA / .NET Preview streams), (3) file upload & image gen **Teams-only**, (4) VNet projects need `v1` REST + `enable_m365_public_endpoint: true` (no channel Private Link) | [Foundry GA matrix](https://learn.microsoft.com/en-us/azure/foundry/concepts/general-availability#feature-readiness-at-ga) \| [Publish VNet](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/publish-copilot-virtual-network) |
| **Local & Disconnected Edge** | Foundry Local & Win 11 MXC **GA**; Azure Local Agent Svc **Preview** | Device inference via Windows AI APIs, Windows ML, Foundry Local, and Windows 11 MXC (GA). Disconnected racks use Foundry Local on Azure Local (2610 workload GA; local Agent Service Preview) | [Foundry Local on Azure Local](https://learn.microsoft.com/en-us/azure/azure-sovereign-clouds/private/foundry-local/whats-new) |

---

## Persona-Based Flow

**The Trade-off: Team Entry Point vs. The Authoring Illusion.** Use role as an orientation shortcut *after* defining the outcome, never as a proxy for seniority or billing. A pro-code engineer running `msagent` CLI publishes into Copilot Studio and burns **Copilot Credits**, while a maker configuring a Studio prompt with a Foundry model burns **both** Copilot Credits and Azure tokens.

{: .note }
> **Interactive version available.** Pan, zoom, and click nodes below, or [open the full explorer]({{ site.baseurl }}/explorer/?flow=persona){:target="_blank"}.

<div style="border: 1px solid #1f2937; border-radius: 8px; overflow: hidden; margin-bottom: 1.5rem;">
  <iframe src="{{ site.baseurl }}/explorer/?flow=persona&embed=true" style="width: 100%; height: 520px; border: none; background: #0d1117;" title="Persona-Based Flow - Interactive Explorer" loading="lazy"></iframe>
</div>

<details>
<summary>View as static Mermaid diagram</summary>

```mermaid
%%{init: {'theme':'dark'}}%%
flowchart TD
    Start(["Shortcut: Who Owns Delivery?"]) --> P1{"Primary<br/>team role?"}

    P1 -->|Business user| User["Microsoft Copilot<br/>Chat, Office & Cowork GA"]
    P1 -->|Maker / fusion team| Maker{"Maker scope &<br/>UX surface?"}
    P1 -->|Application engineer| Dev{"Engineering<br/>problem shape?"}
    P1 -->|Data / AI specialist| DS{"Analytics or<br/>custom models?"}
    P1 -->|Integration architect| IntSpec["Deterministic Flow First,<br/>Then Logic Apps Agent Loop<br/><i>Consumption Preview</i>"]

    Maker -->|Scoped M365 assistant| MakerDecl["Declarative Agent<br/>Agent Builder GA"]
    Maker -->|Custom harness / flow| MakerStudio["Copilot Studio<br/>3 Harnesses GA"]
    Maker -->|LOB app / workbench| MakerApp["Plans in Power Apps GA,<br/>Code Apps GA & CMR Apps<br/>Agent Feed <i>Preview</i>"]

    Dev -->|Teams / multichannel edge| DevEdge["Teams SDK GA vs<br/>M365 Agents SDK GA"]
    Dev -->|Managed Foundry runtime| DevAzure["Foundry Agents:<br/>Prompt, Ephemeral, Hosted GA<br/>Copilot Harness <i>Preview</i>"]
    Dev -->|Code-owned orchestration| DevOrch["Microsoft Agent Framework 1.0<br/>Python & .NET GA / Go <i>Preview</i>"]
    Dev -->|CMR / Studio CLI fusion| DevFusion["@microsoft/cmr-cli GA<br/>msagent CLI <i>Public Preview</i><br/>Copilot Code <i>Frontier</i>"]
    Dev -->|Interactive web SSE| DevAGUI["AG-UI Streaming Protocol<br/>.NET <i>Preview</i> / Hosted SSE GA"]
    Dev -->|My own codebase| DevLoop{"Codebase loop<br/>rung?"}

    DevLoop -->|Inner-loop editor| DevIDE["GitHub Copilot Agent Mode<br/>VS Code & Visual Studio GA"]
    DevLoop -->|Delegate issue / PR| DevCloud["Copilot in the Cloud GA,<br/>Azure Repos Review GA &<br/>Agentic Autofix GA"]
    DevLoop -->|Repo specialist| DevCustom["Custom Agents & AGENTS.md<br/>VS Code/VS/Cloud GA<br/>JetBrains/Xcode <i>Preview</i>"]
    DevLoop -->|Embed harness in app| DevGHSDK["Microsoft Copilot SDK 2.0 GA<br/>Rust Multi-Session, 6 Languages<br/>Foundry Hosted: Py & C# Only"]

    DS -->|Governed BI / analytics| DSFabric["Fabric Data Agents GA<br/>Needs F2+ or P1+"]
    DS -->|Model evals / fine-tuning| DSFoundry["Microsoft Foundry<br/>Models, Evals & Optimizer GA"]

    MakerDecl --> WalletGate["Authoring Surface !=<br/>Billing Wallet Check"]
    MakerStudio --> WalletGate
    MakerApp --> WalletGate
    DevFusion --> WalletGate
    DevGHSDK --> WalletGate

    User --> UserEnd(["Enable / Adopt or Request Extension"])
    WalletGate --> MakerEnd(["Governed Studio or LOB Delivery"])
    WalletGate --> DevEnd(["Code-Owned Engine or Fusion Artifact"])
    WalletGate --> CodebaseEnd(["Candidate PRs or Copilot SDK 2.0 Runtime"])
    DevEdge --> DevEnd
    DevAzure --> DevEnd
    DevOrch --> DevEnd
    DevAGUI --> DevEnd
    DevIDE --> CodebaseEnd
    DevCloud --> CodebaseEnd
    DevCustom --> CodebaseEnd
    DSFabric --> DataIntEnd(["Governed Analytics, Model, or Integration"])
    DSFoundry --> DataIntEnd
    IntSpec --> DataIntEnd

    style User fill:#0b6a0b,color:#fff
    style MakerDecl fill:#004578,color:#fff
    style MakerStudio fill:#004578,color:#fff
    style MakerApp fill:#0b6a0b,color:#fff
    style DevEdge fill:#4b2070,color:#fff
    style DevAzure fill:#a52617,color:#fff
    style DevOrch fill:#4b2070,color:#fff
    style DevFusion fill:#4b2070,color:#fff
    style DevAGUI fill:#4b2070,color:#fff
    style DevIDE fill:#4b2070,color:#fff
    style DevCloud fill:#4b2070,color:#fff
    style DevCustom fill:#4b2070,color:#fff
    style DevGHSDK fill:#8c5e00,color:#fff
    style DSFabric fill:#8c5e00,color:#fff
    style DSFoundry fill:#a52617,color:#fff
    style IntSpec fill:#004578,color:#fff
    style WalletGate fill:#8c5e00,color:#fff
```

</details>

### Validation Summary: Persona-Based Flow
{: .no_toc }

**Last Validated:** November 24, 2026

{: .note }
> **`P1` is a node ID, not an ownership taxonomy.** Microsoft's [Agent Registry](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/agent-registry-overview) classifies inventory into four publisher types: **Microsoft agents**, **External partner-built agents**, **Published by your org** (LOB agents), and **Shared by creator**. Publisher type tells you who registered the agent, not which engine or wallet runs underneath.

| Track | Key Technologies & Verified Status | Hard Architectural Edges | Documentation |
|-------|------------------------------------|--------------------------|---------------|
| **Fusion & LOB Apps (CMR + Power Apps)** | **CMR hosting (`GA`)**, `@microsoft/cmr-cli` & `@microsoft/cmr-apps` (**GA**), **Power Apps Code Apps (`GA`)**, **Plans in Power Apps (`GA`)** | CMR has 4 creation paths: Studio Apps & Cowork App Builder (announced GA rolling out Nov 2026; Learn still badges **Preview** / **Frontier**), **Copilot Code (`Frontier`)**, and `@microsoft/cmr-cli` (**GA**). Local Studio CLI **`msagent`** & Cowork/Code-to-Studio authoring are **Public Preview**; CMR Fabric storage is **Frontier Preview** | [CMR developer docs](https://learn.microsoft.com/en-us/microsoft-365/copilot-managed-runtime/developer/apps/) |
| **Channel Edge (Teams vs. Multichannel)** | **Teams SDK (`GA`)** & **M365 Agents SDK (`GA`)** | Use **Teams SDK** (TS, C#, Python) when meetings, group chats, tabs, and message extensions are the product; compose with **M365 Agents SDK** for generic multichannel Activity/OBO routing | [M365 Agents SDK](https://learn.microsoft.com/en-us/microsoft-365/agents-sdk/agents-sdk-overview) |
| **Codebase Loop (Bucket 3)** | Agent mode (**GA**), **Copilot in the cloud (`GA`)**, Azure Repos PR review (**GA**), **Agentic Autofix (`GA` Oct 15)**, **Copilot Evals (`Public Preview`)** | Cloud sandboxes require a paid plan (not Copilot Free) and produce candidate PRs for human review. Agentic Autofix bills **Code Security AI Credits** + Actions minutes, not developer seat pools | [Copilot in the cloud](https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-on-github) |
| **Microsoft Copilot SDK 2.0** | **2.0 GA** (renamed Oct 28, 2026 from *GitHub Copilot SDK*; phased migration to `@microsoft/copilot-sdk`) | Rebuilt in Rust for in-process or high-density shared multi-session hosting (`mode: "empty"`, `github.tokenProvider`, `defineTool`, `sessionFs`, AHP) across 6 languages. **Foundry Hosted Agents accepts Python & C# only**; self-host TS/Go/Java/Rust on ACA/AKS | [Microsoft Copilot SDK repo](https://github.com/microsoft/copilot-sdk) \| [SDK 2.0 Ignite deep dive](https://commandline.microsoft.com/microsoft-copilot-sdk-2-0-github/) |
| **Authoring != Billing Wallet** | Cross-stack FinOps invariant | `msagent` CLI -> Copilot Credits; `@microsoft/cmr-cli` -> Power Apps Premium or CMR Copilot Credits (not M365 USL); Studio BYOM -> Copilot Credits + Foundry tokens; Copilot SDK 2.0 BYOK -> Azure Foundry tokens + host compute | [CMR licensing](https://learn.microsoft.com/en-us/copilot/managed-runtime/admin/apps/licensing-credits) |

---

## Data Grounding Decision

**The Trade-off: Querying the Ledger vs. Copying into Vectors.** Keep an authoritative record in its system of record until you have a concrete reason to replicate it. Looking up a customer entitlement or updating a claim is a relational/API operation under caller row-level and column-level security, never a nearest-neighbor similarity search.

{: .note }
> **Interactive version available.** Pan, zoom, and click nodes in the embedded explorer below, or [open the full explorer]({{ site.baseurl }}/explorer/?flow=data-grounding){:target="_blank"}.

<div style="border: 1px solid #1f2937; border-radius: 8px; overflow: hidden; margin-bottom: 1.5rem;">
  <iframe src="{{ site.baseurl }}/explorer/?flow=data-grounding&embed=true" style="width: 100%; height: 520px; border: none; background: #0d1117;" title="Data Grounding Decision - Interactive Explorer" loading="lazy"></iframe>
</div>

<details>
<summary>View as static Mermaid diagram</summary>

```mermaid
%%{init: {'theme':'dark'}}%%
flowchart TD
    Start(["Ground AI in Authoritative Data"]) --> Q1{"Primary authoritative<br/>data job?"}

    Q1 -->|Business records D365 / PP| BizData{"Dataverse<br/>surface?"}
    Q1 -->|M365 & SaaS collab| M365Data{"Native M365 or<br/>external SaaS?"}
    Q1 -->|Documents & multimodal| AzureData{"Corpus scale<br/>& modality?"}
    Q1 -->|Operational / vector DB| DB{"Database<br/>engine?"}
    Q1 -->|Cross-cloud hybrid| Hybrid{"3-Hop permission<br/>pattern?"}
    Q1 -->|Analytics & semantics| FabricData{"Fabric<br/>artifact?"}

    BizData -->|Employee Q&A / Ask API| DataverseWorkIQ["Business Apps in Work IQ<br/>& Ask API GA Nov 18<br/>ERP & Cowork <i>Preview</i>"]
    BizData -->|Curated Studio tables| DataverseStudio["Studio Dataverse Knowledge<br/>Structured GA: 15 tables/source<br/>Memo & File <i>Preview</i>"]
    BizData -->|Exact CRUD / MCP tools| DataverseMCP["Dataverse Web API or /api/mcp GA<br/>Pin tools; split billing<br/>Foundry OAuth <i>Frontier</i>"]
    BizData -->|Historical analytics| DataverseFabric["Link to Fabric GA<br/>Read-only; strips RLS/FLS!<br/>Rebuild RLS in Direct Lake"]

    M365Data -->|Native M365| WorkIQNative["Work IQ & Retrieval API GA<br/>Copilot Search /beta <i>Preview</i>"]
    M365Data -->|External SaaS indexed| CopilotSync["Synced Copilot Connectors GA"]
    M365Data -->|External SaaS live| CopilotFed["Federated MCP Connectors<br/><i>Public Preview</i>"]

    AzureData -->|Bounded file uploads| FileSearch{"Upload<br/>host?"}
    AzureData -->|Enterprise corpus| Search["Foundry IQ: 2026-10-01 REST GA<br/>Portal, RemoteTool MCP &<br/>Retriever 1 <i>Public Preview</i>"]
    AzureData -->|Multimodal PDF/AV| ContentUnderstanding["Azure Content Understanding<br/>Core 2025-11-01 GA<br/>Agentic Mode <i>Public Preview</i>"]

    FileSearch -->|Foundry| AgentFileSearch["Foundry File Search GA<br/>10K files/store, metered"]
    FileSearch -->|Studio| StudioKnowledge["Studio Knowledge GA<br/>500 uploads / 1K connected"]

    DB -->|Global NoSQL| Cosmos{"Cosmos DB NoSQL<br/>vector index?"}
    DB -->|PostgreSQL OSS| Postgres["Azure PostgreSQL<br/>pgvector + azure_ai GA"]
    DB -->|SQL Engine| SQLFamily{"SQL engine<br/>host?"}

    Cosmos -->|Exact kNN| CosmosFlat["Cosmos DB flat GA"]
    Cosmos -->|Compressed| CosmosQuantized["Cosmos DB quantizedFlat GA"]
    Cosmos -->|Scale ANN| CosmosDiskANN["Cosmos DB diskANN GA<br/>Ultra-HT <i>Private Preview</i>"]

    SQLFamily -->|Cloud PaaS| AzureSQL["Azure SQL Database<br/>VECTOR_SEARCH GA"]
    SQLFamily -->|Managed Instance| SQLMI["Azure SQL MI<br/>Always-up-to-date GA<br/>SQL 2025 policy <i>Preview</i>"]
    SQLFamily -->|On-prem / VM| SQL["SQL Server 2025<br/>VECTOR_SEARCH <i>Preview</i>"]
    SQLFamily -->|Fabric SQL| SQLFabric["SQL DB in Fabric<br/>VECTOR_SEARCH GA"]

    Hybrid -->|Query-time| HybridFed["Foundry IQ Remote Sources<br/>SP, Work IQ, Fabric, MCP<br/><i>Public Preview</i>"]
    Hybrid -->|Indexed + ACLs| HybridSync["Foundry IQ Indexed ACL Sync GA<br/>Purview Labels <i>Preview</i>"]

    FabricData -->|Trusted BI metrics| FabricPlatform["Power BI Semantic Models<br/>& Fabric IQ MCP GA"]
    FabricData -->|Conversational Q&A| FabricAgent["Fabric Data Agent GA<br/>Read-only, F2+ / P1+"]
    FabricData -->|Ontology & views| FabricOntology["Fabric IQ Ontology &<br/>Semantic Views <i>Public Preview</i>"]

    DataverseWorkIQ --> Platform{"Verify Host, Harness<br/>& Principal"}
    DataverseStudio --> Platform
    DataverseMCP --> Platform
    DataverseFabric --> Platform
    WorkIQNative --> Platform
    CopilotSync --> Platform
    CopilotFed --> Platform
    AgentFileSearch --> Platform
    StudioKnowledge --> Platform
    Search --> Platform
    ContentUnderstanding --> Platform
    CosmosFlat --> Platform
    CosmosQuantized --> Platform
    CosmosDiskANN --> Platform
    Postgres --> Platform
    AzureSQL --> Platform
    SQLMI --> Platform
    SQL --> Platform
    SQLFabric --> Platform
    HybridFed --> Platform
    HybridSync --> Platform
    FabricPlatform --> Platform
    FabricAgent --> Platform
    FabricOntology --> Platform

    Platform -->|Microsoft Copilot| PlatformM365(["In-Place Delegated OBO"])
    Platform -->|Copilot Studio| PlatformStudio(["Match Harness Matrix"])
    Platform -->|Self-hosted code| PlatformSDK(["Direct GA REST / OBO"])
    Platform -->|Foundry Agent Svc| PlatformFoundry(["Check Tool Wrapper Gates"])
    Platform -->|Logic Apps| PlatformLogicApps(["Standard Remote MCP <i>Preview</i>"])

    style DataverseWorkIQ fill:#4b2070,color:#fff
    style DataverseStudio fill:#4b2070,color:#fff
    style DataverseMCP fill:#004578,color:#fff
    style DataverseFabric fill:#8c5e00,color:#fff
    style WorkIQNative fill:#004578,color:#fff
    style CopilotSync fill:#004578,color:#fff
    style CopilotFed fill:#8c5e00,color:#fff
    style AgentFileSearch fill:#004578,color:#fff
    style StudioKnowledge fill:#4b2070,color:#fff
    style Search fill:#004578,color:#fff
    style ContentUnderstanding fill:#004578,color:#fff
    style CosmosFlat fill:#004578,color:#fff
    style CosmosQuantized fill:#004578,color:#fff
    style CosmosDiskANN fill:#004578,color:#fff
    style Postgres fill:#004578,color:#fff
    style AzureSQL fill:#004578,color:#fff
    style SQLMI fill:#004578,color:#fff
    style SQL fill:#8c5e00,color:#fff
    style SQLFabric fill:#8c5e00,color:#fff
    style HybridFed fill:#8c5e00,color:#fff
    style HybridSync fill:#004578,color:#fff
    style FabricPlatform fill:#8c5e00,color:#fff
    style FabricAgent fill:#8c5e00,color:#fff
    style FabricOntology fill:#a52617,color:#fff
```

</details>

### Validation Summary: Data Grounding Decision
{: .no_toc }

**Last Validated:** November 24, 2026

| Grounding Plane | Verified Status (Nov 2026) | Critical Guardrails, Quotas & Billing Mechanics | Documentation |
|-----------------|----------------------------|-------------------------------------------------|---------------|
| **Microsoft Dataverse (5 Roles)** | Business Apps in Work IQ, Ask API (`/api/iq/v1.0/`), Studio structured tables, `/api/mcp` & Link to Fabric **GA** | (1) **Work IQ Business Apps**: CRM/Power Apps **GA Nov 18**; D365 ERP & Cowork **Preview**. (2) **Studio tables**: 15 tables/source, `Authenticate with Microsoft` required; `MemoType`/`FileType` **Preview**; Dataverse for Teams excludes MS Copilot harness. (3) **Native `/api/mcp` (16 tools)**: pin `read_query`/`describe` or narrow `invoke_api` (**strip DDL tools!**); audit renamed `describe` & `search_data`; `search_data` bills variable Copilot Credits while 15 tools bill per 10 responses (**Triple-Meter Burn**). Managed Foundry Agent 365 OAuth (`McpServers.Dataverse.All`) is **Frontier**. (4) **Link to Fabric**: runs as System Admin, **stripping Dataverse RLS/FLS**; read-only | [Business Apps Work IQ](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/business-applications-work-iq) \| [Dataverse MCP](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-mcp) \| [Studio Dataverse](https://learn.microsoft.com/en-us/microsoft-copilot-studio/knowledge-add-dataverse) |
| **Foundry IQ (formerly Azure AI Search)** | **`2026-10-01` REST GA**; Portal, `RemoteTool` MCP & Retriever 1 **Public Preview** | Official Nov 2026 rename of Azure AI Search (`*.search.windows.net` unchanged). **Path A (All-GA)**: direct `2026-10-01` REST (`minimal`/`low`/`medium`, synthesis, citations, indexed SharePoint ACLs). **Path B (Preview)**: Foundry `RemoteTool` + `2026-11-01-preview` MCP, **Microsoft Retriever 1** (`auto`), Remote SharePoint/Work IQ/Fabric/MCP sources, Purview label trimming. Studio Foundry IQ tool (**Preview**, max 1) supports MS Copilot & Customer Conversation Chat. Dataverse is **not** a native KB source | [What is Foundry IQ](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/what-is-foundry-iq) \| [Agentic retrieval](https://learn.microsoft.com/en-us/azure/search/agentic-retrieval-overview) |
| **Content Understanding & File Search** | CU Core `2025-11-01` **GA**; CU Agentic `2026-06-01-preview` **Preview**; File Search **GA** | Foundry File Search supports 10,000 files/store (512 MB/file) with separate storage/tool charges (not free). Studio Knowledge supports 500 direct uploads/agent vs. 1,000 files per connected SharePoint/OneDrive source | [Content Understanding](https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/overview) \| [Foundry File Search](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/tools/file-search) |
| **M365 In-Place & Copilot Connectors** | Work IQ, Retrieval API & Synced Connectors **GA**; Federated MCP & `/beta` Search **Preview** | Native M365 uses Work IQ (delegated OBO only) or `POST /v1.0/copilot/retrieval` (GA; validate KQL syntax so invalid filters never fail open). External SaaS uses Synced Graph Connectors (GA) or Federated MCP Connectors (Preview) | [Copilot connectors](https://learn.microsoft.com/en-us/plugins/overview-copilot-connector) \| [Work IQ API](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/work-iq/api-overview) |
| **Cosmos DB, PostgreSQL & SQL Vectors** | Cosmos `flat`/`quantizedFlat`/`diskANN`, `pgvector`, Azure SQL DB & SQL in Fabric **GA** | Cosmos DB NoSQL uses `flat`, `quantizedFlat`, and `diskANN` (never IVF or HNSW; ultra-high-throughput **Private Preview**; managed MCP/auto-embeddings **Preview**). `VECTOR_SEARCH()` is **GA** on Azure SQL DB, SQL DB in Fabric, and SQL MI Always-up-to-date, and **Preview** on SQL Server 2025 (`PREVIEW_FEATURES` required) and SQL MI 2025 policy (`TOP_N` deprecated) | [Cosmos NoSQL vectors](https://learn.microsoft.com/en-us/azure/cosmos-db/nosql/vector-search) \| [`VECTOR_SEARCH` T-SQL](https://learn.microsoft.com/en-us/sql/t-sql/functions/vector-search-transact-sql) |
| **Microsoft Fabric & Fabric IQ** | Data Agent, Semantic Models, Graph & IQ MCP **GA**; Workload, Ontology & Views **Preview** | Fabric Data Agent (F2+/P1+) and Fabric IQ MCP Server (6 Power BI tools, delegated OBO) are strictly **read-only**; operational writes use **Translytical Task Flows + Fabric UDFs (`GA`)** | [Fabric Data Agent](https://learn.microsoft.com/en-us/fabric/data-science/concept-data-agent) \| [Fabric IQ](https://learn.microsoft.com/en-us/fabric/iq/overview) |

---

## Complexity Assessment Flow

**The Trade-off: Counting Sources vs. Weighing Authority.** One irreversible payroll write with dual approval carries far more architectural load than a policy bot reading four public repositories. Score complexity by write reversibility, state recovery, and runtime isolation rather than source count, and commit delivery dates only when readiness gates are met.

{: .note }
> **Interactive version available.** Pan, zoom, and click nodes below, or [open the full explorer]({{ site.baseurl }}/explorer/?flow=complexity){:target="_blank"}.

<div style="border: 1px solid #1f2937; border-radius: 8px; overflow: hidden; margin-bottom: 1.5rem;">
  <iframe src="{{ site.baseurl }}/explorer/?flow=complexity&embed=true" style="width: 100%; height: 420px; border: none; background: #0d1117;" title="Complexity Assessment Flow - Interactive Explorer" loading="lazy"></iframe>
</div>

<details>
<summary>View as static Mermaid diagram</summary>

```mermaid
%%{init: {'theme':'dark'}}%%
flowchart TD
    Start(["Assess Architectural Load"]) --> Q1{"Authority & write<br/>reversibility?"}

    Q1 -->|Read-only / assistive| Tier1["Tier 1: Informational<br/>Read-Only Grounding"]
    Q1 -->|Mutates state / acts| Q2{"Execution control<br/>pattern?"}

    Q2 -->|Fixed rules / steps| Tier2["Tier 2: Transactional<br/>Deterministic Rules"]
    Q2 -->|Adaptive planning| Tier3["Tier 3: Adaptive<br/>Multi-Step Reasoning"]
    Q2 -->|Custom state / VNet / SLO| Tier4["Tier 4: Code-Owned Loop<br/>& Custom Recovery"]

    Tier1 --> T1_Copilot["Microsoft Copilot, Declarative<br/>Agent, or Fabric Data Agent GA"]
    T1_Copilot --> Gate1(["Gate: ACL Audit & Oversharing Check"])

    Tier2 --> T2_Choice{"Integration<br/>surface?"}
    T2_Choice -->|M365 / Dataverse| T2_Studio["Studio Standard Harness GA<br/>+ Dataverse Custom APIs GA"]
    T2_Choice -->|Enterprise SaaS / ERP| T2_Logic["Logic Apps Deterministic GA<br/>Agentic Loop <i>Consumption Preview</i>"]
    T2_Studio --> Gate2(["Gate: OBO Auth, Idempotency & Approvals"])
    T2_Logic --> Gate2

    Tier3 --> T3_Choice{"Managed SaaS vs<br/>Azure Foundry?"}
    T3_Choice -->|Managed Studio| T3_StudioMCH["Studio MS Copilot GA or<br/>Customer Conversation GA"]
    T3_Choice -->|Azure models / Git| T3_Foundry["Foundry Ephemeral or Prompt GA<br/>MS Copilot Harness <i>Public Preview</i>"]
    T3_StudioMCH --> Gate3(["Gate: Multi-Turn Evals & Cost Caps"])
    T3_Foundry --> Gate3

    Tier4 --> RetireWarn["Do NOT Start on Foundry Workflows!<br/><i>Preview + Retiring Dec 1, 2026</i>"]
    Tier4 --> T4_Code["Agent Framework 1.0 .NET/Py GA<br/>AF Go <i>Public Preview</i><br/>+ Hosted Agents GA or Copilot SDK 2.0 GA"]
    RetireWarn --> T4_Code
    T4_Code --> Gate4(["Gate: VNet, Checkpoints, CI/CD & On-Call"])

    style Tier1 fill:#0b6a0b,color:#fff
    style Tier2 fill:#8c5e00,color:#fff
    style Tier3 fill:#8c5e00,color:#fff
    style Tier4 fill:#a52617,color:#fff
    style T1_Copilot fill:#004578,color:#fff
    style T2_Studio fill:#004578,color:#fff
    style T2_Logic fill:#004578,color:#fff
    style T3_StudioMCH fill:#004578,color:#fff
    style T3_Foundry fill:#a52617,color:#fff
    style RetireWarn fill:#a52617,color:#fff
    style T4_Code fill:#4b2070,color:#fff
```

</details>

### Validation Summary: Complexity Assessment Flow
{: .no_toc }

**Last Validated:** November 24, 2026

| Complexity Tier | Canonical Runtime Choices | Mandatory Evidence Before Launch Date Commitment |
|-----------------|---------------------------|--------------------------------------------------|
| **Tier 1: Informational** | Microsoft Copilot, Declarative Agents (**GA**), or read-only Fabric Data Agents (**GA**) | Restricted Content Discovery (**RCD GA**), Purview DSPM oversharing scan, and verified user OBO token scope |
| **Tier 2: Transactional** | Studio Standard + Agent Flows (**GA**) + Dataverse Custom APIs (**GA**), or standard Logic Apps (**GA**; Consumption agentic workflows **Preview**) | Deterministic state machine outside the prompt, idempotency keys, human approval steps, and caller vs. maker auth audit |
| **Tier 3: Adaptive Reasoning** | Studio Microsoft Copilot / Customer Conversation (**GA**), Foundry Ephemeral Responses API (**GA**), or Foundry Prompt Agents (**GA**; Foundry Copilot harness **Public Preview**) | Multi-turn evaluation suite (**Foundry Evals & Optimizer GA**), pinned tool allowlists, and per-run token/credit caps |
| **Tier 4: Code-Owned Loop** | **Microsoft Agent Framework 1.0** (.NET/Python **GA**; Go **Public Preview**) + **Durable Task Extension (`GA`)** on Foundry Hosted Agents (Py/C# **GA**) or ACA/AKS (**Microsoft Copilot SDK 2.0 `GA`**). **Zero new builds on Foundry Workflows (retires Dec 1, 2026)** | Replay-safe checkpointing (Hosted resilience reruns handlers), RFC1918 VNet egress verification, OpenTelemetry tracing, and rollback runbook |

---

## Budget & Timeline Tradeoffs

**The Trade-off: Arbitrary Dollar Bands vs. Actual Runtime Meters.** Asking "Do you have $5,000 a month?" does not select an architecture, and choosing low-code over pro-code does not decide who sends the invoice. Route FinOps by seat entitlement, active runtime meter, commitment burn precedence, and procurement agreement.

{: .note }
> **Interactive version available.** Pan, zoom, and click nodes below, or [open the full explorer]({{ site.baseurl }}/explorer/?flow=budget){:target="_blank"}.

<div style="border: 1px solid #1f2937; border-radius: 8px; overflow: hidden; margin-bottom: 1.5rem;">
  <iframe src="{{ site.baseurl }}/explorer/?flow=budget&embed=true" style="width: 100%; height: 520px; border: none; background: #0d1117;" title="Budget & Timeline Tradeoffs - Interactive Explorer" loading="lazy"></iframe>
</div>

<details>
<summary>View as static Mermaid diagram</summary>

```mermaid
%%{init: {'theme':'dark'}}%%
flowchart TD
    Start(["Wallet, Entitlement & Commitment Routing"]) --> Q1{"Which runtime meter<br/>bears the load?"}

    Q1 -->|M365 / Studio / CMR / Dataverse| W_M365{"M365 USL vs<br/>Copilot Credits?"}
    Q1 -->|GitHub Copilot / Code Security| W_GitHub{"Developer seat pool vs<br/>Code Security SKU?"}
    Q1 -->|Azure Foundry / SRE / Sec / Fabric| W_Azure{"Foundry, AAUs, or<br/>Workload CUs?"}

    W_M365 -->|Built-in / Declarative| M365_Seat["M365 Copilot USL USD 30/u/mo<br/>& Copilot Chat Basic GA<br/>Cowork/Code/Autopilot meter Credits"]
    W_M365 -->|Studio Standard| Studio_Std["Studio Standard Harness GA<br/>B2E M365 USL Waiver vs<br/>USD 0.01 PAYG / USD 200 25K Pack"]
    W_M365 -->|MS Copilot / Cust Conv / Work IQ API| Studio_Cliff["Harness Billing Cliff!<br/>No USL Waiver: Bills Build,<br/>Preview/Test, Eval & Run"]
    W_M365 -->|CMR app or Dataverse MCP| CMR_Dataverse["CMR: Power Apps Premium or<br/>0.1 Credit/API Call<br/>Dataverse Triple-Meter + Storage"]

    W_GitHub -->|Developer seats / CLI / Cloud| GH_Credits["GitHub AI Credits USD 0.01 GA<br/>1,900 Bus / 3,900 Ent Pool<br/>GHEC Copilot Access: 0 Pool"]
    W_GitHub -->|Agentic Autofix / CodeQL| GH_Sec["Code Security AI Credits<br/>+ GitHub Actions Minutes GA"]

    W_Azure -->|Variable / spiky inference| Foundry_PAYG["Foundry PAYG Tokens +<br/>Hosted vCPU/GiB GA<br/>Sandbox Compute <i>Preview Dec 1</i>"]
    W_Azure -->|Measured sustained SLA| Foundry_PTU["Foundry PTU Capacity GA<br/>Billed per PTU-hr even idle"]
    W_Azure -->|Prebuilt Azure SRE Agent| Azure_AAU["Azure Agent Units: USD 0.10/AAU<br/>4 AAU/hr Until DELETED!"]
    W_Azure -->|Security Copilot or Fabric| Workload_CU["Security SCUs: 0.4/seat in E5/E7<br/>Fabric CUs: F2+ / P1+ GA"]

    M365_Seat --> BurnOrder["Commitment Burn Order:<br/>Narrow Reservations Before<br/>CCCU Before ACU"]
    Studio_Std --> BurnOrder
    Studio_Cliff --> BurnOrder
    CMR_Dataverse --> BurnOrder
    GH_Credits --> BurnOrder
    Foundry_PAYG --> BurnOrder
    Foundry_PTU --> BurnOrder
    Workload_CU --> BurnOrder

    BurnOrder --> MCAE_Gate["Jan 1, 2027 Cutoff!<br/>CCCU/ACU/GH Prepurchase EA/CSP Only<br/>MCA-E -> Azure AI Flex Plan"]
    MCAE_Gate --> End(["FinOps Sign-Off: Caps & Runway Set"])
    GH_Sec --> End
    Azure_AAU --> End

    style M365_Seat fill:#0b6a0b,color:#fff
    style Studio_Std fill:#004578,color:#fff
    style Studio_Cliff fill:#a52617,color:#fff
    style CMR_Dataverse fill:#4b2070,color:#fff
    style GH_Credits fill:#4b2070,color:#fff
    style GH_Sec fill:#8c5e00,color:#fff
    style Foundry_PAYG fill:#004578,color:#fff
    style Foundry_PTU fill:#a52617,color:#fff
    style Azure_AAU fill:#a52617,color:#fff
    style Workload_CU fill:#8c5e00,color:#fff
    style BurnOrder fill:#004578,color:#fff
    style MCAE_Gate fill:#8c5e00,color:#fff
    style End fill:#0b6a0b,color:#fff
```

</details>

### Validation Summary: Budget & Timeline Tradeoffs
{: .no_toc }

**Last Validated:** November 24, 2026

| Wallet or Meter | Verified Rate Card & Operating Rules (USD Reference) | Critical FinOps Cliffs | Documentation |
|-----------------|------------------------------------------------------|------------------------|---------------|
| **M365 Copilot USL & Copilot Credits** | **$30/user/mo** USL; **$0.01/credit** PAYG; **$200 / 25,000-credit/mo** tenant pack (breaks even at 20,000 credits; no rollover) | Standard harness B2E M365 sessions are zero-rated for authenticated USL holders (including `When an agent calls the flow`), **excluding** autonomous triggers, external channels, and **Computer Use**. **Microsoft Copilot harness** has **no USL waiver** and meters build, preview/test, eval, and run. Seeded **AI Builder** credits ended **Nov 1, 2026** on new/renewed licenses | [USL vs. UBB](https://learn.microsoft.com/en-us/copilot/plan/user-subscription-license-usage-based-billing) \| [Studio rate card](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management) \| [AI Builder EOL](https://learn.microsoft.com/en-us/ai-builder/endofaibcredits) |
| **CMR & Dataverse Meters** | CMR: **Power Apps Premium** ($20/user/mo) or **CMR spending policy** (**0.1 credit/API call**). Dataverse PAYG: **$48 DB / $12 Log / $2.40 File per GB-mo** | M365 Copilot USL alone does **not** cover CMR app runtime. M365 Resources for Agents (**Frontier Preview**, Nov 24 / Dec 1) bills **100 credits/agent/mo + usage**. Dataverse `/api/mcp` triggers **Triple-Meter Burn** (Copilot Credits + Power Platform API quota + Foundry tokens) | [CMR licensing](https://learn.microsoft.com/en-us/copilot/managed-runtime/admin/apps/licensing-credits) \| [Dataverse PAYG](https://learn.microsoft.com/en-us/power-platform/admin/pay-as-you-go-meters) |
| **GitHub AI Credits & Code Security** | **$0.01/credit** (replaced PRUs June 1, 2026). Business **$19/seat (1,900 pooled credits)**; Enterprise **$39/seat (3,900 pooled credits)** | Summer 3,000/7,000 uplift ended Sept 1. Optional enterprise **Copilot access** ($0 w/ GHEC or $10 Standalone) includes **0 credits**. Unexpired annual Pro/Pro+ plans retain legacy 300/1,500 PRUs ($0.04/PRU) until term expiry. **Agentic Autofix (`GA` Oct 15)** draws from a separate **Code Security AI Credits** SKU + Actions minutes | [GitHub org billing](https://docs.github.com/en/copilot/concepts/billing-and-usage/organizations-and-enterprises/billing) \| [Copilot access](https://docs.github.com/en/copilot/get-started/whats-changing-with-github-enterprise-and-copilot) |
| **Azure Foundry, AAUs, SCUs & Fabric CUs** | Foundry PAYG tokens + Hosted vCPU/GiB; **PTU** per deployed PTU-hr; **SRE Agent (`GA`)**: **$0.10/AAU**; **Security Copilot**: **$4/SCU-hr** ($6 overage) | **AAU trap**: stopping an Azure SRE Agent halts active-flow AAUs, but the **4 AAU/hr always-on charge continues until DELETED**. Eligible **M365 E5/E7** includes **0.4 SCU/seat/mo** (400/1,000 seats, capped at 10,000; separate from outcome-metered **Microsoft Perception**; E7 $99/u/mo & standalone Agent 365 $15/u/mo GA). Foundry MS Copilot harness (**Public Preview**) bills sandbox compute Dec 1 ($0.0994/vCPU-hr + $0.0118/GiB-hr) | [SRE Agent AAUs](https://learn.microsoft.com/en-us/azure/sre-agent/pricing-billing) \| [Security Copilot inclusion](https://learn.microsoft.com/en-us/copilot/security/security-copilot-inclusion) \| [Fabric consumption](https://learn.microsoft.com/en-us/fabric/fundamentals/data-agent-consumption) |
| **Prepurchase Precedence & Jan 1, 2027 Gate** | 1-year **CCCU** (Copilot Credit P3) & **ACU** (Microsoft Agent Prepurchase) commitments ($1 retail drawdown per unit) | *Azure/M365/Fabric burn order*: PTU Reservations -> Fabric Reservations -> CCCU -> **ACU** (explicitly covers eligible **Cowork**; verify Work IQ SKU). *GitHub linked-Azure order*: GitHub AI Credits Pre-Purchase -> GitHub Pre-Purchase -> ACU. **Jan 1, 2027 cutoff**: CCCU, ACU, and GitHub prepurchases become **EA/CSP only**; route **MCA-E** customers to evaluate the **Azure AI Flex Plan** | [Copilot Credit P3](https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/copilot-credit-p3) \| [Agent Prepurchase](https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/agent-pre-purchase) \| [AI Flex Plan](https://learn.microsoft.com/en-us/azure/cost-management-billing/benefits/flex-plan/flex-plan-overview) |

---

## Governance & Compliance Path

**The Trade-off: Fleet Registration vs. Record Authorization.** Registering an agent in **Agent 365** gives IT visibility; it does not authorize a Dataverse row read or close a public network endpoint. Evaluate fleet inventory, effective tool identity, transcript retention, and network ingress/egress as four separate gates.

{: .note }
> **Interactive version available.** Pan, zoom, and click nodes below, or [open the full explorer]({{ site.baseurl }}/explorer/?flow=governance){:target="_blank"}.

<div style="border: 1px solid #1f2937; border-radius: 8px; overflow: hidden; margin-bottom: 1.5rem;">
  <iframe src="{{ site.baseurl }}/explorer/?flow=governance&embed=true" style="width: 100%; height: 420px; border: none; background: #0d1117;" title="Governance & Compliance Path - Interactive Explorer" loading="lazy"></iframe>
</div>

<details>
<summary>View as static Mermaid diagram</summary>

```mermaid
%%{init: {'theme':'dark'}}%%
flowchart TD
    Start(["Governance, Identity & Network Boundary"]) --> FleetGate["Fleet Plane: Agent 365 GA +<br/>Entra Agent ID GA<br/>AgentOBO & Risk <i>Preview</i>"]
    FleetGate --> Q1{"Primary trust &<br/>isolation boundary?"}

    Q1 -->|M365 / Power Platform| R1{"In-place M365 or<br/>Studio / Dataverse?"}
    Q1 -->|Azure Foundry + VNet| R2{"Ingress & VNet<br/>requirement?"}
    Q1 -->|Self-hosted / SecOps| R3{"Container Edge<br/>or Security AI?"}
    Q1 -->|Conflicting constraints| NoPath(["No Supported Path:<br/>Split Hop or Redesign"])

    R1 -->|In-place M365| G1(["Microsoft Copilot +<br/>Purview Unified DSPM & RCD GA"])
    R1 -->|Studio / Dataverse| G2["Copilot Studio Governance GA<br/>Purview PAYG Non-MS Channels +<br/>Dataverse Transcript Controls"]

    G2 -->|Agent / maker identity| StudioAcctWarn["Dedicated Agent Accounts<br/><i>Frontier / Dec 1 Preview</i><br/>Shared-Memory Leak Warning!"]
    G2 -->|Caller OBO| DataverseGov(["Dataverse Effective Principal:<br/>RLS, CLS & Prompt Column Audit<br/>Filter ABAC <i>Preview</i>"])
    StudioAcctWarn --> DataverseGov

    R2 -->|API / Private Link| G3(["Foundry Prompt Agents GA:<br/>Private Link + BYO Storage +<br/>Microsoft Foundry Governance"])
    R2 -->|Hosted container VNet| G4(["Hosted Agents VNet Egress GA<br/>RFC1918 Subnets<br/>Private CA & Policy <i>Preview</i>"])
    R2 -->|Direct M365/Teams publish| PubRouteWarn["Direct-Publish Caveat:<br/>Requires Public Activity Route<br/>enable_m365_public_endpoint"]
    PubRouteWarn -->|Public route forbidden| NoPath

    R3 -->|Custom container / SDK| G6(["ACA / AKS + M365 Agents SDK GA<br/>+ Agent Governance Toolkit OSS"])
    R3 -->|SOC / Threat defense| G_SecOps(["Security Copilot & Perception GA<br/>Secure AI Agents <i>Private Preview</i><br/>Codename MDASH <i>Preview</i>"])

    style FleetGate fill:#004578,color:#fff
    style G1 fill:#0b6a0b,color:#fff
    style G2 fill:#004578,color:#fff
    style StudioAcctWarn fill:#a52617,color:#fff
    style DataverseGov fill:#0b6a0b,color:#fff
    style G3 fill:#004578,color:#fff
    style G4 fill:#004578,color:#fff
    style PubRouteWarn fill:#8c5e00,color:#fff
    style G6 fill:#4b2070,color:#fff
    style G_SecOps fill:#8c5e00,color:#fff
    style NoPath fill:#a52617,color:#fff
```

</details>

### Validation Summary: Governance & Compliance Path
{: .no_toc }

**Last Validated:** November 24, 2026

| Control Surface | Verified Status (Nov 2026) | Operational Security & Audit Rules | Documentation |
|-----------------|----------------------------|------------------------------------|---------------|
| **Microsoft Agent 365 & Entra Agent ID** | Both **GA** (Agent 365 GA May 1, 2026; E7/G7 or $15/u/mo) | **Entra Agent ID**: `UserEntraToken` is GA for supported Foundry tools; `AgentOnBehalfOfUser` is **Preview** and unsupported on the direct Bot Service route. **Agent 365**: Dynamic Agent Risk (**Public Preview**), MCP gateway per-tool blocking (**Preview**), Shadow AI (**Frontier/Preview**), Dec Action Center (**Private Preview**), Business Analytics (**Frontier**), 7 connected platforms (manual, read-only-by-default inventory) | [Agent 365](https://learn.microsoft.com/en-us/microsoft-agent-365/overview) \| [Entra Agent ID](https://learn.microsoft.com/en-us/entra/agent-id/whats-new-agent-id) |
| **Microsoft Foundry Governance** | Quota/resources **GA**; Manage views, fleet policies & Agent Grid **Preview** | Renamed from *Foundry Control Plane*. Note that inventory registration in Agent 365 and runtime telemetry in Foundry follow separate geo-residency models; use Microsoft OpenTelemetry Distro for Hosted Agents | [Foundry governance](https://learn.microsoft.com/en-us/azure/foundry/control-plane/overview) |
| **M365, Studio, Purview & Dataverse** | RCD, Unified Purview DSPM & Managed Environments **GA** | Restricted SharePoint Search blocked July 31, 2026 -> use **RCD (`GA`)**. Copilot Studio incurs **Purview PAYG** on non-Microsoft channels. Separate 3 audit logs: Purview AI interactions, Dataverse `ConversationTranscript` (30-day default retention, `Bot Transcript Viewer`), and Dataverse SDK row audits. **Studio Dedicated Agent Accounts** (**Frontier / Dec 1 Preview**) share agent identity across users: never store caller PII in shared memory! Manually add **Prompt Columns (`GA`, unaudited)** to Column Security Profiles | [Purview Studio](https://learn.microsoft.com/en-us/purview/ai-copilot-studio) \| [Transcript controls](https://learn.microsoft.com/en-us/microsoft-copilot-studio/admin-transcript-controls) \| [Dataverse security](https://learn.microsoft.com/en-us/power-platform/admin/wp-security-cds) |
| **Foundry VNet & Direct-Publish Ingress** | Hosted VNet egress **GA**; Private CA & Policy egress **Public Preview** | Hosted Agents support BYO VNet injection on RFC1918 subnets (CGNAT docs conflict). **Inbound channel caveat**: there is no Private Link for Bot Service channel traffic; VNet-isolated Foundry projects must publish via `v1` REST with `enable_m365_public_endpoint: true` + `BotServiceRbac`/`BotServiceTenant` | [Foundry VNet](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/virtual-networks) \| [Publish VNet](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/publish-copilot-virtual-network) |
| **Security AI & OSS Governance Middleware** | Perception core **GA**; Secure AI agents **Private Preview**; MDASH **Preview** | **Agent Governance Toolkit** (`v4.1.0` formal GitHub MIT release) is code-level OSS middleware with zero Microsoft managed SLA; enforce runtime/data-plane controls independently and pin verified package hashes | [Agent Governance Toolkit](https://github.com/microsoft/agent-governance-toolkit) |

---

## Multi-Agent Orchestration

**The Trade-off: Specialist Isolation vs. The AI Podcast Problem.** Never split one job across three agents until separate security principals, independent team ownership, or measured accuracy gains justify the extra hops. Keep channel adapters (**M365 Agents SDK** and **Teams SDK**) out of the orchestrator column, and never start a new build on retiring **Foundry Workflows**.

{: .note }
> **Interactive version available.** Pan, zoom, and click nodes below, or [open the full explorer]({{ site.baseurl }}/explorer/?flow=multi-agent){:target="_blank"}.

<div style="border: 1px solid #1f2937; border-radius: 8px; overflow: hidden; margin-bottom: 1.5rem;">
  <iframe src="{{ site.baseurl }}/explorer/?flow=multi-agent&embed=true" style="width: 100%; height: 520px; border: none; background: #0d1117;" title="Multi-Agent Orchestration - Interactive Explorer" loading="lazy"></iframe>
</div>

<details>
<summary>View as static Mermaid diagram</summary>

```mermaid
%%{init: {'theme':'dark'}}%%
flowchart TD
    Start(["Need Multi-Agent Coordination?"]) --> IsMulti{"Separate principals, owners,<br/>or specialist runtimes?"}

    IsMulti -->|No, single agent fits| SingleExit["Keep Single Agent or<br/>Single-Invocation Event Lane"]
    IsMulti -->|Yes, justified split| Q1{"Coordination<br/>topology?"}

    SingleExit --> E_Type{"Event<br/>source?"}
    E_Type -->|SaaS / ERP connectors| E_Logic["Logic Apps Connector Trigger<br/>Agentic Loop <i>Consumption Preview</i>"]
    E_Type -->|Azure events / queues| E_Functions["Event Grid / Functions GA<br/>-> Foundry Responses API"]
    E_Logic --> Out_Single(["Bounded Single-Agent Consumer"])
    E_Functions --> Out_Single

    Q1 -->|Dynamic delegation / A2A| Connected["Connected Specialists & A2A"]
    Q1 -->|Sequential / parallel / Magentic| Workflows["Explicit Workflow Graph"]

    Connected --> C_Platform{"Primary caller<br/>harness?"}
    C_Platform -->|Studio Standard / MCH| C_Studio["Studio Child & Connected Agents<br/>Standard A2A GA / Links <i>Preview</i><br/>1-Hop Limit"]
    C_Platform -->|Customer voice / chat| C_CustConv["Studio Customer Conversation GA<br/>Specialist Sub-Agents + Human Handoff"]
    C_Platform -->|Foundry A2A| C_Foundry["Foundry A2A v1.0 GA / v0.3 <i>Preview</i><br/>Hosted: Single-Turn SendMessage Only"]
    C_Studio --> Out_Mesh(["Validated A2A Version, Hop & Auth"])
    C_CustConv --> Out_Mesh
    C_Foundry --> Out_Mesh

    Workflows -->|Portal visual workflow?| WF_Retire["Foundry Workflows Retires Dec 1, 2026!<br/><i>Preview + Retiring</i>: Export YAML"]
    Workflows -->|Code state graph| W_Framework{"Code Orchestration<br/>Engine?"}
    WF_Retire -->|Reuse YAML in code| W_Framework
    WF_Retire -->|Keep visual designer| E_Logic

    W_Framework -->|Microsoft greenfield| W_AgentFW["Agent Framework 1.0 .NET/Py GA<br/>+ Durable Task Ext GA<br/>Go <i>Public Preview</i>"]
    W_Framework -->|Legacy Microsoft| W_SK["Semantic Kernel: No Sunset<br/>AutoGen: Archived Nov 20, 2026"]
    W_Framework -->|Third-party OSS| W_LangGraph["LangGraph State Graphs<br/>Hosted Python GA or ACA/AKS"]

    W_AgentFW --> Out_Graph(["Durable Checkpointed Workflow Host"])
    W_SK --> Out_Graph
    W_LangGraph --> Out_Graph

    style SingleExit fill:#4b2070,color:#fff
    style Connected fill:#0b6a0b,color:#fff
    style Workflows fill:#8c5e00,color:#fff
    style C_Studio fill:#004578,color:#fff
    style C_CustConv fill:#004578,color:#fff
    style C_Foundry fill:#a52617,color:#fff
    style WF_Retire fill:#a52617,color:#fff
    style W_AgentFW fill:#4b2070,color:#fff
    style W_SK fill:#4b2070,color:#fff
    style W_LangGraph fill:#8c5e00,color:#fff
    style E_Logic fill:#004578,color:#fff
    style E_Functions fill:#004578,color:#fff
```

</details>

### Validation Summary: Multi-Agent Orchestration
{: .no_toc }

**Last Validated:** November 24, 2026

| Pattern | Verified Status (Nov 2026) | Protocol & Migration Constraints | Documentation |
|---------|----------------------------|----------------------------------|---------------|
| **Microsoft Agent Framework 1.0** | Python, C#/.NET & **Durable Task Extension GA**; Go **Public Preview** | Official successor to Semantic Kernel (no sunset date) and **AutoGen (archived Nov 20, 2026)**. Supports Sequential, Concurrent, Handoff, Group Chat, and Magentic graphs. (**M365 Agents SDK** is channel plumbing, never an orchestrator) | [Agent Framework](https://learn.microsoft.com/en-us/agent-framework/overview/) \| [Durable Task Ext](https://techcommunity.microsoft.com/blog/appsonazureblog/durable-task-extension-for-microsoft-agent-framework-is-now-generally-available/4571100) |
| **Foundry Workflows (Retiring)** | **Preview + Retiring Dec 1, 2026** | Portal visual designer and in-portal execution end Dec 1, 2026. Export YAML now: reuse in **Agent Framework** (runnable on Hosted Agents), rebuild visual flows in **Logic Apps**, or replace simple handoffs with **A2A** | [Workflow migration guide](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/workflow#migration-guide) |
| **Foundry A2A Endpoints** | Prompt inbound/outbound **v1.0 GA**; **v0.3 Preview** | Classic `Connected Agents` dropped in v2. Omitting the version header defaults to Preview v0.3. **Hosted Agents A2A** is constrained to single-turn `SendMessage` with no async task polling (Learn lists v1.0 GA while the Nov 18 tools post notes Public Preview coming soon; verify region) | [Enable A2A endpoint](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/enable-agent-to-agent-endpoint) |
| **Copilot Studio Multi-Agent** | Standard child/A2A & **Customer Conversation sub-agents GA**; cross-links **Preview** | 1-hop connected delegation limit. Studio -> Foundry connected agent (**Preview**, Activity protocol), Studio -> Fabric connected-agent route (**Preview**; `Fabric IQ Data MCP` tool is **GA**), and MS Copilot harness external A2A / MCP-A2A publication (**Preview**; no cross-harness Studio bridge) | [Add other agents](https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-add-other-agents) \| [Customer Conversation](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/overview-customer-conversation) |

---

## Upgrade Paths

**The Trade-off: Extending a Seam vs. Crossing a One-Way Cliff.** Copying an agent into a newer harness is neither an in-place upgrade nor reversible, and migrating off Classic Assistants does not carry historical thread state. Check billing cliffs, dropped channels, and dropped tool types before cutting over.

{: .note }
> **Interactive version available.** Pan, zoom, and click nodes below, or [open the full explorer]({{ site.baseurl }}/explorer/?flow=upgrade){:target="_blank"}.

<div style="border: 1px solid #1f2937; border-radius: 8px; overflow: hidden; margin-bottom: 1.5rem;">
  <iframe src="{{ site.baseurl }}/explorer/?flow=upgrade&embed=true" style="width: 100%; height: 420px; border: none; background: #0d1117;" title="Upgrade Paths - Interactive Explorer" loading="lazy"></iframe>
</div>

<details>
<summary>View as static Mermaid diagram</summary>

```mermaid
%%{init: {'theme':'dark'}}%%
flowchart TD
    Start(["Progressive Enhancement & Migrations"]) --> Q1{"Starting<br/>baseline?"}

    Q1 -->|Declarative Agent Builder| DeclCopy["One-Way Copy:<br/>Agent Builder -> Studio GA"]
    Q1 -->|Copilot Studio Standard| Q2{"Studio<br/>bottleneck?"}
    Q1 -->|Foundry / OSS / Redis| Q3{"Legacy code or<br/>service stack?"}

    Q2 -->|Prompt model or Dataverse API| PathBYOM["Extend in Place GA:<br/>Prompt BYOM, Dataverse APIs, /api/mcp"]
    Q2 -->|Specialist Azure reasoning| PathSpecialist["Studio -> Foundry Specialist<br/>Activity Endpoint <i>Public Preview</i>"]
    Q2 -->|Adaptive skills / file sandbox| HarnessGate["FinOps & Channel Gate!<br/>Forfeits USL Waiver; Drops AI Search,<br/>Power Fx, Child Agents & Channels"]

    HarnessGate -->|Approved| HarnessCopy["One-Way Copy <i>Preview</i>:<br/>Standard -> MS Copilot Harness GA"]
    HarnessGate -->|Keep USL waiver / channels| PathBYOM

    Q3 -->|Assistants / Classic v1| MigResponses["Assistants Sunset Passed Aug 26!<br/>Classic Agents v1 Retires Mar 31, 2027<br/>Manual Guide -> Responses API v2 GA"]
    Q3 -->|AutoGen / SK / Workflows| MigAgentFW["AutoGen Archived Nov 20 &<br/>Foundry Workflows Dec 1<br/>-> Agent Framework 1.0 GA"]
    Q3 -->|Azure Cache for Redis| MigRedis["Azure Cache for Redis<br/>-> Azure Managed Redis GA"]

    DeclCopy --> OutStudio(["Cutover Verified: Keep Source Agent Intact"])
    PathBYOM --> OutStudio
    PathSpecialist --> OutStudio
    HarnessCopy --> OutStudio

    MigResponses --> OutCode(["Modern v2 Runtime: Responses, Agent FW & Managed Redis"])
    MigAgentFW --> OutCode
    MigRedis --> OutCode

    style DeclCopy fill:#004578,color:#fff
    style PathBYOM fill:#0b6a0b,color:#fff
    style PathSpecialist fill:#a52617,color:#fff
    style HarnessGate fill:#a52617,color:#fff
    style HarnessCopy fill:#8c5e00,color:#fff
    style MigResponses fill:#a52617,color:#fff
    style MigAgentFW fill:#4b2070,color:#fff
    style MigRedis fill:#004578,color:#fff
```

</details>

### Validation Summary: Upgrade Paths
{: .no_toc }

**Last Validated:** November 24, 2026

| Migration or Seam | Verified Status | Non-Negotiable Cutover Rules | Documentation |
|-------------------|-----------------|------------------------------|---------------|
| **Agent Builder -> Studio** | **GA** (one-way copy) | Copies declarative definition into Copilot Studio while leaving the original M365 agent intact; shifts governance to Power Platform and billing to Studio rules | [Harnesses overview](https://learn.microsoft.com/en-us/microsoft-copilot-studio/harnesses-overview) |
| **Studio Standard -> MS Copilot Harness** | Copy tool **Preview**; target harness **GA** | **One-way copy only** (no reverse transfer). **Forfeits M365 Copilot USL runtime waiver** (bills build/test/eval/run). Drops native Azure AI Search knowledge (rewire via **Foundry IQ tool [`Preview`, max 1]**), Power Fx, child agents, custom entities, manual auth, and SharePoint / WhatsApp / Dynamics Contact Center channels; requires full Dataverse | [Upgrade harness guide](https://learn.microsoft.com/en-us/microsoft-copilot-studio/upgrade-to-microsoft-copilot-from-standard-harness) \| [Foundry IQ in Studio](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/foundry-iq-connect) |
| **Prompt BYOM & Specialist Handoff** | Prompt BYOM **GA**; Studio -> Foundry **Preview** | Standard prompt BYOM uses Chat Completions (excludes GPT-5+) and is **not** a whole-orchestrator swap (primary model picker is per-harness; GPT-5.5 Chat retired Oct 31 on MS Copilot harness). Studio -> Foundry connected agent requires an Activity endpoint and 1-hop limit | [Prompt BYOM](https://learn.microsoft.com/en-us/microsoft-copilot-studio/bring-your-own-model-prompts) \| [Connect Foundry agent](https://learn.microsoft.com/en-us/microsoft-copilot-studio/add-agent-foundry-agent) |
| **Assistants & Classic v1 -> Responses v2** | Assistants sunset **passed Aug 26, 2026**; Classic v1 retires **Mar 31, 2027** | Use the **V1 to V2 migration tool** (`aka.ms/agent/migrate/tool`) to copy v1 definitions and attached `file_search`/`code_interpreter` files, and the **Foundry migration guide** to refactor code. Zero Thread/Run history transfers (`Threads -> Conversations`, `Messages -> Items`, `Runs -> Responses`). Dropped tools: `Azure Functions` (-> Remote MCP), `Connected Agents` (-> A2A), `Deep Research` (`o3-deep-research` retired Nov 19) | [Foundry migration guide](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/migrate) \| [V1 to V2 migration tool](https://aka.ms/agent/migrate/tool) |
| **AutoGen & Redis Migrations** | **Agent Framework 1.0 GA**; **Azure Managed Redis GA** | **AutoGen** archived Nov 20, 2026 -> Agent Framework 1.0. **Azure Cache for Redis** Enterprise/Flash retires Mar 31, 2027 (Basic/Std/Premium Sept 30, 2028) -> Azure Managed Redis (Flash Optimized lacks vector search) | [AutoGen archive](https://github.com/microsoft/autogen) \| [Redis retirement FAQ](https://learn.microsoft.com/en-us/azure/azure-cache-for-redis/retirement-faq) |

---

## Lifecycle Check

**The Trade-off: Launching Before Sunset vs. Surviving Your Operating Horizon.** Going live two days before a December 1 retirement is an outage schedule, not a launch plan. Separate release maturity (`GA`, `Public Preview`, `Frontier`) from retirement horizon, and include migration buffer across every model, SDK, and tool dependency.

{: .note }
> **Interactive version available.** Pan, zoom, and click nodes below, or [open the full explorer]({{ site.baseurl }}/explorer/?flow=lifecycle){:target="_blank"}.

<div style="border: 1px solid #1f2937; border-radius: 8px; overflow: hidden; margin-bottom: 1.5rem;">
  <iframe src="{{ site.baseurl }}/explorer/?flow=lifecycle&embed=true" style="width: 100%; height: 420px; border: none; background: #0d1117;" title="Lifecycle Check - Interactive Explorer" loading="lazy"></iframe>
</div>

<details>
<summary>View as static Mermaid diagram</summary>

```mermaid
%%{init: {'theme':'dark'}}%%
flowchart TD
    Start(["Pre-Flight Lifecycle & Retirement Gate"]) --> Q0{"Exact capability<br/>maturity & state?"}

    Q0 -->|GA| GA_Path["GA Candidate<br/>Check 18 / 12 / 6-Mo Model Window"]
    Q0 -->|Public Preview| Preview_Path["Public Preview Candidate<br/>No SLA; Plan Fallback"]
    Q0 -->|Frontier / Private Preview| Frontier_Path["Frontier / Private Preview<br/>Check Tenant Enrollment"]
    Q0 -->|Retiring / Retired| Dep_Path["Retiring or Passed Sunset!<br/>Block Net-New Builds"]

    GA_Path --> GA_Deadline{"Sunset within operating<br/>horizon + buffer?"}
    GA_Deadline -->|No, horizon clear| Proceed_GA(["Proceed: Supported GA + Alerts"])
    GA_Deadline -->|Yes, inside horizon| Migrate["Build on Successor &<br/>Schedule State Cutover"]

    Preview_Path --> Preview_Gate{"Not retiring & fallback<br/>+ risk owner signed?"}
    Frontier_Path --> Preview_Gate
    Preview_Gate -->|Yes, bounded + fallback| Proceed_Preview(["Proceed: Scoped Preview + Seam"])
    Preview_Gate -->|Retiring e.g. Workflows Dec 1| Migrate
    Preview_Gate -->|Ineligible / GA-only rule| Block(["Block Deployment"])

    Dep_Path --> Dep_Successor{"Verified successor<br/>& cutover ready?"}
    Dep_Successor -->|Yes| Migrate
    Dep_Successor -->|No| Block

    style GA_Path fill:#0b6a0b,color:#fff
    style Proceed_GA fill:#0b6a0b,color:#fff
    style Preview_Path fill:#8c5e00,color:#fff
    style Proceed_Preview fill:#8c5e00,color:#fff
    style Frontier_Path fill:#4b2070,color:#fff
    style Migrate fill:#8c5e00,color:#fff
    style Dep_Path fill:#a52617,color:#fff
    style Block fill:#a52617,color:#fff
```

</details>

### Validation Summary: Lifecycle & Retirement Ledger
{: .no_toc }

**Last Validated:** November 24, 2026

* **Foundry Model Retirement Notice Policy ([concepts/model-retirements](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-retirements) \| [retirement schedule](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-retirement-schedule)):** **18 months** is standard for Azure OpenAI / Microsoft GA models, **not** universal: partner GA models (Anthropic, DeepSeek, Fireworks, Mistral) carry a **12-month** minimum, and xAI **Grok 4.7+** carries a **6-month** minimum. **Provisioned (PTU) deployments require manual migration** (no automatic version rollover), and retired endpoints return `410 Gone`.
* **Passed Cutoffs (Block all new builds; complete emergency cutovers):**
  * **2025-12-31:** Bot Framework SDK support ended -> **M365 Agents SDK (`GA`)**
  * **2026-06-30:** Copilot Studio for Teams app classic chatbot creation -> **Copilot Studio web app**
  * **2026-07-15:** Classic Content Understanding portal -> **Azure Content Understanding (`2025-11-01` GA)**
  * **2026-07-30:** **GitHub Models retired** -> **Microsoft Foundry Models** ([GitHub Models](https://docs.github.com/en/github-models))
  * **2026-07-31:** **Restricted SharePoint Search (RSS)** new enablement blocked -> **Restricted Content Discovery (`RCD`, `GA`)**
  * **2026-08-26:** **Azure OpenAI Assistants API** & **`azure-ai-inference` beta SDK** documented sunset -> **Responses API / Foundry Agents v2** & **`openai` v1 SDK** ([Navigate from classic](https://learn.microsoft.com/en-us/azure/foundry/how-to/navigate-from-classic))
  * **2026-08-31:** **GitHub Spark retired** -> **Copilot in the cloud / CMR / Power Apps Code Apps**
  * **2026-10-14:** **Azure OpenAI On Your Data** retired -> **Foundry IQ (`2026-10-01` GA REST)**
  * **2026-10-23:** **Azure Communication Services standalone PSTN/telephony** limited onboarding (retires **2028-09-30**) -> **Teams Phone Extensibility or Twilio/carrier**
  * **2026-11-01:** **AI Builder** seeded credits & legacy add-on renewals ended -> **Copilot Credits**
  * **2026-11-06:** Foundry legacy **`FabricTool` retired** -> **`FabricIQPreviewTool` (`Public Preview`)** or direct Data Agent MCP
  * **2026-11-15:** **Dataverse for Teams** net-new environment creation blocked -> **Microsoft Dataverse**
  * **2026-11-19:** **`o3-deep-research` retired** (and Studio `GPT-5.5 Chat` retired Oct 31 on MS Copilot harness)
  * **2026-11-20:** **AutoGen archived** -> **Microsoft Agent Framework 1.0 (`GA`)**
* **Upcoming Cutoffs (Gate architecture horizons today):**
  * **2026-12-01:** **Foundry Workflows (`Preview + Retiring`)** visual designer & portal execution retire -> **Agent Framework 1.0**, **Logic Apps**, or **A2A**
  * **2026-12-09 & 2026-12-31:** Copilot Anthropic admin toggle change (`Dec 9`) & legacy Copilot scheduled prompts cutoff (`Dec 31`)
  * **2027-01-01:** **CCCU, ACU & GitHub Prepurchase** become **EA/CSP only** (MCA-E & Web Direct cut off -> evaluate **Azure AI Flex Plan**)
  * **2027-01-31 & Feb 2027:** Standalone Power BI Copilot previews (`Jan 2027`), legacy **Fabric Ontology** (`Jan 31, 2027`), and **Power BI Q&A** (`Feb 2027`)
  * **2027-03-31:** **Foundry Agents Classic (v1)** retires ([manual guide](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/migrate)) & **Azure Cache for Redis Enterprise/Flash** retires (disabled `Apr 1`; Basic/Std/Prem `2028-09-30`) -> **Azure Managed Redis (`GA`)**

---

## IQ Layer Selection

**The Trade-off: One Umbrella Brand vs. Four Distinct Boundaries.** Introduced at Ignite on November 17, 2026, **Microsoft IQ** is the enterprise context platform uniting four standalone layers (**Work IQ**, **Foundry IQ**, **Fabric IQ**, and **Web IQ**). Microsoft IQ is an umbrella, never a fifth product, and **Business Plugins (`Frontier`)** package reusable skills across layers without merging their auth or billing rules.

{: .note }
> **Interactive version available.** Pan, zoom, and click nodes below, or [open the full explorer]({{ site.baseurl }}/explorer/?flow=iq-layer){:target="_blank"}.

<div style="border: 1px solid #1f2937; border-radius: 8px; overflow: hidden; margin-bottom: 1.5rem;">
  <iframe src="{{ site.baseurl }}/explorer/?flow=iq-layer&embed=true" style="width: 100%; height: 420px; border: none; background: #0d1117;" title="IQ Layer Selection - Interactive Explorer" loading="lazy"></iframe>
</div>

<details>
<summary>View as static Mermaid diagram</summary>

```mermaid
%%{init: {'theme':'dark'}}%%
flowchart TD
    Start(["Microsoft IQ Umbrella: GA Nov 17, 2026"]) --> Domain{"Which intelligence<br/>domain?"}

    Domain -->|Enterprise docs & corpora| FIQ["Foundry IQ: Azure AI Search<br/>2026-10-01 REST GA<br/>Portal & RemoteTool MCP <i>Preview</i>"]
    Domain -->|M365 collab + D365/PP records| WIQ["Work IQ: APIs, Studio &<br/>Business Apps GA Nov 18<br/>Foundry Tool & ERP <i>Preview</i>"]
    Domain -->|Analytics, BI & ontology| FBIQ["Fabric IQ: Data Agent & IQ MCP GA<br/>Workload, Ontology & Views<br/><i>Public Preview</i>"]
    Domain -->|Live public web| WEBIQ["Web IQ: Broadly GA Nov 17<br/>Scopes on Auto <i>Preview</i><br/>Commerce <i>Private Preview</i>"]
    Domain -->|Multiple domains| Multi["Combine Standalone Layers<br/>Business Plugins <i>Frontier</i>"]

    FIQ --> FIQ_Detail["Direct 2026-10-01 REST GA vs<br/>2026-11-01-preview Retriever 1"]
    WIQ --> WIQ_Detail["REST, A2A, MCP & Dataverse Ask API<br/>Delegated Entra / OBO Mandatory"]
    FBIQ --> FBIQ_Detail["Read-Only Data Agent & 6-Tool IQ MCP<br/>Warning: Link to Fabric Strips RLS"]
    WEBIQ --> WEBIQ_Detail["REST, MCP & SDKs; Powers Foundry Web Search<br/>Foundry IQ web KB Still Uses Bing"]

    Multi --> FIQ_Detail
    Multi --> WIQ_Detail
    Multi --> FBIQ_Detail
    Multi --> WEBIQ_Detail

    FIQ_Detail --> License1["Search Capacity + Retrieval &<br/>AOAI Planning Tokens"]
    WIQ_Detail --> License2["Copilot Credits; Foundry MCP<br/>Route Needs M365 Seat"]
    FBIQ_Detail --> License3["Paid Fabric F2+ or P1+<br/>Capacity Units"]
    WEBIQ_Detail --> License4["Paid Azure Subscription<br/>Azure Credits Excluded"]

    License1 --> Combine(["Reconcile Principal, Egress, Citations & Multi-Wallet"])
    License2 --> Combine
    License3 --> Combine
    License4 --> Combine

    style FIQ fill:#004578,color:#fff
    style WIQ fill:#4b2070,color:#fff
    style FBIQ fill:#a52617,color:#fff
    style WEBIQ fill:#0b6a0b,color:#fff
    style Multi fill:#8c5e00,color:#fff
    style Combine fill:#0b6a0b,color:#fff
```

</details>

### Validation Summary: IQ Layer Selection
{: .no_toc }

**Last Validated:** November 24, 2026

| IQ Layer | Verified Status & Source Conflicts (Nov 2026) | Identity, Billing & Non-Shoeboxed Boundaries | Documentation |
|----------|-----------------------------------------------|----------------------------------------------|---------------|
| **Foundry IQ (formerly Azure AI Search)** | **`2026-10-01` REST GA**; Portal, Foundry `RemoteTool` MCP (`2026-11-01-preview`), **Microsoft Retriever 1** (`auto`), Remote sources & Purview label trimming **Public Preview** (*Serverless tier conflict*: Learn Nov 2026 says GA; Ignite blog says Dec 2026) | Workload RBAC + `x-ms-query-source-authorization` user ACL token; billed on Search tier + retrieval/rerank + AOAI tokens. **Not** a conversational memory store and **Dataverse is not a native KB source** | [What is Foundry IQ](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/what-is-foundry-iq) \| [Agentic retrieval](https://learn.microsoft.com/en-us/azure/search/agentic-retrieval-overview) |
| **Work IQ** | APIs (Chat, Context, Tools, Workspaces), Studio (**writes ON by default** on MS Copilot harness) & **Business Applications in Work IQ (`GA` Nov 18: CRM, Power Apps, `/api/iq/v1.0/` Ask API)** **GA**; Foundry tool, **D365 ERP** & Cowork **Preview** (*MCP `retrieve` conflict*: Ignite blog GA vs. Learn **Public Preview** banner) | **Delegated Entra / OBO mandatory (no app-only SPN)**. Direct APIs bill **Copilot Credits** independent of M365 seat, while Foundry Work IQ MCP quickstart requires an M365 Copilot seat per user | [Microsoft IQ launch](https://azure.microsoft.com/en-us/blog/introducing-the-new-microsoft-iq-putting-your-organizations-intelligence-to-work-in-every-agent/) \| [Work IQ MCP](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/work-iq/mcp/overview) \| [Business Apps GA](https://www.microsoft.com/en-us/dynamics-365/blog/it-professional/2026/11/18/business-applications-work-iq-generally-available/) |
| **Fabric IQ** | **Fabric Data Agent**, **Fabric IQ MCP Server** (6 Power BI tools), Semantic Models, Graph (core) & Operations Agent **GA**; Parent **Fabric IQ workload**, **Ontology**, **Semantic views** & Foundry `FabricIQPreviewTool` **Public Preview** | Paid **F2+ or P1+** capacity. Fabric IQ MCP requires delegated user OAuth (no SPN); Published Data Agent MCP accepts user or SPN. **Strictly read-only**; OneLake shortcuts from Dataverse strip Dataverse RLS/FLS | [Fabric IQ overview](https://learn.microsoft.com/en-us/fabric/iq/overview) \| [Data Agent MCP](https://learn.microsoft.com/en-us/fabric/data-science/data-agent-mcp-server) |
| **Web IQ** | **Core APIs & Auto broadly GA (Nov 17, 2026; waitlist removed)**; **Scopes on Auto Public Preview**; **Commerce Private Preview** | Paid Azure subscription required (**Azure credits do not apply**); public data boundary only. Powers GA Foundry `Web Search` tool, whereas Foundry IQ's `web` KB source still uses Grounding with Bing outside Azure geo boundaries | [Web IQ GA announcement](https://blogs.bing.com/webiq/2026/11/web-iq-is-now-broadly-available-build-better-agents-that-keep-up-with-the-world/) |

---

## Using This Guide
{: .no_toc }

**How to navigate:** Walk **Complete Decision Flow** for end-to-end intake, then validate specific constraints in **Data Grounding**, **Complexity**, **Budget & Timeline**, **Governance**, **Multi-Agent**, **Upgrade Paths**, **Lifecycle Check**, and **IQ Layer Selection**.

**Diagram conventions:** Diamonds = decision gates, Rectangles = candidate capabilities, Rounded stadiums = entry/exit states. **Inline dark palette:** `#004578` = Microsoft managed core, `#4b2070` = developer/identity/SDK seams, `#0b6a0b` = low-friction/GA exits, `#8c5e00` = medium load/Preview/FinOps gates, `#a52617` = high-control/cliff/retirement warnings (`color:#fff` throughout).

---

**Last Updated:** November 24, 2026
**Next:** [Evaluation Criteria]({{ '/docs/evaluation-criteria' | relative_url }}) to score complexity, delivery skills, multi-wallet TCO, governance, and scale

## Next Steps
{: .no_toc }

- **Side-by-side matrices:** [Feature Comparison]({{ '/docs/feature-comparison' | relative_url }})
- **Applied workload blueprints:** [Scenarios]({{ '/docs/scenarios' | relative_url }}) & [Implementation Patterns]({{ '/docs/implementation-patterns' | relative_url }})
- **Full interactive canvas:** [Decision Explorer]({{ '/docs/visual-explorer' | relative_url }})

---

