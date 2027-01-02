---
title: Local Hardware
created: 2026-12-08
updated: 2026-12-28
type: concept
tags: [concept, hardware, local-ai, compute-strategy, inference-optimization]
sources: [raw/articles/2027-01-06-link-records.md, raw/articles/2026-12-23-link-records.md, raw/articles/2026-12-09-link-records.md, raw/articles/2026-11-25-link-records.md, raw/articles/2026-10-21-link-records.md, raw/articles/2026-09-30-link-records.md, raw/articles/2026-09-09-link-records.md, raw/articles/2026-08-26-link-records.md, raw/articles/2026-08-05-link-records.md, raw/articles/2026-07-22-link-records.md, raw/articles/2026-06-24-link-records.md, raw/articles/2026-06-10-link-records.md, raw/articles/2026-03-18-link-records.md]
---

# Local Hardware

Local Hardware covers the physical silicon and memory-bandwidth economics that make running capable models off-cloud practical—spanning Apple Silicon laptops, desktop workstations like [[DGX Spark]], consumer NVIDIA/AMD GPUs, NVMe SSD expert streaming, and sovereign rack accelerators.

Across 2026 meetups, hardware bottlenecks shaped nearly every [[Local AI]] discussion: MacBook Pro M5 Max inference (March 18), memory-bandwidth math (June 10), expert-cache inference on consumer rigs (July 22), [[AirLLM]] and [[TurboFieldfare]] squeezing 26B–125B models onto hobbyist RAM/VRAM (August), [[Intel]] Crescent Island 160GB cards and [[Groq]]/Rubin inference splits (September 9), [[Ben Carman]] running 309B `MiMo-V2.6-Flash` on a single [[DGX Spark]] (September 30), specialized home-inference recipes (October 21), Lastbook offline survival hardware (November 25), and December 9's SSD MoE streaming (`llama.cpp` PR `#33698`, [[Magnitude]], MiniMax MFlashKV) and Lumine 2 running alongside games on a single 24 GB RTX 5090 D v2 (with community 12 GB quantization).

## Mentioned In

- [[Sovereign AI Club - January 6, 2027]]: **microGPT-Blood hits 10M tok/s on one M5 Pro core** and **nanoattention hits 155 tok/s on Muse-Glimmer 30B in 341 KB**.
- [[Sovereign AI Club - December 23, 2026]]: **Aktor Lab finds 33 GiB of dead zeros in Mistral 5**, **Hugging Face launches a Local LLM Leaderboard as FITQ2 teases new quants**, and **Fermion shrinks Inkling 2 Mini 11× to run on a MacBook Air**.
- [[Sovereign AI Club - December 9, 2026]]: **llama.cpp, Magnitude, and MiniMax MFlashKV push LLM inference onto SSDs** and **Lumine 2 finishes full AAA storylines from the screen, and can run on one RTX 5090**.
- [[Sovereign AI Club - November 25, 2026]]: **Lastbook packs an offline survival library with local LLM chat**; **Open model releases**.
- [[Sovereign AI Club - October 21, 2026]]: **Specialized engines and recipes run Qwen and DeepSeek at home**.
- [[Sovereign AI Club - September 30, 2026]]: **Ben Carman fits 309B MiMo-V2.6-Flash on one DGX Spark**.
- [[Sovereign AI Club - September 9, 2026]]: **Intel Crescent Island: 160GB card, up to 480GB for partners** and **Rubin and Groq LPUs split the inference workload**.
- [[Sovereign AI Club - August 26, 2026]]: **Flash-Next 125B does 250k context on a 24GB 4090** and **Adaptive DFlash hits 65.6 tps on Qwen3.8-27B Strix Halo**.
- [[Sovereign AI Club - August 5, 2026]]: **AirLLM streams giant MoEs onto hobbyist VRAM** and **TurboFieldfare runs Gemma 4 26B-A4B in ~2 GB on Apple Silicon**; **Pokee-Isaac claims 10M context on a 28B single-GPU agent**.
- [[Sovereign AI Club - July 22, 2026]]: **Frontier local inference becomes an expert-cache problem**.
- [[Sovereign AI Club - June 24, 2026]]: **Apple makes Mac agent sandboxes native**.
- [[Sovereign AI Club - June 10, 2026]]: **Local AI becomes bandwidth math**.
- [[Sovereign AI Club - March 18, 2026]]: **MacBook Pro M5 Max as a local inference laptop**.

## Related

- [[Local AI]]
- [[Compute Strategy]]
- [[Inference Optimization]]
- [[DGX Spark]]
- [[NVIDIA]]
- [[Apple]]
- [[AMD]]
- [[Intel]]
- [[MLX]]
- [[llama.cpp]]
- [[Groq]]
- [[Etched]]
- [[Vera Rubin]]
