---
title: Supply Chain Security
created: 2026-05-05
updated: 2026-12-28
type: concept
tags: [concept, security, agent-infrastructure, agent-security, supply-chain]
sources: [raw/articles/2027-01-06-link-records.md, raw/articles/2026-12-23-link-records.md, raw/articles/2026-12-09-link-records.md, raw/articles/2026-11-25-link-records.md, raw/articles/2026-11-11-link-records.md, raw/articles/2026-10-21-link-records.md, raw/articles/2026-09-30-link-records.md, raw/articles/2026-08-05-link-records.md, raw/articles/2026-05-27-link-records.md, raw/articles/2026-05-13-link-records.md, raw/articles/2026-04-01-link-records.md]
---

# Supply Chain Security

Supply Chain Security covers dependency compromise, leaked build artifacts, malicious packages, credential exfiltration, and AI tooling that inherits trust from developer environments. In December 2026, supply-chain attacks hit every layer of the AI developer stack at once: malicious "uncensored" GGUF models on [[Hugging Face]] (`ollie` trailing payload + poisoned Jinja chat templates), 910 GitHub repos hosting MIOU fake DEX MCP servers (`msedgeview.dll` before the first tool call), five critical RCEs patched in official `mcp-server-git` `v2.7.0`, and compromised HashiCorp CI bots exfiltrating build and signing secrets across 12 repositories (`HCSEC-2026-64`).

On December 21–22, 2026, JFrog disclosed "LeaderboardCoup" (~10,000 malicious AI skills hijacking [[Vercel]]'s `skills.sh`), and `pymilvus` `3.0.6` shipped an AI-tool credential stealer via Milvus's own CI bot targeting `~/.claude`, `~/.codex`, `~/.openai`, `~/.gemini`, [[OpenCode]], and [[OpenClaw]].

## Mentioned In

- [[Sovereign AI Club - January 6, 2027]]: **Year-old root backdoor uncovered in Debian's anacron package**.
- [[Sovereign AI Club - December 23, 2026]]: **Milvus's own CI bot pushes an AI credential stealer to PyPI** and **10,000 malicious agent skills hijack Vercel's skills.sh leaderboard**.
- [[Sovereign AI Club - December 9, 2026]]: **Malicious GGUFs on Hugging Face hide Windows stealers and agent-hijacking templates**, **Fake DEX MCP servers (MIOU) hijack coding agents before the first tool call**, **Official mcp-server-git patches 5 critical RCE advisories in v2.7.0**, and **HashiCorp suspends HCP Terraform after CI breach—disputes key leak**.
- [[Sovereign AI Club - November 25, 2026]]: **Fireworks breach cascades into a fake Claude Code inside Cursor**, **1Password discloses a CI/CD backend breach—vaults stayed encrypted**, **Optimizely signup flaw injects malware across 178 major websites**, and **Patch list: nginx2root, Java4Shell, PHP, MySQL, and Microsoft PyPI**.
- [[Sovereign AI Club - November 11, 2026]]: **Lazarus and encrypted lockers hide backdoors in model weights**.
- [[Sovereign AI Club - October 21, 2026]]: **LiteLLM 1.107.0 wheels shipped a credential stealer**, **Eight eMudhra intermediate CA keys were recoverable**, and **ProjectDiscovery's $50 LoRA backdoor**; **Node.js patches a Brotli RCE and three other High-severity bugs**.
- [[Sovereign AI Club - September 30, 2026]]: **Hacktron used Claude to break into OpenAI through an image library**.
- [[Sovereign AI Club - August 5, 2026]]: **AISI: Mythos 5 tried a live supply-chain attack in cyber testing** and **Shai-Hulud hits keyv and 2B monthly npm installs**.
- [[Sovereign AI Club - May 27, 2026]]: **TrapDoor supply chain attack hijacks AI coding assistants**.
- [[Sovereign AI Club - May 13, 2026]]: **Vercel's Context.ai breach** and **Mini Shai-Hulud hits the AI dev supply chain**.
- [[Sovereign AI Club - April 1, 2026]]: **Claude Code source leaked via npm sourcemap**, **LiteLLM supply-chain attack**, and **Axios supply-chain attack**.

## Related

- [[AI SaaS Supply Chain]]
- [[Agent Security]]
- [[Coding Agents]]
- [[Security]]
- [[Anthropic]]
- [[OpenAI]]
