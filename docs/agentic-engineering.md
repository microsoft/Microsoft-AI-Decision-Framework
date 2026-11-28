---
layout: default
title: Agentic Engineering
nav_order: 13
description: "Vibe coding, vibe engineering, and agentic engineering: the vocabulary engineering teams are already using, what actually separates the practices, and why verification became the discipline that matters."
---

# Agentic Engineering
{: .no_toc }

**The field has been arguing about what to call AI-assisted software delivery, and the argument produced three terms your engineers already use.**
{: .page-subtitle }

---

## Table of contents
{: .no_toc .text-delta }

1. TOC
{:toc}

---

## Why this page exists

If you lead engineers, you have heard these words in interviews, conference talks, and your own channels. They are not interchangeable, the differences carry real consequences, and the vocabulary is the fastest route to a precise conversation about a subject that otherwise dissolves into opinion and anecdote.

This is a companion to the [Microsoft AI Stack]({{ '/docs/ai-stack' | relative_url }}), which covers *what Microsoft ships* for the developer loop. This page covers *how the practice itself is changing*, which is a different question with a different answer.

## The three terms

**Vibe coding** came first, coined by Andrej Karpathy, and it was precise before it escaped. You give in to the vibes and forget the code exists; you stop reading the diffs; the code grows beyond your comprehension. It was explicitly scoped to throwaway weekend projects and was never offered as a methodology. It became an accusation only after people started applying it to production systems, which is not what its author proposed. Used correctly, it names a legitimate mode: exploratory, disposable, and honest about being both.

**Vibe engineering** was proposed by [Simon Willison](https://simonwillison.net/2025/Oct/7/vibe-engineering/) as its deliberate antonym: the same agents directed by experienced engineers applying *more* rigor rather than less. The term did real work by naming the opposite, and you will still hear it. When someone on your team says it, they mean the disciplined practice.

**Agentic engineering** is the term we standardize on here, consistent with [Willison's own move to agentic engineering patterns](https://simonwillison.net/guides/agentic-engineering-patterns/). The broader field still debates labels, so expect to hear all three in the same hallway. What *agentic engineering* names is the goal itself: claim the leverage agents offer **without compromising the quality of the software**. That costs you more oversight and scrutiny, not less.

## What actually separates them

Vibe coding and agentic engineering are **indistinguishable from the outside**. Same tools, same editor, pull requests that look alike. What separates them is entirely the machinery built around the work.

**And the discriminator is not the one you would expect.** The obvious test, *do you read every line?*, fails in both directions. Reading every line does not scale to large generated diffs, and skipping review on high-risk code turns speed into incidents. The honest test is twofold: **can you show it works, and can someone explain what would happen if it did not?** Read what carries risk (security boundaries, data mutations, concurrency, migrations). Make the rest earn trust through evidence a reviewer can inspect: automated tests, conformance checks, preview environments, adversarial review, and a definition of done enforced by something other than optimism. Measure time to an accepted change, review effort, and rework, not generation speed alone. Early productivity studies (including [METR's 2025 open-source developer study](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/), which now explicitly warns against treating its early snapshot as current) showed how easily perceived speed can diverge from merged-change velocity when review and rework are ignored.

That reframes discipline as *infrastructure* rather than virtue, which is good news: infrastructure can be funded and built, and virtue can only be hoped for.

## The failure mode worth naming in a leadership conversation

**The normalization of deviance.** Every time an agent gets it right without supervision, the case for supervising it next time gets a little weaker. Nothing announces the moment the trust became unearned. You discover it in an incident review, reconstructing a decision nobody consciously made.

## Why seniority matters more, not less

Agents reward the practices that were already good engineering. Better specs produce better output. Automated checks and verifiable evidence narrow the blast radius of delegation, even though tests alone never make delegation unconditionally safe. Clean architecture leaves less room for invented abstractions. When these projects fail, it is rarely the AI that caused it. It is the design thinking that got skipped because generation felt fast enough to skip it.

## A note on dialects

Microsoft and GitHub largely use overlapping terms from their own engineering programs (**spec-driven development**, **agentic DevOps**, **context engineering**) and treat vibe coding as a foil: fine for quick prototypes, less reliable for mission-critical applications. Those terms overlap with agentic engineering without being exact synonyms. Learn both dialects. Your engineers speak one and your vendor documentation speaks the other, and they are wrestling with the same discipline problem.

---

**Next:** [Microsoft AI Stack]({{ '/docs/ai-stack' | relative_url }}) for the developer-loop ladder and what Microsoft ships against it, or [AI Instinct]({{ '/docs/ai-instinct' | relative_url }}) for the human side of adoption.
