---
layout: default
title: Glossary
nav_order: 15
description: "Key terms and definitions for Microsoft AI technologies"
---

# Glossary
{: .no_toc }

Quick reference for key terms used throughout the Microsoft AI Decision Framework. For detailed documentation links and resources, see [Resources]({{ '/docs/resources' | relative_url }}). For methodology and decision guidance, see [Decision Framework]({{ '/docs/decision-framework' | relative_url }}).

{: .note }
> **Last validated:** November 24, 2026 (post-Microsoft Ignite). Microsoft's AI capabilities evolve rapidly, so always verify with [official sources]({{ '/docs/resources' | relative_url }}) for production decisions.

---

## Table of contents
{: .no_toc .text-delta }

1. TOC
{:toc}

---

## A

**Agent**
An AI system that uses an LLM to interpret user inputs, plan, call tools or MCP servers, and return responses, with optional threads, memory, and middleware to enrich interactions ([Microsoft Agent Framework](https://learn.microsoft.com/en-us/agent-framework/overview/), updated 2026-02-20).

**Agentic engineering**
The term the industry has settled on for the disciplined practice of building software with AI agents: professionals directing agents with *more* rigor rather than less (specs, tests, planning, review, and guardrails) to claim the leverage agents offer **without compromising software quality**. It supersedes **vibe engineering**, whose own coiner conceded the point and moved to this term. It is the direct opposite of **vibe coding**, and the two are indistinguishable from the outside: same tools, same editor, similar-looking pull requests. What separates them is the verification machinery built around the work. The practical discriminator is no longer *"do you read every line?"* (serious engineers have largely stopped doing that) but ***"can you prove it works?"***

⚠️ **Vocabulary note.** Microsoft and GitHub do not use this term institutionally. They coined their own for the same territory: **agentic DevOps**, **spec-driven development**, and **context engineering**. Learn both dialects; your engineers speak one, your vendor documentation speaks the other.

**Agent-Computer Interface (ACI)**
The academic name for what practitioners call a **harness**: the designed interface through which an agent perceives and acts on its environment, covering how files are presented, how commands are structured, and what feedback returns after each action. Introduced in the [SWE-agent paper](https://arxiv.org/abs/2405.15793) (Yang et al., NeurIPS 2024). Worth knowing because it is the term you will meet in research papers and evaluation work, while *harness* is the term you will hear in engineering channels. Same concept, two dialects. See [Harness](#h).

**Agent CUs (ACU)**
The billing unit for the **Microsoft Agent Prepurchase Plan**. **1 ACU pays down US$1 of qualifying retail cost, purchased at a tiered discount**, spanning eligible services across Microsoft Foundry, Microsoft Copilot Studio, Copilot Cowork, Microsoft Fabric, and GitHub. Starting **January 1, 2027**, new purchases and renewals are limited to EA/CSP while **MCA-E** customers move to **AI Flex Plan**. See [Microsoft Agent Prepurchase Plan](https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/agent-pre-purchase).

**Agent Factory (historical 2025 program)**
A 2025 Microsoft enterprise adoption program pairing prepurchase billing, Forward Deployed Engineers, and training. Its original Tech Community announcement now redirects behind sign-in and its former public hub redirects to [Frontier Accelerate](https://www.microsoft.com/en-us/ai/frontier-accelerate); treat the redirect as a new program page rather than proof of an identical rename.

**AI Flex Plan**
Microsoft's flexible commitment vehicle for **MCA-E** customers starting **January 1, 2027**, when new purchases and renewals of the Agent Prepurchase Plan and Copilot Credit Pre-Purchase Plan become restricted to EA and CSP customers ([AI Flex Plan overview](https://learn.microsoft.com/en-us/azure/cost-management-billing/benefits/flex-plan/flex-plan-overview)).

**Azure Agent Units (AAUs)**
Standardized Azure billing meter used across prebuilt Azure agents such as **Azure SRE Agent** (**4 AAU per provisioned agent-hour always-on**, which continues when stopped and ends only upon deletion, plus active usage) ([Azure SRE Agent pricing and billing](https://learn.microsoft.com/en-us/azure/sre-agent/pricing-billing)).

**Agent instructions (`AGENTS.md`)**
GitHub's official mechanism for telling coding agents how your repository works, not a community convention. `AGENTS.md` sits alongside `CLAUDE.md` and `GEMINI.md` with a documented precedence: **below repo-wide instructions, above org instructions.** Carry GitHub's own caveat: agent instructions are *"currently not supported by all Copilot features."* Write them; do not assume universal enforcement.

**Agent archetype framework (the 3Cs)**
Microsoft's functional decomposition of agent behavior, verbatim *"categories, capabilities, and components (the '3Cs')"*. **Categories** are *"broad domains of agent behavior… independent of specific tools or implementations"* (the *why*). **Capabilities** are each *"specific user-observable function an agent can perform within a category"* (the *what*), and Microsoft states explicitly that capabilities and *skills* are the same concept. **Components** are *"implementation primitives that enable capabilities"* (the *how*). The seven categories are **Connect, Analyze, Create, Act, Automate, Govern, Monitor**. Treat Categories and Capabilities as portable; every worked example of Components is Copilot Studio + Power Platform flavored. Microsoft's own framing: *"The framework is a foundation, not a destination."* ([Agent archetypes](https://learn.microsoft.com/en-us/agents/agent-archetypes/), updated 2026-05-20).

**Agent Prepurchase Plan (Microsoft Agent Prepurchase Plan)**
{: #agent-prepurchase-plan }
A one-year Azure reservation denominated in **Agent CUs (ACUs)** that pays down eligible usage across **Microsoft Foundry, Microsoft Copilot Studio, Copilot Cowork, Microsoft Fabric, and GitHub**. It is **one of two distinct prepurchase products** (the other is the [Copilot Credit Pre-Purchase Plan](#c)). Burn precedence: **1.** Foundry PTU Reservations → **2.** Fabric Capacity Reservations → **3.** Copilot Credit Pre-Purchase Plan → **4.** Microsoft Agent Prepurchase Plan. One-year term, auto-renew on by default, **all purchases final**. Starting **January 1, 2027**, new purchases and renewals are restricted to EA/CSP while **MCA-E** customers move to **AI Flex Plan** ([Microsoft Agent Prepurchase Plan](https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/agent-pre-purchase)).

**Agent risk tiers**
Microsoft's three-tier sorting rule for agent governance, built on the [assist-to-execute line](#a). **Tier 1: Low risk** (individual productivity agents); **Tier 2: Medium risk** (expert-knowledge and internal service agents); **Tier 3: High risk** (business-critical and external-facing agents executing consequential or autonomous actions, requiring a formal process owner, production SLAs, security and Responsible AI reviews, explicit decision rights, incident response, and quarterly maturity reviews) ([Govern agents by risk](https://learn.microsoft.com/en-us/agents/center-of-excellence/govern-agents-risk)).

**Agents page / AI Controls**
The two GitHub surfaces that shipped for managing agents: the Agents page plus in-product agents panel for sessions, and enterprise **AI Controls** for policy. Both **GA**. **"Agent HQ"** remains an umbrella vision brand, not a SKU.

**Agentic workflows (agent loop)**
Microsoft's official term for AI-driven workflows in **Azure Logic Apps**, built around an **"agent loop"** that reasons over connectors. **Consumption** agentic workflows are explicitly **Preview**; **Standard** carries no preview banner on the agent loop itself, yet Microsoft never explicitly states Standard is GA and specific Standard capabilities remain Preview ([Agentic workflows in Azure Logic Apps](https://learn.microsoft.com/en-us/azure/logic-apps/agent-workflows-concepts)).

**Agent2Agent (A2A)**
An open Linux Foundation protocol enabling peer-to-peer discovery and task delegation between independent AI agents ([A2A Protocol](https://a2a-protocol.org/latest/)).

**Agent Registry (GA inside Agent 365)**
Central inventory in the Microsoft 365 admin center (`Agents -> All agents -> Registry`) to publish, activate, deploy, pin, block, remove, delete, transfer ownership, or export agents across Copilot, Studio, Foundry, and connected platforms ([Agent Registry overview](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/agent-registry-overview)).

**Agentic Retrieval (REST API `2026-10-01` GA; portal & MCP bridge Preview)**
An evolution of traditional RAG inside **Foundry IQ (Azure AI Search)** where a knowledge base decomposes complex queries, selects knowledge sources, runs parallel hybrid/semantic subqueries, and returns extractive passages or synthesized answers with verifiable references. Model-backed planning, `minimal`/`low`/`medium` effort, answer synthesis, and document-level ACLs are **GA** on the `2026-10-01` REST data plane; portal KB authoring, Foundry Agent Service's `RemoteTool` MCP bridge, **Microsoft Retriever 1**, and `auto` effort (`2026-11-01-preview`) remain **Preview** ([Agentic retrieval overview](https://learn.microsoft.com/en-us/azure/search/agentic-retrieval-overview)).

**Agent Framework**
Microsoft's open-source development kit (**v1.0 GA** April 2026 for .NET and Python; **Go Public Preview**; **Durable Task Extension GA** November 9, 2026) that unifies Semantic Kernel and AutoGen concepts with typed stateful workflows, checkpointing, multi-agent orchestration, and MCP support. **AutoGen was archived on November 20, 2026**, while Semantic Kernel remains active with no announced sunset date ([Microsoft Agent Framework](https://learn.microsoft.com/en-us/agent-framework/overview/)).

**Assist-to-execute line**
Microsoft's sharpest governance question, quoted in full because the wording does real work: *"The clearest risk signal is the assist-to-execute line. An agent that drafts a paragraph, suggests an answer, or summarizes a document **assists** a person who stays in the loop and owns the outcome. An agent that updates a customer record, submits a ticket, or moves money **executes** a change in a system of record."* The instruction that follows is the discipline: *"Sort every agent by what it does, not by how impressive it looks."* Feeds directly into the [agent risk tiers](#a) ([Govern agents by risk](https://learn.microsoft.com/en-us/agents/center-of-excellence/govern-agents-risk)).

**Assistant (generic)**
A conversational experience that relies primarily on an LLM prompt without owning orchestration, tool calls, or state. Assistants can become agents when they add tools (including MCP), memory, or workflows.

**Agent Application**
A legacy Foundry publishing artifact, now deprecated. Current Foundry agents expose an endpoint and identity without promotion into this artifact. Migrate and retest each tool, RBAC, and channel path instead of assuming identity parity ([Agent Application migration](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/migrate-agent-applications), updated 2026-05-27).

For a custom application built with Microsoft Agent Framework, build and host the agent, then register it with Agent 365 using its existing Entra application registration or an agent identity blueprint, the recommended path for new agents. A blueprint defines permissions and authentication; each agent instance receives its own Entra Agent ID and service principal. Use agent-identity authentication for autonomous operations or on-behalf-of authentication for user-delegated access. Creating an AI teammate with a user-like Microsoft 365 identity, mailbox, OneDrive, and Teams presence currently requires participation in the Frontier program ([Get started with Agent 365 development](https://learn.microsoft.com/en-us/microsoft-agent-365/developer/get-started); [Agent 365 Identity](https://learn.microsoft.com/en-us/microsoft-agent-365/developer/identity)).

**Agent Skills**
Portable packages of instructions, scripts, and resources that give Agent Framework agents specialized capabilities and domain expertise. Skills follow an open specification and use progressive disclosure (advertise → load → read resources) to minimize context window usage while providing deep domain knowledge on demand ([Agent Skills](https://learn.microsoft.com/en-us/agent-framework/agents/skills), retrieved 2026-03-19).

**Microsoft Foundry (Azure)**
*See [Microsoft Foundry](#m).* The cloud-based implementation of the Microsoft Foundry ecosystem.

**Agent Control Specification (ACS) (Preview)**
The beta policy layer in the Agent Governance Toolkit for expressing runtime guardrails. It is not a GA platform feature or a managed control plane.

**Agent Governance Toolkit (MIT OSS)**
Microsoft-origin, MIT-licensed open-source application middleware for runtime policy decisions and audit hooks inside the agent execution path. Uses SemVer (`v4.1.0` latest formal GitHub release; commercial stage banners removed per issue #4373). Self-operated middleware with no managed-service SLA; compose it with Entra Agent ID, Agent 365, and platform controls ([repository](https://github.com/microsoft/agent-governance-toolkit)).

**ASSERT**
Open-source evaluation framework for turning behavior specifications into executable tests for agents, including prompt-injection, tool-use, and policy-adherence scenarios ([ASSERT](https://github.com/responsibleai/ASSERT)).

**Copilot Autopilot (Frontier Preview) vs. Microsoft Scout (Frontier Preview)**
**Copilot Autopilot** is Microsoft's cloud-hosted always-on agent experience in **Frontier Preview** (announced with lineage from Scout; also surfaced as **Foundry Autopilot** for hosted-agent blueprints with dedicated agent user accounts). **Microsoft Scout** retains separate desktop **Frontier Preview** documentation for Windows and macOS; neither is retired and neither should be confused with **Windows Autopilot** (Windows device provisioning) ([Copilot Autopilot overview](https://learn.microsoft.com/en-us/copilot/autopilot/overview); [Microsoft Scout overview](https://learn.microsoft.com/en-us/microsoft-scout/overview)).

## B

**BYOK (Bring Your Own Knowledge)**
Configuring Copilot Studio generative answers with knowledge sources such as SharePoint, Dataverse, connectors, files, and vetted web content so agents ground responses in governed enterprise data. Now includes an ungrounded responses toggle, Tenant Graph semantic search, and 3-level content moderation for finer grounding control ([Knowledge sources summary](https://learn.microsoft.com/en-us/microsoft-copilot-studio/knowledge-copilot-studio), updated 2026-04-03).

**BYOM (Bring Your Own Model)**
Connecting custom or fine-tuned language models to Microsoft AI platforms. The term has different meanings depending on context: **(1) AI Builder BYOM** - bring custom prompts/templates into Power Platform, **(2) Copilot Studio BYOM** - connect custom language models (e.g., Foundry deployments) to agent experiences, **(3) Microsoft Foundry BYOM** - deploy and manage fine-tuned models in the Foundry catalog ([Bring your own model for your prompts](https://learn.microsoft.com/en-us/microsoft-copilot-studio/bring-your-own-model-prompts), updated 2026-03-08). *When to use:* BYOM is appropriate when base models lack domain expertise, require specific tone/format, or must comply with specialized regulatory requirements. See [Feature Comparison]({{ '/docs/feature-comparison' | relative_url }}) for platform-specific capabilities.

**BXT Framework**
A Business, Experience, and Technology evaluation that scores strategic fit, user desirability, and technical feasibility to prioritize AI scenarios with the greatest impact and execution readiness ([Evaluate and Prioritize an AI Use Case with Business Envisioning](https://learn.microsoft.com/en-us/microsoft-cloud/dev/copilot/isv/business-envisioning), updated 2024-09-16). The three lenses map one-to-one onto the older design-thinking trio of viability, desirability, and feasibility, and onto the business impact / technical feasibility / user desirability scoring in Microsoft's current [CAF AI agent adoption](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai-agents/organizational-readiness#2-prioritization) guidance. *Note:* the source page is ISV-scoped and has not been updated since 2024; current CAF AI guidance does not reference BXT by name. Its lasting value is the worked scorecard (nine subcomponents, prioritization quadrants, and monetization models), which newer guidance does not replicate.

## C

**Copilot (Microsoft 365)**
Tenant-aware AI experience embedded across Microsoft 365 apps, built on Microsoft Graph and enterprise security and compliance controls ([Microsoft 365 Copilot plans](https://learn.microsoft.com/en-us/copilot/plan/copilot-overview#compare-microsoft-365-copilot-licenses)). It can be extended with [Declarative Agents](https://learn.microsoft.com/en-us/plugins/overview-declarative-agent) or [custom engine agents](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/overview-custom-engine-agent).

**Copilot vs. Agent**
"Copilot" describes the user-facing experience; "agent" describes the implementation pattern (planning, tools, memory). Many copilots are backed by agents, but a copilot can remain a simple assistant if no tools or state are attached.

**Copilot Search API (Preview, Graph `/beta`)**
Microsoft Graph `/beta` API that delivers hybrid semantic + lexical search over OneDrive content for custom engine agents, returning grounding for Copilot experiences while respecting M365 security trimming ([Microsoft 365 Copilot Search API overview](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/api/ai-services/search/overview), retrieved 2025-10-20).

**Copilot cloud agent**
GitHub's asynchronous coding agent can research a repository, make changes, and run tests in a cloud development environment. The older cloud agent experience uses GitHub Actions; the newer Copilot in the cloud experience can use a cloud sandbox or GitHub Actions. GitHub says the newer experience is available on paid Copilot plans, subject to organization and enterprise policies ([Copilot on GitHub](https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-on-github), retrieved 2026-11-30).

**Copilot Cowork (GA)**
Long-running, multi-step delegated execution inside Microsoft 365 Copilot: hand over a task measured in hours and Cowork plans, executes with human checkpoints, and produces coordinated output across Office and work tools. **GA worldwide.** Commercial access is governed via **spending policies** (replacing the legacy All Agents toggle); Purview DLP is supported for commercial Cowork (sensitivity-label grounding and sensitive-info prompts), while November GCC rollout excludes Purview DLP. **Auto's Chat-to-Cowork handoff is GA**; adaptive effort selection inside Cowork is **Frontier** ([Copilot Cowork overview](https://learn.microsoft.com/en-us/copilot/cowork/); [Cowork governance](https://learn.microsoft.com/en-us/copilot/cowork/cowork-admin-governance)).

**Copilot Managed Runtime (CMR) (GA app hosting)**
Microsoft 365-governed hosting for JavaScript/TypeScript single-page applications (`managedapps.cloud.microsoft`) with built-in Entra sign-in, four creation paths (Cowork, Copilot Studio Apps, Copilot Code, and `@microsoft/cmr-cli` / `@microsoft/cmr-apps`), and three fixed-at-creation repository modes (platform-managed Git, bound GHEC repo, or `--repo none`). App hosting reached **GA November 17, 2026** (Studio/Cowork app creation announced GA rolling out while Learn overviews retain Preview/Frontier labels; `msagent` local Studio CLI is **Public Preview**; Fabric backend is **Frontier Public Preview**; CMR-hosted Code Agents are **Early Access Preview**). Runtime requires Power Apps Premium or a CMR Copilot Credits spending policy ([CMR overview](https://learn.microsoft.com/en-us/copilot/managed-runtime/overview)).

**Customer Conversation harness (GA Nov 18, 2026)**
Copilot Studio harness purpose-built for customer-facing voice and digital chat with specialist sub-agents and contextual live-agent escalation (announced **GA November 18, 2026** by VP Jason Moore; Learn changelog lags as Preview; pairs with **Microsoft Contact Center Intelligence, GA November 18, 2026**). Speech channels do not support end-user sign-in for user-authenticated knowledge sources ([Harnesses overview](https://learn.microsoft.com/en-us/microsoft-copilot-studio/harnesses-overview)).

**Copilot Credit Pre-Purchase Plan**
{: #copilot-credit-pre-purchase-plan }
The **second** of Microsoft's two distinct Azure prepurchase products, denominated in **Copilot Credit Commit Units (CCCUs)** and covering *"eligible Copilot Credit usage."* One CCCU pays down US$1 of qualifying retail cost. One-year term, auto-renew on by default, **all purchases final**. It applies **before** the broader [Microsoft Agent Prepurchase Plan](#agent-prepurchase-plan) in the benefit precedence chain; narrow benefits burn first ([Copilot Credit Pre-Purchase Plan](https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/copilot-credit-p3), updated 2026-07-17).

**Copilot Studio for Teams (retiring, with a scope limit)**
Microsoft states verbatim: *"After the end of June 2026, it will no longer be possible to use the Copilot Studio for Teams app to create classic chatbots. The app will redirect you to the Copilot Studio web app instead."* **Read the scope before you plan a migration:** this applies to **makers on a Teams plan**, who *"are limited to creating agents that use classic orchestration… and they can only publish these agents to Microsoft Teams."* **Standalone Copilot Studio subscriptions are unaffected** ([Get started with Copilot Studio for Teams](https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-get-started-teams), verified 2026-07-29).

**Computer Use Agent (CUA) (GA)**
Copilot Studio tool that lets agents automate web and desktop applications using vision-based AI models (OpenAI CUA, Anthropic Claude Sonnet 4.5) with virtual mouse and keyboard control. Includes stored credentials (internal or Azure Key Vault), URL/application access control allowlists, human supervision gates via email, Cloud PC pooling for scalable execution, and session replay audit logging. Billed at 5 Copilot Credits per step. Generally available across commercial Power Platform geographies (GA: May 13, 2026). Best for automating legacy systems or applications that lack APIs ([Computer Use](https://learn.microsoft.com/en-us/microsoft-copilot-studio/computer-use), updated 2026-04-03).

**Copy to Copilot Studio**
Copies an Agent Builder agent's definition and SharePoint and website knowledge into Copilot Studio as a snapshot. Other configurations, including enterprise connectors and embedded files, must be set up again; the procedure does not list actions among the copied configurations ([Copy an agent to Copilot Studio](https://learn.microsoft.com/en-us/plugins/copy-agent-to-copilot-studio), retrieved 2026-11-30).

**Custom Engine Agent**
Microsoft 365 Copilot extension built with pro-code SDKs (M365 Agents SDK, Bot Framework) that provides custom orchestration logic, external API integration, and advanced workflows beyond Declarative Agent constraints. Runs on your infrastructure or Azure services while appearing in M365 Copilot as a scoped experience ([Custom engine agents overview](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/overview-custom-engine-agent), updated 2026-01-13). *When to use:* Choose custom engine agents when you need complex orchestration, multi-step reasoning, external service integration, or full code control. Use [Declarative Agents](#declarative-agent) for simpler Microsoft 365 and Copilot Studio scenarios with platform-managed orchestration. Can also build custom engine agents in Copilot Studio using Topics and custom connectors. See Decision Framework Q2 for build approach guidance.

## D

**Declarative Agent**
{: #declarative-agent }
Microsoft 365 Copilot agent that packages instructions, knowledge, and nested API/MCP actions inside a platform-managed experience inheriting M365 tenant controls. Action manifests (`ai-plugin.json`) belong to their containing Declarative Agent, distinct from package-level `manifest.json -> agentConnectors`. It does not provide the custom orchestration ownership of a [Custom Engine Agent](#c) ([Declarative Agents overview](https://learn.microsoft.com/en-us/plugins/overview-declarative-agent)).

**Dataverse MCP Server (GA `/api/mcp`; Frontier direct Foundry OAuth)**
Native Model Context Protocol endpoint on **Microsoft Dataverse** exposing 16 standard tools (`/api/mcp`, **GA**, including renamed `describe`, `search`, `search_data`, and `invoke_api`; external-agent billing began December 15, 2025) and preview tools (`/api/mcp_preview`, **Preview**). GA for Copilot Studio, VS Code/CLI, Claude, and self-hosted pro-code agents; direct managed **Foundry Agent Service** OAuth identity passthrough (`McpServers.Dataverse.All`) is **Frontier-gated** ([Dataverse MCP Server FAQ](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-mcp-faq)).

## E

**Ephemeral Agent (Foundry Responses API, GA)**
Microsoft Foundry's fourth build path (alongside Prompt, Voice, and Hosted Agents) where instructions, tools, and model selection live in application source control and execute per request against the project's **Responses API**, preserving catalog models, platform tools, OBO auth, and telemetry without persisted Foundry agent versions ([Foundry Agent Service overview](https://learn.microsoft.com/en-us/azure/foundry/agents/overview#use-the-responses-api-for-ephemeral-agents)).

**Microsoft Entra Agent ID (generally available)**
{: #entra-agent-id }
Not a concept, and not a preview feature. It is a **formally named product**. Microsoft's own words: *"Microsoft Entra Agent ID is a product within Microsoft Entra that provides the platform for creating and managing agent identities and agent identity blueprints. Agent ID is available for all Microsoft Entra customers."* The what's-new page adds: *"Microsoft Entra Agent ID is now generally available."* ⚠️ **We state the status, not a month.** Microsoft does not publish one on the page, and neither will we.

It extends Entra controls to agents across five pillars: **Conditional Access** (adaptive policies, Microsoft Managed Policies blocking high-risk agents), **ID Governance** (entitlement management, required sponsors, time-bound access packages), **ID Protection** (anomaly detection, risk-based automatic remediation), **Network Controls** (web categorization, file restrictions, prompt injection blocking, threat intelligence filtering), and an **Agent Identity Platform** for developers (auto-discovery, A2A/MCP authorization, standard protocol authentication). Licensing runs through E5/E7 or standalone options including Microsoft Entra Internet Access ([What is Microsoft Entra Agent ID?](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id), re-verified 2026-07-29).

## F

**Fabric data agent (GA)**
Conversational analytics agent for Q&A over Fabric OneLake sources (lakehouse, warehouse, semantic models, KQL) that respects user permissions. **Generally available**, and note the rename: this shipped previously as the **"AI skill."** Requires **F2+ or P1+ capacity**. Designed for insights, not for orchestrating other agents ([Fabric data science documentation](https://learn.microsoft.com/en-us/fabric/data-science/), retrieved 2026-07-29).

**Fabric IQ (Preview)**
The semantics layer for the data estate: a documented **Preview workload in Microsoft Fabric** that carries **ontologies**, **graph models**, **semantic models**, and **operations agents**, the vocabulary that turns a table named `CUST_MSTR` into "a customer." One of the four capabilities under the Microsoft IQ umbrella. Documented at [`/fabric/iq/`](https://learn.microsoft.com/en-us/fabric/iq/) with its own training path and terminology entry (retrieved 2026-07-29).

**Foundry (classic)**
Microsoft's current name for the **hub-based** Foundry project experience, documented at `/azure/foundry-classic/`. It is not a legacy footnote: several capabilities (standalone Azure OpenAI resources, Assistant creation, Audio playground, AI service fine-tuning, Content Understanding, prebuilt video prompts) are **not supported in the new Foundry portal at GA** and still require it. The two portals do not have feature parity; validate before you commit.

**Foundry Tools**
The current name for what was **Azure AI Services** (speech, vision, language, Content Understanding), surfaced inside Microsoft Foundry. Separately, **Azure AI Search was renamed Foundry IQ** in November 2026 (`Foundry IQ (Azure AI Search)`), while keeping `Microsoft.Search` and existing endpoints unchanged.

**Frontier (Copilot Frontier)**
Early access program for experimental and preview Copilot features across web apps, desktop apps, and agents. Organizations opt in through the Microsoft 365 admin center under **Copilot** > **Settings** > **View all** > **Copilot Frontier**, then assign access to all users or to specific users and groups ([Configure user access](https://learn.microsoft.com/en-us/copilot/implement/configure-copilot-admin-center#configure-user-access); [Get started with Frontier](https://learn.microsoft.com/en-us/microsoft-365/change-management/get-started-frontier?view=o365-worldwide)).

**Foundry Local**
A component of Microsoft Foundry for running selected models locally on supported devices, enabling offline inference, lower latency, and reduced data egress. Availability varies by platform and model, so validate current Microsoft Learn guidance before production use ([Foundry Local overview](https://learn.microsoft.com/en-us/azure/foundry-local/what-is-foundry-local), retrieved 2026-06-08).

**Foundry Local on Azure Local (Preview)**
Edge deployment path for running selected Foundry Local capabilities in customer-controlled Azure Local environments. Use it for sovereign, disconnected, or site-local workloads that need inference near the data boundary ([Foundry Local on Azure Local](https://learn.microsoft.com/en-us/azure/azure-sovereign-clouds/private/foundry-local/overview), retrieved 2026-06-08).

**Fireworks Models (Preview)**
Third-party model provider available on Microsoft Foundry, offering additional model options through the Foundry model catalog. See [Fireworks models on Microsoft Foundry](https://learn.microsoft.com/en-us/azure/foundry/how-to/fireworks/enable-fireworks-models).

**Foundry Agent Service**
An **optional** managed PaaS within Microsoft Foundry for building, deploying, and scaling agents. Its Responses API gives hosted or external code one endpoint for Foundry models and platform tools. The managed runtime provides conversations, tool calls, session state, versioning, stable endpoints, and autoscaling. Its capabilities include built-in and custom tools such as file search, web search, code interpreter, memory, MCP, and custom functions; Entra identity, OBO authentication, RBAC, content filters, private networking, and BYO Azure resources; and tracing, metrics, Application Insights, evaluation, and publishing to Teams, M365 Copilot, and Entra Agent Registry.

The parent service is GA, while agent types, A2A directions, tools, SDKs, and publishing paths have independent statuses. Prompt Agents are GA; Hosted Agent surfaces have mixed maturity and require the [Hosted Agent Constraint Card]({{ '/docs/technologies#the-hosted-agent-constraint-card' | relative_url }}) review. **Foundry Workflows: Retiring from Preview without a GA path on December 1, 2026.** Use Agent Service when its managed runtime, endpoint, scaling, identity, and observability fit the workload. Existing Agent Framework or custom code can call the Responses API from another host without creating an Agent Service resource ([Foundry Agent Service overview](https://learn.microsoft.com/en-us/azure/foundry/agents/overview), updated 2026-07-09).

**Foundry IQ (Azure AI Search)**
Renamed from **Azure AI Search** in November 2026 (`Microsoft.Search`, endpoints, and SDK namespaces unchanged). Combines enterprise hybrid/vector search with agentic knowledge bases. The **`2026-10-01` REST data plane is GA** for query planning, `minimal`/`low`/`medium` effort, answer synthesis, citations, indexed SharePoint & document ACLs, and File/indexed SQL sources. Portal KB authoring, Foundry Agent Service's `RemoteTool` MCP bridge, **Microsoft Retriever 1** (`auto` effort, `2026-11-01-preview`), remote SharePoint, remote MCP/Work IQ/Fabric sources, and Purview label enforcement remain **Preview** ([What's new in Foundry IQ](https://learn.microsoft.com/en-us/azure/search/whats-new#november-2026); [Foundry IQ overview](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/what-is-foundry-iq)).

**Microsoft Foundry governance (formerly Foundry Control Plane)**
Microsoft Learn's current name for Foundry's enterprise governance plane covering model/agent compliance visibility, guardrails, and policy integration across Azure ([Microsoft Foundry governance](https://learn.microsoft.com/en-us/azure/foundry/control-plane/overview)).

**Content Understanding (GA)**
Multimodal AI service in Foundry Tools that extracts structured content from documents, images, audio, and video files (`2025-11-01` GA; Search document skill, layout-aware semantic chunking, and generated figure descriptions GA in `2026-04-01` / `2026-10-01`) ([Azure Content Understanding](https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/overview)).

## G

**GitHub AI Credits**
The developer-side usage meter (**1 credit = $0.01**), which replaced PRUs on June 1, 2026 (legacy annual Pro/Pro+ subscriptions retain PRUs until expiry). Copilot **Business** includes **1,900** pooled credits/assigned user/month; **Enterprise** includes **3,900** (promotional uplift ended September 1, 2026). Inline code completions and next-edit suggestions do not consume credits. **Agentic Autofix (GA)** bills from a separate **Code Security AI Credits** SKU budget plus Actions minutes, and cloud sandbox compute bills separately starting November 23, 2026 ([GitHub organization Copilot billing](https://docs.github.com/en/copilot/concepts/billing-and-usage/organizations-and-enterprises/billing)).

**Microsoft Copilot SDK 2.0 (GA, formerly GitHub Copilot SDK)**
Renamed October 28, 2026 from GitHub Copilot SDK and shipped as **v2.0 GA** at Ignite (November 17, 2026) on a native Rust core with bindings for **Node.js/TypeScript, Python, Go, .NET/C#, Java, and Rust** ([`microsoft/copilot-sdk`](https://github.com/microsoft/copilot-sdk)). Supports in-process or shared multi-session runtime (`mode: "empty"`), per-session credentials, explicit tool allowlists, and Azure Managed Identity via `bearerTokenProvider`. Note that **Foundry Hosted Agents (GA) supports Python and C# only**, so TypeScript, Go, Java, and Rust SDK apps default to customer-operated hosting (ACA/AKS).

**Graph Connector (Copilot Connector)**
Connector that ingests external content into Microsoft Graph's semantic index (synced, GA) or queries live external tools via MCP under delegated OAuth (federated, connector-specific maturity) ([Copilot connectors overview](https://learn.microsoft.com/en-us/plugins/overview-copilot-connector)).

## H

**Harness**
The software layer that turns a model into a working agent: the loop that decides what the model can see, which tools it may call, what happens when a call fails, and when to stop. A model answers and stops; a harness gives it legs. The term is borrowed from *test harness* in software engineering and is the practitioner shorthand for what the SWE-agent research group named the **Agent-Computer Interface** (see below). Adjacent terms are not synonyms: an **agent framework** is the library you build a harness with, an **orchestrator** is the part that decides what runs next, and an **agentic loop** is the observe-plan-act cycle the harness wraps and governs.

Microsoft does not use one canonical word for this. GitHub calls the Copilot SDK a *"production-tested agent runtime,"* Copilot Studio's newer agent experience refers to an *"enhanced orchestration runtime,"* and Microsoft Agent Framework publishes the clearest first-party definition: *"An agent harness is the runtime scaffolding that turns a language model into an agent that can perform work"* ([Agent Harness](https://learn.microsoft.com/en-us/agent-framework/concepts/harness), retrieved 2026-08-17). Different words, same architectural slot. Knowing that saves you an argument in a design review.

**Harness quality**
The observation that how an agent is wrapped can matter as much as which model is inside it. The [SWE-agent paper](https://arxiv.org/abs/2405.15793) (Yang et al., NeurIPS 2024) found that deliberately designing the agent-computer interface produced several-fold improvement on the same underlying model. The counterweight arrived from the same research group: **mini-SWE-agent**, a deliberately minimal harness with no custom tooling beyond bash, matches its far more elaborate predecessor. **Complexity is not the variable; design is.** Treat both findings as coding-benchmark evidence rather than a measured claim about enterprise workloads.

**Hosted Agent**
A code-based, containerized Python or C# agent on Foundry Agent Service. You can use Microsoft Agent Framework, LangGraph, Semantic Kernel, another framework, or custom code. You own orchestration and runtime behavior; Foundry manages deployment, a dedicated endpoint and Entra agent identity, per-session compute and persistent files, scale-to-zero and state restoration, immutable versions and weighted rollouts, lifecycle, and Application Insights/OpenTelemetry observability. Hosted Agents can expose Responses, arbitrary-JSON Invocations, WebSocket, Activity, and Preview A2A protocols. Foundry-managed tools are consumed through a Toolbox MCP endpoint rather than attached directly to the agent definition.

Each session runs in a **VM-isolated sandbox**, and session IDs drive allocation, so applications map identities or conversations to sessions. Choose this path when you need that isolation, custom protocols, persistent session state, and Foundry-managed operations. Review the complete [Hosted Agent Constraint Card]({{ '/docs/technologies#the-hosted-agent-constraint-card' | relative_url }}) for compute sizes, lifecycle, scale, revisions, BYO-VNet prerequisites, regions, identity, storage, cost, and mixed feature maturity. Use Azure Container Apps or AKS when you need broader scale or direct infrastructure control ([Hosted agents](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/hosted-agents), updated 2026-07-13).

## M

**MCP (Model Context Protocol)**
Open protocol for tools and resources that lets agents connect to external systems in a structured, stateful, and secure manner; supported by Microsoft via MCP servers (for example, Azure MCP Server) and client integrations ([What is the Azure MCP Server (Preview)?](https://learn.microsoft.com/en-us/azure/developer/azure-mcp-server/), retrieved 2026-02-18). Copilot Studio consumes tools and resources published by remote MCP servers; its MCP integration is GA ([Extend your agent with Model Context Protocol](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agent-extend-action-mcp), updated 2026-04-17).

**Model Router (GA)**
Foundry capability that routes requests across eligible chat models based on routing profiles and optional model subsets, with automatic failover when a routed model experiences instability. The supported model list changes frequently, so treat the [model router supported models table](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-router#supported-models) as the source of truth instead of hard-coding model names in this framework ([What's new in model router in Microsoft Foundry Models?](https://learn.microsoft.com/en-us/azure/foundry/foundry-models/whats-new-model-router), updated 2026-03-24).

**Microsoft Discovery**
Enterprise Azure service for scientific research and development workflows, including hypothesis generation, simulation orchestration, experimentation, and long-term knowledge capture. Microsoft Discovery is a specialized R&D platform, not a general enterprise agent selection pattern. The Microsoft Discovery app is a separate desktop experience in Preview ([What is Microsoft Discovery?](https://learn.microsoft.com/en-us/azure/microsoft-discovery/overview-what-is-microsoft-discovery), retrieved 2026-06-08; [Discovery and Discovery app](https://learn.microsoft.com/en-us/azure/microsoft-discovery/concept-discovery-and-discovery-app), retrieved 2026-06-08).

**Microsoft Agent 365 (GA)**
The fleet control plane for agents: identity, registry, lifecycle, and centralized observability in the Microsoft 365 admin center (**GA May 1, 2026**, $15/user/month, included in **Microsoft 365 E7**). Includes **Agent Registry**, **Agent Map**, **Connected Platforms** (manual, read-only-by-default inventory discovery across seven third-party platforms including AWS Bedrock and Vertex AI), and **Shadow AI (Preview)**. Note that agent user accounts/mailboxes/Teams presence remain **Frontier Preview** ([Overview of Microsoft Agent 365](https://learn.microsoft.com/en-us/microsoft-agent-365/overview); [Connected Platforms](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/connected-platforms)).

**Microsoft Copilot harness (GA in Studio; Public Preview in Foundry)**
Renamed October 28, 2026 from *GitHub Copilot harness* in Copilot Studio: adaptive multi-step harness supporting `SKILL.md` skills, file generation, Work IQ (writes enabled by default), memory, and hooks (meters Copilot Credits for building, testing, evaluating, and running with zero M365 USL waiver; one-way Preview copy from Standard excludes knowledge sources, Power Fx, and child agents). Separately, **Microsoft Copilot harness in Foundry (Public Preview)** offers a managed runtime option for Foundry Prompt Agents ([Harnesses in Copilot Studio](https://learn.microsoft.com/en-us/microsoft-copilot-studio/harnesses-overview); [Copilot harness in Foundry](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/use-tools-skills-copilot-harness)).

**Microsoft 365 Copilot licensing ladder**
Three rungs, not one SKU. **Microsoft 365 Copilot Chat** requires no add-on and meters agent usage pay-as-you-go. **Microsoft 365 Copilot** is the add-on license. **Microsoft 365 E7** is the top rung. Smaller organizations have their own rungs, which this framework previously omitted: **Microsoft 365 Copilot Business** (SMB add-on), plus **Microsoft 365 Business Standard with Copilot** and **Business Premium with Copilot**, announced 2026-05-28, **GA 2026-07-01**.

**Microsoft 365 E7**
The top enterprise bundle. Microsoft's verbatim description: *"Microsoft 365 (E7) includes Microsoft 365 E5, Microsoft 365 Copilot, Microsoft Agent 365, and Microsoft Entra Suite."* The March 2026 announcement blog stated $99/user/month with GA on May 1, 2026, and availability with and without Teams. Treat pricing as blog-sourced and confirm commercially. Designed for organizations scaling agents across the workforce, where identity, productivity, and security need to arrive as one purchase rather than four ([Wave 3 announcement](https://www.microsoft.com/en-us/copilot/blog/2026/03/09/powering-frontier-transformation-with-copilot-and-agents/), published 2026-03-09).

**Microsoft Foundry**
The unified brand for Microsoft's AI development and management platforms, spanning Cloud (Microsoft Foundry (Azure)), Client (Windows AI Foundry), and Edge (Foundry Local). It provides a consistent toolchain for model selection, agent orchestration, and observability ([What is Microsoft Foundry?](https://learn.microsoft.com/en-us/azure/foundry/what-is-foundry), retrieved 2026-08-17). The new Foundry portal reached general availability in March 2026 for core scenarios (model discovery, agent development, evaluations, fine-tuning, red teaming, quota management). **Platform note:** Microsoft Foundry (Azure) is available in two portal experiences: **[Foundry (classic)](#f)** (hub-based, documented at `/azure/foundry-classic/`) and the new Foundry portal. They do **not** have feature parity. Documentation uses `?view=foundry-classic` or `?view=foundry-nextgen` parameters. **Service distinction:** Microsoft Foundry is the PLATFORM (portal, model catalog, prompt flow, evaluations). Microsoft documents **"more than 1,900 models"** in its catalog. [Foundry Agent Service](#f) is an OPTIONAL managed runtime within the platform for hosting agents. You can use Foundry without Agent Service by deploying custom code. See Decision Framework Q4 for platform vs service guidance.

**Microsoft IQ (GA Nov 17, 2026)**
Microsoft's enterprise context management umbrella (no separate SKU) uniting four intelligence surfaces with distinct maturity boundaries: **Foundry IQ (Azure AI Search)** (`2026-10-01` REST GA; portal/MCP Preview), **Work IQ** (APIs, Studio harness, & Business Applications GA; MCP `retrieve` spec Preview), **Fabric IQ** (Data Agents & Power BI MCP GA; workload & ontology Preview), and **Web IQ** (**GA** for paid Azure subscriptions; Commerce Private Preview) ([Microsoft IQ overview](https://learn.microsoft.com/en-us/microsoft-iq/)).

**Microsoft Scout (Frontier Preview)**
Desktop always-on personal agent for Windows and macOS (`learn.microsoft.com/en-us/microsoft-scout/overview`). Microsoft announced **Copilot Autopilot (Frontier Preview)** as the cloud-hosted lineage from Scout while maintaining separate desktop Scout documentation.

**MXC (Microsoft Execution Containers) (GA on Windows 11)**
Policy-driven OS containment for local agent tools and code execution on Windows 11 (**GA** announced at Ignite November 17, 2026; Local Micro VMs remain **Experimental**) ([Windows Ignite 2026](https://blogs.windows.com/windowsexperience/2026/11/17/microsoft-ignite-2026-building-windows-for-the-next-era-of-work/)).

**Multi-Agent Orchestration**
Coordination among multiple agents. Keep **direct delegation** (A2A), **hierarchical handoff**, and **deterministic orchestration** separate: they solve different control problems and carry different lifecycle labels. Agent Framework provides GA code-first orchestration patterns; incoming Foundry A2A endpoints are Preview. A single agent triggered by an event is not multi-agent orchestration ([Agent Framework orchestration patterns](https://learn.microsoft.com/en-us/agent-framework/workflows/orchestrations/)).

## N

**NLWeb**
An open project where web endpoints act as MCP servers, allowing websites to provide conversational interfaces and be easily discoverable by AI agents ([NLWeb](https://github.com/nlweb-ai/NLWeb), retrieved 2026-08-17). NLWeb has since moved out of Microsoft's GitHub organization and is developed in the open at `nlweb-ai/NLWeb`.

## O

**Orchestration**
Coordinating agents, workflows, and function calls to execute multi-step solutions, often implemented with Agent Framework workflows that provide routing, state management, and human-in-the-loop checkpoints ([Microsoft Agent Framework](https://learn.microsoft.com/en-us/agent-framework/overview/), updated 2026-02-20).

## P

**Planetary Computer Pro**
A managed platform for geospatial insights that allows customers to ingest, manage, and analyze private geospatial data within Azure, integrating with Fabric and third-party tools ([Microsoft Planetary Computer Pro](https://learn.microsoft.com/en-us/azure/planetary-computer/), retrieved 2026-08-17).

**Plugin**
A term largely superseded by **Tool** or **MCP Server**. Originally referred to extensions for ChatGPT/Copilot; the ecosystem has shifted toward the Model Context Protocol (MCP) for standardized interoperability.

**Prompt Flow**
Microsoft Foundry (Azure)'s visual DAG environment for orchestrating LLMs, prompts, and Python tools, comparing prompt variants, collaborating across teams, and deploying flows as managed endpoints ([Prompt flow in Microsoft Foundry portal (classic)](https://learn.microsoft.com/en-us/azure/foundry-classic/concepts/prompt-flow), updated 2026-02-27). **Note:** Prompt Flow is available only in the Foundry (classic) portal. For new projects, use [Agent Framework Workflows](https://learn.microsoft.com/en-us/agent-framework/workflows/).

**Prompt Agent**
{: #prompt-agent }
The configuration-defined agent type in **Microsoft Foundry Agent Service (GA)**. It defines instructions, model, and supported tools while Agent Service owns the runtime. Microsoft supports production agents that fit this managed model, especially when custom orchestration code is unnecessary.

**Framework recommendation:** favor Prompt Agents for prototypes, sandboxes, internal tools, and low-impact production. The configuration model accelerates delivery by limiting runtime ownership: teams cannot add arbitrary orchestration code or define the hosting topology, and capacity remains bounded by service quotas plus model, tool, and regional availability. Component maturity also varies across tools, SDKs, protocols, and publishing paths. These boundaries reduce the controls available for custom scaling, failover, rollback, deterministic middleware, and workloads whose RTO/RPO must be implemented and evidenced by the application team. For most pro-code production agents with those requirements, use **Microsoft Agent Framework** on Azure Container Apps or AKS so the team owns orchestration, deployment topology, resilience, and observability. Use a [Hosted Agent](#h) only when its isolation model and full constraint card fit. This recommendation is the framework's risk posture, not a Microsoft support restriction ([Foundry agent types](https://learn.microsoft.com/en-us/azure/foundry/agents/overview#agent-types); [Agent Service limits, quotas, and regions](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/limits-quotas-regions); [Microsoft Agent Framework](https://learn.microsoft.com/en-us/agent-framework/overview/)).

## R

**RAG (Retrieval Augmented Generation)**
A design pattern that pairs Azure AI Search retrieval with LLMs, now optimized by agentic retrieval that plans subqueries, runs hybrid search with semantic ranking, and returns structured grounding for high-fidelity answers ([Retrieval Augmented Generation (RAG) in Azure AI Search](https://learn.microsoft.com/en-us/azure/search/retrieval-augmented-generation-overview), updated 2026-01-15). *When to use:* Choose RAG when agents need current or proprietary data not present in the model's training set. RAG is preferred over fine-tuning when data changes frequently or when you need explicit source citations for compliance. For complex multi-hop reasoning, consider [Agentic Retrieval](#a) instead. See Decision Framework Q3 for data strategy guidance.

**Rayfin (Preview)**
Open-source SDK and CLI for defining and deploying a managed application backend on Microsoft Fabric. Rayfin lets developers or coding agents describe backend components such as databases, business logic, APIs, identity, and access policies in code, then deploy them onto Fabric so app data lands in OneLake under Fabric governance. Use it when building AI-enabled applications that need a production backend close to governed Fabric data ([Rayfin product page](https://www.microsoft.com/en-us/microsoft-fabric/features/rayfin), retrieved 2026-06-08).

**Researcher Agent (GA)**
Pre-installed agent in Microsoft 365 Copilot Chat that performs multi-step research across web and work data sources. Admins can connect specialized Declarative Agents to Researcher for domain-specific task delegation, creating multi-agent workflows within the M365 trust boundary. GA since July 2025 ([Researcher and Analyst GA](https://www.microsoft.com/en-us/copilot/blog/2025/06/02/researcher-and-analyst-are-now-generally-available-in-microsoft-365-copilot/), published 2025-06-02).

**Responses API (GA)**
The modern API primitive that replaced the Assistants API in Microsoft Foundry, using Conversations and Response Items with background mode and durable streams. **Assistants API and `azure-ai-inference` retired August 26, 2026**, and **Classic Foundry Agents (v1) retire March 31, 2027** ([Use the Azure OpenAI Responses API](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/responses); [Foundry migration guide](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/migrate)).

## S

**Shadow AI**
The agents your organization is running that nobody approved. Microsoft has made this a named, tooled governance problem rather than a worry: the **Microsoft 365 admin center Shadow AI** experience (**Frontier / public preview**; requires **E5**, Intune enrollment, Frontier opt-in, and Global Secure Access for traffic metadata) detects unsanctioned local AI agents on managed devices, and **Agent 365 lists Shadow AI (preview)** as a component.

The enforcement is real and specific. **OpenClaw is currently the only agent with both detection *and* blocking available:** blocking creates an Intune policy named **`A365 - Block OpenClaw`**. Intune ships a *"Local AI Agent Baseline - OpenClaw security baseline"*; **Defender for Endpoint** local AI agent discovery **(Preview)** lists the category *"Claw-based agents: OpenClaw, Clawpilot, QClaw, Claw/Nanobot"* plus AI agent runtime protection. **Detection only, no blocking:** ChatGPT Desktop, Ollama Desktop, Poe Desktop, Claw/ZeroClaw, OpenCode, Claude Desktop.

Two operational facts that decide whether this is a control or a report: policy propagation runs **15 minutes to 8 hours**, and **blocking applies only to managed Windows devices enrolled in Intune.** Everything else is visibility.

**Skills/Tools**
Function tools, hosted services, or built-in capabilities that agents attach at construction or per run, enabling actions like web search, file retrieval, or code execution within Agent Framework ChatClientAgent and ChatAgent implementations ([Agent Tools](https://learn.microsoft.com/en-us/agent-framework/agents/tools/), updated 2026-02-13).

⚠️ **"Skill" now means three different things, and mixing them up will cost you a design review.** *(1)* In Copilot Studio's newer agent experience, a **skill** is a modular set of instructions loaded on demand for a specific situation. Learn documents the package as a ZIP containing *"A SKILL.md file containing YAML front matter (name, description) and Markdown instructions"* plus optional supporting files such as scripts ([Skills overview](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/skills-overview), updated 2026-06-30). *(2)* In the older Bot Framework lineage, a **skill** was a callable service another bot could invoke. Same word, unrelated construct, still findable in older documentation. *(3)* In Agent Framework, "skills" is used loosely as a synonym for tools, as above. When someone says "put it in a skill," ask which of the three they mean.

**Why the first meaning matters, and where it stops.** A skill is Markdown and files rather than a proprietary artifact, so it exports and imports cleanly between agents. But Learn scopes skills to the **GitHub Copilot harness** specifically, listing them as *"not a focus"* for the standard and Copilot chat harnesses. So skills are the reuse unit *within* that harness, not a universal portability layer across Copilot Studio. Reuse across harnesses relies on the more basic pieces: instructions, knowledge sources, and connectors.

## V

**Vibe coding**
Coined to describe working with an AI where you *"give in to the vibes"* and stop reading the generated code: accepting diffs without review, pasting errors back without comment, letting the codebase grow beyond your own comprehension. **Its author scoped it explicitly to throwaway weekend projects.** It was never proposed as a methodology for production software; it became an accusation only after people applied it well outside that scope. Used precisely, it names a legitimate mode: exploratory, disposable, and honest about being both. Used loosely, it's just a way to call someone careless. Contrast with **agentic engineering**. Microsoft and GitHub use the term as a foil, describing it as suitable for quick prototypes but less reliable for mission-critical applications.

**Vibe engineering**
Coined as the deliberate antonym of vibe coding: the same agents, directed by experienced engineers applying *more* rigor rather than less: tests, planning, specs, review, and guardrails. The term did real work by naming the opposite of vibe coding, and you will still hear it in the wild. Note for anyone standardizing vocabulary: **the engineer who coined it has since conceded that "agentic engineering" won**, and moved to that term.

## W

**Web IQ (GA for paid Azure subscriptions; Commerce Private Preview)**
Microsoft IQ capability for grounding agents in live public web signals (waitlist removed; Azure credits excluded; **Commerce** remains **Private Preview**) ([Web IQ pricing](https://learn.microsoft.com/en-us/web-iq/resources/pricing); [Web IQ announcement](https://blogs.bing.com/webiq/2026/6/announcing-microsoft-web-iq/)).

**Work IQ**
The intelligence layer that powers Microsoft 365 Copilot and **Business Applications in Work IQ** (Dynamics 365 Sales/Customer Service, Power Apps, and **Dataverse Ask API** `/api/iq/v1.0/`).

**Status:** **Work IQ APIs**, **Studio Microsoft Copilot harness Work IQ** (writes enabled by default), and **Business Applications in Work IQ** are **GA** (announced November 18, 2026; Dynamics 365 ERP and Cowork plugin **Preview**; Studio `Business apps` picker still carries a Preview label). Work IQ MCP `retrieve` was announced **GA** at Ignite while the MCP reference spec still carries a **Public Preview** banner; Foundry's native Work IQ wrapper remains **Preview**.

**Architectural constraints:** **(1)** Entra delegated user auth only (no app-only auth); **(2)** direct Work IQ APIs bill in Copilot Credits independent of M365 Copilot seat licenses, whereas the documented Foundry Work IQ MCP quickstart requires an M365 Copilot seat per calling user ([Work IQ API overview](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/work-iq/api-overview); [Work IQ MCP overview](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/work-iq/mcp/overview); [Business Applications in Work IQ](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/business-applications-work-iq)).

**Foundry Workflows (Retiring)**
A legacy Foundry Workflow definition. **Retiring from Preview without a GA path on December 1, 2026.** Do not use for new solutions. Map existing code-first orchestration to Agent Framework, visual business processes to Logic Apps, direct delegation to A2A, or exported YAML to Hosted Agents only when the [complete constraint card]({{ '/docs/technologies#the-hosted-agent-constraint-card' | relative_url }}) fits ([retirement and migration guidance](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/workflow)).

---

**Back to:** [Home]({{ '/' | relative_url }})
