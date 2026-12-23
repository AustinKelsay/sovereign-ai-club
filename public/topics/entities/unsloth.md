---
title: Unsloth
created: 2026-10-21
updated: 2026-12-23
type: entity
tags: [entity, company, local-ai, open-source, inference-optimization, open-models, fine-tuning]
sources: [raw/articles/2026-12-23-link-records.md, raw/articles/2026-12-09-link-records.md, raw/articles/2026-11-11-link-records.md, raw/articles/2026-10-21-link-records.md, raw/articles/2026-08-26-link-records.md, raw/articles/2026-06-10-link-records.md, raw/articles/2026-05-27-link-records.md]
---

# Unsloth

Unsloth publishes Dynamic GGUF quantizations and a desktop app for running open models locally. Its Qwen3.8-Flash-Next packs use the Qwen community license, and [[Strata]] and [[Gufo]] both point at them. Its October 21 DeepSeek-V4.1-Flash-1017 packs are MIT. The run guide says the smallest 1-bit file targets 128 GB of RAM when the Engram table stays on SSD, and it tells you to build llama.cpp pull 30817 rather than stock llama.cpp. Unsloth's own long17k table lists the 250.4 GB UD-IQ1_M pack at 88.2% top-1 against its reading of DeepSeek's checkpoint. That figure is token agreement, not a task score, and it is a different measurement from Cruz's assistant-token checks on his EXL3 packs. In December 2026, Unsloth's dynamic quants were among the primary quantized packs benchmarked in [[Hugging Face]]'s 12,000-GPU-hour `Local LLM Leaderboard` (`OpenEvals/local-llm-leaderboard`).

## Mentioned In

- [[Sovereign AI Club - December 23, 2026]]: **Hugging Face burns 12,000 GPU hours on a Local LLM Leaderboard—as FITQ2 teases new quant frontier**.
- [[Sovereign AI Club - December 9, 2026]]: **llama.cpp, Magnitude, and MiniMax MFlashKV push LLM inference onto SSDs**.
- [[Sovereign AI Club - November 11, 2026]]: **Open model releases**.
- [[Sovereign AI Club - October 21, 2026]]: **Specialized engines and recipes run Qwen and DeepSeek at home**.
- [[Sovereign AI Club - August 26, 2026]]: **Flash-Next 125B does 250k context on a 24GB 4090**.
- [[Sovereign AI Club - June 10, 2026]]: **Open model releases**.
- [[Sovereign AI Club - May 27, 2026]]: **Multi-token prediction goes mainstream**.

## Related

- [[Local AI]]
- [[Inference Optimization]]
- [[Open Models]]
- [[DeepSeek]]
- [[Qwen]]
- [[Strata]]
- [[Magnitude]]
