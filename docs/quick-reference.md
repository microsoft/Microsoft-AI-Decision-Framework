---
layout: default
title: Quick Reference
nav_order: 11
description: "Fast lookup table for Microsoft AI technologies"
---

<!-- markdownlint-disable MD025 -->

<!-- markdownlint-disable-next-line MD022 -->
# Quick Reference: Technology by Need
{: .no_toc }

{: .warning }
> **Important: Use This as a Validation Tool, Not a Shortcut**
>
> These tables help you validate technology choices **after** you've completed the [Decision Framework]({{ '/docs/decision-framework' | relative_url }}) assessment. Selecting technologies without understanding your Business requirements, user eXperience needs, and Technology constraints often leads to suboptimal outcomes: either overpowered solutions that exceed budget, or underpowered solutions requiring costly rewrites.
>
> **First time here?** Start with [Decision Framework]({{ '/docs/decision-framework' | relative_url }}) to build a systematic approach to technology selection.

<!-- markdownlint-disable-next-line MD022 -->
## Table of contents
{: .no_toc .text-delta }

1. TOC
{:toc}

## CAF Agent Adoption Quick Cues

- **Three consolidated branches (November 10, 2026):** **Organizational readiness**, **Architecture and governance**, and **Operational standards**. [CAF AI agent adoption](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai-agents/executive-strategy). Pair with the [Microsoft Agents Hub](https://learn.microsoft.com/en-us/agents/) five-stage journey: **Plan → Implement → Adopt → Manage → Improve**.
- **When not to use an agent:** Highly deterministic workflows or static Q&A/content generation → use code or plain RAG. [CAF: When should we use AI agents?](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai-agents/executive-strategy#2-when-should-we-use-ai-agents).
- **SaaS vs build:** Use SaaS agents when they meet requirements; if not, evaluate Copilot Studio, Microsoft Foundry, and Azure infrastructure by ownership and constraints.
- **Single vs multi:** Start single; go multi-agent only for hard security/compliance boundaries, distinct owning teams, or planned modular growth.
- **Prioritize use cases fast:** Score business impact, feasibility, desirability; pick high-impact, low-friction pilots first.
- **Org roles:** Platform owns guardrails, workload teams own use cases, write invariants, and data, and the AI CoE advises and standardizes.
- **Build safely:** Use workflows for deterministic control, treat instructions as versioned config, gate tool calls, isolate memory per role/tenant, and run evaluations before production.
- **Operate with evidence:** Keep an agent inventory/identity (**Entra Agent ID** + **Agent 365**), centralize logging, track cost and quotas, red team regularly, and retire unused agents.

![CAF agent decision tree](../images/ai-agent-decision-tree.svg)
*Earlier CAF decision tree: SaaS first, then build; validate single vs multi during planning.*

---

![How to prioritize agent use cases](../images/prioritize-agent-use-cases.png)
*Use impact × feasibility × desirability to rank pilots.*

**Ground agents in governed data.** Anchor retrieval in OneLake, Fabric, **Microsoft Dataverse** (for live operational records), and **Foundry IQ (Azure AI Search)** rather than in ungoverned copies, and give each workload a clear landing zone. See [Grounded Q&A over enterprise content]({{ '/docs/scenarios#scenario-1-grounded-qa-over-enterprise-content' | relative_url }}) and [CAF: AI strategy](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai/strategy).

**Sources (CAF & Agents Hub):**

- [CAF AI agent adoption (Executive strategy)](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai-agents/executive-strategy)
- [CAF AI adoption](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai/strategy)
- [Microsoft Agents Hub](https://learn.microsoft.com/en-us/agents/)

---

## Lifecycle Status Quick Reference

Active migration deadlines and forced transitions as of **November 2026**. If your project timeline crosses a deadline below, migration planning is mandatory.

| Technology / API | Current Status | Deadline | Successor | Action |
| --- | --- | --- | --- | --- |
| `azure-ai-inference` SDK & Assistants API | **Retired (passed)** | **Aug 26, 2026** | `openai` SDK + Foundry Agents v2 (**Responses API**) | **Complete migration.** Use the [V1 to V2 migration tool](https://aka.ms/agent/migrate/tool) for v1 definitions and attached files, and the official [Foundry migration guide](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/migrate) for code refactoring (historical runs/threads/messages do not migrate) |
| GitHub Models & GitHub Spark | **Retired (passed)** | **July 30 / Aug 31, 2026** | **Microsoft Foundry** (for inference) | Move inference to Foundry; check deployed Spark apps for retired `llm()` calls |
| Legacy AI Builder credits & `FabricTool` | **Ended / Deprecated (passed)** | **Nov 1 / Nov 6, 2026** | **Copilot Credits**; **`FabricIQPreviewTool` (Preview)** or direct MCP | Transition Power Platform AI capacity to Copilot Credits; replace Foundry's legacy `FabricTool` |
| **Foundry Workflows** | **Retiring from Preview (urgent)** | **Dec 1, 2026** | Role-dependent: **Agent Framework 1.0 (GA)**, **Logic Apps**, **A2A**, or exported YAML on **Hosted Agents (GA)** | **Export YAML immediately.** Do not start new solutions on portal Workflows |
| Legacy Copilot scheduled prompts | **Retiring** | **Dec 31, 2026** | **Microsoft 365 scheduled tasks** | Recreate Power Platform-backed scheduled prompts as M365 scheduled tasks |
| MCA-E Agent Prepurchase & P3 renewals | **MCA-E cutoff** | **Jan 1, 2027** | **AI Flex Plan** (EA/CSP unaffected) | Move new MCA-E commitments to AI Flex Plan |
| Legacy APIM `AIGateway` SKU / Preview Model Router / Legacy Fabric IQ ontology / Power BI Q&A | **Retiring** | **Jan 15 / Jan 27 / Jan 31 / Feb 2027** | Standard APIM, GA Model Router (`2025-11-18`), current Fabric IQ, **Fabric Data Agents (GA)** | Schedule Q1 2027 cutovers before service disablement |
| **Classic Foundry Agents (v1)** | **Retiring** | **Mar 31, 2027** | **Foundry Agents v2** (`create_version()`) | **Plan migration.** Follow the [Foundry migration guide](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/migrate) & `#agent-tool-availability` |
| **Azure Cache for Redis** (Enterprise/Flash; then Basic/Std/Prem) | **Retiring** | **Mar 31, 2027 / Sep 30, 2028** | **Azure Managed Redis (GA)** | Migrate agent memory, session state, and semantic caches |
| **AutoGen** / **Semantic Kernel** | **AutoGen archived (Nov 20, 2026)**; SK active undated | Archival complete (AutoGen); no SK sunset date | **Microsoft Agent Framework 1.0 (GA .NET/Python; Go Preview)** | Start new projects on Agent Framework; migrate on planned sprints |

**Sources:**

- [Migrate from the Foundry (classic) portal](https://learn.microsoft.com/en-us/azure/foundry/how-to/navigate-from-classic)
- [Migrate to the new agents developer experience](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/migrate)
- [Build a workflow in Microsoft Foundry](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/workflow)

---

## Publish Target Quick Reference

Where can your agent or AI app appear? Match build platform to distribution surface.

| Built In | Can Publish To |
| --- | --- |
| **Foundry Agent Service** | **M365 Copilot & Teams (Direct Store Publish GA**, subject to 4 caveats: no citations, no translated streaming, Teams-only files/images, IP-filtered public Activity route), custom app (Responses API), **Foundry Autopilot (Frontier Preview)** |
| **Copilot Studio** | Standard: 13+ channels (Teams, M365, web, Slack; WhatsApp via ACS closed Oct 23, 2026); Microsoft Copilot harness: Teams, M365, web (excludes SharePoint, WhatsApp, D365 Contact Center); Customer Conversation: voice/chat (**GA**) |
| **M365 Agent Builder** | M365 Copilot (one-way copy to Copilot Studio for deeper customization) |
| **M365 Agents SDK / Teams SDK** | Teams SDK: Teams & M365 Copilot; M365 Agents SDK: Teams, M365 Copilot, web/Direct Line, Slack, custom channels |
| **Agent Framework 1.0 (GA)** | Custom apps, web APIs, AG-UI protocol, Foundry Hosted Agents (Python/C#), or M365/Teams via M365 Agents SDK |
| **Copilot Managed Runtime (GA) / Power Apps Code Apps (GA)** | Governed internal SPA workbenches (`managedapps.cloud.microsoft` or Power Platform environments) when chat is the wrong interface |

**Sources:**

- [Publish agents to Microsoft 365 Copilot and Teams](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/publish-copilot) · [REST/VNet publish](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/publish-copilot-virtual-network)
- [Copilot Managed Runtime overview](https://learn.microsoft.com/en-us/copilot/managed-runtime/overview) · [Power Apps Code Apps](https://learn.microsoft.com/en-us/power-apps/developer/code-apps/overview)

---

## Technology by User Experience

| **Where Users Interact** | **Recommended Technologies** | **Use When** |
| --- | --- | --- |
| **Microsoft 365 Apps** | **Microsoft 365 Copilot Chat** (included), **M365 Copilot** add-on ($30) / **M365 E7** ($99), **Home (GA)**, **Office in Copilot (GA)**, **Cowork (GA)**, Declarative Agents with nested API/MCP actions, Word/Excel/PPT agents (setup unbadged; FAQ retains Frontier wording[^frontier-qr]) | Need managed copilots embedded in Word, Excel, Outlook, or Teams with tenant-level governance. Start with built-in experiences before building |
| **Always-On Personal Agent (Frontier Preview)** | **Copilot Autopilot (cloud-hosted Frontier Preview)** and **Microsoft Scout (desktop Frontier Preview)**[^autopilots-qr] | Need an always-on agent working proactively across apps and calendars (check Frontier enrollment and per-surface licensing before planning rollouts) |
| **Structured Line-of-Business UI (Not Chat)** | **Copilot Managed Runtime (GA app hosting, 4 creation paths)** or **Power Apps Code Apps (GA)** | Users need a governed reconciliation grid, approval workbench, or Dataverse-centered app instead of prose chat |
| **Microsoft Teams Only** | **Teams SDK (GA TS/C#/Python)**, Copilot Studio, or M365 Agents SDK | Teams-centric chat, channels, meetings, tabs, or message extensions |
| **Custom Web/Mobile App** | Microsoft Foundry (**Prompt, Voice [GA API], Ephemeral Responses, Hosted Agents GA**) | Building standalone applications with customer-owned Azure storage, networking, and model ops |
| **Governance / Registry** | **Microsoft Agent 365 (GA, $15/user, included in E7)** + Registry[^agent-registry-qr] + Connected Platforms (7 external platforms, manual read-only); **Microsoft Entra Agent ID (GA)**; **Microsoft Foundry governance** (formerly Control Plane); **Agent Governance Toolkit** (MIT OSS SemVer `v4.1.0`) | Compose fleet governance with application-layer enforcement; AGT is self-hosted OSS middleware without a managed SLA |
| **Custom Web/Mobile UI with streaming** | **Microsoft Agent Framework 1.0 (GA)** or **Foundry Hosted Agents** + **AG-UI protocol** | Need Server-Sent Events streaming, backend tool rendering, shared state, and human approvals in bespoke front-ends |
| **Multiple Channels** | **M365 Agents SDK (GA)** | Deliver one code-owned agent across M365 Copilot, Teams, web/Direct Line, Slack, and custom channels |
| **Power Platform & Live Business Records** | **Copilot Studio (GA)**, **Microsoft Dataverse (GA)** (RLS/FLS, Custom APIs, `/api/mcp` GA), AI Builder | Governed operational business processes and live CRM/ERP records ([Pattern 12]({{ '/docs/implementation-patterns#pattern-12-system-of-record-agents-on-dataverse' | relative_url }})) |
| **Enterprise Workflows** | **Azure Logic Apps agentic workflows** (Consumption **Preview**; Standard status unstated), MCP Server (**Preview**) | Enterprise integration across 1,400+ connectors needing deterministic workflows plus agent loops |
| **Data Grounding / RAG** | **Microsoft IQ (GA umbrella)**: **Foundry IQ (Azure AI Search)** (`2026-10-01` GA REST; portal/MCP Preview), **Work IQ** (APIs & Business Apps GA; MCP `retrieve` spec Preview), **Fabric IQ** (Data Agents & Power BI MCP GA; workload/ontology Preview), **Web IQ** (**GA** paid Azure; Commerce Private Preview); **Microsoft Dataverse**; **Copilot Retrieval API (GA)** & **Search API (Preview)**[^search-api-qr] | Match the grounding layer to who owns the truth: documents (Foundry IQ), work context (Work IQ), live business records (Dataverse), analytics (Fabric), or live public web (Web IQ) |
| **Developer Tools** | **GitHub Copilot** (IDE, **Cloud Sandboxes GA**, **CLI GA**, **Agentic Workflows GA**, **Agentic Autofix GA**); **Microsoft Copilot SDK 2.0 (GA)**; MCP servers | IDE and software delivery automation (App-based Copilot Extensions retired Nov 2025; GitHub Models & Spark retired July/Aug 2026) |

**Sources:**

- [Overview of Microsoft 365 Copilot Chat](https://learn.microsoft.com/en-us/copilot/plan/copilot-overview) · [Copilot Cowork](https://learn.microsoft.com/en-us/copilot/cowork/) · [Copilot Managed Runtime](https://learn.microsoft.com/en-us/copilot/managed-runtime/overview)
- [Overview of Microsoft Agent 365](https://learn.microsoft.com/en-us/microsoft-agent-365/overview) · [Agent Registry overview](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/agent-registry-overview) · [Microsoft Foundry governance](https://learn.microsoft.com/en-us/azure/foundry/control-plane/overview)
- [Microsoft IQ overview](https://learn.microsoft.com/en-us/microsoft-iq/) · [What's new in Foundry IQ (Azure AI Search)](https://learn.microsoft.com/en-us/azure/search/whats-new#november-2026) · [Dataverse MCP FAQ](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-mcp-faq)
- [Copilot Autopilot overview](https://learn.microsoft.com/en-us/copilot/autopilot/overview) · [Microsoft Scout overview](https://learn.microsoft.com/en-us/microsoft-scout/overview)
- [What is Microsoft Entra Agent ID?](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id)
- [Copilot Retrieval API](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/api/ai-services/retrieval/overview) · [Copilot Search API (Preview)](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/api/ai-services/search/overview)
- [Logic Apps agentic workflows](https://learn.microsoft.com/en-us/azure/logic-apps/agent-workflows-concepts) · [Declarative Agents overview](https://learn.microsoft.com/en-us/plugins/overview-declarative-agent) · [Copilot cloud agent](https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-on-github)

[^frontier-qr]: Word, Excel, and PowerPoint Agents setup guide requires a paid M365 Copilot license and Anthropic enablement without stating GA or a Frontier gate, while the RAI FAQ still retains Frontier wording. **Office in Copilot** is a separate GA surface.
[^agent-registry-qr]: Agent Registry lifecycle actions in Microsoft Agent 365 (`Agents -> All agents -> Registry`).
[^search-api-qr]: Copilot Retrieval API (`POST /v1.0/copilot/retrieval`, GA) returns permission-trimmed chunks from one source per call; Copilot Search API (`POST /beta/copilot/search`, Preview) provides OneDrive hybrid discovery.
[^m365-memory-qr]: Microsoft 365 Copilot personalization memory is distinct from org-wide conversation audit logging and is not governed by the same retention/audit rules as chat.
[^autopilots-qr]: **Copilot Autopilot** (cloud-hosted Frontier Preview; announced lineage from Scout) and **Microsoft Scout** (desktop Frontier Preview for Windows/macOS) have separate Microsoft Learn documentation; neither is **Windows Autopilot**.

---

## Agentic Retrieval Quick Facts

- **Renamed service:** Azure AI Search was renamed **Foundry IQ (Azure AI Search)** in November 2026 (`Microsoft.Search` and endpoints unchanged). Knowledge agents were renamed **knowledge bases**.
- **Production GA contract (`2026-10-01`):** Model-backed query planning, `minimal`/`low`/`medium` reasoning effort, answer synthesis, references, indexed SharePoint & document ACL filtering, and File/indexed Azure SQL sources are **GA** via the `2026-10-01` REST data plane.
- **Preview surfaces (`2026-11-01-preview`):** Portal KB authoring, Foundry Agent Service's `RemoteTool` MCP bridge, **Microsoft Retriever 1** and `auto` effort, knowledge graphs, remote SharePoint, remote MCP/Work IQ/Fabric sources, and Purview label enforcement remain **Preview**.
- **Content Understanding skill:** Document extraction, layout-aware semantic chunking, and generated figure descriptions are **GA** (`2026-04-01` / `2026-10-01`).
- **Serverless tier:** Learn's November 2026 What's New lists Serverless **GA**, while the Nov 17 blog targets December rollout; confirm target region availability.

**Sources:**

- [What's new in Foundry IQ (Azure AI Search)](https://learn.microsoft.com/en-us/azure/search/whats-new#november-2026)
- [Agentic retrieval overview](https://learn.microsoft.com/en-us/azure/search/agentic-retrieval-overview)
- [Azure Content Understanding](https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/overview)

## Agent Development Approach Comparison

| **Approach** | **Declarative Agents** | **Custom Engine Agents** |
| --- | --- | --- |
| **Definition** | Microsoft-managed orchestration where you supply instructions, knowledge, actions | Bring your own orchestration, models, and tooling for bespoke agents |
| **Best For** | Rapid delivery of guided experiences in M365 apps | Advanced workflows, multi-agent patterns, or non-M365 channels |
| **Development Model** | Low-code (Copilot Studio) or pro-code via Agents Toolkit scaffolding | Pro-code using Agents SDK, Teams SDK, or custom frameworks |
| **Orchestration** | Microsoft 365 Copilot orchestrator handles planning and grounding | You decide orchestration (Semantic Kernel, LangChain, Teams AI action planner, etc.) |
| **M365 Integration** | Native to Microsoft 365 Copilot UI, Teams, and SharePoint | Requires explicit integration via M365 Agents SDK or Teams SDK |
| **Typical Timeline** | Days to a few weeks | Weeks to months |
| **Skill Level** | Makers or full-stack developers | Professional developers |
| **Availability** | GA | GA |

**Sources:**

- [Declarative agents for Microsoft 365 Copilot overview](https://learn.microsoft.com/en-us/plugins/overview-declarative-agent) (Updated: 2025-12-01)
- [Custom engine agents for Microsoft 365 overview](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/overview-custom-engine-agent) (Updated: 2026-07-02)

**Confidence Level:** High (official Microsoft guidance)

---

## Custom Engine Agent Tool Comparison

Teams SDK and M365 Agents SDK coexist with differentiated fit: Teams SDK for Teams-native collaborative experiences, M365 Agents SDK for broader multi-channel distribution and custom orchestration portability.

| **Tool / Mode** | **Copilot Studio (standard harness)** | **Copilot Studio (GitHub Copilot harness)** | **Teams SDK** | **M365 Agents SDK** |
| --- | --- | --- | --- | --- |
| **Primary Use Case** | Structured conversational flows with deterministic branch control | Reasoning-heavy agents and workflows that complete multi-step business processes | Collaborative agents inside Teams | Pro-code agents running across M365 and third-party channels |
| **Orchestration** | Topics plus generative orchestration | Enhanced orchestration runtime reasoning over instructions, knowledge, tools, memory, and skills | Built-in Teams AI action planner | Bring your own orchestration (Semantic Kernel, LangChain, custom) |
| **Supported Channels** | Microsoft 365 Copilot, Teams, partner apps, mobile apps, custom websites | Microsoft 365 Copilot, Teams, partner apps, mobile apps, custom websites | Microsoft 365 Copilot, Teams | Microsoft 365 Copilot, Teams, web, email, SMS, Office add-ins, custom sites |
| **Development Experience** | Low-code UI with Power Platform controls | Low-code UI with component authoring, native file creation, and evaluation loops | Teams SDK plus the Teams developer CLI for C#, TS/JS, Python | Code-first .NET/JS/Python via CLI, samples, or Agents Toolkit templates (Toolkit is deprecated for Teams development) |
| **Ideal Team** | Makers or fusion dev teams preferring explicit flow control | Makers or fusion teams needing adaptive reasoning with managed platform controls | Teams-focused pro dev squads | Professional developers delivering enterprise-scale agents |
| **Classic Topics Support** | Yes | No (use skills, instructions, and tools instead) | N/A | N/A |
| **Billing starts** | After publish | **When you start building** | Per your hosting | Per your hosting |
| **Status** | GA | GA (2026-08-03) | GA | GA |

{: .note }
> **The harness is chosen at creation and an agent cannot move between harnesses.** Microsoft states that agents created on the GitHub Copilot harness *"can't be transferred to the standard harness, and vice versa."* Reuse works best *within* a harness: on the GitHub Copilot harness, **skills** export as Markdown packages and import into other agents there. Skills are specific to that harness, so what carries across all three is more basic, namely instructions, knowledge sources, and connectors. See [Technologies]({{ '/docs/technologies' | relative_url }}) for the full comparison.

{: .note }
> Feature maturity can change quickly for Studio orchestration components and channel capabilities. Reconfirm per-feature GA/Preview in current Microsoft Learn release notes before rollout.

**Sources:**

- [Custom engine agents for Microsoft 365 overview](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/overview-custom-engine-agent) (Updated: 2026-07-02)
- [Microsoft 365 Agents Toolkit for Copilot extensibility](https://learn.microsoft.com/en-us/plugins/build-declarative-agents) (Updated: 2026-11-16)
- [Office Add-ins with Microsoft 365 Agents Toolkit](https://learn.microsoft.com/en-us/office/dev/add-ins/develop/agents-toolkit-overview) (Updated: 2026-11-06)
- [Deprecated tools and SDKs for Teams development](https://learn.microsoft.com/en-us/microsoftteams/platform/deprecated-tools-sdks) (Updated: 2026-11-25)
- [Teams developer CLI](https://learn.microsoft.com/en-us/microsoftteams/platform/teams-developer-cli-overview) (Updated: 2026-11-25)
- [Teams SDK overview](https://learn.microsoft.com/en-us/microsoftteams/platform/teams-sdk-overview) (Updated: 2026-12-09)
- [Create and deploy with Microsoft 365 Agents SDK](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/create-deploy-agents-sdk) (Updated: 2025-12-02)
- [New Orchestrator, New Rules? CAT's Got You](https://microsoft.github.io/mcscatblog/posts/new-orchestrator-resources/) (Updated: 2026-07-15)

**Confidence Level:** High for the named SDK GA claims backed by current official guidance. Agents Toolkit is described by its supported scope, not assigned a blanket GA status.

---

## Data Grounding Pattern by Source

| **Data Source Type** | **Recommended Approach** | **Technologies** |
| --- | --- | --- |
| **SharePoint/OneDrive** | Copilot connectors (Graph connectors) | Microsoft Graph Connectors SDK, Copilot Studio connectors |
| **External Structured Data** | Copilot connectors (inside M365) or Azure AI Search (Microsoft Foundry Agent Service standard setup) | Copilot connectors, Azure AI Search |
| **Unstructured Documents** | Vector search with chunking | Azure AI Search, Azure OpenAI Embeddings |
| **Real-Time Transactional Data** | API-based grounding | API plugins, Functions, Logic Apps agent workflows |
| **Multimodal Content** | **Azure Content Understanding (GA)** | Process documents, images, audio, and video with structured extraction and layout-aware chunking |
| **Governed Operational Business Records** | **Microsoft Dataverse (GA)** | Table grounding (15 tables/source GA; Memo/File Preview), **Business Applications in Work IQ & Ask API (`/api/iq/v1.0/`, GA)**, Custom APIs, **Dataverse MCP (`/api/mcp` GA; managed Foundry OAuth Frontier)** |
| **Database Vectors** | AI-capable databases with managed embeddings | Azure Cosmos DB for NoSQL (flat, quantized flat, DiskANN; **no explicit GA date stated in docs**), Azure Database for PostgreSQL (**pgvector GA**, plus `azure_ai`), Azure SQL Database / SQL MI / SQL Server 2025 / SQL database in Fabric (**`VECTOR_SEARCH` Preview**) |
| **Microsoft Fabric Platform** | Direct data access | Lakehouse (Delta tables), Warehouse (T-SQL), OneLake (ADLS Gen2 APIs), SQL analytics endpoint (**Link to Fabric strips Dataverse RLS**) |
| **Microsoft Fabric via Agent** | Conversational data layer | **Fabric data agent (GA read-only, F2+ or P1+)** and **Fabric IQ MCP for Power BI (GA)** with Copilot Studio, M365 Copilot, or Foundry (`FabricIQPreviewTool` **Preview**) |

**Sources:**

- [Microsoft 365 Copilot connectors overview](https://learn.microsoft.com/en-us/plugins/overview-copilot-connector)
- [What's new in Foundry IQ (Azure AI Search)](https://learn.microsoft.com/en-us/azure/search/whats-new#november-2026)
- [Azure Content Understanding](https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/overview)
- [Dataverse MCP FAQ](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-mcp-faq) · [Business Applications in Work IQ](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/business-applications-work-iq)
- [Fabric data agent concept (GA)](https://learn.microsoft.com/en-us/fabric/data-science/concept-data-agent) · [Fabric IQ MCP (GA)](https://learn.microsoft.com/en-us/fabric/iq/connectors/fabric-iq-mcp)
- [Use pgvector on Azure Database for PostgreSQL](https://learn.microsoft.com/en-us/azure/postgresql/extensions/how-to-use-pgvector) · [`VECTOR_SEARCH` (Preview)](https://learn.microsoft.com/en-us/sql/t-sql/functions/vector-search-transact-sql)

---

## Developer Loop Quick Reference

One agent, four handoffs. This is the relay race a developer's work actually runs: from the keyboard, to the cloud, to a governed runtime. Each leg has a different baton.

| Leg | Surface | Status | What it is for |
| --- | --- | --- | --- |
| **1. Inner loop** | GitHub Copilot in the IDE & **Copilot CLI** | **GA** (CLI Entra sign-in **Public Preview**) | Synchronous, developer-in-the-seat editing, planning, and chat |
| **2. Async loop** | **Copilot cloud agent** (**Cloud Sandboxes GA Oct 28**) & **GitHub Agentic Workflows (`gh-aw`, GA Oct 28)** | **GA** on paid plans (not on Copilot Free) | Hand off an issue or scheduled/event automation; the agent works on a branch or sandbox and opens a PR |
| **3. Behavior as config** | Custom agents (`.github/agents/*.agent.md`) + **`AGENTS.md`** agent instructions | Custom agents **GA** for GitHub.com, app, CLI, VS Code, Visual Studio; **Public Preview** for JetBrains/Eclipse/Xcode | Version your agent's conventions alongside the code |
| **4. Embed it in your product** | **Microsoft Copilot SDK 2.0** (renamed Oct 28 from GitHub Copilot SDK) | **GA** in 6 languages: Node.js/TypeScript, Python, Go, .NET/C#, Java, Rust | Rust-backed core supporting in-process or multi-session hosting (`mode: "empty"`); BYOK and Azure Managed Identity via `bearerTokenProvider` |
| **5. Run it under governance** | **Microsoft Foundry Hosted Agents** | **GA** (Python 3.13/3.14 & C# .NET 10 only; AKS **Preview**) | Managed endpoint, scaling (1,000 to 2,000 sessions/region), identity, and observability for Python/C# containers |

{: .warning }
> **The seam that bites: Foundry Hosted agents support Python and C# only.**
>
> **Microsoft Copilot SDK 2.0** ships six GA language bindings, while **Foundry Hosted Agents** supports **Python and C# only**. Node.js/TypeScript, Go, Java, and Rust Copilot SDK apps default to customer-operated hosting (Azure Container Apps or AKS), where SDK 2.0's `mode: "empty"` supports dense multi-session execution when untrusted shell tools are disabled.

**Sources:**

- [About the Copilot cloud agent](https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-on-github) · [GitHub Agentic Workflows GA](https://blog.github.com/changelog/2026-10-28-github-agentic-workflows-generally-available/)
- [Microsoft Copilot SDK](https://github.com/microsoft/copilot-sdk) · [Hosted agents concepts](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/hosted-agents)

---

## Data Plane Quick Reference

Grounding is not one product. It is a shelf of stores with different shapes, different guarantees, and different maturity labels.

| Store | Retrieval capability | Status | Pick it when |
| --- | --- | --- | --- |
| **Foundry IQ (Azure AI Search)** | Agentic retrieval, hybrid, vector, semantic ranking, document ACLs | **`2026-10-01` REST GA** (planning, synthesis, ACLs); portal, `RemoteTool` MCP, Purview labels & **Retriever 1 Preview** | You need governed enterprise document retrieval with ACL trimming |
| **Microsoft Dataverse** | Structured table grounding (15 tables/source), **Business Apps in Work IQ & Ask API (`/api/iq/v1.0/`)**, Custom APIs, **Dataverse MCP (`/api/mcp`)** | Table grounding, Ask API, `/api/mcp` **GA**; Memo/File & `/api/mcp_preview` **Preview**; managed Foundry OAuth **Frontier** | Operational business records live in Dynamics 365 / Power Apps and require live RLS/FLS and deterministic writes ([Pattern 12]({{ '/docs/implementation-patterns#pattern-12-system-of-record-agents-on-dataverse' | relative_url }})) |
| **Azure Database for PostgreSQL** | `pgvector` similarity search; `azure_ai` extension for in-database embeddings | **pgvector GA** | Your operational data already lives in Postgres and you want retrieval beside it |
| **Azure Cosmos DB** | Vector search: flat/kNN, quantized flat, **DiskANN** | **No explicit GA date stated in docs** | Globally distributed transactional JSON data and Foundry thread/agent memory |
| **Azure SQL / SQL MI / SQL Server 2025 / Fabric SQL** | `VECTOR_SEARCH()` over the native `vector` type | **`VECTOR_SEARCH()` Preview** | Your system of record is SQL and you want retrieval without a second store |
| **Microsoft Fabric / OneLake** | **Fabric Data Agents (read-only Q&A)**, **Fabric IQ MCP for Power BI**, **Translytical Task Flows + UDFs** | **Data Agent, Fabric IQ MCP, Task Flows + UDFs, Graph core GA**; **Fabric IQ workload & ontology Preview** | The question is analytical ("what happened, and why") rather than document lookup (**Link to Fabric strips Dataverse RLS**) |
| **Azure Managed Redis** | Vector and cache-side retrieval, session state | **GA**, Entra-native | You need low-latency semantic caching or session state (replaces retiring Azure Cache for Redis: **Mar 31, 2027** Enterprise/Flash; **Sep 30, 2028** Basic/Std/Prem) |

**Sources:**

- [What's new in Foundry IQ (Azure AI Search)](https://learn.microsoft.com/en-us/azure/search/whats-new#november-2026) · [Dataverse MCP FAQ](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-mcp-faq)
- [PostgreSQL pgvector](https://learn.microsoft.com/en-us/azure/postgresql/extensions/how-to-use-pgvector) · [Cosmos DB Vector Search](https://learn.microsoft.com/en-us/azure/cosmos-db/vector-search) · [`VECTOR_SEARCH`](https://learn.microsoft.com/en-us/sql/t-sql/functions/vector-search-transact-sql)
- [Fabric data agent](https://learn.microsoft.com/en-us/fabric/data-science/concept-data-agent) · [Fabric IQ](https://learn.microsoft.com/en-us/fabric/iq/overview) · [Azure Managed Redis](https://learn.microsoft.com/en-us/azure/redis/overview)

---

## Memory & Analytics by Technology

{: .note }
**Common Customer Confusion**: Grounding (RAG) ≠ Memory ≠ Analytics

| Technology | 📋 Grounding (RAG) | 💾 Memory / Thread Storage | 📊 Analytics / Transcripts | Admin Access | Retention Control |
| --- | --- | --- | --- | --- | --- |
| **M365 Copilot** | ✅ M365 content per request | ⚠️ User-level memory[^m365-memory-qr]; user history lives in mailbox/Graph | ⚠️ Copilot activity history, Teams call summaries if policy allows | ⚠️ Purview/eDiscovery only | ✅ Purview retention policies; Teams calling policy can force "only during the call" |
| **Copilot Studio** | ✅ M365 data, Dataverse, connectors | ⚠️ Dataverse variables per conversation | ✅ Session reports, transcript downloads, ROI analytics | ✅ Transcript Viewer role required | ✅ Toggle Dataverse save, default 30-day retention, bulk delete |
| **Microsoft Foundry Agent Service** | ✅ Azure AI Search, Cosmos DB, Fabric, tools | ✅ BYO thread storage in Cosmos DB (standard setup) | ⚠️ Custom telemetry (App Insights, OpenTelemetry) | ✅ Customer RBAC on Azure resources | ✅ Customer deletes threads/files in own storage |
| **M365 Agents SDK** | ✅ Custom (developer implements) | ⚠️ Custom (developer implements thread storage) | ⚠️ Custom (Application Insights, custom logging) | ⚠️ Custom (developer implements) | ⚠️ Custom (developer implements) |

**Key Compliance Questions:**

- **Where is conversation history stored?** → M365 Copilot (user mailbox/Purview, plus user-level memory), Copilot Studio (Dataverse), Microsoft Foundry Agent Service (customer Cosmos DB), SDK (customer datastore)
- **How long is it retained?** → M365 Copilot (Purview retention or user deletion), Copilot Studio (policy configurable, 30-day default), Microsoft Foundry Agent Service (customer-defined lifecycle), SDK (custom)
- **Who can query chat logs?** → M365 Copilot (admins via eDiscovery, users see activity history), Copilot Studio (admins with Transcript Viewer role), Microsoft Foundry Agent Service (Azure RBAC), SDK (custom controls)
- **Can we scrub PII?** → Microsoft Foundry Agent Service (customer deletes in Cosmos/Storage), Studio (bulk delete transcripts), M365 Copilot (user clears activity history, Purview retention)
- **Can we run without saved transcripts?** → Teams calling "Only during the call" mode keeps speech-to-text transient; Copilot Studio toggle stops Dataverse saving.

**Sources:**

- [Data, privacy, and security for Microsoft 365 Copilot](https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy) (Updated: 2026-01-07)
- [Control transcript access and retention](https://learn.microsoft.com/en-us/microsoft-copilot-studio/admin-transcript-controls) (Updated: 2025-11-10)
- [Manage Microsoft 365 Copilot in Teams calls](https://learn.microsoft.com/en-us/microsoftteams/copilot-teams-calling-transcription) (Updated: 2025-07-01)
- [Built-in enterprise readiness with standard agent setup](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/standard-agent-setup) (Updated: 2026-02-27)
- [Azure Cosmos DB integration with Microsoft Foundry Agent Service](https://learn.microsoft.com/en-us/azure/cosmos-db/gen-ai/azure-agent-service) (Updated: 2026-02-23)

**Confidence Level:** High (all technologies GA)

---

## Orchestration Complexity Decision Matrix

| **Complexity Level** | **Characteristics** | **Recommended Technologies** |
| --- | --- | --- |
| **Simple (Q&A)** | Static lookup, single-turn answers, basic RAG | Search or classic RAG first; add an agent only for action, adaptation, or open-ended reasoning |
| **Moderate (Task Execution)** | Multi-turn, 1-5 actions, simple branching | Declarative Agents with API plugins; Foundry Prompt Agents when Foundry-managed configuration fits |
| **Complex (Workflows)** | Sequential workflows, conditional logic | Declarative Agents + Power Automate, Agent Framework workflows |
| **Advanced (Multi-Agent)** | Agent-to-agent delegation, parallel execution | Copilot Studio multi-agent (per-feature status varies: the what's-new feed shows "Connect other agents" as **Preview**; Microsoft states no blanket GA); Foundry incoming A2A endpoint (**Preview**) for direct delegation; Agent Framework (**GA core**) for code-first orchestration |
| **Expert (Custom Reasoning)** | Custom orchestration logic, model selection | Custom engine agents with Microsoft 365 Agents SDK, Teams SDK, or Microsoft Foundry Agent Service |

**Component fit heuristic (Copilot Studio, Microsoft Copilot harness):**

- If behavior is always true, use **Instructions**.
- If behavior is scenario-specific and repeatable, use a **Skill**.
- If behavior requires exact system actions, use **Tools** plus deterministic workflow and approvals.
- If behavior requires a separate domain owner or trust boundary, consider **Connected agents**.

**Sources:**

- [Microsoft Foundry Agent Service overview](https://learn.microsoft.com/en-us/azure/foundry/agents/overview)
- [Custom engine agents for Microsoft 365 overview](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/overview-custom-engine-agent)
- [Microsoft 365 Agents Toolkit for Copilot extensibility](https://learn.microsoft.com/en-us/plugins/build-declarative-agents)
- [Deprecated tools and SDKs for Teams development](https://learn.microsoft.com/en-us/microsoftteams/platform/deprecated-tools-sdks)
- [Teams SDK overview](https://learn.microsoft.com/en-us/microsoftteams/platform/teams-sdk-overview)

---

## Budget & Timeline Quick Guide

**Timeline Assumptions:** Estimates assume a 2-4 person team with existing Azure or Microsoft 365 tenant, standard use case complexity, and no specialized compliance requirements.

| **Scenario** | **Fastest Path** | **Most Cost-Effective (Long-Term)** |
| --- | --- | --- |
| **Extend M365 Copilot (Knowledge Only)** | Copilot Connectors (days) | Copilot Connectors (included with Microsoft 365) |
| **Extend M365 Copilot (Knowledge + Actions)** | Declarative Agent (Copilot Studio, 1-2 weeks) | Declarative Agent (Work IQ Dev Tools, 2-4 weeks) |
| **Custom Multi-Channel Agent** | M365 Agents SDK / Teams SDK (2-4 weeks) | Microsoft Foundry (consumption-based, 4-8 weeks) |
| **Multi-Agent Orchestration** | Copilot Studio connected agents (**Preview**) for low-code delegation | **Agent Framework 1.0 (GA)** for code-first orchestration; Foundry Prompt A2A v1.0 (**GA**) for direct delegation |
| **Enterprise Workflow Automation** | Azure Logic Apps agentic workflows (1-2 weeks; Consumption **Preview**, Standard status unstated) | Microsoft Foundry + Agent Framework (4-8 weeks) |

**Key Budget Considerations:**

- **M365-Centric:** Per-user licensing (M365 Copilot $30, **Agent 365 $15**, **M365 E7 $99**; **Security Copilot included in M365 E5 & E7**)
- **Azure-Native:** Consumption-based (Foundry tokens, PTU, Hosted Agent vCPU/GiB-hr, AI Search, AAUs)
- **Two prepurchase plans + MCA-E AI Flex Plan transition:** The **Copilot Credit Pre-Purchase Plan** buys **CCCUs** against eligible Copilot Credit usage. The **Microsoft Agent Prepurchase Plan** buys **ACUs** against eligible services across **Microsoft Foundry, Microsoft Copilot Studio, Copilot Cowork, Microsoft Fabric, and GitHub** (1-year term, auto-renew on by default, all purchases final). Starting **January 1, 2027**, new purchases and renewals of both plans are limited to EA/CSP, while **MCA-E** customers move to **AI Flex Plan**.
- **Discount precedence (verbatim):** *"Reservations always apply before prepurchase plans."* Burn order: **Foundry PTU Reservations → Fabric Capacity Reservations → Copilot Credit Prepurchase Plan → Microsoft Agent Prepurchase Plan**. Narrow benefits burn before broad benefits.

### Billing Currencies: The Five Wallets
{: .no_toc }

Microsoft does not have one AI meter. Track every operational currency in your architecture (plus Dataverse DB/file/log capacity and Security Copilot SCUs where used) so your forecast matches reality:

| Wallet | Unit | What it meters | Notes |
| --- | --- | --- | --- |
| **Copilot Credits** | Credit ($0.01 PAYG / 25k packs) | Copilot Studio (Microsoft Copilot harness meters build/test/eval/run with zero USL waiver), Copilot Cowork, Work IQ APIs, CMR policies, external Dataverse MCP calls | Legacy AI Builder credit add-on renewals ended Nov 1, 2026 |
| **GitHub AI Credits** | Credit ($0.01) | GitHub Copilot cloud agent, CLI, code review, agentic workflows (completions/NES excluded) | Replaced PRUs June 1, 2026 (legacy annual Pro/Pro+ PRUs until expiry). Business **1,900** / Enterprise **3,900** pooled credits/assigned license/month (promo ended Sept 1, 2026). **Agentic Autofix** bills a separate **Code Security AI Credits** SKU + Actions minutes; **cloud sandbox compute** bills separately starting Nov 23, 2026 |
| **Azure Consumption** | Tokens, PTU/hr, vCPU/GiB-hr | Microsoft Foundry models, Hosted Agents, Foundry IQ (Azure AI Search) | Pay-per-token, PTU reservations, batch, priority processing |
| **Fabric Capacity Units** | CU (F2 to F8192) | Fabric workloads, Fabric Data Agents, Translytical UDFs, Fabric IQ | Fabric Data Agents require F2+ or P1+ |
| **Azure Agent Units (AAUs)** | **AAU** | Prebuilt Azure agents such as **Azure SRE Agent** | **4 AAU per provisioned agent-hour always-on** (continues when stopped; stops only on deletion) plus active usage |

**Sources:**

- [Copilot Credit Pre-Purchase Plan](https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/copilot-credit-p3) · [Microsoft Agent Prepurchase Plan](https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/agent-pre-purchase) · [AI Flex Plan](https://learn.microsoft.com/en-us/azure/cost-management-billing/benefits/flex-plan/flex-plan-overview)
- [GitHub organization Copilot billing](https://docs.github.com/en/copilot/concepts/billing-and-usage/organizations-and-enterprises/billing) · [Azure SRE Agent pricing and billing](https://learn.microsoft.com/en-us/azure/sre-agent/pricing-billing) · [Security Copilot inclusion in M365 E5](https://learn.microsoft.com/en-us/copilot/security/security-copilot-inclusion)

---

## Governance Decision Quick Reference

| **Requirement** | **M365 & Dataverse Boundary** | **Azure Workload Boundary** |
| --- | --- | --- |
| **Data Residency** | M365 tenant & Power Platform environment region | Azure region selection |
| **Identity Management** | **Entra Agent ID (GA)** + user delegation (note: Studio Standard event triggers use maker credentials; **Dedicated Agent Accounts Frontier Preview** carry shared-memory cross-user leakage hazard) | **Entra Agent ID (GA)** + Azure RBAC + Managed Identity (`AgentOnBehalfOfUser` **Preview**, unsupported over Bot Service) |
| **Approval Workflows** | M365 admin center (`Agents -> All agents -> Registry` / `Tools -> Registry`) | Azure custom workflows & deployment gates |
| **Audit Logging** | **Purview** (PAYG required for Copilot Studio agents on non-M365 channels) + Dataverse transcript controls (24-hr disable lag, up to 28-day retention) | Azure Monitor + Log Analytics + OpenTelemetry |
| **Data Classification** | Purview DLP (commercial Cowork supported; GCC excludes DLP) + Dataverse RLS/FLS (**Link to Fabric strips Dataverse RLS**) | Azure Policy + Foundry IQ ACLs (Purview labels **Preview**) |
| **AI Governance** | **Agent 365 (GA)** + Purview DSPM for AI + Power Platform Managed Environments | **Microsoft Foundry governance** (formerly Control Plane) + Defender + Agent Governance Toolkit (MIT OSS) |
| **Network Isolation** | Service-managed SaaS perimeter | VNet / Private Endpoints (Hosted VNet egress **GA**; Foundry direct M365 publish requires IP-filtered public Activity route) |

{: .note }
**Copilot Studio compliance snapshot:** Covered under HIPAA BAA, HITRUST CSF, FedRAMP High, SOC, ISO 9001/20000-1/22301/27001/27017/27018/27701, PCI DSS, CSA STAR, UK G-Cloud, OSPAR, K-ISMS, Singapore MTCS Level 3, and Spain ENS High (audit artifacts via the Microsoft Service Trust Portal). (Updated: 2024-12-20)

**Best For:**

- **M365 Trust Boundary:** Organizations with strong Microsoft 365 governance already in place
- **Azure Workload Boundary:** Organizations requiring granular control, custom policies, or Azure-native compliance

**Sources:**

- [Data, privacy, and security for Microsoft 365 Copilot](https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy) (Updated: 2026-01-07)
- [Manage Microsoft 365 Copilot in Teams calls](https://learn.microsoft.com/en-us/microsoftteams/copilot-teams-calling-transcription) (Updated: 2025-07-01)
- [Azure OpenAI Service data, privacy, and security](https://learn.microsoft.com/en-us/azure/foundry-classic/openai/concepts/use-your-data) (Updated: 2025-12-02)
- [Microsoft Foundry control plane overview](https://learn.microsoft.com/en-us/azure/foundry/control-plane/overview) (Updated: 2026-02-27)
- [Microsoft Purview data security and compliance protections for AI apps](https://learn.microsoft.com/en-us/purview/ai-microsoft-purview) (Updated: 2025-12-15)
- [Ensure compliance with Copilot Studio](https://learn.microsoft.com/en-us/microsoft-copilot-studio/admin-certification) (Updated: 2024-12-20)

**Confidence Level:** High (official Microsoft compliance documentation)

---

{: .note-title }
> Quick Navigation
>
> - For decision logic behind these recommendations, see [Decision Framework]({{ '/docs/decision-framework' | relative_url }})
> - For detailed architecture patterns, see [Implementation Patterns]({{ '/docs/implementation-patterns' | relative_url }})
> - For real-world examples, see [Scenarios]({{ '/docs/scenarios' | relative_url }})

---

**Next:** [Resources]({{ '/docs/resources' | relative_url }}) - Official Microsoft references to keep research evidence-backed

---
