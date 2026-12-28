---
title: Model Uncensoring
created: 2026-12-08
updated: 2026-12-28
type: concept
tags: [concept, models-research, local-ai, open-models, uncensoring, security, fine-tuning]
sources: [raw/articles/2027-01-06-link-records.md, raw/articles/2026-12-09-link-records.md, raw/articles/2026-11-25-link-records.md, raw/articles/2026-11-11-link-records.md, raw/articles/2026-08-26-link-records.md, raw/articles/2026-05-27-link-records.md]
---

# Model Uncensoring

Model Uncensoring covers post-training weight-editing, directional abliteration, and preference-optimization techniques used to remove spurious refusals from [[Open Models]] without degrading reasoning accuracy, tool calling, or prompt-injection resistance.

Across 2026 meetups, Sovereign AI Club tracked the progression from brittle heuristics to surgical weight updates: `Ostrich LLMs` (May 27), [[Abliterlitics]] auditing side effects of abliteration (August 26), [[Railway]]'s post-mortem citing abliterated models in $740K of stolen AI spend (November 11), [[Nous Research]]'s Arete-27B (November 11), [[Ben Carman]] uncensoring [[Inkling|Inkling 2 Mini]] without breaking tool calling alongside an audit of repackaged "uncensored" repos (November 25), and December 9's trio—Ben's MIT-licensed [[Spellbreaker]] (Zero-SFT Bounded-IPO on 100 attention projections taking [[Qwen|Qwen4-35B-A3B]] to 0.63% refusals), the passing of [[Heretic]] creator Philipp Weidmann (`p-e-w`), and CrowdStrike attributing Apereo CAS intrusions with moderate confidence to a custom uncensored [[GLM]].

## Mentioned In

- [[Sovereign AI Club - January 6, 2027]]: **Open model releases**.
- [[Sovereign AI Club - December 9, 2026]]: **Ben Carman releases Spellbreaker and uncensors Qwen4-35B-A3B down to 0.6% refusals**, **Heretic creator Philipp Weidmann (p-e-w) dies after archiving the repo**, **CrowdStrike links Apereo CAS breaches to a reportedly GLM-based model**, and **Ben Carman live demo: Spellbreaker & surgical uncensoring**; **Malicious GGUFs on Hugging Face hide Windows stealers and agent-hijacking templates**.
- [[Sovereign AI Club - November 25, 2026]]: **Ben Carman uncensors Inkling 2 Mini without breaking tool calling** and **Uncensored models: most are repacks, and Pliny's 10-word hack misfired**.
- [[Sovereign AI Club - November 11, 2026]]: **Nous's Arete-27B strips CCP talking points from Qwen3.8-27B** and **Railway's final report: abliterated models and $740,000 of stolen AI spend**.
- [[Sovereign AI Club - August 26, 2026]]: **Abliterlitics measures what abliteration actually changed**.
- [[Sovereign AI Club - May 27, 2026]]: **Ostrich LLMs**.

## Related

- [[Spellbreaker]]
- [[Heretic]]
- [[Abliterlitics]]
- [[Inkling]]
- [[Ben Carman]]
- [[Mechanistic Interpretability]]
- [[Open Models]]
- [[Local AI]]
- [[Agent Security]]
