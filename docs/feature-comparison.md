---
layout: default
title: Feature Comparison
nav_order: 9
description: Comprehensive side-by-side technology comparisons
---

# Feature Comparison
{: .no_toc }

{: .note }
Detailed side-by-side comparisons of Microsoft AI technologies. Use this page after you’ve clarified requirements in the [Decision Framework]({{ '/docs/decision-framework' | relative_url }}), so the tables confirm trade-offs (rather than driving the decision by brand names alone).

{: .note }
**Sanity check before you compare:** If the work is deterministic, repeatable, or can be expressed as a clear function/workflow, **don’t use an agent**. Use a workflow, API integration, or traditional code. Agents are best when the task is ambiguous, multi-step, and conversational, where the steps can’t be fully specified up front.[^when-not-agent]

---

## Table of contents
{: .no_toc .text-delta }

1. TOC
{:toc}

---

## Comprehensive Platform Comparison

Quick view of core platforms (M365 Copilot, Studio, Foundry, Agent Framework, Logic Apps) across UX, governance, orchestration, and hosting trade-offs.

**How to use this section:** Start with the columns that match your trust boundary and channel needs, then compare orchestration and governance features to validate whether you should stay in SaaS, step into low-code, or move to pro-code.

| Feature | M365 Copilot | Copilot Studio | Microsoft Foundry (Azure) | **Microsoft Agent Framework** | **AG-UI Protocol** | Microsoft Foundry Agent Service | M365 Agents SDK / Teams SDK | **Azure Logic Apps** |
|---------|--------------|----------------|------------------|------------------------------|----------------------------|------------------------|-----------------|----------------------|
| **User Experience** | Microsoft Copilot app & M365 apps (Home & Office in Copilot GA; Cowork GA; Word/Excel/PPT agents unbadged setup / Frontier FAQ[^frontier-agents]) | Custom channels (Standard: 13+ channels; Microsoft Copilot harness: Teams/M365/Web; Customer Conversation: voice/chat GA) | Custom apps, SPA/web, voice, APIs | Embedded in apps | UI transport protocol (pair with Agent Framework or Foundry Hosted Agents `Invocations` SSE; not an orchestrator) | Custom apps + **Direct M365/Teams Publish (GA)** (4 caveats); Autopilot **Frontier Preview** | Copilot/Teams/Web/Slack (Teams SDK for Teams-first; Agents SDK for multichannel) | **Custom/Conversational & event workflows** |
| **Build Approach** | No-build (consume) or Declarative Agent + API/MCP actions | Low-code to pro-code (`msagent` CLI Public Preview); 3 harnesses | Code-first | Pro-code (orchestration SDK: .NET/Python GA; Go Public Preview) | Pro-code UI protocol adapters (Python/JS; .NET/Go prerelease) | Prompt, Voice (GA API; Portal Preview), Ephemeral Responses (GA), & Hosted Agents (GA: Python/C#) | Pro-code channel & Activity plumbing | **Visual designer + code** |
| **Data Boundary** | M365 tenant (Cowork commercial DLP supported; GCC excludes DLP) | Power Platform / **Dataverse** (RLS/FLS) + connector boundaries | Azure landing zone | Any | Inherits host runtime | Azure landing zone (Hosted VNet egress GA; direct M365 publish uses IP-filtered public Activity route) | M365 or Azure | **Azure** |
| **Governance** | Tenant-integrated + **Agent 365 (GA)** Registry lifecycle[^agent-registry] | Power Platform Managed Environments + **Purview** (PAYG for non-M365 channels) + Dataverse transcript controls | **Microsoft Foundry governance** (formerly Control Plane) + Azure RBAC/Policy | Application-level (+ optional Agent Governance Toolkit MIT OSS) | Inherits host app controls; approvals via middleware | Foundry governance + **Entra Agent ID (GA)** + Agent 365 | Tenant or workload + Entra Agent ID | **Azure RBAC** |
| **Admin Center** | M365 admin center (`Agents -> All agents`) | Power Platform admin center + M365 Agent 365 | Azure portal / Foundry portal | Application-level | Host platform | Azure / Foundry portal + Agent 365 | M365 admin center / Azure portal | **Azure portal** |
| **Licensing Model** | Per-user ($30 M365 Copilot / $99 E7 / $15 Agent 365); PAYG Copilot Credits | Standard: conditional USL or Copilot Credits; **Microsoft Copilot harness: Copilot Credits for build/test/eval/run (no USL waiver)**[^p3-licensing] | Azure consumption (tokens, PTU, compute) | Open-source (free SDK) | Open-source adapters (no license) | Azure consumption (tokens, tools, Hosted vCPU/GiB-hr) | Included (Azure Bot Service / app compute separate) | **Consumption (agent loop Preview) or Standard (status unstated)** |
| **Extensibility** | Declarative Agent API/MCP actions; package `agentConnectors`; Copilot Retrieval API (GA) & Search API (Preview)[^search-api] | 1,000+ connectors, **Dataverse Custom APIs**, MCP (Std GA / M365 harness Preview), A2A | Full custom + Foundry Toolboxes (GA) + MCP/A2A | Workflow graphs, checkpoints, **Durable Task Extension (GA)** | Streaming, tool rendering, approvals, shared state | Built-in tools, MCP, A2A (Prompt v1.0 GA; Hosted single-turn constrained) | Full custom (BYO orchestrator) | **1,400+ connectors + MCP Server (Preview)** |
| **Deployment** | Microsoft-managed (plus **CMR GA** for managed SPA workbenches) | Microsoft-managed SaaS | Self-managed or managed PaaS | Self-managed (or Foundry Hosted Agents) | Self-hosted or Foundry Hosted `Invocations` | Microsoft-managed PaaS | Self-managed (Azure / containers) | **Self-managed (Azure)** |
| **Time to Value** | Immediate | Days to weeks | Weeks to months | Weeks (with dev skills) | Weeks (front-end + back-end) | Days (Prompt) to weeks (Hosted) | Weeks | **Days to weeks** |
| **Skill Level** | End user / Admin | Maker to pro developer | Developer / AI engineer | Developer (C#, Python, Go) | Full-stack developers | Developer / AI engineer | Developer | **Integration developer** |
| **Orchestration** | Managed by Copilot | Harness-managed + Agent Flows (GA) + connected agents (Preview) | Custom | **Graph-based (Executors + Edges)** | Inherits host orchestrator | Managed Prompt/Voice or BYO Hosted | BYO orchestrator (channel layer only) | **Visual agentic workflow** |
| **Checkpointing** | N/A | Durable flows via Agent Flows / Power Automate | Custom | **Yes (built-in + Durable Task GA)** | Inherits from orchestrator | Managed threads / background responses | Via inner orchestrator | **State management** |
| **AI Agent Workflows** | Cowork (GA) | Agent Flows (GA) | Foundry Agent Service[^aafs-triggers] (**Foundry Workflows retires Dec 1, 2026**) | **Yes (GA .NET/Python)** | N/A (UI protocol) | ✅ Yes (Prompt/Hosted; portal Workflows retires Dec 1, 2026) | Via inner orchestrator | **✅ Yes: "agentic workflows" with an "agent loop"**[^logicapps-agents] |
| **MCP Support** | Consumer via Declarative Agent / `agentConnectors` | Outbound Standard GA; M365 harness Preview; Inbound publish Preview | Consumer & Producer (`MCPTool` GA; Dataverse OAuth passthrough **Frontier**) | Consumer & Producer | N/A | Consumer (`MCPTool` GA) | Via inner orchestrator | **✅ Server (Preview)**[^logicapps-mcp] |
| **Latency Profile** | Measure end-to-end (depends on grounding & connectors) | Measure end-to-end (harness + connectors + tools) | Measure end-to-end (model, PTU vs PAYG, region) | Depends on graph hops & models | SSE streaming (depends on backend) | Measure end-to-end (Prompt vs Hosted cold/warm) | Depends on channel & inner engine | Workflow processing |
| **Best For** | Enterprise productivity & zero-build adoption | Maker/fusion agents, Dataverse & M365 workflows, customer voice/chat | Custom AI apps, model ops, private networking | **Stateful code-first multi-agent graphs** | Custom interactive UI transport | Managed pro-code agents with stable endpoints | Custom channel UX (Teams SDK) or multichannel adapters (Agents SDK) | **Enterprise integration + AI** |

[^frontier-agents]: Word, Excel, and PowerPoint Agents setup guide specifies a paid M365 Copilot license and Anthropic enablement without a Frontier gate or explicit GA banner, while the RAI FAQ still retains Frontier wording. **Office in Copilot** is a separate GA surface. Sources: [Word/Excel/PowerPoint Agents](https://learn.microsoft.com/en-us/copilot/manage/wordexcelppt-agents), [Word/Excel/PowerPoint Agents FAQ](https://learn.microsoft.com/en-us/copilot/manage/faq-wordexcelppt-agents).
[^agent-registry]: Agent Registry lifecycle actions in Microsoft Agent 365. Source: [Agent Registry overview](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/agent-registry-overview).
[^search-api]: Copilot Retrieval API (`POST /v1.0/copilot/retrieval`, GA) returns security-trimmed chunks from one source per call; Copilot Search API (`POST /beta/copilot/search`, Preview) provides OneDrive hybrid discovery. Source: [Microsoft 365 Copilot Search API overview](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/api/ai-services/search/overview).
[^when-not-agent]: Agent Framework guidance on when *not* to use an agent (prefer deterministic functions/workflows). Source: [Microsoft Agent Framework overview](https://learn.microsoft.com/en-us/agent-framework/overview/).
[^aafs-triggers]: *What is Microsoft Foundry Agent Service?*, Microsoft Learn. Source: [Foundry Agent Service overview](https://learn.microsoft.com/en-us/azure/foundry/agents/overview).
[^logicapps-agents]: Microsoft's official term is **"agentic workflows"**, built around an **"agent loop."** Status splits by hosting model: **Consumption agentic workflows are explicitly in preview**; **Standard** carries no preview banner on the agent loop itself, yet Microsoft never explicitly states Standard is GA and specific Standard capabilities remain Preview. Source: [Logic Apps agentic workflow concepts](https://learn.microsoft.com/en-us/azure/logic-apps/agent-workflows-concepts).
[^aafs-mcp]: *What is Microsoft Foundry Agent Service?*, Microsoft Learn. Source: [Foundry Agent Service overview](https://learn.microsoft.com/en-us/azure/foundry/agents/overview).
[^logicapps-mcp]: *Set up Standard logic apps as remote MCP servers (Preview)*, Microsoft Learn. Source: [Set up Standard logic apps as remote MCP servers](https://learn.microsoft.com/en-us/azure/logic-apps/create-model-context-protocol-server-standard).
[^p3-licensing]: **Two prepurchase plans, plus the January 1, 2027 MCA-E transition.** The **Copilot Credit Pre-Purchase Plan** buys **CCCUs** against eligible Copilot Credit usage. The **Microsoft Agent Prepurchase Plan** buys **ACUs** against eligible services across **Microsoft Foundry, Microsoft Copilot Studio, Copilot Cowork, Microsoft Fabric, and GitHub** (1-year term, auto-renew on by default, all purchases final). Burn precedence: Foundry PTU Reservations -> Fabric Capacity Reservations -> Copilot Credit Prepurchase Plan -> Microsoft Agent Prepurchase Plan. Starting **January 1, 2027**, new purchases and renewals of both plans are restricted to EA/CSP; **MCA-E** customers move to **AI Flex Plan**. Sources: [Copilot Credit Pre-Purchase Plan](https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/copilot-credit-p3), [Microsoft Agent Prepurchase Plan](https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/agent-pre-purchase), [AI Flex Plan](https://learn.microsoft.com/en-us/azure/cost-management-billing/benefits/flex-plan/flex-plan-overview).

---

## Developer Agent Comparison
{: .tech-heading }

The comparison below covers four developer-agent roles: asynchronous repository work, parallel development-session coordination, Azure reliability operations, and supported application-stack modernization. GitHub Copilot cloud agent is **the remote worker**, GitHub Copilot app is **the dispatch desk**, Azure SRE Agent is **the reliability engineer**, and GitHub Copilot Modernization is **the renovation crew**. Their capabilities overlap; their primary jobs differ.

| Feature | GitHub Copilot cloud agent | GitHub Copilot app | Azure SRE Agent | GitHub Copilot Modernization |
|---------|----------------------------|--------------------|-----------------|------------------------------|
| **Primary Role** | Asynchronous repository research, planning, code changes, and pull requests in a GitHub Actions-powered environment | Desktop control surface for parallel agent-driven development and GitHub pull-request lifecycle management | Azure operational investigation, diagnosis, and approved remediation | Modernization solution delivered through complementary IDE extensions and the Modernize CLI, not a standalone agent product |
| **Execution Surface** | GitHub-hosted **cloud sandboxes (GA Oct 28, 2026)** or GitHub Actions; resumes across clients and spans repos in one org | Local repository, dedicated worktree, or GitHub-hosted cloud sandbox (**GA Oct 28, 2026**) | Configured Azure resources, telemetry, connectors, and operational controls | IDE extensions for developer execution; Modernize CLI for portfolio assessment, planning, and orchestration |
| **Planning and Autonomy** | Can research a repository, create a plan, change code, and open a pull request; **GitHub Agentic Workflows (`gh-aw`, GA Oct 28)** compiles Markdown to locked Actions YAML | **GitHub Copilot app session modes: Interactive, Plan, and Autopilot**; model and reasoning-effort selection per session[^gh-app-modes] | Investigation and action scope follow configured permissions and approvals | Assessment and modernization plans guide transformations; developers choose and review the work to execute |
| **Parallelism and Isolation** | Separate cloud-agent sessions; cloud sandboxes span repositories within an org; Actions runner stays repo-scoped | Multiple isolated sessions in parallel (branch/worktree or cloud sandbox) | Multiple investigations can run within configured service and quota boundaries | Modernize CLI coordinates assessment across multiple applications; IDE work remains project/repository scoped |
| **GitHub Workflow** | Tasks begin from issues, PR comments, prompts, or automations; **Agentic Autofix (GA Oct 15)** opens draft PRs for default-branch CodeQL alerts on a separate Code Security AI Credit budget | Browse issues/PRs, start sessions, review diffs and CI, comment or request fixes (**Azure Repos code review GA Nov 17; ADO desktop app Preview**), and use Agent Merge | Use governed issues or incident records as the handoff to coding workflows; no direct unattended SRE-to-coding-agent loop is assumed | Produces reviewed code and deployment changes flowing through normal branches, builds, tests, scans, and pull requests |
| **Steering and Review** | Developers manage sessions and decide whether to create or merge the pull request | Steer and archive sessions, switch modes/models, review diffs/comments, inspect CI | Human approval gates remain required for consequential actions | Human review remains mandatory; successful transformation does not guarantee production readiness |
| **Modernization Scope** | General-purpose repository work; no modernization-specific guarantee | General-purpose session and PR management | Operations, not application framework modernization | Java, .NET, and C++ language/framework/tool upgrades; supported .NET/Java Azure migration; dependency/runtime upgrades, OpenRewrite transformations, CVE remediation, containerization, IaC |
| **Feature-Level Status** | **Cloud agent & cloud sandboxes GA** on paid Copilot plans (AI Credits $0.01/credit; legacy annual Pro/Pro+ PRUs until expiry; sandbox compute billed starting Nov 23) | App **GA** on paid/eligible plans; **Copilot CLI GA** (Entra sign-in **Public Preview**) | **No preview banner; production billing in Azure Agent Units (AAUs)** (4 AAU/agent-hour always-on until **deleted**, plus active usage). Microsoft does not publish an explicit GA statement | IDE language/framework/tool upgrades **GA** for .NET, Java, and C++; IDE Azure migration **GA** for .NET and Java; Modernization CLI **Public Preview** |

**Where the Microsoft Copilot SDK fits:** none of the four columns above is the *embedding* story. The **Microsoft Copilot SDK 2.0** (renamed October 28, 2026 from GitHub Copilot SDK, **GA** across Node.js/TypeScript, Python, Go, .NET/C#, Java, and Rust on a Rust-backed multi-session core at [`microsoft/copilot-sdk`](https://github.com/microsoft/copilot-sdk)) embeds the agent runtime inside your own application. **Foundry Hosted Agents (GA) supports Python and C# only**, so Node.js/TypeScript, Go, Java, or Rust SDK apps default to customer-operated hosting (Azure Container Apps or AKS) while Python/C# can use Foundry Hosted Agents.[^copilot-sdk-seam]

[^gh-app-modes]: These are **session modes inside the GitHub Copilot desktop app**, unrelated to **Copilot Autopilot (Frontier Preview)** in Microsoft 365 or **Windows Autopilot**. Source: [GitHub Copilot app](https://docs.github.com/en/copilot/concepts/copilot-surfaces/github-copilot-app).
[^copilot-sdk-seam]: Microsoft Copilot SDK 2.0 (formerly GitHub Copilot SDK) is GA in six languages, supports BYOK and Azure Managed Identity via `bearerTokenProvider`, and runs in-process or as a shared multi-session runtime (`mode: "empty"`). Foundry Hosted Agents supports Python (3.13/3.14) and C# (.NET 10) only. Sources: [Microsoft Copilot SDK](https://github.com/microsoft/copilot-sdk), [Foundry hosted agents](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/hosted-agents).

**Sources:** [GitHub Copilot cloud agent](https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-on-github); [GitHub Copilot app](https://docs.github.com/en/copilot/concepts/copilot-surfaces/github-copilot-app); [agent sessions](https://docs.github.com/en/copilot/how-tos/github-copilot-app/agent-sessions); [issues and pull requests](https://docs.github.com/en/copilot/how-tos/github-copilot-app/managing-issues-and-pull-requests); [Azure SRE Agent](https://learn.microsoft.com/en-us/azure/sre-agent/overview); [GitHub Copilot Modernization](https://learn.microsoft.com/en-us/azure/developer/github-copilot-app-modernization/overview) (updated June 12, 2026).

---

## Workflow Orchestration Platform Comparison

**Agentic workflows** automate business processes and orchestrate AI agents through deterministic sequences with AI integration. Microsoft provides three primary technologies for different development approaches and team skills.

Use this matrix to choose between Agent Framework Workflows, Logic Apps Agentic Workflows, and Copilot Studio agent flows based on skills, hosting, connectors, and checkpointing needs.

### Technology Options
{: .no_toc }

| Feature | **Agent Framework Workflows** | **Logic Apps Agentic Workflows** | **Copilot Studio Agent Flows** |
|---------|------------------------------|-----------------------------------|--------------------------------|
| **Approach** | Pro-code (C#, Python) | Visual designer + code | Low-code (natural language/visual) |
| **Architecture** | Graph-based (Executors + Edges) | Workflow designer + connectors | Workflow designer + connectors |
| **Checkpointing** | ✅ Yes (built-in) | ✅ Yes (state management) | ❌ No |
| **Type Safety** | ✅ Yes (compile-time) | ⚠️ Partial (schema validation) | ⚠️ Partial (schema validation) |
| **AI Integration** | Native (\IChatClient\) | Azure OpenAI, Microsoft Foundry (Azure), Microsoft Foundry Agent Service | Azure OpenAI, Microsoft Foundry (Azure), Microsoft Foundry Agent Service |
| **Connectors** | Custom code (any API) | 1,400+ connectors + custom code | 1,000+ (Power Platform) |
| **Hosting** | Self-managed (Azure) | Azure Portal | Microsoft SaaS (managed) |
| **Licensing** | Open-source (free SDK) | Azure consumption/Standard | Copilot Studio Credits |
| **DevOps** | ✅ Yes (code-based CI/CD) | ✅ Yes (GitHub Actions, Azure DevOps) | ✅ Yes (Pipelines, GitHub Actions, Azure DevOps) |
| **MCP Server** | ⚠️ Custom | ✅ Yes (Preview) | ✅ Yes (Preview) |
| **Status** | GA | **Consumption agentic workflows explicitly in preview; Standard carries no preview banner on the agent loop, but Microsoft never states Standard is GA and some Standard capabilities are marked preview**[^logicapps-agents] | GA |
| **Best For** | Multi-agent orchestration + checkpointing | Enterprise integration + AI agents | Fast automation within Studio agents |

**Sources:**
- [Agent Framework Workflows](https://learn.microsoft.com/en-us/agent-framework/overview/)
- [Logic Apps Agent Workflows](https://learn.microsoft.com/en-us/azure/logic-apps/agent-workflows-concepts)
- [Copilot Studio Agent Flows](https://learn.microsoft.com/en-us/microsoft-copilot-studio/flows-overview)
- [Agent Flows vs Cloud Flows FAQ](https://learn.microsoft.com/en-us/microsoft-copilot-studio/flows-faqs)

**Last Updated:** 2026-03-25
**Confidence Level:** High (official Microsoft documentation for all three technologies)

---

## When to Use Each Workflow Technology

### Agent Framework Workflows
{: .no_toc }

**Use When:**
- Type-safe workflow orchestration with compile-time validation is required
- Checkpointing needed for long-running or human-in-the-loop processes
- Multi-agent patterns required (Sequential, Concurrent, Handoff, Magentic)
- Pro-code development team (C#, Python) available
- Integrating with M365 Agents SDK

**Don't Use When:**
- Low-code approach preferred
- Need 1,000+ pre-built connectors
- Fast time-to-market is critical priority
- No development team available

**Sources:**
- [Agent Framework Workflows Overview](https://learn.microsoft.com/en-us/agent-framework/overview/) (Updated: 2026-02-20)

---

### Logic Apps Agentic Workflows
{: .no_toc }

**Use When:**
- Enterprise integration with 1,400+ connectors (cloud + on-premises) required
- Visual designer + code hybrid approach fits team skills
- Azure-native hosting with DevOps deployments needed
- MCP server capabilities required (expose workflows as AI tools)
- Autonomous or conversational agent workflows with Azure OpenAI

**Don't Use When:**
- Purely low-code approach needed (use Copilot Studio instead)
- Budget constraints prohibit Azure consumption costs
- M365-only governance required
- Compile-time type safety is critical (use Agent Framework instead)

**Sources:**
- [Logic Apps Agent Workflows Concepts](https://learn.microsoft.com/en-us/azure/logic-apps/agent-workflows-concepts) (Updated: 2026-02-19)

---

### Copilot Studio Agent Flows
{: .no_toc }

**Use When:**
- Native automation within Copilot Studio agents needed (no separate license)
- Fastest time-to-value with low-code/natural language approach required
- Managed SaaS preferred (no infrastructure management)
- Business process automation for Studio agents
- Makers without coding skills available

**Don't Use When:**
- Checkpointing or state persistence required for long workflows
- Complex multi-agent orchestration needed
- Full DevOps control and Azure-native hosting required
- MCP server capabilities needed

**Sources:**
- [Copilot Studio Flows Overview](https://learn.microsoft.com/en-us/microsoft-copilot-studio/flows-overview) (Updated: 2026-03-20)

---

## Agent Governance Layering Guide

Agent governance requires several complementary layers: runtime policy enforcement, fleet and lifecycle administration, platform guardrails, and behavioral evaluation. The guide below maps each layer to its responsibility and product anchors. It is a framework-authored composition model; Microsoft does not publish it as an official product comparison.

| Layer | Role | Product Anchor | Status / Scope | Configuration Caveat |
| :--- | :--- | :--- | :--- | :--- |
| **Runtime checkpoint** | Intercept agent actions and enforce application policy | Agent Governance Toolkit (Microsoft-origin, MIT OSS) | **MIT OSS SemVer (`v4.1.0` latest formal GitHub release; commercial stage banners removed)** | Self-hosted middleware; pin versions; no managed-service SLA or Microsoft product support contract |
| **Fleet and lifecycle** | Inventory, identity, access, and administrative posture | **Agent 365 (GA)**, Agent Registry, **Microsoft Entra Agent ID (GA)**, or **Microsoft Foundry governance** (formerly Control Plane) | Agent 365 & Entra Agent ID **GA**; **Connected Platforms** documents manual, read-only discovery across seven third-party ecosystems (including AWS Bedrock and Vertex AI); **Agent user mailboxes/presence Frontier Preview**; Shadow AI Preview | Registration and manual third-party discovery do not automatically intercept runtime tool calls or enforce policy |
| **Platform guardrails** | Apply identity, network, data, and service policies | Hosting, Power Platform Managed Environments, Dataverse RLS/FLS, Purview (PAYG for non-M365 Studio channels), and Azure Policy | Status varies by control | Coverage follows the configured service boundary, not arbitrary application code |
| **Behavioral evaluation** | Test whether an agent follows policy and fails safely | Foundry Multi-Turn Evals & Insights (**GA**), **Copilot Evals (Public Preview)**, ASSERT (OSS) | Service status varies | Tests provide evidence; they do not enforce runtime decisions |

**Authorship and method:** This framework authored the layering model from official product scopes and the AGT repository/release record. It compares architectural responsibility, enforcement point, operational owner, and lifecycle, not feature counts. See [AGT repository](https://github.com/microsoft/agent-governance-toolkit), [Agent 365 Connected Platforms](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/connected-platforms), and [Microsoft Foundry governance](https://learn.microsoft.com/en-us/azure/foundry/control-plane/overview).

---

## IQ Layer Comparison

Four intelligence surfaces, united under **Microsoft IQ (GA November 17, 2026)** as an enterprise context management platform (no separate SKU), give agents access to different slices of your world. Think of them as **The Four Libraries**: one holds your enterprise documents, one remembers every meeting and business thread, one governs your analytical semantics, and one reads the live web. Alongside them sits **Microsoft Dataverse** for live transactional business records.

| Feature | **Foundry IQ (Azure AI Search)** | **Work IQ** | **Web IQ** | **Fabric IQ** |
|---------|---------------|------------|-----------|--------------|
| **Domain** | Enterprise knowledge (documents, blobs, indexes, web) | M365 organizational context + **Business Applications in Work IQ** (CRM, Power Apps, Dataverse) | Public web and fresh external signals | Business analytics (semantic models, ontologies, Graph in Fabric, OneLake) |
| **Status** | **Renamed Nov 2026 (`Foundry IQ (Azure AI Search)`).** **`2026-10-01` REST GA** (planning, synthesis, `minimal`/`low`/`medium`, ACLs); portal authoring, `RemoteTool` MCP bridge, Purview labels, & **Retriever 1 (`2026-11-01-preview`) Preview** | **APIs GA**; **Studio Microsoft Copilot harness GA** (writes on by default); **Business Applications & Dataverse Ask API GA Nov 18** (ERP & Cowork Preview); MCP `retrieve` (Ignite **GA** vs. spec **Public Preview**); Foundry built-in tool **Preview** | **GA for all paid Azure subscriptions** (waitlist removed; Azure credits excluded); **Commerce Private Preview** | **Fabric Data Agents, Fabric IQ MCP for Power BI, Graph core, Operations Agent GA**; **Fabric IQ workload & ontology Public Preview** (legacy ontology retires Jan 31, 2027) |
| **Data Boundary** | Azure | M365 tenant & Power Platform environment | Public web grounding service (leaves Azure geo/compliance boundary) | Fabric capacity |
| **Access Method** | **`2026-10-01` REST `retrieve` (GA)**; Knowledge Base MCP (`Preview`) | Work IQ APIs, Work IQ MCP, Studio native integration, Dataverse Ask API (`/api/iq/v1.0/`) | Agent-native web grounding APIs & Foundry Web Search | **Fabric IQ MCP (`fabriciq.svc.cloud.microsoft/v1/mcp/fabriciq`, GA)**, Data Agent MCP, SQL endpoint |
| **Permission Model** | Workload RBAC + delegated user token (`x-ms-query-source-authorization`); Purview labels **Preview** | **Entra delegated auth only (no app-only)**; admin allow/block; verify write-tool scoping in Studio | Web-source policies and configured scopes | Fabric IQ MCP: **delegated user OAuth 2.0 only**; Data Agent MCP: user + SPN; Link to Fabric strips Dataverse RLS |
| **Knowledge Sources** | Azure Blob, indexed SharePoint (GA), remote SharePoint (Preview), OneLake, Azure SQL, File, existing indexes, web (Bing); remote MCP/Work IQ/Fabric (Preview) | M365 Graph signals (files, mail, meetings, chats, calendar, people) + Dynamics 365 / Power Apps business context | Live web pages, news, public research | Lakehouse, warehouse, KQL, Power BI semantic models, ontologies, graph models |
| **Consumers** | Custom apps (`2026-10-01` REST), Foundry Agent Service, Copilot Studio | Copilot Studio, M365 Copilot, Foundry (Preview wrapper), VS Code, CLI | Foundry agents, custom apps, web-grounded agents | Copilot Studio, M365 Copilot Chat/Cowork, Power BI, Foundry (`FabricIQPreviewTool` Preview) |
| **Best For** | Custom agents with governed enterprise document corpora + verifiable references | Agents needing live organizational context and business-application semantics | Agents needing current public market, regulatory, or research signals | Governed conversational analytics and semantic consistency |
| **Licensing** | Azure Search tiers (Serverless: Learn GA / blog Dec target) + model tokens | **Copilot Credits** (direct APIs independent of M365 Copilot USL; Foundry Work IQ MCP quickstart requires M365 Copilot seat per user) | Paid Azure subscription metering (Azure credits excluded) | Fabric capacity (**F2+ or P1+**) |

**Sources:**
- [What's new in Foundry IQ (Azure AI Search)](https://learn.microsoft.com/en-us/azure/search/whats-new#november-2026) · [Foundry IQ overview](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/what-is-foundry-iq)
- [Work IQ API overview](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/work-iq/api-overview) · [Work IQ MCP overview](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/work-iq/mcp/overview) · [Business Applications in Work IQ (GA Nov 18)](https://www.microsoft.com/en-us/dynamics-365/blog/it-professional/2026/11/18/business-applications-work-iq-generally-available/)
- [Fabric IQ overview](https://learn.microsoft.com/en-us/fabric/iq/overview) · [Fabric IQ MCP Server](https://learn.microsoft.com/en-us/fabric/iq/connectors/fabric-iq-mcp) · [Microsoft IQ overview](https://learn.microsoft.com/en-us/microsoft-iq/) · [Web IQ pricing (GA)](https://learn.microsoft.com/en-us/web-iq/resources/pricing)

---

## Lifecycle & Operational Readiness Comparison

Before selecting a platform, check the expiration date. This matrix flags active migration deadlines and governance readiness.

| Dimension | **M365 Copilot** | **Copilot Studio** | **Microsoft Foundry** | **Agent Framework** | **GitHub Copilot** |
|-----------|-----------------|-------------------|----------------------|--------------------|--------------------|
| **Platform Status** | **GA** (Home, Office in Copilot, Cowork GA; **CMR app hosting GA**) | **GA** (Standard, **Microsoft Copilot**, & **Customer Conversation [GA Nov 18]** harnesses) | **GA** (Agents v2, Prompt/Voice API/Ephemeral/Hosted GA; **Managed Compute GA Nov 20** / docs Preview) | **GA 1.0** (.NET, Python; **Durable Task Extension GA Nov 9**; Go **Public Preview**) | **GA** (Cloud Sandboxes, CLI, Agentic Workflows, Agentic Autofix GA; **Microsoft Copilot SDK 2.0 GA**) |
| **Active Deprecations** | Legacy Power Platform-backed scheduled prompts stop **Dec 31, 2026** | Teams classic chatbot creation ended June 2026; WhatsApp via ACS closed Oct 23; legacy AI Builder renewals ended Nov 1 | **Foundry Workflows retires Dec 1, 2026**; Assistants API & `azure-ai-inference` retired Aug 26, 2026; legacy `FabricTool` deprecated Nov 6; **Classic Agents v1 retires Mar 31, 2027** | **AutoGen archived Nov 20, 2026**; Semantic Kernel active with no sunset date | App-based Extensions retired Nov 2025; **GitHub Models retired July 30, 2026**; **GitHub Spark retired Aug 31, 2026** |
| **Publish to M365 Copilot** | Native | Native (Teams/M365; org-only default) | **Direct Store Publish GA** (4 caveats: no citations, no translated streaming, Teams-only files/images, IP-filtered public Activity route); **Foundry Autopilot Frontier Preview** | Via M365 Agents SDK, Teams SDK, or Foundry Hosted Agents | N/A |
| **Multi-Agent Orchestration** | Researcher/Analyst + Cowork subagents | Standard A2A **GA**; Customer Conversation sub-agents **GA**; connected agents & M365 harness outbound A2A **Preview** | Prompt inbound A2A v1.0 **GA** (v0.3 **Preview**); Hosted A2A single-turn constrained with conflicting rollout docs | Graph workflows + Sequential, Concurrent, Handoff, Group Chat, Magentic patterns | Subagents, custom agents, `gh-aw` workflows |
| **MCP Compatibility** | Declarative Agent actions + `agentConnectors` | Outbound Standard **GA**; M365 harness & inbound publish **Preview**; **Dataverse `/api/mcp` GA** | Consumer (`MCPTool` **GA**) + Foundry Toolboxes (**GA**); direct **Dataverse MCP OAuth passthrough Frontier** | Consumer & Producer | Consumer + GitHub MCP Registry |
| **Permission-Aware Grounding** | Graph security trimming + Work IQ | Connectors, **Dataverse table grounding (GA; Memo/File Preview)**, **Work IQ (GA; writes on by default in M365 harness)** | **Foundry IQ (Azure AI Search)** `2026-10-01` **GA** REST ACLs (Purview labels, portal & `RemoteTool` MCP **Preview**) | Inherits from host runtime | Repository-scoped |
| **Built-in Evaluation** | N/A | Test sets + analytics (metered on M365 harness) | Multi-turn evals & Insights **GA**; Agent Optimizer (Book of News **GA** / Learn **Limited Preview**) | OpenTelemetry hooks | **Copilot Evals (Public Preview)** |
| **Governance Export** | **Agent 365 (GA)** Registry | Power Platform admin + **Purview** (PAYG for non-M365 channels) + Dataverse transcript controls | **Microsoft Foundry governance** (formerly Control Plane) + Azure Policy + Defender | Application-level (+ Agent Governance Toolkit MIT OSS) | Org admin & AI Controls |
| **Observability** | M365 admin center + Agent 365 | Purview audit + Application Insights + Dataverse transcripts (24-hr disable lag, up to 28 days) | Application Insights + OpenTelemetry | OpenTelemetry | Usage metrics & audit logs |
| **Identity Model** (attribution) | User-scoped (always) | Entra Agent ID auto-created for **new** agents (since May 2026); pre-rollout agents on app registrations; **Dedicated Agent Accounts Frontier Preview (shared-memory warning!)** | Shared project identity in dev; dedicated **Entra Agent ID (GA)** at publish | Application-defined + Entra Agent ID | GitHub identity (CLI Entra sign-in **Public Preview**) |
| **Data Access Model** (authorization) | Invoking user's permissions | Configured **per tool**: delegated user by default, maker credentials on Standard event triggers | Agent's own RBAC by default; OBO available (`AgentOnBehalfOfUser` **Preview**, unsupported over Bot Service) | Application-defined | Repository-scoped |

---

## Data Grounding Technology Comparison

Side-by-side grounding options (Copilot connectors, **Microsoft Dataverse**, **Foundry IQ (Azure AI Search)**, Microsoft Fabric, Cosmos DB, PostgreSQL, SQL Database Engine) by search mode, boundary, and best-fit workloads.

| Feature | **Copilot connectors** | **Microsoft Dataverse** | **Foundry IQ (Azure AI Search)** | **Microsoft Fabric** | **Cosmos DB** | **PostgreSQL** | **SQL Database Engine** (Azure SQL, SQL MI, SQL 2025, Fabric SQL) |
|---------|---------------------|---------------------|---------------------|----------------------|----------------|----------------|---------------------|
| **Primary Role** | M365 external indexing & federated live tools | **Governed operational business ledger (CRM, ERP, Power Apps)** | Curated document retrieval & agentic knowledge bases | Analytical lakehouse, semantic models & BI | Global transactional JSON + vectors | Relational + vector co-location | SQL system of record + vectors |
| **Vector / Hybrid Search** | Semantic index (synced) / live MCP (federated) | Structured search + **Business Apps in Work IQ / Ask API (GA)** + Memo/File (**Preview**) | ✅ Yes (IVF, HNSW, hybrid + semantic ranker, agentic retrieval) | ✅ Semantic models, OneLake, **Graph in Fabric (GA)** | ✅ Yes (flat/kNN, quantized flat, DiskANN) | ✅ Yes (pgvector, DiskANN) | ✅ Yes (`vector` type + `VECTOR_DISTANCE()`; **`VECTOR_SEARCH()` Preview**) |
| **Data Boundary** | M365 tenant | Power Platform environment (native **RLS/FLS** & Managed Environments) | Azure | Azure (OneLake; **Link to Fabric strips Dataverse RLS**) | Azure | Azure | Azure / On-prem / Fabric |
| **Access Method** | Graph API / Federated MCP | Studio native grounding (15 tables/source), **Ask API (`/api/iq/v1.0/` GA)**, Web API, Custom APIs, **MCP (`/api/mcp` GA; Foundry OAuth Frontier)** | **`2026-10-01` GA REST** (`retrieve`), SDKs; portal & `RemoteTool` MCP (**Preview**) | **Fabric Data Agents (GA read-only)**, **Fabric IQ MCP (GA)**, SQL endpoint | SDKs, REST API | SQL, pgvector, `azure_ai` | T-SQL, `VECTOR_DISTANCE`, `VECTOR_SEARCH` |
| **Best For** | Extending M365 Copilot without building Azure RAG | Live governed business records & deterministic writes ([Pattern 12]({{ '/docs/implementation-patterns#pattern-12-system-of-record-agents-on-dataverse' | relative_url }})) | Multi-source enterprise document RAG with ACL trimming ([Pattern 10]({{ '/docs/implementation-patterns#pattern-10-foundry-iq-grounded-agent' | relative_url }})) | Governed analytics & Translytical Task Flows ([Pattern 7]({{ '/docs/implementation-patterns#pattern-7-translytical-agent-fabric--power-bi' | relative_url }})) | Global transactional + agent memory | Postgres apps adding RAG | Existing SQL estates adding vector search |
| **Licensing** | Included with M365 | Dataverse DB/file/log capacity + Copilot Credits (external MCP billed since Dec 15, 2025) | Dedicated tiers **GA**; Serverless (**Learn GA / blog Dec target**) | Fabric capacity (**F2+ or P1+**) | Azure consumption | Azure consumption | Azure / SQL license / Fabric CU |
| **Status** | Synced **GA**; Federated connector-specific | Table grounding, Ask API, `/api/mcp` **GA**; Memo/File, `/api/mcp_preview` **Preview**; Foundry OAuth **Frontier** | **`2026-10-01` REST GA** (planning, synthesis, ACLs); portal, Purview labels, **Retriever 1 (`2026-11-01-preview`) Preview** | **Data Agent, Fabric IQ MCP, Translytical Task Flows + UDFs, Operations Agent GA**; **Fabric IQ workload & ontology Preview** | Vector search available (**no explicit GA date stated**) | **pgvector GA** | `vector` / `VECTOR_DISTANCE()` available; **`VECTOR_SEARCH()` Preview** |

**Fabric app-backend note:** **Fabric Apps (Rayfin, GA)** provides a managed application backend on Microsoft Fabric so app data lands in OneLake and inherits Fabric governance, distinct from grounding stores.

**Sources:**
- [Microsoft 365 Copilot connectors overview](https://learn.microsoft.com/en-us/plugins/overview-copilot-connector)
- [What's new in Foundry IQ (Azure AI Search)](https://learn.microsoft.com/en-us/azure/search/whats-new#november-2026)
- [Dataverse MCP Server FAQ](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-mcp-faq) · [Business Applications in Work IQ](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/business-applications-work-iq)
- [Fabric data agent concept (GA)](https://learn.microsoft.com/en-us/fabric/data-science/concept-data-agent) · [Fabric IQ overview (Preview)](https://learn.microsoft.com/en-us/fabric/iq/overview) · [Fabric IQ MCP (GA)](https://learn.microsoft.com/en-us/fabric/iq/connectors/fabric-iq-mcp)
- [Cosmos DB Vector Search](https://learn.microsoft.com/en-us/azure/cosmos-db/vector-search) · [PostgreSQL pgvector](https://learn.microsoft.com/en-us/azure/postgresql/extensions/how-to-use-pgvector) · [`VECTOR_SEARCH` (Preview)](https://learn.microsoft.com/en-us/sql/t-sql/functions/vector-search-transact-sql)

---

### Foundry IQ (Azure AI Search) Agentic & Hybrid Highlights
{: .no_toc }

| Feature | Status | Notes | API Version | Documentation |
|---------|--------|-------|-------------|----------------|
| Agentic retrieval data plane (REST) | **GA** | Query planning, `minimal`/`low`/`medium` effort, answer synthesis, citations, indexed SharePoint & document ACLs, File & indexed Azure SQL sources. | `2026-10-01` | [Agentic retrieval overview](https://learn.microsoft.com/en-us/azure/search/agentic-retrieval-overview) |
| Portal KB authoring & Foundry `RemoteTool` MCP bridge | **Preview** | Portal authoring and Foundry Agent Service's `RemoteTool` MCP connection remain Preview; use `2026-10-01` REST directly for an all-GA path. | `2026-11-01-preview` | [Connect Foundry IQ](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/foundry-iq-connect) |
| **Microsoft Retriever 1**, `auto` effort, knowledge graphs, async file ingestion | **Preview** | Sub-second single-intent planning or hybrid external-model `auto` routing; verify evidence recall vs. `medium`. | `2026-11-01-preview` | [Reasoning effort](https://learn.microsoft.com/en-us/azure/search/agentic-retrieval-how-to-set-retrieval-reasoning-effort) |
| Remote SharePoint, Remote MCP, Work IQ, Fabric sources & Purview label enforcement | **Preview** | Remote SharePoint uses Copilot Retrieval API (no multimodal); Dataverse is not a native Foundry IQ source. | `2026-11-01-preview` | [Knowledge sources](https://learn.microsoft.com/en-us/azure/search/agentic-knowledge-source-overview) |
| Azure Content Understanding skill | **GA** | Document extraction, layout-aware semantic chunking, and generated figure descriptions GA (`2026-04-01` / `2026-10-01`). | `2026-10-01` | [Content Understanding skill](https://learn.microsoft.com/en-us/azure/search/cognitive-search-skill-content-understanding) |
| Serverless tier | **Learn GA / Blog Dec target** | Learn's November 2026 What's New lists Serverless GA; the Nov 17 blog targets December rollout. Verify target region. | `2026-11-01` (mgmt) | [What's new in Foundry IQ](https://learn.microsoft.com/en-us/azure/search/whats-new#november-2026) |

**Last Updated:** November 24, 2026

---

## Local and Edge AI Comparison

Not every model belongs in the cloud. This compact matrix helps you decide where inference should run: the datacenter, the device, or somewhere in between.

| Feature | **Foundry Local** | **Windows 11 MXC** | **Windows AI APIs** | **Windows ML (ONNX)** |
|---------|-------------------|--------------------|---------------------|-----------------------|
| **What It Does** | Runs Foundry-catalog SLMs locally with cloud-parity API | **Microsoft Execution Containers** for isolated local agent/code execution | Pre-built on-device intelligence (text, image, speech) | Custom ONNX model execution on DirectML hardware |
| **Status** | CLI **Preview**; embeddable SDK unbadged; **Agents & Tools on Azure Local/Arc GA** (Agent Service **Preview**) | **GA** on Windows 11 (Local Micro VMs **Experimental**) | **GA** (Windows 11) | **GA** |
| **Platforms** | Windows 11, macOS, Azure Local | Windows 11 | Windows 11 (Copilot+ PCs preferred) | Windows 10/11 |
| **Hardware** | CPU/GPU/NPU (device-class) | Windows container isolation | NPU, GPU, CPU (auto-selected) | DirectML (GPU/NPU) |
| **Best For** | Hybrid cloud/edge agents, air-gapped environments, dev inner loop | Sandboxed local agent execution | Client-side features (captions, OCR, summarization) in Windows apps | Specialized vision, NLP, or sensor models in Windows apps |

**The trade-off:** Foundry Local gives you cloud portability at the cost of a narrower model catalog. Windows AI APIs give you zero-setup device intelligence with no custom model support. Windows ML gives you full model control while requiring ONNX conversion and DirectML expertise. Local compute shifts cost from cloud tokens to hardware and fleet lifecycle rather than eliminating it.

---

## Agent Development Approach Comparison

Declarative vs custom engine: when to stay with managed orchestration versus bringing your own orchestrator and hosting.

| **Approach** | **Declarative Agents** | **Custom Engine Agents** |
|--------------|------------------------|--------------------------|
| **Definition** | Pre-built orchestration; configure instructions, knowledge, and nested API/MCP actions | Bring your own orchestrator (**Agent Framework 1.0 GA** recommended, LangGraph/LangChain (Third-party), **Microsoft Copilot SDK 2.0 GA**) |
| **Best For** | Simple to moderate complexity; fast time-to-market inside M365 Copilot | Complex workflows; multi-agent systems; custom reasoning or non-M365 channels |
| **Development Model** | Low-code (Agent Builder / Copilot Studio) or pro-code (Work IQ Dev Tools) | Pro-code only; full control over engine and channel edge |
| **Orchestration** | Microsoft-managed orchestration | You control orchestration framework and model selection |
| **M365 Integration** | Native M365 Copilot integration | Via **Foundry Direct Publish (GA)**, **M365 Agents SDK (GA)**, or **Teams SDK (GA)** |
| **Typical Timeline** | Days to weeks | Weeks to months |
| **Skill Level** | Makers (low-code) or Developers (pro-code) | Developers required |

**Sources:**
- [Declarative Agents for Microsoft 365 Copilot](https://learn.microsoft.com/en-us/plugins/overview-declarative-agent)
- [Custom Engine Agents Overview](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/overview-custom-engine-agent)

---

## Custom Engine Agent Tool Comparison

Tooling snapshot for custom engine agents across Copilot Studio, Teams SDK, and M365 Agents SDK (channels, orchestration fit, developer experience). Teams SDK and M365 Agents SDK are coexisting, composable options (September 2026 releases added composition in TypeScript, C#, and Python), not a replacement path.

| **Tool** | **Copilot Studio** | **Teams SDK** | **M365 Agents SDK** |
|----------|---------------------|----------------------|---------------------|
| **Primary Use Case** | Low-code & fusion agents across three harnesses (**Standard**, **Microsoft Copilot [GA]**, **Customer Conversation [GA]**) | Teams-first collaborative agents (channels, meetings, tabs, message extensions) | Multi-channel pro-code agents with bring-your-own orchestration |
| **Orchestration Options** | Harness-managed orchestration + Agent Flows (GA) + connected agents (Preview) | Teams SDK + composable with M365 Agents SDK | Bring your own orchestration (**Agent Framework 1.0 GA**, Foundry Agent Service, **Microsoft Copilot SDK 2.0 GA**, LangGraph) |
| **Deployment Channels** | Standard: 13+ channels (Teams, M365, Web, Slack); M365 Copilot harness: Teams/M365/Web (excludes SharePoint, WhatsApp, D365 Contact Center); Customer Conversation: voice/chat | Microsoft Teams + Microsoft 365 Copilot (HTML widgets & dev socket mode **Preview**) | Teams, M365 Copilot, Web/Direct Line, Slack, custom channels |
| **Developer Experience** | Visual designer + code (`msagent` CLI **Public Preview**) | Code-first (TS, C#, Python) | Code-first (.NET, JS/TS, Python) with CLI, samples, or retained Agents Toolkit scaffolding for existing projects |
| **Target Audience** | Makers and fusion teams | Teams app/agent developers | Professional developers and ISVs |
| **Licensing Model** | Conditional M365 USL (Standard only) or **Copilot Credits** (M365 Copilot harness meters build/test/eval/run with zero USL waiver) | Open-source SDK (host compute separate) | Open-source SDK (Azure Bot Service + host compute separate) |
| **Status** | **GA** (per-harness & preview exceptions noted above) | **GA** | **GA** |

**Publishing scope:** Only agents built with the Teams SDK, M365 Agents SDK, or Foundry can be published to the Microsoft Commercial Store; Copilot Studio agents are org-only by default. Source: [Custom engine agents for Microsoft 365 overview](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/overview-custom-engine-agent).

**Sources:**

- [Custom Engine Agents for Microsoft 365](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/overview-custom-engine-agent)
- [Teams SDK overview](https://learn.microsoft.com/en-us/microsoftteams/platform/teams-sdk-overview)
- [Create and deploy with Microsoft 365 Agents SDK](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/create-deploy-agents-sdk)

---

{: .note-title }
> Related Pages
>
> - For technology selection guidance, see [Decision Framework]({{ '/docs/decision-framework' | relative_url }})
> - For fast lookup tables, see [Quick Reference]({{ '/docs/quick-reference' | relative_url }})
> - For architecture patterns, see [Implementation Patterns]({{ '/docs/implementation-patterns' | relative_url }})

---

**Next:** [Quick Reference]({{ '/docs/quick-reference' | relative_url }}) - Fast lookup tables to accompany the matrices

---
