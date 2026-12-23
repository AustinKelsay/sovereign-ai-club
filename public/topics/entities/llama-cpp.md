---
title: llama.cpp
created: 2026-12-08
updated: 2026-12-23
type: entity
tags: [entity, tool, open-source, local-ai, inference-optimization, open-models]
sources: [raw/articles/2026-12-23-link-records.md, raw/articles/2026-12-09-link-records.md, raw/articles/2026-11-25-link-records.md, raw/articles/2026-08-26-link-records.md, raw/articles/2026-08-05-link-records.md, raw/articles/2026-06-10-link-records.md, raw/articles/2026-05-27-link-records.md]
---

# llama.cpp

`llama.cpp` is the foundational open-source C/C++ local LLM inference engine maintained by `ggml-org` and the reference runtime for the [[GGUF]] model format. Across Sovereign AI Club meetups, it serves as the baseline yardstick for quantized consumer inference, speculative/multi-token decoding, KV-cache compression, and out-of-VRAM MoE offloading.

In late 2026, `llama.cpp` added direct SSD MoE expert streaming (PR `#33698`, merged December 6), lifting DeepSeek V4 Flash on a single [[DGX Spark]] from roughly 0.89 tok/s to 4.50 tok/s with a 16x prompt speedup over `mmap`, alongside ongoing community benchmarks comparing it against [[MLX]], [[Magnitude]], [[Unsloth]] dynamic quants, and [[vLLM]].

## Mentioned In

- [[Sovereign AI Club - December 23, 2026]]: **NostrFace surges past 3,000 uncensorable open models—but needs seeders**, **Open model releases**, **NeuralSplice 1.0 sits above 20+ local inference engines on one port**, and **Fermion compresses Inkling 2 Mini 11× to 4.8 GB for 100+ tok/s on a MacBook Air**.
- [[Sovereign AI Club - December 9, 2026]]: **llama.cpp, Magnitude, and MiniMax MFlashKV push LLM inference onto SSDs**.
- [[Sovereign AI Club - November 25, 2026]]: **Lastbook packs an offline survival library with local LLM chat**.
- [[Sovereign AI Club - August 26, 2026]]: **Adaptive DFlash hits 65.6 tps on Qwen3.8-27B Strix Halo** and **Flash-Next 125B does 250k context on a 24GB 4090**.
- [[Sovereign AI Club - August 5, 2026]]: **TurboFieldfare runs Gemma 4 26B-A4B in ~2 GB on Apple Silicon**.
- [[Sovereign AI Club - June 10, 2026]]: **Vector compression hits 10x without the quality tax**.
- [[Sovereign AI Club - May 27, 2026]]: **Multi-token prediction goes mainstream**.

## Related

- [[GGUF]]
- [[Local AI]]
- [[Inference Optimization]]
- [[Open Models]]
- [[Unsloth]]
- [[Magnitude]]
- [[DGX Spark]]
- [[MLX]]
- [[Ollama]]
- [[vLLM]]
