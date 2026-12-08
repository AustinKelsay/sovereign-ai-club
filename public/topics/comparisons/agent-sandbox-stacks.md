---
title: Agent Sandbox Stacks
created: 2026-12-08
updated: 2026-12-08
type: comparison
tags: [concept, agent-infrastructure, agent-security, sandboxing, security]
sources: [raw/articles/2026-12-09-link-records.md, raw/articles/2026-11-25-link-records.md, raw/articles/2026-11-11-link-records.md, raw/articles/2026-09-30-link-records.md, raw/articles/2026-08-05-link-records.md, raw/articles/2026-06-24-link-records.md]
---

# Agent Sandbox Stacks

Side-by-side comparison of the major [[Agent Sandboxing]] architectures covered at Sovereign AI Club across June–December 2026.

| Stack | Isolation Layer | Host / Runtime | Key Tradeoff | Meetup Coverage |
| --- | --- | --- | --- | --- |
| [[Apple Container]] | Native lightweight [[Linux]] microVMs | macOS / Apple Silicon | Local-first Mac ergonomics; macOS-only | [[Sovereign AI Club - June 24, 2026]] |
| [[Cloudflare OS]] | Sandstorm-inspired capability grains | [[Cloudflare]] edge / web | Fine-grained capability model; tied to Cloudflare runtime | [[Sovereign AI Club - August 5, 2026]] |
| [[NVIDIA]] DPU kill switch | Hardware DPU policy plane | Data-center / rack GPUs | Out-of-band hardware enforcement; enterprise silicon | [[Sovereign AI Club - September 30, 2026]] |
| [[Amazon]] Nitro / [[Google]] TPU 8tx | Cloud hardware enclaves & isolated accelerators | AWS / GCP | Strong hardware isolation; cloud-provider custody and attestation risk | [[Sovereign AI Club - November 11, 2026]] |
| Google Agent Substrate & NVIDIA OpenShell (CNCF) | Open Kubernetes / container sandbox spec | Self-hosted or cloud Linux | Vendor-neutral standard; still relies on host kernel hygiene | [[Sovereign AI Club - November 25, 2026]] |
| [[Unkernel]] v0.3 | Full [[Linux]] 7.3.8 kernel + desktop in WebAssembly | Browser tab | Zero local install and browser boundary; performance ceiling vs native VM | [[Sovereign AI Club - December 9, 2026]] |

## Related

- [[Agent Sandboxing]]
- [[Agent Security]]
- [[Confidential Inference]]
- [[Browser & Computer Use]]
- [[Linux]]
- [[Apple Container]]
- [[Cloudflare OS]]
- [[Unkernel]]
