---
layout: default
title: Microsoft AI Technologies
nav_order: 8
description: "Complete reference for Microsoft's AI technology portfolio"
---

<!-- markdownlint-disable-next-line MD025 -->
# Microsoft AI Technologies Reference

{: .no_toc }

This page is the specification ledger for Microsoft's AI portfolio. Use it after you have narrowed the architectural role: **consume, extend, build, host, or govern**. Every entry separates what is generally available today from what remains in preview, where the authority boundary sits, and which meter pays the bill.

> **Problem-first reminder:** Choose who owns the next action before choosing who hosts the agent. Start with the business outcome in [Scenarios]({{ '/docs/scenarios' | relative_url }}) and gate platform escalation through the [Decision Framework]({{ '/docs/decision-framework' | relative_url }}). A product's GA banner never promotes every harness, connector, or deployment route inside it.

## Table of contents

{: .no_toc .text-delta }

1. TOC
{:toc}

---

### Core AI Platforms

{: .no_toc }

<span id="m365-copilot"></span>

## Microsoft 365 Copilot {: .tech-heading }

**The Trade-off: Zero Infrastructure Ownership vs. Fixed SaaS Boundaries.** Before commissioning a custom agent, check what the employee's existing copilot already finishes in five minutes.

**Description:** Microsoft's tenant-aware workspace and productivity assistant across web (`copilot.cloud.microsoft`), desktop, mobile, and Microsoft 365 apps. Keep two names distinct: **Microsoft Copilot** is the unified application (and **Microsoft Copilot Chat** is the web-grounded chat experience), while **Microsoft 365 Copilot** remains the paid commercial user subscription license (USL).
**Official Docs:** [Microsoft Copilot overview](https://learn.microsoft.com/en-us/copilot/plan/copilot-overview) | [Plugins & extensibility](https://learn.microsoft.com/en-us/plugins/overview)
**Status:** GA (core app, Chat, Home, Office in Copilot, Cowork, Researcher, and Analyst are GA; specific modes and admin capabilities carry independent Frontier or Preview labels below)

**Capabilities Across Consume and Extend:**

- **Four-column capability model ("The Plug-In Hybrid"):** Microsoft structures access like a plug-in hybrid, pairing a fixed-rate seat battery for everyday work with a metered credit tank for delegated execution ([Copilot overview](https://learn.microsoft.com/en-us/copilot/plan/copilot-overview), retrieved 2026-11-23):
  1. *Copilot Chat (Basic):* Included with eligible M365 plans for web-grounded chat and instruction/web declarative agents; work-grounded custom agents bill pay-as-you-go (PAYG).
  2. *Microsoft 365 Copilot (Basic):* Fair-use in-app assistance across Office apps and 30-day Teams meeting recap without automatic tenant-wide Work IQ chat grounding.
  3. *Microsoft 365 Copilot (Premium):* Paid USL ($30/user/month commercial reference) covering Graph and Work IQ grounding, SharePoint Advanced Management, Auto model routing, fair-use manual model selection, Researcher and Analyst (**GA**), and **Office in Copilot (GA)**.
  4. *Usage-Based Billing (UBB):* Requires the paid USL plus an admin spending policy backed by **Copilot Credits** ($0.01/credit PAYG or $200 per 25,000-credit monthly pack) to unlock **Cowork (GA)**, **Copilot Code (Frontier Preview)**, and **Copilot Autopilot (Frontier Preview)**.
- **Home, Office in Copilot, and Auto routing:** **Home (GA, Nov 17, 2026)** unifies interactive Chat and delegated Cowork in one workspace, while **Office in Copilot (GA, Nov 17, 2026)** embeds live Word, Excel, and PowerPoint co-authoring inside the app under the USL without burning credits ([Ignite Copilot announcement](https://www.microsoft.com/en-us/copilot/blog/2026/11/17/copilot-at-microsoft-ignite-expanding-whats-possible-with-intelligence-built-for-work/)). **Auto's Chat-to-Cowork recommendation and context handoff is GA**, whereas **Auto adaptive effort selection inside Cowork is Frontier** (backed by Microsoft-Decision-1.1, itself GA in Foundry).
- **Copilot Cowork (GA for work or school; MSA personal Preview):** Built for multi-step jobs measured in hours rather than keystrokes, producing coordinated Word, Excel, PowerPoint, PDF, and email deliverables inside an auditable cloud workspace ([Cowork docs](https://learn.microsoft.com/en-us/copilot/cowork/)). **Governance changed materially:** the old `Agents > All Agents > Cowork` switch no longer controls access. Access is granted solely by including users in a [Cowork spending policy](https://learn.microsoft.com/en-us/copilot/cowork/cowork-admin-governance) (`Copilot > Cost management > Configuration`, where `Auto-apply new services` is on by default and even a 1-credit cap grants access). Anthropic is no longer a prerequisite; disabling Anthropic leaves Cowork running on GPT models such as Microsoft-hosted GPT 6.1 Sol (check [Models in Copilot Cowork](https://learn.microsoft.com/en-us/copilot/cowork/cowork-models) for the live roster across Auto, GPT 6.1 Sol/6 Astra/5.6 Terra, Claude 5.5/Fable 5.2, and Grok 4.7). Users steer Light, Medium, High, Extra High, or Max reasoning effort (the Credits Guide's 15-30, 30-60, and 60-100 credit figures are illustrative examples, not fixed SKU tiers). Commercial [Purview for Cowork](https://learn.microsoft.com/en-us/purview/ai-copilot-cowork) enforces **DLP**, sensitivity-label inheritance (including PDFs up to 50 MB; user-defined permissions unsupported), Audit, eDiscovery, and Data Lifecycle Management; **GCC rollout began in November 2026** on Azure Government GPT-6.1 with explicit per-action approvals and **without Purview DLP support**. Eligible Cowork spend draws down both the Copilot Credit Pre-Purchase Plan and the [Microsoft Agent Prepurchase Plan](https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/agent-pre-purchase) (new purchases and renewals become EA/CSP-only on January 1, 2027, directing MCA-E customers to the [AI Flex Plan](https://learn.microsoft.com/en-us/azure/cost-management-billing/benefits/flex-plan/flex-plan-overview)).
- **Frontier and Preview workspace surfaces:** **[Copilot Code](https://learn.microsoft.com/en-us/copilot/code/) (Frontier Preview, GA targeted for December 2026)** builds dashboards, scripts, GitHub PRs, and web apps published to Copilot Managed Runtime. **Copilot Workspaces (Frontier Preview)** evolves Copilot Notebooks into shared human-agent workspaces, and **Today (Private Preview via Frontier)** provides a daily brief and credit-metered feed refreshes. **[Copilot Tuning](https://learn.microsoft.com/en-us/copilot/manage/copilot-tuning-overview) (Early Access Preview)** remains evaluation-only. **[Copilot Personalization and Memory](https://learn.microsoft.com/en-us/copilot/manage/copilot-personalization-memory) (Preview)** stores user memories in a hidden mailbox folder searchable via eDiscovery; Purview retention policies, labels, and Purview audit logs do not cover memory actions.
- **Plugins, connectors, and extensibility:** Microsoft distinguishes an installable **[Microsoft 365 Copilot plugin](https://learn.microsoft.com/en-us/plugins/overview)** (governed in the Tools Registry at `Agents > Tools > Registry`, bundling `SKILL.md` skills, connectors, and optional declarative agents) from **[MCP and API plugins](https://learn.microsoft.com/en-us/plugins/overview-plugins)**, which act only inside their parent declarative agent. **[Copilot connectors](https://learn.microsoft.com/en-us/plugins/overview-copilot-connector)** now split into **Synced connectors** (Graph `externalItem` ingestion with semantic indexing) and **Federated connectors** (live MCP query-time fetch with zero Graph storage). **[Work IQ Dev Tools (`wiqd`)](https://microsoft.github.io/wiqd/)** is the recommended pro-code CLI for plugins, skills, and declarative agents (Learn pages carry conflicting GA versus experimental-preview banners; `wiqd` does not build custom engine agents). Custom engine agents now also run inside **Outlook (GA, Nov 17, 2026)**.
- **Active operational cutoffs:** On **December 9, 2026**, Microsoft removes the EU/EFTA/UK Anthropic subprocessor setting `All users for Microsoft 365 apps only` as Claude models enter the EU Data Boundary; tenants on that option or `No selection` transition to `All users` unless an admin sets `No users` or `Specific users and groups` beforehand ([Anthropic admin setup](https://learn.microsoft.com/en-us/copilot/implement/copilot-anthropic-apps); opt-in data-retention models such as Fable 5.0 and Mythos 5 remain outside EUDB). On **December 31, 2026**, legacy Power Platform-backed **[scheduled prompts](https://learn.microsoft.com/en-us/copilot/manage/scheduled-prompts)** stop running and must be recreated as native M365 scheduled tasks (up to 10 active and 50 total per user).

**Suite Licensing and Security Copilot Inclusion:**

- **Microsoft 365 E7 (available May 1, 2026; $99/user/month launch reference):** Bundles Microsoft 365 E5, Microsoft 365 Copilot, Microsoft Agent 365, and Microsoft Entra Suite ([E3/E5/E7 comparison](https://learn.microsoft.com/en-us/copilot/plan/compare-copilot-e3-e5-e7); [announcement](https://www.microsoft.com/en-us/copilot/blog/2026/03/09/powering-frontier-transformation-with-copilot-and-agents/)).
- **Security Copilot included in E5 and E7:** Eligible onboarded M365 E5 and E7 tenants receive zero-click Default Security Copilot Capacity of **400 SCUs/month per 1,000 paid seats** (prorated below 1,000 seats, capped at **10,000 SCUs/month**, monthly reset, no hourly provisioned floor, optional $6/SCU PAYG overage), covering Defender, Entra, Intune, Purview, standalone portal, and Microsoft Sentinel scenarios for E5/E7 tenants ([Security Copilot inclusion](https://learn.microsoft.com/en-us/copilot/security/security-copilot-inclusion)).
- **Microsoft 365 G7 (GCC, Oct 1 / Nov 1, 2026):** Bundles G5, Microsoft Copilot, Agent 365, and Entra Suite for eligible US Government Community Cloud tenants with phased authorizations and no published list price, equivalent SCU grant, or GCCH/DoD parity yet ([Introducing Microsoft 365 G7](https://www.microsoft.com/en-us/microsoft-cloud/blog/us-government/2026/09/15/introducing-microsoft-365-g7-intelligence-trust-for-the-mission-ahead/)).
- **SMB plans:** **Microsoft 365 Business Standard with Copilot** and **Business Premium with Copilot** are **GA (July 1, 2026)**. For **Microsoft 365 Copilot Business** in CSP, default PAYG onboarding moved to **January through March 2027**, where 4,000 credits/user/month is a proposed spend cap rather than an included credit grant.

**Network Isolation:** Managed SaaS with no customer VNet injection; uses M365 tenant compliance boundaries, Entra Tenant Restrictions v2 (do not block `copilot.cloud.microsoft` at the firewall to stop personal sign-ins), and data gateways where connectors reach private networks.

**When to use:** Immediate employee productivity, delegated Office work via Cowork, and lightweight declarative extensions before funding custom agent infrastructure.

---

## Copilot Managed Runtime {: .tech-heading }

**The Trade-off: Instant Tenant-Governed App Hosting vs. Strict Connector and Per-Runner Rules.** When an employee or coding agent builds an interactive internal web app rather than a conversational bot, someone still has to host, authenticate, and govern it.

**Description:** Managed Microsoft 365 hosting and governance runtime (`managedapps.cloud.microsoft`) for interactive web applications built across Copilot, Copilot Studio, and pro-code CLI workflows, running inside personal or team Managed Environments with built-in Entra authentication and connector policies.
**Official Docs:** [Copilot Managed Runtime overview](https://learn.microsoft.com/en-us/copilot/managed-runtime/overview) | [CMR Developer SDK](https://learn.microsoft.com/en-us/copilot/managed-runtime/developer/apps/) | [Admin & licensing](https://learn.microsoft.com/en-us/copilot/managed-runtime/admin/apps/licensing-credits)
**Status:** **App hosting GA** (announced Nov 17, 2026 by Jared Spataro and the [CMR runtime team](https://techcommunity.microsoft.com/blog/copilot-managed-runtime-blog/copilot-managed-runtime-is-now-generally-available-with-additional-new-preview-f/4571846)). Authoring paths and backend add-ons carry distinct statuses below.

**Key Features:**

- **Four first-party creation paths plus Lovable:** Build via (1) **Copilot Cowork App skill**, (2) **Apps in Copilot Studio** (powered by the Microsoft Copilot harness), (3) **Copilot Code (`Frontier Preview`)**, or (4) **CMR CLI and SDK** (`@microsoft/cmr-cli` invoked as `ms`, plus `@microsoft/cmr-apps`), alongside a governed fifth third-party path from **[Lovable](https://learn.microsoft.com/en-us/copilot/managed-runtime/admin/apps/)**. **Status reconciliation:** VP Jason Moore and the Cowork team announced **Apps in Copilot Studio and Copilot Cowork GA on November 18, 2026 (rolling out in November)**, while Learn's overview and FAQs (`cowork-faq`, `faq-apps`) still retain **Frontier / Preview** tags, and CLI app creation is disabled by default until admin opt-in (with its [CLI quickstart](https://learn.microsoft.com/en-us/copilot/managed-runtime/developer/apps/quickstart-managed-apps-cli) still marked **Preview**). Verify tenant rollout before committing dates.
- **Three immutable repository modes (chosen at creation):** (1) **Platform-managed Git** (default GRS repo), (2) **Bring your own GitHub repository** (requires a GitHub Enterprise Cloud organization on `github.com` or `*.ghe.com` with the Microsoft Managed Apps GitHub App; GHES, personal GitHub accounts, and Azure DevOps are unsupported), or (3) **No repository binding (`--repo none`)** for external CI/CD artifact deployment (`ms app deploy --artifact`, **disabled by default** in governance).
- **Preview extensions:** Local Copilot Studio agent/workflow authoring and publishing via **`msagent` CLI (`Public Preview`)**, optional **Microsoft Fabric data backend (`Frontier Public Preview`)**, and CMR-hosted custom **Code Agents (`Early Access Preview`)**.
- **Day-one sandbox posture:** Enforces a locked Content Security Policy (`connect-src 'self'`, `worker-src 'none'`; custom service workers unsupported), 19 Entra-authenticated GA connectors, and 12 Microsoft MCP servers, blocking open HTTP, Office Scripts, and unbound Dataverse actions by default.
- **Split build versus run billing:** Authoring charges follow the creation tool (CLI coding needs no maker license, though publishing counts as an API operation). **Every user running a CMR app requires either Power Apps Premium** (used first within request limits) **or inclusion in a CMR Copilot Credits spending policy** metered at **0.1 credit per API call** (covering static asset loads, connector calls, and Dataverse calls; Work IQ and specialized APIs bill separately). A Microsoft 365 Copilot USL or seeded M365/Dynamics Power Apps rights alone do not cover runtime: uncovered users hit a hard block after 20 operations or 5 minutes, and B2B guests cannot currently open CMR apps.

**When to use:** Hosting internal dashboards, utilities, and AI-generated web apps inside M365 tenant boundaries without operating Azure App Service or Container Apps. Use **Power Apps Code Apps (GA)** when your team standardizes on Power Platform ALM and licensing, or **Fabric Apps / Rayfin (GA)** when the backend belongs directly beside OneLake analytical data.

---

<span id="word-excel-and-powerpoint-agents-frontier"></span>

## Word, Excel, and PowerPoint Agents {: .tech-heading }

**Description:** Chat-invoked document creation agents inside Microsoft Copilot that generate Word, Excel, and PowerPoint drafts using Anthropic models grounded in authorized Microsoft Graph and Work IQ context, saving outputs to OneDrive.
**Official Docs:** [Word, Excel, and PowerPoint Agents setup](https://learn.microsoft.com/en-us/copilot/manage/wordexcelppt-agents) | [Responsible AI FAQ](https://learn.microsoft.com/en-us/copilot/manage/faq-wordexcelppt-agents)
**Status:** **Status unstated in setup guide; RAI FAQ retains Frontier / English-only wording.** Do not infer GA from the absent banner or borrow **Office in Copilot's (GA)** status.

**Key Boundaries:**

- **Paid license and Anthropic required:** The current setup guide requires a **paid Microsoft 365 Copilot USL** (explicitly unavailable to unlicensed Copilot Chat users) and requires the **Anthropic subprocessor** to be enabled, listing support across official Microsoft Copilot languages without a Frontier toggle. Because the companion Responsible AI FAQ still describes Frontier and English (US) limits, verify tenant behavior directly.
- **Compliance boundary:** Anthropic acts as a Microsoft subprocessor under the DPA, currently outside EU Data Boundary commitments on Learn until the **December 2026 EU Data Boundary rollout** (see the **December 9, 2026** EU/EFTA/UK admin setting change under Microsoft 365 Copilot).

**When to use:** Prompt-to-draft Office file generation in chat when Anthropic subprocessor terms are approved. Prefer **Office in Copilot (GA)** for live interactive co-authoring under standard USL coverage.

---

<span id="microsoft-scout-frontier--private-preview"></span>
<span id="microsoft-scout"></span>

## Copilot Autopilot and Microsoft Scout (Frontier Preview) {: .tech-heading }

**The Trade-off: Persistent Background Delegation vs. Identity and Endpoint Sprawl.** An assistant waits for your prompt; an autopilot holds standing priorities while your laptop is closed. Microsoft now documents two distinct personal previews with shared history and very different architectures.

**Official Docs:** [Copilot Autopilot (Frontier)](https://learn.microsoft.com/en-us/copilot/autopilot/overview) | [Microsoft Scout (Frontier)](https://learn.microsoft.com/en-us/microsoft-scout/overview)
**Status:** **Both Frontier Preview, not GA.**

**Lineage and Architectural Split:**

- **Copilot Autopilot (Frontier Preview, rolling out Nov 17, 2026):** On September 25, 2026, Jared Spataro introduced *"Autopilot, previously called Scout"* ([announcement](https://blogs.microsoft.com/blog/2026/09/25/introducing-the-new-copilot-with-home-code-and-autopilot/)). Documented at `/copilot/autopilot/overview`, Copilot Autopilot is a **cloud-hosted** personal agent inside Microsoft Copilot Home and Teams that runs scheduled or event-driven Routines while your device is off, with **no access to local device folders** (except optional local Edge tasks). Each user's Autopilot receives its own **Entra Agent ID**, human manager, mailbox, calendar, memory, and workspace. Requires a **Microsoft 365 Copilot USL plus Copilot Credits** via a spending policy, with **[Microsoft 365 Resources for Agents](https://learn.microsoft.com/en-us/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-resources-for-agents)** entering **Frontier Public Preview on November 24, 2026** (initially eligible US tenants; **100 Copilot Credits/agent/month** plus activity).
- **Microsoft Scout (Frontier Preview, desktop app):** Microsoft has **not** published a retirement notice for Scout, and Learn maintains separate documentation at `/microsoft-scout/` for a **local Windows 11 and macOS 12+ desktop app** with local workspace file, shell (3-tier approval), browser, Heartbeat check-in, and Co-Create access. Scout's admin guide gates access behind Frontier opt-in, Intune policy, a **GitHub Copilot Business or Enterprise** seat, and the **`GitHub Copilot app` policy**, billing tokens through GitHub (unavailable in US Gov or sovereign clouds).
- **The OpenClaw governance trap:** While Microsoft's June 2026 blog linked Scout to upstream OpenClaw (and Scout's updated FAQ now cites **GitHub Copilot** rather than OpenClaw), Microsoft Learn's Shadow AI, Intune (`A365 - Block OpenClaw`), and Defender local discovery (**Preview**, now covering 60 local agent types) treat unmanaged **OpenClaw** as unsanctioned Shadow AI to detect and block.
- **Disambiguation:** Keep personal **Copilot Autopilot** and desktop **Scout** separate from **[Foundry Autopilot blueprints (Frontier Preview)](#foundry-agent-service--tech-heading-)** (custom Hosted Agent team members hired through Agent 365), GitHub Copilot's Autopilot session mode, and Windows Autopilot device provisioning.

**When to use:** Frontier pilots testing persistent personal coordination. For production work today, use **Microsoft Copilot** or **Copilot Cowork (GA)**.

---

## Copilot Studio {: .tech-heading }

**The Trade-off: Managed Multi-Channel Velocity vs. Per-Harness Boundaries and Credit Metering.** The most consequential decision in Copilot Studio happens on screen one: choosing the harness.

**Description:** Managed low-code and pro-code platform for authoring, evaluating, governing, and publishing conversational, autonomous, and contact-center agents across M365, Teams, web, telephony, and MCP/A2A endpoints.
**Official Docs:** [Copilot Studio documentation](https://learn.microsoft.com/en-us/microsoft-copilot-studio/) | [Choose a harness](https://learn.microsoft.com/en-us/microsoft-copilot-studio/harnesses-overview) | [Implementation Guide](https://aka.ms/CopilotStudioImplementationGuide)
**Status:** Platform GA; capabilities split strictly by harness and feature below.

**Three Authoring Harnesses and Contact Center Intelligence:**

- **Standard harness (GA):** Deterministic topics, Power Fx expressions, classic or **generative orchestration (GA)**, **standard agent flows (GA)**, **autonomous event triggers (GA**, executing strictly under **maker credentials**), **MCP tool consumption (GA)**, **A2A (GA)**, and **Computer Use / CUA (GA May 2026**; standalone reusable CUA tools are **Preview**). Best when explicit step control, established channels, or employee USL zero-rating matter.
- **Microsoft Copilot harness (GA; formerly GitHub Copilot harness, renamed Oct 28, 2026):** Adaptive reasoning engine shared with Cowork, adding an isolated turn-scoped **code sandbox** (zero outbound internet; produced Word, Excel, PowerPoint, and PDF files must be delivered in-turn), portable `SKILL.md` zip packages, **multi-maker co-authoring (GA)**, and a deterministic **Workflows** canvas (classify node uses Microsoft-Decision-1; adding a workflow *as an agent tool* is **Preview**). **[Work IQ](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/add-work-iq) is GA and enabled by default on new agents, with write operations on by default** subject to user permissions and policy. **[Memory](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/memory-overview)** is **rolling out to GA (still Preview in some regions)**, deletes after 28 days of inactivity, and is **disabled in group chats and Teams channels**. **Still Preview on this harness:** event and scheduled-time triggers (which add recipient-credential sharing), generic add-MCP-server-as-tool, inbound remote MCP/A2A endpoint publication (early-release environments only), external remote A2A delegation, Foundry IQ tool connection (1 per agent), local GitHub-backed editing via **Copilot Studio MCP & CLI (`Public Preview`)**, and agent/workflow creation from Cowork or Code (**Public Preview**). Computer Use is marked **Planned** on the harness matrix (the `mcp-windows-365-agents-work-iq` server is GA since June 2026, with built-in CUA on this harness targeted for **Preview in December 2026**). Connected agents (1 hop deep) support same-harness Studio agents, Foundry agents, and M365 Agents SDK agents without a blanket GA badge per connector.
- **One-way harness copy utility (Preview):** [Upgrading from Standard to the Microsoft Copilot harness](https://learn.microsoft.com/en-us/microsoft-copilot-studio/upgrade-to-microsoft-copilot-from-standard-harness) creates a **new copy** (leaving the published Standard agent intact and consuming credits) and **does not migrate knowledge sources, Power Fx expressions, or child agents**. There is no reverse transfer and no cross-harness Studio connected-agent bridge.
- **Customer Conversation harness (GA Nov 18, 2026 per VP Jason Moore; Learn changelog lags as Preview):** Purpose-built for customer-facing chat and speech **Customer Assist Agents** with specialist sub-agents and human escalation ([Ignite Studio announcement](https://www.microsoft.com/en-us/copilot/blog/copilot-studio/build-and-manage-business-processes-with-microsoft-copilot-studio/); speech lacks end-user sign-in). Connecting these agents to live CCaaS telephony requires **[Microsoft Contact Center Intelligence (CCI)](https://www.microsoft.com/en-us/dynamics-365/blog/it-professional/2026/11/18/microsoft-contact-center-intelligence-now-generally-available-transform-customer-interactions/)**, a separate product announced **GA on November 18, 2026 by VP Omar Aftab** (MAI Realtime 1 and per-sub-agent model selection remain coming soon). *(Note: the historical `Copilot Chat` harness is absent from the authoring matrix and survives only as an admin billing inventory label.)*

**Models, Billing, Dedicated Agent Accounts, and Compliance:**

- **Model rosters and lifecycle:** Check live rosters per harness ([Standard model selection](https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-select-agent-model) and [Microsoft Copilot harness models](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/authoring-agent-model-availability); GPT-5.5 Chat retired Oct 31, 2026 on the Microsoft Copilot harness, and admins get a 30-day hold window after default model upgrades). Arbitrary Foundry deployments cannot replace Studio's primary orchestrator; AI Builder prompt BYOM (**GA** on Standard only) is a prompt tool without GPT-5+ support.
- **Billing differs sharply by harness:** Standard agents meter after publish ([Standard rate card](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management): classic answer 1, generative answer 2, action 5, tenant graph 10, agent flow 13 per 100 actions; zero-rated under an authenticated employee's M365 Copilot USL on eligible M365 channels, including `When an agent calls the flow`). **Microsoft Copilot harness agents charge Copilot Credits from the moment you start building**, covering authoring, previewing, **agent evaluations (GA; REST API Preview)**, and runtime tokens/tools with **no M365 Copilot USL runtime waiver** ([Usage-based billing](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/billing-credit-overview)).
- **Dedicated Agent Accounts (Frontier Preview today; entering Public Preview December 2026):** Gives an agent its own Entra user account, mailbox, Teams presence, and SharePoint/OneDrive access ([Give your agent an account](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/authoring-agent-account); M365 Resources for Agents scheduled **Dec 1, 2026** at 100 credits/agent/month plus activity). Requires an early-release environment, Frontier enrollment, maker **M365 E5 + Agent 365** or **M365 E7**, and a per-agent **`Microsoft 365 Frontier for AI Teammates`** license.

{: .warning }
> **Mandatory shared-memory data-exposure gate on Dedicated Agent Accounts.** Agents with dedicated accounts use **non-opt-out shared memory across all users**. Microsoft Learn warns verbatim that files or chats shared with the agent *"can be summarized and included in the agent's responses to any user, even users without permissions to the files or chats and regardless of sensitivity label."* In addition, these agents **cannot read encrypted sensitivity-labeled documents** (such as `Confidential`), cannot reply to external users or threads exceeding 250 recipients, and cannot co-author existing Office files.

- **Three-record compliance and transcript controls:** A transcript is not a complete audit trail. Separate: (1) **[Microsoft Purview for Copilot Studio](https://learn.microsoft.com/en-us/purview/ai-copilot-studio)** (Audit, eDiscovery, retention, and SharePoint label DLP on M365 channels; **managing eligible interactions on non-Microsoft channels requires Purview PAYG**), (2) **Dataverse [transcript controls](https://learn.microsoft.com/en-us/microsoft-copilot-studio/admin-transcript-controls)** (`ConversationTranscript` 30-day default bulk-delete job, requires `Bot Transcript Viewer`, **up to 24-hour disable lag** when turning saves off, excludes Dataverse for Teams/Microsoft Copilot/dev environments, while internal Copilot Studio storage still retains session data for **up to 28 days**), and (3) **downstream Dataverse or target-system record audits** proving which principal mutated business data.
- **Channel lifecycle cutoffs:** Creating classic chatbots inside the **Copilot Studio for Teams** app ended after **June 2026** (makers redirect to the web app; standalone subscriptions unaffected). Connecting new agents to WhatsApp via Azure Communication Services ended **October 23, 2026**. New Studio agents automatically receive **Entra Agent IDs** (since May 2026).
- **Network Isolation:** Managed SaaS runtime with outbound private connectivity to Azure and on-premises systems through the Power Platform **VNet data gateway** and on-premises data gateway ([VNet support](https://learn.microsoft.com/en-us/power-platform/admin/vnet-support-overview)).

**When to use:** Rapidly deploying governed employee, autonomous, or customer-service agents connected to 1,400+ Power Platform connectors, Work IQ, and Dataverse without operating container infrastructure.

---

<span id="power-apps-plan-designer"></span>

## Plans in Power Apps and Code Apps {: .tech-heading }

**Description:** AI-assisted solution design, pro-code web app hosting, and human-in-the-loop agent supervision inside Microsoft Power Apps.
**Official Docs:** [Plans in Power Apps](https://learn.microsoft.com/en-us/power-apps/maker/plan-designer/plan-designer) | [Power Apps Code Apps](https://learn.microsoft.com/en-us/power-apps/developer/code-apps/overview) | [Agents in model-driven apps](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/add-agents-to-app)
**Status:** Plans **GA**; Power Apps Code Apps **GA (Feb 5, 2026)**; Power Apps vibe **Preview**; Model-driven Agent Feed & Power Apps MCP Server **Preview**

**Key Capabilities:**

- **Plans in Power Apps (GA, formerly Plan Designer):** Proposes user roles, requirements, Dataverse tables, canvas or model-driven apps, flows, and agents from natural-language business descriptions. Treat generated schemas and security roles as an initial scaffold rather than a guaranteed third-normal-form or least-privilege production design.
- **Power Apps Code Apps (GA, Feb 5, 2026):** Lets pro-code developers build custom React/TypeScript web front ends hosted directly on Power Platform with Microsoft Entra authentication, Managed Environments, and Power Platform connectors. Validate Power Apps end-user licensing and platform limits (such as lack of native Power Platform Git integration) against **Copilot Managed Runtime (GA)** before choosing a host. Separate from **Power Apps vibe (Preview)**.
- **Model-driven Agent Feed and Power Apps MCP Server (Preview, English-only):** Supervises autonomous agent work inside model-driven apps (not canvas or vibe), backed since May 1, 2026 by the **[Power Apps MCP Server (Preview)](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/power-apps-mcp-server)** (`invoke_data_entry` for human-reviewed drafts, `request_assistance` for exceptions, and `log_for_review` for completed work). Distinct from the Dataverse MCP Server.

**When to use:** Scaffolding Dataverse-backed business apps, hosting governed pro-code Power Platform web apps, or giving human reviewers a structured exception queue in front of operational records.

---

<span id="microsoft-foundry"></span>

## Microsoft Foundry (Azure) {: .tech-heading }

**The Trade-off: Full Model, Network, and Runtime Control vs. Azure Engineering Ownership.** Low-code platforms give you a furnished condo; Microsoft Foundry hands you steel, glass, and building inspectors.

**Description:** Azure's code-first platform (`Microsoft.CognitiveServices/accounts`, single resource with child projects) for discovering over 10,000 models, deploying inference capacity, running **Agents v2 (GA)** on the **Responses API (GA)**, and evaluating or red-teaming AI systems.
**Official Docs:** [What is Microsoft Foundry?](https://learn.microsoft.com/en-us/azure/foundry/what-is-foundry) | [Portal GA matrix](https://learn.microsoft.com/en-us/azure/foundry/concepts/general-availability) | [Migrate from Foundry classic](https://learn.microsoft.com/en-us/azure/foundry/how-to/navigate-from-classic)
**Status:** GA (portal core, Responses API, Agents v2, Model Router, Multi-turn Evaluations, Insights, and core Agent Optimizer are GA; specific guardrails, Manage tabs, and hosting options carry independent Preview labels below)

**Capabilities Across Models, Compute, Routing, and Safety:**

- **Model catalog and Provisioned Throughput (PTU):** Over **10,000 models** across OpenAI, Anthropic (`/anthropic/v1/messages`), Microsoft MAI, DeepSeek, xAI, Mistral, Meta, and partner catalogs ([Foundry Models overview](https://learn.microsoft.com/en-us/azure/foundry/concepts/foundry-models-overview)). Reserve PTUs (billed per deployed PTU-hour even at idle) with standard spillover for burst traffic.
- **Foundry Managed Compute (GA announced Nov 20, 2026; Learn overview still says Preview):** Dedicated single-tenant GPU serving (`GlobalManagedCompute` and `DataZoneManagedCompute` across A100, H100, H200, and MI300 accelerators, metered by GPU-count quota) for 150+ pre-staged SafeTensors open models with zero Hugging Face egress ([Managed Compute GA announcement](https://devblogs.microsoft.com/foundry/managed-compute-ga/) vs. [Managed compute overview](https://learn.microsoft.com/en-us/azure/foundry/concepts/managed-compute-overview)). Built-in Content Safety filters are **not** in the Managed Compute data path; **LoRA adapter serving is Public Preview** and **Bring Your Own Weights is Limited Public Preview**.
- **Model Router (GA `2025-11-18`):** Routes across 45+ eligible models in 32 regions with native Responses API support, automatic failover, and Portal Monitor/Evaluations (**GA**; preview versions `2025-05-19` and `2025-08-07` retire **January 27, 2027**). **Preview extensions:** deploymentless `model: "auto"`, Anthropic Messages API routing, adaptive session affinity (`ModelRouterControls=V1Preview`), own-deployment-first PTU/PAYG consumption, and AI Gateway automatic selection ([Model router updates](https://learn.microsoft.com/en-us/azure/foundry/foundry-models/whats-new-model-router)).
- **Continuous improvement and Guardrails:** **Multi-turn Evaluations, Production Insights, and core Agent Optimizer are GA** (Insights-to-Optimizer, skill/cost optimization, trace annotations, and Managed/Programmed Training remain **Preview**). Inside **Guardrails and controls**, agent **Tool call** and **Tool response** intervention points are **Preview**, **Task Adherence** is a **Preview** guardrail (distinct from the `TaskAdherence` evaluation metric), and **groundedness detection is Preview and documented as inapplicable to agents** ([Guardrails overview](https://learn.microsoft.com/en-us/azure/foundry/guardrails/guardrails-overview)).

**New Foundry Portal Readiness Split:**

| Category | GA | Preview |
|----------|----|---------|
| **Discover** | Overview, Model catalog, Tools, Solution Templates, Search | Agent Manifests, Ask AI |
| **Build** | Agents v2 (Prompt, Voice API core, Ephemeral, Hosted), Models, Fine-tuning, Toolboxes, Routines, Publish to M365/Teams, Evaluations, Insights, Agent Optimizer (core), Red teaming, Tracing (prompt/hosted/external), Speech playgrounds | Voice Live portal playground, Microsoft Copilot harness, Knowledge (portal KB authoring), Memory, Guardrails (agents), Insights-to-Optimizer & trace annotations |
| **Manage / Operate** | Quota, Project and resource details | Fleet, Cost & Cost controls, Operations, Compliance, AI Gateway, Native tool & egress Azure Policies |

*Classic portal note:* Hub-based projects remain in **Foundry (classic)** (`/azure/foundry-classic/`) for standalone single-service resources, legacy Assistants, Audio playground, and Speech/Vision fine-tuning. **Content Understanding retired from Foundry (classic) on July 15, 2026** in favor of Content Understanding Studio.

**The Rosetta Stone: Foundry Terminology Evolution**

| Legacy Name | Current Post-Ignite 2026 Name |
|-------------|-------------------------------|
| Azure AI Studio / Azure AI Foundry | **Microsoft Foundry** (`Microsoft.CognitiveServices/accounts`) |
| Azure Cognitive Services / Azure AI Services | **Foundry Tools** |
| **Azure AI Search** | **Foundry IQ (Azure AI Search)** (`Microsoft.Search` and `*.search.windows.net` unchanged) |
| Foundry Control Plane | **Microsoft Foundry governance** (`/azure/foundry/control-plane/overview`) |
| `Azure AI User / Project Manager / Account Owner / Owner` | **`Foundry User / Project Manager / Account Owner / Owner`** + **`Foundry Agent Consumer`** (same role GUIDs) |
| Hub-based projects | **Foundry (classic)** |
| Assistants API (Threads, Messages, Runs) & `azure-ai-inference` | **Responses API (Conversations, Items, Responses)** & `azure-ai-projects` 2.x + `OpenAI()` (`/openai/v1/`) |

**Model Retirement Policy and Platform Migration Cutoffs:**

- **Model lifecycle durations ([Model retirement policy](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-retirements) & [Schedule](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-retirement-schedule)):** Standard GA models follow an **18-month lifecycle** (deprecated to new subscriptions at 12 months; retired returning `HTTP 410 Gone` at 18 months; note Models API `lifecycleStatus: "Deprecating"` means portal `Deprecated`, while `"Deprecated"` means `Retired`). **Anthropic, DeepSeek, Fireworks, and Mistral AI GA models follow a 12-month lifecycle** (Fireworks per-token Standard carries a 15-day notice period), and **Grok models from Grok 4.7 onward carry a 6-month minimum GA lifecycle**. **PTU and Batch deployments never auto-upgrade**: teams must run manual in-place or side-by-side migrations after verifying target-model PTU quota. **`o3-deep-research` retired November 19, 2026** alongside `o1`, `o3`, and `o4-mini`; verify replacement availability (`gpt-5.6-sol` / `gpt-5.6-terra`) per deployment type and region, as Batch and Regional Standard differ.
- **Assistants API and `azure-ai-inference` sunset (passed August 26, 2026):** Both reached their documented sunset on **August 26, 2026** ([Migrate from Foundry classic](https://learn.microsoft.com/en-us/azure/foundry/how-to/navigate-from-classic)). Migrate to `azure-ai-projects` 2.x and the Responses API.
- **Classic Foundry Agents v1 (`create_agent()`) migration:** Migrate classic v1 `asst_...` definitions (along with attached `file_search` vector stores and `code_interpreter` files) to v2 named agents using the **[V1 to V2 Agent Migration Tool](https://aka.ms/agent/migrate/tool)** (`microsoft-foundry/foundry-samples`), and refactor application code to `project.agents.create_version()` and the Responses API using the **[Foundry agent migration guide](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/migrate)**. While migration trackers carry a **March 31, 2027** classic-agent retirement horizon, `navigate-from-classic` does not list a separate classic-v1 endpoint shutoff date alongside August 26, 2026; treat cutover as immediate technical debt. Historical threads, messages, and runs do not migrate, and three Classic tools (`Azure Functions`, `Connected Agents`, and `Deep Research`) do not carry over as-is.
- **Foundry Workflows retirement (December 1, 2026):** The visual workflow designer and in-portal execution **retire from Preview without a GA path on December 1, 2026** ([Foundry Workflows](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/workflow)). Export workflow YAML before December 1 to run on Hosted Agents, or move code-first orchestration to **Microsoft Agent Framework**, visual integration to **Azure Logic Apps**, and direct delegation to **A2A**.

**Network Isolation:** Inbound Private Link (**GA**) plus outbound customer **BYO VNet injection (GA)** (must be set at Foundry resource creation; requires project-level capability host and Standard BYO Storage, Foundry IQ, and Cosmos DB; purge soft-deleted resources to free delegated subnets). **Managed VNet** (`AllowInternetOutbound` or `AllowOnlyApprovedOutbound` via ARM `2026-05-01` across Prompt and Hosted Agents) carries no page-level preview banner on [Configure managed VNet](https://learn.microsoft.com/en-us/azure/foundry/how-to/managed-virtual-network), though its Azure CLI group remains in **Preview** and has no portal UI. Private networking is not air-gapping; use Foundry Local or Azure Local for disconnected sites.

**When to use:** Custom AI applications, RAG pipelines, fine-tuning, PTU capacity management, and VNet-isolated enterprise workloads owned by Azure engineering teams.

---

## Foundry Agent Service {: .tech-heading }

**The Trade-off: Managed State, Tools, and Per-Session MicroVMs vs. Quotas and Adapter Constraints.** Owning the code inside an agent is not an all-or-nothing jump to Kubernetes. Foundry Agent Service lets you pick how much of the kitchen you want to run.

**Description:** Managed agent runtime inside Microsoft Foundry built on the **Responses API (GA)** (`Conversations`, `Items`, and `Responses`), spanning four execution patterns plus team Autopilot blueprints.
**Official Docs:** [Foundry Agent Service overview](https://learn.microsoft.com/en-us/azure/foundry/agents/overview) | [Hosted agents](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/hosted-agents) | [Publish to M365 Copilot & Teams](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/publish-copilot)
**Status:** GA parent service (Agents v2 on Responses API GA; individual harnesses, tools, protocols, and adapters carry independent statuses below)

**Four Agent Patterns, the Copilot Harness, and Publishing Doors:**

- **Prompt agents (GA) and the Foundry Microsoft Copilot harness (Public Preview):** Configuration-defined agents backed by instructions, models, and tools. Adding the **[Foundry Microsoft Copilot harness (Public Preview)](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/use-tools-skills-copilot-harness)** (`harness.type: microsoft_copilot_preview`, selected at creation) attaches a conversation-scoped managed sandbox with file read/write, shell, web, subagents, and up to 50 skills (sandbox compute billed from **December 1, 2026** at $0.0994/vCPU-hour + $0.0118/GiB-hour plus tokens; disallows BYOM, Foundry Memory, `store: false`, and `previous_response_id`).
- **Voice-based prompt agents (API core GA; Portal Voice Live Preview):** Native speech-to-speech and cascaded text-to-speech over WebSocket with Teams Phone extensibility and Twilio ([Ignite Agent Service announcement](https://devblogs.microsoft.com/foundry/whats-new-in-foundry-agent-service-at-ignite-2026/); 60-minute max session, 60-day retention). The portal **Voice Live playground remains Preview**, and GPT-Live (`sub_protocol: "live"`), inline subagents, SIP bindings, campaigns, and `post_call` require the `Foundry-Features: VoiceAgents=V1Preview` header.
- **Ephemeral agents (GA):** Caller-defined inline agent configurations sent directly to `/openai/v1/responses` without persisting an agent resource (cannot use the Copilot harness or Agent Optimizer).
- **Hosted agents (GA parent; prerelease server adapters):** Custom containerized or source-zipped **Python or C#** agents running in VM-isolated MicroVMs (see Constraint Card below).
- **Direct publish to M365 Copilot and Teams (GA) versus Foundry Autopilot (Frontier Preview):**
  - *Direct assistive publish (**GA**):* Publishes Prompt or Hosted Agents to M365 Copilot and Teams with no separate Azure Bot Service resource ([VNet publish guide](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/publish-copilot-virtual-network)). **Four production caveats govern this door:** (1) private-network VNet projects cannot publish from the portal UI and must call the `v1` REST route to expose a source-filtered, authenticated **public Activity endpoint (`enable_m365_public_endpoint`)** with no channel Private Link; (2) **no inline citations** on Activity-to-Responses translation; (3) **file uploads and image generation work in Teams only** (not M365 Copilot); and (4) **no streaming** unless you implement the Native Activity protocol adapter (**Python GA, .NET Preview**). Note also that `AgentOnBehalfOfUser` (**Preview**) is unsupported on the direct Bot Service route.
  - *Foundry Autopilot blueprints (**Frontier Preview**):* Supported on **Hosted Agents only** ([Autopilot overview](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/autopilot-overview) and [quickstart](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/agent-365)). Admin-approved hires from the 25-seat preview pool provision both an Entra agent identity and a dedicated M365 user account with a human manager (M365 Resources for Agents **Frontier Public Preview November 24, 2026**; 100 Copilot Credits/agent/month plus consumption).

**SDKs, Developer Pack, Tools, State, and VNet Support:**

- **SDKs and CLI:** Python `azure-ai-projects>=2.3.0` + `openai>=3.0.0` (**GA**; standalone Python `azure-ai-agents` is deprecated), C# `Azure.AI.Projects` `2.0.0` + `Azure.AI.Extensions.OpenAI` (**GA** core; hosted/source deploy APIs on `Azure.AI.Projects.Agents` require `--prerelease`), JavaScript `@azure/ai-projects` `2.8.0+` (**GA**, Node.js 22+), and Java `com.azure:azure-ai-projects:2.3.0` **plus active GA `com.azure:azure-ai-agents:2.3.0`**. **Foundry CLI (`azd ai`, GA)** and **[Foundry Dev Pack](https://devblogs.microsoft.com/foundry/the-foundry-dev-pack-is-here-build-foundry-agents-your-way/) (GA)** unify `azure.yaml` deployment and coding-agent skills.
- **Built-in tools and protocols:** **GA:** **Foundry IQ** (direct index search; managed KB `RemoteTool` MCP recipe is **Preview**), **File Search**, **Web Search** (powered by **Web IQ** on prompt agents), **Grounding with Bing Search**, **Code Interpreter**, **Function Calling**, **OpenAPI 3.0**, **Logic Apps**, **MCP** (key, Entra Agent Identity, Managed Identity, and OAuth passthrough; **Dataverse and Agent 365 MCP OAuth passthrough is Frontier-gated**), **Toolboxes** (`tool_search` + `call_tool` versioned MCP hub; Tool policy **Public Preview**), **Routines**, **Browser Automation** (Playwright Workspaces; private VNet browser access **Preview**), **Computer Use**, and **A2A v1.0** on Prompt Agent inbound endpoints and outbound `A2ATool` (explicitly negotiate v1.0 or requests default to **v0.3 Preview**; on Hosted Agents, Learn's contract labels constrained single-turn `SendMessage` **GA** while the Nov 18 Ignite tools post calls Hosted inbound **Public Preview, coming soon**). **Public Preview:** Bing Custom Search, SharePoint Grounding, Image Generation, native **Work IQ tool**, and **`FabricIQPreviewTool`** (replacing the legacy `FabricTool` deprecated **November 6, 2026**). Classic `Azure Functions` (use Functions remote MCP `/runtime/webhooks/mcp` instead), `Connected Agents`, and `Deep Research` do not carry over.
- **State and memory:** Standard BYO Cosmos DB provisions **3 to 5 containers** depending on runtime (`run-state-v1` carries a 60-day customer-editable default TTL for v2 Conversations). Managed long-term **[Foundry Memory / Memory Store API](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/what-is-memory)** and the Cosmos DB Agent Memory Toolkit are **Public Preview**.
- **VNet tool matrix ([Configure Private Link](https://learn.microsoft.com/en-us/azure/foundry/how-to/configure-private-link#tool-support-and-traffic-flow)):** Supported behind VNet/Private Endpoint/backbone: `MCP (Private)`, `Foundry IQ`, `File Search`, `OpenAPI`, `Azure Functions`, `A2A`, `Browser Automation` (preview VNet support), `Code Interpreter`, and `Function Calling`. `Fabric IQ` is partial (semantic models require public access); `Bing`, `Web Search`, and `SharePoint Grounding` egress to public Microsoft endpoints; `Logic Apps`, `Computer Use`, `Image Generation`, and standalone `Fabric Data Agent` are unsupported behind VNet.

#### The Hosted Agent Constraint Card

**Isolation is the reason to choose it; the envelope is the price of admission.** Session IDs, not user identities, drive MicroVM allocation, so your caller must map users and conversations to sessions cleanly.

| Constraint | Current Post-Ignite November 2026 Envelope |
| :--- | :--- |
| **Languages & deploy modes** | **Python (`3.13`, `3.14`) and C# (`.NET 10`) only.** Deploy via `.zip` source (`<=250 MB`, set `PYTHONNOUSERSITE="1"`) or `linux/amd64` container on HTTP port `8088` ([runtime contract](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/hosted-agent-contract)). No Node.js, Go, Rust, or Java hosted runtime; Python/.NET `AgentServer` adapter packages remain prerelease. |
| **Compute & storage** | **7 tiers** from `0.25 vCPU / 0.5 GiB` up to **`16 vCPU / 32 GiB`**. Writable `$HOME` scales from **3 GiB up to 100 GiB** by tier, separate from converted container image limits (up to 40 GiB at 4+ vCPU). |
| **Lifecycle & resilience** | Configurable idle timeout from **2 to 240 minutes** (15-minute default, **GA**); sessions deleted after 30 days of inactivity. **[Long-running resilient execution (GA)](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/long-running-agent-resilience)** and durable **State store** recover from crashes/redeploys by **re-entering the handler from the start** (your code owns idempotency watermarks and checkpoints). **Memory snapshots (Public Preview)** cut cold starts, **at the cost of wiping `$HOME` local files on idle**. |
| **Concurrency & subnet scale** | Default regional subscription quota is **1,000 or 2,000 concurrent sessions** across 31 regions ([limits](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/limits-quotas-regions)). **Shared subnet IPs (GA)** support **7,500** (`/27`) to **60,000** (`/24` recommended) planned sessions ([networking deep dive](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/agents-networking-deep-dive)). Use RFC 1918 ranges (Learn pages conflict on CGNAT `100.64.0.0/10`), and avoid `192.168.0.0/24` on private endpoints and `172.17.0.0/16`. |
| **Versions & traffic** | Up to **1,000 versions** per agent. **One active version receives 100% of endpoint traffic; weighted traffic splitting is not supported.** |
| **Egress & AKS options** | Out-of-sandbox **network egress controls (GA)** (Audit/Enforce host rules and header injection). **Public Preview:** Azure Policy egress governance and Key Vault **Private CA trust**. **Customer-owned AKS hosting** is in **Preview** (Limited Preview signup open; broad Public Preview targeted early December 2026). |
| **Billing** | Bills allocated session vCPU and GiB while active **and during the pre-suspend idle window**, on top of model tokens and tool meters. |

**When to use:** Managed agent state, governed tools, or per-session VM sandbox isolation where Python/C# and 100% single-version cutovers fit. Self-host **Microsoft Agent Framework** on **Azure Container Apps or AKS** when you need polyglot containers, canary traffic splitting, warm replica pools, or custom infrastructure SLOs.

---

## Agent 365 {: .tech-heading }

**The Trade-off: Cross-Platform Fleet Visibility vs. Read-Only Sync and Per-Surface Enforcement.** Every CISO asks two questions: *"How many agents do we have, and who owns each one?"* Agent 365 answers inventory and identity across the tenant; it does not replace runtime authorization inside your code.

**Description:** Tenant-wide fleet control plane in the Microsoft 365 admin center unifying agent identity, inventory, Shadow AI discovery, lifecycle actions, and AI FinOps.
**Official Docs:** [Agent 365 overview](https://learn.microsoft.com/en-us/microsoft-agent-365/overview) | [Agent Registry](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/agent-registry-overview) | [Connected Platforms](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/connected-platforms)
**Status:** **GA (May 1, 2026; $15/user/month standalone reference or bundled in Microsoft 365 E7; M365 E5 recommended prerequisite).** Available in **GCC** since October 1, 2026 (without Purview agent controls, SDK, Tools Registry, Cost Management, or Business Analytics); met all **FedRAMP High** 3PAO controls on October 1, 2026 with final agency authorization pending ([Service description](https://learn.microsoft.com/en-us/office365/servicedescriptions/microsoft-agent-365/microsoft-agent-365)).

**Architecture Across Identity, Registry, and Observability:**

- **Microsoft Entra Agent ID (GA):** Formally named GA product available to all Microsoft Entra customers ([What's new in Entra Agent ID](https://learn.microsoft.com/en-us/entra/agent-id/whats-new-agent-id)), providing **agent identity blueprints**, **agent identities** (service principals, not human users), Conditional Access, ID Governance, ID Protection, and Global Secure Access network controls (MCP Firewall is **Preview**). **Still Preview:** **`AgentOnBehalfOfUser` delegated protocol** ([Configure AgentOnBehalfOfUser](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/configure-user-delegation#configure-agentonbehalfofuser-preview)), plus blueprint instance modes, admin-center creation wizard, local public-client auth, and Agent IDs for discovered local or Autopilot agents ([OAuth protocols](https://learn.microsoft.com/en-us/entra/agent-id/agent-oauth-protocols)).
- **Agent Registry and lifecycle actions:** Surfaces Microsoft and registered agents in the admin center ([Registry actions](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/agent-actions); the Registry Graph API is **Preview**). Foundational usage insights for supported Microsoft agents are **GA** without requiring an Agent 365 seat, whereas Defender CSPM agent-level posture (**Preview**) has required Agent 365 since July 1, 2026. Registry **Activate** applies to supported instantiable blueprints, and **Reassign** applies to eligible shared Agent Builder and Copilot Studio agents (ownerless/inactive action center enters Private Preview in December 2026).
- **Connected Platforms (manual, read-only third-party discovery):** Synchronizes inventory from **Amazon Bedrock**, **Google Vertex AI**, **Salesforce Agentforce**, **Databricks Genie**, **Anthropic Claude Managed Agents**, **Oracle Generative AI Agents**, and **Snowflake Cortex** ([Connected platforms](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/connected-platforms)). **Operational limits:** sync is **manual and read-only by default** (with an optional admin-delete exception), uses key-based credentials over five fixed outbound IPs, and does not provide runtime policy enforcement or automatic deletion reconciliation. Third-party telemetry ingestion and **Agent 365 Business Analytics** are **Frontier Preview**.
- **Dedicated agent mailboxes (Frontier Public Preview):** **[Microsoft 365 Resources for Agents](https://learn.microsoft.com/en-us/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-resources-for-agents)** provisions Exchange mailboxes, calendars, and OneDrive workspaces for agent user accounts (**November 24, 2026** for Autopilot; **December 1, 2026** for Copilot Studio and named Dynamics 365 agents; **100 Copilot Credits/agent/month** plus activity).
- **Agent 365 SDK 2.0, CLI 2.0.4, and residency seam:** SDK v2.0 (Python, Node, .NET) and CLI `2.0.4` ship without page-level preview banners (Microsoft publishes no separate GA announcement; record exact package versions). All `*-observability*` SDK packages are **Deprecated** in favor of the **Microsoft OpenTelemetry Distro** ([Agent 365 SDK](https://learn.microsoft.com/en-us/microsoft-agent-365/developer/agent-365-sdk)). Note the residency boundary: Foundry data stays in your selected Azure region, while Agent 365 stores ingested inventory and activity in the **Entra tenant geography** (`a365LoggingEnabled: false` opts out per Foundry resource).

**When to use:** Tenant-wide agent inventory, Entra identity governance, Shadow AI detection (60 local agent types), and spending policy controls. Pair with [Microsoft Foundry governance](#microsoft-foundry-governance-formerly-foundry-control-plane--tech-heading-) for Azure resource policies and the [Agent Governance Toolkit](#agent-governance-toolkit--tech-heading-) for in-process middleware checks.

---

<span id="foundry-control-plane"></span>
<span id="microsoft-foundry-governance"></span>

## Microsoft Foundry Governance (formerly Foundry Control Plane) {: .tech-heading }

**Description:** Azure-side governance hub inside the new Microsoft Foundry portal (**Manage** pane), integrating Azure Policy, Microsoft Defender for Cloud, and Microsoft Purview across Foundry resources and projects.
**Official Docs:** [Microsoft Foundry governance overview](https://learn.microsoft.com/en-us/azure/foundry/control-plane/overview)
**Status:** **Mixed.** **Quota** and **Project/resource details** are **GA**, while **Manage > Fleet, Cost (and Cost controls), Operations, Compliance, AI Gateway, and native tool/egress Azure Policies are Preview** ([Portal GA matrix](https://learn.microsoft.com/en-us/azure/foundry/concepts/general-availability)).

**Key Boundaries:**

- **Visibility versus runtime enforcement:** Learn specifies that **Manage > Compliance** surfaces posture visibility rather than blocking runtime calls by itself. Pair it with configuration-time Azure Policy, **Agent Grid (Preview)** for centralized cross-service policy enforcement, Purview data security policies (non-M365 interaction management requires Purview PAYG and user context), and **Microsoft Perception (GA Nov 17, 2026; Codename MDASH Preview)** for security playbooks. Note that a request crossing a **Cost Control (Preview)** threshold can finish before subsequent calls are blocked.

**When to use:** Governing Azure-hosted models, gateways, quotas, and Foundry agent fleets alongside Azure landing-zone policies.

---

<span id="azure-ai-search"></span>
<span id="foundry-iq"></span>

## Foundry IQ (Azure AI Search) {: .tech-heading }

**The Trade-off: Managed Multi-Source Agentic Retrieval vs. Preview Portal and Wrapper Seams.** At Ignite (November 17, 2026), Microsoft launched **[Microsoft IQ](https://learn.microsoft.com/en-us/microsoft-iq/) (GA)** as its enterprise context management platform (no separate SKU; cross-layer **Microsoft IQ Business Plugins are Frontier**) uniting four standalone intelligence layers: **Foundry IQ**, **Work IQ**, **Fabric IQ**, and **Web IQ**. Simultaneously, Microsoft officially renamed **Azure AI Search** to **Foundry IQ**, displayed across portals and docs as **Foundry IQ (Azure AI Search)**.

**Description:** Azure's enterprise search and agentic retrieval engine (`Microsoft.Search`, `*.search.windows.net`; resource types, SDK namespaces, RBAC roles, and meters unchanged), serving both direct vector/hybrid (`HNSW`, `exhaustiveKnn`, BM25 + RRF, semantic ranker) indexes and multi-source knowledge bases.
**Official Docs:** [What's new in Foundry IQ (Azure AI Search)](https://learn.microsoft.com/en-us/azure/search/whats-new) | [Agentic retrieval overview](https://learn.microsoft.com/en-us/azure/search/agentic-retrieval-overview) | [Foundry IQ in Agent Service](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/what-is-foundry-iq)
**Status:** Core search service and **`2026-10-01` agentic retrieval REST data plane are GA**; portal KB authoring, Agent Service `RemoteTool` MCP wiring, Purview label trimming, and `2026-11-01-preview` capabilities remain **Public Preview**.

**Capabilities and Exact Contract Boundaries:**

- **`2026-10-01` GA REST data plane:** Promotes knowledge base creation and retrieval, LLM query planning, `extractiveData` and `answerSynthesis`, **`minimal`, `low`, and `medium` reasoning effort**, inline citations, and SSE streaming to **GA** (superseding the narrower `2026-04-01` minimal/extractive baseline; `low`/`medium` accept caller history without storing conversation state). **GA knowledge sources (`2026-10-01`):** existing search indexes, Azure Blob/ADLS Gen2, basic indexed OneLake files, indexed SharePoint, sync file uploads, indexed Azure SQL DB/MI, and the remote **`web` source** (still backed by **Grounding with Bing**, meaning queries exit Azure compliance and geo boundaries; it has not switched to Web IQ). **Microsoft Dataverse is not a native Foundry IQ knowledge source.**
- **Permission trimming (`2026-10-01` GA vs. Preview):** Passing `x-ms-query-source-authorization` enforces **GA** document-level ACL filtering for indexed SharePoint ACLs (reflecting last sync, not live revocation), ADLS Gen2 ACL/RBAC, Blob container-level RBAC, and pushed ACLs ([Document-level access](https://learn.microsoft.com/en-us/azure/search/search-document-level-access-overview)). **Microsoft Purview sensitivity-label enforcement** and **OneLake source-permission preservation** (which excludes OneLake shortcuts) remain **Public Preview**.
- **Serverless tier documentation conflict:** Learn's [November 2026 release notes](https://learn.microsoft.com/en-us/azure/search/whats-new#november-2026) and [SKU guide](https://learn.microsoft.com/en-us/azure/search/search-sku-tier) list **Serverless as GA** (`2026-11-01` management API, documented read/write SLA, billing active since Sept 13; no private indexer execution or outbound shared private links), whereas the November 17 Ignite product blog states **GA in December 2026**. Confirm regional rollout for your subscription, and keep Serverless distinct from the separate **managed Foundry IQ resource in new Foundry projects (Public Preview slated December 2026)**. Note also that after **November 5, 2026**, the built-in OCR skill updates to Document Intelligence Read and shifts billing from Azure Vision to **Azure Document Intelligence**.
- **What remains Public Preview:** Azure and Foundry **portal KB authoring**, Foundry Agent Service's documented **[`RemoteTool` (`2025-10-01-preview`) + KB MCP (`2026-11-01-preview`) recipe](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/foundry-iq-connect)** (and Copilot Studio's Foundry IQ tool, 1 per agent), Preview KB sources (Remote SharePoint via Copilot Retrieval API, Remote MCP, Work IQ, Fabric Data Agent/Ontology/semantic models, OneLake shortcuts/mirrored items), and **`2026-11-01-preview` features: Microsoft Retriever 1, `auto` reasoning effort, entity/topic knowledge graphs, named KB tools, and async file ingestion**. For an end-to-end GA contract today, call `2026-10-01` REST `retrieve` directly from application code with ≥2 Dedicated replicas (query SLA) or ≥3 replicas (query + indexing SLA).

**When to use:** Custom RAG and multi-source enterprise retrieval requiring hybrid/semantic ranking, citation synthesis, and document-level ACL trimming.

---

## Work IQ {: .tech-heading }

**The Trade-off: Rich Organizational and Business Context vs. Mandatory Human Delegated Identity.** Document search tells you what a file says; Work IQ tells you who decided what in yesterday's meeting and which CRM opportunity moved afterward.

**Description:** The Microsoft 365 and business-application intelligence layer inside **Microsoft IQ**, exposing collaboration graph context and structured Dynamics 365 / Power Platform semantics over REST, A2A, CLI, and MCP.
**Official Docs:** [Work IQ overview](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/work-iq/) | [Work IQ MCP](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/work-iq/mcp/overview) | [Business Applications in Work IQ](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/business-applications-work-iq)
**Status:** **Core APIs GA (June 16, 2026)** and **Copilot Studio Microsoft Copilot harness integration GA**; **Business Applications in Work IQ & Dataverse Ask API GA (Nov 18, 2026)**; specific MCP tools, Foundry wrappers, and ERP/Cowork extensions carry Preview labels or source conflicts below.

**Capabilities and Per-Route Status:**

- **Core APIs and Ignite GA additions:** **Chat, Context, Tools, and Workspaces** (SharePoint Embedded) are **GA**, joined at Ignite by **GA** real-time Teams meeting context, long-running tasks/A2A, and granular MCP policies. **Work IQ Memory** and **Office creation/editing APIs** carry a first-party conflict (the technical Microsoft IQ launch blog labels both **Public Preview** alongside Listen subscriptions and human-approval policies, while Ignite Book of News summary bullets call them GA; plan against **Public Preview**).
- **Host integrations:** Native Work IQ in **Copilot Studio's Microsoft Copilot harness is GA**, attached by default to new agents with **write operations enabled by default** (whole-workload scoping only; cannot restrict to one SharePoint folder). In **Foundry Agent Service**, the built-in **[Work IQ tool remains Preview](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/tools/work-iq)** (and the Foundry Work IQ MCP quickstart requires an M365 Copilot USL per calling user, whereas direct Work IQ APIs bill in **Copilot Credits** without requiring a Copilot seat). On the unified Work IQ MCP server, **Ignite announced `retrieve` GA while the live [MCP reference](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/work-iq/mcp/overview) still carries a `Public Preview` banner** (the 8 legacy per-app Mail/Calendar/Teams MCP servers in Agent 365 are backward-compatibility only; do not use in new builds).
- **Business Applications in Work IQ (GA Nov 18, 2026):** Announced GA by Julie Koesmarno ([release post](https://www.microsoft.com/en-us/dynamics-365/blog/it-professional/2026/11/18/business-applications-work-iq-generally-available/)), replacing legacy *Dataverse intelligence (Preview)* across Dynamics 365 Sales, Customer Service, Power Apps model-driven apps, auto-generated semantic models, reusable business skills, Work IQ MCP/CLI, and the **Dataverse Ask API (`/api/iq/v1.0/`, GA)**. **Remaining preview seams:** **Dynamics 365 ERP in Work IQ (`Public Preview`)** and **Copilot Cowork Business Applications (`Preview`)** (distinct from prebuilt Dynamics 365 Sales and ERP apps plugins, which are **GA**), plus Copilot Studio's `Business apps` workload UI/guide still displaying a lagging **Preview** toggle.
- **Companion M365 grounding APIs & oversharing controls:** For raw deterministic SharePoint/OneDrive/connector chunks without generative synthesis, use the **[M365 Copilot Retrieval API](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/api/ai-services/retrieval/overview) (`POST /v1.0/copilot/retrieval`, GA** for licensed commercial users at 200 req/user/hr; **$0.10/call unlicensed PAYG is Preview**; validate KQL syntax carefully because invalid KQL silently fails open with `200 OK`). Graph `/beta/copilot/search` (**Copilot Search API**) remains **Preview** (OneDrive only). Replace retired Restricted SharePoint Search (new enablement blocked July 31, 2026) with **Restricted Content Discovery (RCD, GA)** and unified **Purview DSPM**.

{: .warning }
> **Hard architectural constraints:** Work IQ supports **Entra delegated / OBO authentication only (app-only service principals are unsupported)** and **does not support VNet integration**. Unattended background jobs with no signed-in human user cannot call Work IQ.

**When to use:** Grounding interactive or user-delegated agents in live M365 collaboration history and Dataverse/Dynamics business processes without duplicating records into a separate search index.

---

<span id="web-iq-limited-access"></span>

## Web IQ {: .tech-heading }

**Description:** Agent-native public web intelligence layer inside **Microsoft IQ**, self-service deployed from the Azure Portal (`api.microsoft.ai/v3` REST, `/v3/mcp` MCP, and SDKs; 15 QPS default) for fresh web, news, image, video, place, weather, and multi-source `Auto` grounding.
**Official Docs:** [Web IQ overview](https://learn.microsoft.com/en-us/web-iq/overview) | [Web IQ pricing](https://learn.microsoft.com/en-us/web-iq/resources/pricing) | [Create Scopes](https://learn.microsoft.com/en-us/web-iq/guides/create-scopes) | [Broad availability blog](https://blogs.bing.com/webiq/2026/11/web-iq-is-now-broadly-available-build-better-agents-that-keep-up-with-the-world/)
**Status:** **Core APIs GA (November 17, 2026)** for **all paid Azure subscriptions** (waitlist removed; **Azure credits do not apply**). **Commerce remains Private Preview.**

**Key Features and Governance Traps:**

- **Broad GA surface and Foundry role:** Web, News, Images, Videos, Browse, Places, `Auto`, and `Auto Advanced` are **GA**, and Web IQ now powers the **GA `Web Search` tool** in Foundry Responses API prompt agents (Foundry IQ's KB `web` source still uses Grounding with Bing). Supports Entra client credentials or `x-apikey`, with **no Private Link, VNet injection, or IP allowlisting**.
- **Domain Scopes and the `Auto` leak trap:** Web and News Scopes are **GA** (`Auto` Scopes are marked **Preview** in the Ignite TechCommunity table while unbadged on Learn; propagation takes 10 to 30 minutes with no SLA). **Critical production warning:** on `POST /v3/auto`, `scopeName` filters *only* Web and News results; non-web answer types can still return out-of-scope results even when `scopeApplied` is `true` unless you explicitly pass **`responseFilter: ["web", "news"]`**.

**When to use:** Grounding custom agents in live public regulations, market news, and external specs on a paid Azure subscription alongside internal Work IQ or Foundry IQ context.

---

<span id="azure-ai-content-understanding"></span>
<span id="azure-content-understanding"></span>

## Azure Content Understanding {: .tech-heading }

**Description:** Multimodal extraction service in Foundry Tools turning unstructured documents, images, audio, and video into structured fields and RAG-ready Markdown with layout preservation and speaker diarization.
**Official Docs:** [Azure Content Understanding overview](https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/overview) | [Agentic mode (Preview)](https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/concepts/agentic-mode)
**Status:** **Core API (`2025-11-01`) and SDKs (Python, .NET, Java, JS/TS) are GA**; **Document-only Agentic mode (`2026-06-01-preview`)** and synchronous Read/Layout remain **Public Preview**.

**Key Capabilities:**

- **GA analyzers and Search enrichment:** Prebuilt RAG analyzers (`prebuilt-documentSearch`, `-videoSearch`, `-audioSearch`, `-imageSearch`), finance/tax/contract/ID domain prebuilts, cross-region BYOC, and the **Foundry IQ enrichment skill** (semantic chunking and AI figure descriptions on Search `2026-10-01`) are **GA**. Note that evidence-backed structured field `extract` is document-specific rather than identical to audio/video summaries.
- **Authoring surfaces and Preview Agentic mode:** **Foundry (classic) retired Content Understanding on July 15, 2026.** Author custom GA and Preview analyzers in **Content Understanding Studio** (the new Foundry portal playground runs against the Preview API). **Agentic mode (`2026-06-01-preview`, Public Preview)** handles multi-document single-file packets without an SLA, replacing retired `2025-05-01-preview` Pro mode.

**When to use:** Multimodal RAG ingestion pipelines and complex document schema extraction feeding Foundry IQ or deterministic back-office workflows.

---

## AI Builder {: .tech-heading }

**Description:** Power Platform AI capability layer for reusable prompts, document extraction, vision, and prediction steps inside Power Automate, Power Apps, and Copilot Studio.
**Official Docs:** [AI Builder documentation](https://learn.microsoft.com/en-us/ai-builder/) | [End of AI Builder credits](https://learn.microsoft.com/en-us/ai-builder/endofaibcredits) | [Prompt BYOM](https://learn.microsoft.com/en-us/microsoft-copilot-studio/bring-your-own-model-prompts)
**Status:** Core capabilities **GA**; Document processing agent template **Public Preview**

**Key Capabilities and November 2026 Credit Transition:**

- **Legacy AI Builder credit EOL (passed November 1, 2026):** New legacy add-on sales ended November 1, 2025, and **renewals plus new seeded credit entitlements ended November 1, 2026** ([transition calendar](https://learn.microsoft.com/en-us/ai-builder/endofaibcredits)). Active contracts burn remaining legacy credits first in Power Apps and Power Automate before drawing **Copilot Credits**, with no automatic currency conversion; Copilot Studio agents and agent flows consume Copilot Credits directly.
- **Shipped capabilities and archived wave records:** Prompt-based GPT document extraction ([GA March 31, 2025](https://learn.microsoft.com/en-us/previous-versions/power-platform/release-plan/2024wave2/ai-builder/extract-information-documents-gpt)), Azure Document Intelligence 4.0 integration ([GA April 30, 2025](https://learn.microsoft.com/en-us/previous-versions/power-platform/release-plan/2024wave2/ai-builder/leverage-advanced-features-azure-document-intelligence-integration)), and **Bring Your Own Model from Foundry in prompt builder** ([GA September 15, 2025](https://learn.microsoft.com/en-us/previous-versions/power-platform/release-plan/2025wave1/ai-builder/use-own-generative-ai-model-azure-ai-foundry-prompt-builder); chat-completions endpoints only, **no GPT-5 family or later**, Azure tokens billed separately) are **GA**, while the [document processing agent template](https://learn.microsoft.com/en-us/previous-versions/power-platform/release-plan/2025wave1/ai-builder/enhance-operational-efficiency-agent) remains **Public Preview**. Older Power Platform release-plan pages moved under `/previous-versions/power-platform/release-plan/` in October 2026; track upcoming plans via the [AI at Work roadmap](https://aka.ms/AIatWorkRoadmap).

**When to use:** Embedding a governed extraction or prompt step inside a deterministic Power Automate or Copilot Studio process without standing up Azure microservices.

---

### Data & Analytics Platforms {: .no_toc }

## Microsoft Dataverse {: .tech-heading }

**The Trade-off: Governed Transactional Authority vs. Storage Pools and API Throttle Ceilings.** Enterprise data is not only unstructured SharePoint prose or analytical OneLake tables. When an agent checks an entitlement, triages a case, or updates an order, the deciding question is **system of record versus system of action**: who owns the live business row, whose permissions trim the read, and what deterministic gate validates the write.

**Description:** Microsoft's relational and metadata operational business ledger underlying Dynamics 365, Power Apps, and Copilot Studio, combining row- and column-level authorization, synchronous server-side business invariants, native agent grounding, and MCP/Web API action surfaces.
**Official Docs:** [Microsoft Dataverse documentation](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/) | [Dataverse MCP Server](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-mcp) | [Business Applications in Work IQ](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/business-applications-work-iq)
**Status:** Platform, structured Studio grounding, Business Applications in Work IQ, Dataverse Ask API, `/api/mcp`, Prompt Columns, and Link to Fabric are **GA**; unstructured `MemoType`/`FileType` grounding, `/api/mcp_preview`, Foundry OAuth passthrough (**Frontier**), Filter-based ABAC, automated low-code plug-ins, and Dataverse Functions carry independent Preview or Frontier labels below.

**Capabilities Across Ledger, Grounding, MCP, and Analytics:**

- **Security model, plug-ins, and governance:** Enforces row-level security (RLS) across user/team ownership, business units, and hierarchies, plus field/column-level security (FLS) profiles (**Filter-based ABAC security is Preview**). **[Managed Environments](https://learn.microsoft.com/en-us/power-platform/admin/managed-environment-overview)** add admin guardrails (environment-group DLP, sharing caps, ALM pipelines, CMK, Lockbox) alongside record-level RBAC rather than replacing it. Enforce atomic multi-table business rules via synchronous **C# plug-ins and Custom APIs** (**Automated low-code plug-ins** and server-side **[Dataverse Functions](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/functions-overview)**, which replaced deprioritized instant low-code plug-ins, are **Preview**). **Prompt Columns (GA)** persist AI-generated values (max 5 per table, metered in Copilot Credits, **unaudited**, and **do not inherit source column security**, so add output columns to FLS profiles explicitly). Net-new **Dataverse for Teams** environment creation was blocked **November 15, 2026**.
- **Structured table grounding in Copilot Studio (GA; unstructured columns Public Preview):** Both the Standard and Microsoft Copilot harnesses ground natively over up to **15 Dataverse tables per knowledge source** (the 2-source cap applies only to classic orchestration on Standard; requires Dataverse Search, `Authenticate with Microsoft` caller sign-in, and Finance & Operations-only virtual tables). Reasoning over **multiline text (`MemoType`) and file (`FileType`)** columns is **Public Preview** on both harnesses ([Standard setup](https://learn.microsoft.com/en-us/microsoft-copilot-studio/knowledge-add-dataverse) | [Microsoft Copilot setup](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/knowledge-add-dataverse-tables)).
- **Business Applications in Work IQ and Dataverse Ask API (`/api/iq/v1.0/`, GA Nov 18, 2026):** Announced GA by Julie Koesmarno ([release post](https://www.microsoft.com/en-us/dynamics-365/blog/it-professional/2026/11/18/business-applications-work-iq-generally-available/)), surfacing Dynamics 365 CRM, Power Apps model-driven apps, auto-generated semantic models, business skills, and the **[Dataverse Ask API](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/ask/get-started) (`/api/iq/v1.0/`)** under the caller's delegated permissions without copying rows into Graph. **Dynamics 365 ERP in Work IQ (`Public Preview`)** and **Copilot Cowork Business Applications (`Preview`)** remain in preview, and Copilot Studio's `Business apps` workload UI/guide still carries a lagging **Preview** switch.
- **Dataverse MCP Server (`/api/mcp` GA; `/api/mcp_preview` Preview; Foundry OAuth passthrough Frontier):** The **`/api/mcp` endpoint is GA** with 16 tools ([MCP FAQ](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-mcp-faq)), including breaking tool renames critical for allowlists: **`describe`** replaces `describe_table`/`list_tables`/`fetch`, **`search`** now discovers metadata, **`search_data`** queries records, and **`invoke_api`** executes Custom APIs (strip DDL tools `create_table`, `update_table`, `delete_table`, and `delete_skill` in production; `/api/mcp_preview` and the Agent 365 catalog badge remain **Preview**). Copilot Credits metering for external agents started **December 15, 2025**, creating **Triple-Meter Burn** (Copilot Credits + Power Platform API requests + Azure model tokens) compared with direct Dataverse Web API (`/api/data/` `$batch`) calls. Connecting **managed Foundry Agent Service** directly via Agent 365 OAuth passthrough (`McpServers.Dataverse.All`) is **Frontier-gated** ([Foundry MCP auth](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/mcp-authentication)); non-Frontier Foundry agents should call a Custom API / Web API OBO wrapper or run the MCP client inside self-hosted **Microsoft Agent Framework** containers.
- **Link to Microsoft Fabric / OneLake Shortcuts (GA, read-only, strips RLS):** Projects a service-managed, **read-only** Delta replica into OneLake ([Fabric Link setup](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/fabric-link-to-data-platform); cross-geo supported, 1:1 workspace limit, 2,000-table cap, incompatible with workspace inbound private links, consumes Dataverse Database storage; Fabric-backed virtual tables in Dataverse are also **Preview, read-only**).

{: .warning }
> **The Link to Fabric security reset.** Link to Microsoft Fabric authenticates through a single connection holding **Dataverse System Administrator**, **stripping all Dataverse row-level, business-unit, and column-level security** inside OneLake. Workspace Admin, Member, and Contributor roles bypass OneLake security. You must re-author dynamic user RLS inside a **Power BI Semantic Model on Direct Lake on OneLake** (avoiding Direct Lake over SQL Delegated mode) before exposing linked tables to Fabric Data Agents or BI users.

- **Capacity pools and API throttling:** Model **Database, File, and Log** storage separately ([Capacity storage](https://learn.microsoft.com/en-us/power-platform/admin/capacity-storage); PAYG reference $48 Database, $2.40 File, and $12 Log per GB-month; Dataverse Search indexes and Fabric Link replicas consume Database capacity, while record auditing drives Log capacity). Dataverse enforces a **Service Protection API Limit** of **6,000 requests, 1,200 seconds execution time, or 52+ concurrent requests per 5-minute sliding window per user or app user (`HTTP 429`)**; offload high-QPS chat threads and telemetry to Azure Cosmos DB or Azure SQL, and offload heavy table scans to Microsoft Fabric.

**When to use:** Authoritative line-of-business records, CRM/case workflows, human exception queues, and RLS/FLS-trimmed operational actions. It is not a general-purpose BYO vector index (use **Foundry IQ**) or a multi-thousand-QPS session store (use **Cosmos DB**).

---

## Microsoft Fabric {: .tech-heading }

**The Trade-off: Unified Analytical Semantics over OneLake vs. Read-Only Data Agents and Capacity Smoothing.** In Fabric, the analyst who answers a question and the operator who acts on a threshold are two separate products.

**Description:** Unified analytics platform centered on OneLake, combining Power BI semantic models, Real-Time Intelligence, **Fabric Data Agents (GA)**, **Fabric IQ (Preview workload)**, and **Translytical Task Flows (GA)**.
**Official Docs:** [Microsoft Fabric documentation](https://learn.microsoft.com/en-us/fabric/) | [Fabric Data Agent](https://learn.microsoft.com/en-us/fabric/data-science/concept-data-agent) | [Fabric IQ (Preview)](https://learn.microsoft.com/en-us/fabric/iq/)
**Status:** Platform, Fabric Data Agents, Fabric IQ MCP Server, Graph in Fabric, Operations Agent, Translytical Task Flows + UDFs, and Rayfin / Fabric Apps are **GA**; parent Fabric IQ workload, Ontology, Semantic views, and Foundry `FabricIQPreviewTool` are **Public Preview**.

**Capabilities Across Conversational Analytics, Semantics, and Action:**

- **Fabric Data Agent (GA, strictly read-only, F2+ or P1+ capacity):** Formerly *AI skill*; generates governed `SELECT`/DAX/KQL queries under source permissions and **never updates rows, runs notebooks, or triggers flows**. Status splits by consumption route:
  - *Direct MCP endpoint:* Exposes one read-only Q&A tool over streamable HTTP with `io.modelcontextprotocol/tasks` polling and **both user and Service Principal tokens** ([Data Agent MCP](https://learn.microsoft.com/en-us/fabric/data-science/data-agent-mcp-server); carries no preview banner on Learn and states no standalone GA date; responses can leave the Fabric geo boundary).
  - *Copilot Studio:* **GA** (Sept 2, 2026) via the tool-based **Fabric IQ Data MCP** path; the older connected-agent path remains **Preview**.
  - *Foundry Agent Service:* **Public Preview** via **`FabricIQPreviewTool`** ([Fabric IQ tool](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/tools/fabric-iq), delegated user OAuth only), replacing the legacy Foundry `FabricTool` **deprecated November 6, 2026**.
  - *Microsoft 365 Copilot:* Fabric's November 2026 feature summary marks **Microsoft Copilot Chat GA**, while the umbrella Ignite IQ post states **GA coming soon**; verify tenant rollout.
- **Fabric IQ MCP Server (GA) vs. Fabric IQ workload & Ontology (Public Preview):** The **[Fabric IQ MCP Server for Power BI](https://learn.microsoft.com/en-us/fabric/iq/)** (`fabriciq.svc.cloud.microsoft`, **GA Sept 2026**) exposes 6 read-only discovery/DAX tools over Power BI reports and semantic models (**delegated user OAuth only; no Service Principal auth**), and Fabric IQ grounding in M365 Copilot Chat and Cowork is **GA** (Cowork omits report citations and Purview DLP; ChatGPT/Claude/Excel connectors are **Preview**). Meanwhile, the parent **Fabric IQ workload**, **Ontology** (legacy ontology experience retires **January 31, 2027**), and **Semantic views** (Apache Ossie YAML; blocks Git CI/CD and workspace private links) remain **Public Preview**. Standalone **Graph in Fabric** (ISO GQL) is **GA**, while Graph NL2GQL inside Data Agent is **Preview**.
- **Operations Agent (GA) and Translytical Task Flows + UDFs (GA):** **Real-Time Intelligence [Operations Agent](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/operations-agent-actions) (GA)** monitors KQL streams and triggers Teams notifications, Fabric items, or Power Automate flows under delegated creator permissions (Investigator insights and Workspace Outbound Access Protection are **Preview**). **Power BI Translytical Task Flows (GA)** invoke **Fabric User Data Functions / UDFs (GA)** (Python 3.11) for governed write-back to **SQL database in Fabric (GA)** or external APIs (legacy Power BI Q&A retires **February 2027**).
- **Fabric Apps (Rayfin GA) and operational databases:** **Rayfin / Fabric Apps**, **Database Hub in Fabric**, and **Azure HorizonDB** reached **GA** at Ignite (November 2026), while **Fabric HorizonDB**, **SQL/PostgreSQL database agents**, **Power BI Desktop for Apps**, and **Cosmos DB in Fabric** remain **Preview**. *(Adjacent Azure data-plane status notes: **Azure Cosmos DB for NoSQL** `flat`/`quantizedFlat`/`diskANN` vector search, BM25/RRF hybrid, and semantic reranker are **GA** [no IVF or HNSW; managed MCP and auto-embeddings **Public Preview**]; **SQL `VECTOR_SEARCH()`** is **GA** on Azure SQL DB, SQL DB in Fabric, and SQL MI Always-up-to-date [**Preview** on SQL Server 2025]; **Azure Managed Redis** is **GA** [Flash Optimized lacks vector search], replacing retiring Azure Cache for Redis on **2027-03-31** Enterprise and **2028-09-30** Basic/Standard/Premium.)*

**When to use:** Governed analytical Q&A over OneLake, semantic ontology modeling, real-time threshold operations, and report write-back flows.

---

### Local and Edge AI {: .no_toc }

Not every inference call belongs on the public grid. Latency-sensitive, offline, or sovereign-site workloads run models where the data lives, grouped on client devices under **Microsoft Foundry on Windows** ([Windows AI comparison](https://learn.microsoft.com/en-us/windows/ai/windows-ai-comparison), replacing the older *Windows AI Foundry* name).

<span id="foundry-local"></span>

## Foundry Local {: .tech-heading }

**Description:** Cross-platform on-device inference runtime (~20 MB ONNX Runtime core) and local developer server running quantized SLMs (Phi, Qwen, DeepSeek, Mistral, GPT OSS) and Whisper audio across **Windows 11, macOS (Apple silicon), and Linux** with OpenAI Chat Completions and **Responses API** parity.
**Official Docs:** [What is Foundry Local?](https://learn.microsoft.com/en-us/azure/foundry-local/what-is-foundry-local) | [SDK reference](https://learn.microsoft.com/en-us/azure/foundry-local/reference/reference-sdk-current) | [CLI reference (Preview)](https://learn.microsoft.com/en-us/azure/foundry-local/reference/reference-cli) | [GitHub repo](https://github.com/microsoft/foundry-local)
**Status:** **Foundry Local CLI and local REST server are Public Preview**; the **embeddable native runtime (`v2.2.1`) and SDKs** (C#, C++, JavaScript, Python, Rust) **carry no preview banner on Learn and no explicit GA declaration** (write the silence; validate per target platform and hardware).

**When to use:** Single-user client applications needing zero-subscription offline or low-latency NPU/GPU/CPU inference (not a multi-tenant server replacement for vLLM).

<span id="foundry-local-on-azure-local-preview"></span>

## Foundry Local on Azure Local and Edge Agent Service {: .tech-heading }

**Description:** Disconnected and sovereign-edge Kubernetes deployments on **Azure Local** / Azure Arc serving ONNX-GenAI and vLLM models plus edge retrieval and agent capabilities.
**Official Docs:** [Foundry Local on Azure Local](https://learn.microsoft.com/en-us/azure/azure-sovereign-clouds/private/foundry-local/overview) | [Agents and Tools with Foundry Local](https://learn.microsoft.com/en-us/azure/azure-arc/agents-tools-foundry-local/whats-new)
**Status:** **Mixed / split documentation.** On *Foundry Local on Azure Local* (`2610`), release and portal-deployment docs (`2026-11-15-preview`) carry **Preview** banners while requirements docs scope preview to **ARM64 (Jetson Thor)** alongside **Preview Guardrails**. Separately, **Agents and Tools with Foundry Local** (formerly Edge RAG) reached **GA in November 2026** for ingestion, collections, and Indexed Sources MCP, while its **Azure Local Agent Service, SQL sources, and disconnected operations remain Preview**.

**When to use:** Branch, factory, lab, or sovereign air-gapped sites where data and inference cannot traverse public cloud endpoints.

## Windows AI APIs and Windows ML {: .tech-heading }

**Description:** Inbox Windows 11 AI APIs (Phi Silica, OCR, Imaging, Speech, Video Super Resolution) and the **Windows ML** ONNX Runtime layer for custom models.
**Official Docs:** [Windows AI overview](https://learn.microsoft.com/en-us/windows/ai/) | [Windows ML overview](https://learn.microsoft.com/en-us/windows/ai/new-windows-ml/overview)
**Status:** **GA** (Windows AI APIs and Windows ML)

**Key Hardware Corrections:** Selected Windows AI APIs (Phi Silica on GPU, Speech Recognition, Video Super Resolution) also run on supported non-Copilot+ Windows 11 GPUs alongside 40+ TOPS Copilot+ NPUs. In **Windows ML** (Windows 11 24H2+ and Windows Server), **DirectML is documented as a legacy GPU execution provider and is not an NPU path**; Windows ML dynamically downloads **IHV-specific execution providers** across NPUs, GPUs, and CPUs.

<span id="microsoft-execution-containers-mxc-early-preview"></span>

## Microsoft Execution Containers (MXC) {: .tech-heading }

**Description:** Policy-driven OS containment (`microsoft/mxc` MIT OSS `v1.1.0`, `.NET`, `TypeScript`, and `Rust` SDKs) isolating local agent code and tool execution across **Windows 11** (`processcontainer`), **Linux** (`bubblewrap`), and **macOS** (`seatbelt`).
**Official Docs:** [Microsoft Execution Containers on Learn](https://learn.microsoft.com/en-us/windows/apps/develop/mxc/) | [GitHub: microsoft/mxc](https://github.com/microsoft/mxc)
**Status:** **Windows 11 MXC is GA** (announced at Ignite November 17, 2026); **Local Micro VMs (`microvm` / NVX) and `V1.Dev` backends (`windows_sandbox`, `hyperlight` on Windows, `Windows 365 for Agents`) are Experimental**.

---

### Developer Tools {: .no_toc }

## GitHub Copilot {: .tech-heading }

**The Trade-off: Parallel Autonomous Velocity vs. Metered AI Credits and Review Bottlenecks.** Autocomplete no longer moves the invoice; parallel cloud sandboxes, CLI loops, and security autofixes do.

**Description:** Developer AI platform spanning in-editor Agent Mode, desktop app, terminal CLI, cloud sandboxes, repository automations, and code security remediation.
**Official Docs:** [GitHub Copilot documentation](https://docs.github.com/en/copilot) | [Copilot in the cloud](https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-on-github) | [Org & Enterprise billing](https://docs.github.com/en/copilot/concepts/billing-and-usage/organizations-and-enterprises/billing)
**Status:** **GA** across core surfaces; specific client, browser, and third-party extensions carry Preview labels below.

**Capabilities Across Surfaces, Workflows, and AI Credits:**

- **Cloud Sandboxes, Cloud Agent, App, and CLI (GA):** **Copilot in the cloud (GA, paid plans; unavailable on Free)** unifies planning, PR creation, **Agent Merge**, and **Copilot Automations** across **Cloud Sandboxes (GA)** (cross-repo in one org, cross-client resume, GitHub-verified MCP connectors), **GitHub Actions** (single-repo custom runners), and **Remote** environments, paired with **Copilot Fusion (GA)** model orchestration and **Copilot Projects (Public Preview)**. **GitHub Copilot CLI (GA)** adds local `/sandbox enable`, `--cloud` handoff, Computer use, 7 built-in subagents, and **Browser use (Public Preview)**. **GitHub Copilot Modernization** is **GA** in IDEs (.NET/Java/C++ upgrades and .NET/Java Azure migration; Modernization CLI **Public Preview**). *(Note: Copilot Workspace remains absent from current docs with no retirement notice; do not design around silence.)*
- **Agentic Workflows, Agentic Autofix, Custom Agents, and MCP (GA):** **GitHub Agentic Workflows (GA, Oct 28, 2026)** and **Agentic Autofix (GA)** (metered against Code Security **AI Credits**) automate repository maintenance and vulnerability remediation. **Custom agents** (`.github/agents/NAME.md` or `.agent.md`; `infer` frontmatter retired) are **GA** in Cloud, CLI, App, VS Code, Visual Studio, and **Eclipse**, and **Public Preview** in JetBrains and Xcode, alongside official `AGENTS.md` instructions (not universally enforced across every feature) and third-party **Anthropic Claude** and **OpenAI Codex** agents (**Public Preview**). The curated **[GitHub MCP Registry](https://github.com/mcp) is GA** (enterprise MCP policy remains off by default). **GitHub App-based Copilot Extensions** were deprecated Nov 10, 2025 in favor of remote MCP servers, while **client-side VS Code Copilot Extensions remain supported**.
- **Where "Agent HQ" and Mission Control live:** "Agent HQ" remains keynote framing absent from `docs.github.com`. In architecture specs, name shipped surfaces: the **Agents page** (`github.com/copilot/agents`, **GA**), enterprise **AI Controls (GA)**, and **[Mission Control](https://docs.github.com/en/copilot/how-tos/copilot-sdk/features/remote-sessions)** for steering local CLI (`/remote on`) and Copilot SDK remote sessions from web and mobile.
- **GitHub AI Credits ($0.01/credit, GA) and the legacy PRU tail:** On **June 1, 2026**, GitHub replaced Premium Request Units (PRUs) with token-metered **AI Credits ($0.01/credit)**, **except eligible existing annual Individual Pro and Pro+ subscribers, who retain model-multiplied PRUs (300/1,500 monthly; $0.04 overage) until their current annual term expires** (no PRU-to-credit conversion ratio; [legacy billing rules](https://docs.github.com/en/copilot/reference/copilot-billing/request-based-billing-legacy/what-changed-with-billing)). Code completions and next-edit suggestions remain **unbilled**. Standing pooled monthly allowances are **1,900 credits/seat** on Business ($19) and **3,900 credits/seat** on Enterprise ($39) (the summer `3,000/7,000` uplift ended **September 1, 2026**; paid overage is **on by default**). Optional enterprise **Copilot access** ($0 seat with GHEC or $10 standalone, Oct 28, 2026) includes **zero credits** and pure usage metering.

<span id="github-copilot-sdk"></span>

## Microsoft Copilot SDK {: .tech-heading }

**Description:** Embeddable programmable agent harness (formerly **GitHub Copilot SDK**; 1.0 GA June 2, phased rename Oct 28, **2.0 GA November 17, 2026**) running a standalone **native Rust Copilot runtime in-process via C ABI** across **Python (`microsoft-copilot-sdk` `2.0.1`), TypeScript (`@microsoft/copilot-sdk`), Go (`v2`), .NET (`Microsoft.Copilot.SDK`), Java (`com.microsoft:copilot-sdk`), and Rust (`copilot-sdk`)** (`github-copilot-sdk` is deprecated; `2.0.2-preview.*` tags are prerelease).
**Official Docs:** [Microsoft Copilot SDK repository](https://github.com/microsoft/copilot-sdk) | [Azure Managed Identity how-to](https://docs.github.com/en/copilot/how-tos/copilot-sdk/setup/azure-managed-identity)
**Status:** **2.0 GA** (6 languages)

**Key Boundaries:**

- **In-process Rust core is not an OS sandbox:** Default v2 execution runs in-process without needing a separate CLI binary (out-of-process `copilot-runtime --server` is optional); wrap untrusted tool execution in MXC or container sandboxes.
- **BYOK Entra callback vs. README wording:** While the repo README FAQ describes BYOK as key-based only, GitHub Docs explicitly documents Azure/Foundry inference authentication via a host-supplied **`bearerTokenProvider` callback** with `DefaultAzureCredential`.
- **The Foundry Hosted Agents language seam:** Foundry Hosted Agents support **Python and C# only**. A Microsoft Copilot SDK agent written in Go, Rust, Java, or TypeScript must self-host on **Azure Container Apps or AKS** (or evaluate Foundry's configuration-driven **Microsoft Copilot harness [Public Preview]** if custom host code is unnecessary).

<span id="github-models"></span>

## GitHub Models and GitHub Spark (Retired) {: .tech-heading }

**Status:** **Both Retired.**

- **[GitHub Models](https://docs.github.com/en/github-models) retired July 30, 2026:** Playground, catalog, inference API, and BYOK shut down; migrate model evaluation and inference to **Microsoft Foundry** or **GitHub Copilot**.
- **[GitHub Spark](https://blog.github.com/changelog/2026-08-04-upcoming-deprecation-of-github-spark-on-github-com/) retired August 31, 2026:** New apps stopped August 4 and workbench/export ended August 31 (despite stale references in billing tables). Already deployed Spark apps can still load static UI, **except any `llm()` runtime calls broke when GitHub Models retired July 30**; audit deployed apps for broken inference calls and rebuild active workloads on **Copilot Managed Runtime**, **Power Apps Code Apps**, or Azure hosts (neither Copilot Code nor CMR is an automatic in-place migration).

## Visual Studio Code {: .tech-heading }

**Description:** Primary agentic IDE hosting **Agent Mode (GA)**, the parallel **Agents window** (local folders, git worktrees, Dev Containers, and cloud sandboxes), **Automations**, and selectable **Copilot**, **Claude**, and **Codex** harnesses.
**Official Docs:** [VS Code Agents overview](https://code.visualstudio.com/docs/agents/overview) | [Agent harnesses](https://code.visualstudio.com/docs/agents/run/agent-harnesses)
**Status:** **GA** (**legacy built-in extension-host Local harness is Deprecated and scheduled for removal in February 2027**; migrate to the Agent Host Copilot harness).

---

<span id="m365-agents-sdk"></span>
<span id="microsoft-365-agents-sdk--toolkit"></span>
<span id="teams-sdk"></span>

## Microsoft 365 Agents SDK, Toolkit, and Teams SDK {: .tech-heading }

**Description:** Pro-code channel, conversation, and developer-tooling paths for custom-engine, Copilot-extensibility, Office Add-in, and Teams-native applications, distinct from orchestrators (Agent Framework) and fleet governance hooks (Agent 365 SDK).
**Official Docs:** [Microsoft 365 Agents SDK](https://learn.microsoft.com/en-us/microsoft-365/agents-sdk/agents-sdk-overview) | [Agents SDK with Agents Toolkit](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/create-deploy-agents-sdk) | [Agents Toolkit for Copilot extensibility](https://learn.microsoft.com/en-us/plugins/build-declarative-agents) | [Agents Toolkit for Office Add-ins](https://learn.microsoft.com/en-us/office/dev/add-ins/develop/agents-toolkit-overview) | [Teams SDK](https://learn.microsoft.com/en-us/microsoftteams/platform/teams-sdk-overview) | [Deprecated Teams tools and SDKs](https://learn.microsoft.com/en-us/microsoftteams/platform/deprecated-tools-sdks)
**Status:** **Microsoft 365 Agents SDK GA** (C#, JS/TS, Python; **no Java SDK**); **Teams SDK GA**. **M365 Agents Toolkit is supported for Copilot extensibility and Office Add-in development, but deprecated for Teams agent and app development.**

**Role Split (Do Not Shoebox):**

- **Microsoft 365 Agents SDK (GA):** Successor to Bot Framework (retired Dec 31, 2025); normalizes `Activity` turn state, streaming, auth, and adapters across M365 Copilot, Teams, web, Slack, and SMS on your own Azure/on-prem host. It is **not** an LLM orchestrator or host; pair it with **Microsoft Agent Framework** or **Microsoft Foundry** on Container Apps, App Service, or AKS. **M365 Agents Toolkit** templates and local Agents Playground testing remain available for Copilot-extensibility projects.
- **Teams SDK (GA):** Purpose-built SDK for Teams-first bots, tabs, message extensions, and Adaptive Card experiences when multichannel non-Teams adapters are unnecessary. Pair it with the **Teams developer CLI** for current Teams agent and app development.
- **When to use `wiqd` instead:** If you are authoring declarative plugins, `SKILL.md` packages, or remote MCP connectors rather than a custom engine, Learn recommends **[Work IQ Dev Tools (`wiqd`)](https://learn.microsoft.com/en-us/plugins/choose-plugin-development-tools)** first.

---

<span id="agent-governance-toolkit-public-preview"></span>

## Agent Governance Toolkit {: .tech-heading }

**Description:** Microsoft-origin, MIT-licensed open-source in-process middleware for runtime policy checks, tool-call interception, and audit hooks inside code-owned agents. Not a managed Azure service, fleet registry, or SLA-backed Microsoft product.
**Official Sources:** [GitHub repository](https://github.com/microsoft/agent-governance-toolkit) | [Latest formal release (`v4.1.0`)](https://github.com/microsoft/agent-governance-toolkit/releases) | [Changelog](https://github.com/microsoft/agent-governance-toolkit/blob/main/CHANGELOG.md)
**Status:** **MIT Open-Source SemVer (`v4.1.0` latest formal GitHub release, June 9, 2026; commercial stage labels such as "Public Preview" were explicitly removed via Issue #4373 / PR #4407 because Microsoft product stage labels do not apply to SemVer OSS).** Upstream `responsibleai/agent-control-spec` remains alpha (`0.4.0-alpha.*`), `main` carries a `7 Full, 3 Partial` OWASP Agentic Top 10 badge (while the repo sidebar still reads `10/10`), and **no Microsoft managed-service SLA or support contract applies**.

**When to use:** Pinning a vetted formal release inside self-hosted Python, Node, .NET, Go, or Rust agents that need in-process guardrails alongside [Agent 365](#agent-365--tech-heading-) and [Microsoft Foundry governance](#microsoft-foundry-governance-formerly-foundry-control-plane--tech-heading-).

---

<span id="agent-framework"></span>

## Microsoft Agent Framework {: .tech-heading }

**The Trade-off: Deterministic Code-Owned Orchestration vs. Owning Your Host and Supply Chain.** When neither a low-code canvas nor a single-agent prompt loop gives you enough control over state, retries, and multi-agent topology, this is Microsoft's canonical code-first SDK.

**Description:** Open-source orchestration SDK uniting LLM agents, `HarnessAgent` long-horizon loops, MCP tools, and type-safe `WorkflowBuilder` graphs (Sequential, Concurrent, Handoff, Group Chat, Magentic), succeeding both Semantic Kernel and AutoGen.
**Official Docs:** [Microsoft Agent Framework overview](https://learn.microsoft.com/en-us/agent-framework/overview/) | [GitHub repo (.NET & Python)](https://github.com/microsoft/agent-framework) | [Durable Task Extension](https://learn.microsoft.com/en-us/agent-framework/hosting/durable-extension) | [NuGet: `Microsoft.Agents.AI`](https://www.nuget.org/packages/Microsoft.Agents.AI) | [PyPI: `agent-framework`](https://pypi.org/project/agent-framework/) | [Go repo (Preview)](https://github.com/microsoft/agent-framework-go)
**Status:** **1.0 GA since April 3, 2026 for .NET (`1.28.0`) and Python (`1.26.0`)**; **Go (`github.com/microsoft/agent-framework-go`) is Public Preview** (lacks Foundry-hosted deployment helpers, CodeAct, and Durable Extension; Java is unsupported).

**Capabilities, Durable Execution, and Predecessor Lifecycle:**

- **Core orchestration and Durable Task Extension (GA Nov 9, 2026):** Combines typed executors, edges, middleware hooks, OpenTelemetry spans, YAML workflow definitions, `SKILL.md` progressive disclosure, and **GA MCP client support**. The **[Durable Task Extension](https://techcommunity.microsoft.com/blog/appsonazureblog/durable-task-extension-for-microsoft-agent-framework-is-now-generally-available/4571100)** ([extension repo](https://github.com/microsoft/agent-framework-durable-extension)) reached **GA on November 9, 2026** for **.NET and Python** on **Azure Functions** (including Flex Consumption) and **self-hosted compute** backed by Durable Task Scheduler, providing serverless checkpointing and zero-compute `WaitForExternalEvent` human-approval pauses. **Still Preview / prerelease:** `Microsoft.Agents.AI.Foundry` / `A2A` adapter packages, DevUI, builder skills CLI (`gh skill install`), and framework harness adapters for Copilot SDK / Claude Code SDK (AG-UI is stable on Python FastAPI and via external `AGUI.*` NuGet packages in .NET).
- **AutoGen archived; Semantic Kernel in maintenance mode:** **[AutoGen (`microsoft/autogen`)](https://github.com/microsoft/autogen) was archived as read-only on November 20, 2026** with zero bug fixes or security patches ([AutoGen migration guide](https://learn.microsoft.com/en-us/agent-framework/migration-guide/from-autogen/)). **[Semantic Kernel](https://github.com/microsoft/semantic-kernel)** remains active and unarchived in maintenance mode with **no announced sunset date** ([SK migration guide](https://learn.microsoft.com/en-us/agent-framework/migration-guide/from-semantic-kernel/)).

**When to use:** Code-owned multi-agent workflows, deterministic middleware, durable human-in-the-loop checkpoints, and polyglot model routing hosted on Azure Functions, Container Apps, AKS, or Foundry Hosted Agents.

---

### Agent Runtime Alternatives {: .no_toc }

| Runtime | Status | What It Does | Best For |
|---------|--------|-------------|----------|
| **Azure Connector Namespace** | **GA** (Ignite Nov 2026) | Exposes managed Logic Apps enterprise connectors as governed MCP servers for agent runtimes. | Enterprise SaaS/LOB tool integration without custom adapter code |
| **Azure Container Apps Dynamic Sessions / Sandboxes** | Public Preview | Hyper-V isolated stateful sandboxes for running untrusted or agent-generated code. | Persistent isolated execution workspaces outside Foundry |
| **AKS Agent Sandbox Extension** | Preview | VM-level isolated execution of agent-written code on customer-managed AKS clusters (paired with **Flex nodes Preview**). | Kubernetes-standardized teams running high-scale code-executing agents |
| **Azure Functions Serverless Agents Runtime** | Preview | Event-driven, scale-to-zero hosting (combine with **GA Durable Task Extension** for Agent Framework). | Bursty, event-triggered, or human-approval-paused agents |
| **API Management AI Gateway / Unified Model API** | Preview | Central OpenAI-compatible gateway enforcing token quotas, auth, and automatic model selection. | Multi-provider routing and chargeback across engineering teams |

---

## Technology Selection Quick Guide

Shortcut lookup for experienced architects who have already validated the business outcome:

| Your Need | Recommended Technology | Architectural Boundary |
|-----------|------------------------|------------------------|
| Everyday employee productivity & delegated Office work | **Microsoft Copilot** + **Cowork (GA)** | Zero infra to run; Cowork requires M365 Copilot USL + spending policy (commercial Purview DLP live; GCC Nov rollout lacks DLP) |
| Internal interactive web app inside M365 | **Copilot Managed Runtime (GA)** or **Power Apps Code Apps (GA)** | CMR app hosting is GA (Studio/Cowork app creation GA Nov 18 rolling out, Learn lags as Preview/Frontier); each CMR runner needs Power Apps Premium or CMR Copilot Credits |
| Low-code conversational, autonomous, or CCaaS agent | **Copilot Studio** (**Standard**, **Microsoft Copilot**, or **Customer Conversation** harness, all **GA**) | Choose harness on day one (Standard-to-Microsoft-Copilot copy is **Preview** and drops knowledge/Power Fx/child agents); live CCaaS telephony pairs with **Contact Center Intelligence (GA Nov 18)** |
| Authoritative business records & RLS/FLS actions | **Microsoft Dataverse (GA)** | Native Studio grounding (15 tables/source GA; `MemoType`/`FileType` Preview), **Business Apps in Work IQ & Ask API (GA)**, and **`/api/mcp` (GA; Foundry OAuth passthrough Frontier)** |
| Governed corpus RAG & document ACL trimming | **Foundry IQ (Azure AI Search)** (`2026-10-01` REST **GA**) | Planning, synthesis, `minimal`/`low`/`medium`, and doc ACLs are GA in REST; portal KB authoring, `RemoteTool` MCP, Purview labels, and Retriever 1 (`2026-11-01-preview`) are **Preview** |
| Analytical Q&A vs. report write-back | **Microsoft Fabric** (**Data Agents GA**; **Translytical Task Flows + UDFs GA**) | Data Agents are strictly read-only; Link to Fabric from Dataverse is read-only and **strips Dataverse RLS**; Fabric IQ workload/Ontology remain **Preview** |
| Pro-code multichannel or Teams-first delivery | **M365 Agents SDK (GA)** or **Teams SDK (GA)** | Channel/Activity plumbing on your own host; use **`wiqd`** for declarative plugins/skills |
| Managed custom Python/C# per-session VM sandbox | **Foundry Hosted Agents (GA)** | Python 3.13/3.14 & C# .NET 10 only, 1,000-2,000 regional session concurrency, 100% single-version traffic; otherwise self-host on ACA or AKS |
| Direct lightweight agent delegation | **Foundry A2A v1.0** (**GA** on Prompt Agents) | Negotiate v1.0 explicitly (v0.3 is **Preview**; Hosted inbound has Learn single-turn GA vs. Ignite Preview split); not a durable workflow engine |
| <span id="logic-apps"></span>Enterprise visual integration + AI | **Azure Logic Apps agentic workflows** | 1,400+ connectors + agent loop ([concepts](https://learn.microsoft.com/en-us/azure/logic-apps/agent-workflows-concepts)): **Consumption is explicitly Preview**; Standard carries no top banner while Microsoft states no blanket Standard GA and marks specific Standard LLM features **Preview** |
| Multimodal extraction & document AI steps | **Azure Content Understanding (GA)** or **AI Builder (GA)** | Content Understanding `2025-11-01` GA (Agentic mode **Preview**); AI Builder legacy credit renewals ended **Nov 1, 2026** in favor of Copilot Credits |
| Deterministic code-first multi-agent orchestration | **Microsoft Agent Framework 1.0 (GA)** | .NET & Python **GA** + **Durable Task Extension GA** (Go **Public Preview**); **AutoGen archived Nov 20, 2026** |

---

## Network Isolation Decision Matrix

| Technology | VNet Support | Private Endpoints | Managed VNet | Disconnected Managed Service? | Best For |
|------------|-------------|-------------------|--------------|-------------------------------|----------|
| **Microsoft Foundry (Azure)** | BYO VNet outbound (**GA**) | Inbound Private Link (**GA**) | ARM `2026-05-01` (CLI **Preview**, no portal UI) | **No** | Azure workloads needing private PaaS egress |
| **Foundry Agent Service** | Standard Setup BYO VNet (**GA**, tool-dependent) | Supported with project capability host | Prompt & Hosted on ARM `2026-05-01` | **No** | Managed agents with validated VNet-compatible tools |
| **Foundry IQ (Azure AI Search)** | Shared private links (Dedicated tiers; not Serverless) | Inbound Private Link (**GA**) | Service-managed indexer options | **No** | Private enterprise RAG indexes |
| **Microsoft Dataverse** | Power Platform VNet data gateway (**GA**) | Azure Private Link via gateway; **Link to Fabric blocks workspace inbound private link** | No | **No** | Governed LOB records reaching private Azure/on-prem APIs |
| **Copilot Studio & CMR** | Outbound via VNet / on-prem data gateway | Via VNet data gateway | No | **No** | Managed SaaS reaching private enterprise backends |
| **M365 Agents SDK / Agent Framework** | Inherits customer host (ACA, AKS, App Service, Functions) | Full customer control | Host-dependent | Host-dependent | Custom zero-trust network topologies |
| **Microsoft Copilot & Work IQ** | Service-managed SaaS (**Work IQ has no VNet support**) | No customer VNet | No | **No** | Tenant-governed M365 cloud collaboration |

For disconnected or air-gapped sites, evaluate **Foundry Local** or **Foundry Local on Azure Local / Edge Agent Service (Preview)** rather than cloud Private Link.

---

## Identity & Permissions Architecture {: .tech-heading }

**Why it matters:** Every security incident in agentic systems traces back to a blurred authority boundary: an agent reading with broader credentials than the human asking, or mutating a record without proving who approved it.

### Implementation Approach {: .no_toc }

1. **Record three principals on every path:** (a) who may invoke the agent, (b) which identity the agent runs as (`Entra Agent ID` service principal vs. `Agent Account` user), and (c) which principal each downstream tool actually presents (`OBO` caller vs. maker/service connection).[^copilot-privacy][^studio-authentication][^foundry-rbac][^agentsdk-auth]
2. **Default to caller-delegated (`OBO`) reads** across Work IQ, Foundry IQ (`x-ms-query-source-authorization`), and Dataverse (`Authenticate with Microsoft`); isolate any service-principal or maker-credential trigger behind deterministic scope filters and human approval.[^agentsdk-permissions][^graph-permissions]
3. **Never confuse Dedicated Agent Accounts with isolation:** Studio Agent Accounts (**Frontier Preview -> Dec 2026 Public Preview**) share memory across all users and can leak summaries of restricted files across permission boundaries, while **Link to Fabric** strips Dataverse RLS under System Administrator.
4. **Assign renamed least-privilege Foundry RBAC roles** (**Foundry User**, **Foundry Project Manager**, **Foundry Account Owner**, **Foundry Owner**, and **Foundry Agent Consumer**) rather than legacy hub roles or static keys.[^foundry-rbac][^foundry-managed-identity]
5. **Separate the three compliance records:** Microsoft Purview interaction audit/DLP (noting Purview PAYG for non-Microsoft channels), operational transcripts (Dataverse `ConversationTranscript` + 28-day Studio internal store), and target-system record mutation audits.[^copilot-audit][^studio-audit][^studio-transcripts]

### Identity & Permissions Matrix {: .no_toc }

| Technology | Default Identity Mode | Service / Agent Accounts? | Primary Configuration Controls | Audit & Compliance Surface |
|------------|----------------------|---------------------------|--------------------------------|----------------------------|
| **Microsoft Copilot & Cowork** | Signed-in user delegated identity | Personal **Copilot Autopilot** uses dedicated Entra Agent ID + mailbox (**Frontier Preview**) | Tenant privacy, Cowork spending policies, Entra Tenant Restrictions v2 | Microsoft Purview Audit, DLP (commercial; not GCC Cowork), eDiscovery (Copilot Memory excluded from Purview retention/audit)[^copilot-privacy][^copilot-audit] |
| **Copilot Managed Runtime (CMR)** | Signed-in Entra user per runner | App-scoped managed environment connections | Default CSP + 19 Entra-only connectors + Power Apps Premium / CMR spending policy | PPAC Managed Environments + Purview / Dataverse connector logs |
| **Copilot Studio** | Caller delegated (`Authenticate with Microsoft`) or manual OAuth | Maker connections (Standard triggers **GA**); **Dedicated Agent Accounts** (**Frontier Preview -> Dec 2026 Public Preview**, shared-memory leak warning) | Harness choice, connection references, **Entra Agent ID** | **Purview** (non-MS channels require PAYG) + **Dataverse `ConversationTranscript`** (30-day default, 24-hr disable lag, 28-day internal store) + target record audit[^studio-authentication][^studio-audit][^studio-transcripts] |
| **Microsoft Dataverse** | Caller Entra identity (Web API, Studio knowledge, Work IQ, `/api/mcp`) | Application users (SPN) for headless APIs; **Foundry direct MCP OAuth is Frontier** | Security roles, BU/team RLS, Column Security Profiles (add **Prompt Columns** manually), Managed Environments | Dataverse SDK/record audit (Log capacity) + Purview |
| **Microsoft Foundry / Agent Service** | Entra RBAC + per-agent **Entra Agent ID** (`UserEntraToken` GA; `AgentOnBehalfOfUser` **Preview**) | Managed identities + **Foundry Autopilot** user accounts (**Frontier Preview**, Hosted only) | **Foundry User / Project Manager / Agent Consumer** RBAC + egress policy | Azure Monitor + Purview Audit (Foundry DLP policies require Purview PAYG + user context) + Agent 365 (tenant-geo residency)[^foundry-rbac][^foundry-managed-identity] |
| **M365 Agents SDK / Agent Framework** | Developer-defined (delegated OBO, app-only SPN, managed identity) | Yes (MSAL / `DefaultAzureCredential` + Entra Agent ID blueprints) | Entra app registrations, Tools/Agent Registry, Optional **Agent Governance Toolkit** OSS middleware | OpenTelemetry (**Microsoft OpenTelemetry Distro**) + Purview channel events[^msal-config][^agentsdk-permissions] |

### Platform Identity Notes {: .no_toc }

- **Microsoft Copilot EU Data Boundary transition:** Anthropic models remain disabled by default in EU/EFTA/UK on Learn today, with EU Data Boundary processing rolling out in **December 2026**; review the **December 9, 2026** EU/EFTA/UK admin setting removal (`All users for Microsoft 365 apps only` transitions to `All users` unless restricted beforehand; opt-in data-retention models stay excluded).[^copilot-privacy]
- **Foundry runtime vs. project identity:** Grant a Hosted Agent's dedicated **agent identity** least-privilege RBAC to downstream data stores; the Foundry project managed identity is for platform infrastructure (such as Standard BYO storage setup), not runtime user data access.[^foundry-rbac][^foundry-managed-identity]

---

**Next:** [Feature Comparison]({{ '/docs/feature-comparison' | relative_url }}) - Side-by-side capability matrices

---

[^copilot-privacy]: Data, privacy, and security for Microsoft 365 Copilot, Microsoft Learn. Retrieved: 2026-11-23. [https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy](https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy)
[^copilot-audit]: Microsoft Copilot admin reports, Microsoft Learn. Retrieved: 2026-11-23. [https://learn.microsoft.com/en-us/copilot/manage/copilot-admin-reports](https://learn.microsoft.com/en-us/copilot/manage/copilot-admin-reports)
[^studio-authentication]: Configure user authentication in Copilot Studio, Microsoft Learn. Retrieved: 2026-11-23. [https://learn.microsoft.com/en-us/microsoft-copilot-studio/configuration-end-user-authentication](https://learn.microsoft.com/en-us/microsoft-copilot-studio/configuration-end-user-authentication)
[^studio-audit]: Use Microsoft Purview to manage data security and compliance for Microsoft Copilot Studio, Microsoft Learn. Retrieved: 2026-11-23. [https://learn.microsoft.com/en-us/purview/ai-copilot-studio](https://learn.microsoft.com/en-us/purview/ai-copilot-studio)
[^studio-transcripts]: Control conversation transcripts in Copilot Studio, Microsoft Learn. Retrieved: 2026-11-23. [https://learn.microsoft.com/en-us/microsoft-copilot-studio/admin-transcript-controls](https://learn.microsoft.com/en-us/microsoft-copilot-studio/admin-transcript-controls)
[^foundry-rbac]: Role-based access control for Microsoft Foundry, Microsoft Learn. Retrieved: 2026-11-23. [https://learn.microsoft.com/en-us/azure/foundry/concepts/rbac-foundry](https://learn.microsoft.com/en-us/azure/foundry/concepts/rbac-foundry)
[^foundry-managed-identity]: Authenticate to MCP servers in Foundry Agent Service, Microsoft Learn. Retrieved: 2026-11-23. [https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/mcp-authentication](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/mcp-authentication)
[^agentsdk-auth]: Configure authentication in a .NET agent (Microsoft 365 Agents SDK), Microsoft Learn. Retrieved: 2026-11-23. [https://learn.microsoft.com/en-us/microsoft-365/agents-sdk/configure-authentication-msal](https://learn.microsoft.com/en-us/microsoft-365/agents-sdk/configure-authentication-msal)
[^msal-config]: Overview of the Microsoft 365 Agents SDK, Microsoft Learn. Retrieved: 2026-11-23. [https://learn.microsoft.com/en-us/microsoft-365/agents-sdk/agents-sdk-overview](https://learn.microsoft.com/en-us/microsoft-365/agents-sdk/agents-sdk-overview)
[^agentsdk-permissions]: View agent details and permissions in Microsoft Agent 365, Microsoft Learn. Retrieved: 2026-11-23. [https://learn.microsoft.com/en-us/microsoft-agent-365/admin/agent-details#agent-permissions](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/agent-details#agent-permissions)
[^graph-permissions]: Overview of Microsoft Graph permissions, Microsoft Learn. Retrieved: 2026-11-23. [https://learn.microsoft.com/en-us/graph/permissions-overview](https://learn.microsoft.com/en-us/graph/permissions-overview)
