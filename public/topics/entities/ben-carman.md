---
title: Ben Carman
created: 2026-06-23
updated: 2026-12-27
type: entity
tags: [entity, local-builds, local-ai, person, uncensoring]
sources: [raw/articles/2027-01-06-link-records.md, raw/articles/2026-12-09-link-records.md, raw/articles/2026-11-25-link-records.md, raw/articles/2026-09-30-link-records.md, raw/articles/2026-06-24-link-records.md, raw/articles/2026-06-10-link-records.md]
---

# Ben Carman

Ben Carman is a recurring Sovereign AI Club local-builder source for tweet-archive tooling, personal-model experiments, local quantization, and open-model post-training. In November 2026 he released Apache 2.0 `benthecarman/Inkling-2-Mini-uncensored` (plus GGUF and W4A16 builds) with [[Maple AI]]-sponsored compute, editing only the 120 BF16 attention layers so all 1,124 other tensors stay byte-identical to upstream [[Inkling|Inkling 2 Mini]].

In December 2026 he open-sourced MIT-licensed [[Spellbreaker]] (paired with `parity-bench`) using Zero-SFT Bounded-IPO to uncensor [[Qwen|Qwen4-35B-A3B]] down to 0.63% held-out refusals across 100 attention projections without breaking prompt-injection defense or SimpleQA hallucinations, and presented the framework live at the December 9 meetup.

## Mentioned In

- [[Sovereign AI Club - January 6, 2027]]: **Anthropic staffer deletes "government to rule over you" reply**.
- [[Sovereign AI Club - December 9, 2026]]: **Ben Carman releases Spellbreaker and uncensors Qwen4-35B-A3B down to 0.6% refusals**, **Heretic creator Philipp Weidmann (p-e-w) dies after archiving the repo**, and **Ben Carman live demo: Spellbreaker & surgical uncensoring**.
- [[Sovereign AI Club - November 25, 2026]]: **Ben Carman uncensors Inkling 2 Mini without breaking tool calling**.
- [[Sovereign AI Club - September 30, 2026]]: **Ben Carman fits 309B MiMo-V2.6-Flash on one DGX Spark**.
- [[Sovereign AI Club - June 24, 2026]]: **Ben turns Bwen into Qwenstradamus**.
- [[Sovereign AI Club - June 10, 2026]]: **Ben's twitter export to dataset**.

## Related

- [[Local AI]]
- [[Open Models]]
- [[Coding Agents]]
- [[Inkling]]
- [[Qwenstradamus]]
- [[Spellbreaker]]
- [[Heretic]]
- [[Maple AI]]
- [[Qwen]]
