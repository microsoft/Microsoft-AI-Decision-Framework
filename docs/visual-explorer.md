---
layout: default
title: Decision Explorer
nav_order: 16
description: "Interactive decision tree explorer with pan, zoom, and branch isolation"
---

# Decision Explorer
{: .no_toc }

Interactive, zoomable decision trees for the AI Decision Framework.
{: .page-subtitle }

{: .note }
The Decision Explorer pairs every Mermaid diagram in the [Visual Framework]({{ '/docs/visual-framework' | relative_url }}) with an interactive graph canvas. Use it when you need to **interrogate** a decision path in a live architecture review rather than scroll past a static chart. The written documentation remains the source of truth; the explorer is the map, not the territory.

---

## Why an Explorer?

**The Trade-off: Scannability vs. Architectural Depth.** Small decision trees read cleanly on a static page, but end-to-end routing across harnesses, systems of record, billing wallets, and retirement horizons quickly outgrows a flat image. When an architect has to weigh four M365 intake rungs against four Foundry server patterns and five Dataverse integration surfaces, a static box diagram turns into an eye chart.

**What the interactive canvas adds:**

- **Pan and zoom**: Traverse multi-stage trees without losing context in workshops or design reviews.
- **Branch isolation**: Filter multi-branch graphs down to a single concern (interaction pattern, build approach, data grounding, vector databases, or deployment) while keeping the entry point anchored.
- **Non-hijacking detail panel**: Click any node to inspect its scoped maturity badge (`GA`, `Public Preview`, `Private Preview`, `Frontier`, or `Retiring`), architectural caveats, and verified documentation link before leaving the canvas.
- **Cross-flow deep links**: Jump straight from high-level gates in the Complete Decision Flow into specialized grounding, governance, budget, or lifecycle trees.
- **Minimap orientation**: Track your position across wide graphs at a glance.

---

## Available Decision Trees

All ten decision trees from the Visual Framework are live in the explorer with stable `?flow=` URL slugs for bookmarking and embedding:

| Tree | What It Covers | Interactive Link | Static Mirror |
|------|----------------|------------------|---------------|
| **1. Complete Decision Flow** | Buy-before-build gate, 4-rung M365 ladder, Foundry 4 server paths, Dataverse/IQ routing, and publication doors | [Open flow]({{ site.baseurl }}/explorer/?flow=complete-decision){:target="_blank"} | [Mermaid section]({{ '/docs/visual-framework#complete-decision-flow' | relative_url }}) |
| **2. Persona-Based Flow** | Role shortcut separating authoring surface from runtime ownership and billing wallets | [Open flow]({{ site.baseurl }}/explorer/?flow=persona){:target="_blank"} | [Mermaid section]({{ '/docs/visual-framework#persona-based-flow' | relative_url }}) |
| **3. Data Grounding Decision** | Authority-first routing across Dataverse, Work IQ, Foundry IQ, Fabric, and operational/vector databases | [Open flow]({{ site.baseurl }}/explorer/?flow=data-grounding){:target="_blank"} | [Mermaid section]({{ '/docs/visual-framework#data-grounding-decision' | relative_url }}) |
| **4. Complexity Assessment** | Four-tier architectural load rubric driven by write reversibility, runtime control, and readiness gates | [Open flow]({{ site.baseurl }}/explorer/?flow=complexity){:target="_blank"} | [Mermaid section]({{ '/docs/visual-framework#complexity-assessment-flow' | relative_url }}) |
| **5. Budget & Timeline** | Multi-wallet FinOps routing (USLs, Copilot Credits, GitHub AI Credits, Foundry PAYG/PTU, AAUs, SCUs) and Jan 2027 MCA-E gate | [Open flow]({{ site.baseurl }}/explorer/?flow=budget){:target="_blank"} | [Mermaid section]({{ '/docs/visual-framework#budget--timeline-tradeoffs' | relative_url }}) |
| **6. Governance & Compliance** | Agent 365, Entra Agent ID, Purview DSPM, Dataverse effective-principal RLS/CLS, and Foundry VNet isolation | [Open flow]({{ site.baseurl }}/explorer/?flow=governance){:target="_blank"} | [Mermaid section]({{ '/docs/visual-framework#governance--compliance-path' | relative_url }}) |
| **7. Multi-Agent Orchestration** | Single-agent intake filter, A2A v1.0, Studio sub-agents, Agent Framework 1.0, and Foundry Workflows retirement | [Open flow]({{ site.baseurl }}/explorer/?flow=multi-agent){:target="_blank"} | [Mermaid section]({{ '/docs/visual-framework#multi-agent-orchestration' | relative_url }}) |
| **8. Upgrade Paths** | One-way Studio harness copy gate, prompt BYOM, Responses API v2 migration, Agent Framework 1.0, and Managed Redis | [Open flow]({{ site.baseurl }}/explorer/?flow=upgrade){:target="_blank"} | [Mermaid section]({{ '/docs/visual-framework#upgrade-paths' | relative_url }}) |
| **9. Lifecycle Check** | Pre-flight maturity vs. horizon gate, PR #117 model retirement notice tiers (18/12/6-mo), and 2026-2028 sunsets | [Open flow]({{ site.baseurl }}/explorer/?flow=lifecycle){:target="_blank"} | [Mermaid section]({{ '/docs/visual-framework#lifecycle-check' | relative_url }}) |
| **10. IQ Layer Selection** | Domain selection across Microsoft IQ: Foundry IQ, Work IQ (incl. Business Apps), Fabric IQ, and Web IQ | [Open flow]({{ site.baseurl }}/explorer/?flow=iq-layer){:target="_blank"} | [Mermaid section]({{ '/docs/visual-framework#iq-layer-selection' | relative_url }}) |

---

## Launch the Explorer

<a href="{{ site.baseurl }}/explorer/" class="btn btn-primary fs-5 mb-4 mb-md-0 mr-2" target="_blank" rel="noopener noreferrer">
  Open Decision Explorer →
</a>

The standalone explorer opens in a new tab with all ten flow tabs across the top bar. Embedded views inside the Visual Framework omit the top flow switcher and provide an **Open full explorer** link in the toolbar.

---

## How to Use It

1. **Choose a tree** using the flow selector buttons in the top bar (standalone mode) or jump directly via a `?flow=` link.
2. **Scan the full graph**: Dagre lays out all branches top-to-bottom automatically and shows the validation date in the context bar.
3. **Isolate a branch**: Click a branch filter tag (such as `build approach` or `data grounding`) to focus on a single slice of a large tree, then click **All** to restore the full graph.
4. **Inspect before jumping**: Click any node to open the right-hand detail panel. Check the scoped status note (`Scope: ...`) so you never mistake a parent platform's GA label for a Preview sub-feature.
5. **Follow verified references**: Use the **Open documentation** or **Open linked decision flow** link inside the detail panel when you want the underlying contract.

---

## Pointer and Keyboard Controls

| Input | Action |
|-------|--------|
| **Click** (any node) | Open the node detail panel with scoped status, caveats, and links |
| **Click + drag** (canvas) | Pan across the decision tree |
| **Scroll wheel / trackpad pinch** | Zoom in and out (or use the `+`, `-`, and fit-view buttons at bottom-left) |
| **Tab** | Move keyboard focus across interactive toolbar controls and graph elements |

---

## Staying Connected

The explorer is a **navigation aid**, not a substitute for architectural reasoning. Recommendation and linkout nodes connect back to the framework and primary Microsoft Learn specifications, while the core reading sequence teaches the judgment behind every branch:

1. [Capability Model]({{ '/docs/capability-model' | relative_url }}): Define the behavior and authority boundary ("what")
2. [Microsoft AI Stack]({{ '/docs/ai-stack' | relative_url }}): Understand the shape of Microsoft's portfolio ("what exists")
3. [Decision Framework]({{ '/docs/decision-framework' | relative_url }}): Run the intake gate and nine questions ("how to choose")
4. [Evaluation Criteria]({{ '/docs/evaluation-criteria' | relative_url }}): Score complexity, wallets, governance, and scale ("how to measure")
5. **Decision Explorer** (you are here): Traverse the branches interactively ("which path")
6. [Technologies]({{ '/docs/technologies' | relative_url }}) & [Quick Reference]({{ '/docs/quick-reference' | relative_url }}): Verify exact specifications, quotas, and rate cards ("the details")

---

**You are at the end of the guided path.** The next productive step is not reading another overview; it is running a real workload through these gates and noting where your identity, data, or FinOps constraints push back.

**Last Validated:** November 24, 2026

---
