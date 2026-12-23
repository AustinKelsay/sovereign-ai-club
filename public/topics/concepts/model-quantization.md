---
title: Model Quantization
created: 2026-12-08
updated: 2026-12-23
type: concept
tags: [concept, models-research, local-ai, inference-optimization, open-models]
sources: [raw/articles/2026-12-23-link-records.md, raw/articles/2026-10-21-link-records.md, raw/articles/2026-09-30-link-records.md, raw/articles/2026-08-05-link-records.md, raw/articles/2026-07-22-link-records.md, raw/articles/2026-06-10-link-records.md, raw/articles/2026-04-01-link-records.md]
---

# Model Quantization

Model Quantization compresses model weights, activations, and KV caches into low-bit formats (such as 4-bit, 2-bit, 1-bit Dynamic [[GGUF]], EXL3, and [[MLX]] 4-bit) so frontier-scale [[Open Models]] fit within consumer RAM, VRAM, and memory-bandwidth budgets.

Across 2026 meetups, quantization underpinned nearly every local-deployment milestone: [[Google]]'s [[TurboQuant]] (April 1) and 10x vector compression (June 10), expert-cache local inference (July 22), [[TurboFieldfare]] running Gemma 4 26B-A4B in ~2 GB on Apple Silicon (August 5), [[Ben Carman]] fitting 309B `MiMo-V2.6-Flash` on one [[DGX Spark]] (September 30), [[Unsloth]]'s 1-bit dynamic GGUF packs vs EXL3 token-agreement comparisons (October 21), and December 23's 12,000-GPU-hour [[Hugging Face]] `Local LLM Leaderboard` alongside `FITQ2` and Loyal AI's 6.9 GB ternary `Loyal Puli 30B`.

## Mentioned In

- [[Sovereign AI Club - December 23, 2026]]: **Open model releases**, **doubleAI shrinks Qwen4-35B by 14×—and compresses an ARC-AGI model 62× to 305K params**, **Hugging Face burns 12,000 GPU hours on a Local LLM Leaderboard—as FITQ2 teases new quant frontier**, and **Fermion compresses Inkling 2 Mini 11× to 4.8 GB for 100+ tok/s on a MacBook Air**.
- [[Sovereign AI Club - October 21, 2026]]: **Specialized engines and recipes run Qwen and DeepSeek at home**.
- [[Sovereign AI Club - September 30, 2026]]: **Ben Carman fits 309B MiMo-V2.6-Flash on one DGX Spark**.
- [[Sovereign AI Club - August 5, 2026]]: **TurboFieldfare runs Gemma 4 26B-A4B in ~2 GB on Apple Silicon**.
- [[Sovereign AI Club - July 22, 2026]]: **Frontier local inference becomes an expert-cache problem**.
- [[Sovereign AI Club - June 10, 2026]]: **Vector compression hits 10x without the quality tax**.
- [[Sovereign AI Club - April 1, 2026]]: **Google TurboQuant**.

## Related

- [[Inference Optimization]]
- [[Local AI]]
- [[Local Hardware]]
- [[GGUF]]
- [[llama.cpp]]
- [[MLX]]
- [[Unsloth]]
- [[TurboQuant]]
- [[TurboFieldfare]]
- [[DGX Spark]]
