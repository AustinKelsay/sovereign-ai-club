---
title: Unkernel
created: 2026-12-08
updated: 2026-12-08
type: entity
tags: [entity, product, open-source, agent-infrastructure, local-ai, agent-security, sandboxing]
sources: [raw/articles/2026-12-09-link-records.md]
---

# Unkernel

Unkernel is Pooya Parsa's (`pi0`) open-source project that boots an unmodified Linux kernel (Linux `7.3.8` in `v0.3`) and userland desktop inside a browser tab via WebAssembly with zero cloud backend.

By December 2026, Unkernel `v0.3` demos ran WebUSB, Bluetooth, camera pass-through, Tailscale networking, Alpine Linux, Docker Hub `node:24-alpine` containers, an Android 17 build (`wasmdroid.dev`), and an early [[OpenCode]] browser AI folder integration. Independent hands-on testing by *The Register* and `SXZ.io` noted real-world execution overhead (roughly 35x slower Python workloads under WASM emulation), positioning Unkernel as a client-side isolation sandbox rather than a native compute replacement.

## Mentioned In

- [[Sovereign AI Club - December 9, 2026]]: **Unkernel v0.3 boots a real Linux 7.3.8 kernel and desktop inside a browser tab**.

## Related

- [[Agent Infrastructure]]
- [[OpenCode]]
- [[Local AI]]
- [[Privacy Tooling]]
- [[Security]]
