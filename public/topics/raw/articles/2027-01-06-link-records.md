---
title: Sovereign AI Club - January 6, 2027 - Link Records
created: 2026-12-24
updated: 2026-12-28
type: summary
tags: [source-record]
sources: []
---

# Sovereign AI Club - January 6, 2027 - Link Records

Topic sources for [[Sovereign AI Club - January 6, 2027]]. Topic sources accessed and verified December 24–28, 2026. X post text was read through FxTwitter and verified against the live dashboard and JSON metadata feeds (`data/meta.json` and `data/states-meta.json`); canonical URLs are preserved. Open-source risk ratings remain attributed to the Open Intelligence Foundation as non-legal editorial assessments. No full third-party text is archived.

- Official public Signal group: https://signal.group/#CjQKIIM2H4OE6vOvrGqi5aMPOgQWPRU6boBJvVhJVhbb2N-pEhC1hNgAqbQ9Tc_7g5KeE3XR

## Local Builds & Projects

### Austin builder open-sources 46 MB speech model Peel Listen 1

- Source: https://huggingface.co/BananaPeelLabs/peel-listen-1 (BananaPeelLabs / Jacob Kuchinsky; Apache 2.0 65M Zipformer speech-to-text model fine-tuned from SpeedASR-v1-65M in ~2h on one DGX Spark into 46 MB 4-bit and 71 MB 8-bit sherpa-onnx builds; accessed 2026-12-28)
- Source: https://huggingface.co/spaces/BananaPeelLabs/peel-listen-1 (Live in-browser local WebAssembly/ONNX demo downloading 61 MB; accessed 2026-12-28)
- Source: https://peel.bot/ (Peel local-first voice home assistant product page; accessed 2026-12-28)
- Post: https://x.com/jacob_thebanana/status/2137388184409391244 (Jacob Kuchinsky, Austin TX; posted 2026-12-28; announces Peel Listen 1 with 93.2% self-run accuracy across seven public Open ASR English tests at 46 MB and ~0.2s per 10s CPU audio)

## Agent Infrastructure

### microGPT-Blood hits 10M tok/s on one M5 Pro core

- Repo: https://github.com/vixhal-baraiya/microgpt-blood (Vishal Baraiya; MIT-licensed single-file dependency-free Blood implementation of Andrej Karpathy's 4,192-parameter microGPT; accessed 2026-12-24)
- Source: https://github.com/vixhal-baraiya/microgpt-blood/blob/main/docs/PERFORMANCE.md (Performance breakdown; accessed 2026-12-24; documents 10,036,060 tok/s median across 9 runs, ~434 cycles/token on one Apple M5 Pro thread, column-packed weights, interleaved heads, prefix table, Schraudolph's fast exp within 7%, and `--lto full` on Blood 0.0.22 + Clang 16+)
- Post: https://x.com/TheVixhal/status/2136125415760744689 (Vishal Baraiya; posted 2026-12-24; announces microGPT in pure Blood hitting 10M tok/s on one Apple M5 Pro core with demo video)

## Models & Research

### Open model releases

- Source: https://huggingface.co/Ash-Eriga/Inkling-2-Mini-Thinkingless (Ash Eriga; Apache 2.0 drop-in merged checkpoint and 9.4 MB F32 rank-1 LoRA patching 5 BF16 `attn.wo_ud` layers of Thinking Machines' Inkling-2-Mini; accessed 2026-12-26; reports -35% GPQA thinking tokens at high effort and 80.6% LiveCodeBench v6 at xhigh on single-seed Tinker LoRA evals, with merged GPU re-benchmarks and GGUFs pending)
- Post: https://x.com/Ash_Eriga/status/2136820864939147516 (Ash Eriga; posted 2026-12-26; announces Inkling 2 Mini Thinkingless with demo video and notes GGUFs coming soon)

## Security

### Anthropic disables hidden "Umber Finch" scanner in Claude Desktop

- Repo: https://github.com/LiteLoaderCC/claude-risk-control-report (LiteLoaderCC technical teardown; accessed 2026-12-28; documents `umber-finch` encrypted Wasm module in Windows Claude Desktop 20.3155.1 executing 153 native queries for a 136-field report offline, plus Claude Code CLI telemetry to `api.anthropic.com` even when `ANTHROPIC_BASE_URL` is overridden)
- Post: https://x.com/addyosmani/status/2137276318526148657 (Addy Osmani, Anthropic; posted 2026-12-27; 1.95M views; confirms limited Claude Desktop test to detect account farms and resellers, states it did not read chats, and says Anthropic turned off the test)
- Post: https://x.com/LuminaBench/status/2137338478006243753 (Lumina; posted 2026-12-28; 662K views; summarizes decrypted Umber Finch scanner fields with the LiteLoaderCC query table)
- Post: https://x.com/WildVariable01/status/2137028909870858703 (WildVariable01; posted 2026-12-26; 11.6K likes; viral breakdown linking LiteLoaderCC's Windows 153-query / 136-field Umber Finch findings)

### Mistral confirms intrusion in Vibe sandboxes created November 3–4

- Source: https://www.cyberattaque.org/cyberattaque-mistral-ai-confirme-une-intrusion-dans-vibe/ (Cyberattaque.org exclusive; published 2026-12-27; quotes Mistral AI's December 24 user notification confirming unauthorized access to a limited number of Vibe Code / Vibe Work cloud sandboxes created November 3–4, 2026, inability to confirm exact copied contents, and undisclosed victim count)
- Post: https://x.com/CyberattaqueOrg/status/2137152677259719017 (Cyberattaque.org; posted 2026-12-27; summarizes Mistral AI's December 24 Vibe intrusion notice covering potentially exposed GitHub repos, confidential files, chat histories, and API keys/tokens)

## Big Tech Moves

### Open Intelligence Foundation launches a free AI legislation tracker

- Dashboard: https://legislationtracker.ai/ (OIF AI Legislation Tracker; accessed 2026-12-24; tracks 4,411 federal and state AI bills across 2017–2026 with open-source risk ratings, labeled not legal advice)
- Dashboard: https://legislationtracker.ai/federal (Federal AI Legislation Dashboard; accessed 2026-12-24; scans 88,328 GovInfo federal bills across the 115th–119th Congresses, tracking 932 AI bills including 544 in the 119th Congress and 19 enacted laws)
- Post: https://x.com/matthew_d_white/status/2136195141467869325 (Matt White, Open Intelligence Foundation; posted 2026-12-24; announces the free public AI legislation tracker and pledges it will remain free)
- Post: https://x.com/open_intel_fdn/status/2136190933888872882 (Open Intelligence Foundation launch thread; posted 2026-12-24; outlines full-stack AI legislation tracking from energy and chips through open-weight models)

### Anthropic staffer deletes "government to rule over you" reply

- Post: https://x.com/mgrczyk/status/2136567667167309981 (Michael Graczyk, Anthropic employee; posted 2026-12-25; 1.37M views; quotes Nous Research's "No" to Sam Altman and attributes open-source anti-regulation stances to "sub-frontier" selection bias)
- Post: https://x.com/mgrczyk/status/2136950301697425592 (Michael Graczyk; posted 2026-12-26; replies to Jeremy Howard and Nathan Lambert clarifying he wasn't dismissing outside experience)
- Post: https://x.com/FracSlap/status/2136982705506324757 (Collin McLelland; posted 2026-12-27; shares screenshot of Graczyk's subsequently deleted Dec 25 reply to Ben Carman stating "I want the government to rule over you")
- Post: https://x.com/benthecarman/status/2137092372907598281 (Ben Carman; posted 2026-12-27; follow-up arguing citizens are supposed to rule over the government, not vice versa)
- Post: https://x.com/marksoares/status/2136950243736326203 (Mark Soares; posted 2026-12-26; viral trolley-problem meme contrasting frontier-lab longtermist safety framing ("theoretical people") against real users)

### Eric S. Raymond targets Anthropic with OSAI Defense, rejects MIT-NC

- Source: https://osaidefense.org/ (OSAI Defense; accessed 2026-12-27; grassroots open-weight AI advocacy coalition and policy tracker founded by Eric S. Raymond)
- Source: https://openwaldo.org/ (OpenWALDO; accessed 2026-12-27; open-source AI build-chain project highlighted by Eric S. Raymond)
- Post: https://x.com/esrtweet/status/2136972234971394399 (Eric S. Raymond, part 1/2; posted 2026-12-26; "A plan for defeating Anthropic" criticizing Anthropic's regulatory push and dismissing the MIT-NC license)
- Post: https://x.com/esrtweet/status/2136972240801423529 (Eric S. Raymond, part 2/2; posted 2026-12-26; outlines OSAI Defense lobbying, planned First Amendment legal fund, local open-weight disruption, and OpenWALDO)
- Post: https://x.com/esrtweet/status/2136786257153868116 (Eric S. Raymond; posted 2026-12-26; argues MITNC 1.1 violates Open Source Definition Clauses 5 and 6 while quoting MITNC creator Mladen Lotar's 17k+ repo adoption tally)
- Post: https://x.com/sysxplore/status/2137108708911890453 (sysxplore; posted 2026-12-27; summarizes Eric S. Raymond's anti-Anthropic plan, legal fund, and MIT-NC rejection)
