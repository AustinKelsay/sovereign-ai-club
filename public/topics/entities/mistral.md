---
title: Mistral
created: 2026-07-08
updated: 2026-12-27
type: entity
tags: [entity, company, model, models-research, open-source, open-models]
sources: [raw/articles/2027-01-06-link-records.md, raw/articles/2026-12-23-link-records.md, raw/articles/2026-12-09-link-records.md, raw/articles/2026-11-11-link-records.md, raw/articles/2026-10-21-link-records.md, raw/articles/2026-07-22-link-records.md, raw/articles/2026-07-08-link-records.md, raw/articles/2026-05-13-link-records.md, raw/articles/2026-03-18-link-records.md, raw/articles/2026-09-09-link-records.md]
---

# Mistral

Mistral is a recurring open-model and developer-ecosystem entity for Sovereign AI Club, appearing through model releases, specialized research models, and supply-chain incidents around AI packages.

Mistral’s changelog marks OCR 4.1 generally available on August 31, 2026 after its July release. The September meetup covers that availability change. On October 20, 2026, Voxtral 3 shipped as a public-preview speech API and voice-agent SDK. The announcement offers self-deploy, and the public docs do not link a weight download.

Mistral released the Mistral Large 4 weights on October 29, 2026, after an October 6 API preview: about 1 trillion parameters with 49 billion active (52 billion including embeddings and output layers), under the Mistral Ecosystem Open-Weight license, which requires a separate commercial license for Model-as-a-Service businesses.

On December 17, 2026, Mistral and [[NVIDIA]]'s [[Nemotron]] Coalition released Mistral 5 Flash Preview (422.1B total, 24.1B active) and Mistral 5 Nano Preview (95.2B total, 6.7B active)—codenamed NemoChonk—via BitTorrent magnet links and Hugging Face in MXFP4 with 1M-token text+vision context. Both use the non-OSI Mistral 5 Ecosystem Open-Weight License ("MEOW"), requiring a separate commercial agreement for MaaS providers or organizations over $1B in annual revenue. Follow-up weight audits by `@adamheimann` and Aktor Lab (`weight-xray`) found 21.9M dead `±0.0` neurons in NemoChonk-Flash (peaking at 75.6% in Layer 16) and similar collapse in NemoChonk-Nano—while 3 years of prior Mistral flagships stayed spotless—tracing the failure to squared ReLU inside a 512-expert top-10 MoE snapping idle neurons to exact MXFP4 zeros.

On December 22, 2026, Mistral launched Mistral Discovery—an open-science research team partnering with CERN, CNRS, INRIA, and ASML to share methods, datasets, and thinking traces—positioning itself against closed-lab research restrictions even as Mistral 5 remains under its non-OSI MEOW license.

In a December 24, 2026 user notification reported by Cyberattaque.org on December 27, Mistral confirmed unauthorized third-party access to a limited number of Vibe Code and Vibe Work cloud [[Agent Sandboxing|sandboxes]] created on November 3–4, 2026—noting that GitHub repos, documents, chats, and API keys/tokens may have been exposed, urging users to rotate exposed credentials, and stating it could not confirm exact copied contents while leaving the affected user count undisclosed.

## Mentioned In

- [[Sovereign AI Club - January 6, 2027]]: **Mistral confirms intrusion in Vibe sandboxes created November 3–4**.
- [[Sovereign AI Club - December 23, 2026]]: **Open model releases**, **Aktor Lab finds 33 GiB of dead zeros in Mistral 5**, and **Mistral launches Mistral Discovery for open science as frontier labs gatekeep research**.
- [[Sovereign AI Club - December 9, 2026]]: **Open model releases**.
- [[Sovereign AI Club - November 11, 2026]]: **Open model releases**.
- [[Sovereign AI Club - October 21, 2026]]: **Closed model releases**.
- [[Sovereign AI Club - September 9, 2026]]: **Mistral raises €3B for sovereign AI**.
- [[Sovereign AI Club - September 9, 2026]]: **Closed model releases**.
- [[Sovereign AI Club - July 22, 2026]]: **Open model releases**; **The AI safety leaderboard tops out at C+**.
- [[Sovereign AI Club - July 8, 2026]]: **Open model releases**.
- [[Sovereign AI Club - May 13, 2026]]: **Mini Shai-Hulud hits the AI dev supply chain**.
- [[Sovereign AI Club - March 18, 2026]]: **Open model releases**.

## Related

- [[Open Models]]
- [[Models & Research]]
- [[Supply Chain Security]]
- [[Leanstral]]
- [[Agent Security]]
- [[AI SaaS Supply Chain]]
