---
title: FreeHand
created: 2026-12-08
updated: 2026-12-09
type: entity
tags: [entity, product, open-source, agent-infrastructure, mcp, coding-agents]
sources: [raw/articles/2026-12-09-link-records.md]
---

# FreeHand

FreeHand (`microsoft/FreeHand`, `arXiv:2612.02442`) is [[Microsoft]] Research's MIT-licensed minimalist coding-agent harness built around a single `bash` tool, a ~200-word prompt (~350 tokens), transcript self-editing, and no sandbox or approval prompts.

Its December 2026 paper and December 8 revised README claimed +5.1 points at 45% lower cost (revised from 49%) over [[Codex]], [[Claude Code]], and Gemini CLI on frontier models (GPT-6 Astra, Claude Opus 5.5, Gemini 4 Carbon), with Paweł Huryn's independent Bug Hunt Bench test confirming a 56.0 vs 49.7 Codex CLI win on GPT-6.2 Sol. On cheaper models it loses to first-party harnesses and bash-only `mini-swe-agent` (7th of 10 in Huryn's Terminal-Bench 2.1 test), while GitHub issues raised reproducibility questions (`#203`), an unverified OSWorld baseline critique (20+ GUI tools vs bash only), open issue `#270` over paper §5.4 citing Kenneth French's archives on the `ff5_public_reconstruction` task that bans them (with no raw traces yet published), local context-limit handling (`#457`, addressed in `v0.1.5`), and an open opt-in sandbox proposal (`#230`/`#231`).

## Mentioned In

- [[Sovereign AI Club - December 9, 2026]]: **Microsoft Research's FreeHand bets one bash tool can beat full harnesses**.

## Related

- [[Microsoft]]
- [[Coding Agents]]
- [[Agent Infrastructure]]
- [[AI Benchmarks & Evals]]
- [[Codex]]
- [[Claude Code]]
- [[DeepSeek]]
- [[Hugging Face]]
