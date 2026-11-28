---
layout: default
title: Resources & Next Steps
nav_order: 14
description: Key takeaways and resources by role
---

# Resources & Next Steps
{: .no_toc }

**Everything on this page exists because the framework deliberately stopped short of it.**

The preceding pages taught you how to decide. They avoided version numbers, licensing tiers, and release dates on purpose. Those age badly, and a methodology built on them ages with them. This page is where the volatile material lives, organized so you can find the current truth when you need it.

Treat it as a reading list with a shelf life. Microsoft Learn stamps every page with a last-updated date; check it before a production decision, and assume anything here could have moved since you last looked.

## Table of contents
{: .no_toc .text-delta }

1. TOC
{:toc}

---

## Key Takeaways

1. **Start with user experience**: Where users interact drives technology choice
2. **Choose simplest tool that meets requirements**: Developers can use low-code or pro-code; makers limited to low-code; let complexity and time-to-market decide
3. **Match governance approach to your needs**: M365 tenant-integrated (ready to use, fast) vs Azure workload-tailored (precise control for specific requirements)
4. **Plan for scale**: Start simple, architect for growth
5. **Integration matters**: Technologies work together, not in isolation
6. **Prioritize governance**: Especially for Microsoft 365 Copilot extensions and custom agents; keep agent inventory current via Agent Registry/Agent 365
7. **Adopt staged security blueprints**: Use Microsoft Purview deployment models to secure agent data and interactions
8. **Think beyond agents**: Connectors, plugins, and extensibility matter
9. **Budget appropriately**: Understand per-user, consumption, and the **two distinct Azure prepurchase plans**: the Copilot Credit Pre-Purchase Plan (CCCUs) and the Microsoft Agent Prepurchase Plan (ACUs)
10. **Iterate and learn**: Start small, measure, expand
11. **Stay current**: Capabilities evolving rapidly, especially in preview
---

## Role-Based Next Steps

### For Architects & Technical Decision Makers
{: .no_toc }

1. Review this decision framework with stakeholders
2. Map your requirements to the nine decision questions
3. Identify pilot scenarios for chosen technologies
4. Plan proof of concept with clear success criteria
5. Consider governance and compliance early

**Key Resources:**

- [Microsoft Ignite November 2026 Book of News](https://news.microsoft.com/events/ignite/2026/book-of-news/)
- [What's new in Microsoft Foundry](https://learn.microsoft.com/en-us/azure/foundry/whats-new-foundry)
- [M365 Copilot Extensibility Overview](https://learn.microsoft.com/en-us/plugins/agents-overview)
- [Agent Registry overview (Microsoft Agent 365)](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/agent-registry-overview)
- [Secure and govern Microsoft 365 Copilot agents (Purview blueprint)](https://learn.microsoft.com/en-us/purview/deploymentmodels/depmod-sc-agents-deployment)
- [Microsoft Agents hub (Plan → Implement → Adopt → Manage → Improve)](https://learn.microsoft.com/en-us/agents/). Microsoft's own agent docset: archetype framework, adoption patterns, Center of Excellence, evaluation
- [Cloud Adoption Framework for AI](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai/)
- [CAF for AI agents](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai-agents/executive-strategy): consolidated November 2026 into **Organizational readiness**, **Architecture and governance**, and **Operational standards**
- [Well-Architected Framework: AI workloads](https://learn.microsoft.com/en-us/azure/well-architected/ai/). There is **no separate WAF service guide for agents**; CAF routes agent teams here
- [Baseline Microsoft Foundry Chat Reference Architecture](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/architecture/baseline-microsoft-foundry-chat)
- [Copilot Credit Pre-Purchase Plan (CCCUs)](https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/copilot-credit-p3) · [Microsoft Agent Prepurchase Plan (ACUs)](https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/agent-pre-purchase) · [AI Flex Plan (MCA-E starting Jan 1, 2027)](https://learn.microsoft.com/en-us/azure/cost-management-billing/benefits/flex-plan/flex-plan-overview)

---

### For Developers
{: .no_toc }

1. Explore the [Microsoft Foundry portal](https://ai.azure.com/?cid=learnDocs) and samples
2. Install M365 Agents SDK Toolkit in VS Code
3. Review Agent Framework documentation
4. Experiment with prompt engineering
5. Understand evaluation frameworks

**Key Resources:**

- [Microsoft Foundry quickstart](https://learn.microsoft.com/en-us/azure/foundry/quickstarts/get-started-code)
- [Microsoft Agent Framework documentation](https://learn.microsoft.com/en-us/agent-framework/overview/) · [Workflows](https://learn.microsoft.com/en-us/agent-framework/workflows/) · [Durable Task Extension (GA)](https://learn.microsoft.com/en-us/agent-framework/hosting/durable-extension)
- [M365 Agents Toolkit (VS Code)](https://marketplace.visualstudio.com/items?itemName=TeamsDevApp.ms-teams-vscode-extension)
- [Semantic Kernel documentation](https://learn.microsoft.com/en-us/semantic-kernel/overview/)
- [Agentic retrieval quickstart for Foundry IQ (Azure AI Search)](https://learn.microsoft.com/en-us/azure/search/search-get-started-agentic-retrieval)
- [Copilot Retrieval API (GA)](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/api/ai-services/retrieval/overview) · [Copilot Search API (Preview)](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/api/ai-services/search/overview)
- [Copy an agent to Copilot Studio](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/copy-agent-to-copilot-studio)
- [Microsoft Copilot SDK (formerly GitHub Copilot SDK, GA)](https://github.com/microsoft/copilot-sdk) · [Getting started](https://docs.github.com/en/copilot/how-tos/copilot-sdk/getting-started) · [Microsoft Agent Framework integration](https://docs.github.com/en/copilot/how-tos/copilot-sdk/integrations/microsoft-agent-framework)
- [Copilot Managed Runtime SDK (`@microsoft/cmr-cli`, `@microsoft/cmr-apps`)](https://learn.microsoft.com/en-us/microsoft-365/copilot-managed-runtime/developer/apps/) · [Power Apps Code Apps (GA)](https://learn.microsoft.com/en-us/power-apps/developer/code-apps/overview)
- [Microsoft Dataverse MCP Server](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-mcp) · [Dataverse Custom APIs](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-api)
- [Foundry hosted agents: language support](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/hosted-agents): *"Hosted agents support Python and C#."* Node.js/TypeScript, Go, Java, and Rust SDK agents default to customer-operated hosting (ACA/AKS)

---

### For Makers & Business Users
{: .no_toc }

1. Request Copilot Studio access from IT
2. Complete Copilot Studio learning paths
3. Identify high-value automation candidates
4. Start with templates and pre-built components
5. Collaborate with IT on governance

**Key Resources:**

- [What's new in Copilot Studio](https://learn.microsoft.com/en-us/microsoft-copilot-studio/whats-new#notable-changes)
- [Copilot Studio documentation](https://learn.microsoft.com/en-us/microsoft-copilot-studio/)
- [Copilot Studio learning paths](https://learn.microsoft.com/en-us/training/browse/?products=microsoft-copilot-studio)
- [Power Platform community](https://community.powerplatform.com/)
- [Copy an agent to Copilot Studio](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/copy-agent-to-copilot-studio) (Updated: 2026-01-26)

---

### For IT Admins
{: .no_toc }

1. Review M365 Copilot admin capabilities
2. Understand agent approval workflows
3. Configure Integrated Apps settings
4. Plan connector governance
5. Implement monitoring and usage tracking

**Key Resources:**

- [Security for Microsoft 365 Copilot](https://learn.microsoft.com/en-us/copilot/plan/security-microsoft-copilot)
- [M365 Copilot adoption and enablement](https://learn.microsoft.com/en-us/copilot/adopt/enablement-resources)
- [Integrated apps management](https://learn.microsoft.com/en-us/microsoft-365/admin/manage/test-and-deploy-microsoft-365-apps)
- [Copilot connectors administration](https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/deployment-overview)
- [Agent Registry overview (Microsoft Agent 365)](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/agent-registry-overview) · [Connected Platforms](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/connected-platforms)
- [Purview guidance for Copilot Studio](https://learn.microsoft.com/en-us/purview/ai-copilot-studio) · [Transcript controls](https://learn.microsoft.com/en-us/microsoft-copilot-studio/admin-transcript-controls)

---

## Official Microsoft Documentation

### Microsoft's Own Frameworks
{: .no_toc }

Read these before you read any product page. They are the maps; everything below is terrain.

- **Microsoft Agents hub**: [`learn.microsoft.com/en-us/agents/`](https://learn.microsoft.com/en-us/agents/)
  - Structured **Plan → Implement → Adopt → Manage → Improve**
  - [Agent archetype framework](https://learn.microsoft.com/en-us/agents/agent-archetypes/): categories, capabilities, components (the "3Cs")
  - [Agentic AI maturity model](https://learn.microsoft.com/en-us/agents/adoption-maturity-model/): five dimensions
  - [Six agentic transformation patterns](https://learn.microsoft.com/en-us/agents/adoption-patterns/)
  - [Agentic Center of Excellence](https://learn.microsoft.com/en-us/agents/center-of-excellence/) includes agent risk tiering and evaluation guidance

- **Cloud Adoption Framework**
  - [CAF for AI](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai/): Strategy → Plan → Ready → Govern → Secure → Manage
  - [CAF for AI agents](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai-agents/executive-strategy): consolidated November 2026 into **Organizational readiness**, **Architecture and governance**, and **Operational standards**

- **Well-Architected Framework**
  - [WAF AI workloads](https://learn.microsoft.com/en-us/azure/well-architected/ai/): application design, application platform, grounding data design, data platform, operations, MLOps/GenAIOps, testing and evaluation, responsible AI, personas
  - **Scope note:** there is **no separate WAF service guide for AI agents.** CAF explicitly routes agent teams to this AI workload guidance.

- **Azure Architecture Center**
  - [Baseline Microsoft Foundry Chat Reference Architecture](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/architecture/baseline-microsoft-foundry-chat)

- **Envisioning methodologies** *Currency flag: the methodologies hold; the product references inside them do not.*
  - [Business Envisioning / BXT](https://learn.microsoft.com/en-us/microsoft-cloud/dev/copilot/isv/business-envisioning) (ISV-scoped, Sept 2024)
  - [Capability Envisioning](https://learn.microsoft.com/en-us/microsoft-cloud/dev/copilot/isv/capability-envisioning) (Jan 2025)
  - [Copilot UX guidance](https://learn.microsoft.com/en-us/microsoft-cloud/dev/copilot/isv/ux-guidance) (Sept 2024; labels: Immersive, Assistive, Embedded)

### Core Platforms
{: .no_toc }

- **Microsoft 365 Copilot & Copilot Managed Runtime**
  - [Agents & plugins overview](https://learn.microsoft.com/en-us/plugins/agents-overview) · [Declarative agents](https://learn.microsoft.com/en-us/plugins/overview-declarative-agent) · [MCP and API plugins](https://learn.microsoft.com/en-us/plugins/overview-plugins)
  - [Adoption resources](https://adoption.microsoft.com/en-us/copilot/) · [Enablement resources](https://learn.microsoft.com/en-us/copilot/adopt/enablement-resources)
  - [Security posture](https://learn.microsoft.com/en-us/copilot/plan/security-microsoft-copilot) · [Privacy and data safeguards](https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy)
  - [User subscription & usage-based billing](https://learn.microsoft.com/en-us/copilot/plan/user-subscription-license-usage-based-billing) · [Copilot Credits overview](https://learn.microsoft.com/en-us/microsoft-365/copilot/usage-based-billing-overview-copilot-credits)
  - [Copilot Cowork overview (GA)](https://learn.microsoft.com/en-us/copilot/cowork/) · [Cowork admin governance](https://learn.microsoft.com/en-us/copilot/cowork/cowork-admin-governance)
  - [Copilot Managed Runtime overview (GA app hosting)](https://learn.microsoft.com/en-us/microsoft-365/copilot-managed-runtime/overview) · [CMR SDK & CLI](https://learn.microsoft.com/en-us/microsoft-365/copilot-managed-runtime/developer/apps/)
  - [Copilot Autopilot (Frontier Preview)](https://learn.microsoft.com/en-us/copilot/autopilot/overview) · [Microsoft Scout (Frontier Preview)](https://learn.microsoft.com/en-us/microsoft-scout/overview)
  - [Frontier Program enrollment](https://www.microsoft.com/en-us/microsoft-365-copilot/frontier-program)

- **Microsoft Foundry (Platform)**
  - [Portal (ai.azure.com)](https://ai.azure.com/?cid=learnDocs)
  - [Microsoft Foundry Models overview](https://learn.microsoft.com/en-us/azure/foundry/concepts/foundry-models-overview) · [Model lifecycle and retirements](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-retirements)
  - [Microsoft Foundry governance (formerly Control Plane)](https://learn.microsoft.com/en-us/azure/foundry/control-plane/overview)
  - [Foundry IQ (Azure AI Search)](https://learn.microsoft.com/en-us/azure/search/)

- **Microsoft Foundry Agent Service (Optional Managed Runtime)**
  - [What's new in Microsoft Foundry](https://learn.microsoft.com/en-us/azure/foundry/whats-new-foundry)
  - [Foundry Agent Service Overview](https://learn.microsoft.com/en-us/azure/foundry/agents/overview)
  - [Hosted agents concepts (GA: Python & C# only)](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/hosted-agents) · [Quotas and limits](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/limits-quotas-regions)
  - [Publish agents to M365 Copilot & Teams (GA)](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/publish-copilot) · [REST/VNet publish](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/publish-copilot-virtual-network)
  - [Foundry Microsoft Copilot harness (Public Preview)](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/use-tools-skills-copilot-harness)

- **Copilot Studio & Power Platform**
  - [What's new in Copilot Studio](https://learn.microsoft.com/en-us/microsoft-copilot-studio/whats-new#notable-changes)
  - [Harnesses overview (Standard, Microsoft Copilot [GA], Customer Conversation [GA])](https://learn.microsoft.com/en-us/microsoft-copilot-studio/harnesses-overview) · [Upgrade Standard to Microsoft Copilot harness (Preview copy)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/upgrade-to-microsoft-copilot-from-standard-harness)
  - [Dedicated Agent Accounts (Frontier Preview -> Dec 2026 Public Preview)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/authoring-agent-account)
  - [Computer Use (GA Standard)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/computer-use) · [Work IQ in Studio (GA, writes on by default)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/add-work-iq)
  - [Purview for Copilot Studio](https://learn.microsoft.com/en-us/purview/ai-copilot-studio) · [Transcript controls](https://learn.microsoft.com/en-us/microsoft-copilot-studio/admin-transcript-controls)
  - [Power Apps Code Apps (GA)](https://learn.microsoft.com/en-us/power-apps/developer/code-apps/overview) · [Copilot Studio Kit](https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/kit-overview)

- **Microsoft Agent 365 (GA)**
  - [Overview](https://learn.microsoft.com/en-us/microsoft-agent-365/overview) · [Agent Registry](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/agent-registry-overview) · [Connected Platforms](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/connected-platforms)
  - [Agent 365 SDK](https://learn.microsoft.com/en-us/microsoft-agent-365/developer/agent-365-sdk) · [Onboarding CLI](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/agent-365-onboarding-cli)

- **Microsoft Entra Agent ID (GA)**
  - [Microsoft Entra Agent ID docset](https://learn.microsoft.com/en-us/entra/agent-id/) · [What's new (GA)](https://learn.microsoft.com/en-us/entra/agent-id/whats-new-agent-id)

### SDKs & Frameworks
{: .no_toc }

- **Microsoft Agent 365 SDK**
  - [Microsoft Agent 365 SDK Overview](https://learn.microsoft.com/microsoft-agent-365/developer/agent-365-sdk)
  - [VS Code Toolkit](https://marketplace.visualstudio.com/items?itemName=TeamsDevApp.ms-teams-vscode-extension)
  - [Sample Gallery](https://github.com/microsoft/Agents)

- **Microsoft Agent Framework**
  - [Overview](https://learn.microsoft.com/en-us/agent-framework/overview/)
  - [Orchestration Patterns](https://learn.microsoft.com/en-us/agent-framework/workflows/orchestrations/)

- **Semantic Kernel** ⚠️ *Maintenance Mode*
  - [Documentation](https://learn.microsoft.com/en-us/semantic-kernel/overview/)
  - [GitHub Repository](https://github.com/microsoft/semantic-kernel)
  - [Migrate to Agent Framework](https://learn.microsoft.com/en-us/agent-framework/migration-guide/from-semantic-kernel/)

  {: .note }
  > Semantic Kernel is in maintenance mode (security patches only). For new projects, use Microsoft Agent Framework which provides enhanced multi-agent orchestration, stateful workflows, and production-grade capabilities.

- **LangChain Integration**
  - [Azure Integration Guide](https://learn.microsoft.com/en-us/azure/developer/python/get-started-app-chat-template)
  - [LangChain Documentation](https://docs.langchain.com/oss/python/integrations/providers/microsoft)

### Data & Grounding
{: .no_toc }

- **Microsoft Graph**
  - [Copilot Connectors](https://learn.microsoft.com/en-us/plugins/overview-copilot-connector)
  - [Graph API Reference](https://learn.microsoft.com/en-us/graph/overview)

- **Microsoft Dataverse**
  - [Dataverse MCP Server](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-mcp) · [MCP FAQ](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-mcp-faq) (`/api/mcp` GA 16 tools; `/api/mcp_preview` Preview; direct Foundry Agent Service OAuth passthrough Frontier)
  - [Business Applications in Work IQ](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/business-applications-work-iq) · [Dataverse Ask API (`/api/iq/v1.0/`, GA Nov 18, 2026)](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/ask)
  - [Dataverse Custom APIs](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-api) · [Dataverse table grounding in Copilot Studio](https://learn.microsoft.com/en-us/microsoft-copilot-studio/knowledge-add-dataverse)
  - [Link to Microsoft Fabric / Dataverse shortcuts](https://learn.microsoft.com/en-us/fabric/onelake/create-dataverse-shortcut) (note: shortcuts strip Dataverse RLS)

- **Foundry IQ (Azure AI Search)** *(renamed November 2026; `Microsoft.Search` and endpoints unchanged)*
  - [What's new in Foundry IQ (Azure AI Search)](https://learn.microsoft.com/en-us/azure/search/whats-new#november-2026)
  - [Agentic retrieval](https://learn.microsoft.com/en-us/azure/search/agentic-retrieval-overview): **`2026-10-01` REST data plane GA**; portal authoring, `RemoteTool` MCP bridge, & **Microsoft Retriever 1** (`2026-11-01-preview`) **Preview**
  - [RAG patterns](https://learn.microsoft.com/en-us/azure/search/retrieval-augmented-generation-overview) · [Reliability SLA](https://learn.microsoft.com/en-us/azure/reliability/reliability-ai-search)

- **AI-Capable Databases**
  - [Cosmos DB Vector Search](https://learn.microsoft.com/en-us/azure/cosmos-db/vector-search): flat/kNN, quantized flat, and DiskANN index types (no explicit GA date stated in docs)
  - [Azure Database for PostgreSQL: pgvector (GA)](https://learn.microsoft.com/en-us/azure/postgresql/extensions/how-to-use-pgvector) plus `azure_ai`
  - [`VECTOR_SEARCH` (T-SQL)](https://learn.microsoft.com/en-us/sql/t-sql/functions/vector-search-transact-sql): **Preview** on Azure SQL Database, SQL database in Fabric, and SQL Server 2025
  - [Azure Managed Redis](https://learn.microsoft.com/en-us/azure/redis/overview): **GA**, Entra-native (replaces retiring Azure Cache for Redis)

- **Microsoft Fabric**
  - [Fabric data agent (GA)](https://learn.microsoft.com/en-us/fabric/data-science/concept-data-agent) · [Published Data Agent MCP Server](https://learn.microsoft.com/en-us/fabric/data-science/data-agent-mcp-server)
  - [Fabric IQ (Preview workload/ontology)](https://learn.microsoft.com/en-us/fabric/iq/overview) · [Fabric IQ MCP Server for Power BI (GA)](https://learn.microsoft.com/en-us/fabric/iq/connectors/fabric-iq-mcp)
  - [Power BI Translytical Task Flows (GA)](https://learn.microsoft.com/en-us/power-bi/create-reports/translytical-task-flow-overview)

- **Foundry IQ**
  - [Foundry IQ overview](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/what-is-foundry-iq)
  - [Connect Foundry IQ to Foundry Agent Service](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/foundry-iq-connect)
  - [Foundry IQ FAQ](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/foundry-iq-faq)

- **Work IQ** (APIs **GA**; Business Applications **GA Nov 18**; Studio Microsoft Copilot harness **GA** with writes on by default; MCP `retrieve` Ignite GA vs. spec Public Preview)
  - [Work IQ API overview](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/work-iq/api-overview) · [Work IQ MCP overview](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/work-iq/mcp/overview)
  - [Work IQ in Copilot Studio](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/add-work-iq) · [Work IQ CLI](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/work-iq/cli)

- **Web IQ (GA for paid Azure subscriptions; Commerce Private Preview)**
  - [Web IQ pricing and availability](https://learn.microsoft.com/en-us/web-iq/resources/pricing)
  - [Announcing Microsoft Web IQ](https://blogs.bing.com/webiq/2026/6/announcing-microsoft-web-iq/)

- **Microsoft IQ (GA Nov 17, 2026 umbrella)**
  - [Microsoft IQ overview](https://learn.microsoft.com/en-us/microsoft-iq/)

### Local and Edge AI
{: .no_toc }

- **Foundry Local**
  - [Foundry Local overview](https://learn.microsoft.com/en-us/azure/foundry-local/what-is-foundry-local) · [CLI (Preview)](https://learn.microsoft.com/en-us/azure/foundry-local/reference/reference-cli) · [SDK](https://learn.microsoft.com/en-us/azure/foundry-local/reference/reference-sdk-current)
  - [Foundry Local on Azure Local](https://learn.microsoft.com/en-us/azure/azure-sovereign-clouds/private/foundry-local/overview) · [Agents and Tools with Foundry Local (GA; Agent Service Preview)](https://learn.microsoft.com/en-us/azure/azure-arc/agents-tools-foundry-local/whats-new)

- **Windows AI**
  - [Windows AI overview](https://learn.microsoft.com/en-us/windows/ai/) · [Windows ML / ONNX Runtime](https://learn.microsoft.com/en-us/windows/ai/windows-ml/)
  - [Windows 11 MXC (GA at Ignite Nov 17, 2026)](https://blogs.windows.com/windowsexperience/2026/11/17/microsoft-ignite-2026-building-windows-for-the-next-era-of-work/)

### Developer Plane (GitHub)
{: .no_toc }

- **Agents on GitHub**
  - [Copilot cloud agent & cloud sandboxes (GA Oct 28, 2026)](https://docs.github.com/en/copilot/concepts/agents/cloud-agent/about-cloud-agent)
  - [GitHub Agentic Workflows (`gh-aw`, GA Oct 28, 2026)](https://github.blog/changelog/2026-10-28-github-agentic-workflows-generally-available/) · [Agentic Autofix (GA Oct 15, 2026)](https://github.blog/changelog/2026-10-15-agentic-autofix-for-code-scanning-alerts-general-availability/)
  - [Enterprise AI governance and AI Controls](https://docs.github.com/en/copilot/get-started/enterprise-ai-governance)
  - [Custom agents](https://docs.github.com/en/copilot/concepts/agents/cloud-agent/about-custom-agents) and [`AGENTS.md` agent instructions](https://docs.github.com/en/copilot/concepts/prompting/response-customization)

- **Microsoft Copilot SDK 2.0 (GA, formerly GitHub Copilot SDK)**
  - [Repository (`microsoft/copilot-sdk`)](https://github.com/microsoft/copilot-sdk) · [Getting started](https://docs.github.com/en/copilot/how-tos/copilot-sdk/getting-started)
  - [Microsoft Agent Framework integration](https://docs.github.com/en/copilot/how-tos/copilot-sdk/integrations/microsoft-agent-framework) · [Azure managed identity setup](https://docs.github.com/en/copilot/how-tos/copilot-sdk/setup/azure-managed-identity)
  - **Hand-off limit:** [Foundry hosted agents support **Python and C# only**](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/hosted-agents). Node.js/TypeScript, Go, Java, and Rust SDK agents default to customer-operated hosting (ACA/AKS).

- **Billing**
  - [GitHub organization Copilot billing & AI Credits](https://docs.github.com/en/copilot/concepts/billing-and-usage/organizations-and-enterprises/billing)
  - [Azure SRE Agent pricing and billing](https://learn.microsoft.com/en-us/azure/sre-agent/pricing-billing): billed in **Azure Agent Units (AAUs)** (4 AAU/agent-hour always-on until deleted, plus active usage).

### Trust and Safety
{: .no_toc }

- **Responsible AI**
  - [Microsoft Responsible AI hub (`aka.ms/RAI`)](https://aka.ms/RAI)
  - [Microsoft AI principles and approach](https://www.microsoft.com/en-us/ai/principles-and-approach): six principles: **Fairness · Reliability & Safety · Privacy & Security · Inclusiveness · Transparency · Accountability**
  - [CAF: responsible AI policies](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai/responsible-ai-policies)

- **ASSERT**
  - [ASSERT repository](https://github.com/responsibleai/ASSERT)

- **Agent Governance Toolkit (MIT-licensed OSS)**
  - [Repository](https://github.com/microsoft/agent-governance-toolkit) · [Changelog](https://github.com/microsoft/agent-governance-toolkit/blob/main/CHANGELOG.md)
  - **Release note:** MIT OSS middleware using SemVer (`v4.1.0` latest formal GitHub release; commercial stage banners removed per issue #4373). Self-operated application middleware with no managed Azure SLA.

### Specialized Agents
{: .no_toc }

- **Microsoft Discovery**
  - [What is Microsoft Discovery?](https://learn.microsoft.com/en-us/azure/microsoft-discovery/overview-what-is-microsoft-discovery)
  - [Microsoft Discovery and the Microsoft Discovery app](https://learn.microsoft.com/en-us/azure/microsoft-discovery/concept-discovery-and-discovery-app)

- **Azure Content Understanding (GA)**
  - [Content Understanding documentation](https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/overview)
  - [What's new in Content Understanding](https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/whats-new)

- **Security & Contact Center**
  - [Security Copilot inclusion in M365 E5](https://learn.microsoft.com/en-us/copilot/security/security-copilot-inclusion)
  - [Microsoft Contact Center Intelligence (GA Nov 18, 2026)](https://www.microsoft.com/en-us/dynamics-365/blog/it-professional/2026/11/18/microsoft-contact-center-intelligence-now-generally-available-transform-customer-interactions/)

- **Lifecycle & Migration**
  - [Foundry Workflow retirement and role-based migration](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/workflow): **Retiring from Preview on December 1, 2026**
  - [Migrate from the Foundry (classic) portal](https://learn.microsoft.com/en-us/azure/foundry/how-to/navigate-from-classic) (Aug 26, 2026 Assistants & `azure-ai-inference` sunset; Mar 31, 2027 Classic Agents v1)
  - [Migrate to the new agents developer experience](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/migrate) & [Agent tool availability matrix](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/migrate#agent-tool-availability) *(Note: the legacy `aka.ms/agent/migrate/tool` shortlink returned HTTP 404 on Nov 23, 2026; use the official migration guide directly.)*
  - [Responses API how-to](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/responses)
  - [New Microsoft Foundry portal GA overview](https://learn.microsoft.com/en-us/azure/foundry/concepts/general-availability)
  - [Voice Live overview](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/voice-live)

- **Observability**
  - [Monitor AI agents with Application Insights](https://learn.microsoft.com/en-us/azure/azure-monitor/app/agents-view)
  - [Agent evaluation checklist](https://learn.microsoft.com/en-us/agents/agent-evaluation/evaluation-checklist)

---

## Communities & Learning

### Microsoft Tech Community
{: .no_toc }

- [Microsoft 365 Copilot Community](https://techcommunity.microsoft.com/category/Microsoft365Copilot)
- [Azure AI Services Community](https://techcommunity.microsoft.com/category/AzureAIServices)
- [Power Platform Community](https://community.powerplatform.com/)

### Learning Paths
{: .no_toc }

- [Microsoft 365 Copilot Extensibility Learning Path](https://learn.microsoft.com/training/paths/prepare-microsoft-365-copilot-extensibility/)
- [Build Copilot Extensions](https://learn.microsoft.com/training/paths/build-foundation-extend-microsoft-365-copilot/)
- [Azure AI Engineer Certification](https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-engineer/)
- [Develop AI Agents on Azure](https://learn.microsoft.com/en-us/training/paths/develop-ai-agents-azure/) - successor to the retired Semantic Kernel learning path, now taught with Agent Framework
- [Introduction to Semantic Kernel](https://learn.microsoft.com/en-us/semantic-kernel/overview/) - reference documentation for teams still running on Semantic Kernel

### GitHub Repositories & Packages
{: .no_toc }

- [M365 Agents SDK Samples](https://github.com/microsoft/Agents)
- [Microsoft Foundry samples](https://github.com/Azure-Samples/get-started-with-ai-agents)
- [Microsoft Copilot SDK](https://github.com/microsoft/copilot-sdk)
- [Semantic Kernel Samples](https://github.com/microsoft/semantic-kernel/tree/main/python/samples)
- [Microsoft Agent Framework documentation (Microsoft Learn)](https://learn.microsoft.com/en-us/agent-framework/overview/) · [Python package (`agent-framework`)](https://pypi.org/project/agent-framework/) · [.NET package (`Microsoft.Agents.AI`)](https://www.nuget.org/packages/Microsoft.Agents.AI) *(Note: the legacy `github.com/microsoft/agent-framework` URL returned HTTP 404 when checked on Nov 23, 2026.)*

---

## Stay Current

Microsoft's AI portfolio evolves rapidly. To stay informed:

1. **Follow Official Blogs & News:**
   - [Microsoft Ignite 2026 Book of News](https://news.microsoft.com/events/ignite/2026/book-of-news/)
   - [Microsoft 365 & Copilot Blog](https://www.microsoft.com/en-us/microsoft-365/blog/)
   - [Azure AI & Foundry Blog](https://azure.microsoft.com/en-us/blog/tag/ai/)
   - [Power Platform & Copilot Studio Blog](https://www.microsoft.com/en-us/power-platform/blog/)

2. **Monitor Product Updates:**
   - [Microsoft 365 Roadmap](https://www.microsoft.com/en-us/microsoft-365/roadmap)
   - [Azure Updates](https://azure.microsoft.com/en-us/updates/?category=ai-machine-learning)

3. **Join Events:**
   - [Microsoft Build](https://build.microsoft.com/)
   - [Microsoft Ignite](https://ignite.microsoft.com/)
   - Local user groups and meetups

4. **Re-Verify This Decision Framework:**
   - Product names and capabilities change frequently
   - Preview features may reach GA or be deprecated
   - New technologies are announced regularly
   - Re-research every 3-6 months for active projects

---

## Validating Information Currency
{: .no_toc }

Microsoft's AI platform evolves rapidly. Here's how to verify information before making production decisions:

### Check Documentation Dates

- **Microsoft Learn pages** display "Last Updated" dates at the top
- Prioritize articles updated within the last 90 days for fast-moving features
- Cross-reference multiple sources when dates are older than 6 months

### Understand Preview vs GA Status

- **Preview** features may have breaking API changes, limited SLAs, and regional availability
- **GA (General Availability)** features have production SLAs and broader support
- Preview features can GA without immediate documentation updates; verify against signed product-owner announcements and live portals

### Verify Portal vs Documentation Alignment

- Feature availability in [Microsoft Foundry portal (ai.azure.com)](https://ai.azure.com) or [Copilot Studio portal](https://copilotstudio.microsoft.com) may lead documentation
- Documentation may reference features in staged rollout (not yet in your tenant/region)
- Check "What's New" pages for the latest capabilities and rollout timelines

### Monitor Official Sources

- [Microsoft 365 Roadmap](https://www.microsoft.com/en-us/microsoft-365/roadmap) - Feature announcements and timelines
- [Azure Updates](https://azure.microsoft.com/en-us/updates/?category=ai-machine-learning) - AI service updates
- Product-specific "What's New" pages (linked in sections above)
- Microsoft Build and Ignite announcements for major releases

### When Information Conflicts

If you find conflicting information:
1. Prioritize portal/product behavior over documentation
2. Check the documentation "Last Updated" date
3. Verify the feature's Preview/GA status
4. Consult product-specific release notes
5. Test in a non-production environment

{: .important }
> **This framework was last validated: November 24, 2026 (post-Microsoft Ignite).** Technology selections should always be verified against current Microsoft Learn documentation, portal capabilities, and your organization's specific requirements before implementation.

---

{: .note-title }
> Framework Maintenance
>
> This decision framework represents a point-in-time snapshot of Microsoft's AI portfolio. For the methodology used to research and maintain this content, see the [Decision Framework](https://github.com/microsoft/Microsoft-AI-Decision-Framework/blob/main/docs/decision-framework.md) documentation.

---

**Next:** [Glossary]({{ '/docs/glossary' | relative_url }}) - Definitions that keep discussions precise across teams

---
