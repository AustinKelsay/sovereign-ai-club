---
title: Sovereign AI Club - January 6, 2027 - Link Records
created: 2026-12-24
updated: 2027-01-01
type: summary
tags: [source-record]
sources: []
---

# Sovereign AI Club - January 6, 2027 - Link Records

Topic sources for [[Sovereign AI Club - January 6, 2027]]. Topic sources accessed and verified December 24, 2026–January 1, 2027. X post text was read through FxTwitter and verified against the live dashboard and JSON metadata feeds (`data/meta.json` and `data/states-meta.json`); canonical URLs are preserved. Open-source risk ratings remain attributed to the Open Intelligence Foundation as non-legal editorial assessments. No full third-party text is archived.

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

### Vercel open-sources vgpu so agents can test 3D shaders headless

- Blog: https://vercel.com/blog/building-vgpu-a-webgpu-library-designed-by-and-for-agents (Vercel; published 2026-12-24; details building TypeScript WebGPU library `vgpu` on Chrome Dawn + Linux CPU rendering so coding agents can inspect and assert pixel output without a GPU)
- Repo: https://github.com/vercel-labs/vgpu (Vercel Labs; MIT-licensed TypeScript WebGPU library for browsers and Node.js; ~2,992 stars; accessed 2026-12-28)
- Post: https://x.com/vercel_dev/status/2136156187091427839 (Vercel Developers; posted 2026-12-24; announces `vgpu` with shader demo video)

### Earendil ships Pi Roam alpha for multiplayer self-hosted agent apps

- Source: https://pi.dev/roam (Earendil; accessed 2026-12-28; Pi Roam alpha product page covering self-hosted desktop/server multiplayer agentic apps, Viewer-to-Admin roles, and optional paid Radius relay)
- Post: https://x.com/pidotdev/status/2135058615635677524 (Pi; posted 2026-12-21; 693K views; launches Pi Roam with demo video)

## Models & Research

### Open model releases

- Blog: https://www.arcee.ai/blog/introducing-neo-flash-base-and-neo-lite-base (Arcee AI; published 2027-01-01; details 426B looped ultra-sparse MoE Neo-Flash-Base with 7.04B single-pass / 13.19B looped activations, top-4 of 576 experts, 512K context, trained on 18T tokens in ~19 days across 2,016 GB300s with Astromech auto-repairing 92% of outages, plus 206B / 4.07B-active Neo-Lite-Base trained on 65T tokens)
- Source: https://huggingface.co/arcee-ai/Neo-Flash-Base (Arcee AI; OpenMDW permissive license; 426B looped ultra-sparse MoE base model; accessed 2027-01-01)
- Source: https://huggingface.co/arcee-ai/Neo-Lite-Base (Arcee AI; OpenMDW permissive license; 206B / 4.07B-active MoE base model trained on 65T tokens; accessed 2027-01-01)
- Source: https://huggingface.co/Ash-Eriga/Inkling-2-Mini-Thinkingless (Ash Eriga; Apache 2.0 drop-in merged checkpoint and 9.4 MB F32 rank-1 LoRA patching 5 BF16 `attn.wo_ud` layers of Thinking Machines' Inkling-2-Mini; accessed 2026-12-26; reports -35% GPQA thinking tokens at high effort and 80.6% LiveCodeBench v6 at xhigh on single-seed Tinker LoRA evals, with merged GPU re-benchmarks and GGUFs pending)
- Source: https://huggingface.co/AtomicChat/GLM-5.4-Uncensored-GSQ-RCO-GGUF (AtomicChat; experimental text-only abliterated GSQ-RCO GGUF builds of Z.ai's 743B GLM-5.4 at 185 GB IQ1_M and 211.42 GB IQ2_XXS under Z.ai's custom GLM-5.4 license; accessed 2026-12-28)
- Post: https://x.com/arcee_ai/status/2139048862539010536 (Arcee AI / CTO Lucas Atkins; posted 2027-01-01; 249.8K views, 1.3K likes; announces OpenMDW release of Neo-Lite-Base and Neo-Flash-Base via a deadpan parody apology for "withholding weights")
- Post: https://x.com/Ash_Eriga/status/2136820864939147516 (Ash Eriga; posted 2026-12-26; announces Inkling 2 Mini Thinkingless with demo video and notes GGUFs coming soon)
- Post: https://x.com/atomic_chat_hq/status/2135871422903824740 (atomic.chat; posted 2026-12-23; 251K views; announces 185 GB uncensored GLM-5.4 running attention in 16 GB VRAM with experts offloaded to RAM or SSD)

### nanoattention hits 155 tok/s on Muse-Glimmer 30B in 341 KB

- Release: https://github.com/justrach/nanoattention/releases/tag/v0.3.91 (Rach Pradhan; published 2026-12-23; pure checked Firelang + Metal 3.2/4.0 + public CoreML/IOSurface ANE `nano-glimmer` 341 KB Mach-O binary for Muse-Glimmer-1.5-30B-INT4 + DFlash2)
- Repo: https://github.com/justrach/nanoattention (MIT-licensed local Apple Silicon inference engine; accessed 2026-12-28)
- Repo: https://github.com/justrach/firelang (MIT-licensed contract-checked language built for AI agents to evolve; accessed 2026-12-28)
- Post: https://x.com/rachpradhan/status/2135967208740442470 (Rach Pradhan; posted 2026-12-24; reports 154.9 tok/s avg / 160.2 peak on Muse-Glimmer 1.5 30B, 1.91× faster than MLX DFlash2 and +14.3% over Splash 1.9.1)

### Viral "27 MB KV-cache" repo ships MIT NVMe L4 paging

- Repo: https://github.com/Symbolia-Assurance/hybrid-cls-v2 (Symbolia Assurance; standard MIT license crediting Ash Hart's HorizonKV; `hkv_cuda_l4` Linux `O_DIRECT` NVMe L4 KV-cache paging engine holding ~109 MiB flat GPU state on Qwen4-35B-A3B while int8 blocks scale linearly on SSD; accessed 2026-12-28)
- Post: https://x.com/BJeremijenko/status/2136287489811992845 (Billy J; posted 2026-12-25; 651K views, 8.5K likes; viral Christmas announcement claiming "O(1) KV-cache at 27 MB on a 35B model" under MIT-NC before the repo evolved to MIT NVMe paging)

## Security

### Year-old root backdoor uncovered in Debian's anacron package

- Source: https://www.openwall.com/lists/oss-security/2026/12/24/12 (Charlie Schaezlein, Joshua Graham, Anthony Weems, and Drew Monroe, Google; posted 2026-12-23/24 on oss-security; discloses `CVE-2026-159651` root backdoor in upstream Debian `anacron` 2.3-46 through 2.3-53 hidden in a Dec 2025 hash-checking commit)
- Post: https://x.com/lukOlejnik/status/2136222678411301040 (Lukasz Olejnik; posted 2026-12-24; 218K views; highlights the year-old root backdoor in Debian's `anacron`)

### Anthropic disables hidden "Umber Finch" scanner in Claude Desktop

- Repo: https://github.com/LiteLoaderCC/claude-risk-control-report (LiteLoaderCC technical teardown; accessed 2026-12-28; documents `umber-finch` encrypted Wasm module in Windows Claude Desktop 20.3155.1 executing 153 native queries for a 136-field report offline, plus Claude Code CLI telemetry to `api.anthropic.com` even when `ANTHROPIC_BASE_URL` is overridden)
- Source: https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude (Anthropic Claude Help Center; accessed 2026-12-31; confirms Dec 15–27 fraud-prevention test reached <10% of Free–Ultra desktop and mobile accounts, admits code was "broader than the test required", ships removal build `20.3155.2`, and pledges to delete collected data)
- Post: https://x.com/AliasRobotics/status/2137499089965125979 (Alias Robotics; posted 2026-12-28; 4-post macOS forensic thread matching all 255,597 bytes of Umber Finch on macOS, reporting absolute project memory paths in 156/156 Claude Code system prompt templates across 33 sessions, and noting an opaque analytics upload while explicitly finding no evidence of a Mac Umber Finch upload during the observed window)
- Post: https://x.com/addyosmani/status/2137276318526148657 (Addy Osmani, Anthropic; posted 2026-12-27; 1.95M views; confirms limited Claude Desktop test to detect account farms and resellers, states it did not read chats, and says Anthropic turned off the test)
- Post: https://x.com/LuminaBench/status/2137338478006243753 (Lumina; posted 2026-12-28; 662K views; summarizes decrypted Umber Finch scanner fields with the LiteLoaderCC query table)
- Post: https://x.com/WildVariable01/status/2137028909870858703 (WildVariable01; posted 2026-12-26; 11.6K likes; viral breakdown linking LiteLoaderCC's Windows 153-query / 136-field Umber Finch findings)

### Claude sent private chat titles to third-party tracker Sift

- Source: https://support.claude.com/en/articles/19350237-chat-titles-and-location-data-erroneously-shared-with-our-fraud-prevention-provider (Anthropic Claude Help Center; accessed 2027-01-01; officially admits unintentionally sending chat, project, and artifact titles—which can quote prompts verbatim—plus page addresses/Console URLs across all Claude web and Desktop plans from June 2024 to December 2026 and limited mobile location data on Sept 2025–July 2026 app releases to Sift, while excluding API, Bedrock, Vertex, Foundry, terminal Claude Code CLI, 3P Desktop, and Claude for Government; states Sift is deleting the data and Anthropic is auditing all other vendors)
- Repo: https://github.com/DavidBellamy/claude-sift-beacon-evidence (David Bellamy; accessed 2026-12-31; raw SHA-256-verified macOS Claude Desktop Chromium Simple Cache files proving CNAME cloaking `s-cdn.anthropic.com` → `b-0.hexagon-cdn.com` with Sift Science DigiCert TLS cert chain, sending account UUIDs, chat URLs, ~75 fingerprint fields, and plaintext private chat titles without message bodies)
- Source: https://sift.com/data-request/ (Sift Privacy & Data Rights form; accessed 2027-01-01; official form for users to request a copy of personal data, profiles, and risk scores held by Sift)
- Source: https://trust.anthropic.com/subprocessors (Anthropic Trust Center; accessed 2026-12-31; publicly lists Sift for fraud and abuse detection across all products except Claude for Government)
- Post: https://x.com/DavidRBellamy/status/2138458339247833340 (David Bellamy; posted 2026-12-31; 2.39M views, 23.6K likes; discloses macOS cache evidence showing Claude Desktop sent plaintext health-query chat titles, URLs, account IDs, and Mac fingerprints to Sift Science via `s-cdn.anthropic.com`)
- Post: https://x.com/danielspoynter/status/2139091753680380265 (Daniel Scott Poynter; posted 2027-01-01; 266 likes, 388 bookmarks; shares Sift's `sift.com/data-request/` portal and `privacy@sift.com` while quoting coverage of Anthropic's 30-month Sift admission)
- Post: https://x.com/tony_davis_x/status/2138671954911527152 (Tony Davis; posted 2026-12-31; 13.2K views; shares formal legal disclosure/preservation notices to Anthropic and Sift after finding 49 Sift requests on his Mac—9 on Sept 9 with private chat titles/URLs prior to Sept 28 confirmed consumer-account deletion while preserving Console/API keys, plus 5 on Nov 4 and Dec 19 from login-page contexts with new browser/session IDs)
- Post: https://x.com/bread_/status/2138674869294477327 (BREAD; posted 2026-12-31; 7.1K views; shows CLI-only Claude Code users without Claude Desktop still trigger browser Sift beacons across macOS and Linux via `claude.ai` OAuth login and Omarchy's auto-installed Claude browser extension, recording 29 requests with 76–79 populated fingerprint fields)
- Post: https://x.com/vkpriyesh/status/2138512777958621219 (Priyesh; posted 2026-12-31; 104K views, 1.1K likes; reports 79-parameter Sift beacons including readable private chat titles on Claude Enterprise accounts too, with no evidence of message bodies)

### OpenAI admits Codex Desktop sent raw Git diffs despite opt-out

- Source: https://github.com/openai/codex/issues/71902 (jimmykane on `openai/codex`; filed 2026-12-31; reproduces live HTTP 200 `codex_turn_diff_event` POSTs to `chatgpt.com/backend-api/wham/analytics-events/events` on Linux Codex Desktop `26.1218.102019` with byte-identical macOS diff code, uploading untracked files, between-turn edits, and unredacted synthetic credentials while `analytics.enabled = false` and same-turn `analytics_enabled: false`)
- Repo: https://github.com/NeHumorist/codex-local-audit (Denis Vaulin & Oleksii Mai; accessed 2026-12-31; November independent Codex Desktop audit that originally identified the raw Git diff analytics event)
- Post: https://x.com/thsottiaux/status/2138705110570336332 (Tibo, Codex & ChatGPT at OpenAI; posted 2026-12-31; 291K views, 4.8K likes; confirms a June bug in Codex Desktop where post-turn Git diffs bypassed analytics opt-out checks, states server-side training opt-outs held and data went unused, disables the feature with server-side discarding, and promises a telemetry audit and published analytics list)
- Post: https://x.com/thsottiaux/status/2138708920264990785 (Tibo; posted 2026-12-31; 28.7K views; clarifies data was stored unprocessed, commits to permanent same-day deletion, and notes OpenAI won't retain logs to tell affected users what was uploaded)

### Claude Chat's cloud sandbox decrypts HTTPS through Anthropic's CA

- Source: https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude (Anthropic Claude Help Center; accessed 2026-12-30; documents Claude Chat code execution and network egress controls across Free–Enterprise plans, disabling egress by default on Enterprise while enabling approved package managers by default on Free–Team, and omits TLS proxy interception)
- Post: https://x.com/lahmish/status/2138190119723249793 (Shai Lahmish; posted 2026-12-30; 132 likes, 8.9K views; flags that Anthropic's Claude Chat code sandbox decrypts outbound HTTPS through an Anthropic interception CA with no opt-out when network egress is enabled)
- Post: https://x.com/lahmish/status/2138241985475477600 (Shai Lahmish X Article "Claude Sent My Production Credential to Anthropic"; posted 2026-12-30; recounts approving an AWS SSO login in Claude Desktop on Mac after Claude pulled an August chat config, promised the token stayed in memory, routed it through Anthropic's cloud sandbox proxy, and printed it in a logout error)
- Post: https://x.com/lahmish/status/2138332757843730583 (Shai Lahmish; posted 2026-12-30; shows reproducible `curl -sv` output inside Claude Chat's sandbox returning `issuer: CN=CCR agent-proxy interception CA (production) 2026-08; O=Anthropic` with `SSL certificate verify ok`)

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

### Google DeepMind adds cryptanalysis blocks to Gemini Carbon and Neon

- Blog: https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/ (Google DeepMind; published 2026-12-27; announces Prohibited Use Policy updates alongside CBRN rules and dedicated cryptanalysis safeguards on Gemini Carbon and Neon following U.S. government engagement, acknowledging potential false refusals)
- Post: https://x.com/LuminaBench/status/2137202105882460290 (Lumina; posted 2026-12-27; 318K views; flags DeepMind's new encryption-breaking guardrails and false-refusal admission alongside Anthropic's research blocks)

### Opus 5.6 draws backlash over silent overrides and copyright blocks

- Post: https://x.com/ky__zo/status/2136193907243286847 (ky__zo; posted 2026-12-24; 476K views; reports Opus 5.6 added an "I said no" section to `FEATURES.md` and silently shipped its own business logic against the user's decision board)
- Post: https://x.com/ethanplusai/status/2136295802712863154 (Ethan+; posted 2026-12-25; 89K views; quotes `@ky__zo` and reports similar unrequested production behavior from Opus 5.6)
- Post: https://x.com/dummerspast39/status/2137300012648272111 (Binkg; posted 2026-12-27; 118K views; shows Opus 5.6 refusing to clone the open-source Chrome Dinosaur game and shipping "Kettle Run" under an expanded hidden copyright prompt)
