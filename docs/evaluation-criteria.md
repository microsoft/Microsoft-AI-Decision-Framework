---
layout: default
title: Evaluation Criteria
nav_order: 6
description: "Framework for evaluating complexity, skills, budget, and governance"
---

# Evaluation Criteria
{: .no_toc }

**"Trade-offs, not solutions."**

This module is the **scoring rubric** for your architecture. Before you commit to a technology, you must evaluate the project against four hard constraints: **Architectural Load** (Complexity), **Delivery Capabilities** (Skills), **Economic Model** (Budget), and **Risk Profile** (Governance).

Use this page to turn abstract requirements into defensible engineering decisions.

## Table of contents
{: .no_toc .text-delta }

1. TOC
{:toc}

---

## 1. Complexity Assessment (Architectural Load)

**The Trade-off:** The "Inverse Law of Control." As you adopt higher-level abstractions (SaaS), you gain velocity but lose granular control over the runtime and orchestration.

**The Analogy:** Think of this like **Construction**.
* **Tier 1 (Furnished Condo):** You live in someone else's building. You can change the decor (System Prompt), but you can't move the walls.
* **Tier 2 (Prefab Home):** You assemble modular rooms. You pick the appliances (Connectors) and the layout, but the foundation is pre-poured.
* **Tier 3 (Custom Build):** You pour the concrete. You choose the wiring, HVAC, and security. If the roof leaks, you fix it.
* **Tier 4 (Skyscraper):** Complex engineering. Requires steel frameworks, wind tunnel testing (Evals), and a specialized crew to operate.



**Question:** What is the *structural* complexity of the solution?

| Complexity Tier | System Characteristics | Architecture Pattern | Typical Microsoft Path | Evidence Required |
| :--- | :--- | :--- | :--- | :--- |
| **Tier 1: Informational**<br>*(Read-Only)* | Single knowledge domain. Little or no durable state. | **Grounded retrieval** (RAG where generation is used) | M365 Copilot or a Microsoft 365 **Declarative Agent**; **Foundry IQ (Azure AI Search)** (`2026-10-01` GA REST) with Microsoft Foundry for custom retrieval; **Dataverse** table grounding for live business records | Citation quality, access trimming, freshness, data boundary, and failure behavior |
| **Tier 2: Transactional**<br>*(Deterministic)* | Linear steps, defined API calls, and explicit approvals | **Orchestrated workflow & governed system-of-record commands** | Azure Logic Apps, Power Automate, Copilot Studio Agent Flows, **Dataverse Custom APIs**, or **Copilot Managed Runtime (CMR) / Power Apps Code Apps (GA)** when operators need a structured workbench instead of chat | Idempotency, connector identity, rollback, approval ownership, and audit trail |
| **Tier 3: Reasoning**<br>*(Probabilistic)* | Multi-step planning, tool choice, custom state, or strict latency targets | **Plan-and-execute** | Copilot Studio (**Standard**, **Microsoft Copilot [GA]**, or **Customer Conversation [GA]** harness); Foundry **Prompt / Voice / Ephemeral Responses Agents (GA)**; **Agent Framework (GA .NET/Python)**, **Microsoft Copilot SDK 2.0 (GA)**, or **M365 Agents SDK / Teams SDK (GA)** | Tool accuracy, state recovery, latency budget, evaluation thresholds, and runtime ownership |
| **Tier 4: Autonomous**<br>*(Nondeterministic)* | Long-running work, multi-agent delegation, or recursive correction | **Bounded autonomous or multi-agent orchestration** | **Agent Framework 1.0 (GA core .NET/Python; Go Preview)** + **Durable Task Extension (GA)**; Copilot Studio connected agents (**Preview**); Foundry Prompt A2A v1.0 (**GA**; v0.3 & Hosted A2A constraints **Preview**). Use **Foundry Hosted Agents (GA; Python/C# only)** when the [constraint card]({{ '/docs/technologies#the-hosted-agent-constraint-card' | relative_url }}) fits | Bounded autonomy, isolation, stop conditions, escalation, protocol direction, and end-to-end observability |

Microsoft path sources: [^complexity-paths]

---

## 2. Skills & Resources (Delivery Team)

**The Trade-off:** **Abstraction vs. Rigor.** Low-code tools abstract away infrastructure but constrain the developer's workflow (ALM). Pro-code tools offer infinite flexibility but require you to manage the plumbing (Identity, Networking, State).

**Question:** What is the composition of the delivery team?

| Team Profile | Optimization | Delivery Evidence | Typical Microsoft Path |
| :--- | :--- | :--- | :--- |
| **Makers / Fusion** | **Velocity.** Focus on subject matter expertise and business logic. | Environment strategy, reusable connectors, test ownership, and an engineering escalation path | Copilot Studio for managed agent authoring; **Microsoft Dataverse** for governed business tables and Custom APIs; AI Builder, Power Automate, and **Copilot Managed Runtime / Power Apps Code Apps** for apps and process building blocks |
| **Pro Developers** | **Lifecycle.** Focus on CI/CD, unit testing, and version control. | Source control, automated tests, deployment gates, telemetry, and on-call ownership | **Agent Framework (GA .NET/Python)**, **M365 Agents SDK**, **Teams SDK**, and **Microsoft Copilot SDK 2.0 (GA)** for code-owned engines and channels; Microsoft Foundry (Prompt, Voice, Ephemeral, and Hosted Agents) for models, tools, and evals; Azure Container Apps or AKS for customer-operated hosting |
| **Data Scientists** | **Precision.** Focus on grounding and model behavior. | Reproducible datasets, evaluation thresholds, drift monitoring, and a production engineering partner | Microsoft Foundry for model selection, evaluation, fine-tuning, and safety work, paired with an application team that owns the production runtime |

These are ownership paths, not job-title boxes. A fusion team can cross rows; what matters is that every production responsibility has a named owner.[^skills-paths]

{: .tip }
> **The Convergence Principle:** Do not treat "Pro Code" and "Low Code" as binary. Treat them as two crews on the same build: one shapes the experience quickly; the other owns the structural engineering behind it.

---

## 3. Budget Assessment

Architects must speak the language of finance. You need to capture Total Cost of Ownership (TCO): licensing, consumption, and the engineering hours required to build it.

**Question:** Is your budget model based on **Capital Expenditure** (Pre-paid seats) or **Operating Expenditure** (Consumption)?

| Budget Type | Current Microsoft Alignment | Verified Example *(US list, reviewed November 2026)* | TCO and Decision Check |
| :--- | :--- | :--- | :--- |
| **Existing entitlement / included rights** | Start with Microsoft 365 Copilot Chat, included Standard-harness Copilot Studio use rights, and **Security Copilot inclusion in M365 E5 and E7** before buying net-new capacity | Copilot Chat is included with eligible Microsoft 365 plans. Conditional Standard-harness Copilot Studio usage is included for authenticated M365 Copilot-licensed users in eligible M365 channels.[^budget-entitlement] | Verify tenant eligibility, harness, user identity, channel, and fair-use terms. **Upgrading to the Microsoft Copilot harness forfeits USL zero-rated inclusion**: building, testing, evaluating, and running all meter Copilot Credits. |
| **Per-user license** | Microsoft 365 Copilot ($30), **Agent 365 ($15, GA May 1, 2026)**, or **Microsoft 365 E7 ($99, available May 1, 2026)** when value follows a defined employee population | **$30.00/user/month** for M365 Copilot (paid yearly; Microsoft 365 apps not included); **$15.00/user/month** for Agent 365; **$99.00/user/month** for M365 E7.[^budget-m365] | Model assigned versus active users, adoption and enablement, annual commitment, regional pricing, and EA/CSP discounts. Note that **Copilot Studio Dedicated Agent Accounts (Frontier Preview)** additionally require a per-agent *Frontier for AI Teammates* license. |
| **Capacity or pay-as-you-go** | Copilot Studio capacity packs for predictable shared usage; PAYG for variable usage; **CMR** runtime requires Power Apps Premium or a CMR Copilot Credits spending policy | **$200.00 per 25,000-Copilot-Credit pack/month**; PAYG at **$0.01/Copilot Credit**. Legacy AI Builder capacity add-on renewals ended **November 1, 2026** (existing contracts run through term with no automatic conversion).[^budget-studio] | Forecast the mix of grounding, actions, flows, voice, authoring/eval runs, and Dataverse storage/API capacity, not just conversation count. **Authoring surface does not equal billing wallet:** pro-code `msagent` CLI (Preview) still bills Copilot Credits, and Standard BYOM prompt tools bill both Copilot Credits and Azure Foundry tokens. |
| **Azure consumption and provisioned throughput** | Microsoft Foundry models, Agent Service tools, Hosted Agent compute, **Azure SRE Agent (AAUs)**, and PTU for dedicated throughput | Standard model usage bills per input/output token; Hosted Agents add **vCPU-hour and GiB-hour** compute; PTUs bill **per PTU per hour**; **Azure SRE Agent** bills **Azure Agent Units (AAUs)** at **4 AAU/agent-hour always-on** (continues when stopped; ends only on deletion) plus active usage. Use [Azure pricing calculator](https://azure.microsoft.com/en-us/pricing/calculator/) for live rates.[^budget-foundry] | Include retries, cached vs. uncached tokens, tool calls, storage, networking, observability, idle provisioned capacity, quota, and engineering operations. Confirm PTU capacity before purchasing a reservation. |
| **Shared commitment** | Microsoft Agent Prepurchase Plan (EA/CSP) or **AI Flex Plan** (MCA-E starting Jan 1, 2027) for eligible multi-platform usage | **1 ACU pays down US$1 of qualifying retail cost** at a tiered discount (1-year term, auto-renew on by default, **all purchases final**). Covers eligible Foundry, Copilot Studio, **Cowork**, Fabric, and GitHub usage.[^budget-prepurchase] | Starting **January 1, 2027**, new purchases and renewals of Agent Prepurchase Plan and Copilot Credit P3 are restricted to EA/CSP; **MCA-E** customers move to **AI Flex Plan**. Model burn precedence before sizing commitments. |

{: .tip }
> **Kill "The Authoring Illusion": authoring surface does not decide the billing wallet.** Pro-code `msagent` CLI (Preview) publishes to Copilot Studio and bills **Copilot Credits**. Pro-code `@microsoft/cmr-cli` publishes to CMR and requires **Power Apps Premium** or a **CMR Copilot Credits** policy. Pro-code **Microsoft Copilot SDK 2.0** running BYOK against Foundry bills **Azure Foundry tokens and container compute**, not GitHub AI Credits. Always trace where execution runs, not which editor wrote it.

### The Three Wallets

**One solution, multiple currencies, separate finance conversations.** The uncomfortable truth of an end-to-end agent estate is that nobody hands you a single bill. An architect now balances three core operational wallets (plus specialized Security Copilot SCUs and Dataverse capacity where applicable), and they do not top each other up automatically:

| Wallet | Unit and rate | Where it drains | What catches teams out |
| :--- | :--- | :--- | :--- |
| **Copilot Credits** | Pay-as-you-go at **US$0.01 per credit**; also sold in 25,000-credit packs | The Microsoft 365 & Power Platform plane: Copilot Studio, Cowork, CMR policies, and metered Copilot experiences | Credit rates vary by feature, and on Copilot Studio's **Microsoft Copilot harness**, billing covers *"using, building, testing, and evaluating agents"*, with zero M365 Copilot USL waiver. Upgrading from Standard to Microsoft Copilot harness creates an immediate billing cliff |
| **GitHub AI Credits** | **1 credit = US$0.01.** Copilot Business includes **1,900 pooled credits/assigned user/month**; Enterprise **3,900** (optional $0/$10 pure-usage enterprise tier has zero included credits) | The developer plane: cloud agent, CLI, code review, agentic workflows, and metered inference (inline completions and next-edit suggestions do not consume credits) | Replaced PRUs on **June 1, 2026** (legacy annual Pro/Pro+ subscriptions retain PRUs until expiry; promotional 3,000/7,000 uplift ended **Sept 1, 2026**). **Cloud sandbox compute** bills separately starting Nov 23, 2026, and **Agentic Autofix (GA)** bills from a separate **Code Security AI Credits** SKU budget plus Actions minutes |
| **Azure meters (plus Fabric CUs & Dataverse)** | Per-token, **PTU/hour**, Hosted Agent vCPU/GiB-hour, **Azure Agent Units (AAUs)**; **Fabric CUs (F2 to F8192)**; **Dataverse DB/file/log capacity** | The platform, data, and operational-record plane: Foundry models/tools/hosting, Azure SRE Agent, Fabric analytics, and Dataverse storage/external MCP calls | Idle PTUs, un-deleted SRE Agents (4 AAU/hr always-on even when stopped), retries, and Dataverse transcript/storage overages are invisible in a pilot and loud in month three |

{: .warning }
> **Evaluation now has a price tag, and that is a tension worth naming.** This framework tells you repeatedly to evaluate: score the scenario, test the core journeys, sample what the agent closed unattended. On usage-billed platforms that work is metered like any other, which creates a quiet incentive to evaluate less precisely when you should be evaluating more. **Budget evaluation as a line item rather than as an afterthought.** If the only way to make a pilot look cheap is to stop measuring it, the pilot is not cheap, it is unmeasured.

**The Analogy:** it is the same as running a business with a corporate card, a departmental purchasing account, and a prepaid transit pass. Every one of them buys real things. None of them tops up the others. If your TCO model has one line item, you have modeled one third of the estate.

### The Order of the Burn

**Two prepurchase products exist, and MCA-E has a January 1, 2027 transition.** The **Copilot Credit Prepurchase Plan** buys **CCCUs** and covers eligible Copilot Credit usage. The **Microsoft Agent Prepurchase Plan** buys **ACUs** and explicitly covers eligible services across Microsoft Foundry, Microsoft Copilot Studio, **Copilot Cowork**, Microsoft Fabric, and GitHub. Both are Azure Reservations, one-year term, auto-renew on by default, all purchases final. Starting **January 1, 2027**, new purchases and renewals of both plans are limited to EA and CSP, while **MCA-E** customers move to **AI Flex Plan** (existing active commitments continue through their term).

Microsoft states the precedence verbatim: *"Reservations always apply before prepurchase plans."* The burn order is:

1. Microsoft Foundry **PTU Reservations**
2. Microsoft Fabric **Capacity Reservations**
3. **Copilot Credit Prepurchase Plan** (CCCU)
4. **Microsoft Agent Prepurchase Plan** (ACU): *"Applied last to remaining AI usage across all platforms."*

**The principle worth memorizing: narrow benefits burn before broad benefits.** It is the gift-card rule. You spend the store card before the credit card, because the store card is worthless anywhere else. Model your commitments in that order or you will strand the narrow ones and over-buy the broad one.[^budget-prepurchase-order]

{: .warning }
> **Check coverage on newer meters before forecasting.** While the Microsoft Agent Prepurchase Plan explicitly names **Copilot Cowork**, verify exact SKU eligibility for Work IQ APIs, external Dataverse MCP calls, and Code Security AI Credits against your current enterprise agreement before assuming they draw down a shared commitment.

{: .warning }
> Consumption models require **Quota Management**. An ungoverned autonomous agent can burn through a monthly token budget in hours if it enters a loop. Require spending caps, alerts, and an owner in the selected cost-management layer.

---

## 4. Time to Production (The Runway)

**The Trade-off:** **Convenience vs. Customization.** You can launch a standard pattern in days, or a bespoke architecture in months.

| Timeline | Delivery Shape | Typical Microsoft Path | What Must Already Be True |
| :--- | :--- | :--- | :--- |
| **Days** | Configure an existing governed surface | **M365 Copilot**, built-in agents, or a **Declarative Agent**[^time-saas] | Data is ready, access is approved, and no custom runtime is required |
| **Weeks** | Compose managed capabilities and integrations | **Copilot Studio** for managed low-code agents; **Logic Apps** for deterministic integration workflows[^time-managed] | Connectors, test environments, approval paths, and support ownership exist |
| **Months** | Build and operate a custom runtime | **Microsoft Agent Framework** or **M365 Agents SDK**, hosted through **Microsoft Foundry**, **Azure Container Apps**, or **AKS** as requirements dictate[^time-code] | Landing zone, identity, networking, CI/CD, evaluation, and on-call practices are funded |

{: .tip }
> **Products are anchors, not clocks.** Copilot Studio can take months when the integrations are difficult; a code-first agent can take days when the platform foundation already exists. Use the product column to identify Microsoft's likely delivery path, then use the readiness column to test whether the timeline is credible.

---

## 5. Governance & Compliance (The Security Perimeter)

This is the "Go/No-Go" gate. You must define your **Data Boundary** and **Action Safety**.

### The Trust Boundary Decision
**Question:** Does the data stay in a service-managed tenant boundary or move into a customer-operated cloud boundary?



* **Tenant-managed boundary:** Score inherited identity, retention, audit, residency, and admin controls.
* **Connector-mediated boundary:** Score every downstream system; a governed front door does not sanitize an ungoverned API.
* **Customer-operated cloud boundary:** Score network isolation, private endpoints, keys, logging, patching, and incident ownership.

### Apply the Boundary: Typical Microsoft Paths

| Measured Boundary | Typical Microsoft Path | Evidence to Demand |
| :--- | :--- | :--- |
| **Tenant-managed** | M365 Copilot, **Cowork (GA)**, and Microsoft 365 **Declarative Agents**, governed through M365 identity, Purview DLP (commercial Cowork supported; GCC rollout excludes Purview DLP), and admin controls | Permission trimming, audit, retention, residency, sharing, and publishing behavior for the exact cloud and surface |
| **Connector-mediated & Dataverse** | Copilot Studio, **Microsoft Dataverse** (RLS/FLS, Managed Environments, Custom APIs), or Azure Logic Apps with Azure identity and network controls | Caller vs. maker/service identity, Purview PAYG for non-Microsoft Studio channels, Dataverse transcript controls (24-hr disable lag, up to 28-day retention), **shared-memory hazard on Dedicated Agent Accounts (Frontier Preview)**, and **RLS reset across Link to Fabric shortcuts** |
| **Customer-operated cloud** | Microsoft Foundry (Prompt, Voice, Ephemeral, and Hosted Agents; **Hosted VNet egress GA**; **Microsoft Foundry governance** formerly Control Plane); Azure Container Apps or AKS when the team owns the application host | Entra identity, RBAC, private networking (noting **Foundry direct M365 publish requires an IP-filtered public Activity route**, not Private Link), storage, logging, patching, and incident response |
| **Identity and fleet control** | **Microsoft Entra Agent ID (GA)** (*"available for all Microsoft Entra customers"*; Foundry `AgentOnBehalfOfUser` **Preview**); **Microsoft Agent 365 (GA)** ($15/user, included in **M365 E7**, Registry + manual read-only Connected Platforms sync); **Agent Governance Toolkit** (MIT OSS SemVer `v4.1.0`; commercial stage labels removed; not a managed Azure SLA service) | Inventory is not interception: verify enforcement point, version pinning, telemetry configuration, and support ownership. Confirm every agent has a named identity and owner |

**No badge, no building.** An agent without a directory identity is a contractor who walked onto the site without signing in. You cannot audit what you cannot name. These three are different jobs, not competing products, and you score them separately: **Microsoft Entra Agent ID** is the badge office, a named product inside Microsoft Entra that issues agent identities and identity blueprints. **Agent 365** is the site register that tells you who is on the floor and what they touched. The **Agent Governance Toolkit** is the door lock on an individual room. Fleet governance provides inventory, lifecycle, and posture visibility; application middleware enforces runtime controls for code-owned agents.[^governance-paths]

### Action Safety & Content Safety
**Question:** What is the "Blast Radius" of a mistake?

* **Read-Only Risk:** Hallucination/Grounding errors. (Mitigation: RAG + Citations).
* **Destructive Risk:** Data modification/Deletion. (Mitigation: Human-in-the-loop).

#### Sort First: The Assist-to-Execute Line

**Before you rank risk, you have to sort it. And impressiveness is the wrong sort key.** Microsoft is blunt about why a single checklist fails: *"A single governance checklist applied to every agent fails in both directions. It over-governs simple agents… It under-governs complex agents…"* Its instruction is one sentence long: *"Sort every agent by what it does, not by how impressive it looks."*

**The Analogy:** the difference between a co-pilot who reads out the checklist and a co-pilot with hands on the yoke. Same seat, same uniform, completely different failure mode. Microsoft names that line:

> *"The clearest risk signal is the assist-to-execute line. An agent that drafts a paragraph, suggests an answer, or summarizes a document **assists** a person who stays in the loop and owns the outcome. An agent that updates a customer record, submits a ticket, or moves money **executes** a change in a system of record."*

Microsoft's Center of Excellence guidance then sorts agents into three risk tiers:

| Tier | Scope (Microsoft's wording) | Required controls |
| :--- | :--- | :--- |
| **Tier 1: Low risk**<br>*Individual productivity* | Agents that *"assist one person or a small team with everyday work, such as summarizing, drafting, and searching"* | Named owner; basic monitoring of usage and errors; standard release checklist; self-service deployment within published guardrails |
| **Tier 2: Medium risk**<br>*Expert-knowledge and internal service* | Agents that *"answer domain questions or run internal services where a wrong answer can mislead people or disrupt operations"* | Named owner **plus** a domain-expert validator; knowledge-quality monitoring; formal release gate; accuracy tracking and feedback loops |
| **Tier 3: High risk**<br>*Business-critical & external-facing* | Agents *"embedded in core processes or facing customers, where a failure hits revenue, compliance, or trust. These agents execute consequential actions and often act with autonomy."* | Named owner **plus** formal process owner; production-grade SLA monitoring; security review and Responsible AI assessment before release; explicit decision-rights framework; incident-response plan; quarterly maturity review |

Source: [Govern agents by risk](https://learn.microsoft.com/en-us/agents/center-of-excellence/govern-agents-risk), Microsoft Learn.

**Crosswalk to the playbook below.** Microsoft sorts by *who owns the outcome*; the Blast Radius rubric sorts by *what the action can destroy*. They line up: Tier 1 with Low (Read), Tier 2 with Medium (Write), Tier 3 with High (Destructive). But they are not interchangeable. Score both: one tells you how much process the agent needs, the other tells you where the stop button goes.

#### The Action Safety Guardrail Playbook
Use this rubric to design approval checkpoints before promoting an agent to production.

| Risk Level | Definition | Guardrail Requirement |
| :--- | :--- | :--- |
| **Low (Read)** | Search, lookup, summarize. | **Audit Log.** Log the query and response for post-hoc analysis. |
| **Medium (Write)** | Create draft, update status. | **User Confirmation.** The agent presents a draft/plan; User must explicitly click "Execute." |
| **High (Destructive)** | Delete, transfer funds, change permission. | **Middleware Interception.** The agent triggers a request; a Service Owner must approve via a separate channel.[^humanreview] |

**Implementation Example (Pro-Code):**
For high-risk actions in code-first agents, implement middleware that intercepts the specific tool call:

```typescript
async function executeToolWithApproval(toolName: string, params: any) {
  if (isDestructive(toolName)) {
    const approval = await requestHumanApproval(toolName, params);
    if (!approval.approved) { return { error: "Action rejected by reviewer" }; }
  }
  return await executeTool(toolName, params);
}
```

### Deterministic Runtime Controls

Approval flows catch mistakes at decision points, but what about the space *between* decisions? An agent approved to call an API can still pass malformed arguments, leak context, or loop indefinitely. Score two independent layers: **runtime enforcement** (what calls and arguments are allowed) and **behavioral evaluation** (whether the system obeys under adversarial and ordinary tests).

* **Agent Governance Toolkit v4.1.0 (Public Preview, MIT OSS):** Wraps agent tools with a policy engine that evaluates YAML, OPA, or Cedar rules before execution. Policies can allow, deny, audit, or require approval for a tool call, while recording the decision and agent identity. The Agent Control Specification (ACS) policy layer remains beta; main v5 is unreleased, and GA feature coverage is zero. Pin the release and test policy/schema upgrades. See the [Agent Governance Toolkit documentation](https://microsoft.github.io/agent-governance-toolkit/) and [repository](https://github.com/microsoft/agent-governance-toolkit).
* **ASSERT (Microsoft Responsible AI, MIT OSS):** Turns natural-language behavior specifications into executable single-turn and multi-turn evaluations. It runs those tests against models, agents, and multi-agent systems, captures OpenTelemetry/OpenInference traces, uses trace-grounded scoring, and writes reviewable artifacts for CI and regression testing. See the [ASSERT repository](https://github.com/responsibleai/ASSERT).

Use Agent Governance Toolkit for deterministic runtime policy decisions and ASSERT for pre-production and regression evidence. The [Feature Comparison]({{ '/docs/feature-comparison' | relative_url }}) covers their architectural scope and maturity.

---

## 6. Scale & Performance (The Envelope)

**Question:** What are the latency and throughput requirements?

| Scale & Performance Profile | Latency / Throughput Pattern | Copilot Studio Fit | Microsoft Foundry Fit |
| --- | --- | --- | --- |
| **Departmental** | Moderate concurrency, business-hours traffic, and interactive response times | **Strong fit** for managed low-code agent experiences when environment quotas, Copilot Credit consumption, connectors, and flows meet the target | **Targeted fit** when the solution needs Azure model choice, networking, data services, or custom application control |
| **Enterprise** | Sustained or bursty regional traffic, tighter latency targets, and recovery objectives | **Strong fit with capacity planning.** Load-test the complete agent path, including knowledge, connectors, tools, and flows | **Strong fit for custom applications.** Select model deployments and regional quotas, then own application scaling, telemetry, fallback, and recovery |
| **High-scale / latency-sensitive** | High sustained throughput, strict tail-latency targets, or dedicated capacity requirements | **Validate carefully.** Product and environment quotas, tool latency, and throttling determine fit; makers do not directly control the underlying model deployment capacity | **Preferred when dedicated model throughput or custom scaling is required.** Use the appropriate PAYG quota or PTU deployment, design regional recovery, and host custom code on Azure Container Apps or AKS. Apply the [Hosted Agent constraint card]({{ '/docs/technologies#the-hosted-agent-constraint-card' | relative_url }}) before selecting Hosted Agents |

**Key Limits to Watch:**

* **Copilot Studio:** Validate current product and environment quotas, Copilot Credit consumption, connector limits, tool latency, and throttling behavior for the complete experience.
* **Microsoft Foundry:** Model token and request quotas are regional. Select PAYG or provisioned throughput from measured demand, then test fallback, recovery, and any application-host scaling limits.

**The Envelope:** Load tests must prove the quotas, scaling behavior, latency, and recovery controls of the selected platform.[^scale-paths]

---

## Evaluation Checklist

Before moving to the [Implementation Patterns]({{ '/docs/implementation-patterns' | relative_url }}), confirm you have scored the scenario:

**Lifecycle:**

* [ ] Technology status (GA/Preview/Deprecated) confirmed against [Quick Reference: Lifecycle Status]({{ '/docs/quick-reference' | relative_url }})?
* [ ] Go-live date checked against any active retirement deadlines?
* [ ] Publish targets validated for agent distribution?
* [ ] Governance, observability, and evaluation tooling identified?

**Architecture:**

* [ ] Complexity Level (Config vs. Engineering) identified?
* [ ] Data boundaries mapped?

**Resources:**

* [ ] Team capability (Maker vs. Dev vs. DS) aligned to tool?
* [ ] ALM/DevOps requirements defined?

**Governance:**

* [ ] Trust boundary defined (service-managed, connector-mediated, or customer-operated)?
* [ ] Action Safety Guardrails defined?

**Budget:**

* [ ] Cost model selected (License vs. Metered)?
* [ ] Estimated monthly spend band identified?

---

## Next Steps

**Feature comparison:**
→ [Feature Comparison]({{ '/docs/feature-comparison' | relative_url }})

**Visual guidance:**
→ [Visual Framework]({{ '/docs/visual-framework' | relative_url }})

**Real examples:**
→ [Scenarios]({{ '/docs/scenarios' | relative_url }})

**Architecture patterns:**
→ [Implementation Patterns]({{ '/docs/implementation-patterns' | relative_url }})

---

**Last Updated:** November 24, 2026

[^time-saas]: [Microsoft 365 Copilot overview](https://learn.microsoft.com/en-us/copilot/plan/copilot-overview) and [Declarative Agents for Microsoft 365 Copilot](https://learn.microsoft.com/en-us/plugins/overview-declarative-agent), Microsoft Learn.
[^time-managed]: [Copilot Studio overview](https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio) and [Azure Logic Apps overview](https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-overview), Microsoft Learn.
[^time-code]: [Microsoft Agent Framework overview](https://learn.microsoft.com/en-us/agent-framework/overview/), [M365 Agents SDK overview](https://learn.microsoft.com/en-us/microsoft-365/agents-sdk/agents-sdk-overview), [Microsoft Foundry overview](https://learn.microsoft.com/en-us/azure/foundry/what-is-foundry), [Azure Container Apps overview](https://learn.microsoft.com/en-us/azure/container-apps/overview), and [Azure Kubernetes Service overview](https://learn.microsoft.com/en-us/azure/aks/what-is-aks), Microsoft Learn.
[^complexity-paths]: [CAF AI agent adoption](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai-agents/executive-strategy), [Declarative Agents for Microsoft 365 Copilot](https://learn.microsoft.com/en-us/plugins/overview-declarative-agent), [Copilot Studio overview](https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio), [Logic Apps overview](https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-overview), [Power Automate overview](https://learn.microsoft.com/en-us/power-automate/getting-started), [Agent Framework overview](https://learn.microsoft.com/en-us/agent-framework/overview/), and [Foundry Agent Service overview](https://learn.microsoft.com/en-us/azure/foundry/agents/overview), Microsoft Learn.
[^skills-paths]: [Copilot Studio overview](https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio), [AI Builder overview](https://learn.microsoft.com/en-us/ai-builder/overview), [Agent Framework overview](https://learn.microsoft.com/en-us/agent-framework/overview/), [M365 Agents SDK overview](https://learn.microsoft.com/en-us/microsoft-365/agents-sdk/agents-sdk-overview), and [Microsoft Foundry overview](https://learn.microsoft.com/en-us/azure/foundry/what-is-foundry), Microsoft Learn.
[^budget-entitlement]: [Microsoft 365 Copilot plan comparison](https://learn.microsoft.com/en-us/copilot/plan/copilot-overview#compare-microsoft-365-copilot-licenses), [Copilot Studio billing and licensing](https://learn.microsoft.com/en-us/microsoft-copilot-studio/billing-licensing), and [Security Copilot inclusion in M365 E5](https://learn.microsoft.com/en-us/copilot/security/security-copilot-inclusion), Microsoft Learn.
[^budget-m365]: [Microsoft 365 Copilot enterprise pricing](https://www.microsoft.com/en-us/copilot/pricing/enterprise) and [Microsoft 365 E7 and Agent 365 availability and pricing](https://www.microsoft.com/en-us/copilot/blog/2026/03/09/powering-frontier-transformation-with-copilot-and-agents/), Microsoft.
[^budget-studio]: [Copilot Studio usage-based billing](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/billing-credit-overview), [billing and licensing](https://learn.microsoft.com/en-us/microsoft-copilot-studio/billing-licensing), and [Copilot Managed Runtime licensing FAQ](https://learn.microsoft.com/en-us/copilot/managed-runtime/admin/apps/licensing-faq), Microsoft Learn.
[^budget-foundry]: [Foundry Agent Service pricing](https://azure.microsoft.com/en-us/pricing/details/foundry-agent-service/), [Azure OpenAI in Foundry Models pricing](https://azure.microsoft.com/en-us/pricing/details/azure-openai/), [Azure SRE Agent pricing and billing](https://learn.microsoft.com/en-us/azure/sre-agent/pricing-billing), and [provisioned throughput for Foundry Models](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/provisioned-throughput), Microsoft.
[^budget-prepurchase]: [Microsoft Agent Prepurchase Plan](https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/agent-pre-purchase) and [AI Flex Plan overview](https://learn.microsoft.com/en-us/azure/cost-management-billing/benefits/flex-plan/flex-plan-overview), Microsoft Learn.
[^budget-prepurchase-order]: [Copilot Credit Prepurchase Plan](https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/copilot-credit-p3), [Microsoft Agent Prepurchase Plan](https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/agent-pre-purchase), and [GitHub organization Copilot billing](https://docs.github.com/en/copilot/concepts/billing-and-usage/organizations-and-enterprises/billing).
[^governance-paths]: [Data, privacy, and security for Microsoft 365 Copilot](https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy), [Microsoft Purview for Copilot Studio](https://learn.microsoft.com/en-us/purview/ai-copilot-studio), [Control transcript access and retention](https://learn.microsoft.com/en-us/microsoft-copilot-studio/admin-transcript-controls), [Foundry virtual networks](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/virtual-networks), [What is Microsoft Entra Agent ID](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id), [Microsoft Agent 365 overview](https://learn.microsoft.com/en-us/microsoft-agent-365/overview), and [Agent Governance Toolkit](https://github.com/microsoft/agent-governance-toolkit).
[^humanreview]: [Use your prompt in Power Automate](https://learn.microsoft.com/en-us/ai-builder/use-a-custom-prompt-in-flow), Microsoft Learn.
[^scale-paths]: [Copilot Studio quotas and limits](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-quotas), [Foundry Models quotas and limits](https://learn.microsoft.com/en-us/azure/foundry/foundry-models/quotas-limits), [Agent Service limits, quotas, and regions](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/limits-quotas-regions), [Azure Container Apps scaling](https://learn.microsoft.com/en-us/azure/container-apps/scale-app), and the [AKS baseline architecture](https://learn.microsoft.com/en-us/azure/architecture/reference-architectures/containers/aks/baseline-aks), Microsoft Learn.

**Next:** [Implementation Patterns]({{ '/docs/implementation-patterns' | relative_url }}) - Apply the scoring outcomes to pick execution patterns
