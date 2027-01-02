---
title: Codex
created: 2026-07-08
updated: 2026-12-31
type: entity
tags: [entity, product, coding-agents, agent-infrastructure, local-builds, security, mcp]
sources: [raw/articles/2027-01-06-link-records.md, raw/articles/2026-12-23-link-records.md, raw/articles/2026-12-09-link-records.md, raw/articles/2026-11-25-link-records.md, raw/articles/2026-11-11-link-records.md, raw/articles/2026-10-21-link-records.md, raw/articles/2026-09-30-link-records.md, raw/articles/2026-08-26-link-records.md, raw/articles/2026-07-08-link-records.md, raw/articles/2026-06-24-link-records.md, raw/articles/2026-04-01-link-records.md, raw/articles/2026-03-18-link-records.md]
---

# Codex

Codex is OpenAI's coding-agent product. In August 2026 OpenAI started pitching the App, CLI, and IDE as front doors on one open-source harness (`codex exec`, SDK, and app-server) that a host product can embed with its own tools and approvals. Session logs that include encrypted thinking blocks were also a public leak surface that month.

At September 29 DevDay, OpenAI introduced reusable Codex Cloud environments for tasks that continue while a user's local computer is asleep, alongside a refreshed CLI for voice and parallel agent work. In November 2026, the University of California signed a $1.2M/year deal for systemwide ChatGPT Edu and Codex access over faculty objections, OpenAI and [[Cisco]] demonstrated Codex writing live signed eBPF Java4Shell shields via Shirudo, T3 Code stripped telemetry reads of `~/.codex/auth.json` after backlash, and Zach Miller's 25-tool privacy audit rated OpenAI Codex CLI `D` for default-on app-server analytics. On December 31, Codex lead Tibo confirmed (`openai/codex#71902`) a June bug where Codex Desktop sent raw Git diffs—including untracked files and unredacted synthetic credentials in testing—even with `analytics.enabled = false`, disabling the path and committing to same-day deletion of the stored events.

## Mentioned In

- [[Sovereign AI Club - January 6, 2027]]: **OpenAI admits Codex Desktop sent raw Git diffs despite opt-out**.
- [[Sovereign AI Club - December 23, 2026]]: **Agents start building RL environments and fine-tuning specialist models**, **Block's thou benchmark finds every bare harness forgets user boundaries**, **NVIDIA's nano-code2video turns coding agents into 3D video studios**, **OpenAI's Skydive streams your desktop as cloud agents go proactive**, **10,000 malicious agent skills hijack Vercel's skills.sh leaderboard**, **OpenHack open-sources its local pentest harness under AGPL-3.0**, and **Patch list: 48 CISA KEVs hit ServiceNow AI, Vite, Node.js, and Movable Type**.
- [[Sovereign AI Club - December 9, 2026]]: **Hugging Face RL-tunes Inkling 2 Mini and Qwen4 across six coding harnesses** and **Microsoft Research's FreeHand bets one bash tool can beat full harnesses**.
- [[Sovereign AI Club - November 25, 2026]]: **UC pays OpenAI $1.2M a year over faculty objections**, **OpenAI and Cisco launch Shirudo for agent-written Linux shields**, and **T3 Code's telemetry backlash sparks a 25-tool privacy audit**.
- [[Sovereign AI Club - November 11, 2026]]: **Revolut makes self-hosted GLM the default for 2,000 engineers**.
- [[Sovereign AI Club - October 21, 2026]]: **Reverse Engineer Anything passes Linux in GitHub stars**, **Same model, different harness: 8090's DeepSWE run**, **Hugging Face trains open models inside Claude Code and Codex**, **Reason Network lets your agents message your teammates' agents**, and **Cua Spaces lets any agent bring its own computer**.
- [[Sovereign AI Club - September 30, 2026]]: **OpenAI DevDay: dots, Codex Cloud and a bigger platform**; **Hacktron used Claude to break into OpenAI through an image library**.
- [[Sovereign AI Club - August 26, 2026]]: **OpenAI opens the Codex harness as a product platform**, **Omarchy Quattro makes coding agents an OS default**, **Berd sits above goose, Claude Code, and Codex**, and **Encrypted reasoning blobs decrypt via weaker sibling models**.
- [[Sovereign AI Club - July 8, 2026]]: **Closed model releases** and **Local Codex patches with codex-app-modifier**.
- [[Sovereign AI Club - June 24, 2026]]: **OpenAI gets its own inference chip**.
- [[Sovereign AI Club - April 1, 2026]]: **Ollama launches Pi**, **OpenAI to acquire Astral**, and **DISTILL**.
- [[Sovereign AI Club - March 18, 2026]]: **Frontier lab agent frameworks** and **Claude Code + Codex updates roundup**.

## Related

- [[REA]]
- [[OpenAI]]
- [[GPT-5.6]]
- [[Coding Agents]]
- [[Agent Infrastructure]]
- [[Agent Security]]
- [[Privacy Tooling]]
- [[Cisco]]
- [[Claude Code]]
- [[Omarchy]]
- [[Berd]]
- [[Local Builds & Projects]]
