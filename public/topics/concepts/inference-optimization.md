---
title: Inference Optimization
created: 2026-06-24
updated: 2026-12-28
type: concept
tags: [concept, models-research, agent-infrastructure, local-ai]
sources: [raw/articles/2027-01-06-link-records.md, raw/articles/2026-12-23-link-records.md, raw/articles/2026-12-09-link-records.md, raw/articles/2026-11-25-link-records.md, raw/articles/2026-11-11-link-records.md, raw/articles/2026-10-21-link-records.md, raw/articles/2026-09-30-link-records.md, raw/articles/2026-09-09-link-records.md, raw/articles/2026-08-26-link-records.md, raw/articles/2026-08-05-link-records.md, raw/articles/2026-07-08-link-records.md, raw/articles/2026-06-24-link-records.md, raw/articles/2026-06-10-link-records.md, raw/articles/2026-05-27-link-records.md, raw/articles/2026-05-13-link-records.md, raw/articles/2026-04-15-link-records.md, raw/articles/2026-04-01-link-records.md, raw/articles/2026-03-18-link-records.md]
---

# Inference Optimization

Inference Optimization covers the practical work of making AI systems cheaper, faster, smaller, and runnable: memory bandwidth, KV-cache compression, quantization, speculative decoding, serving runtimes, and custom inference hardware.

In December 2026, flash/SSD offloading went mainstream around [[Qwen|Qwen4-35B-A3B]]—spanning [[Magnitude]] NVFP4 SSD expert streaming, [[Unsloth]] auto-SSD Engram offload, phone flash streaming in 6 GB RAM, and [[MiniMax]]'s MIT-licensed MFlashKV NVMe KV-cache engine—followed on December 23 by Fermion Research's `Neutrino-2` + `Fermion-KV` compression claiming 131K context in 6.3 GB RAM on a 16 GB MacBook Air (currently shipping as a compiled binary).

## Mentioned In

- [[Sovereign AI Club - January 6, 2027]]: **microGPT-Blood hits 10M tok/s on one M5 Pro core**, **nanoattention hits 155 tok/s on Muse-Glimmer 30B in 341 KB**, and **Viral "27 MB KV-cache" repo ships MIT NVMe L4 paging**.
- [[Sovereign AI Club - December 23, 2026]]: **Aktor Lab finds 33 GiB of dead zeros in Mistral 5**, and **Fermion shrinks Inkling 2 Mini 11× to run on a MacBook Air**.
- [[Sovereign AI Club - December 9, 2026]]: **llama.cpp, Magnitude, and MiniMax MFlashKV push LLM inference onto SSDs**.
- [[Sovereign AI Club - November 25, 2026]]: **Baseten and Magnitude push open-model speed from opposite ends**, **Ramp Labs translates hidden states across models to skip re-prefill**, and **Anthropic's FlashProve and UIUC's zkTransformer push provable inference**.
- [[Sovereign AI Club - November 11, 2026]]: **FlashState more than doubles vLLM throughput on hybrid models** and **Latent Sparse Attention: cheaper attention at 10 million tokens**.

- [[Sovereign AI Club - October 21, 2026]]: **EAGLE-4 drafts Qwen3.8-27B 3.40× faster on four B300s**, **Specialized engines and recipes run Qwen and DeepSeek at home**, and **TensorFold vs. oMLX on an M5 Ultra Studio**.

- [[Sovereign AI Club - September 30, 2026]]: **Splash vs mlx-serve: rival benchmarks, real fixes**, **Models hand off KV cache instead of text**.
- [[Sovereign AI Club - September 9, 2026]]: **GLM-5.3 Flash gets a four-Spark recipe and DwarfStar support**.

- [[Sovereign AI Club - August 26, 2026]]: **Open model releases**, **Adaptive DFlash hits 65.6 tps on Qwen3.8-27B Strix Halo**, **Flash-Next 125B does 250k context on a 24GB 4090**, **Chinese frontier models converged on linear and sparse attention**, and **Gemma 4 31B hits 3,431 tok/s on Groq 3 LPX**.
- [[Sovereign AI Club - August 5, 2026]]: **AirLLM streams giant MoEs onto hobbyist VRAM** and **TurboFieldfare runs Gemma 4 26B-A4B in ~2 GB on Apple Silicon**.
- [[Sovereign AI Club - July 8, 2026]]: **Open model releases**, **Should chat route local by default?**, and **Etched turns inference chips into rack-scale product**.
- [[Sovereign AI Club - June 24, 2026]]: **vLLM turns weird open models into runnable systems**, **Open model releases**, **Research behind the open model wave**, and **OpenAI gets its own inference chip**.
- [[Sovereign AI Club - June 10, 2026]]: **Local AI becomes bandwidth math**, **Vector compression hits 10x without the quality tax**, **Open model releases**, **Apple stretches PCC onto Google/NVIDIA**, and **Google rents SpaceX's GPU bridge**.
- [[Sovereign AI Club - May 27, 2026]]: **Multi-token prediction goes mainstream**, **DFlash beats autoregressive drafting ceiling**, and **Open model releases**.
- [[Sovereign AI Club - May 13, 2026]]: **Open model releases** and **PII filters are becoming local model infrastructure**.
- [[Sovereign AI Club - April 15, 2026]]: **mesh-llm pools compute for open models**.
- [[Sovereign AI Club - April 1, 2026]]: **GTC 2026 was an AI factory pitch**, **Google TurboQuant**, **Local models getting glazed**, and **Meta and Intel chip push**.
- [[Sovereign AI Club - March 18, 2026]]: **MacBook Pro M5 Max as a local inference laptop**, **LMfit**, and **plebdev-bench**.

## Related

- [[AirLLM]]
- [[TurboFieldfare]]
- [[Recursive Language Models]]
- [[Compute Strategy]]
- [[Local AI]]
- [[Open Models]]
- [[Speculative Decoding]]
- [[vLLM]]
- [[NVIDIA]]
- [[Vera Rubin]]
- [[OpenAI]]
- [[Gemma]]
- [[Etched]]
- [[Jalapeno]]
- [[TMax]]
- [[Nemotron]]
- [[Qwen]]
- [[DeepSeek]]
- [[Unsloth]]
- [[Strata]]
- [[NInfer]]
- [[Infernix]]
- [[Gufo]]
- [[DeepSpec]]
- [[Magnitude]]
- [[MiniMax]]
- [[MiniMax M3]]
- [[DiffusionGemma]]
- [[Nemotron Puzzle]]
- [[Blood]]
