---
title: Spellbreaker
created: 2026-12-08
updated: 2026-12-08
type: entity
tags: [entity, product, open-source, local-ai, models-research, uncensoring, ai-benchmarks-evals, interpretability, local-builds, fine-tuning]
sources: [raw/articles/2026-12-09-link-records.md]
---

# Spellbreaker

Spellbreaker is [[Ben Carman]]'s MIT-licensed surgical uncensoring framework (`benthecarman/spellbreaker`) paired with `parity-bench` (`benthecarman/parity-bench`) for evaluating refusal removal without degrading model capabilities. Rather than relying on classical directional abliteration—which can destabilize reasoning models—Spellbreaker uses Zero-SFT Bounded-IPO with selective weight editing.

In December 2026, Carman launched Spellbreaker alongside `Qwen4-35B-A3B-Uncensored`, reporting a drop from 55.8% to 0.6% refusals on `Qwen4-35B-A3B` while holding GPQA, MMLU-Pro, and coding scores within noise, keeping hallucinations at 0%, and maintaining 87% prompt-injection resistance across roughly 30 minutes of compute on four H200 GPUs.

## Mentioned In

- [[Sovereign AI Club - December 9, 2026]]: **Ben Carman releases Spellbreaker and uncensors Qwen4-35B-A3B down to 0.6% refusals** and **Ben Carman live demo: Spellbreaker & surgical uncensoring**.

## Related

- [[Ben Carman]]
- [[Heretic]]
- [[Abliterlitics]]
- [[Qwen]]
- [[Local AI]]
- [[Open Models]]
- [[AI Benchmarks & Evals]]
- [[Local Builds & Projects]]
