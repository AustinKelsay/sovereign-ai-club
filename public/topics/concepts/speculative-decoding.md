---
title: Speculative Decoding
created: 2026-05-27
updated: 2026-12-28
type: concept
tags: [concept, models-research, inference-optimization]
sources: [raw/articles/2027-01-06-link-records.md, raw/articles/2026-12-23-link-records.md, raw/articles/2026-09-30-link-records.md, raw/articles/2026-08-26-link-records.md, raw/articles/2026-07-08-link-records.md, raw/articles/2026-05-27-link-records.md]
---

# Speculative Decoding

Speculative decoding is a recurring Sovereign AI Club concept for accelerating LLM inference through parallel token prediction and verification. August 26 coverage includes adaptive DFlash: a llama.cpp fork that varies draft depth from observed acceptance rather than a fixed n, reported on Qwen3.8-27B running on Strix Halo. On December 23, 2026, Fermion Research paired its 4.80 GB `Neutrino-2` checkpoint with a 131 MB speculative decoding draft head (`FermionResearch/Neutrino-2-Draft`) to report 102.1 tok/s sustained on a fanless 16 GB M5 MacBook Air.

## Mentioned In

- [[Sovereign AI Club - January 6, 2027]]: **nanoattention hits 155 tok/s on Muse-Glimmer 30B in 341 KB**.
- [[Sovereign AI Club - December 23, 2026]]: **Fermion shrinks Inkling 2 Mini 11× to run on a MacBook Air**.
- [[Sovereign AI Club - September 30, 2026]]: **Splash vs mlx-serve: rival benchmarks, real fixes**.
- [[Sovereign AI Club - August 26, 2026]]: **Adaptive DFlash hits 65.6 tps on Qwen3.8-27B Strix Halo**.
- [[Sovereign AI Club - July 8, 2026]]: **Open model releases**.
- [[Sovereign AI Club - May 27, 2026]]: **Multi-token prediction goes mainstream** and **DFlash beats autoregressive drafting ceiling**.

## Related

- [[Open Models]]
- [[Local AI]]
- [[Inference Optimization]]
- [[AI Benchmarks & Evals]]
- [[DeepSpec]]
