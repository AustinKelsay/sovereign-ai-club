---
title: Blood
created: 2026-12-24
updated: 2026-12-27
type: entity
tags: [entity, tool, open-source, agent-infrastructure, inference-optimization]
sources: [raw/articles/2027-01-06-link-records.md, raw/articles/2026-12-23-link-records.md]
---

# Blood

Blood is an MIT-licensed, self-hosting systems programming language created by Kit Langton and open-sourced in pre-alpha (`v0.0.19`) on December 22, 2026 by [[OpenCode]] maker Anomaly. It targets native code and WebAssembly via Clang/LLVM with no garbage collector, no Rust lifetime annotations, an explicit effect system (`needs {}` / `fails {}`), and a project-reported ~0.2s incremental typecheck for a one-line edit to Blood's own compiler, designed for fast [[Coding Agents|coding-agent]] edit loops.

Early community adoption moved quickly from skepticism to bare-metal experiments: on December 23, Sulat's 6-model audit showed AI-ported Blood B-tree wins came mostly from algorithmic redesigns that Rust matched when ported back, and Anomaly flagged pre-alpha ownership-checker gaps and unaudited crypto. A day later, Vishal Baraiya published `microGPT-Blood` (`vixhal-baraiya/microgpt-blood`), a single-file MIT rewrite of [[Andrej Karpathy]]'s 4,192-parameter microGPT hitting 10.04M tok/s (~434 CPU cycles/token) on one Apple M5 Pro core via hand-tuned SIMD, column-packed weights, Schraudolph's fast exponential, and `--lto full` on Blood 0.0.22.

## Mentioned In

- [[Sovereign AI Club - January 6, 2027]]: **microGPT-Blood hits 10M tok/s on one M5 Pro core**.
- [[Sovereign AI Club - December 23, 2026]]: **Anomaly's 2-week open-source blitz: Blood, Darkline, tear, and bare-metal tooling**.

## Related

- [[OpenCode]]
- [[Rust]]
- [[Coding Agents]]
- [[Inference Optimization]]
- [[Local Hardware]]
- [[Andrej Karpathy]]
