---
layout: default
title: Decision Framework
nav_order: 4
description: "Three-phase decision methodology for selecting Microsoft AI technologies"
---

<!-- markdownlint-disable-next-line MD025 -->
# Three-Phase Decision Methodology

{: .no_toc }

Use this document as your intake playbook. It keeps the decision anchored in business outcomes and user experience before you select technologies. It builds primarily on Microsoft's actively maintained [CAF AI adoption](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai/strategy) and [AI agent adoption](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai-agents/executive-strategy) guidance, plus [AI architecture design](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/ai-get-started) and Microsoft's [Responsible AI principles and approach](https://www.microsoft.com/en-us/ai/principles-and-approach). It also draws the intake scorecard from earlier [Business Envisioning](https://learn.microsoft.com/en-us/microsoft-cloud/dev/copilot/isv/business-envisioning) and [Capability Envisioning](https://learn.microsoft.com/en-us/microsoft-cloud/dev/copilot/isv/capability-envisioning) guidance (see the currency note in Phase 1) and references the [Copilot Extensibility Planning Guide](https://learn.microsoft.com/en-us/plugins/planning-guide) and [Microsoft 365 Copilot adoption guidance](https://learn.microsoft.com/en-us/copilot/adopt/enablement-resources) for organizational readiness.

**One rule governs every page that follows: never lead with a product.** Outcome first, then the use case, then the concept, then the analogy. And only then the name of a thing you can buy. Every question below is sequenced to make that discipline hard to skip.

{: .note }
> **See [Visual Framework]({{ '/docs/visual-framework' | relative_url }}) for workflow diagrams** that illustrate how to apply this framework as an intake process.

## The Intake Filter

{: .no_toc }

**Stop "Shiny Object Syndrome" before it starts.**

Most failed AI projects start with "I want to build an agent." Successful projects start with a problem. Use this filter as a gate: if you cannot answer these three questions, do not proceed to technology selection.

1.  **What business outcome am I trying to achieve?** (The precise ROI or problem solved). If the outcome is unclear, pause and rewrite the problem statement before picking any tool.
2.  **What user experience delivers that outcome?** (The Human Element). Prototype the interaction first. Does it actually need a chat bot, or just a smarter search bar?
3.  **Does a tool already exist?** (The Evolution Mentality).
    *   **Check existing tools first:** Can Microsoft 365 Copilot or a standard SaaS feature solve this with zero coding?
    *   **Evolve only when necessary:** Start rigid (SaaS). Move to configuration (Low-Code) only if the standard tool fails. Move to construction (Pro-Code) only if the configuration hits a wall. Do not start at "Custom Build" by default.

## Experience Framing (UX + Autonomy)

Before you select platforms, frame the **experience**. Microsoft's UX guidance for generative AI uses three primary labels: **Immersive**, **Assistive**, and **Embedded**.[^uxguidance] Those are the words that will appear in a Microsoft design review. They are also, frankly, a little abstract at 9am, so we hang our own analogy on them: **the Destination, the Companion, and the Feature**. The analogy is ours; the labels are Microsoft's.

*   **Immersive ("The Destination"):** "I go to the AI to do my work." The AI is the place. (A dedicated chat canvas.)
*   **Assistive ("The Companion"):** "The AI travels with me while I work." The AI rides shotgun. (A sidebar in the app you were already using.)
*   **Embedded ("The Feature"):** "The AI fixes one specific thing in my flow." The AI is a button. (A *Summarize* action on a support ticket.)

| Microsoft's label | Our analogy | When It Fits | Decision Implication |
| :--- | :--- | :--- | :--- |
| **Immersive** | The Destination | Deep, whole‑canvas work with a knowledge base | Likely needs a dedicated UI surface |
| **Assistive** | The Companion | In‑app help where users already work | Favor existing app surfaces and extensions |
| **Embedded** | The Feature | Lightweight, single‑entity interactions | Favor targeted UI entry points and narrow scope |

{: .warning }
> **Currency note:** the ISV UX guidance page carrying these labels was last updated 2024-09-26 (roughly 22 months old at the time of writing). The vocabulary is still the clearest Microsoft has published, but check for newer articulation before you quote it in a design doc.

Start by deciding **UI vs no‑UI**. If the experience is UI‑based, choose **chat‑first** vs **embedded-in-app**. If the experience is headless, define the **trigger model** (event, schedule, or system alert) and the **human‑approval points** up front.

UX guidance also emphasizes:

- **Human in control** (user remains the pilot)
- **Avoid anthropomorphizing** (set correct expectations)
- **Consider direct and indirect stakeholders**

**Autonomy decision:** Some agents are conversational and user‑initiated; others run headlessly on triggers or schedules. Decide how much autonomy is required and where humans must approve actions before selecting a platform.

## Storybook view: From vision to operating system

This framework tells a **story**: how a technical leader moves from a good idea to a governed, production-ready AI system.

1. **Envision:** Validate viability, desirability, and feasibility before you build, using the scorecard in Phase 1. [Business Envisioning](https://learn.microsoft.com/en-us/microsoft-cloud/dev/copilot/isv/business-envisioning)
2. **Choose the approach:** Apply **Capability Envisioning** to select *adopt/extend a Copilot*, *build a custom copilot*, or *build on Fabric*. [Capability Envisioning](https://learn.microsoft.com/en-us/microsoft-cloud/dev/copilot/isv/capability-envisioning)
3. **Adopt and govern:** Use CAF guidance to plan AI adoption, prepare the environment, and govern, secure, and manage workloads. [AI adoption](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai/strategy)
4. **Architect for production:** Start with CAF AI PaaS baselines and Azure Architecture Center AI guidance. [CAF AI architectures](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai/platform/architectures), [AI architecture design](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/ai-get-started)
5. **Build & run agents responsibly:** Align to CAF's three-branch AI agent adoption model (**Organizational readiness**, **Architecture and governance**, and **Operational standards**), the [Microsoft Agents Hub](https://learn.microsoft.com/en-us/agents/) journey (**Plan → Implement → Adopt → Manage → Improve**), and Microsoft's six Responsible AI principles: Fairness, Reliability & Safety, Privacy & Security, Inclusiveness, Transparency, and Accountability. [AI agent adoption](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai-agents/executive-strategy), [Responsible AI](https://aka.ms/RAI), [Responsible AI policies (CAF)](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai/responsible-ai-policies)

This storybook view complements the three phases below without replacing them.


## Table of contents

{: .no_toc .text-delta }

1. TOC
{:toc}

---

## Phase 1: Business Impact Assessment

**The Trade-off: Enthusiasm vs. Evidence.** Every AI idea arrives with a champion and a demo. Very few arrive with a business case, a user who wants it, and a data estate that can support it. This phase is the gate that asks for all three before anyone is allowed to say a product name out loud.

**The Analogy: The Three-Legged Stool.** **Viability** is whether the business case survives contact with a spreadsheet. **Desirability** is whether anyone actually wants it. **Feasibility** is whether you can build and run it. Saw off any one leg and the thing falls over, no matter how beautiful the other two are. A viable, feasible idea nobody wants is shelfware. A desirable, feasible idea with no ROI is a hobby. A viable, desirable idea your data cannot support is a demo that never ships.

If those three words feel familiar, they should. **They are not Microsoft's invention and they are older than AI.** Desirability, feasibility, and viability are the classic design-thinking lenses, and they have been used to triage product ideas for decades. That heritage is exactly why we build on them: they have already survived several technology cycles, which is more than can be said for most of the vocabulary in this field.

Microsoft's current articulation lives in the **Cloud Adoption Framework**, which scores AI and agent use cases on business impact, technical feasibility, and user desirability.[^aiagentadoption] That is the actively maintained guidance, it is written for enterprise teams, and it is where you should look for current vocabulary and the adoption sequence that follows this phase.

{: .note }
> **On BXT: we keep it, and here is the honest reason.** Microsoft's **Business-Experience-Technology (BXT)** framing maps one-to-one onto these three lenses: Business is viability, Experience is desirability, Technology is feasibility. Its source page is **ISV-scoped and has not been refreshed since September 2024**, and Microsoft's current CAF AI guidance does not reference it, so treat it as an antecedent rather than as live guidance.
>
> **It still earns its place, because the two are not competing.** CAF tells you *what to weigh and what to do next*; BXT is the only one of the two that hands you a **worked scorecard**: nine named subcomponents, a prioritization plot, four decision quadrants, and a monetization model. That operational detail has not been superseded, and nothing newer replaces it. Use CAF's vocabulary with your stakeholders and BXT's scorecard in the room. If a reader's organization already speaks BXT, they lose nothing by keeping it.

**This is where the Golden Rule is enforced.** The scorecard is the mechanism that makes "never lead with a product" operational: you cannot complete it by naming a platform. You have to argue the business case first. That is the entire point of the exercise, and it is why this stays a named phase rather than being folded into anything else.

### 1. Viability (Business)

{: .no_toc }

- ROI beyond general productivity gains?
- Quantifiable cost savings or revenue increase?
- Strategic alignment?
- TCO vs. benefit analysis?

### 2. Desirability (Experience)

{: .no_toc }

- Motivating reason to use over current alternative?
- Solves painful, frequent problem?
- Measurable adoption?
- Natural workflow fit?

### 3. Feasibility (Technology)

{: .no_toc }

- Current team skillsets?
- Hire/train/partner decisions?
- Data accessible & governable?
- Infrastructure and compliance ready?

### Strategic Fit & Prioritization: The Scorecard

{: .no_toc }

**This is the part that has no modern replacement, which is precisely why it is still here.** CAF tells you which three lenses to weigh; it does not hand you a way to rank twelve competing ideas on a Tuesday. Business Envisioning does, and nothing newer has superseded the mechanics:

- **Step 1, Strategic Fit Score (1 to 5):** name the business objective, the key results (OKRs), and the primary stakeholders. If you cannot name a stakeholder who will be measured on this, you do not have a use case. You have an interest.
- **Step 2, Score the nine subcomponents:**

| Lens | The three subcomponents |
| :--- | :--- |
| **Viability** (BXT: Business) | Executive strategy alignment · Business value · Change management timeframe |
| **Desirability** (BXT: Experience) | Key personas · Value proposition · Change resistance |
| **Feasibility** (BXT: Technology) | Implementation and operations risks · Sufficient safeguards · AI/LLM fit |

- **Step 3, Plot two metrics:** degree of *strategic business impact* against degree of *executional fit*.
- **Step 4, Read the quadrant you land in:** **Shelve**, **Research**, **Incubate**, or **Accelerate to MVP**.

The quadrant names matter more than they look. "Research" and "Incubate" are not polite ways of saying no. They are funded, time-boxed answers that keep a good idea alive without pretending it is ready. Most portfolios fail because they only have two verbs: *build* and *ignore*.

If you are building a product rather than an internal tool, the same source asks how you will monetize it: **Core**, **Extend**, or **Add-on**.

See [Business Envisioning](https://learn.microsoft.com/en-us/microsoft-cloud/dev/copilot/isv/business-envisioning) for the full scoring approach. Note the currency caveat above.

### Two Frameworks, Nine Identical Criteria

{: .no_toc }

**Here is the part worth pausing on.** Microsoft's Cloud Adoption Framework scores AI agent use cases with three lenses of its own, written years later, by a different team, for a different audience.[^aiagentadoption] Score each candidate 1 to 5:

| CAF lens | What it asks | The equivalent |
| :--- | :--- | :--- |
| **Business impact** | Executive strategy alignment, business value, change management timeframe | Viability: the same three subcomponents, near-verbatim |
| **Technical feasibility** | Implementation and operation risks, sufficient safeguards, technology fit | Feasibility: the same three subcomponents |
| **User desirability** | User pain points, solution acceptance, change readiness, stakeholder support | Desirability: restated for enterprise adoption |

Two Microsoft frameworks, built years apart for different audiences, converged on the same nine criteria. And both landed on lenses that design practice has used for decades. **That convergence is the useful signal.** It is why we are comfortable keeping the older scorecard: the thing being measured has proven stable even as the products, the vocabulary, and the documentation around it churned.

So do not run both. **Score once**, using whichever vocabulary your stakeholders already speak, and borrow the operational mechanics from whichever source has them.

The winning use case is rarely the flashiest one. It is the one with enough value, enough readiness, and enough user pull to survive contact with production.

### Decision Gate

{: .no_toc }

- If any dimension scores low -> Revisit use case, defer project, or move to "Shelve/Research/Incubate" quadrants
- If all dimensions score medium-high -> Proceed to Phase 2 (Technology Selection)

---

## Phase 2: Technology Groupings (Question 0 + Nine Critical Questions)

Apply these questions **sequentially** after passing the Phase 1 assessment. Each question creates **technology groupings** rather than jumping to specific recommendations. The groupings feed into Phase 3 for final selection.

{: .note }
> **Important:** These questions create buckets/categories. Final technology selection happens in **Phase 3** based on scenario-specific criteria (time-to-market, complexity, budget, etc.).

Use these gates to stay simple first. Start with a SaaS agent when it meets the requirement; step into low-code or pro-code only when the need is explicit. Frame every answer as a balance of speed, control, and shared responsibility (SaaS → PaaS → IaaS), and prefer interoperable standards (e.g., MCP) to reduce rework. Align this phase with the Cloud Adoption Framework AI strategy and AI agent adoption guidance to keep your governance, data strategy, and interoperability assumptions consistent across teams.[^aiagentadoption]

---

### Pre-Question: Do you need an agent at all?

{: .no_toc }

Before you choose approaches, confirm whether the problem truly requires an agent:

- **Structured, predictable work** → deterministic code or non‑generative AI
- **Static knowledge retrieval** → classic RAG without tool execution or multi‑step reasoning

Agents introduce nondeterminism, latency, and cost. Use them only when reasoning or tool orchestration is required. See [CAF: When should we use AI agents?](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai-agents/executive-strategy#2-when-should-we-use-ai-agents).[^whennotagents]

---

### Pre-Question: Capability Envisioning (Approach Selection)

{: .no_toc }

Before you work the questions below, select the **approach** that best fits the use case (historical corroboration from Microsoft's ISV envisioning lens, distinct from CAF's current build options):

- **Adopt or extend a Microsoft Copilot** (fast time-to-value, limited customization)
- **Build a custom copilot** (custom experience, multi-channel, advanced orchestration)
- **Build an application on Fabric** (data-heavy, analytics-centric apps with AI embedded)

These approaches are **not mutually exclusive**; many solutions blend them. Use the Capability Envisioning considerations (data, customization, development complexity, end-user, business value, risk/compliance) to pick the lead approach.[^capabilityenvisioning]

{: .warning }
> **Currency note.** Capability Envisioning was last updated **2025-01-16** and is written for **ISVs**. The *three approaches* remain a useful way to frame the choice, while CAF's current technical build split evaluates SaaS fit first and then routes custom builds across Copilot Studio, Microsoft Foundry, and Azure infrastructure.

---

### Question 0: Has Someone Already Built This?

{: .no_toc }

**The Trade-off: Ownership vs. Overhead.** Every agent you build is an agent you must instruct, ground, evaluate, patch, monitor, budget for, and eventually retire. Every agent you *adopt* is somebody else's on-call rotation. Even a prebuilt agent still needs a tenant owner and a governance review, yet it remains the cheapest way to start.

**This is the Ladder's first two rungs, and they are a gate.** [Microsoft AI Stack]({{ '/docs/ai-stack' | relative_url }}) walks the full escalation: *Use → Browse → Configure → Extend → Build declarative → Build custom engine*. Question 0 asks something narrower and harder: **can you say out loud why each rung below you failed?** Not "did we look." Teams always say they looked. Why did it fail. If you cannot answer that for rungs 1 and 2, you are not choosing to build; you are defaulting to it.

Microsoft's current extensibility and admin guidance reinforces that buy-before-build order: check built-in Microsoft and partner agents first, configure and extend existing Copilot experiences with your organization's knowledge and actions where they fit, and build a new agent only when out-of-the-box capabilities fall short.[^extensibilityoverview][^planningguide][^m365agentsadmin]

Read that progression in order and an escalation ladder falls out. **You must climb it one rung at a time, and you must be able to say out loud why each rung failed you.**

| Rung | The question you must answer "no" to before climbing | Effort |
| :--- | :--- | :--- |
| **1. Use** | Does the AI experience our people already have simply answer this? | Zero |
| **2. Browse** | Has Microsoft or a partner already shipped an agent for this business function? | Minutes |
| **3. Configure** | Can an admin enable and scope that agent without a developer? | Hours |
| **4. Extend** | Can we point an existing Copilot at our knowledge and our actions? | Days |
| **5. Build declarative** | Can instructions + knowledge + actions on Microsoft's model and orchestrator do it? | Days to weeks |
| **6. Build custom engine** | Do we genuinely need our own model, orchestration, and hosting? | Weeks to months |

**Microsoft ships more of rungs 1 to 3 than most architects realize.** CAF's own buy-before-build inventory names Microsoft 365 Copilot agents (**App Builder, Workflows, Researcher, Analyst, Surveys**), the **GitHub Copilot agent**, **Fabric data agents**, **Azure Copilot agents**, **Dynamics 365 agents**, and **Security Copilot agents** as SaaS options to evaluate *before* you commission a build.[^aiagentadoption] Walk that list before you write a design doc.

#### The other axis: who built it?

{: .no_toc }

Rung 2 begs a second question: *whose agent is this, and what does that imply for trust?* Microsoft's Agent Registry answers it with four publisher types, verbatim:[^agentregistry]

| Type | Microsoft's definition | What it implies for you |
| :--- | :--- | :--- |
| **Microsoft agents** | "Agents built and maintained by Microsoft." | Microsoft owns the lifecycle and the model behind it |
| **External partner-built agents** | "Agents built by trusted non-Microsoft developers and published for broader or public availability." | Your vendor-risk process applies, not just your SDLC |
| **Published by your org** | "Custom agents approved and published by your organization for broader use. These agents might be referred to as LOB (Line of Business) agents." | You own support, evaluation, and retirement |
| **Shared by creator** | "Agents created and shared by individual users or developers at your organization. These agents are commonly referred to as Shared agents." | The long tail: the part of the estate that grows while nobody is watching |

{: .warning }
> **Terminology hygiene:** Microsoft does **not** use "first-party/1P" or "third-party/3P" as documented terminology anywhere in this docset. The slang is common in hallway conversation; the four types above are what your admin center actually shows you. Use the real names in writing.

**The gate:** if you cannot name the rung you are on and articulate why the rung below it failed, you have not finished Question 0. Do not proceed to Question 1.

{: .tip }
> This question operationalizes the framework's order of operations: check whether an end-user copilot solves the problem for free before you design a solution. See [Capability Model]({{ '/docs/capability-model' | relative_url }}) for the capability groupings this ladder maps onto.

---

### Question 1: Which Bucket Is This? (Then, Where Does It Live?)

{: .no_toc }

**Start with who benefits, not where the pixels go.** The old instinct is to ask "will this be in Teams or on our website?" That question is answerable, which makes it feel like progress. But it quietly assumes there is a UI at all, and it tells you nothing about who is measured on the outcome.

So ask the bucket question first. The **3 AI Buckets** (*AI for You*, *AI as a Product or Feature*, and *AI for Your Codebase*) are defined in the [Capability Model]({{ '/docs/capability-model' | relative_url }}). Each one routes to a completely different cast of technologies, a different budget line, and a different owner. Pick the bucket, *then* narrow to where the experience lives inside it.

#### Bucket 1: AI for You (internal productivity)

{: .no_toc }

The beneficiary is your own workforce. The default surface is the one they already have.

- **Inside Microsoft 365 apps** (Copilot Chat, Teams, Word, Excel, Outlook) → Start with the free, included **Microsoft 365 Copilot Chat** surface for every eligible user, then graduate to the **Microsoft 365 Copilot** add-on when you need Graph-grounded answers and in-app copilots.[^copilotforall] Stay inside the Microsoft 365 trust boundary using built-in agents, Copilot Studio's Microsoft 365 channels, or Graph connectors.
- **Adjacent to those apps** → declarative agents that extend Copilot with your knowledge and actions, governed by the same tenant controls.

#### Bucket 2: AI as a Product or Feature (customers, or systems)

{: .no_toc }

The beneficiary is outside your org chart, or is another system entirely. Now the UX framing from earlier in this page does real work.

- **Custom or multi-channel** (web, mobile, SMS, email) → **M365 Agents SDK**, **Teams SDK** (for Teams-native collaboration), **Microsoft Foundry**, or **Azure Logic Apps** to reach every endpoint consistently. Pair Agent Framework or Foundry Hosted Agents with the AG-UI protocol when you need streaming UI, shared state, or human-in-the-loop approvals in bespoke web or mobile experiences.[^agui-overview] When users need a governed operational grid or workbench instead of chat, evaluate **Copilot Managed Runtime (CMR)** or **Power Apps Code Apps**.
- **API/headless** workloads → design for services that call the agent as a capability rather than a UI. There is no chat UX question here, yet headless workloads still require explicit data, identity, and safety answers in Questions 3, 4, 5, and 7.

#### Bucket 3: AI for Your Codebase (the developer loop)

{: .no_toc }

The beneficiary is the team that builds everything else. This bucket has its own ladder, and it climbs from "helps me type" all the way to "is a production agent in my Azure subscription."

1. **Assist in the editor.** GitHub Copilot in the IDE. Synchronous, human-driven, zero governance surface beyond your existing policies. Code completions and next-edit suggestions are not billed against AI credits.
2. **Delegate asynchronously.** The **Copilot cloud agent** takes an issue and returns a pull request while you do something else, running in **GitHub cloud sandboxes** (GA October 2026) or GitHub Actions on paid Copilot plans (not available on Copilot Free). This is the moment the developer loop becomes an *agent* story rather than an *autocomplete* story: work happens when you are not looking, and review becomes the control point.
3. **Codify the team's practice.** Custom agents are Markdown files with YAML frontmatter (`.github/agents/*.agent.md` for a repo; org- and enterprise-level equivalents in `.github`/`.github-private`), and **`AGENTS.md`** is GitHub's official agent instructions mechanism with a documented precedence order. Custom agents are GA for GitHub.com, the Copilot app, CLI, VS Code, and Visual Studio; **Public Preview** for JetBrains, Eclipse, and Xcode.
4. **Build on the harness.** The **Microsoft Copilot SDK 2.0** (formerly GitHub Copilot SDK, GA) embeds the Copilot agent engine programmatically with bindings for Node.js/TypeScript, Python, Go, .NET/C#, Java, and Rust. This is where a developer-loop experiment turns into a product.
5. **Host it as an enterprise agent.** **Microsoft Foundry Agent Service** supports Python and C# code on **Foundry Hosted Agents (GA)**, while **Microsoft Copilot SDK 2.0** apps in TypeScript, Go, Java, or Rust default to customer-operated hosting such as Azure Container Apps or AKS.

{: .warning }
> **Know this before you pick a language.** Microsoft Foundry **Hosted agents support Python and C# only.** If you build your Microsoft Copilot SDK agent in Go, Rust, Java, or TypeScript, it is **not directly supported** on Foundry Hosted Agents. You will host it on Azure Container Apps or AKS, or rewrite it. Choose the language at step 4 with step 5 already in mind. This is the single most expensive detail in the developer-loop journey.

{: .tip }
> Use the groupings from this question with the capability grouping mappings in [Microsoft AI Stack]({{ '/docs/ai-stack' | relative_url }}) and the examples in [Scenarios]({{ '/docs/scenarios' | relative_url }}).

---

### Question 2: The Spectrum of Control (Build Style)

{: .no_toc }

Instead of a binary choice (Low-Code vs. Pro-Code), map your need to the **Spectrum of Control**, keeping **authoring style** separate from **hosting responsibility**. Think of this like **"The Kitchen"**:

1.  **Dining Out (SaaS):** Order off the menu. Fast, high quality, zero prep. (Example: **Microsoft 365 Copilot**).
2.  **Meal Kit (Configuration-First / Managed PaaS):** You get the ingredients and the recipe, and the platform runs the kitchen. Faster than scratch, yet adjustable. (Examples: **Copilot Studio** for makers and fusion teams, or **Microsoft Foundry Prompt Agents** for developers who want SDK/CI/CD authoring without managing compute).
3.  **Scratch Cooking (Custom Code / Owned Runtime):** You buy raw ingredients and own the recipe, the orchestration, and (when self-hosted) the kitchen. Infinite possibility, and you do the dishes. (Examples: **Microsoft Agent Framework**, **M365 Agents SDK**, **Microsoft Copilot SDK**, hosted on **Foundry Hosted Agents** or your own containers).

*   **SaaS Layer:** Default here. Use built-in Copilot experiences or Declarative Agents with scoped knowledge and actions.
*   **Configuration-First Layer:** Use Copilot Studio for maker/fusion workflows and Power Platform governance, or Foundry Prompt Agents when developers want managed runtime execution with code-driven CI/CD.
*   **Custom Code Layer:** Use Agent Framework, Foundry Hosted/Ephemeral Agents, or M365 Agents SDK / Teams SDK only when you need custom orchestration, channel contracts, model ops, or private networking that configuration cannot meet.

{: .tip }
> For side-by-side capabilities, see the development approach matrices in [Quick Reference]({{ '/docs/quick-reference' | relative_url }}) and [Technologies]({{ '/docs/technologies' | relative_url }}).

Default to SaaS when it meets the need; reach for managed PaaS when you need extensibility; take on self-managed hosting only when infrastructure control is necessary. Favor MCP-friendly choices to keep integrations portable.

---

### Question 3: Data Grounding Pattern

{: .no_toc }

**Question 2 chose your kitchen. Question 3 stocks the pantry. And this is where most agent projects actually die.**

Nobody's post-mortem says "the orchestration framework was wrong." They say the agent confidently cited a policy document that was superseded eighteen months ago, or it answered a question the user was not cleared to ask. Grounding is not a feature you bolt on after the demo lands. It is the majority of the engineering.

CAF's warning is blunt and worth repeating until it stops being necessary: **agents synthesize information, they do not magically fix bad data.** If the estate is fragmented, stale, or over-permissioned, the agent inherits that mess. Then it puts a confident voice on it.

Start by separating four jobs people routinely conflate:

- **Grounding (RAG):** retrieve the right documents or work context *per request* under the caller's permissions ([Pattern 3]({{ '/docs/implementation-patterns#pattern-3-microsoft-365-knowledge-grounding' | relative_url }}) for M365 work context, [Pattern 10]({{ '/docs/implementation-patterns#pattern-10-foundry-iq-grounded-agent' | relative_url }}) for custom enterprise corpora).
- **Authoritative business records:** read and update live operational records under row-level security and deterministic business rules, rather than copying transactional tables into a stale search index ([Pattern 12]({{ '/docs/implementation-patterns#pattern-12-system-of-record-agents-on-dataverse' | relative_url }})).
- **Memory and state:** decide whether conversation history persists at all (Foundry Agent Service thread/conversation stores in Cosmos DB, Copilot Studio harness memory, or your own application store). Standard agent setup provisions customer-owned Azure Storage, Foundry IQ (Azure AI Search), and Cosmos DB containers for thread data.[^standardsetup]
- **Analytics:** query governed semantic models and trigger report actions without giving analytical agents raw write access to operational tables ([Pattern 7]({{ '/docs/implementation-patterns#pattern-7-translytical-agent-fabric--power-bi' | relative_url }})).

#### The grounding plane, by job to be done

{: .no_toc }

Choose by who owns the truth, not by the logo on the service. Exact API versions, quotas, and GA/Preview sub-component matrices live in [Technologies]({{ '/docs/technologies' | relative_url }}) and [Feature Comparison]({{ '/docs/feature-comparison' | relative_url }}).

| The job | Microsoft anchor | Where to go next |
| :--- | :--- | :--- |
| Search across curated documents and mixed enterprise corpora with query planning and ACL trimming | **Foundry IQ (Azure AI Search)** (`2026-10-01` GA REST; portal & MCP bridge Preview) | [Pattern 10]({{ '/docs/implementation-patterns#pattern-10-foundry-iq-grounded-agent' | relative_url }}) |
| Ground in Microsoft 365 files, mail, meetings, and work context | **Work IQ** (APIs GA; MCP `retrieve` spec Preview) and **Copilot Retrieval API** | [Pattern 3]({{ '/docs/implementation-patterns#pattern-3-microsoft-365-knowledge-grounding' | relative_url }}) |
| Read live operational business records and enforce governed writes | **Microsoft Dataverse** (table grounding, Business Apps in Work IQ / Ask API GA, Custom APIs, `/api/mcp` GA; managed Foundry OAuth passthrough Frontier) | [Pattern 12]({{ '/docs/implementation-patterns#pattern-12-system-of-record-agents-on-dataverse' | relative_url }}) |
| Keep vectors beside your custom operational relational or JSON data | **Azure Database for PostgreSQL** (pgvector), **Azure Cosmos DB** (vector/hybrid search), or **Azure SQL** (`VECTOR_SEARCH`) | [Feature Comparison]({{ '/docs/feature-comparison#data-grounding-technology-comparison' | relative_url }}) |
| Conversational analytics and semantic governance over the analytical estate | **Microsoft Fabric**: **Fabric Data Agents** (GA read-only), **Fabric IQ MCP** for Power BI (GA), **Fabric IQ** workload/ontology (Preview), **OneLake** | [Pattern 7]({{ '/docs/implementation-patterns#pattern-7-translytical-agent-fabric--power-bi' | relative_url }}) |
| Ground in the live external web | **Web IQ** (GA for paid Azure subscriptions; Commerce Private Preview) | [Technologies]({{ '/docs/technologies#web-iq--tech-heading-' | relative_url }}) |
| Low-latency cache, session state, and semantic caching | **Azure Managed Redis** (GA; replaces retiring Azure Cache for Redis) | [The Migration Calendar](#the-migration-calendar) |

#### Document the data contract

{: .no_toc }

Before selecting the platform, write these five answers down. If you cannot, you are not ready to choose a store:

- **Authoritative sources:** Which systems are *allowed* to ground answers, and which system owns writes?
- **Retrieval pattern:** Search, API, MCP tool, or a blend?
- **Permission model:** Does the agent inherit user permissions, or use service-level access? (These are not close to equivalent.)
- **Freshness requirement:** Is yesterday's index good enough, or does the agent need live data?
- **Audit trail:** Can you explain which source informed a given answer or action?

{: .tip }
> See [Implementation Patterns]({{ '/docs/implementation-patterns#pattern-3-microsoft-365-knowledge-grounding' | relative_url }}) for grounding blueprints (Patterns 3, 7, 10, and 12) and [Evaluation Criteria]({{ '/docs/evaluation-criteria#1-complexity-assessment-architectural-load' | relative_url }}) for scoring considerations.

---

### Question 4: Orchestration Complexity (The Coin)

{: .no_toc }

Use **"The Coin"** mental model (from the [Capability Model]({{ '/docs/capability-model' | relative_url }})) to decide whether the agent faces a human or runs in the background, then decide separately whether the job actually needs more than one agent. A scheduled deterministic workflow is not an invisible agent just because nobody is watching it.

**The Two Sides:**
*   **Side A (The Face):** Interactive agents that talk to humans (e.g., M365 Copilot, Copilot Studio). Optimized for latency and conversation context.
*   **Side B (The Force):** Invisible agents that monitor systems or triggers (e.g., Logic Apps agentic workflows, Foundry Agent Service, autonomous Copilot Studio triggers). Optimized for reliability and duration.

**The Advanced Scenario: Convergence**
The strongest architectures connect both sides. An **Invisible Agent** (Side B) might monitor a business queue for days. When it finds an exception, it wakes up an **Interactive Agent** (Side A) to ping the human owner with scoped context.
*   *Decision:* If you need both behaviors, do not choose between them. Use **Copilot Studio** as the "front office" (User Interaction) and **Foundry / Logic Apps / Dataverse Custom APIs** as the "back office" (Deep Work), connected via MCP, Activity, or A2A protocols.

**The Complexity Spectrum:**

Before you reach for agents at all, note that Azure Architecture Center frames this as a spectrum with three stops, not a binary:

| Stop | What it is | When it's right |
| :--- | :--- | :--- |
| **Direct model call** | A prompt in, a completion out. No tools, no loop. | Classification, extraction, summarization: anything with a single, bounded step |
| **Single agent with tools** | One reasoning loop that can call functions, search, and APIs | Microsoft's own note: *"often the right default for enterprise use cases"* |
| **Multi-agent orchestration** | Several agents with distinct roles, coordinating | Boundaries you cannot cross with one identity, one team, or one lifecycle |

**Orchestration Levels:**
*   **Single Agent (The Soloist):** One agent using tools. Good for simple Q&A and focused workflows.
*   **Multi-Agent (The Orchestra):** A central coordinator or stateful graph directs specialists. Good for complex tasks within one architecture ([Microsoft Agent Framework]({{ '/docs/implementation-patterns#pattern-5-multi-agent-workflows-with-microsoft-agent-framework' | relative_url }}), GA for .NET and Python; Go Public Preview).
*   **Connected Agents (The Mesh):** Independent agents across different teams or platforms discover and delegate to each other using open protocols (A2A).

**The default is a Soloist. And Microsoft says so too.** Do not start with an orchestra because the problem *sounds* complex. CAF's rule is blunt: begin with a single agent and test it. Reach for multiple agents only when one of three things is true: you cross a security or compliance boundary, separate teams own separate domains, or you already know the system will keep growing. Everything else starts single, because every handoff you add buys latency, cost, and a new way to fail. **Audition the soloist before you hire the orchestra.** Earn the second agent with evidence, not with a hunch.

{: .warning }
> **Status varies by direction, harness, version, and host.** Never assume GA travels across an arrow. In Copilot Studio, the **Microsoft Copilot harness** (formerly GitHub Copilot harness) and **Customer Conversation harness** are GA (announced Nov 2026; check live changelogs), while connected Foundry agents, inbound MCP/A2A publishing, and Standard-to-Microsoft-Copilot upgrade copies carry specific **Preview** boundaries. In Foundry, Prompt-agent inbound A2A v1.0 is GA (v0.3 Preview), whereas Hosted A2A carries single-turn limits and conflicting rollout guidance. Check the exact matrix in [Feature Comparison]({{ '/docs/feature-comparison' | relative_url }}) and [Technologies]({{ '/docs/technologies' | relative_url }}) before committing.

{: .note }
> The orchestration comparison tables in [Feature Comparison]({{ '/docs/feature-comparison' | relative_url }}) highlight the trade-offs.

---

### Question 5: Compliance & Trust Boundary

{: .no_toc }

Answer "Where does my data go, and who can act on it?" hop by hop before choosing a platform. No platform badge removes the need to verify every connector, registry telemetry feed, and inbound channel route.

- **Microsoft 365 boundary** - Prompts, responses, and Graph data remain inside Microsoft 365 compliance controls when using native M365 surfaces, though external connectors, web search, and third-party models change what crosses the line.
- **Power Platform & Dataverse boundary** - Copilot Studio and Dataverse enforce environment policies, row-level and field-level security, and configurable transcript controls, while inheriting the posture of every external connector called and requiring Purview PAYG to govern interactions published to non-Microsoft channels.[^transcriptcontrols]
- **Azure landing zone** - Microsoft Foundry and Foundry Agent Service adopt your subscription's network, identity, and policy controls (VNet egress GA on Hosted Agents; direct publishing to M365/Teams from private projects still uses a source-filtered public Activity route rather than Private Link).
- **Hybrid approaches** - Mix Declarative Agents, Dataverse Custom APIs, and Foundry specialists, or place Azure API Management in front of shared backend tools for centralized policy enforcement.

#### Identity: one agent, one identity

{: .no_toc }

**If you cannot attribute an action, you cannot govern it.** For twenty years we solved this for humans and then quietly gave service accounts a pass. Agents make that shortcut untenable. An agent acts on its own initiative, at machine speed, across systems a service account was never meant to touch. The shared credential left in a drawer was always a bad idea; it is now a bad idea that runs by itself, at three in the morning, faster than anyone reviews.

**Microsoft Entra Agent ID** is the product that supplies it. Note the word *product*, which is Microsoft's own: *"Microsoft Entra Agent ID is a product within Microsoft Entra that provides the platform for creating and managing agent identities and agent identity blueprints."* It is **generally available**, and Microsoft states plainly that *"Agent ID is available for all Microsoft Entra customers."*[^entraagentid] Design your agents assuming each one carries a distinct identity, because the platform now assumes it too.

**Then ask the second question, because the identity does not answer it.** Attribution and authorization are separate: the identity decides whose name appears in the log, and the authentication flow decides whose permissions fetch the data. Microsoft's own logging documentation observes that an agent *"can sign in with either user-delegated or app-only permissions"*, which is the seam worth naming, because an agent with its own identity may still be reaching your systems on a human's behalf. For interactive agents that is usually correct, since the agent cannot exceed the person using it. The pattern that deserves scrutiny is the one where **a single human's credentials end up serving every caller**, which is how a convenience becomes a privilege-escalation path nobody documented. Ask of every agent, and of every tool inside it, since these are configured separately: *whose permissions does this carry, and does one person's access serve everybody?*

#### Inventory: the board you watch

{: .no_toc }

An identity per agent is only useful if something is counting the agents. **Agent 365** (**GA 2026-05-01**, per-user licensing, included in Microsoft 365 E7) supplies that layer, with the **Agent Registry** as the roll call. It is the same registry whose four publisher types you met in Question 0.[^agent365] Microsoft's guidance is that E5 *"works best… as a pre-requisite."*

#### Govern by risk, not by checklist

{: .no_toc }

**Here is the sharpest sentence Microsoft has published on agent governance:**

> *"A single governance checklist applied to every agent fails in both directions. It over-governs simple agents… It under-governs complex agents…"*[^governrisk]

That failure mode is worth sitting with, because most organizations pick one and suffer. Over-govern, and your meeting-summarizer needs a change advisory board, so nobody builds anything. Under-govern, and the agent with write access to your ERP gets the same review as the meeting summarizer.

Microsoft's sorting rule is the **assist-to-execute line**, quoted in full because the wording does real work:

> *"The clearest risk signal is the assist-to-execute line. An agent that drafts a paragraph, suggests an answer, or summarizes a document **assists** a person who stays in the loop and owns the outcome. An agent that updates a customer record, submits a ticket, or moves money **executes** a change in a system of record."*[^governrisk]

Sort your estate into tiers on that basis:

| Tier | Scope (Microsoft's words) | Required controls |
| :--- | :--- | :--- |
| **Tier 1: Low risk**<br>Individual productivity agents | "assist one person or a small team with everyday work, such as summarizing, drafting, and searching" | Named owner; basic monitoring of usage and errors; standard release checklist; self-service deployment within published guardrails |
| **Tier 2: Medium risk**<br>Expert-knowledge and internal service agents | "answer domain questions or run internal services where a wrong answer can mislead people or disrupt operations" | Named owner **plus** a domain-expert validator; knowledge-quality monitoring; formal release gate; accuracy tracking and feedback loops |
| **Tier 3: High risk**<br>Business-critical agents | Agents whose failure damages the business directly | The heaviest controls in your organization; treat as you would a change to a system of record |

Microsoft's closing instruction is the one to put on the wall: **"Sort every agent by what it does, not by how impressive it looks."**

#### Shadow AI: the trust boundary you didn't draw

{: .no_toc }

**Every boundary discussed above assumes your organization drew it. Here is the one your users draw for you.**

**The Analogy: The Unlocked Side Door.** You can spend a fortune on the lobby turnstiles, the badge readers, and the visitor log. None of it matters if someone props open the loading-bay door because it's a shorter walk to the car park. Autonomous AI agents that an employee installs on a laptop are that door: capable, unbadged, unlogged, and inside.

This is no longer hypothetical, and Microsoft is no longer treating it as such. It now ships **detection and blocking** for unsanctioned local AI agents:

- **Microsoft 365 admin center, Shadow AI** (**Frontier / public preview**). Requires **E5**, Intune enrollment, Frontier opt-in, and Global Secure Access for traffic metadata. **OpenClaw** is currently the only agent with **both detection *and* blocking** available; blocking creates an Intune policy named **`A365 - Block OpenClaw`**.
- **Microsoft Intune** ships a **"Local AI Agent Baseline - OpenClaw"** security baseline, collects device properties that discover *"local AI agents, like OpenClaw,"* and has in-development work to mark devices noncompliant when prohibited AI agents are found.
- **Microsoft Defender for Endpoint** local AI agent discovery (**Preview**) enumerates a category it calls *"Claw-based agents: OpenClaw, Clawpilot, QClaw, Claw/Nanobot,"* alongside **AI agent runtime protection**.
- **Detection only, no blocking today:** ChatGPT Desktop, Ollama Desktop, Poe Desktop, Claw/ZeroClaw, OpenCode, Claude Desktop.

Two operational facts to design around: Intune policy propagation takes **15 minutes to 8 hours**, and **blocking applies only to managed Windows devices enrolled in Intune**. An unmanaged laptop is outside every control on this list.

**Treat this as a decision input, not an afterthought.** If your people can install an autonomous local agent on a device that touches corporate data, that is a trust-boundary question, and you must answer it *before* you architect anything, because it changes what "inside the boundary" means. The uncomfortable version of the question: *would I know?*

{: .note }
> Detailed matrices for network isolation, identity, and governance live in [Technologies]({{ '/docs/technologies#network-isolation-decision-matrix' | relative_url }}) and [Evaluation Criteria]({{ '/docs/evaluation-criteria#5-governance--compliance-the-security-perimeter' | relative_url }}).

---

### Question 6: Scale and Cost Requirements

{: .no_toc }

**The Analogy: The Three Meters.** An old house has one electricity bill. A converted house has three: gas, electric, and water, each with its own meter, its own supplier, and its own way of surprising you. An AI estate is a converted house. The architect who tracks only Azure tokens will be genuinely astonished by the invoice.

**Meter 1: Copilot Credits (the Microsoft 365 & Power Platform side).** Pay-as-you-go at **$0.01 per credit**. This is what metered agent usage draws down for Copilot Chat, Cowork, and Copilot Studio scenarios. **One detail that catches pilots:** on Copilot Studio's **Microsoft Copilot harness** (formerly GitHub Copilot harness), billing covers *"using, building, testing, and evaluating agents"*, and M365 Copilot seat licenses do not waive that consumption. Budget the experiment, not just the deployment.

**Meter 2: GitHub AI Credits (the developer side).** Also **1 credit = $0.01** (replacing legacy PRUs on June 1, 2026, with legacy annual Pro/Pro+ subscriptions retaining PRUs until expiration). Copilot **Business** includes **1,900 pooled credits per assigned user per month**; **Enterprise** includes **3,900**. Code completions and next-edit suggestions are not billed against credits, and the promotional uplift **ended September 1, 2026**. Note that GitHub Agentic Autofix bills separately from a dedicated **Code Security AI Credits** budget plus Actions minutes.

**Meter 3: Azure, Fabric, and Dataverse (the platform side).** Pay-per-token by default in Foundry, **Provisioned Throughput Units (PTU)** for predictable latency, **Azure Agent Units (AAUs)** for prebuilt Azure agents such as Azure SRE Agent (4 AAUs/agent-hour until deleted), **Fabric Capacity Units (CUs)** for analytics, and **Dataverse capacity** when operational tables and transcripts scale.

Then model the shape of the demand:

- **Predictable spend** - Free (included) Copilot Chat for baseline pilots, Microsoft 365 Copilot / E7 per-user licensing when you need Graph grounding and in-app copilots, or Copilot Studio prepaid capacity packs for governed makers.
- **Variable spend with guardrails** - Microsoft Foundry pay-per-token, Copilot Studio PAYG metering, with spending policies, rate limits, and budget alerts to control spikes.
- **Custom throttling** - M365 Agents SDK or Agent Framework solutions where you own auto-scaling and rate limiting.
- **Local compute trade-off (Edge / On-Device)** - Foundry Local or Windows ML shifts cost from cloud tokens to local hardware, lifecycle management, and distribution; it moves the bill rather than erasing it.

#### Prepurchase: two vehicles, one queue

{: .no_toc }

Microsoft offers **two distinct prepurchase plans**, and people routinely mistake them for one:[^p3plan][^copilotcreditp3]

| | **Copilot Credit Pre-Purchase Plan** | **Microsoft Agent Prepurchase Plan** |
| :--- | :--- | :--- |
| Unit | **CCCU** (Copilot Credit CUs) | **ACU** (Agent CUs) |
| Covers | Eligible Copilot Credit usage | Select services across **Microsoft Foundry, Microsoft Copilot Studio, Copilot Cowork, Microsoft Fabric, and GitHub** |
| Value | 1 CCCU pays down US$1 of qualifying retail cost | 1 ACU pays down US$1 of qualifying retail cost, purchased at a tiered discount |

**The precedence chain: this is the part that changes your forecast.** Microsoft states the rule verbatim: *"Reservations always apply before prepurchase plans."* The full order:

1. Microsoft Foundry **PTU Reservations**
2. Microsoft **Fabric Capacity Reservations**
3. **Copilot Credit Prepurchase Plan**
4. **Microsoft Agent Prepurchase Plan:** *"Applied last to remaining AI usage across all platforms."*

**The principle to remember: narrow benefits burn before broad benefits.** Which means the broad plan is your safety net, not your first line of defense. Buy it to catch the spill, not to cover the core.

{: .warning }
> **Read the terms and the January 1, 2027 MCA-E cutoff before you commit.** Both plans are Azure Reservations with a **1-year term**, **auto-renew is ON by default**, and **all purchases are final**: no cancellation, exchange, split, or merge. Starting **January 1, 2027**, new purchases and renewals of both plans are restricted to EA and CSP customers, while **MCA-E** customers are directed to **AI Flex Plan**. See [Evaluation Criteria]({{ '/docs/evaluation-criteria#3-budget-assessment' | relative_url }}) for full wallet rules.

{: .note }
> See [Evaluation Criteria]({{ '/docs/evaluation-criteria#6-scale--performance-the-envelope' | relative_url }}) for capacity planning guidance and [Technologies]({{ '/docs/technologies' | relative_url }}) for service-specific quota references.

---

### Question 7: Can the Agent Take Destructive Actions?

{: .no_toc }

**Microsoft has a sharper name for what this question is really asking. It calls this the assist-to-execute line:**

> *"The clearest risk signal is the assist-to-execute line. An agent that drafts a paragraph, suggests an answer, or summarizes a document **assists** a person who stays in the loop and owns the outcome. An agent that updates a customer record, submits a ticket, or moves money **executes** a change in a system of record."*[^governrisk]

Everything below hangs off that one distinction. An agent that *assists* is wrong occasionally and a human catches it. An agent that *executes* is wrong occasionally and your finance team catches it, three weeks later, in a reconciliation. Same model, same prompt, completely different blast radius.

So ask the question plainly. *Does this thing change state in a system of record?* Let the answer set the guardrails:

- **Draft-only (assists)** - M365 Copilot keeps humans in control and logs activity automatically.[^m365admin]
- **Configurable execution (crosses the line under your control)** - Copilot Studio can call flows or APIs, so design approval steps and audit coverage explicitly.[^agentflows][^humanreview]
- **Autonomous execution (executes)** - Microsoft Foundry/Foundry Agent Service (tool calling, OpenTelemetry tracing) and M365 Agents SDK (custom guardrails) enable full automation, but only when you provide your own safety framework.[^aifoundrytrace][^agentssdk]

Pair this with the risk tiers in Question 5. They are the same idea viewed from the governance side rather than the design side. And keep Microsoft's instruction in view: **"Sort every agent by what it does, not by how impressive it looks."**

**One nuance worth knowing before you assume code execution equals danger.** Agents increasingly write and run code to do the things models do badly, such as exact arithmetic or assembling a file. That sounds like it should raise the risk tier, and often it does not, because the execution environment may have no way out. Copilot Studio's sandbox is the clearest current example: code running there cannot call an API, send mail, or write to a document library regardless of what it imports, and every external effect still has to travel through a configured tool. **The question is never "can it run code?" It is "what can the code reach?"** An agent that computes in an isolated sandbox and then calls one approved tool is easier to reason about than an agent that writes no code at all but holds a connector to your ERP.

{: .tip }
> Use the [Action Safety Guardrail Playbook]({{ '/docs/evaluation-criteria#the-action-safety-guardrail-playbook' | relative_url }}) for guardrail recipes and [Evaluation Criteria]({{ '/docs/evaluation-criteria#action-safety--content-safety' | relative_url }}) to score risk.

---

### Question 8: Team Skills & Ownership

{: .no_toc }

Select a platform your organization can build and sustain.

- **Makers / fusion teams** - Copilot Studio, AI Builder, Power Apps Plan Designer (AI-assisted architecture).[^copilotstudio][^aibuilderoverview]
- **Professional developers** - M365 Agents SDK, Microsoft Foundry, Agent Framework, Teams SDK, with full CI/CD ownership.[^declarativecomparison][^agentstoolkitoverview][^foundryoverview]
- **AI/ML engineers** - Microsoft Foundry and Azure Machine Learning for custom models and evaluations.[^aiarchitecture]
- **Integration architects** - Logic Apps, API Management, Power Automate for enterprise workflows and connector governance.[^logicappsoverview]

Also name the operating model across process, runtime, and exception ownership:

| Owner | Accountability |
| :--- | :--- |
| **Platform team** | Shared guardrails, identity, network, policy, observability, and approved patterns |
| **Workload & process owner** | Business outcome, domain data, write invariants, testing, and exception handling when the agent stops |
| **AI CoE** | Standards, reusable assets, intake process, skills development, and advisory review |

If nobody owns the agent after launch, you did not build a product. You created a liability with a chat interface.

{: .tip }
> The skills matrix in [Evaluation Criteria]({{ '/docs/evaluation-criteria#2-skills--resources-delivery-team' | relative_url }}) keeps the decision evidence-based.

---

### Question 9: Does the Agent Need to Initiate Actions?

{: .no_toc }

Separate three distinct patterns before picking a runtime: **user-started background work**, **event-triggered execution**, and **persistent agent identity**.

- **User-started background work** - M365 Copilot waits for a user prompt yet sustains multi-step delegated work via **Copilot Cowork (GA)** with human checkpoints. Microsoft 365 Declarative Agents remain user-prompt initiated.[^m365reactive]
- **Event-triggered execution** - Copilot Studio autonomous triggers (GA on Standard harness using maker credentials; **Public Preview** on Microsoft Copilot harness), **Azure Logic Apps** agentic workflows, **Microsoft Foundry Agent Service**, **Microsoft Agent Framework**, and **Dataverse** business events respond to schedules, webhooks, record changes, or system alerts.[^logicappstrigger][^agentservicega][^copilotstudioevent]
- **Persistent always-on identity** - **Copilot Autopilot** and **Copilot Studio Dedicated Agent Accounts** (**Frontier Preview**) carry independent agent accounts; check licensing and shared-memory isolation rules in [Technologies]({{ '/docs/technologies' | relative_url }}) before adopting them.

{: .tip }
> Use [Implementation Patterns]({{ '/docs/implementation-patterns' | relative_url }}) (Patterns 1, 4, 5, and 12) to blueprint event-driven and system-of-record designs.

---

## Timeless Principles for AI Architecture

These principles keep the framework durable as products rename or shift capabilities.

- **Standardize first:** Favor open or widely adopted extensibility standards (today that means MCP) to avoid reimplementing the same integrations.
- **Cloud-to-edge continuity:** Design so workloads can move between cloud, edge, and local runtime based on latency, data gravity, or cost, not vendor defaults.
- **Composability over monoliths:** Build small, specialized agents that can delegate or coordinate (A2A/connected agents) instead of a single brittle mega-agent.
- **Integrated security by design:** Pick platforms with identity, network boundary, content safety, and auditability built in; do not bolt them on later.
- **Unify the data estate:** Keep operational, analytical, and search data coherent to simplify grounding, evaluations, and governance.

---

[^uxguidance]: *Creating a dynamic UX: guidance for generative AI applications*, Microsoft Learn. Updated 2024-09-26 (currency-flagged). [https://learn.microsoft.com/en-us/microsoft-cloud/dev/copilot/isv/ux-guidance](https://learn.microsoft.com/en-us/microsoft-cloud/dev/copilot/isv/ux-guidance)
[^standardsetup]: *Built-in enterprise readiness with standard agent setup*, Microsoft Learn. [https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/standard-agent-setup](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/standard-agent-setup)
[^aiagentadoption]: *AI agent adoption (Cloud Adoption Framework)*, Microsoft Learn. Consolidated November 2026 into Organizational readiness, Architecture and governance, and Operational standards. [https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai-agents/executive-strategy](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai-agents/executive-strategy)
[^whennotagents]: *CAF: When should we use AI agents?*, Microsoft Learn. [https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai-agents/executive-strategy#2-when-should-we-use-ai-agents](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai-agents/executive-strategy#2-when-should-we-use-ai-agents)
[^transcriptcontrols]: *Control transcript access and retention*, Microsoft Learn. [https://learn.microsoft.com/en-us/microsoft-copilot-studio/admin-transcript-controls](https://learn.microsoft.com/en-us/microsoft-copilot-studio/admin-transcript-controls) · *Microsoft Purview for Copilot Studio*: [https://learn.microsoft.com/en-us/purview/ai-copilot-studio](https://learn.microsoft.com/en-us/purview/ai-copilot-studio)
[^m365admin]: *Microsoft 365 Admin agent*, Microsoft Learn. [https://learn.microsoft.com/en-us/copilot/manage/copilot-ai-admin-agent](https://learn.microsoft.com/en-us/copilot/manage/copilot-ai-admin-agent)
[^agentflows]: *Agent flows in Microsoft Copilot Studio FAQ*, Microsoft Learn. [https://learn.microsoft.com/en-us/microsoft-copilot-studio/flows-faqs](https://learn.microsoft.com/en-us/microsoft-copilot-studio/flows-faqs)
[^humanreview]: *Use your prompt in Power Automate*, Microsoft Learn. [https://learn.microsoft.com/en-us/ai-builder/use-a-custom-prompt-in-flow](https://learn.microsoft.com/en-us/ai-builder/use-a-custom-prompt-in-flow)
[^aifoundrytrace]: *Set up tracing in Microsoft Foundry*, Microsoft Learn. [https://learn.microsoft.com/en-us/azure/foundry/observability/how-to/trace-agent-setup](https://learn.microsoft.com/en-us/azure/foundry/observability/how-to/trace-agent-setup)
[^agentssdk]: *Create and deploy an agent with Microsoft 365 Agents SDK*, Microsoft Learn. [https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/create-deploy-agents-sdk](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/create-deploy-agents-sdk)
[^copilotstudio]: *Copilot Studio overview*, Microsoft Learn. [https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio](https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio)
[^aibuilderoverview]: *Overview of AI Builder*, Microsoft Learn. [https://learn.microsoft.com/en-us/ai-builder/overview](https://learn.microsoft.com/en-us/ai-builder/overview)
[^declarativecomparison]: *Choose the right plugin and agent development tools*, Microsoft Learn. [https://learn.microsoft.com/en-us/plugins/choose-plugin-development-tools](https://learn.microsoft.com/en-us/plugins/choose-plugin-development-tools)
[^agentstoolkitoverview]: *Microsoft 365 Agents Toolkit Overview*, Microsoft Learn. [https://learn.microsoft.com/en-us/previous-versions/microsoftteams/platform/toolkit/agents-toolkit-fundamentals](https://learn.microsoft.com/en-us/previous-versions/microsoftteams/platform/toolkit/agents-toolkit-fundamentals)
[^foundryoverview]: *What is Microsoft Foundry?*, Microsoft Learn. [https://learn.microsoft.com/en-us/azure/foundry/what-is-foundry](https://learn.microsoft.com/en-us/azure/foundry/what-is-foundry)
[^aiarchitecture]: *AI architecture design*, Microsoft Learn. [https://learn.microsoft.com/en-us/azure/architecture/ai-ml/ai-get-started](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/ai-get-started)
[^logicappsoverview]: *What is Azure Logic Apps?*, Microsoft Learn. [https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-overview](https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-overview)
[^m365reactive]: *Privacy and protections*, Microsoft Learn. [https://learn.microsoft.com/en-us/copilot/plan/privacy-and-protections](https://learn.microsoft.com/en-us/copilot/plan/privacy-and-protections)
[^logicappstrigger]: *Agentic workflows and the agent loop in Azure Logic Apps*, Microsoft Learn. Consumption is explicitly in preview; Standard carries no preview banner on the agent loop itself, while specific Standard capabilities are marked preview. [https://learn.microsoft.com/en-us/azure/logic-apps/agent-workflows-concepts](https://learn.microsoft.com/en-us/azure/logic-apps/agent-workflows-concepts)
[^cpsteams]: *Get started with Copilot Studio for Teams*, Microsoft Learn. Classic chatbot creation retirement and Teams-plan maker scope. [https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-get-started-teams](https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-get-started-teams)
[^agentservicega]: *What is Microsoft Foundry Agent Service?*, Microsoft Learn. [https://learn.microsoft.com/en-us/azure/foundry/agents/overview](https://learn.microsoft.com/en-us/azure/foundry/agents/overview)
[^copilotstudioevent]: *Add event triggers in Microsoft Copilot Studio*, Microsoft Learn. Standard autonomous triggers GA; Microsoft Copilot harness event triggers Preview. [https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-trigger-event](https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-trigger-event)
[^agui-overview]: *AG-UI integration with Agent Framework*, Microsoft Learn. [https://learn.microsoft.com/en-us/agent-framework/integrations/by-component/ui/ag-ui/](https://learn.microsoft.com/en-us/agent-framework/integrations/by-component/ui/ag-ui/)
[^copilotforall]: *Overview of Microsoft 365 Copilot Chat*, Microsoft Learn. [https://learn.microsoft.com/en-us/copilot/plan/copilot-overview](https://learn.microsoft.com/en-us/copilot/plan/copilot-overview)
[^copilot-licensing]: *Microsoft Copilot pricing for enterprise*, Microsoft. [https://www.microsoft.com/en-us/copilot/pricing/enterprise](https://www.microsoft.com/en-us/copilot/pricing/enterprise) · *What is Microsoft Copilot?*, Microsoft Learn. [https://learn.microsoft.com/en-us/copilot/plan/copilot-overview](https://learn.microsoft.com/en-us/copilot/plan/copilot-overview)
[^capabilityenvisioning]: *Choosing an approach with Capability Envisioning*, Microsoft Learn. Updated 2025-01-16 (currency-flagged); ISV-scoped. [https://learn.microsoft.com/en-us/microsoft-cloud/dev/copilot/isv/capability-envisioning](https://learn.microsoft.com/en-us/microsoft-cloud/dev/copilot/isv/capability-envisioning)
[^cafaiadoption]: *AI adoption (CAF)*, Microsoft Learn. [https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai/strategy](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai/strategy)
[^cafaiarch]: *CAF AI PaaS architectures*, Microsoft Learn. [https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai/platform/architectures](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai/platform/architectures)
[^raistandard]: *Microsoft Responsible AI*: principles and approach. [https://aka.ms/RAI](https://aka.ms/RAI) · *Responsible AI policies (CAF)*: [https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai/responsible-ai-policies](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai/responsible-ai-policies) · *Microsoft AI principles and approach*: [https://www.microsoft.com/en-us/ai/principles-and-approach](https://www.microsoft.com/en-us/ai/principles-and-approach)
[^m365adoption]: *Microsoft 365 Copilot adoption and enablement resources*, Microsoft Learn. [https://learn.microsoft.com/en-us/copilot/adopt/enablement-resources](https://learn.microsoft.com/en-us/copilot/adopt/enablement-resources)
[^p3plan]: *Optimize Microsoft Foundry and Copilot Credit costs with Microsoft Agent pre-purchase plan*, Microsoft Learn. [https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/agent-pre-purchase](https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/agent-pre-purchase)
[^copilotcreditp3]: *Copilot Credit Pre-Purchase Plan*, Microsoft Learn. [https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/copilot-credit-p3](https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/copilot-credit-p3)
[^extensibilityoverview]: *Microsoft 365 Copilot agents overview*, Microsoft Learn. [https://learn.microsoft.com/en-us/plugins/agents-overview](https://learn.microsoft.com/en-us/plugins/agents-overview)
[^planningguide]: *Plan your plugin and agent extensibility*, Microsoft Learn. [https://learn.microsoft.com/en-us/plugins/planning-guide](https://learn.microsoft.com/en-us/plugins/planning-guide)
[^m365agentsadmin]: *Microsoft 365 agents admin guide*, Microsoft Learn. [https://learn.microsoft.com/en-us/microsoft-agent-365/admin/manage-copilot-agents-integrated-apps](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/manage-copilot-agents-integrated-apps)
[^agentregistry]: *Agent Registry overview*, Microsoft Learn. [https://learn.microsoft.com/en-us/microsoft-agent-365/admin/agent-registry-overview](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/agent-registry-overview)
[^entraagentid]: *What is Microsoft Entra Agent ID?*, Microsoft Learn. [https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id) · *What's new in Microsoft Entra Agent ID*: [https://learn.microsoft.com/en-us/entra/agent-id/whats-new-agent-id](https://learn.microsoft.com/en-us/entra/agent-id/whats-new-agent-id)
[^agent365]: *Microsoft Agent 365 overview*, Microsoft Learn. GA 2026-05-01. [https://learn.microsoft.com/en-us/microsoft-agent-365/overview](https://learn.microsoft.com/en-us/microsoft-agent-365/overview)
[^governrisk]: *Govern agents by risk*, Microsoft Learn (Agentic Center of Excellence). [https://learn.microsoft.com/en-us/agents/center-of-excellence/govern-agents-risk](https://learn.microsoft.com/en-us/agents/center-of-excellence/govern-agents-risk)
[^foundryworkflowsretire]: *Build a workflow in Microsoft Foundry*, Microsoft Learn. Retirement notice (December 1, 2026) and migration paths. [https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/workflow](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/workflow)

## Phase 3: Scenario-Specific Selection

**Purpose:** Given the technology groupings from Phase 2, apply scenario-specific criteria to select the optimal tool for your specific requirements.

{: .note }
> **This phase answers: "Given my groupings, which specific technology should I choose?"**

**Apply these criteria in order:**

Phase 3 is about evidence: run short, time-boxed experiments to validate the simplest option that works. Compare SaaS vs low-/pro-code on time-to-market, fit, and governance before you commit.

### 1. Time to Market Urgency

{: .no_toc }

Think in experiment steps: start with the fastest viable option (often SaaS or managed PaaS), move to low-/pro-code when specific requirements demand it. Delivery speed depends on your team's skills and familiarity; learning curves can invert what looks fastest.

**Days (Immediate):**

- M365 Copilot (built-in agents, no setup)
- Copilot Studio templates (Declarative Agents)

**Weeks (Fast):**

- Copilot Studio (custom engine agents with low-code)
- Azure Logic Apps (visual designer + agentic workflows)
- M365 Agents SDK (with Teams SDK for Teams-only)

**Months (Custom):**

- Microsoft Foundry + custom development
- M365 Agents SDK + Agent Framework (complex orchestration)
- Foundry Agent Service (managed PaaS for enterprise-scale)

{: .note }
> **Cross-reference:** [Scenarios]({{ '/docs/scenarios' | relative_url }})

---

### 2. Managed vs. Self-Managed Preference

{: .no_toc }

Decide how much you want to own and what you're willing to trade: SaaS for speed/less to manage, PaaS (Foundry/Agent Service) for governed extensibility with minimal plumbing, self-managed only when full-stack control is necessary. An 80% fit that ships now can beat a perfect fit that arrives late; factor team skills and learning curves when you choose.

**Managed (SaaS/PaaS):**

- Microsoft 365 Copilot (fully managed)
- Copilot Studio (SaaS platform)
- Foundry Agent Service (managed agent runtime)

**Self-Managed (Infrastructure Control):**

- Microsoft Foundry (you manage compute, networking)
- M365 Agents SDK (you host and deploy)
- Azure Logic Apps (Standard plan, self-hosted integration runtime)

**Hybrid:**

- Copilot Studio with BYOK/BYOM (managed platform + your infrastructure)
- Microsoft Foundry + Foundry Agent Service (code-first + managed runtime)

Prefer platforms and connectors that support open/interoperable patterns (e.g., MCP) to reduce switching costs as products evolve.

{: .note }
> **Cross-reference:** [Feature Comparison]({{ '/docs/feature-comparison' | relative_url }}) - Deployment row

---

### 3. Complexity Level

{: .no_toc }

**Low Complexity (Simple Q&A, basic actions):**

- Copilot Studio Declarative Agents
- M365 Copilot with Graph Connectors
- AI Builder models (prebuilt document processing)

**Medium Complexity (Multi-step workflows, integrations):**

- Copilot Studio custom engine agents with BYOK/BYOM
- M365 Agents SDK with simple orchestration
- Azure Logic Apps agentic workflows

**High Complexity (Multi-agent, custom orchestration, advanced evals):**

- Microsoft Foundry + Foundry Agent Service
- M365 Agents SDK + Agent Framework (checkpointing, workflow orchestration)
- Custom solutions with Agent Framework

{: .note }
> **Cross-reference:** [Evaluation Criteria]({{ '/docs/evaluation-criteria' | relative_url }}) - Complexity table

---

### 4. Budget & Licensing Model

{: .no_toc }

**Predictable Per-User:**

- M365 Copilot ($30/user/month, paid yearly; Microsoft 365 apps are not included). Copilot Chat is included with eligible Microsoft 365 plans.[^copilot-licensing]

**Usage-Based (No upfront commitment):**

- Copilot Studio Pay-As-You-Go ($0.01/Copilot Credit)
- Microsoft Foundry (serverless, pay-per-token)

**Prepaid Capacity:**

- Copilot Studio prepaid packs (predictable high-volume)
- Microsoft Foundry provisioned throughput (PTU)

**Prepurchase (two distinct plans):**

- **Copilot Credit Pre-Purchase Plan:** CCCUs against eligible Copilot Credit usage[^copilotcreditp3]
- **Microsoft Agent Prepurchase Plan:** ACUs against select services across Microsoft Foundry, Copilot Studio, Microsoft Fabric, and GitHub[^p3plan]
- Tiered pricing with volume discounts; 1-year term; auto-renew ON by default; **all purchases final**
- Remember the precedence: *"Reservations always apply before prepurchase plans"* (see Question 6)

**Azure Consumption:**

- Microsoft Foundry (token-based pricing)
- Foundry Agent Service (compute + storage)
- Azure Logic Apps (execution-based)

{: .note }
> **Cross-reference:** [Evaluation Criteria]({{ '/docs/evaluation-criteria' | relative_url }}) - Budget Considerations

---

### 5. Integration Requirements

{: .no_toc }

**Need Enterprise Connectors (1,400+)?**

- **Azure Logic Apps** (cloud + on-premises, MCP server, agentic workflows)

**Need Power Platform Connectors (1,000+)?**

- **Copilot Studio** + **Power Automate** (Cloud Flows or Agent Flows)

**Need Document Processing?**

- **AI Builder** (Power Platform scenarios)
- **Azure Document Intelligence** (custom/advanced scenarios)

**Need Multi-Channel Deployment?**

- **M365 Agents SDK** (10+ channels: Web, Mobile, SMS, WhatsApp, Teams, M365 Copilot)
- **Copilot Studio** (M365 + custom channels)

{: .note }
> **Cross-reference:** [Implementation Patterns]({{ '/docs/implementation-patterns' | relative_url }}) - Pattern 4: Multi-Channel Custom Engine Agent

---

### 6. Orchestration-Specific Needs

{: .no_toc }

**Need Checkpointing (Long-running, human-in-loop)?**

- **Microsoft Agent Framework** (Executor/Edge workflows, built-in checkpointing)
- **Azure Logic Apps** (state management, workflow designer)

**Need Multi-Agent Collaboration?**

- **Foundry Agent Service** (Prompt inbound A2A v1.0 GA; v0.3 Preview; Hosted A2A single-turn constraints and conflicting rollout status; lightweight direct delegation, not deterministic workflow orchestration)
- **Copilot Studio.** **Microsoft Copilot harness** (formerly GitHub Copilot harness) and **Customer Conversation harness** are GA (check live changelogs for lagging Preview tags), while Standard-to-Microsoft-Copilot upgrade copy, inbound MCP/A2A publishing, and connected Foundry agents carry explicit **Preview** boundaries. Check [Technologies]({{ '/docs/technologies#copilot-studio--tech-heading-' | relative_url }}) for the exact harness matrix before committing.
- **Agent Framework** (GA for .NET and Python; Go Public Preview; Durable Task Extension GA; Handoff/Magentic/Workflow graph patterns)

**Need Workflow Automation + AI?**

- **Azure Logic Apps agentic workflows** (the **agent loop**; autonomous/conversational, MCP server)
- **Copilot Studio Agent Flows** (native flows in Studio)
- **Power Automate Cloud Flows** (1,000+ connectors, long-running)

{: .warning }
> **Status, stated precisely.** **Consumption** agentic workflows are **explicitly in preview**. Microsoft's banner reads *"Consumption agentic workflows capability is in preview and is subject to the Supplemental Terms of Use for Microsoft Azure Previews."* **Standard** carries **no preview banner on the agent loop itself**, though specific Standard capabilities (such as using an LLM API) *are* marked preview. Note the careful wording: no preview banner is not the same as a GA statement, and Microsoft has not made one here. Check the current status for the exact capability you need.[^logicappstrigger]

{: .note }
> **Cross-reference:** [Feature Comparison]({{ '/docs/feature-comparison' | relative_url }}) - Workflow Orchestration Platform Comparison

---

### 7. Operationalize & Govern (CAF + Responsible AI)

{: .no_toc }

Selection is only half the decision. Before you finalize, confirm you can **adopt, govern, and operate** the solution:

- **CAF AI adoption:** Plan for readiness and for governing, securing, and managing AI on the chosen platform.[^cafaiadoption]
- **Architecture baselines:** Start from proven AI architectures and design guides before custom designs.[^cafaiarch][^aiarchitecture]
- **Agent lifecycle:** Align to CAF's three-branch AI agent adoption model (**Organizational readiness**, **Architecture and governance**, and **Operational standards**) and the [Microsoft Agents Hub](https://learn.microsoft.com/en-us/agents/) journey (**Plan → Implement → Adopt → Manage → Improve**).[^aiagentadoption]
- **Responsible AI:** Validate the full lifecycle against Microsoft's six Responsible AI principles (Fairness, Reliability & Safety, Privacy & Security, Inclusiveness, Transparency, and Accountability) and your own CAF responsible AI policies.[^raistandard]
- **Change management:** If Microsoft 365 Copilot is part of the rollout, align to adoption and readiness guidance.[^m365adoption]

---

### Phase 3 Decision Output Template

{: .no_toc }

After applying all criteria, document your selection:

**Selected Technology:** [Your Choice]

**Rationale:**

- **Phase 2 Groupings:** [List groupings from 9 questions]
- **Time to Market:** [Days/Weeks/Months + why this matters]
- **Managed vs Self-Managed:** [Preference + reasoning]
- **Complexity Level:** [Low/Medium/High + specific requirements]
- **Budget Model:** [Per-user/Usage/Consumption + constraints]
- **Integration Needs:** [Key connectors/systems required]
- **Orchestration Requirements:** [Checkpointing/Multi-agent/Workflows]


**Architecture Pattern:** [Reference [Implementation Patterns]({{ '/docs/implementation-patterns' | relative_url }}) Patterns 1-12]

**Trade-offs Accepted:** [What you're giving up, reference [Evaluation Criteria]({{ '/docs/evaluation-criteria' | relative_url }})]

**Next Steps:** [Pilot, POC, or full deployment]

---

## Operational Follow-Through: Govern Continuously and Retire
{: #phase-4-operate-govern-continuously-and-retire }

The three selection phases get you into production. Governance is not a fourth selection gate; it is the nightly service that starts the day you ship. Treat the running estate the way an air traffic controller treats a sky full of planes: every agent on the board, named, owned, and watched.

- **One board, one control plane:** Keep every agent in a single inventory or registry. No shadow deployments.
- **One identity per agent:** Actions must be attributable. Bind each agent to a distinct identity and owner.
- **Watch for drift:** Behavior and risk change after launch. Monitor activity and red-team after major model or architecture changes.
- **Manage the meter:** Cap tokens, right-size models, and route deterministic steps to plain code.
- **Retire what went quiet:** Audit on a schedule and decommission dormant agents.

An agent you cannot see, attribute, or switch off is not in production. It is just at large.

---

## The Migration Calendar

**Nothing forces an architecture decision like a date.**

You can argue about the elegant option for two quarters. You cannot argue with a retirement notice. Every framework on this page helps you choose well, but the calendar is what makes you choose *at all*, and it is the most reliably ignored artifact in enterprise AI planning. Print it. Put the dates in the same place you keep certificate expiries, because that is exactly what they are.

**The Analogy: The Tide Table.** The tide is not negotiating with you. It is published, it is precise, and the only question is whether your boat is where it needs to be when the water moves.

| Date | What happens | Your move |
| :--- | :--- | :--- |
| ~~2025-11-10~~ *(passed)* | **GitHub App-based Copilot Extensions deprecated.** Client-side VS Code Copilot Extensions remain fully supported. | Migrate App-based extensions to **MCP servers** |
| ~~June 2026~~ *(passed)* | **Copilot Studio for Teams: classic chatbot creation retired.** Makers on a Teams plan redirect to the Copilot Studio web app; standalone subscriptions are unaffected. | Build in the Copilot Studio web app[^cpsteams] |
| ~~2026-07-30 / 07-31~~ *(passed)* | **GitHub Models retired** (July 30); **Restricted SharePoint Search** blocked new enablements (July 31). | Move inference to **Microsoft Foundry**; use **Restricted Content Discovery** in SharePoint |
| ~~2026-08-26 / 08-31~~ *(passed)* | **Assistants API** and **`azure-ai-inference`** retired (Aug 26); **GitHub Spark** workbench retired (Aug 31). | Migrate to **Foundry Agents v2 / Responses API** ([Pattern 11]({{ '/docs/implementation-patterns#pattern-11-responses-api-migration-assistants--agents' | relative_url }})); check Spark apps for retired `llm()` calls |
| ~~2026-09-01~~ *(passed)* | **GitHub AI Credits promotion ended.** Business returned to **1,900** and Enterprise to **3,900** pooled credits/assigned license/month. | Budget against standing pooled allowances, not promotional rates |
| ~~2026-10-14 / 10-15 / 10-23~~ *(passed)* | **On Your Data** and **stored completions** retired (Oct 14 to 15); new **Copilot Studio WhatsApp via ACS** connections ended (Oct 23). | Move retrieval to **Foundry IQ** ([Pattern 10]({{ '/docs/implementation-patterns#pattern-10-foundry-iq-grounded-agent' | relative_url }})); use supported channels |
| ~~2026-11-01 / 11-06~~ *(passed)* | Legacy **AI Builder credit** add-on renewals ended (Nov 1); legacy Foundry **`FabricTool`** deprecated (Nov 6). | Transition Power Platform AI capacity to **Copilot Credits**; move Foundry Fabric links to **`FabricIQPreviewTool` (Preview)** or direct MCP |
| **2026-12-01** *(urgent)* | **Microsoft Foundry Workflows (Preview) retires.** Visual designer and in-portal execution end. | Export YAML now; pick a migration path below |
| **2026-12-31** | Legacy Power Platform-backed **Copilot scheduled prompts** stop running. | Recreate as **Microsoft 365 scheduled tasks** |
| **2027-01-01 / 01-15 / 01-27 / 01-31** | **MCA-E** new purchases/renewals of Agent Prepurchase Plan and Copilot Credit P3 end (Jan 1); legacy **APIM `AIGateway` SKU** retires (Jan 15); preview **Model Router** versions retire (Jan 27); legacy **Fabric IQ ontology** experience retires (Jan 31). | Move MCA-E commitments to **AI Flex Plan**; migrate to standard APIM, GA Model Router, and current Fabric IQ |
| **2027-02 / 03-01** | **Power BI Q&A** retires (Feb 2027); **Teams agent file-permission manifest** updates become mandatory (Mar 1, 2027). | Move Q&A workloads to **Fabric Data Agents**; update Teams agent manifests |
| **2027-03-31** | **Classic Foundry Agents (v1)** retire, and **Azure Cache for Redis Enterprise and Enterprise Flash** retire (disabled 2027-04-01). | Migrate Classic Agents to **Foundry Agents v2 / Responses API**; move Redis to **Azure Managed Redis (GA)** |
| **2028-09-30** | **Azure Cache for Redis Basic, Standard, and Premium** retire (disabled 2028-10-01). | Move to **Azure Managed Redis (GA)** |

On orchestration SDKs: **AutoGen was archived on November 20, 2026** (an archival, not a hosted-service cutoff), while **Semantic Kernel** remains active with no announced sunset date. Both point forward to **Microsoft Agent Framework** (GA for .NET and Python; Public Preview for Go).

### The Foundry Workflows retirement, in Microsoft's words

{: .no_toc }

> *"Microsoft Foundry is retiring workflows on December 1, 2026. If you're looking to build new workflows, use Microsoft Agent Framework. To migrate existing workflows, see the Migration guide section of this article for all supported paths."*[^foundryworkflowsretire]

Three supported paths, and the right one depends on what you were actually using the visual designer *for*. That is a Question 4 answer, not a migration answer:

- **Microsoft Agent Framework:** the recommended path for code-first graphs (verify language-adapter and tool parity when importing exported YAML).
- **Azure Logic Apps:** the path that keeps a visual designer, aimed at business-process automation. Microsoft's term for the capability is **agentic workflows**, built around an **agent loop**. Mind the status before you commit a migration to it: Consumption agentic workflows are explicitly in preview, and Standard carries no preview banner on the agent loop itself while some Standard capabilities are still marked preview.[^logicappstrigger]
- **Agent-to-agent (A2A):** the lightweight path when all you needed was a handoff between agents.

One detail worth knowing before you panic: **exported YAML definitions can still run through the documented Hosted Agent route** where compatible, while the visual designer and in-portal execution end on December 1. The logic survives; the canvas does not.

---

**Next:** [Scenarios]({{ '/docs/scenarios' | relative_url }}) - Apply the framework to real-world use cases

---
