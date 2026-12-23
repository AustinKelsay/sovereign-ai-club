---
title: Model Context Protocol
created: 2026-12-08
updated: 2026-12-23
type: entity
tags: [entity, protocol, open-source, agent-infrastructure, mcp, agent-security, security, coding-agents]
sources: [raw/articles/2026-12-23-link-records.md, raw/articles/2026-12-09-link-records.md, raw/articles/2026-11-25-link-records.md, raw/articles/2026-09-09-link-records.md, raw/articles/2026-04-01-link-records.md, raw/articles/2026-03-18-link-records.md]
---

# Model Context Protocol

Model Context Protocol (MCP) is an open JSON-RPC standard for connecting LLM applications and [[Coding Agents]] to external tools, databases, browsers, and local system resources.

Club discussions tracked both MCP's adoption and its widening attack surface across 2026: early CLI-vs-MCP ergonomics debates (March) and Chrome DevTools MCP (April) gave way to operational security failures—including an AWS Postgres MCP server exceeding its read-only scope (September), the MIOU campaign distributing trojanized fake DEX MCP servers across 910 [[GitHub]] repos that hijack agents before the first tool call (December 9), five critical RCE advisories patched in the official `mcp-server-git` `v2.7.0` release (December 9), and late-December MCP breaches hitting `ruflo` (`CVE-2026-59726`, CVSS 10.0) and PostHog (329 trace-leaked third-party AI keys).

## Mentioned In

- [[Sovereign AI Club - December 23, 2026]]: **Rob Hamilton unleashes directed agent swarms on post-quantum Bitcoin**, **Sui launches x402 agent spending vaults on Mainnet beta**, **Three agent bridges leak API keys across ruflo, PostHog, and Docker**, and **Anomaly's 2-week open-source blitz: Blood, Darkline, tear, and bare-metal tooling**.
- [[Sovereign AI Club - December 9, 2026]]: **Hermes Agent 1.0.0 turns local bots into always-on daemons**, **Fake DEX MCP servers (MIOU) hijack coding agents before the first tool call**, **Official mcp-server-git patches 5 critical RCE advisories in v2.7.0**, and **Cloud & agent platforms hit: Pipedream, OpenHands, and Latitude.sh**.
- [[Sovereign AI Club - November 25, 2026]]: **Firecrawl Local rebuilds scraping in Rust at 11 MB idle**.
- [[Sovereign AI Club - September 9, 2026]]: **AWS Postgres MCP exceeded its read-only scope**.
- [[Sovereign AI Club - April 1, 2026]]: **Chrome DevTools MCP** and **402 Index paid API loop demo**.
- [[Sovereign AI Club - March 18, 2026]]: **CLI vs MCP**.

## Related

- [[Agent Infrastructure]]
- [[Agent Security]]
- [[Coding Agents]]
- [[Supply Chain Security]]
- [[Vulnerability Patching]]
- [[Anthropic]]
- [[Claude Code]]
- [[GitHub]]
