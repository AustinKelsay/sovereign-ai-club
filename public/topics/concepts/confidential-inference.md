---
title: Confidential Inference
created: 2026-12-08
updated: 2026-12-23
type: concept
tags: [concept, privacy, security, cryptography]
sources: [raw/articles/2026-12-23-link-records.md, raw/articles/2026-12-09-link-records.md, raw/articles/2026-11-25-link-records.md, raw/articles/2026-11-11-link-records.md, raw/articles/2026-08-26-link-records.md]
---

# Confidential Inference

Confidential Inference covers hardware-isolated execution (TEEs such as AWS Nitro, Intel TDX, AMD SEV, and NVIDIA Confidential Computing), cryptographic inference (FHE and ZK proofs), and verifiable Zero Data Retention (ZDR) promises intended to let users run remote models without trusting the host operator with plaintext prompts or logs.

Across late 2026, Sovereign AI Club coverage exposed recurring gaps between marketing claims and cryptographic reality: V12 broke [[Signal]]'s SGX contact-discovery enclave (August), an [[SGLang]] bug breached NEAR AI's confidential inference stack (November 11), Dragos's canary prompts exposed broken ZDR flags across router resellers (November 25), [[Venice]] admitted its Phala-routed E2EE decrypted in a GPU-less TDX gateway before forwarding plaintext over TLS while Zoan's audit caught 24/32 matched external routes (December 9), Belfort's Bel-0 FHE demo ran Llama 3.1 8B at 1.7 tok/s across eight B200s with a shared demo key (December 9), Daniel Kang's UIUC lab broke six TEE attestation stacks with 18 PoCs before releasing Confine for formally verified ZDR inside [[Amazon|AWS]] Nitro enclaves, and on December 17–18 [[Anthropic]] sped up its unaudited `FlashProve` zkSNARK prover ~30× while [[Vercel]] launched Audited ZDR alongside Anthropic's customer-bucket EFS ZDR beta.

## Mentioned In

- [[Sovereign AI Club - December 23, 2026]]: **Provable inference & ZDR reality check: FlashProve gets 30× faster as Vercel Audited ZDR clashes with Anthropic's "EFS ZDR"**.
- [[Sovereign AI Club - December 9, 2026]]: **Venice AI caught routing "self-hosted" private traffic through third parties**, **Belfort's Bel-0 FHE demo and Arcium Blackthorn test private-inference hype**, **UIUC breaks six TEE attestation stacks—then ships formally verified ZDR**, and **Alex Gladstein frames open weights as the second Crypto War**.
- [[Sovereign AI Club - November 25, 2026]]: **Canary prompts expose broken Zero Data Retention across AI routers**, **Anthropic moves 30-day safety logs to your cloud as "ZDR"**, and **Maple AI raises $5.3M for verifiable, encrypted private AI**.
- [[Sovereign AI Club - November 11, 2026]]: **AWS Nitro Sandboxes and Google's TPU 8tx put agents in hardware-isolated boxes** and **NEAR AI's confidential inference was breached through an SGLang bug**.
- [[Sovereign AI Club - August 26, 2026]]: **V12 breaks Signal's SGX contact-discovery enclave**.

## Related

- [[Privacy Tooling]]
- [[Security]]
- [[Venice]]
- [[Maple AI]]
- [[OpenRouter]]
- [[Amazon]]
- [[Google]]
- [[NVIDIA]]
- [[Signal]]
- [[Local AI]]
