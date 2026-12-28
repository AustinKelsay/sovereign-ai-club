---
title: GGUF
created: 2026-12-08
updated: 2026-12-28
type: entity
tags: [entity, protocol, open-source, local-ai, open-models, supply-chain, agent-security, security]
sources: [raw/articles/2027-01-06-link-records.md, raw/articles/2026-12-09-link-records.md, raw/articles/2026-09-30-link-records.md, raw/articles/2026-08-26-link-records.md, raw/articles/2026-07-22-link-records.md, raw/articles/2026-05-27-link-records.md]
---

# GGUF

GGUF (GGML Unified Format) is the single-file binary format created for [[llama.cpp]] to package quantized model weights together with metadata and Jinja chat templates for [[Local AI]] runtimes.

While GGUF eliminated pickle-deserialization risks common in legacy PyTorch checkpoints, December 9's Security coverage showed that GGUF is still a [[Supply Chain Security]] surface: Malspark documented five taken-down [[Hugging Face]] repos where one appended a Windows stealer after the final tensor and others embedded malicious chat templates that hijack shell-equipped [[Coding Agents]].

## Mentioned In

- [[Sovereign AI Club - January 6, 2027]]: **Open model releases**.
- [[Sovereign AI Club - December 9, 2026]]: **Malicious GGUFs on Hugging Face hide Windows stealers and agent-hijacking templates** and **Ben Carman releases Spellbreaker and uncensors Qwen4-35B-A3B down to 0.6% refusals**.
- [[Sovereign AI Club - September 30, 2026]]: **Splash vs mlx-serve: rival benchmarks, real fixes**.
- [[Sovereign AI Club - August 26, 2026]]: **Flash-Next 125B does 250k context on a 24GB 4090**.
- [[Sovereign AI Club - July 22, 2026]]: **Open model releases**.
- [[Sovereign AI Club - May 27, 2026]]: **Multi-token prediction goes mainstream**.

## Related

- [[llama.cpp]]
- [[Hugging Face]]
- [[Unsloth]]
- [[Local AI]]
- [[Supply Chain Security]]
- [[Agent Security]]
- [[Open Models]]
