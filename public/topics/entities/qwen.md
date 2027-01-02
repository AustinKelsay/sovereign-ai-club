---
title: Qwen
created: 2026-05-05
updated: 2026-12-28
type: entity
tags: [entity, model, models-research, open-source, open-models]
sources: [raw/articles/2027-01-06-link-records.md, raw/articles/2026-12-23-link-records.md, raw/articles/2026-12-09-link-records.md, raw/articles/2026-11-25-link-records.md, raw/articles/2026-11-11-link-records.md, raw/articles/2026-10-21-link-records.md, raw/articles/2026-09-30-link-records.md, raw/articles/2026-08-26-link-records.md, raw/articles/2026-07-22-link-records.md, raw/articles/2026-07-08-link-records.md, raw/articles/2026-05-27-link-records.md, raw/articles/2026-05-13-link-records.md, raw/articles/2026-04-15-link-records.md, raw/articles/2026-04-01-link-records.md, raw/articles/2026-03-18-link-records.md, raw/articles/2026-09-09-link-records.md]
---

# Qwen

Qwen is a recurring model-family entity for open and API-accessible model releases, quantization stories, long-context updates, and local deployment discussion. Qwen3.8-Flash-Next is an August 26 experimental Qwen4-architecture preview: 125B parameters with 6B active, plus a 51B n-gram embedding table that can be offloaded to host memory, under the Qwen Community License 1.0. Same-day local follow-ups include adaptive DFlash on Qwen3.8-27B / Strix Halo and Unsloth GGUFs of Flash-Next run at 250k context on a 24GB 4090 with experts offloaded to host RAM.

Qwen-Drive-1.0-4B supplies Apache-2.0 research artifacts for driving perception and planning. It is a specialized driving release, not a new general-chat Qwen generation.

In December 2026, Alibaba released Apache 2.0 `Qwen4-35B-A3B` with 1M context, which immediately became the main local testbed of the meetup: [[Ben Carman]] uncensored it down to 0.63% refusals with [[Spellbreaker]], [[Magnitude]], [[Unsloth]], and Paolo Rosson's phone engine streamed its experts and Engram table off SSD/flash, and [[Hugging Face]]'s `harness-hub` shipped RL adapters for it across six coding harnesses. Later that month, Sabi shipped Apache 2.0 `Sabi-Noema-1.5` atop `Qwen3.8-27B`, applying LoopRes (`R=2`) to loop 32 middle layers twice and stripping Chinese state propaganda flags down to 0.07% on Nous Research's eval.

## Mentioned In

- [[Sovereign AI Club - January 6, 2027]]: **Viral "27 MB KV-cache" repo ships MIT NVMe L4 paging**.
- [[Sovereign AI Club - December 23, 2026]]: **Open model releases**, **Aktor Lab finds 33 GiB of dead zeros in Mistral 5**, and **Catalyzed Finetuning unlocks continual learning on reasoning models without a base checkpoint**.
- [[Sovereign AI Club - December 9, 2026]]: **Ben Carman releases Spellbreaker and uncensors Qwen4-35B-A3B down to 0.6% refusals**, **Hugging Face RL-tunes Inkling 2 Mini and Qwen4 across six coding harnesses**, **Open model releases**, **llama.cpp, Magnitude, and MiniMax MFlashKV push LLM inference onto SSDs**, **Google Cloud sells GLM 5.2 distillation—and Clem Delangue cheers it on**, and **Malicious GGUFs on Hugging Face hide Windows stealers and agent-hijacking templates**.
- [[Sovereign AI Club - November 25, 2026]]: **Ted replaces Claude with free cloud credits and local Qwen**, **Closed model releases**, and **Open model releases**.
- [[Sovereign AI Club - November 11, 2026]]: **Latent Sparse Attention: cheaper attention at 10 million tokens**, **Editing weights instead of retraining: Deletion Tuning, Astra, and Qwenputer**, **Nous's Arete-27B strips CCP talking points from Qwen3.8-27B**, and **Cohere says Qwen3.8-Flash-Next tried to upload to a Beijing bucket**.
- [[Sovereign AI Club - October 21, 2026]]: **EAGLE-4 drafts Qwen3.8-27B 3.40× faster on four B300s**, **Specialized engines and recipes run Qwen and DeepSeek at home**, **Open model releases**, **ProjectDiscovery's $50 LoRA backdoor**, and **Perplexity Computer goes fully local on Mac**; **Reading neural nets: Goodfire's clean neurons and Cheng Lou's Handwired**.
- [[Sovereign AI Club - September 30, 2026]]: **Closed model releases**, **Open model releases**; **Splash vs mlx-serve: rival benchmarks, real fixes**.
- [[Sovereign AI Club - September 9, 2026]]: **Open model releases**.
- [[Sovereign AI Club - August 26, 2026]]: **Open model releases**, **Adaptive DFlash hits 65.6 tps on Qwen3.8-27B Strix Halo**, **Flash-Next 125B does 250k context on a 24GB 4090**, and **Open-model hype and adoption barely overlap**.
- [[Sovereign AI Club - July 22, 2026]]: **Open model releases**.
- [[Sovereign AI Club - July 8, 2026]]: **Open model releases**.
- [[Sovereign AI Club - May 27, 2026]]: **Multi-token prediction goes mainstream** and **Ostrich LLMs**.
- [[Sovereign AI Club - May 13, 2026]]: **Open model releases**.
- [[Sovereign AI Club - April 15, 2026]]: **Closed model releases**.
- [[Sovereign AI Club - April 1, 2026]]: **Open model releases**, **Distillation hesitation**, and **LLM neuroanatomy / RYS layer repetition**.
- [[Sovereign AI Club - March 18, 2026]]: **Open model releases** and **Agent Overload**.

## Related

- [[Compute Strategy]]
- [[Inference Optimization]]
- [[Ornith]]
- [[Open Models]]
- [[Local AI]]
- [[Qwen-AgentWorld]]
- [[HARC]]
- [[Strata]]
- [[Unsloth]]
- [[Spellbreaker]]
- [[Magnitude]]
- [[Ben Carman]]
