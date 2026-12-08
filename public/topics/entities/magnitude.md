---
title: Magnitude
created: 2026-12-08
updated: 2026-12-08
type: entity
tags: [entity, product, open-source, local-ai, models-research]
sources: [raw/articles/2026-12-09-link-records.md, raw/articles/2026-11-25-link-records.md]
---

# Magnitude

Magnitude (`magnitudedev/magnitude`) is a local open-model inference engine focused on running large Mixture-of-Experts checkpoints on consumer hardware through NVFP4 quantization and SSD expert streaming.

First covered in November 2026 alongside Baseten's datacenter inference push, Magnitude expanded in December 2026 (`v0.3.20`) with NVFP4 SSD expert streaming for [[Qwen|Qwen4-35B-A3B]]—reporting 11 tok/s on a $150 GTX 1650 (with community testers noting lower real-world speeds around 5 tok/s, 24K context limits, and ~20 GB host RAM for the PLE table) and up to 710 tok/s on an [[NVIDIA]] RTX 5090.

## Mentioned In

- [[Sovereign AI Club - December 9, 2026]]: **llama.cpp, Magnitude, and MiniMax MFlashKV push LLM inference onto SSDs**.
- [[Sovereign AI Club - November 25, 2026]]: **Baseten and Magnitude push open-model speed from opposite ends** and **Praxis brings general witness encryption down to 8 GB**.

## Related

- [[Inference Optimization]]
- [[Local AI]]
- [[Qwen]]
- [[Unsloth]]
- [[MiniMax]]
- [[NVIDIA]]
- [[Open Models]]
