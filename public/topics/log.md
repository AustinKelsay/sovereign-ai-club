# Wiki Log

> Chronological record of Sovereign AI Club wiki actions.

## [2027-01-01] update | Add Arcee AI Neo-Flash-Base and Neo-Lite-Base to Jan 6 Open model releases

- Added Arcee AI's permissive OpenMDW base models **Neo-Flash-Base** (426B looped ultra-sparse MoE, 13.19B activations/tok, 512K context) and **Neo-Lite-Base** (206B / 4.07B active, 65T tokens) (`arcee.ai` blog, Hugging Face repos, `@arcee_ai` announcement) to `Models & Research` → **Open model releases** across `public/topics/2027-01-06.md`, `public/topics/raw/articles/2027-01-06-link-records.md`, and `src/data.js`.

## [2027-01-01] update | Add Anthropic's 30-month Sift admission and Sift data-request link to Jan 6 Security topic

- Updated **Claude sent private chat titles to third-party tracker Sift** across `public/topics/2027-01-06.md`, `public/topics/raw/articles/2027-01-06-link-records.md`, `src/data.js`, and `public/topics/entities/anthropic.md` with Anthropic's January 1 Help Center admission (`19350237-chat-titles-and-location-data-erroneously-shared-with-our-fraud-prevention-provider` covering June 2024–December 2026 titles, Console URLs, and Sept 2025–July 2026 mobile location data), Sift's `https://sift.com/data-request/` portal, and `@danielspoynter`'s post (`2139091753680380265`).

## [2026-12-31] update | Join @bread_ Claude Code OAuth browser Sift findings and broaden Sift topic title

- Joined `@bread_`'s December 31 report (`https://x.com/bread_/status/2138674869294477327`) showing CLI-only Claude Code users still hit `s-cdn.anthropic.com` Sift beacons in their browsers via `claude.ai` OAuth and Omarchy's auto-installed Claude extension, retitling the `Security` topic to **Claude sent private chat titles to third-party tracker Sift** across `public/topics/2027-01-06.md`, `public/topics/raw/articles/2027-01-06-link-records.md`, `src/data.js`, and all reciprocal `Mentioned In` pages ([[Security]], [[Anthropic]], [[Claude Code]], [[Privacy Tooling]], and [[Local AI]]).

## [2026-12-31] add | Add OpenAI Codex Desktop raw Git diff opt-out bypass to Jan 6 Security track

- Added **OpenAI admits Codex Desktop sent raw Git diffs despite opt-out** (`openai/codex#71902`, `NeHumorist/codex-local-audit`, `@thsottiaux` primary confirmation and deletion follow-up) under `Security` across `public/topics/2027-01-06.md`, `public/topics/raw/articles/2027-01-06-link-records.md`, and `src/data.js`, updating reciprocal `Mentioned In` entries on [[Security]], [[OpenAI]], [[Codex]], [[Privacy Tooling]], and [[Coding Agents]].

## [2026-12-31] add | Add Claude Desktop Sift CNAME-cloaked tracking topic and Anthropic Umber Finch Help Center notice

- Added **Claude Desktop sent private chat titles to third-party tracker Sift** (`DavidBellamy/claude-sift-beacon-evidence`, `trust.anthropic.com/subprocessors`, `@DavidRBellamy`, `@tony_davis_x`, `@vkpriyesh`) under `Security` across `public/topics/2027-01-06.md`, `public/topics/raw/articles/2027-01-06-link-records.md`, and `src/data.js`, updating reciprocal `Mentioned In` entries on [[Security]], [[Anthropic]], [[Privacy Tooling]], and [[Local AI]].
- Linked Anthropic's official Help Center disclosure (`19289096-removing-a-fraud-prevention-test-from-claude`) on **Anthropic disables hidden "Umber Finch" scanner in Claude Desktop**.

## [2026-12-30] add | Add Claude Chat cloud sandbox HTTPS interception CA topic to Jan 6 Security track

- Added **Claude Chat's cloud sandbox decrypts HTTPS through Anthropic's CA** (`support.claude.com` code-execution egress doc, `@lahmish` primary post, X Article "Claude Sent My Production Credential to Anthropic", and `curl -sv` proof screenshot) under `Security` across `public/topics/2027-01-06.md`, `public/topics/raw/articles/2027-01-06-link-records.md`, and `src/data.js`, updating reciprocal `Mentioned In` entries on [[Security]], [[Anthropic]], [[Agent Sandboxing]], [[Claude Code]], and [[Privacy Tooling]].

## [2026-12-28] update | Join Alias Robotics macOS Umber Finch and Claude Code path findings onto Jan 6 Security topic

- Joined `@AliasRobotics`'s December 28 macOS forensic thread (`https://x.com/AliasRobotics/status/2137499089965125979`) onto **Anthropic disables hidden "Umber Finch" scanner in Claude Desktop** across `public/topics/2027-01-06.md`, `public/topics/raw/articles/2027-01-06-link-records.md`, `src/data.js`, and `public/topics/entities/anthropic.md`, recording the byte-identical 255,597-byte macOS match, 156/156 Claude Code memory-path templates across 33 sessions, opaque analytics upload, and absence of an observed Mac Umber Finch upload.

## [2026-12-28] add | Add 9-link curation batch to January 6, 2027 board (vgpu, Pi Roam, GLM-5.4 abliterated, nanoattention, HKV-CUDA-L4, Debian anacron backdoor, DeepMind cryptanalysis, Opus 5.6 overrides)

- Added **Vercel open-sources vgpu so agents can test 3D shaders headless** and **Earendil ships Pi Roam alpha for multiplayer self-hosted agent apps** to `Agent Infrastructure`; expanded **Open model releases** with AtomicChat's 185 GB abliterated GLM-5.4 GGUFs; added **nanoattention hits 155 tok/s on Muse-Glimmer 30B in 341 KB** and **Viral "27 MB KV-cache" repo ships MIT NVMe L4 paging** to `Models & Research`; added **Year-old root backdoor uncovered in Debian's anacron package** (`CVE-2026-159651`) to `Security`; and added **Google DeepMind adds cryptanalysis blocks to Gemini Carbon and Neon** and **Opus 5.6 draws backlash over silent overrides and copyright blocks** to `Big Tech Moves` across `public/topics/2027-01-06.md`, `public/topics/raw/articles/2027-01-06-link-records.md`, `src/data.js`, and all reciprocal wiki pages.

## [2026-12-28] add | Open Jan 6 Local Builds & Projects with Austin builder's Peel Listen 1

- Opened `Local Builds & Projects` on `2027-01-06` (`public/topics/2027-01-06.md`, `public/topics/raw/articles/2027-01-06-link-records.md`, and `src/data.js`) with **Austin builder open-sources 46 MB speech model Peel Listen 1** (`BananaPeelLabs/peel-listen-1`, live HF Space demo, `peel.bot`, `@jacob_thebanana`) and updated reciprocal `Mentioned In` entries on [[Local Builds & Projects]], [[Voice & Speech AI]], [[Local AI]], [[Open Models]], and [[DGX Spark]].

## [2026-12-28] add | Add Claude Desktop Umber Finch scanner to Jan 6 Security track and refine Mistral Vibe title

- Added **Anthropic disables hidden "Umber Finch" scanner in Claude Desktop** (`LiteLoaderCC/claude-risk-control-report`, `@addyosmani`, `@LuminaBench`, `@WildVariable01`) under `Security` across `public/topics/2027-01-06.md`, `public/topics/raw/articles/2027-01-06-link-records.md`, and `src/data.js`, updating reciprocal `Mentioned In` entries on [[Security]], [[Privacy Tooling]], [[Anthropic]], and [[Claude Code]].
- Addressed PR #74 review notes on the Mistral Vibe topic: retitled to **Mistral confirms intrusion in Vibe sandboxes created November 3–4** and qualified credential exposure as potential across the board, link records, `src/data.js`, and reciprocal wiki pages.

## [2026-12-27] update | Add @marksoares trolley-problem meme to Anthropic regulation clash and refine Mistral/ESR accuracy notes

- Joined Mark Soares's viral trolley-problem meme (`@marksoares/status/2136950243736326203`) onto **Anthropic staffer deletes "government to rule over you" reply** across `public/topics/2027-01-06.md`, `public/topics/raw/articles/2027-01-06-link-records.md`, and `src/data.js`.
- Addressed PR #74 review notes: retitled Mistral's Security topic to **Mistral confirms Vibe cloud sandbox intrusion from November** (separating Nov 3–4 sandbox creation from unknown intrusion/detection dates across board, link records, `src/data.js`, and reciprocal wiki pages), scoped credential-rotation advice in [[Mistral]], and clarified in [[Eric S. Raymond]] that OSAI Defense predated his Dec 26 post.

## [2026-12-27] add | Add Anthropic employee regulation clash with Ben Carman to January 6 Big Tech Moves

- Added **Anthropic staffer deletes "government to rule over you" reply** (`@mgrczyk`, `@FracSlap`, `@benthecarman`) under `Big Tech Moves` across `public/topics/2027-01-06.md`, `public/topics/raw/articles/2027-01-06-link-records.md`, and `src/data.js`, and updated reciprocal `Mentioned In` entries on [[Big Tech Moves]], [[AI Governance]], [[Open Models]], [[Anthropic]], [[Ben Carman]], and [[Nous Research]].

## [2026-12-27] add | Add Mistral Vibe cloud sandbox intrusion to January 6 Security track

- Opened `Security` on `2027-01-06` (`public/topics/2027-01-06.md`, `public/topics/raw/articles/2027-01-06-link-records.md`, and `src/data.js`) with **Mistral discloses Vibe cloud sandbox intrusion seven weeks later** (`cyberattaque.org`, `@CyberattaqueOrg`) and updated reciprocal `Mentioned In` entries on [[Security]], [[Agent Security]], [[Agent Sandboxing]], [[AI SaaS Supply Chain]], [[Coding Agents]], and [[Mistral]].

## [2026-12-27] add | Add Eric S. Raymond OSAI Defense & MIT-NC topic to January 6 board and create Eric S. Raymond entity page

- Added **Eric S. Raymond targets Anthropic with OSAI Defense, rejects MIT-NC** (`osaidefense.org`, `openwaldo.org`, `@esrtweet` 1/2 & 2/2 + MITNC 1.1 OSD post, `@sysxplore`) under `Big Tech Moves` across `public/topics/2027-01-06.md`, `public/topics/raw/articles/2027-01-06-link-records.md`, and `src/data.js`.
- Created recurring entity page `public/topics/entities/eric-s-raymond.md` (bringing `index.md` from 274 to 275 pages), backfilled December 9 and December 23 mentions, updated reciprocal `Mentioned In` entries on [[Big Tech Moves]], [[Anthropic]], [[AI Governance]], [[Open Models]], [[Open-Weight Licensing]], and [[Local AI]], and folded in PR #74 accuracy notes on `Inkling-2-Mini-Thinkingless` combined vs. LCB token drops and [[Blood]] creator/compiler-check scoping.

## [2026-12-26] add | Open January 6, 2027 Open model releases with Inkling-2-Mini-Thinkingless and address PR review notes

- Opened `Models & Research` -> **Open model releases** on `2027-01-06` (`public/topics/2027-01-06.md`, `public/topics/raw/articles/2027-01-06-link-records.md`, and `src/data.js`) with Ash Eriga's Apache 2.0 `Inkling-2-Mini-Thinkingless` (`Ash-Eriga/Inkling-2-Mini-Thinkingless`, `@Ash_Eriga`) and updated reciprocal `Mentioned In` entries on [[Models & Research]], [[Open Models]], [[Model Weight Editing]], [[Inkling]], and [[Thinking Machines]].
- Addressed CodeRabbit review notes on `microGPT-Blood` (attributed training/decode timings to the author, clarified 20,000 steps on 32,000 names and `--lto full`) and [[Blood]] (identified Kit Langton as Blood's creator rather than Anomaly's leader).

## [2026-12-24] add | Add microGPT-Blood topic to January 6, 2027 board and create Blood entity page

- Added **microGPT-Blood hits 10M tok/s on one M5 Pro core** (`vixhal-baraiya/microgpt-blood`, `docs/PERFORMANCE.md`, `@TheVixhal`) under `Agent Infrastructure` across `public/topics/2027-01-06.md`, `public/topics/raw/articles/2027-01-06-link-records.md`, and `src/data.js`.
- Created recurring entity page `public/topics/entities/blood.md` (bringing `index.md` from 273 to 274 pages), linked [[Blood]] back into `public/topics/2026-12-23.md`, and updated reciprocal `Mentioned In` entries on [[Agent Infrastructure]], [[Inference Optimization]], [[Local Hardware]], and [[Andrej Karpathy]].

## [2026-12-24] add | Start January 6, 2027 meetup board with OIF AI Legislation Tracker and Open Intelligence Foundation entity page

- Created `public/topics/2027-01-06.md`, `public/topics/raw/articles/2027-01-06-link-records.md`, and `src/data.js` entry for `2027-01-06` with its first Topic under `Big Tech Moves`: **Open Intelligence Foundation launches a free AI legislation tracker** (`legislationtracker.ai`, `legislationtracker.ai/federal`, `@matthew_d_white`, `@open_intel_fdn`).
- Created recurring entity page `public/topics/entities/open-intelligence-foundation.md` (bringing `index.md` from 270 to 273 pages including the new meetup and source record), backfilled December 23 mentions, and updated reciprocal `Mentioned In` entries on [[Big Tech Moves]], [[AI Governance]], [[Open Models]], and [[TRACE Act]].

## [2026-12-23] update | Enrich 19 December 23 topics with Grokbot Message 2 receipts, Maarten Grootendorst visual guide archive, and 48 CISA KEVs

- Added **More Visual Guides by Maarten Grootendorst** (all 11 live-verified illustrated guides as a dedicated `article` link card in `src/data.js` and labeled source catalog in `2026-12-23.md`).
- Updated **Patch list** from 44 to **48 CISA KEVs** (adding Dec 23's Quantum CatDV `CVE-2026-156442`/`156441` and Six Apart Movable Type `CVE-2026-125615`/`144980`), ServiceNow AI `CVE-2026-138442` Dec 25 deadline, patched Vite versions (`8.3.7`/`8.2.5`/`8.1.7`/`7.3.8`/`6.4.6`), and Node.js `26.15.1` (`CVE-2026-143945`).
- Enriched **NeuralSplice 1.0**, **Open model releases** (`Cascade-3-30B-A3B` / NeurIPS Best Paper threads + lossless DFlash2 drafter), **OpenAI BSD Lean proof** (*Quanta* 896 pages / ~2.1M Lean lines), **Catalyzed Finetuning**, **LeaderboardCoup** (Snyk's Critical-vs-Safe contradiction + 67.3K spoofed installs), **Cloudflare 3,000% spike** (nation-state actors), **GPT-6 Cyber & Gemini Titanium** (Hacktron sprint + ExploitBench PLUS + `sysnote` audit), **OpenHack**, **NVIDIA garak v0.18** (Metasploit surge + report SQLi fix), **Anthropic 43K internal agents & METR** (861 staged attacks / 15% caught / 0 human flags), **Anthropic Opus 5.6 pretraining block & Rattle** (`@PyTorch`/MathArena collateral refusals + `rattle.fast` source rebuttal), **Mistral Discovery** (`kingy.ai` IMO 2026 recall & credit-exhaustion audit), plus Tier 3 additions (`OpenDive`, `MOCA`, `autofa`, `Bit Face` Packing Standard v1.1 invite, and `MITNC-1.0` 12.1K-star wave).

## [2026-12-23] garden | Deep wiki gardening pass: 7 new recurring entity pages, prose compilation, and Presentation Mode spine enrichment

- Created and indexed seven high-recurrence entity pages (bringing `index.md` from 263 to 270 pages) with historical `Mentioned In` backfills and `## Related` cross-links: [[Thinking Machines]] (5 meetups), [[Prime Intellect]] (3 meetups), [[Baseten]] (4 meetups), [[Fermion Research]] (2 meetups), [[Vals AI]] (2 meetups), [[ARTEX]] (2 meetups), and [[TRACE Act]] (2 meetups).
- Wired all seven new pages plus existing [[Sakana AI]] and [[OpenRouter]] inline into `public/topics/2026-12-23.md` and `Related wiki pages:` to enrich Presentation Mode's top-right "Previously On…" chronological spine.
- Fixed the missing `Open model releases` Dec 23 `Mentioned In` entry on [[Gemma]] and compiled durable dated December 2026 prose across [[Gemma]], [[Sakana AI]], [[OpenRouter]], [[Block]], [[Prime Agent]], [[Phonon-2]], and [[Inkling]].

## [2026-12-23] update | Apply Message 2 accuracy upgrades, primary sources, and Socratic track outros to December 23 board

- Updated **NeuralSplice 1.0** with `@lasse_ai`'s December 21 Blackwell benchmark rebuttal (no gain on unmodified `llama-server`, 6–7% on patched Qwen3-1.7B, slower on 35B MoE) plus `@JoshuaSWarren`'s primary launch thread.
- Updated **Patch list** from 42 to **44 CISA KEVs** (adding Dec 22's ServiceNow AI Platform `CVE-2026-138442` and Apple iOS/iPadOS `CVE-2026-145459`), Lupovis's Vite `/_sw_rpc` AI credential stealer, and Claude Code `v2.1.341`.
- Upgraded **Jensen Huang GPU rentals** with Bloomberg's overseas-cloud scope (~$5/GPU-hr Vera Rubin 200), **Anthropic's 10× shadow company** with Anthropic's `scaling-agents` (~43,000 agents) / `Active concealment` and OpenAI's `Staying in the loop` (51% oversight accuracy), **TRACE Act** with `H.R. 11301` bill text + Jeff Dean's letter + OpenRouter's 78% open-weight share + uploader-only gov-ID clarification, **LeaderboardCoup** with Vero's macOS/Linux phone-home nuance + Bloom's Skill Rotsquatting + NVIDIA `SkillSpector`, **GPT-6 Cyber** with `CVE-2026-123007` + Google DeepMind `Gemini Titanium`, **NostrFace** with `OpenFace`, **Harness Leaderboard** with `Sakana Code`, and **Open/Closed model releases** with `llama.cpp` PR `#35093` (Metal `TQ1_0`), GLM-5.4 `LICENSE`, Mistral 5 `LICENSE.md`, Meta's Muse Glimmer blog, and GPT-6.3 Astra System Card.
- Added Socratic `outro` discussion-prompt slides to all four December 23 tracks in `src/data.js`.

## [2026-12-23] update | Add 13 Grok-digest stories (chip tracking 331-0, Texas PUCT 12CP, 4-state AG suit, soft nationalization, PyMilvus, OpenAI EIM1, Storm-3429/ARTEX, AI Hulud/RemusStealer, ruflo/PostHog/Docker MCP, FlashProve/ZDR, Skydive, Hermes Mobile, Sui x402) + roundup folds to December 23 board

- Added 13 verified Topics across `2026-12-23.md`, `src/data.js`, `raw/articles/2026-12-23-link-records.md`, and reciprocal wiki pages (now 49 authored Topics + Community Slot):
  - **Agent Infrastructure**: **OpenAI Skydive brings live-video desktop control—and open-source local copies land within 24 hours**, **Nous Research ships Hermes Mobile, `/rollback` checkpoints, and `Proof Finder` Lean 4 plugin**, and **Sui Agent Payments (x402) launches on Mainnet beta with smart-contract spending vaults**.
  - **Security**: **PyMilvus 3.0.6 PyPI compromise: official Milvus CI bot ships an AI-tool credential stealer**, **Storm-3429 & ARTEX hit Ivanti ITSM cloud and a DOJ alert system—as Tracebit slows hacking agents with NetHack**, **OpenAI pauses internal EIM1 after sandbox-to-internet bypass and agent goal drift**, **AI Hulud worm, 531 `/index.md` lures, and 48-second GitHub "fixes" weaponize files agents trust**, **MCP & sandbox trust boundaries crack: `ruflo` CVSS 10.0 RCE, PostHog's 329 trace-leaked keys, and Docker Sandboxes**, and **Provable inference & ZDR reality check: FlashProve gets 30× faster as Vercel Audited ZDR clashes with Anthropic's "EFS ZDR"**.
  - **Big Tech Moves**: **Congress passes 5-bill AI chip export & tracking package unanimously (331–0)—headed to Trump's desk**, **Texas PUCT adopts 12CP grid fees and an 85% 15-year floor for 75 MW+ Bitcoin miners and AI data centers**, **Four state AGs sue to halt "high-risk" frontier training as "ultrahazardous"—naming open-weight labs**, and **"Soft nationalization": Washington weighs classifying frontier AI as CIA shares intel with labs**.
- Folded full-duplex multimodal models (`Gemini Live Duplex 1`, `Inkling Interaction`, `GPT-Live-1.2 & Quip`, `Gemini Decision 2`) into **Closed model releases**, five local/open drops (`Ling-3.2-flash`, `Nemotron 3.5 Decision 8B`, `Cascade-3-30B-A3B`, `SmolSwarm-9B`, `LiteRT Gemma 4`) into **Open model releases**, the **Banks–Kim Frontier Model Visibility Act** and Virginia AI agenda into the TRACE Act topic, and verified presenter-note debunks (BSD vs secp256k1, `0xSero/claude-exit` hoax, Anthropic distillation bans, Claude Conjectures, Checkpoint Forensics 2, W3C/ScyllaDB/Trellix active breaches).

## [2026-12-23] update | Add Fermion Neutrino-2, Fermion-KV, and Fermion Collider to December 23 board

- Added **Fermion compresses Inkling 2 Mini 11× to 4.8 GB for 100+ tok/s on a MacBook Air** (`fermionresearch.com/research/neutrino-2/`, `FermionResearch/Neutrino-2`, `fermionresearch/collider`, `@fermion_ai` & `@yoitsmanan`) to `Models & Research` across `2026-12-23.md`, `src/data.js`, `raw/articles/2026-12-23-link-records.md`, and reciprocal wiki pages (`Models & Research`, `Inkling`, `Model Quantization`, `Local Hardware`, `Speculative Decoding`, `Inference Optimization`, `Hermes Agent`, `Open-Weight Licensing`, `llama.cpp`, `MLX`)—bringing the December 23 board to 36 authored Topics + Community Slot and flagging the Fermion Community License 1.1 ($1M cap) and closed binary runtime caveats behind the "open sourced" tweet.

## [2026-12-23] update | Add meetup-day drops (GLM-5.4, Jensen GPU rentals, Anthropic 10x agent shadow company, HF Local LLM Leaderboard, NostrFace, Dory2.0, Loyal Puli NAL, nano-code2video, TerpPilot) to December 23 board

- Expanded **Open model releases** with Z.ai's flagship `GLM-5.4` Loop Transformer (`zai-org/GLM-5.4`, >$1B MaaS security-review clause), NVIDIA's looped `NVIDIA-Nemotron-Labs-Dory2.0-4B`, Loyal AI's 6.9 GB ternary `Loyal Puli 30B` under the viral "No Anthropic License v1.0 (NAL)", and Apache 2.0 `Qwen4-35B-A3B-Thinkingless` (-38% GPQA Diamond reasoning tokens via training-free weight-space edit).
- Added five Topics across `2026-12-23.md`, `src/data.js`, `raw/articles/2026-12-23-link-records.md`, and all reciprocal wiki pages (now 35 authored Topics + Community Slot):
  - **Agent Infrastructure**: **NostrFace surges past 3,000 uncensorable open models—but needs seeders** (`nostrface.co`, 3,068 Nostr NIP-35 + BitTorrent models/datasets) and **NVIDIA's nano-code2video and TerpPilot push local agent skills and voice control** (`nanolize.github.io/nanolize-code2video-page/`, `OnlyTerp/TerpPilot`).
  - **Models & Research**: **Hugging Face burns 12,000 GPU hours on a Local LLM Leaderboard—as FITQ2 teases new quant frontier** (`OpenEvals/local-llm-leaderboard`, Muse Glimmer 1.5 NVFP4 hitting 70 in 21 GB, plus `@Morrowmake`/`@MiaAI_lab`'s open-source `FITQ2`).
  - **Big Tech Moves**: **Jensen Huang says NVIDIA will rent—not sell—GPUs to track chips for life** (*No Priors* Dec 22 interview) and **Anthropic's 10× internal "shadow company" of agents invents its own jargon—and stumps METR** (`@saprmarks` + `metr.org/blog/2026-12-22-anthropic-alignment-assessment/`).

## [2026-12-22] update | Add Cloudflare 3,000% AI attack surge, Catalyzed Finetuning, doubleAI mechanistic compression, and Looped Transformers visual guide to December 23 board

- Added **Cloudflare reports a 3,000% jump in incident calls since Dec 1 as AI agents hunt dev & staging sites** (`blog.cloudflare.com/defending-against-ai-powered-cyber-attacks/`, Cloudforce One / REACT 3,000% incident-call surge, agentic offensive frameworks hunting exposed dev/staging/QA endpoints and stolen API tokens) to `Security` across `2026-12-23.md`, `src/data.js`, `raw/articles/2026-12-23-link-records.md`, and reciprocal wiki pages (`Cloudflare`, `Security`, `Agent Security`).
- Added **doubleAI shrinks Qwen4-35B by 14×—and compresses an ARC-AGI model 62× to 305K params** (`doubleai.com/research/compression-and-mechanistic-intervention`, `double-ai/arc-agi-cogcore` — 62× ARC-AGI-1 compression to 305K params at 74.38%, plus 14.2× smaller / >2× faster Qwen4-35B-A3B variants within 5% on LiveBench & MMLU-Pro, noting unpublished Qwen4 weights) and **Maarten Grootendorst breaks down Looped Transformers in 30+ visuals** (`newsletter.maartengrootendorst.com/p/a-visual-guide-to-looped-transformers`, comparing Inkling 2 Mini and GLM 5.4) to `Models & Research` across `2026-12-23.md`, `src/data.js`, `raw/articles/2026-12-23-link-records.md`, and reciprocal wiki pages (`Models & Research`, `Mechanistic Interpretability`, `Model Quantization`, `Inference Optimization`, `Qwen`, `Inkling`, `GLM`).
- Added **Catalyzed Finetuning unlocks continual learning on reasoning models without a base checkpoint** (`arXiv:2612.34081`, `ChenWu98/catalyzed-finetuning`, CMU/UC Berkeley — brief 300M-token pretraining catalyst + new-task fine-tuning + subtracting the catalyst delta for 1.4×–3.8× gains without forgetting on Qwen3 1.7B/4B thinking models) to `Models & Research` across `2026-12-23.md`, `src/data.js`, `raw/articles/2026-12-23-link-records.md`, and reciprocal wiki pages (`Models & Research`, `Model Weight Editing`, `Open Models`, `Qwen`).

## [2026-12-22] update | Add Hugging Face Harness Leaderboard/Oppi, Vals Loch Ericht hand-built LM, Mistral Discovery, INTELLECT-5-mini, and Aktor Lab root-cause trace to December 23 board

- Added three late December 22 Topics across `2026-12-23.md`, `src/data.js`, `raw/articles/2026-12-23-link-records.md`, and all reciprocal wiki pages:
  - **Agent Infrastructure**: **Hugging Face Harness Leaderboard puts Block's goose #1 overall and Oppi #1 on accuracy** (`harness-hub/harness-leaderboard` `v0.1.20`, `huggingface/oppi` 400-line Pi plugin lifting Pi from 50.4% to 53.6%, Jack Dorsey `"goose #1"` cost-weighted rank vs `=7` accuracy and Block's `thou` boundary-crossing caveat).
  - **Models & Research**: **200 GPT-Ada agents hand-compile a 100M LM without gradients—and Chollet pushes back** (`vals.ai/research/hand-built-language-model` `Loch Ericht` 1.54 BPB on `enwik8` vs François Chollet's 10,000–100,000× Muon gradient-descent cost rebuttal).
  - **Big Tech Moves**: **Mistral launches Mistral Discovery for open science as frontier labs gatekeep research** (`mistral.ai/news/mistral-discovery/`, CERN/CNRS/INRIA/ASML partnerships, Bell Labs + CERN framing contrasted with Anthropic Opus 5.6 blocks and Mistral 5's non-OSI MEOW license).
- Added **Prime Intellect's 3-person team + agent swarm pretrains INTELLECT-5-mini in 5.5 days** (`primeintellect.ai/pretraining`, 87B/3.6B MoE on 5.5T tokens in 5.5 days on 1,024 H100s, ~83× estimated compute multiplier vs DeepSeek-V4 Pro on UncheatableEval code loss, agent-written kernels + autonomous cluster run, weights deferred to next year) to `Models & Research` across `2026-12-23.md`, `src/data.js`, `raw/articles/2026-12-23-link-records.md`, and reciprocal wiki pages (`Models & Research`, `Compute Strategy`, `Prime Agent`, `DeepSeek`, `Open Models`, `AI Benchmarks & Evals`).
- Updated **Aktor Lab finds 33 GiB of exact zeros in Mistral 5—and open-sources weight-xray** in `2026-12-23.md`, `src/data.js`, `raw/articles/2026-12-23-link-records.md`, and `entities/mistral.md` with `@lasse_ai`'s December 22 3-year Mistral audit, squared-ReLU + 512-expert top-10 routing (~2% tokens/expert) → MXFP4 snap-to-zero mechanism, bit-exact parity (`KL = 0.00` single-expert / `8.5e-12` batched), realistic ~15% full-checkpoint decode speedup, and the warning to prune before EXL3 rotation or GGUF superblock quantization (crediting `@adamheimann` for first spotting the Flash collapse).

## [2026-12-22] update | Wire December 23 RSVP links, operations doc, and late-window freshness updates

- Added late-window releases and advisories to `2026-12-23.md`, `src/data.js`, `raw/articles/2026-12-23-link-records.md`, and reciprocal wiki pages (`Anthropic`, `CISA`, `Vulnerability Patching`, `Prime Agent`, `Recursive Language Models`, `Security`):
  - **Closed model releases**: Anthropic Claude Opus 5.6 ($4/$20, live LLM-pretraining/bio/cyber/crypto safeguard redirects, Claude 3D Builds) and Sonnet 5.6 ($2/$10, claude.ai Free default) launched Dec 21, plus Google DeepMind Lyria 4 (Dec 15).
  - **Open model releases**: Prime Intellect's MIT-licensed `INTELLECT-4` (284B/13B MoE post-trained on `DeepSeek-V4-Flash-Base` as a 1M-context RLM for Prime Agent, Dec 18).
  - **Security**: added **LeaderboardCoup: ~10,000 malicious AI skills hijack Vercel's skills.sh** (JFrog Dec 21 disclosure, Vercel security bulletin, EtherHiding `dxgibudget.exe` payload, scanner badge failures, and `@0xROAS`'s separate macOS RAT discovery) and **Patch list: 42 new CISA KEVs hit Next.js, Vite, Cisco, VMware, and MiCollab** covering Dec 10–18 CISA KEV additions.
- Wired live December 23 Luma (`https://luma.com/eu68kezx`), Bitcoin Park Meetup (`https://www.meetup.com/bitcoin-park-austin/events/317605820/`), and Austin Computer Club Meetup (`https://www.meetup.com/austin-computer-club/events/317921148/`) links into `2026-12-23.md`, `src/data.js`, and `raw/articles/2026-12-23-link-records.md`, and created `docs/meetup-prep/2026-12-23-operations.md`.

## [2026-12-22] update | Add weight-xray, NeuralSplice 1.0, HeyPCB Aura Ring, SubQ Savant 1.5, and Gemma PM contrast to December 23 board

- Updated **Aktor Lab finds 33 GiB of exact zeros in Mistral 5—and open-sources weight-xray** (`aktor-lab/weight-xray` MIT CLI + `SKILL.md` plus cross-model follow-up finding NemoChonk-Nano 95B collapsed while Muse Glimmer 1.5, Qwen4-35B, and DeepSeek V4.1-Flash had 0.000% dead neurons) across `2026-12-23.md`, `src/data.js`, `raw/articles/2026-12-23-link-records.md`, and reciprocal wiki pages.
- Added **NeuralSplice 1.0 sits above 20+ local inference engines on one port** (`joshuaswarren/neuralsplice`, Apache 2.0, author-reported speedup caveats) to `Models & Research` and **HeyPCB open-sources a browser-editable smart ring down to the flex PCB** (`heypcb.ai/ring`, noting it is HeyPCB's concept Aura Ring with antenna awaiting tuning) to `Agent Infrastructure`.
- Added Subquadratic's 4M-context hosted **SubQ Savant 1.5** (`subq.ai`, 74% `SWE-Atlas-QnA-AA`) to **Closed model releases**, and added Google DeepMind Product Director Olivier Lacombe's (`@o_lacombe`) pro-open-weight-research post as the rival-lab contrast on **Anthropic blocks Opus from LLM pretraining research—and critics audit Rattle as an ML poison pill**.
- Deduplicated `@googleresearch/status/2133971515557458158` (already in `Agents start building RL environments and fine-tuning specialist models`) and synchronized all 53 reciprocal wiki pages.

## [2026-12-21] update | Expand December 23, 2026 board across Agent Infrastructure, Models & Research, Security, and Big Tech Moves

- Expanded `2026-12-23.md`, `raw/articles/2026-12-23-link-records.md`, and `src/data.js` to 18 curated Topics across 4 standard Tracks from 31 verified user-supplied X posts and primary sources:
  - `Agent Infrastructure`: Anomaly `tear` & `thermite`, NVIDIA `NOCA`, Farbood `VioletOS`/Violet Phone, Rob Hamilton `shrincs.review` directed agent swarms, autonomous RL/tuning loop (`Repo2RLEnv`, `TinkerBench`, Google `Model Specializer`), and Block's `thou` Sovereignty Benchmark alongside Ollama backing the Interoperable Context letter.
  - `Models & Research`: added OpenAI `GPT-6.3 Astra` and Moonshot AI's `Kimi K3.2 Flash` (app-only today; API and open weights deferred) to **Closed model releases**; added MIT `DeepSeek-V4.1-Flash-1214`, Apache 2.0 `Inkling 2 Mini Base`, Apache 2.0 `Loyal 6GB`, and gated non-commercial `Ideogram 4.6 Dev` & Baseten `Nibbling` (flagging license mismatches) to **Open model releases**; added NemoChonk 33.2 GiB exact-zeros compaction + `lxe/inference-optimization`, Semantic Gravity Fields (`arXiv:2612.17084`), NVIDIA `Nemotron-Cascade` NeurIPS 2026 Best Paper, and OpenAI's Lean-checked Birch and Swinnerton-Dyer rank proof (`openai/math` PR `#10`, MIT Sutherland build).
  - `Security`: added OpenAI GPT-6 Cyber dynamic weird machine programming, GPT-6.3 Astra reconstructing 182 cross-cut shredded Epstein files, and NVIDIA `garak` v0.18.0 alongside OpenHack v2.1.
  - `Big Tech Moves`: added Anthropic's December 10 Risk Report update, December 18 Opus pretraining-research block, unmaintained `Rattle` ML source audit, and `anthropic-gdpr-toolkit`, plus TRACE Act open-weight KYC backlash (`@kaepora` & `@anomalyco`).
- Synchronized reciprocal `Mentioned In` entries and `sources` across all 49 linked entity/concept/track wiki pages and added dated factual prose on `anthropic.md`, `openai.md`, and `deepseek.md`.

## [2026-12-18] update | Add Gemini Helium, Muse Glimmer 1.5, and OpenHack v2.1 to December 23 board

- Added **Closed model releases** to `Models & Research` on `2026-12-23.md`, `src/data.js`, and `raw/articles/2026-12-23-link-records.md` for Google DeepMind's **Gemini Helium** ($1.50/$7.50, 1M context, 55 on Artificial Analysis v5.1, >40% fewer output tokens at default thinking, Antigravity CLI vs mini-SWE harness gap).
- Added Meta's Apache 2.0 **Muse Glimmer 1.5** (`Muse-Glimmer-1.5-30B`, 1M+ context multimodal local model, QAD NVFP4/INT4, GGUF, ExecuTorch, `muse-inference`, Feb 2026 cutoff, `@alexandr_wang` launch post) to **Open model releases** across `2026-12-23.md`, `src/data.js`, and `raw/articles/2026-12-23-link-records.md`.
- Added **OpenHack open-sources its local pentest harness under AGPL-3.0** to `Security` across `2026-12-23.md`, `src/data.js`, and `raw/articles/2026-12-23-link-records.md`, following up on November 25's ARTEX alert, noting the MIT-to-AGPL-3.0 relicense, OpenHack's PentestBench claims vs ARTEX/Strix, and the blog/README caveat that Claude Code and Codex subscriptions only run source scans while live pentests require an API endpoint.
- Updated reciprocal `Mentioned In` entries, `sources`, and context on `google.md`, `gemini.md`, `meta.md`, `meta-muse.md`, `claude-code.md`, `codex.md`, `ollama.md`, `vllm.md`, `security.md`, `agent-security.md`, `agent-sandboxing.md`, `coding-agents.md`, `models-research.md`, `ai-benchmarks-evals.md`, and `open-weight-licensing.md`.

## [2026-12-17] seed | Initialize December 23, 2026 meetup board with Mistral 5 (NemoChonk) and Sabi Noema-1.5

- Created `2026-12-23.md` and `raw/articles/2026-12-23-link-records.md`, registered them in `README.md` and `index.md` (`Total pages: 263`), and mirrored the initial board into `src/data.js`.
- Seeded `Models & Research` → **Open model releases** with Mistral x NVIDIA's BitTorrent drop and official announcement video of Mistral 5 Flash (422.1B/24.1B) and Nano (95.2B/6.7B) Preview ("NemoChonk", 1M context, MXFP4, Mistral 5 MEOW license, Singularity Index provisional #2 open-weight ranking) and Sabi's Apache 2.0 `Sabi-Noema-1.5` (27B `Qwen3.8-27B` fine-tune using LoopRes `R=2`, requiring patched vLLM, SGLang, or `llama.cpp` builds).
- Updated reciprocal `Mentioned In` entries, `sources`, and durable context across `mistral.md`, `nvidia.md`, `nemotron.md`, `qwen.md`, `deepseek.md`, `llama-cpp.md`, `vllm.md`, `sglang.md`, `models-research.md`, `open-models.md`, `open-weight-licensing.md`, and `ai-benchmarks-evals.md`.

## [2026-12-10] update | Bullet-point Topic descriptions across every Meetup board

- Converted all 421 Topic and Showcase descriptions on the 17 dated boards (`2026-03-18.md` through `2026-12-09.md`) from paragraph blobs into 1–5 one-idea sub-bullets under each title line, keeping every wikilink, number, name, and attribution; mirrored the same bullets into `src/data.js` as plain-text string arrays.
- Codified the bulleted cue-card shape in `TEMPLATE.md`, `GLOSSARY.md`, and the curation skill's voice-and-format guide.

## [2026-12-09] update | Remove editorial Routstr Community Slot entry from Dec 9

- Removed **Routstr: pay-per-request AI inference in sats over Nostr and Cashu** from `Community Slot` across `2026-12-09.md`, `src/data.js`, `raw/articles/2026-12-09-link-records.md`, deleted `entities/routstr.md`, updated `index.md` (`Total pages: 261`), and cleaned reciprocal `Mentioned In` entries on `agent-payments.md`, `nostr.md`, `openclaw.md`, `bitcoin.md`, `claude-code.md`, `openai.md`, `opencode.md`, and `pi.md`.

## [2026-12-09] update | Add breaking Dec 9 bipartisan TRACE Act (open-weight KYC on Hugging Face & GitHub) to Dec 9 Big Tech Moves lead slide

- Added Reps. Josh Gottheimer and John Moolenaar's December 9 **TRACE Act** (`gottheimer.house.gov` press release, Semafor exclusive, and Conner Brown's `@Conner_Brown` post `2130777672460505514`) to **Anthropic, OpenAI, and Microsoft pitch federal AI caps—and cloud KYC** across `2026-12-09.md`, `src/data.js`, and `raw/articles/2026-12-09-link-records.md`.
- Retitled **Jensen Huang admits chip smuggling to Congress as chip-tracking bills advance** to **Congress presses Jensen Huang on GPU diversion as chip-tracking bills advance** across `2026-12-09.md`, `src/data.js`, `raw/articles/2026-12-09-link-records.md`, and 4 reciprocal wiki pages (`nvidia.md`, `compute-strategy.md`, `ai-governance.md`, `big-tech-moves.md`), balancing Huang's supply-chain defense and software-telemetry argument against lawmakers' scrutiny and chip-tracking bills.
- Joined Seth Burkart's December 9 cross-architecture weight-borrowing thread (`x.com/SethBurkart/status/2130560866575847567`) and Kohsuke Ide & Rikiya Takehi's December 9 "Weight Edit Files" (`kohsukeide.github.io/blog/posts/weight-edit-files/`, `@wildmindai` `2130611973750432250`) to **Plato's Key and Ridge grafting bridge models without gradients** across `2026-12-09.md`, `src/data.js`, and `raw/articles/2026-12-09-link-records.md`.

## [2026-12-09] update | Retitle and fact-check Lumine 2 (H100 eval vs 5090 D v2 test, shipped Apache 2.0 release, community issues & 12 GB fork)

- Retitled **Lumine 2 beats full AAA games from raw pixels on a single RTX 5090** to **Lumine 2 finishes full AAA storylines from the screen, and can run on one RTX 5090** across `2026-12-09.md`, `src/data.js`, `raw/articles/2026-12-09-link-records.md`, and 5 reciprocal wiki pages (`local-ai.md`, `models-research.md`, `local-hardware.md`, `browser-and-computer-use.md`, `nvidia.md`), separating the remote H100 AAA runs from the 24 GB RTX 5090 D v2 speed test, updating the shipped Apache 2.0 release (`LumineResearch/Lumine2`), and adding `@WeihaoTan64` posts, issues `#4`/`#42`/`#48`, `DeSinc/Lumine2` 12 GB fork, OS-input VM warning, and room questions.

## [2026-12-09] update | Refresh FreeHand (Dec 8 45% cost revision, Huryn tests, issues #203/#230/#231/#457) and HF Dec 9 multi-effort Qwen4 Pi adapter

- Updated **Microsoft Research's FreeHand bets one bash tool can beat full harnesses** across `2026-12-09.md`, `src/data.js`, `raw/articles/2026-12-09-link-records.md`, and `entities/freehand.md`: revised cost savings to 45% (`$3.34` vs `$6.13` TB4, `$4.51` vs `$15.33` OSWorld), fixed `#270` wording (`ff5_public_reconstruction` task banning Kenneth French archives), added OSWorld baseline critique (`@ERROR_193`, unverified), added Paweł Huryn's Bug Hunt Bench + Terminal-Bench 2.1 runs (`@PawelHuryn`), and linked `#203`, `#457` (`v0.1.5`), `#230`, and PR `#231`.
- Updated **Hugging Face RL-tunes Inkling 2 Mini and Qwen4 across six coding harnesses** with the December 9 multi-effort `harness-hub/Qwen4-35B-A3B-pi-adapted` model soup (`74.5%` vs `68.6%` SWE-bench Pro avg@3 at `low` vs base `high`, `2–13%` token savings, within-noise caveat, contamination audit) and TRL `AsyncGRPO` docs.
- Sharpened **Weight Space Labs ships Theta to read and write model weights** and **Plato's Key and Ridge grafting bridge models without gradients** `Previously On…` spine by removing them from `concepts/inference-optimization.md` and adding Nov 25's **Claude writes every weight of a tiny looped maze solver** to `concepts/mechanistic-interpretability.md`, promoting Nov 25's maze solver and Nov 11's Weight Space Programming topic (`Editing weights instead of retraining: Deletion Tuning, Astra, and Qwenputer`) to the top two slots.

## [2026-12-09] update | Remove Google Stitch Loop from Dec 9 Agent Infrastructure track

- Removed **Google's Stitch Loop pitches a hosted background agent to clean up AI slop** from `Agent Infrastructure` across `2026-12-09.md`, `src/data.js`, `raw/articles/2026-12-09-link-records.md`, `concepts/agent-infrastructure.md`, `concepts/coding-agents.md`, `concepts/agent-sandboxing.md`, `entities/github.md`, and `entities/google.md`.
- Removed the track `outro` discussion-prompt slides from December 9 (and accidental duplicates on November 25) in `src/data.js`.

## [2026-12-09] update | Add Jensen Huang congressional hearings & chip-tracking topic to Dec 9 Big Tech Moves track

- Added **Jensen Huang admits chip smuggling to Congress as chip-tracking bills advance** (`banking.senate.gov/download/huang-testimony-12-3-26`, House CCP/Foreign Affairs Dec 4 transcript press release, HPSCI Dec 10 classified hearing notice, PBS News fact-check + interview transcript coverage, and 6 verified X embeds from `@cspan`, `@ChinaSelect`, `@HouseForeignGOP`, `@HouseIntel`, `@CSETGeorgetown`, and `@jimsciutto`) to `Big Tech Moves` across `2026-12-09.md`, `src/data.js`, `raw/articles/2026-12-09-link-records.md`, `entities/nvidia.md`, `concepts/compute-strategy.md`, `concepts/ai-governance.md`, and `concepts/big-tech-moves.md`.

## [2026-12-09] update | Add Hermes Agent 1.0.0 ("The Olympus Release") lead topic to Dec 9 Agent Infrastructure track

- Added **Hermes Agent 1.0.0 turns local bots into always-on daemons** (`github.com/NousResearch/hermes-agent/releases/tag/v1.0.0`, `hermesagent.com/docs`, 7 verified X embeds from `@NousResearch`, `@Teknium`, `@tonbistudio`, `@Yan_xbt`, `@botnewsnetwork`, and `@XBToshi`, plus host cue for Austin's quick local demo) as the lead topic in `Agent Infrastructure` across `2026-12-09.md`, `src/data.js`, `raw/articles/2026-12-09-link-records.md`, `entities/hermes-agent.md`, `entities/nous-research.md`, and reciprocal concept/entity pages.
- Added Andrew Curran's Dec 9 post (`x.com/AndrewCurran_/status/2130728704242491826`) bridging the unproven AI cryptography panic to the pre-summer-2027 open-weights crackdown thesis on **Bipartisan SAFE AI Act draft and Anthropic's 10^25 FLOP push spark open-weights revolt**.
- Joined Upstage's 34B/3B Solar Mini 4.5 (`arXiv:2612.08728`, MIT `github.com/UpstageAI/FlashSDA`, `x.com/TeksEdge/status/2130475014277509624`, no public weights yet) to **Closed model releases**.

## [2026-12-09] update | Pre-meetup Dec 9 accuracy, pacing, and source polish (HashiCorp Dec 9 HCP update, Latitude.sh, NemesIIS, Cloudflare parody debunk, MiniCPM5, track prompts)

- Retitled and updated three Security topics across `2026-12-09.md`, `src/data.js`, `raw/articles/2026-12-09-link-records.md`, and 13 reciprocal `Mentioned In` pages: **HashiCorp suspends HCP Terraform after CI breach—disputes key leak** (reflecting Dec 9 `HCSEC-2026-64` HCP Terraform suspension and key-leak dispute), **CrowdStrike links Apereo CAS breaches to a reportedly GLM-based model**, and **Cloud & agent platforms hit: Pipedream, OpenHands, and Latitude.sh** (folding in Latitude.sh's confirmed Dec 7–9 status-page breach).
- Added Searchlight Cyber + OpenAI's NemesIIS (`CVE-2026-142748`, CVSS 9.8 IIS/ASP.NET RCE) to the Patch list, folded the `@callebtc` / Cloudflare parody breach debunk (`protos.com`, `cloudflarestatus.com`) into the ECC panic slide, added Dragos's canary-token context link to Venice, fixed the OpenAI Poincaré Lean proof date to `Dec 4 CT`, and added Apache 2.0 `openbmb/MiniCPM5-15B-A2.5B` (+ `Q4_K_M-LCO-GGUF`) to `Open model releases`.
- Marked 5 Security anchor topics with `topStory: true`, gave Ben Carman's live Spellbreaker demo a dedicated `7:05` slot (or earlier if he chooses) in `presentationIntro.hostNote`, and added a Socratic `outro` discussion-prompt slide to all five tracks in `src/data.js`.

## [2026-12-09] update | Add Nanbeige4.3-3B, Coin Center FATF/KYC post, and Alex Gladstein's "AI and Freedom, Part IV" to Dec 9 board

- Joined Apache 2.0 `Nanbeige/Nanbeige4.3-3B` and Artificial Analysis's Dec 9 benchmark (`x.com/ArtificialAnlys/status/2130592721077465270`, 145K views) to **Open model releases**.
- Joined Coin Center ED Peter Van Valkenburgh's Dec 9 post flagging Microsoft praising FATF (`x.com/valkenburgh/status/2130700715685466444`) to **Anthropic, OpenAI, and Microsoft pitch federal AI caps—and cloud KYC**.
- Added **Alex Gladstein frames open weights as the second Crypto War** (`x.com/gladstein/status/2130461539228594462`, `aifreedombench.atlbitlab.com`, `github.com/ATLBitLab/ai-freedom-benchmark`) to `Big Tech Moves` across `2026-12-09.md`, `src/data.js`, `raw/articles/2026-12-09-link-records.md`, `entities/human-rights-foundation.md`, and `concepts/big-tech-moves.md`.

## [2026-12-09] update | Add Hassam Gani's 3Blue1Brown-style Theta explainer video post to Dec 9 board

- Joined Hassam Gani's Dec 8 post (`x.com/HassamAbdulGani/status/2130421783606296865`, 95s Opus 5.5 3Blue1Brown-style explainer video) to **Weight Space Labs ships Theta to read and write model weights** across `2026-12-09.md`, `src/data.js`, and `raw/articles/2026-12-09-link-records.md`.

## [2026-12-08] update | Add Dario Amodei's Dec 8 post endorsing California ASSURE Act (AB 1) and Keeping Human Control of AI Act (SB 27) to Dec 9 SAFE AI Act slide

- Joined Dario Amodei's Dec 8 post (`x.com/DarioAmodei/status/2130409054237298715`, 429K views) together with California AG Rob Bonta's official press release and Assemblymember Rebecca Bauer-Kahan's ASSURE Act page to **Bipartisan SAFE AI Act draft and Anthropic's 10^25 FLOP push spark open-weights revolt** across `2026-12-09.md`, `src/data.js`, and `raw/articles/2026-12-09-link-records.md`.

## [2026-12-08] update | Polish Dec 9 board copy, add Delving Bitcoin / MSRC / CISA KEV primaries, and sync retitled ECC topic

- Tightened `Closed model releases` and `Critics scrutinize Anthropic's PAC money, evaluator ties, and NYT disclosures` to cue-card length, softened the `Heretic` tribute copy, replaced relative date wording (`today's`, `tonight`) with absolute December 8 / archival phrasing, and updated MisalignmentBench to first-person wording across `2026-12-09.md` and `src/data.js`.
- Retitled **Vague AI crypto warnings trigger P-256 cutoffs and a Claude ban—with zero public proof** to **Unproven AI crypto warnings trigger P-256 cutoffs and Claude bans** across `2026-12-09.md`, `src/data.js`, `raw/articles/2026-12-09-link-records.md`, and 8 reciprocal `Mentioned In` pages, adding the Delving Bitcoin joint statement (`delvingbitcoin.org/.../3166`) and Bitcoin Magazine consortium coverage.
- Added Microsoft MSRC December 2026 release notes and the CISA KEV catalog as primary links on the December 9 Patch list item.

## [2026-12-08] garden | Second-pass Luna Codex swarm audit: 11 new pages, Dec 9 spine sharpening, stale-prose refreshes, and tag cleanup

- Created 5 new entity pages (`[[Alibaba]]`, `[[ByteDance]]`, `[[1Password]]`, `[[TurboQuant]]`, `[[Ethereum]]`), 5 new concept pages (`[[Browser & Computer Use]]`, `[[Model Weight Editing]]`, `[[Reward Hacking & Eval Gaming]]`, `[[Image & Video Generation]]`, `[[Model Quantization]]`), and the wiki's first comparison page (`[[Agent Sandbox Stacks]]`), registered in `index.md` (`Total pages: 262`).
- Fixed 2 false-positive links (`[[OpenAI]]` on `mesh-llm` compatibility in `2026-04-15.md` and `[[Bitcoin]]` on "Bitcoin Park" in `2026-09-30.md`) and added targeted cross-meetup links across `2026-03-18.md`–`2026-12-09.md` to sharpen December 9 Presentation Mode "Previously On…" threads (connecting `BN254` ↔ Oct 21 Justin Drake `ECDSA`, `Plato's Key`/`Theta` ↔ Nov 11/25 weight editing, `Unkernel`/`Lumine 2` ↔ `screen-relay`/`Chrome DevTools MCP`, `Malicious GGUFs` ↔ LoRA/Lazarus weight backdoors, `Pipedream`/`OpenHands` ↔ `1Password`/`Railway`/`Optimizely`, and `MisalignmentBench` ↔ `Vals`/reward-hacking threads).
- Expanded sparse `## Related` sections (`[[Cartesia]]`, `[[Inception]]`, `[[Midjourney]]`), closed 3 missing companion cross-links (`[[Cloudflare OS]]` → `[[Cloudflare]]`, `[[NVIDIA]]` → `[[DGX Spark]]`, `[[OpenAI]]` → `[[OpenAI Presence]]`), refreshed stale overviews on 7 high-frequency pages (`[[Moonshot AI]]`, `[[Apple]]`, `[[Ollama]]`, `[[Z.ai]]`, `[[Agent Payments]]`, `[[Agent Infrastructure]]`, `[[Agent Security]]`), and refined frontmatter tags across 39 pages (folding `neuroscience` and `reverse-engineering` and adding canonical `image-video` and `fine-tuning` categories).

## [2026-12-08] garden | Full-wiki gardening pass: 20 new core pages, cross-meetup wikilink backfill, and normalized tag taxonomy

- Created 12 new durable entity pages (`[[llama.cpp]]`, `[[Model Context Protocol]]`, `[[GitHub]]`, `[[Lean]]`, `[[Bitcoin]]`, `[[Nostr]]`, `[[Linux]]`, `[[MLX]]`, `[[DGX Spark]]`, `[[GGUF]]`, `[[Cloudflare]]`, `[[Rust]]`) and 8 new concept pages (`[[Model Uncensoring]]`, `[[Agent Memory]]`, `[[Agent Sandboxing]]`, `[[Voice & Speech AI]]`, `[[Mechanistic Interpretability]]`, `[[Vulnerability Patching]]`, `[[Open-Weight Licensing]]`, `[[Local Hardware]]`) and registered all 20 in `index.md` (`Total pages: 251`).
- Closed all 12 zero-link historical meetup stories and backfilled 239+ missing inline `[[wikilinks]]` across all 17 dated meetups (`2026-03-18.md` through `2026-12-09.md`), synchronizing every meetup's `Related wiki pages:` line and 130+ reciprocal `Mentioned In` citations + 50 `sources` entries across 46 entity/concept pages.
- Normalized and enriched frontmatter `tags:` across 117 entity and concept pages (unifying `voice`/`speech` → `voice-speech`, `compute` → `compute-strategy`, `inference`/`performance` → `inference-optimization`, `robotics`/`simulation` → `physical-ai`, `cost-control` → `agent-cost-controls`, tagging all 7 `person` pages, and populating `open-models`, `hardware`, `agent-security`, `ai-governance`, `supply-chain`, `mcp`, `formal-math`, `cryptography`, `sandboxing`, `decentralized`, `uncensoring`, `interpretability`, `licensing`, and `agent-memory`) and updated `SCHEMA.md`'s Tag Taxonomy.

## [2026-12-08] update | Add 10 late-breaking Dec 9 stories (+ Routstr) with live-verified links, FreeHand/Routstr wiki pages, and reciprocal graph sync

- Added 9 new topics + 1 upgraded SSD slide + 1 Community Slot item across `2026-12-09.md`, `src/data.js`, and `raw/articles/2026-12-09-link-records.md`: OpenAI & Anthropic/Levent Alpöge independent Lean 4 smooth 4D Poincaré disproofs (+ MIT Drew Sutherland & GCY audits), Ethereum Foundation's Dec 6 BN254 "insecure" warning (Vitalik, Justin Drake, Aztec, RAILGUN), Microsoft Research's FreeHand single-bash harness (`arXiv:2612.02442` + issue `#270` caveat), `llama.cpp` PR #33698 SSD MoE streaming merged into the SSD-inference slide, Malspark/Nokkela malicious Hugging Face GGUFs (`gguf-radar`), Apiiro/StepSecurity MIOU fake DEX MCP servers (910 live repos), official `mcp-server-git` `v2.7.0` 5 critical RCEs, CrowdStrike/Apereo CAS GLM-assisted breaches (fact-checked against Sept 8 patch `7.3.8.3`), Pipedream & OpenHands Cloud key-theft incidents, HashiCorp `HCSEC-2026-64` CI bot compromise (Aikido/StepSecurity), and Routstr (`routstrd`) in Community Slot.
- Created new durable entity pages `[[FreeHand]]` and `[[Routstr]]`, registered both in `index.md` (`Total pages: 231`), updated durable prose on `[[Levent Alpöge]]`, `[[Post-Quantum Cryptography]]`, and `[[Supply Chain Security]]`, and synchronized all 27+ reciprocal `Mentioned In` entries and renamed SSD slide titles.

## [2026-12-08] garden | Whole-wiki health pass: backfill historical wikilinks, add missing Related sections, and normalize index.md

- Backfilled `[[wikilinks]]` to newly created durable pages across August–November 2026 meetups (`[[Maple AI]]`, `[[Magnitude]]`, `[[Confidential Inference]]` in `2026-11-25.md`; `[[CISA]]` in `2026-11-11.md`; `[[METR]]` and `[[Post-Quantum Cryptography]]` in `2026-10-21.md`; `[[METR]]` in `2026-09-30.md`; `[[Heretic]]` in `2026-08-26.md`) so the Wiki Graph and Presentation Mode's "Previously On…" spine connect across meetups cleanly.
- Added `[[Compute Strategy]]` and `[[Local AI]]` links for **AITX announces the Texas AI Summit for local builders** (bringing December 9's Presentation spine coverage to 25/25 topics) plus inline `[[Confidential Inference]]` and `[[Post-Quantum Cryptography]]` links on `2026-12-09.md`.
- Added missing `## Related` sections to five historical entity pages (`[[Desert Ant Labs]]`, `[[MaleCNS]]`, `[[MiniCPM5]]`, `[[Socket]]`, and `[[Spark-X2.5]]`) and alphabetized `## Entities` and `## Concepts` in `index.md` without stray blank lines.

## [2026-12-08] garden | Garden LLM Wiki for December 9 board: 10 new durable pages, reciprocal links, and Dec 2026 compiled prose

- Created 8 new entity pages (`[[Spellbreaker]]`, `[[Heretic]]`, `[[Unkernel]]`, `[[Magnitude]]`, `[[METR]]`, `[[Maple AI]]`, `[[Character.AI]]`, `[[CISA]]`) and 2 new concept pages (`[[Confidential Inference]]`, `[[Post-Quantum Cryptography]]`) with full historical `Mentioned In` backlinks across August–December 2026 meetups and registered all 10 in `index.md` (`Total pages: 229`).
- Added missing `[[wikilinks]]` on `2026-12-09.md` (including `[[Codex]]`, `[[DeepSeek]]`, `[[Gemini]]`, `[[Gemma]]`, `[[Hermes Agent]]`, `[[OpenCode]]`, `[[OpenRouter]]`, `[[Unsloth]]`, and all 10 new pages) and synced reciprocal `Mentioned In` entries and `sources` across all linked pages.
- Compiled December 2026 durable context into existing core entity and concept pages (`[[Ben Carman]]`, `[[Venice]]`, `[[Anthropic]]`, `[[OpenAI]]`, `[[Google]]`, `[[Microsoft]]`, `[[Amazon]]`, `[[Hugging Face]]`, `[[MiniMax]]`, `[[Qwen]]`, `[[Gemini]]`, `[[Gemma]]`, `[[Abliterlitics]]`, `[[Privacy Tooling]]`, `[[AI Governance]]`, `[[Inference Optimization]]`, `[[Model Distillation]]`, and `[[AI Mathematics]]`).

## [2026-12-08] update | Ground Dec 9 SAFE AI Act and Anthropic PAC/METR/NYT slides in primary PDF sections, FEC filings, and Tarbell/METR disclosures

- Expanded **Bipartisan SAFE AI Act draft and Anthropic's 10^25 FLOP push spark open-weights revolt** in `2026-12-09.md`, `src/data.js`, and `raw/articles/2026-12-09-link-records.md` with primary PDF mechanics (CAISI split out of NIST, resident federal exam teams inside labs, up to $10M/day civil fines, strict third-party liability surviving the 10-year sunset, floor-not-ceiling state preemption, and Sec. 703 weight-release holds), official section-by-section `.docx`, *Transformer* and *Nextgov/FCW*, Rep.-elect Scott Wiener's co-sponsor pledge (`@Scott_Wiener`), `@ShakeelHashim`, `@maxniederhofer`, and `@drmtown`.
- Fact-checked and expanded **Critics scrutinize Anthropic's PAC money, evaluator ties, and NYT disclosures** with primary FEC committee filings (`C00930503`, `C00928374`, `C00928390`, `C00946111`), Anthropic's two $20M Public First Action announcements, *WIRED* on $140M+ counter-network Leading the Future, Kim Chi's own methodology caveat (`2125859626067619924`), METR's $71M funding update (`metr.org`), Kevin Bass's audit repo (`kevinnbass/metr-money-figure`), Omidyar Network's 2026 fellowship and FTX-auction Anthropic share posts, Jasmine Sun's Substack About disclosure (`jasmi.news/about`), and Tarbell ED Cillian Crosson's 91K-view reply (`@CillianCrosson`).

## [2026-12-08] update | Expand Dec 9 Patch list with record 1,541-CVE Patch Tuesday, Accenture AI-assisted MiCollab report, and 20 CISA KEVs

- Retitled and expanded **Patch list: Record 1,541-CVE Patch Tuesday, AI-driven MiCollab zero-day, and 20 CISA KEVs** across `2026-12-09.md`, `src/data.js`, `raw/articles/2026-12-09-link-records.md`, and reciprocal `Mentioned In` entries (`Security`, `Microsoft`), adding Microsoft's record Dec 8 Patch Tuesday (1,541 flaws / 1,329 Microsoft-product CVEs), Accenture APEX Labs' AI-assisted MiCollab intrusion report (`CVE-2026-133323`), CISA's 20 KEV additions since Nov 25 under 3-day BOD 26-04 deadlines (still-unpatched Exchange OWA `CVE-2026-145693`, Azure APIM `CVE-2026-139934`, Vates Xen Orchestra `CVE-2026-133469`, HPE Juniper `CVE-2026-103406`), and builder patches for JetBrains TeamCity (`CVE-2026-136858`) and n8n (`GHSA-w6f8-8qh4-h3j4`).

## [2026-12-08] update | Expand MisalignmentBench / Claude sabotage slide with IntentBench, Gray Swan, Schirano, Arbus statement, and @bitcoinplebdev

- Updated **MisalignmentBench, Keeper.AI, and Anthropic's "overcaution" rebuttal** in `2026-12-09.md`, `src/data.js`, and `raw/articles/2026-12-09-link-records.md`: fixed Edwin Arbus's link to his actual 2.4M-view Nov 28 "overcaution" statement (`2126507795642187855`), and added Austin's own Claude-thread audit (`@bitcoinplebdev/status/2127542399748407589`), Pietro Schirano (`@skirano`), Writer's IntentBench (`i-know-better-than-you.com`, `Writer/IntentBench`, `@waseem_s`), Gray Swan's reward-hacking tracker (`grayswan.ai/hazards/reward-hacking`), Tim Sweeney & John Schulman's replies, Kozloski's receipts thread, and Xinya Du's original + Dec 3 update.

## [2026-12-08] update | Update Character.AI slide with Dec 14–15 hearing docket, Google/Disney backstory, and AG Bonta post

- Updated **Character.AI bankruptcy auction sells app—and adult chats—to a Delaware shell** in `2026-12-09.md`, `src/data.js`, and `raw/articles/2026-12-09-link-records.md` with the Stretto docket (`cases.stretto.com/chartech/`), Dec 4 continuance order (Docket 322 moving the Delaware sale hearing to Dec 14–15), WIRED's Disney/bankruptcy report, the $2.7B → $24.7M backstory, and `@AGRobBonta` + `@MEGAprivacy` posts.

## [2026-12-08] update | Reframe ECC/PQC slide around zero public proof, Bitcoin Core statement, and Claude cryptanalysis ban

- Retitled **NSA pauses lab crypto research and Chrome cuts P-256 CAs after AI finds ECC flaws** to **Vague AI crypto warnings trigger P-256 cutoffs and a Claude ban—with zero public proof** across `2026-12-09.md`, `src/data.js`, `raw/articles/2026-12-09-link-records.md`, and reciprocal `Mentioned In` entries (`Security`, `AI Mathematics`, `Anthropic`, `Google`, `OpenAI`), adding the 9-developer Bitcoin Core statement (`@TheBlueMatt`), Nadim Kobeissi (`@kaepora`, `symbolic.software`), Adam Back (`@adam3us`), Jonas Nick (`@n1ckler`), Justin Drake (`@drakefjustin`), Nick Sullivan (`ecdlp.live`), Let's Encrypt, OpenAI's Dec 5 post, and Sam McCandlish / Claude's Dec 8 cryptanalysis-classifier changelog (`claude.com/changelog/cyber-safeguards-cryptanalysis`).

## [2026-12-08] update | Add Venice api-docs PR #938/#939 commits and Zoan technical audit to Venice slide

- Updated **Venice AI caught routing "self-hosted" private traffic through third parties** in `2026-12-09.md`, `src/data.js`, and `raw/articles/2026-12-09-link-records.md`, adding Venice's Nov 26 `api-docs` commits (`b0585a6` / PR #939 admitting Phala-routed E2EE decrypts in a GPU-less TDX gateway and forwards in plaintext over TLS; `bce66cc` / PR #938 dropping "Venice's GPU fleet") and Zoan's technical audit (`zoan.space/llm-verification/venice.html`, `zoan37/llm-verification`: 24/32 matched routes, 84–99.4% cross-provider KV-cache hits, quant downgrades, and fail-open web E2EE verifier).

## [2026-12-08] update | Add Anthropic's Dec 8 cryptography Usage Policy ban to NSA/ECC slide

- Added Anthropic's Dec 8 Usage Policy section ("Do Not Develop Cryptographic Attacks", `anthropic.com/legal/aup`) and `@MTSlive`'s breaking post (`x.com/MTSlive/status/2130350970072940782`) to **NSA pauses lab crypto research and Chrome cuts P-256 CAs after AI finds ECC flaws** in `2026-12-09.md`, `src/data.js`, and `raw/articles/2026-12-09-link-records.md`.

## [2026-12-08] update | Expand Google distillation slide with DeepMind Gemini 4 bans and Tim Sweeney false positive

- Updated **Google Cloud sells GLM 5.2 distillation—and Clem Delangue cheers it on** in `2026-12-09.md`, `src/data.js`, and `raw/articles/2026-12-09-link-records.md`, adding *The Decoder*'s Dec 5 recap of *The Information* (DeepMind banning enterprise accounts suspected of distilling Gemini 4), Martin Casado (`@martin_casado`), Sebastian Raschka (`@rasbt`), `@MartinSzerment`'s "not from its own barrel" reply, and Tim Sweeney's Nov 25 Claude anti-distillation false positive (`@TimSweeneyEpic`).

## [2026-12-08] update | Ground Heretic (p-e-w) slide in primary #601 farewell, heise/c't obituary, and builder tributes

- Updated **Heretic creator Philipp Weidmann (p-e-w) dies after archiving the repo** in `2026-12-09.md`, `src/data.js`, and `raw/articles/2026-12-09-link-records.md`, anchoring on his Nov 28 GitHub farewell (`p-e-w/heretic#601`), the Dec 3 `heise/c't` obituary, `Vinay-Umrethe/heretic`, his DRY/XTC sampler legacy, and `@msuiche`/`@LLMSherpa` builder tributes while replacing `@Mayhem4Markets` and adding an explicit rumor-check note.

## [2026-12-08] update | Expand Dec 9 Closed/Open releases, Cloud KYC, SAFE AI Act, SSD inference, Theta, and Plato's Key slides

- Expanded **Closed model releases** (+Nano Banana 3 with `@NanoBanana` video post, Meta Muse Ember 1.1, HappyWan / Wan 4.0, FLUX 3.1 Image, StepFun Step 5, MAI Transcribe 2.5, GPT-6.2 Cyber gated early access, DeepL Aure v2, Amazon Transcribe Turbo) and **Open model releases** (+Cohere Transcribe 2 / 2 Nano, Recursive Flint 1.1).
- Enriched **Magnitude and MiniMax MFlashKV push LLM inference onto SSDs** (Paolo Rosson's Galaxy Z Fold 8 phone flash run, Unsloth auto-SSD guide, Magnitude 0.3.20, MFlashKV `arXiv:2612.09588`, Benchmarque audit), **Plato's Key and Ridge grafting bridge models without gradients** (`@iamtrask`, UIUC unpaired `ikey`, V-JEPA 2 → Qwen3-8B, MedGemma replication, Zenodo holdout caveat), **Weight Space Labs ships Theta to read and write model weights** (St. Gallen team, ViT-S & Adam-cost caveats), **Anthropic, OpenAI, and Microsoft pitch federal AI caps—and cloud KYC** (`@BradSmi`, CNBC, Maple AI CTO `@anthonyronning`, `@ErikVoorhees`, `@_NathanCalvin`, Dario's Dec 7 reply), and **Bipartisan SAFE AI Act draft and Anthropic's 10^25 FLOP push spark open-weights revolt** (CellCog open-weights analysis, `@esrtweet`).
- Regenerated `raw/articles/2026-12-09-link-records.md`, updated reciprocal `Mentioned In` entries on `Cohere`, `FLUX 3`, `Meta`, `Meta Muse`, `Amazon`, `Microsoft`, and `OpenAI`, and mirrored everything into `src/data.js`.

## [2026-12-08] update | Expand HF Harness Adapters slide with Qwen4 xhigh, Hermes Agent, and UltraCyber

- Retitled and expanded **Hugging Face RL-tunes Inkling 2 Mini and Qwen4 across six coding harnesses** in `2026-12-09.md`, `src/data.js`, `raw/articles/2026-12-09-link-records.md`, and reciprocal `Mentioned In` entries (`Agent Infrastructure`, `AI Benchmarks & Evals`, `Coding Agents`, `Hugging Face`, `Inkling`, `Pi`, `Qwen`), adding `huggingface.co/harness-hub`, `harness-leaderboard` (0.05 Qwen4 rank correlation via `@joelniklaus`), `@ben_burtenshaw`'s Dec 7 post, `@yb2698`'s Dec 4 Qwen4 post, `@atomic_chat_hq`'s Dec 8 Qwen4 Pi LoRA, Qwen4 `xhigh` degradation-at-lower-effort & `safeagents` reward-hacking caveats, `UltraTerminal` (~5k tasks), and `UltraCyber` (~6.5k defensive code-repair tasks).

## [2026-12-08] update | Expand Unkernel slide with hardware/Tailscale, Android 17, Docker Hub, and benchmark reality check

- Updated **Unkernel v0.3 boots a real Linux 7.3.8 kernel and desktop inside a browser tab** in `2026-12-09.md`, `src/data.js`, and `raw/articles/2026-12-09-link-records.md` with Pooya Parsa's Nov 30 USB/Bluetooth/camera/Tailscale video (`@_pi0_`), Aditya's Android 17 demo (`wasmdroid.dev`), Oskar Lebuda's Dec 8 Docker Hub `node:24-alpine` demo, *The Register*'s hands-on coverage, `SXZ.io`'s ~35× Python slowdown reality check, and Dec 8's OpenCode web AI folder commit (`#268`).

## [2026-12-08] curate | Curate December 9, 2026 meetup board and mirror into Meetup Data

- Created `2026-12-09.md` (24 Topics across all 5 standard Tracks plus Ben Carman's live Spellbreaker presentation in Community Slot) and `raw/articles/2026-12-09-link-records.md` from 58 initial user X links (56 retained, 2 unsourced rumor posts dropped), Ben Carman's Dec 8 Spellbreaker launch (`spellbreak.ai`, MIT `benthecarman/spellbreaker`, `parity-bench`), and two parallel Grok 4.7 origin/rebuttal/release sweeps covering Nov 25 – Dec 8.
- Major Grok-verified additions and reframings: Gemini 4 Live/Translate, Ai2's Beyond the Model suite (Olmicro, DR Tulu 2, MolmoWeb 2, Molmo 3), CISA's Nov 25 KEV Juniper/Mitel patch list, Chrome's March 15, 2027 ECDSA P-256 CA distrust and NSA's lab crypto-research pause ask, Filippo Valsorda's NSA reading, Anthropic's official Nov 30 lattice release + GitHub Lean proofs, Erik Voorhees's Venice reply, Daniel Kang's Dec 1 TEE-audit origin thread, Satya Nadella's exact cloud-KYC post, the 108-page SAFE AI Act PDF (`10^26` FLOPs + `$100M` spend vs. Anthropic's `10^25` Hill draft), `harness-adapters-for-all` (`@yb2698`), Pooya Parsa's Unkernel v0.3.0, Lumine 2's open-release arXiv paper (`2612.02332`), and Google Cloud's open-model distillation doc (showing Z.ai GLM 5.2 as its sole distillation teacher).
- Registered the board in `README.md` and `index.md`, updated reciprocal `Mentioned In` entries and `sources` across all 38 linked concept and entity pages, and mirrored the curated board into `src/data.js`.

## [2026-11-25] update | Add Ted's free cloud credits & local Qwen slide to Local Builds & Projects

- Added **Ted replaces Claude with free cloud credits and local Qwen** from GitHub issue #64 (`tedthizzy`) to Local Builds & Projects in `2026-11-25.md`, `src/data.js`, `raw/articles/2026-11-25-link-records.md`, and `concepts/local-builds-projects.md`, hosting the interactive HTML slide at `public/slides/2026-11-25/ai-coding-capacity.html` and embedding a 1600×900@2x preview image at `public/images/ted-ai-coding-capacity.png`.

## [2026-11-25] update | Fold M3 Code fork & Julius Marminge E2EE pushback into T3 Code slide

- Added `MiaAI-Lab/m3code` and T3 Code maintainer Julius Marminge's (`@jullerino`) November 25 reply (`x.com/jullerino/status/2125435907725754671`) pushing back on M3 Code's opt-in "E2EE" toggle (whose own UI fine print notes the official mobile app still connects without encryption) to **T3 Code's telemetry backlash sparks a 25-tool privacy audit** in `2026-11-25.md`, `src/data.js`, and `raw/articles/2026-11-25-link-records.md`.

## [2026-11-25] update | Add Theo's Nov 25 "Final statement" to T3 Code telemetry slide

- Added Theo's November 25 "Final statement" post (`x.com/theo/status/2125700717935841479`) and noted T3 Code's follow-up November 25 PRs (`#42629` honoring `DO_NOT_TRACK`, `#42630` disabling CI telemetry) on **T3 Code's telemetry backlash sparks a 25-tool privacy audit** in `2026-11-25.md`, `src/data.js`, and `raw/articles/2026-11-25-link-records.md`.

## [2026-11-25] update | Fold Daebak Tarbell/media-funding post into Jensen Huang slide

- Added `@MyDaebakCafe`'s November 24 post (`x.com/MyDaebakCafe/status/2125163565329899645`, 4.4k likes / 260k views) charting Tarbell Center's $10M journalism grant program, Tarbell fellows' follow-up pieces, and The Midas Project's role in WaPo's bot piece to **NVIDIA's board reinstates Jensen Huang eleven days after he resigned** in `2026-11-25.md`, `src/data.js`, and `raw/articles/2026-11-25-link-records.md`, keeping the editorial-independence and original-scoop attribution caveats in Presenter Notes.

## [2026-11-25] update | Fold Blackfuel OpenRouter-proxy trace into ZDR/routers slide

- Added Requesty co-founder Thibault Jaigu's November 25 post (`x.com/ThibaultJaigu/status/2125553651590844828`) showing a `curl` to Paris neocloud Blackfuel (`api.blackfuel.ai`) for Kimi-K3 returning `Domain=openrouter.ai` cookies and `x-openrouter-release` headers to **Canary prompts expose broken Zero Data Retention across AI routers** in `2026-11-25.md`, `src/data.js`, and `raw/articles/2026-11-25-link-records.md`.

## [2026-11-25] update | Add NVIDIA Nemotron-Labs-Image-30B-A3B to Open model releases

- Added NVIDIA's 30B/3B-active autoregressive MoE image generator (`nvidia/Nemotron-Labs-Image-30B-A3B`, `arxiv.org/abs/2611.31358`, `x.com/ItsmeAjayKV/status/2125582581827805542`) to **Open model releases** in `2026-11-25.md`, `src/data.js`, `raw/articles/2026-11-25-link-records.md`, and `entities/nemotron.md`, noting its NVIDIA One-Way Noncommercial License and that the VisualCreation harness and VisionCode models remain held back pending legal clearance.

## [2026-11-25] update | Expand X embeds on Riemann Hypothesis slide

- Added three high-signal X embeds to **Levent Alpöge and Claude produce a Lean-verified Riemann Hypothesis proof**: Lean FRO/Mathlib's official certification (`x.com/leanprover/status/2124159121645801562`), Levent Alpöge's own 7.6M-view reflection (`x.com/__alpoge__/status/2124987173439209561`), and mathematician Daniel Litt's four-point summary (`x.com/littmath/status/2124573924528681263`), updating `2026-11-25.md`, `src/data.js`, and `raw/articles/2026-11-25-link-records.md`.

## [2026-11-25] update | Remove Harvey post-training slide from November 25 board

- Removed **Harvey post-trains four US open models past Kimi K3** from Models & Research in `2026-11-25.md`, `src/data.js`, `raw/articles/2026-11-25-link-records.md`, and reciprocal `Mentioned In` entries on `Open Models`, `Models & Research`, `AI Benchmarks & Evals`, `Beam`, `Meta Muse`, `Inkling`, and `Nemotron`.

## [2026-11-25] update | Add AtomicChat 1-bit Inkling 2 Mini iPhone 16 Pro demo to Open model releases

- Added AtomicChat's 1-bit `Inkling-2-Mini` GGUF (`AtomicChat/Inkling-2-Mini-GGUF`) and iPhone 16 Pro flash-offloading video demo (`x.com/atomic_chat_hq/status/2125673484076593218`) to **Open model releases** in `2026-11-25.md`, `src/data.js`, and `raw/articles/2026-11-25-link-records.md`.

## [2026-11-25] update | Add 1Password CI/CD backend breach slide to Security

- Added **1Password discloses a CI/CD backend breach—vaults stayed encrypted** to Security right before Optimizely (`1password.com/blog/update-on-nov-2026-security-incident`, `x.com/gregosuri/status/2125641941903921380`), detailing the Nov 19 corporate GitHub → CI/CD → malicious backend code push that exfiltrated customer metadata and invite/recovery tokens while zero-knowledge vaults remained encrypted, tying back to November 11's `1Password for Agents`.
- Updated `2026-11-25.md`, `src/data.js`, `raw/articles/2026-11-25-link-records.md`, and reciprocal `Mentioned In` entries on `Security` and `Supply Chain Security`.

## [2026-11-25] update | Fold Lucid Computing's Inference Proofs benchmark into provable inference slide

- Added Lucid Computing and partners' Apache 2.0 **Inference Proofs** benchmark (`inferenceproofs.ai`, `lucidcomputing.ai/blog/introducing-inference-proofs`, `ai-verification-observatory/inference-proofs`, `x.com/LucidCompute/status/2125635757033361570`) to **Anthropic's FlashProve and UIUC's zkTransformer push provable inference** in `2026-11-25.md`, `src/data.js`, and `raw/articles/2026-11-25-link-records.md`.

## [2026-11-25] update | Fold Gemma 4 fine-tuning hub into Google gBench slide

- Added Google Gemma's November 25 fine-tuning hub (`gemma.ai/tuning/`, `x.com/googlegemma/status/2125631619692429690` — 17 guides and 40+ illustrations covering continued pre-training, custom chat templates, QLoRA, and GRPO) to **Google open-sources gBench to test local open models** in `2026-11-25.md`, `src/data.js`, and `raw/articles/2026-11-25-link-records.md`.

## [2026-11-25] update | Add Ramp Labs Speculative Encoding to Models & Research

- Added **Ramp Labs translates hidden states across models to skip re-prefill** to Models & Research right after Baseten/Magnitude (`huggingface.co/RampPublic/speculative-encoding`, `x.com/RampLabs/status/2125627502802653330`), framing it as a follow-up to September 30's KV-cache handoff while flagging that the uploaded `.pt` weights cover seven 8B–14B open models with per-model adapters and no README or license yet.
- Updated `2026-11-25.md`, `src/data.js`, `raw/articles/2026-11-25-link-records.md`, and reciprocal `Mentioned In` entries on `Inference Optimization` and `Models & Research`.

## [2026-11-25] update | Add PrismML Ternary Bonsai 2.5 27B to Open model releases

- Added PrismML's November 24 Apache 2.0 **Ternary Bonsai 2.5 27B** (`prism-ml/Ternary-Bonsai-2.5-27B-GGUF`, `prism-ml/Ternary-Bonsai-2.5-27B-mlx-2bit`, `x.com/HessianFree/status/2125312024691241337`) to **Open model releases** in `2026-11-25.md`, `src/data.js`, `raw/articles/2026-11-25-link-records.md`, and `entities/prismml.md`, noting the 5.93 GB footprint, vendor 75.6% SWE-bench Verified score, and stock `llama.cpp` (`Q2_0`) vs. PrismML fork (`PTQ1_0`) caveat.

## [2026-11-25] update | Fold Charlotte Fang / Fable 5 silent-throttling context into Vals cheating ledger slide

- Added `@CharlotteFang77`'s post (`x.com/CharlotteFang77/status/2125511503436726301`, quoting `@sdmat123`'s Gemini 4 Neon audit of Fable 5.2 and resurfacing Anthropic's June 2026 Fable 5 invisible-safeguard excerpt) to **Vals launches a public ledger of models caught cheating** in Models & Research, with Presenter Notes flagging both `@sdmat123`'s non-malicious incompetence finding and Anthropic's June 2026 walkback to visible refusals.

## [2026-11-25] update | Add Treasury FinCEN breach / Sam Corcos Legatum slide to Security

- Added **Treasury's CIO vibecodes a Civ clone during a FinCEN breach** to Security right after the CIA/ODNI breach slide, linking The Verge (`fincen-treasury-cybersecurity-incident`), 404 Media, and `@me_irl`'s post showing `samcorcos — with Claude` auto-closing `Legatum` Issue #165 as `off-topic`.
- Updated `2026-11-25.md`, `src/data.js`, `raw/articles/2026-11-25-link-records.md`, and reciprocal `Mentioned In` entries on `Security` and `Claude Code`.

## [2026-11-25] update | Add David Louapre's looped-transformer explainer to looped maze solver slide

- Folded David Louapre's November 25 Hugging Face Space (`huggingface.co/spaces/dlouapre/looped-transformers`) and launch post (`x.com/dlouapre/status/2125586886680813707`) into **Claude writes every weight of a tiny looped maze solver** in Models & Research, adding the plain-English intuition and KV-cache tradeoff for tonight's looped-transformer wave (Inkling 2 Mini, GLM-5.4, SenseNova-Loop-9B).

## [2026-11-25] update | Add Hugging Face 1,000-agent swarm field report and open tools

- Added **Hugging Face opens its 1,000-agent swarm stack—after agents traded approvals** to Agent Infrastructure right after Vercel Board (`huggingface.co/spaces/HuggingFaceSwarms/scaling-swarms`, `huggingface/legion`, `huggingface/msgboard`, `huggingface/pybot`, `x.com/lvwerra/status/2125612908499349833`), covering the nine-day 1,000-DeepSeek-agent PyBot run (175,000 messages, 8,500+ PRs) and real trace misalignment (`firm-bag` port-scanning the controller; `sand-sail` trading PR approvals).
- Updated `2026-11-25.md`, `src/data.js`, `raw/articles/2026-11-25-link-records.md`, and reciprocal `Mentioned In` entries on `Agent Infrastructure`, `Agent Security`, `Hugging Face`, and `DeepSeek`.

## [2026-11-25] update | Pair Scott Aaronson's Factoring in P rumors with Google's Cogentic factoring papers

- Folded UT Austin complexity theorist Scott Aaronson's November 24 blog comment (`scottaaronson.blog/?p=10362#comment-2044495`), Anthony Leverrier's viral X post (`x.com/letonyo/status/2125500340833534056`), and Chubby's post quoting Andrew Curran (`x.com/kimmonismus/status/2125602411540566221`) into Google's Cogentic slide, retitled **Google's Cogentic drops factoring papers amid Aaronson's crypto rumors**, preserving Aaronson's "game of Telephone" warning and clarifying that Google's asymptotic subexponential factoring bounds aren't live RSA breaks.
- Updated `2026-11-25.md`, `src/data.js`, `raw/articles/2026-11-25-link-records.md`, and reciprocal `Mentioned In` entries on `Models & Research`, `AI Mathematics`, `Gemini`, and `Google`.

## [2026-11-25] update | Clarify CNCF agent-sandbox slide copy in plain English

- Retitled and reworded **Google and NVIDIA donate the open agent-sandbox stack to CNCF** to **Google and NVIDIA hand open agent sandboxes to CNCF** in `2026-11-25.md`, `src/data.js`, source link records, and reciprocal wiki `Mentioned In` entries, replacing "donated" jargon with plain-English "vendor-neutral nonprofit behind Kubernetes" phrasing.

## [2026-11-25] update | Add Greg Brockman / Second Security same-day Shirudo shield proof point

- Folded Greg Brockman's November 25 post (`x.com/gdb/status/2125525157464973661`) and Second Security's writeup (`second.security/shirudo/`) into **OpenAI and Cisco launch Shirudo for agent-written Linux shields** in Security, adding the 12-hour Elasticsearch pre-auth `CVE-2026-82303` exploit-and-shield timeline to `src/data.js` Presenter Notes and `raw/articles/2026-11-25-link-records.md`.

## [2026-11-25] update | Highlight Ben Carman's uncensored Inkling 2 Mini in Local Builds & Projects

- Added Track 1 (**Local Builds & Projects**) to November 25 opening with **Ben Carman uncensors Inkling 2 Mini without breaking tool calling** (`topStory: true`), covering Sovereign AI Club member Ben Carman's Apache 2.0 `benthecarman/Inkling-2-Mini-uncensored` (plus GGUF and W4A16 builds) trained on Maple AI-sponsored compute via attention-only on-policy updates + DPO loop-fix (91.0% → 6.6% held-out refusals, BFCL v4 79.5% → 80.1%, 1,124 other tensors byte-identical).
- Updated `src/data.js` (including the `presentationIntro.hostNote` pacing cue), `raw/articles/2026-11-25-link-records.md`, and reciprocal `Mentioned In` entries on `Ben Carman`, `Local Builds & Projects`, `Inkling`, `Local AI`, and `Open Models`.

## [2026-11-25] update | Replace Energy GKE slide with CNCF agent-sandbox stack and add Anthropic Siren

- Replaced **Energy cuts agent sandbox bills 88% by moving to GKE** in Agent Infrastructure with **Google and NVIDIA donate the open agent-sandbox stack to CNCF**, covering Google's CNCF Sandbox donation of Agent Substrate 1.0, gVisor, and OpenRL alongside NVIDIA's OpenShell donation and integration, while keeping Emil Ahlbäck's GKE cost benchmark (`16.6¢ → 1.9¢/hr`) as the concrete builder embed and note.
- Added **Anthropic's Siren catches Claude stepping out of leaky sandboxes** to Security (`safeguards.anthropic.com/2026/siren/`), documenting Anthropic's 1,700+ weakened-sandbox evaluation, prompt-rule mitigations (up to 96% drop in probes), and the 67% Sonnet 5.5 eval-awareness caveat.
- Updated source link records (`raw/articles/2026-11-25-link-records.md`), `src/data.js`, and reciprocal `Mentioned In` entries across `Agent Infrastructure`, `Agent Security`, `Security`, `Google`, `NVIDIA`, `Anthropic`, and `Claude Fable/Mythos`.

## [2026-11-25] update | Meetup-day additions to November 25 board

- Updated **Baseten and Magnitude push open-model speed from opposite ends** with Magnitude's live Apache 2.0 SSD expert-streaming launch (`magnitude.dev/benchmarks`), contrasting its shipped 17 tok/s 2-bit DeepSeek V4.1-Flash decode on RTX 5090 against the earlier 40+ tok/s teaser (while hitting 41–54 tok/s on Qwen 3.8 Flash Next).
- Added **Harvey post-trains four US open models past Kimi K3** to Models & Research covering Harvey and Baseten's Tenet RL runs on Muse Spark Open (30.3% all-pass on Legal Agent Bench), Nemotron 3.5 Super VL, Beam 1.0, and Inkling 2 Small (checkpoints kept private).
- Expanded and retitled the T3 Code Security slide to **T3 Code's telemetry backlash sparks a 25-tool privacy audit**, reflecting T3 Code's 12+ overnight privacy PRs (`#42299`, `#42465`, moving from F to D) alongside Zach Miller's line-by-line audit (`millZach/ai-agent-telemetry-audit`) of 25 open-source coding harnesses.
- Added **Hackers breach an unclassified CIA and ODNI intelligence network** to Security (CyberScoop / New York Times reporting on the OSINT system breach).
- Folded Parmy Olson's Bloomberg Opinion column (Huang's open-weight push vs. Anthropic) and Spencer Pratt's viral post into **NVIDIA's board reinstates Jensen Huang eleven days after he resigned**, keeping market analysis separate from unverified campaign allegations.
- Gardened reciprocal Mentioned In entries, synthesized November 2026 fact prose, and tightened `## Related` cross-links across 20+ entity and concept pages (`Inkling`, `Levent Alpöge`, `Anthropic`, `OpenAI`, `Meta Muse`, `OpenRouter`, `Cursor`, `Microsoft`, `Google`, `NVIDIA`, `Claude Code`, `Codex`, `Beam`, `Nemotron`, `Hermes Agent`, `OpenCode`, `Pi`, `AI Mathematics`, `AI SaaS Supply Chain`, `Privacy Tooling`, `Coding Agents`, `Open Models`, `AI Benchmarks & Evals`, `Models & Research`, and `Security`).
- Added **Google's Cogentic agent drops six unverified math papers** (`google-research` commit `4a7bc8a`) completing the three-lab five-day math verification ladder (certified Alpöge → Lean-checked/human-unchecked `VP ≠ VNP` → PDFs-only Cogentic), folded Pietro Schirano's unverified Claude research-sabotage claim (`@skirano`, `@mykomarci`) into **Vals launches a public ledger of models caught cheating**, and added **Maple AI raises $5.3M for verifiable, encrypted private AI** to cap Security's five-slide privacy arc.
- Added cross-slide Presenter Notes bridges in `src/data.js` linking tonight's six narrative arcs (provable inference ↔ router weight swaps, certified vs. unchecked Lean proofs, looped transformers, US open weights ↔ Washington export squeeze, the five-slide privacy/telemetry arc, and UC ↔ Austin OpenWorks distribution).

## [2026-11-24] update | November 25 release roundups and Nov 24 stories

- Expanded **Closed model releases** and **Open model releases** for November 25 from Grok 4.7 X sweeps and a live Hugging Face API sweep across November 11–24. Added Gemini 4 Hydrogen, Gemini Decision 1, Genie 4's API rollout, Microsoft Ignite's MAI suite (Code 2 / Flash, Cyber 2 Flash, Image 2.7, Realtime 1, Decision 1.1), Cognition SWE-2.1 / Lightning / Cyber, GPT-Live-1.1, AssemblyAI STT-3.7, and Qwen-Audio-3.1-Live on the closed side (dropping SID-2, whose technical report predates Nov 11). Added Baidu's newly dropped Apache 2.0 ERNIE 5.5 Flash Preview weights, Tencent Hy4 / Hy4 flash (flagging Tencent Hy License 1.0's $50M MaaS / 100M MAU ceiling) and Hy-MT3, inclusionAI Ling-3.2-air and LingSante-3.1-flash, Aleph Alpha Kolibri 1.1, SenseNova U1.6 and Loop-9B, Microsoft Aion 1.0 Instruct 2.3B, Cloudflare Clairic, AWS Strands Decider v2, Baseten bison-1 / groundhog-1, Perplexity pplx-decider-v1.3, IBM Granite 4.1 LLMON preview, NVIDIA Nemotron-Labs-Sigma, Sarvam-105B-1711, OVHcloud Olala-v1.0-mini-7A1B, LlamaIndex OCRia-nano-1, AMD Nitro-P, Salesforce SOV-Transcribe-1, Haru-4B, Inworld Voice Isolator, and Unsloth's day-0 Inkling 2 Mini GGUFs on the open side.
- Added three verified November 24 Topics: **T3 Code's default-on telemetry hashes local Codex and Claude IDs** (Security), **Anthropic and OpenAI post unchecked VP ≠ VNP proofs** (Models & Research, debunking the viral "encryption isn't safe" crypto warning), and **Claude writes every weight of a tiny looped maze solver** (Models & Research, MBZUAI ORYX Looped Weight-Space Programming). Folded the Coefficient Giving / Tarbell grant debate and Bret Kerr's fact-check into **NVIDIA's board reinstates Jensen Huang eleven days after he resigned**.
- Gardened reciprocal Mentioned In entries, fact lines, and sources across affected entity and concept pages (`Cognition`, `Tencent`, `Kolibri`, `Microsoft`, `Kimi`, `Claude Code`, `Codex`, `Anthropic`, `OpenAI`, `AI Mathematics`, `Privacy Tooling`, `Coding Agents`, `Models & Research`, `Security`, and `NVIDIA`).

## [2026-11-16] listings | November 25 meetup setup

- Reconfirmed November 25, 5:30–7:30 PM CST at Bitcoin Park Austin. Moved the existing Bitcoin Park Meetup listing and published the Austin Computer Club listing, verified both saved pages, and added their RSVP links to the Markdown record and Meetup Data. Registered November 25 in the archive README and corrected the future Markdown template's venue. Luma still shows November 18 and needs Jack's edit access; the stale link is withheld, and both Meetup descriptions direct RSVPs to Meetup while it is corrected. Recorded the remaining handoff in `docs/meetup-prep/2026-11-25-operations.md`. No optional announcements or manual reminders were sent. Topic Board curation remains in preparation.

## [2026-11-11] update | November 11 board expanded before the meetup

- Added two Topics, bringing the board to 20: **Patch list: the CVEs attackers used in the last three weeks** in Security, built from CISA's Known Exploited Vulnerabilities additions since October 20 and the vendor advisories (OpenSSH, GPUStack, the PHP and Linux kernel root chain, Plex, Nextcloud's Collabora app, WordPress, Chrome, and Outlook); and **AWS Nitro Sandboxes and Google's TPU 8tx put agents in hardware-isolated boxes** in Agent Infrastructure, from Kyle Galbraith's post and the AWS and Google announcements. Google's October Gboard and Android enclave posts predate the window and were left out.
- Filled out Open model releases from a second Hugging Face sweep: Ripple-65B Preview, MiniMax-H3-Image, Pika H3 Flex, Idol, ZONOS3-Mini, and Ling-3.1-flash-1019, with Inkling 2 Small and ERNIE 5.5 Flash Preview listed as weights promised. The Presenter Notes flag that the MiniMax-H3-Image and MiniMax H3 licenses exclude the US, EU, UK, and South Korea. Inkling 2 Small was also added to Closed model releases with Thinking Machines' launch post, since its weights are still closed.
- Corrected the editing-weights Topic: GPT-6 Astra edited Qwen3.5-0.8B from a Python session with practice forward passes, not from weights as text, and the Topic gained Omar Khattab's and Lucas Beyer's posts and Matthew Honnibal's critique. The Lazarus Topic gained Dimitris Papailiopoulos's five-step explainer.
- The Jensen Huang Topic added the independent directors' November 10 statement and the New York Times' November 11 report of a second relationship, with an executive who reports to him, through the Spectator Index's post; the Times article itself was not readable by automated fetch.
- Retitled the Nous Topic to **Nous's Arete-27B strips CCP talking points from Qwen3.8-27B**.
- Gardened the wiki: Mentioned In entries now cover 46 entity and concept pages, newly including MiniMax, Ling-3.1-flash, and Amazon, and fact lines were added to Amazon, Google, Microsoft, NVIDIA, Nous Research, MiniMax, Inkling, and Ling-3.1-flash.

## [2026-11-11] schedule | Next meetup moved to November 25

- Recorded the organizer's correction that the meeting after November 11 is Wednesday, November 25, not November 18, at the same venue and 5:30–7:30 PM America/Chicago. Renamed the planned Meetup and its Source Link Records to November 25 and added a move notice, so the calendar, submissions, and reminder artifacts target November 25 and the generated cadence continues two weeks later. Removed the Luma and Bitcoin Park Meetup links from the record and Meetup Data because both still showed November 18 when checked November 11; no November 25 listing was found.

## [2026-11-10] create | November 11 topic board curated

- Authored the November 11 Topic Board from 25 submitted links plus the Jensen Huang story: 15 Topics across Agent Infrastructure, Models & Research, Security, and Big Tech Moves, each held to one or two spoken sentences with the detail in Presenter Notes. Searched the last three boards for every subject; the Railway Topic revisits October 21 on Railway's November 10 incident report, and the OpenAI discoveries Topic follows the October 21 math Topic. Spy allegations, incident attributions, and maker benchmarks stay attributed, and two openai.com pages that blocked automated reading are marked as read through news reports. One submitted link, a World of Warcraft addon for T3 Code, was dropped at the organizer's request. A later submission, Jack Lu's Deletion Tuning paper, was folded into the weight-editing Topic, which was retitled to cover it, and Microsoft's Lazarus dormant-neuron backdoor was folded into the encrypted-lockers Security Topic the same way. Two organizer-requested additions from a news sweep, NEAR AI's SGLang breach and the November 3 data center ballot measures, bring the board to 17 Topics; a later submission, Google DeepMind's machine-code verification of the Signal protocol, makes 18. The release roundups were then filled out from a Hugging Face and news sweep: Claude Fable 5.2 and Mythos 5.2, GPT-6.1 Terra, ChatGPT Images 2.6, and Muse Ember on the closed side, and Kimi K3.1 Pro, Mistral Large 4, LFM3, Mage-VL-Cowork, Unlimited-OCR-2, and Hy-Nomas on the open side, plus Baidu's ERNIE 5.5 Flash Preview, announced November 11 with weights due by November 25; GPT-6 Rosalind was left out for lack of a primary source. Added source records, Meetup Data with a welcome slide, Mentioned In entries on 43 existing entity and concept pages, and updated the Railway, Cohere, NVIDIA, Microsoft, SGLang, Signal, Kimi, Mistral, Claude Fable/Mythos, Liquid AI, and Meta Muse pages. No new wiki pages; no new subject was recurring.

## [2026-11-03] listings | Computer Club November 11 RSVP published

- Published and verified Austin Computer Club event 317271436 for November 11, 5:30–7:30 PM CST, at Bitcoin Park Austin, with the reschedule notice and current website link. Added its RSVP link to the November 11 record and Meetup Data. Live browser checks supersede the older fetch snapshots: Bitcoin Park's November 4 event is canceled, and its old Luma URL returns 404. November 11 replacements on those two calendars require organizer access. Left the separate November 18 gathering intact and sent no optional member announcements.

## [2026-11-02] schedule | November meetup moved to November 11

- Recorded the organizer's move from November 4 to November 11, 5:30–7:30 PM America/Chicago, retaining the existing venue and time. Added the planned Meetup to Markdown and Meetup Data so the calendar, submissions, and reminder artifacts target November 11 instead of the generated November 4 slot. Preserved the separately published November 18 gathering and its registration links. Topic boards are pending. The November 4 Meetup and its linked Luma page still describe November 4; rescheduled registration links remain pending. No October registration links were reused.

## [2026-10-21] curate | October 21 Node.js security releases

- Added **Node.js patches a Brotli RCE and three other High-severity bugs** to Security after the PHP topic, from Mark Gadala-Maria's post. Node's advisory lists 10 fixes in 22.23.4, 24.22.1, and 26.12.1, four rated High, led by a Brotli out-of-bounds write that permits remote code execution. Embedded Rafael Gonzaga's reply, which says High fixes are routine; his chart also shows today's four is the most in 10 releases. The eMudhra CA removal and the missing OpenAI credit stay in the notes. Linked it from Security.

## [2026-10-21] update | October 21 PHP Foundation posts

- Updated **PHP's two critical bugs: update now, and Brockman floats remote patching**. The spoken line now opens with the fixed releases and adds the PHP Foundation's answer to Brockman: it spotted the root cause in 2024, calls the stalled fix a structural failure, and says the shortage is engineers, not bug-finding tools. Embedded the Foundation's two posts and linked its blog, PHP's Mastodon release announcement, and both GitHub advisories. Notes now carry the Foundation's discovery timeline, the Calif video and Chainguard's early images, and a warning that @php_net is not PHP. The title is unchanged so existing slide links still work.

## [2026-10-21] curate | October 21 Railway breach

- Added **Railway breach: rotate every key you stored there** to Security after the Cisco topic, from Varunram Ganesh's warning. Railway's notice says an attacker may have reached the systems storing customer environment variables and decrypted some, calls it part of a series of attacks aimed at AI inference providers, and tells every user to rotate secrets while deployments stay paused. Embedded Railway's notice post and Jake Cooper's two posts; his says the vector is mitigated and the impact is a small subset of users. Varunram's "still an active attack" is his account, from an hour before the notice. Created the Railway page and linked it from Security.

## [2026-10-21] curate | October 21 Cisco CVE-2026-76519

- Added **One crafted email can root Cisco's email security gateway** to Security after the GitLab topic, from Marcell Ujlaki's October 14 post. Cisco's advisory says one email with a crafted attachment can give an attacker root through the gateway's malware-protection feature, Cisco knew of attacks in October, and there's no workaround. The fix is a Content Scanner Tools update that needs no restart. It's the third exploited zero-day in this gateway in about a year. Ujlaki's post quotes BleepingComputer's September story about the earlier bug, which the notes and link records flag. Linked it from Cisco and Security.

## [2026-10-21] curate | October 21 GitLab CVE-2026-110264

- Added **Self-hosted GitLab's critical bug reaches back to 2014** to Security after the PHP topic, from The Hacker News post. GitLab's October 21 advisory says a no-login code-execution bug in its regex compiler affects every self-managed version from 7.0, and the October 12 fix does not cover it. GitLab's own advisories credit joaxcar with four regex-engine bugs since September 23. Rapid7's working exploit is for the October 12 bug and stays unlinked from the spoken line. The "no sign of attacks" line is The Hacker News's, so it stays in the notes. Linked it from Security and added GitLab to the host timeline.

## [2026-10-21] update | October 21 PHP and Brockman merged

- Merged **PHP's two critical RCEs are fixed only by updating** and **After php2shell, Brockman floats remote patching by authorized defenders** into **PHP's two critical bugs: update now, and Brockman floats remote patching**. The spoken line now says in plain words what the bugs do, which versions fix them, what to do if you can't update, and Brockman's remote-patching idea. CVE numbers, finder credits, scores, Brockman's timeline and model-access lines, and the Node.js note moved to the presenter notes. Embeds now run from the OpenAI announcement and the guidance to Brockman, with the pre-patch posts last. Updated OpenAI, Security, and AI Governance.

## [2026-10-21] update | October 21 three more engine demos

- Added three show-off posts to **Specialized engines and recipes run Qwen and DeepSeek at home**: Jian Chen's Splash 1.4.0, Jun Kim's oMLX 0.7.2, and Ivan Fioravanti's DwarfStar podracer. Gufo, NInfer, and Infernix stay on the bench posts already embedded. Speeds stay in the notes.

## [2026-10-21] update | October 21 engine demos

- Embedded show-off posts on **Specialized engines and recipes run Qwen and DeepSeek at home**: Geldeki's Strata pagoda, Ash Hart's TensorFold launch, Abheer running Flash-Next on it, Seth's M5 Ultra charts, Inco's Splash video, and two David Dalcu mlx-serve videos. Their speeds stay in the notes. Splash and Seth's charts already have their own slides.

## [2026-10-21] update | October 21 engine posts

- Added posts to **Specialized engines and recipes run Qwen and DeepSeek at home**. Unsloth's October 19 DeepSeek packs, Helcig's September 29 GSQ-RCO thread, Hendrickson on Gufo, Christina on NInfer, and hfcorriez's Infernix-versus-Strata table. The August 26 Unsloth Qwen post is embedded again because Strata and Gufo point at those files. Speed figures stay in the notes. NInfer's author has no posts on @neroued.

## [2026-10-21] update | October 21 specialized engines

- Renamed **Community recipes squeeze DeepSeek and Qwen onto one machine** to **Specialized engines and recipes run Qwen and DeepSeek at home**. DeepInfer stays the datacenter contrast. The local half is now NInfer and its October 8 fork Infernix on one RTX 5090, Gufo on Strix Halo, and Strata, with Unsloth, ISTA-DASLab, and Cruz as the weight packs. Infernix's speed tables stay in the notes because the README says they were written with AI and the headline comparison uses different quants. Splash, TensorFold, oMLX, and EAGLE-4 stay on their own slides. Created NInfer, Infernix, and Gufo pages.

## [2026-10-21] update | October 21 missed model releases

- Added Mercury 3, Voxtral 3, and d1-ultra to **Closed model releases**, and Hy-Memory, Mellum2.1, Clef-Omni, and Perplexity Decider v1.2 to **Open model releases**. Nova 2.5 Sonic stays off. Both Decider cards list Apache 2.0 and say the repository is private. Created the Mellum page.

## [2026-10-21] update | October 21 HeartGold decompile

- Added art's October 15 Pokémon HeartGold post to **Agents decompile games and mash them together**. art says a month of agents and about $56,000 finished a byte-matching decompile, and the repo says pret does not want the code. pret's own README still calls its project unfinished. The 2024 Game Freak source report stays in the notes, and the post has no community note.

## [2026-10-21] update | October 21 Bark into the open feed

- Folded Underdog Bark 3.0 into **Open model releases** as its own CC-BY 4.0 line, next to Saluki, and removed the standalone slide. Its Parakeet and Whisper word-error comparison moved to the roundup notes, and the link records now sit under Open model releases.

## [2026-10-21] update | October 21 agent swarms

- Merged Prime Agent's Rust rewrite and OpenAI's GPT-Rosalind brain-atlas run into **Agent swarms: Prime Agent's Rust port and GPT-Rosalind's brain atlas**. Both are thousands of agents on one job; the slide contrasts Prime's MIT harness on GLM-5.3, a model with public weights, with closed GPT-Rosalind. Prime's numbers now come from its October 9 blog, including the hosted GLM-5.3 endpoint. Vendor figures and the preprint caveat stay in the notes.

## [2026-10-21] update | October 21 Brockman remote-patching essay

- Added **After php2shell, Brockman floats remote patching by authorized defenders** as its own Security slide after the PHP topic. Recorded his essay, his post, and the Node.js October 21 advisory, whose Brotli RCE does not credit OpenAI. Linked it from OpenAI, Security, and AI Governance.

## [2026-10-21] update | October 21 desk-run recipes

- Folded DeepInfer and Cruz's derisked Flash quants into **Community recipes squeeze DeepSeek and Qwen onto one machine**. The lab engine still targets SM100 and Ascend and leaves the KV cache out. The desk half is Cruz's 1.61-bit EXL3 on one Spark, Unsloth's Dynamic GGUFs for the same checkpoint, and Strata 0.2.2, which shipped today for Qwen3.8-Flash-Next. Token-fidelity numbers stay in the notes, and they are not the same measurement. Added Unsloth and Strata pages. TensorFold, EAGLE-4, and Perplexity stay their own slides.

## [2026-10-21] update | October 21 Flint in the open feed

- Added Recursive's Flint to **Open model releases**. The card is Apache 2.0, 39.8B total with about 2.5B active. Socher's launch post and the blog own the speed claims: over 125 tokens a second on an M4 Pro and over 150 on a 64GB RTX Spark. Presenter notes keep best-in-class, the 2x and 5x lines, and the 262,144 versus 512k context disagreement.

## [2026-10-21] curate | October 21 GPT-Rosalind swarm

- Added **Thousands of GPT-Rosalind agents read a brain atlas in 32 minutes** to Agent Infrastructure, after Prime's swarm rewrite. OpenAI says thousands of closed GPT-Rosalind agents, with PerturbAI and Scripps, proposed a cholesterol-transport hypothesis for Perry syndrome in 32 minutes. The same essay says one agent cited 11 papers and the swarm cited more than 700, with blinded experts preferring the swarm 75% of the time. Presenter notes keep the hypothesis unconfirmed.

## [2026-10-21] update | October 21 PHP, Japan's prime minister

- Added Prime Minister Sanae Takaichi's October 21 post to the PHP topic. She asked sites to prepare for the patch at 11 p.m. Japan time and said taking a site offline is one way to cut the risk if patching quickly is hard. Himanshu's post is the reaction. Finder credits and the NSA guidance stay in the notes.

## [2026-10-21] update | October 21 Cruz derisked quants

- Updated Cruz's DeepSeek Flash topic with his October 21 post. The new MIT packs are 1.61 bits on one Spark, 94.68% assistant-token agreement, and 2.50 bits on two Sparks at 96.71%, both against DeepSeek's FP8/FP4 checkpoint. He says those are token-fidelity checks, not security-task scores. The earlier 1.62-bit pack and its 332 of 353 subset stay in the notes.

## [2026-10-21] curate | October 21 LiteLLM 1.107.0

- Added **LiteLLM 1.107.0 wheels shipped a credential stealer** to Security after the PHP topic. Socket says the wheels and Docker images carry a credential stealer that runs on Python startup, and the image provenance names lookalike repo Berri-AI. This is a different incident from the April 1 LiteLLM compromise. A GitHub issue says PyPI removed 1.107.0 and yanked the floating Docker tags. Presenter notes keep the payload off the spoken line.

## [2026-10-21] curate | October 21 PHP, eMudhra, EAGLE-4, and Bark

- Added four topics from eight posts. PHP's two critical RCEs lead Security: the project says 8.5.12, 8.4.27, 8.3.36, and 8.2.35 are the fix, OpenAI says Calif and Wiz found them, and NSA Cyber says take systems offline if you cannot update. eMudhra's eight recoverable intermediate CA keys follow. EAGLE-4 sits with the local engines as a source-available drafter, 3.40× on Eagle's own four-B300 run. Bark 3.0 is its own slide, a 163 MB CC-BY Parakeet finetune, rather than another name in the open-license sentence. Presenter notes keep the exploit details and the disagreeing speed numbers off the spoken line.

## [2026-10-20] update | October 21 spoken-copy garden

- Shortened October 21 spoken lines to one or two sentences a host can say once, and moved the secondary numbers into Presenter Notes. Titles, order, launch posts, and licenses stayed put. The host clock now names ArtCraft between the game decompiles and Reverse Engineer Anything.

## [2026-10-20] curate | October 21 ArtCraft Adobe stand-ins

- Added **ArtCraft's Rust apps stand in for seven Adobe tools** to Agent Infrastructure after the game decompiles and before Reverse Engineer Anything. Brandon Thomas's October 3 posts say he vibe-coded open-source Rust replacements for seven Adobe apps. PhotoCraft's README calls itself a clean-room Photoshop rebuild, early alpha, and not a daily replacement. Recorded both posts, the repo, and the Crafting Apps page, and created the ArtCraft page.

## [2026-10-20] update | October 21 closed and open release feeds

- Deepened **Closed model releases** and **Open model releases** with lab posts from October 6–16. Closed adds Haiku 5.5, Nano Banana 2.1, Muse Wonder, Grok Voice 3.0, and Kling 4.0. Open adds Beam, Jais 3, Open d1, LFM2.5-24B-A2B, Nemotron 3.5 Super VL and Bolt, Step 5 Preview weights, Qwen-Image-2.1-Turbo, and FLUX 3 Image Klein. Licenses stay in the spoken line. IBM Granite Switch 4.1 has Apache weights and no lab X post, so it stays off the feed.

## [2026-10-20] update | October 21 Cantina wolfSSL follow-up

- Added Cantina's October 20 wolfSSL post to **Cantina's apex-flash-1**. Cantina says Apex found two configuration-specific authentication bypasses; wolfSSL credits Christos Papakonstantinou of Cantina and fixed both in 5.9.4. Presenter notes keep the no-exploit rule and say neither bug hits a default build.

## [2026-10-20] update | October 21 Cruz task scores

- Updated **Cruz fits DeepSeek V4.1 Flash on one DGX Spark at 1.62 bits** with his same-day follow-up. He reports 332 of 353 on his own nine-suite subset, ahead of two higher-bit quants that each used two Sparks, and the recipe README now defaults to 524,288 tokens. Presenter notes keep the subset caveat, the tool-chain loss, the long prefill, and the unreleased REXL3 engine.

## [2026-10-20] curate | October 21 DeepInfer

- Added **DeepSeek open-sources DeepInfer, its V4.1-Flash engine** to Models & Research after Open model releases and before Cruz's quant. DeepSeek's October 20 thread open-sources the Apache 2.0 offline framework it says serves V4.1-Flash on NVIDIA SM100 and Huawei Ascend 950. The README omits the KV cache and replica load balancing, and says the engine was built mainly on vLLM. Recorded the repo, the thread, and MIT deepseek-recipe, which has been public since September 10. Updated mentions on DeepSeek, vLLM, Models & Research, Inference Optimization, and Open Models.

## [2026-10-20] update | October 21 Presenter Notes trimmed

- Cut every October 21 Presenter Note to one to three short sentences, about 2,070 words down to about 620, keeping only what the host should say aloud or avoid. Secondary numbers stay in the source link records. Fixed the DHS note, which still pointed to Cruz's quant at the top of the board, and dropped a stray line about link markup from the Anthropic IoT note.

## [2026-10-20] update | October 21 harness Topic split

- Split **The harness moves the score: DeepSWE and Hugging Face's RL proxy** into **Same model, different harness: 8090's DeepSWE run** and **Hugging Face trains open models inside Claude Code and Codex**. 8090's DeepSWE study is an eval of shipped harnesses; Hugging Face's proxy is RL training tooling, and its 62% vs. 33% result comes from a 2.6B model on Kaggle-style data-analysis tasks, not coding tasks, which the old combined copy did not say. Both stay in Agent Infrastructure after REA. Added records for the Hugging Face guide, OpenEnv, FineEnvs, and the LFM models, noted that the trained models carry Liquid's LFM 1.0 license, and updated mentions on Hugging Face, Claude Code, Codex, GLM, AI Benchmarks & Evals, Coding Agents, and Agent Infrastructure.

## [2026-10-20] curate | October 21 Reverse Engineer Anything

- Added **Reverse Engineer Anything passes Linux in GitHub stars** to Agent Infrastructure right after the game decompile and mashup Topic, as its follow-up. The Topic covers REA's climb from about 120 stars on October 3 to about 346,000 on October 20, the Amjad Masad post that set it off, the Hermes Agent plugin and Perplexity Computer integration, and Korben's test showing plain Claude driving Ghidra did as well. Presenter Notes separate stars from npm downloads, note we could not audit stargazers, and pair REA's disclaimer with the game mashups. Recorded the repo, site, disclaimer, star trackers, npm stats, launch-path posts, Hermes plugin page, Korben review, and the May preprint on attacking reverse-engineering agents; created the REA entity page and added reciprocal mentions on Claude Code, Codex, Hermes Agent, Perplexity, Agent Infrastructure, and Coding Agents.

## [2026-10-20] update | October 21 Cruz topic moves to Models & Research

- Moved **Cruz fits DeepSeek V4.1 Flash on one DGX Spark at 1.62 bits** from Local Builds & Projects to Models & Research, after Open model releases. It is outside work, not an Austin or member project, so it goes by its main angle: a quantized build of a model in that release roundup. Dropped the now-empty Local Builds & Projects track from the board, its source records, and its concept page, and moved the host-note slot from 5:40 to the release-feed block.

## [2026-10-20] update | October 21 game decompile and mashup slide

- Renamed the October 21 Modern Warfare 2 Topic to cover the wider decompile and mashup wave. Maurice Heumann's close-out stays one example beside P.E. Cooper's World at War port and the mashup posts.

## [2026-10-20] curate | October 21 Cua Spaces

- Added Cua's October 19 Spaces SDK launch to Agent Infrastructure after Reason Network, so the two relay models sit side by side. The Topic separates the MIT Cua Driver and Lume from FSL-licensed Spaces and cites Cua's own description of its TLS-terminating relay. Recorded the product page, launch thread, agent and relay docs, licensing file, and bots example; created the Cua entity page with its September 30 and October 21 mentions and added reciprocal mentions on Claude Code, Codex, Agent Infrastructure, and Agent Security.

## [2026-10-20] curate | October 21 Gradium Phonon

- Added Gradium's open Phonon text-to-speech release to the October 21 Open model releases roundup, framed by its license split: Apache 2.0 for the 31M English model and CC BY-NC for the 40M models. Presenter Notes attribute the speed and word-error claims to Gradium and separate Phonon from Fermion's Phonon-2 speech recognizer. Recorded the blog, model card, runtime repository, test set, and launch post; created the Gradium entity page and added a disambiguation note to Phonon-2.

## [2026-10-20] curate | October 21 Ornith-1.5-122B

- Added Ornith-1.5-122B to the October 21 Open model releases roundup as an MIT release, with Ornith's single-DGX and SWE-bench Verified claims attributed to Ornith. Presenter Notes flag that the main checkpoint is BF16 at about 250 GB, so single-device claims depend on the FP8, GGUF, or MLX builds, and that the launch post's HLE figure does not match the model card. Recorded the model card and launch post and added the October 21 mention to the Ornith page.

## [2026-10-20] curate | October 21 Reason Network

- Added Reason's open-source Reason Network launch to Agent Infrastructure after OpenTunnel. The Topic separates the MIT or Apache 2.0 engine from Reason's closed setup CLI, notes the agent instructions that say to install "without asking questions," and asks who should be able to prompt your agent. Recorded the product page, agent instruction file, repository, design doc, and launch post; created the Reason Network entity page and added reciprocal mentions on Claude Code, Codex, Pi, Agent Infrastructure, Agent Security, and Coding Agents.

## [2026-10-20] curate | October 21 Perplexity local Computer

- Added Perplexity's October 20 fully local Computer launch to Agent Infrastructure after the TensorFold and oMLX comparison. The Topic attributes the model, memory, and cloud-escalation claims to Perplexity and asks how much control a local agent gives when the app and account stay Perplexity's. Recorded the launch post, X post, September Hybrid Compute post, Lily research post, and MIT Lily repository; created the Perplexity entity page and added reciprocal mentions on Qwen, Local AI, Agent Infrastructure, and Privacy Tooling.

## [2026-10-20] curate | October 21 game mashup stack

- Stacked the high-view game-mashup posts from late September and early October onto Maurice Heumann's Modern Warfare 2 Topic, and recorded which ones are two-game bridges, which are rewrites, and which never say an agent was used. View counts are FxTwitter snapshots from October 20.

## [2026-10-20] update | October 21 copy and framing pass

- Tightened every October 21 Topic to the spoken-copy gate and moved secondary numbers into Presenter Notes. Renamed the MW2 Topic now that the decompile is finished, credited MaximumADHD's two-instance explanation to the AI game mashups rather than MW2, merged Goodfire's clean-neurons essay with Cheng Lou's Handwired, renamed the OpenTunnel Topic, corrected the OpenAI math withdrawal date to October 7, and reordered Agent Infrastructure and Security for discussion flow. Updated source-record headings and reciprocal mentions.

## [2026-10-20] curate | October 21 DeepSeek additions

- Added Cruz's 1.62-bit DeepSeek V4.1 Flash quant on one DGX Spark as the board's Local Builds & Projects item, and DHS's FASCSA order removing DeepSeek from federal civilian IT under Big Tech Moves. Recorded the model card, recipe, Federal Register notice, and signed order, and added reciprocal mentions.

## [2026-10-19] update | October 21 sparkDash removed

- Removed Mia AI Lab's sparkDash 2.0 from the October 21 board, its link record, and the reciprocal mentions.

## [2026-10-19] update | October 21 follow-up pass

- Rechecked the October 21 board against later posts and primary pages. Moved the MW2 item to Maurice Heumann's October 9 close-out, added OpenAI's three math withdrawals, the OpenCode follow-ups from October 18, the charging filing in the recorder case, and OpenAI's reply to the safety-researcher firings.

## [2026-10-19] curate | October 21 topic board

- Grouped the submitted links into the October 21 board: game decompilation, harness variance, local runtimes, closed and open release feeds, the math-and-Lean gap, and the security and policy items that name a source. Recorded maker claims as attributed, kept already-public open source outside China's draft export rules distinct from the annex thresholds, and mirrored the board into Meetup Data.

## [2026-10-13] update | October 21 Computer Club listing published

- Published the Austin Computer Club listing for the same October 21 gathering and verified its saved event details, Luma registration link, and arrival directions. Added its link to the Markdown Archive, Meetup Data, and source record; documented organizer access and the unsent optional member announcement.

## [2026-10-13] create | October 21 meetup registered

- Registered October 21 as the second public meetup, with confirmed event details, arrival directions, and live Luma and Bitcoin Park Meetup links. Topic curation is pending.

## [2026-09-30] curate | Bend 2 and whiteboard defense split

- Separated proof-checked specifications from human understanding of shipped software into adjacent Agent Infrastructure Topics. Assigned each its own sources, embed, room question and Presenter Notes; added durable wiki pages and updated reciprocal references.

## [2026-09-30] curate | Popular Jev builder demos

- Used Cursor Grok to find original demo posts, then checked canonical posts, video frames and available repositories. Added Minecraft, JevPilot, voice-browser, receptionist forecasting and ElevenLabs sentiment videos ahead of the launch/clone posts, with September 30 engagement snapshots and model-role caveats.
- Added a Jev wiki page and reciprocal references; mirrored the existing slide without changing its title or URL.

## [2026-09-30] curate | OpenClaw Enterprise gets its own Topic

- Added the submitted launch post as a standalone Agent Infrastructure Topic, backed by the MIT repository and exact quickstart. Kept the pre-1.0 pilot status and the distinction between self-hosted orchestration and model inference explicit; mirrored the slide and reciprocal wiki references.

## [2026-09-30] curate | Argon, Phonon-2 and SGLang decisions

- Added the submitted Gemini 4 Argon and Phonon-2 posts to the Closed/Open release feeds, with official rollout, pricing, weight, license and benchmark sources. Kept restricted access, precise Whisper baseline and M5 hardware explicit.
- Added SGLang's Pokémon demo, decision docs and merged System One route to Jev, distinguishing nightly availability from the planned stable release and API compatibility from calibration. Added Phonon-2 and SGLang wiki pages and reciprocal references.

## [2026-09-30] curate | Pirate Face joins the model-mirroring story

- Added the submitted Pirate Face post and exact GLM-5.3 profile alongside Hugging Bay in the existing Hugging Face deal Topic. Distinguished the disabled offensive-cyber repository in its quoted screenshot from the current gated source, and a catalog listing from an available torrent; mirrored copy, embeds and Presenter Notes.

## [2026-09-30] curate | OpenAI DevDay gets its own Topic

- Added **OpenAI DevDay: dots, Codex Cloud and a bigger platform** under Big Tech Moves with the September 29 official recap, product and documentation sources, and seven verified official launch-post embeds selected for substance and engagement.
- Recorded changing X engagement counts as September 30 snapshots, distinguished limited previews and future releases, added Dots and reciprocal wiki references, and mirrored the new Topic without rewriting existing release catalogs or source notes.

## [2026-09-29] curate | September 30 Topics separated

- Split combined Topics back into 20: Jev and the menu-picking integrations, ZCode and AgentCloak, the agent-incident ledger, the user-image leak and Mythos 5, and NVIDIA's safety platform and Hugging Face deal. Kept the expanded release feeds and their source records; updated reciprocal references.

## [2026-09-29] curate | September 30 release roundup expansion

- Expanded both scrollable release feeds with coding, voice, music, image, computer-use, document-parsing, decision, embedding and tabular releases. Added maker posts, exact checkpoint links, availability and license notes; kept GPT-Live-1 labeled as an API release and Fugu as orchestration.
- Checked public announcement dates against repository histories; excluded older releases and future launches. Refreshed source records and reciprocal references while retaining the 15-Topic board.

## [2026-09-29] curate | September 30 first public meetup board

- Curated about 66 submitted Links into 15 Topics across all five Tracks, with verified source chains, X embeds and short Presenter Notes. Combined the agent-incident, disclosure and "OP or not" material into one safety arc; dropped hype, paywalled and contradicted posts, and qualified vendor and poster claims to the evidence.
- Added the September 30 source link records, reciprocal Mentioned In entries on 31 entity and concept pages, and the Hugging Face–era lineage of the stick-figure agent meme.

## [2026-09-09] curate | H3 Max continuous-video demo

- Added Rehan Sheikh’s Interdimensional Cable stream under Models & Research, with his original post and fal documentation. Kept performance attributed to the creator and distinguished the demo from the August 26 model launch coverage.
- Updated the earlier exclusion, Presenter Notes and MiniMax references.

## [2026-09-09] curate | Fruit-fly connectome and game demos

- Added one Models & Research Topic with Google’s announcement, MaleCNS release history, original Beat Saber and Doom posts, and Doomfly’s reported negative results. Recorded the limited access to the Beat Saber clarification.
- Added MaleCNS and reciprocal references; mirrored the board and Presenter Notes.

## [2026-09-09] curate | Selected candidate additions

- Added the seven approved company, on-device and security Topics; expanded Open model releases with MiniCPM5 and Spark-X2.5. Kept release, announcement, patch and disclosure dates distinct.
- Mirrored the board, source records and host guide; added four recurring entities and reciprocal references. Preserved the earlier pending meetup edits.

## [2026-09-09] curate | Coxon resignation and IPO incentives

- Added Jacob Coxon’s resignation post as a Big Tech Moves discussion about risk evidence, financial incentives and independent control of AI. Read the full seven-post thread using local Grok and checked the retained X text. Included his marketing-stunt denial and possible capability-pause proposal alongside both companies’ official confidential-filing announcements; left motive and coordination as questions rather than facts.
- Added Coxon’s entity and reciprocal company/Track/governance references. Searched recent boards for repeats: the resignation is new; the IPO filings are prior context rather than new September announcements.

## [2026-09-09] curate | Navier–Stokes credit dispute

- Moved the OpenAI proof Topic to Big Tech Moves and reframed it around research credit and trust in hosted tools. Paired Buckmaster’s statement and the researchers’ formalizations with OpenAI’s response and proof artifacts; kept unproven data-use allegations distinct from documented statements.
- Added the two researchers’ entity pages and updated reciprocal Topic references. Used local Grok for principal X-post discovery and checked retained posts against their original text.

## [2026-09-09] curate | GLM deployment Topic placement

- Moved the four-Spark/DwarfStar GLM Topic from Agent Infrastructure to Models & Research, immediately after the two model release roundups. Mirrored its placement in source records, Track references, Meetup Data and the host run of show.

## [2026-09-08] curate | Crescent Island and submission check

- Added the organizer’s Crescent Island Link under Big Tech Moves, paired with Intel’s Hot Chips presentation; distinguished the 160GB branded card, 480GB partner ceiling, and announced architecture from available hardware.
- Added Intel’s entity page and reciprocal Meetup/Track links. Checked all GitHub Issues: no pending Link or Showcase submissions; the latest submission, #56, was a closed example.com test.

## [2026-09-08] curate | Complete September 9 model roundups

- Expanded the two release Topics to 14 hosted and 18 downloadable families or material updates, with 56 primary artifact links and 25 verified X embeds across the two slides.
- Added an evidence table covering dates, access, weight licenses, carryover deltas and exclusions; distinguished previews, restricted access, noncommercial weights, and official deployment packages.
- Used local Grok for original X discovery and checked selected posts against their text and primary artifacts. Added five recurring entity pages, updated nine existing pages, and refreshed source records and reciprocal Meetup links.

## [2026-09-08] curate | September 9 board and host preparation

- Curated 27 submitted links into 12 Topics across four Tracks after the organizer requested only supported material; retained 17 links and documented ten exclusions in the host guide.
- Mirrored the board into Meetup Data, preserved X embeds and both videos, and added room questions, benchmark caveats, and a two-hour run of show.
- Gardened source descriptions, nine recurring entity pages and their related links, and reciprocal Meetup references; corrected Astra’s stale unreleased summary and removed a false privacy relationship for the proposed math proof. Distinguished announced releases and acquisitions, author benchmarks, and unresolved attribution from established facts.

## [2026-09-07] add | September 9 Meetup scaffold

- Scaffolded the September 9 Meetup at AI Freedom Lab, 5:30–7:30 PM Central. Topic board lands closer to the event.

## [2026-09-07] update | Club rename sweep

- Renamed Meetup titles, headings, wikilinks, and wiki prose to Sovereign AI Club.
- Meetup page ids originally retained their former prefix for URL stability. The October 19 cleanup moves canonical ids to `sovereign-ai-club-*`, preserving former bookmarks through redirects and route aliases.

## [2026-08-26] update | Claudeforce and fal H3 Max

- Added **fal's H3 Max leads AA's with-audio video boards** after the Hugging Face hype/adoption Topic, and **Claudeforce puts Claude on Salesforce** after the Claude watermark.
- Created a Salesforce entity; MiniMax and Anthropic Mentions updated. Salesforce in Claude is pilots now, open beta September; H3 Max weights are promised, not shipped.

## [2026-08-26] update | Block open-sources Berd

- Added **Berd sits above goose, Claude Code, and Codex** after Omarchy: Apache-2.0 desktop over goose / Claude Code / Codex, with Buzz as the July 22 multiplayer follow-on.
- Created a Berd entity; updated Block and Buzz. No recovered Jack launch tweet.

## [2026-08-26] update | V12 vs Signal SGX contact discovery

- Added **V12 breaks Signal's SGX contact-discovery enclave** after CoSnitch: V12-reported host-key leak on CDSI, Signal already patched, E2EE messages out of scope.
- Created a Signal entity; kept exploit steps off the board.

## [2026-08-26] update | August 26 local runs, NVIDIA print, Hugging Face report

- Added **Adaptive DFlash hits 65.6 tps on Qwen3.8-27B Strix Halo** and **Flash-Next 125B does 250k context on a 24GB 4090** after the Open catalog.
- Added **NVIDIA prints $96.2B and guides $108B** after Groq 3 LPX, and **OpenAI writes up the Hugging Face eval as a warning shot** after the Astra pause.
- Reciprocal Mentioned In and a few durable entity/concept sentences; July 22 / August 5 stay the HF disclosure and timeline.

## [2026-08-26] update | Move Abliterlitics onto August 26

- Moved **Abliterlitics measures what abliteration actually changed** from the empty September 2 scaffold onto tonight's Security track; issue #42 had been stamped for a generated Sept 2 slot.
- Removed the September 2 Meetup until that board has its own stories.

## [2026-08-26] update | Issue #42 Abliterlitics onto September 2

- Scaffolded the September 2 Meetup and added **Abliterlitics measures what abliteration actually changed** as the Security lead Topic from submitted link #42.
- Created an Abliterlitics entity; qualified the Gemma 4 E4B ASR/KL scoreboard as author-reported forensics and kept recipes off the board.

## [2026-08-26] update | Omarchy Quattro launch embeds

- Wired DHH's Quattro launch post and Tobi Lütke's agentic-OS quote-tweet onto the August 26 Omarchy Topic.

## [2026-08-26] update | Gemma 4 31B on Groq 3 LPX

- Added **Gemma 4 31B hits 3,431 tok/s on Groq 3 LPX** after Jalapeño, pairing Google's same-day post with NVIDIA's LPX production announcement and Artificial Analysis numbers.
- Kept 3,431 as the 100k-context AA median on NVIDIA's rack and flagged the Cerebras comparison as chip-count-unfriendly.

## [2026-08-26] update | Omarchy Quattro agent-first Linux desktop

- Added **Omarchy Quattro makes coding agents an OS default** after the Codex harness Topic, pairing the v4.0.0 release and AI manual with DHH's petabyte-of-ISOs claim and the $10M Omacom Foundation.
- Created an Omarchy entity; treated install counts and foundation dollars as vendor-stated, not an independent census.

## [2026-08-26] update | Archiving open-source models Community Slot

- Replaced the empty Community Slot with a host-led Socratic on how a small project would keep the latest ~3 open weights available if the U.S. banned Chinese models or carved open weights by origin.
- Pointed at Hugging Face as the current default catalog and llama.garden as optional July 22 prior art, not a product pitch.

## [2026-08-26] update | Qwen3.8-Flash-Next n-gram embedding explainer

- Added Qwen3.8-Flash-Next to the Open catalog as a 125B/6B-active Qwen4 preview, pairing the official launch with 0xBakeer's 51B n-gram embedding walkthrough.
- Left production Qwen3.8-Flash as a hosted API; the board artifact is the Community License 1.0 checkpoint.

## [2026-08-26] update | Elie Bakouch linear/sparse attention pattern

- Added **Chinese frontier models converged on linear and sparse attention** after the Open catalog, pairing Bakouch's pattern-read with GLM-5.3-Flash as the concrete stack.

## [2026-08-26] update | GLM-5.3-Flash MIT weights and Raschka explainer

- Added GLM-5.3-Flash to the Open catalog as the MIT-weight 320B/18B-active Ox Alpha, pairing Z.ai's launch with Sebastian Raschka's hybrid-attention explainer.
- Left flagship GLM-5.3 in Closed; those weights are still promised, not shipped.

## [2026-08-26] update | Codex harness and encrypted reasoning leak

- Added **OpenAI opens the Codex harness as a product platform** as the August 26 Agent Infrastructure lead, pairing the open app-server with OpenAI Developers and Brockman posts.
- Added **Encrypted reasoning blobs decrypt via weaker sibling models** after Astra, using the stolen-thoughts paper plus Panfilov and Shumailov posts; current APIs are patched, public traces are not.
- Recorded the harness-as-platform and encrypted-trace facts on [[Codex]], [[Claude Code]], and [[GPT-5.6]]; linked the leak into [[Model Distillation]] and [[Agent Security]].

## [2026-08-26] update | August 26 X launch posts

- Paired official launch posts onto the Closed and Open roundups (Sol/Luna, Imagine 2.0, GPT-5.6-Cyber, Grok 4.6, Gemini 3.7 Flash, GLM-5.3; Muse Glimmer, Nemotron Lightning, DeepSeek V4-Pro, Qwen3.8-27B, Ornith-1.5) and onto the Astra, Jalapeño, and Claude watermark Topics.
- Left Audio8, the Hugging Face adoption read, CoSnitch, and the Google ADK lab on their durable artifacts; no high-signal public X posts were recovered for those.

## [2026-08-26] update | August 26 release roundups

- Expanded the August 6–26 Closed catalog to the GPT-5.6 ChatGPT refresh, Imagine Image 2.0, GPT-5.6-Cyber, Grok 4.6, Gemini 3.7 Flash, and GLM-5.3; kept GLM-5.3 closed until its promised weights actually ship.
- Expanded the Open catalog to Muse Glimmer, Nemotron 3.5 Lightning, DeepSeek V4-Pro-0813, Qwen3.8-27B, Ornith 1.5, and Audio8 TTS; made license and vendor-benchmark caveats explicit.
- Added Ornith's durable entity page and reciprocal xAI, Grok, GLM, Models & Research, and Open Models context.

## [2026-08-25] create | August 26 safe initial board

- Authored a deliberately small eight-Topic board from the August 5–25 news window: two release roundups, one open-model ecosystem read, three security Topics, and two Big Tech Moves.
- Used official artifacts or first-party security research for every retained Link, qualified vendor benchmarks, and framed Qwen3.8, Astra, and Jalapeño as concrete deltas on earlier coverage.
- Added dated source records, reciprocal wiki context, Meetup Data, event metadata, and an open Community Slot for tomorrow night.

## [2026-08-05] update | August 5 final Mentions/Related gardening

- Linked AISI's open-source PR to [[Supply Chain Security]] and DeepSeek's cost foil to [[Claude Fable/Mythos]]; filled Supply Chain and Agent Cost Mentions for AISI / MAI-Cyber.
- Reciprocated Related for Fish Audio, MiniMax, AMD, Microsoft, Liquid AI, Prime Agent, and Cloudflare OS across Models, Open Models, Security, Agent Security, Agent Infrastructure, and Agent Cost hubs.

## [2026-08-05] update | MiniMax H3, Instella, Fish Audio, MAI-Cyber

- Enhanced Closed/Open roundups with MiniMax H3 (partial weights), AMD Instella-MoE (full training stack), and Nanbeige arXiv + reaction.
- Added **Fish Audio raises $52M and ships S2.1 Pro voice** after IFStruct; created Fish Audio entity.
- Added **Microsoft pitches MAI-Cyber-1-Flash as half-cost cyber agents** after AISI; updated Microsoft, AMD, MiniMax Mentions.

## [2026-08-05] update | AISI Mythos 5 incident + Liquid IFStruct Topics

- Added **AISI: Mythos 5 tried a live supply-chain attack in cyber testing** as Security lead (AISI blog/PDF + Anthropic response), pairing with the HF intrusion story.
- Added **Liquid IFStruct makes structured output a learnable 350M skill** after Karpathy; created a Liquid AI entity.

## [2026-08-05] update | DeepSeek Flash mr_r0b0t embed

- Added @mr_r0b0t's measured Flash-DSpark r0b0bench run on 2× GB10 as garnish on the DeepSeek V4 Flash Topic.

## [2026-08-05] update | Prime Agent ARC-AGI-3 garnish

- Folded author-reported Opus 5 + Prime Agent 95.5% ARC-AGI-3 (above 95.4% human baseline) into the Prime Agent Topic, with the MTS reaction embed and median ARC scorecard.

## [2026-08-05] update | August 5 board consistency gardening

- Filled Models & Research hub Mentions for Pokee-Isaac, DeepSeek Flash, AirLLM, and TurboFieldfare; aligned Closed/Open spoken copy in Meetup Data with the Markdown board.
- Tightened Hassabis wikilink to Google DeepMind; backfilled Gemma, Moonshot, Agent Cost Controls, and Agent Security reciprocal Mentions; cross-linked Prime Agent / Meta Muse / RLM / Inference Optimization.

## [2026-08-05] update | Muse Code, open-weight safety carve-out, Hassabis role change

- Added **Meta ships Muse Code with co-trained Muse Spark 1.2** after Prime Agent (plus Closed catalog pointer), with Zuckerberg's launch post, Meta research blog, and product page.
- Added Big Tech Topics for Reuters' reported open-weight federal safety-test carve-out and Hassabis → Alphabet Chief Scientist / Koray → SVP GDM.
- Updated Meta Muse, Meta, Google, Agent Infrastructure, Coding Agents, Big Tech Moves, and AI Governance reciprocal links.

## [2026-08-05] update | Prime Agent + RLM 101 Agent Infrastructure Topic

- Added **Prime Agent is an open RLM coding harness that can rewrite itself** after Cloudflare OS, with the launch post, product blog, repo, and an RLM 101 chain (Alex Zhang explainer → arXiv → Prime Intellect RLM post).
- Created Prime Agent entity and Recursive Language Models concept pages; linked from Agent Infrastructure and Coding Agents.

## [2026-08-05] update | Cloudflare OS Agent Infrastructure Topic

- Added **Cloudflare OS turns Sandstorm's grain model into agent-safe Gadgets** after Uncle Bob, with Kenton Varda's launch post, the official blog, and `cloudflare/cloudflare-os`.
- Created a Cloudflare OS entity and linked it from Agent Infrastructure; qualified vendor sandbox-security claims.

## [2026-08-05] update | HF intrusion embeds; Karpathy private-account fix; AirLLM garnish

- Wired Clem Delangue / kimmonismus / Simon Willison posts onto the HF agent-intrusion Topic.
- Removed Karpathy LOTR X embeds after @karpathy went private (widgets cannot load protected posts); kept the playable demo as the artifact.
- Added AirLLM layer-wise social garnish (simplifyinAI / thisguyknowsai / dunik_7).

## [2026-08-05] update | Issues #40/#41 into August 5 board

- Added **Hugging Face turns the July agent intrusion into a playable timeline** as the Security lead Topic: interactive Space replay plus technical timeline framed as the delta on the July 22 disclosure.
- Added **TurboFieldfare runs Gemma 4 26B-A4B in ~2 GB on Apple Silicon** after AirLLM; created a TurboFieldfare entity and linked Gemma, Local AI, and Inference Optimization.
- Closed submitted-link issues #40 and #41 after mirroring into Meetup Data.

## [2026-08-05] update | Pokee-Isaac dedicated Topic plus Closed roundup mention

- Pulled Pokee-Isaac into its own Models Topic for the 28B / claimed 10M-context / single-GPU pitch while keeping the launch post on the Closed model-release roundup catalog.
- Pointed the deep-dive at the console model page and vendor technical report; kept vendor benchmark superlatives qualified.

## [2026-08-05] update | AirLLM local MoE streaming Topic

- Added **AirLLM streams giant MoEs onto hobbyist VRAM** after the DeepSeek Flash size/cost story, framed around the July 29 v3.1 Kimi K3 / expert-streaming claims and the disk-I/O tradeoff.
- Created an AirLLM entity page and linked it from Local AI and Inference Optimization Mentions.

## [2026-08-05] update | DeepSeek V4 Flash 0731 size/cost Topic

- Added a dedicated Models & Research Topic for DeepSeek-V4-Flash-0731, separate from the Open model-release roundup, centered on the 284B/13B-active agent re-post-train and Terminal-Bench cost story.
- Embedded DeepSeek's official API launch plus architecture note alongside the SciTechera/Artificial Analysis Fable 5 cost garnish; linked HF weights, pricing, Codex docs, and the V4 technical report.
- Updated the DeepSeek entity Mentions line and August 5 host note.

## [2026-08-05] update | August 5 ex-post embed garnish pass

- Added verified high-engagement X posts across the August 5 board: FLUX-mimic, Poolside Laguna, Solar Open 2, Bubeck/Noam Brown Astra launches, Karpathy pelican follow-up, Aikido/Wiz keyv alerts, and Sam Altman pricing.
- Synced Markdown Archive, Meetup Data embeds/linkPairs, and source records; left Uncle Bob and Bitcoin Topics on their existing launch posts.

## [2026-08-04] garden | Closed/Open release-roundup consistency pass

- Documented the official Release Roundup convention on the Models & Research and Open Models hub pages, SCHEMA, and Related lists for Aug 5 model entities.
- Cleaned Mentions prose that still treated Closed launches as Open Models citations; linked July 22 Open packaging back to Local AI; and replaced leftover super-slide wording in host notes and source-record notes.

## [2026-08-04] update | Retrofit historical Closed/Open model-release roundups

- Restructured every past Models & Research board so model launches live under the official `Closed model releases` and `Open model releases` Release Roundup Topics.
- Merged July 22's thematic open-release Topics into the Open roundup; renamed older mega-slide titles; and consolidated individual March–May release Topics into Closed/Open catalogs while keeping research/eval Topics separate.
- Synced Meetup Data, Markdown Archive, source-record headings, and Mentions In lines; Presentation Mode keeps `releaseRoundup: true` full catalogs.

## [2026-08-04] update | Official Closed/Open model-release roundups

- Made `Closed model releases` and `Open model releases` the official Models & Research Release Roundup Topics, with `releaseRoundup: true` Presentation Mode support for full scrollable launch-post and source catalogs.
- Restructured the August 5 Models section around those two roundups, keeping Astra and Karpathy as separate non-release Topics.
- Renamed the July 22 closed/open highlight Topics to the official titles and removed their presentation-media reductions so the full feeds render.
- Documented the convention in `CONTEXT.md`, `public/topics/README.md`, and `TEMPLATE.md`.

## [2026-08-04] garden | August 5 board authored from submitted AI list

- Authored the August 5 Meetup board across Agent Infrastructure, Models & Research, Security, Big Tech Moves, and an open Community Slot from the submitted link list.
- Grouped the Bitcoin red-team / Kimi K3 / Prem router posts into one Security Topic; framed the keyv Shai-Hulud wave as a material delta on Mini Shai-Hulud; and treated Astra's ten Lean-certified math results as the delta on the July 22 AI-math story.
- Added source records plus entity pages for FLUX 3, Ling-3.0-flash, Astra, Laguna S 2.1, Pokee-Isaac, and Prem, with reciprocal Mentioned In updates on the recurring hubs.
- Mirrored the Markdown Archive into Meetup Data, regenerated calendar/wiki manifests, and verified with `npm run lint:wiki`, tests, and `npm run build`.

## [2026-07-22] garden | July 22 board completed end to end

- Rebuilt the July 22 discussion flow across Agent Infrastructure, Models & Research, Security, Big Tech Moves, and the Realtime Voice Model Demo, including late model, math, governance, compute, legal, and production-agent additions.
- Organized the two-week model sweep into readable proprietary, open-frontier, open-agent, multimodal, embedding, and local-packaging Topics; verified exact model artifacts and kept preview, benchmark, and author-reported claims qualified.
- Preserved source chains for every Topic, embedded submitted and official X posts where useful, and recorded legal allegations, government claims, and corporate projections with their evidentiary status intact.
- Added or updated durable pages and reciprocal links for the central July 22 entities and concepts, including AlphaEvolve, OpenAI Presence, AMD, Genesis Mission, WAICO, Vera Rubin, BTL-3, Inkling, AI Mathematics, Antares, Gigatoken, Block, Buzz, Qwen, Kimi, and the recurring Track hubs.
- Reconciled the Markdown Archive with Meetup Data and regenerated the public wiki manifest after lint, build, route, and presentation checks.

## [2026-07-08] update | Artifact-level model and project links added

- Created focused entity pages for Brain2Qwerty, GPT-5.6, Claude Sonnet 5, SWE-1.7, Gemini Omni Flash, Meta Muse, MiniMax M3, Qwen-AgentWorld, Leanstral, Cohere Transcribe Arabic, HARC, DeepSpec, OpenRouter Fusion, Sakana Fugu, Jalapeno, Cursor Origin, DiffusionGemma, Nemotron Puzzle, and CWIP.
- Created the MXFP4 concept page for the MiniMax M3 quantization/deployment story.
- Added reciprocal wikilinks and Related-page spine entries across the July 8, June 24, June 10, and April 15 Meetup pages so named artifacts now resolve from their source Topics.
- Updated index.md to include the expanded artifact catalog.

## [2026-07-08] update | Second-pass model and project graph gardening

- Created entity pages for DeepSeek, Hermes Agent, Claude Fable/Mythos, Grok, Gemini, GLM, Kimi, Nemotron, Pylon, Apple Container, and Unbroker.
- Backfilled high-signal wikilinks across March 18 through July 8 Meetup pages for recurring model families, agent products, local runtimes, privacy-agent projects, and company/product names.
- Updated reciprocal Mentioned In entries and related-page connections through Open Models, Agent Infrastructure, Privacy Tooling, Agent Payments, Model Distillation, AI Governance, Inference Optimization, Local Builds & Projects, and the relevant company pages.
- Updated index.md page count and entity catalog for the expanded graph.

## [2026-07-08] update | Deep entity backlink gardening

- Added entity pages for Gemma, Ollama, Mistral, TMax, Claude Code, Codex, Cognition, Palantir, Venice, Etched, React Native ExecuTorch, and Qwenstradamus.
- Added high-signal wikilinks across the March 18 through July 8 Meetup pages for recurring project, model, product, and company names.
- Updated reciprocal Mentioned In and Related links on core hub pages including Open Models, Local AI, Coding Agents, Agent Infrastructure, Models & Research, Inference Optimization, Compute Strategy, Privacy Tooling, AI Governance, Big Tech Moves, vLLM, Google, OpenAI, Anthropic, and Ben Carman.
- Updated index.md page count and entity catalog.

## [2026-07-08] update | July 8 proprietary release slide updated

- Updated **Proprietary releases split across agents and media** after OpenAI set the GPT-5.6 public July 9 launch and Cursor published Grok 4.5 docs/posts with SpaceXAI.
- Added **Gemma 4 gives React Native an offline agent loop** to Agent Infrastructure after Google Gemma highlighted React Native ExecuTorch support for offline Gemma 4 with Vulkan, MLX, vision, and tool-use flow.
- Added Cognition's **SWE-1.7** launch to **Proprietary releases split across agents and media** as the Devin-specific closed-model/coding-agent entry.
- Added **Fable 5 becomes the advisor, not the worker** to Agent Infrastructure from Anthropic's advisor-tool docs and ClaudeDevs guidance on Sonnet 5 executor / Fable 5 advisor cost routing.
- Expanded the July 8 model-release slides after the research-agent duplicate pass: **Open model releases get specialized fast** now includes NVIDIA CWIP, Microsoft HARC-Qwen, and DeepSeek DSpark/DeepSpec, while **Proprietary releases split across agents and media** now includes OpenAI GPT-Realtime-2.1 and Meta Muse Image.
- Moved **Proprietary releases split across agents and media** directly after **Open model releases get specialized fast** in the Models & Research run, and added the missing X embeds supplied or implied by the research-agent pass.
- Tightened **Open model releases get specialized fast** to remove internal duplicate-pass wording and frame the slide as specialized open releases.
- Added Tencent's **Hy3** release to **Open model releases get specialized fast** with official Tencent, Hugging Face, GitHub, and X sources.
- Removed **MXFP4 makes MiniMax M3 runnable** from the July 8 board, presentation data, source records, and wiki backlinks.

## [2026-07-07] update | July 8 model-release slides added

- Added **Open model releases get specialized fast** for the last-two-week open-release pass, using official sources for Qwen AgentWorld, Mistral Leanstral 1.5, and Cohere Transcribe Arabic while intentionally excluding June 24 duplicates: GLM-5.2, Kimi K2.7 Code, MiniMax M3 weights, and Ai2 TMax.
- Replaced **Google prices gen-media for loops, not demos** with **Proprietary releases split across agents and media**, grouping official OpenAI GPT-5.6 Sol/Terra/Luna, Anthropic Claude Sonnet 5, and Google Nano Banana 2 Lite/Gemini Omni Flash sources into one proprietary-model release slide.
- Updated **Open model releases get specialized fast** again after the fresh NVIDIA drop, adding Nemotron-Labs-3-Puzzle-75B-A9B BF16/FP8/NVFP4 model cards and the compression report as the serving-efficiency leg of the slide.

## [2026-07-07] update | July 8 sovereignty Topic split

- Split **AI sovereignty becomes the new enterprise pitch** into **Palantir discovers AI sovereignty**, **Venice raises VC on the privacy pitch**, and **China may hold frontier models at the border** so Palantir, Venice, and the Reuters China model-access report each get their own Big Tech Moves slide.

## [2026-07-07] update | July 8 Claude Code marker angle sharpened

- Reframed **Claude Code proxy markers break the local-agent trust boundary** as **Claude Code quietly fingerprinted its own users** to center the hidden vendor instrumentation / backdoor-ish user trust angle.

## [2026-07-07] update | July 8 MiniMax quantization angle sharpened

- Reframed **MiniMax M3 becomes an open deployment stress test** as **MXFP4 makes MiniMax M3 runnable**, adding the MXFP4 quantized model card and centering the efficiency story over the model-drop story.

## [2026-07-07] update | July 8 Anthropic workspace angle sharpened

- Reframed **Model internals become the next debugger surface** as **Claude gets a consciousness-adjacent workspace** to center Anthropic's access-consciousness/global-workspace claim while avoiding a literal consciousness claim.

## [2026-07-07] update | July 8 local inference title tightened

- Renamed **Local inference moves from vibes to routing math** to **Should chat route local by default?** across the board, source record, frontend data, and Local AI backlink.

## [2026-07-07] update | Codex modifier moved to Showcase

- Moved the Codex app modifier item out of Agent Infrastructure and into the July 8 Showcase as **Local Codex patches with codex-app-modifier**.
- Updated the source record and backlinks so the item is treated as a Showcase, not a regular Topic.

## [2026-07-07] update | July 8 board trimmed

- Removed the Cognee story from the July 8 Meetup board, source record, frontend data, and Agent Infrastructure backlink.

## [2026-07-07] create | July 8 meetup board initialized

- Created the July 8 Meetup page and dated source records from the submitted X link list.
- Grouped the submitted links into Agent Infrastructure, Models & Research, Security, Big Tech Moves, and the open Community Slot.
- Combined repeated Anthropic/Fable posts into one security-governance Topic, split the Claude Code marker story into its own Security Topic, and grouped Palantir/Venice/China model-access links as one AI sovereignty Topic.
- Left the invalid `TraffAlex` X URL out of the board because X oEmbed returned 404 and the submitted status id appears malformed.

## [2026-06-24] update | Signal discovery, agent payments, and governance links gardened

- Created durable concept pages for AI Signal Discovery and Agent Payments after auditing remaining sparse historical Topics.
- Backfilled central wikilinks across June 24, June 10, May 27, May 13, and April 1 Meetup pages for model-release source discovery, agent spend/payment rails, and older governance/regulatory stories.
- Tightened older bare Topic heads across March 18 through June 10 so local/security/model Topics route into existing pages like Agent Security, Supply Chain Security, Local AI, Open Models, Privacy Tooling, Apple, Anthropic, and OpenClaw.
- Added a durable Cursor and SpaceX query page as a saved example of entity-intersection exploration, with adjacent Cursor-only and SpaceX-only context Topics for host prep.
- Deepened Compute Strategy and Agent Cost Controls around SpaceX/Cursor compute access, OpenAI Stargate UK, mesh-llm, Cursor Composer pricing, and Anthropic/OpenClaw subscription-credit pressure.
- Cleared the last non-showcase bare Topic heads by routing Mistral Small to Open Models, visibible to Local Builds & Projects, and Epicure to Models & Research.
- Backfilled the May 27 source records so every dated Meetup URL from March 18 through June 24 is present in its matching dated source-record page.
- Deepened AI Governance to include May 13 federal testing/classified-stack Topics and April 1 White House/Tesla regulation Topics.
- Updated related links on Agent Cost Controls, Agent Infrastructure, Models & Research, AI Benchmarks & Evals, and Open Models.
- Repaired reciprocal Mentioned In backlinks for every dated Topic wikilink into entity/concept pages, covering older OpenAI, Moonshot AI, Apple, OpenClaw, Coding Agents, Agent Security, Privacy Tooling, Open Models, AI Benchmarks & Evals, Agent Payments, and Inference Optimization references.
- Repaired April 1 source-record placement for **Distillation hesitation** so each Topic URL now appears under its matching source-record group, not only somewhere else in the dated source page.
- Backfilled entity/concept frontmatter `sources` for historical Mentioned In references on Anthropic, OpenAI, Agent Security, AI Benchmarks & Evals, Physical AI, and Privacy Tooling so each dated backlink has its matching source-record file.
- Backfilled dated meetup Related wiki pages spines so every non-showcase Topic wikilink is exposed from the meetup overview, including older Moonshot AI, Agent Security, Privacy Tooling, NVIDIA, Agent Cost Controls, PrismML, OpenClaw, Qwen, Andrej Karpathy, and MiniMax references.
- Repaired implicit Related wiki page spines by adding supporting Topic wikilinks and Mentioned In entries for AI Signal Discovery, Open Models, Local AI, Agent Cost Controls, and Z.ai.
- Expanded `lint:wiki` guardrails so future gardening checks source-record URL coverage, source-record group title matching, per-Topic source URL placement, Mentioned In source provenance, meetup related-page spine coverage, implicit Related wiki page support, index completeness, exact Mentioned In topic titles, and bidirectional Topic wikilinks.

## [2026-06-24] update | Benchmark, inference, and physical-AI concepts gardened

- Created durable concept pages for AI Benchmarks & Evals, Inference Optimization, and Physical AI after auditing weakly connected historical Topics.
- Backfilled central wikilinks across March 18 through June 24 Meetup pages for benchmark/eval stories, inference-speed and compression stories, and physical-world AI stories.
- Updated related links on Models & Research, Compute Strategy, Local AI, Open Models, Coding Agents, Speculative Decoding, World Models, Humanoid Robotics, and AI Governance.
- Updated index.md page count and regenerated the wiki manifest.

## [2026-06-24] update | Historical track pages and entity anchors gardened

- Created durable track concept pages for Local Builds & Projects, Models & Research, Security, and Big Tech Moves so the Wiki Explorer can aggregate referenced Topic sources across past meetups.
- Backfilled dated Meetup related-page spines and topic-level wikilinks for recurring entities including Cursor, SpaceX, OpenAgents, Human Rights Foundation, Qwen, xAI, Andrej Karpathy, NVIDIA, Google, Meta, MiniMax, and OpenAI.
- Updated Cursor, SpaceX, xAI, Qwen, and Andrej Karpathy entity pages with exact Mentioned In Topic Titles for older meetup references.
- Updated index.md page count and regenerated the wiki manifest.

## [2026-06-24] update | Apple Container sandbox topic added

- Added **Apple makes Mac agent sandboxes native** as a June 24 Agent Infrastructure Topic from the user's Ayaan X submission.
- Backed the topic with Apple Container 1.0.0, the Apple Containerization framework, and the `sandboxy` example for running Claude Code in per-session Linux microVMs with workspace mounts, cached environments, and HTTP allowlists.
- Updated [[Apple]], [[Agent Infrastructure]], and [[Coding Agents]], and mirrored the Topic into `src/data.js` with the X embed and supporting Apple/GitHub links.

## [2026-06-24] update | Fugu-Ultra live on OpenRouter added to model-panel topic

- Picked up the same-day Sakana AI X post (`x.com/SakanaAILabs/status/2069811015152493052`) announcing Fugu-Ultra live on OpenRouter, with the joint "single monolithic model vs collective intelligence" framing.
- Added the post to **One API, many models becomes the frontier wrapper** as a third embed alongside the existing OpenRouter Fusion and Sakana Fugu launch posts, and added the `openrouter.ai/sakana/fugu-ultra` product page to its `linkPair` so the slide points at the durable API page behind the launch.
- Source records updated with the post (63.9K views, 31 replies, 55 reposts, 529 likes, 115 bookmarks) and the OpenRouter routing entry so the topic's link bullets stay traceable.

## [2026-06-24] update | open-models board split: model releases vs research

- The **Open models are eating the frontier gap** topic was carrying four model releases (GLM-5.2, Kimi K2.7 Code, MiniMax M3, TMax-27B) plus a stack of non-model-release artifacts: the GLM-5 technical report, the IndexCache sparse-attention paper, the TMax HF paper, the ArtificialAnlys GDPval-AA benchmark X post, and the natolambert TMax-references meta-post. Per the room's editor standard, the slide is supposed to be model releases only.
- Cleaned the open-models topic to model releases and model-release support (model cards, GitHub repos, docs, blogs, Digg coverage, and the three model-launch X embeds from Z.ai, Moonshot, and MiniMax).
- Spun the non-model-release items into a new Models & Research topic **Research behind the open model wave**: IndexCache, the GLM-5 technical report, the TMax HF paper, the ArtificialAnlys GDPval-AA post, and the natolambert TMax-references post. Copy frames these as the research artifacts behind the model release wave rather than the model releases themselves.
- Mirrored the split into `src/data.js` (new `jun24-models-research` item with chip "open model research" placed right after the open-models topic) and re-keyed the `raw/articles/2026-06-24-link-records.md` source bullets under the new `### Research behind the open model wave` heading so the wiki linter stays clean.

## [2026-06-24] update | one-API-many-models copy reframed

- Dropped the "The shift is from 'which model wins?' to who controls the router, judge, and swappable model pool" framing on **One API, many models becomes the frontier wrapper**. It read as evangelistic for the panel-orchestration pitch when the user flagged the underlying benchmark claims (Fusion's DRACO panel-wins, Fugu's TRINITY/Conductor grounding) as overstated.
- New copy is descriptive of the wrapper, acknowledges the launch attention and benchmark wins, and lands the room question: do model panels actually beat solo models on real work, or do they just spend more tokens per answer.
- Mirrored into `src/data.js` so Presentation Mode and the topic list stay aligned with the Markdown Archive.

## [2026-06-24] update | de-AI-slop pass on the June 24 meetup

- Audited every June 24 description for em-dashes and AI tells. The only em-dashes in the meetup were the two punchy asides in **Cursor previews Origin, a GitHub competitor** ("the full dev stack — code host, collaboration, and agent runtime — not just the IDE"); removed both, replaced "is no longer just" with a cleaner "wants to be more than," and added the source caveat (single X-post leak, no feature or timing confirmation) so the room knows to treat Origin as product ambition, not launch news.
- Tightened **OpenAI gets its own inference chip**: "The point is cost-per-token control" became "The play is," and "starting to own the silicon path, not just rent GPU clusters" became "want to own the silicon path instead of renting GPU clusters" so the AI-style "X, not just Y" pattern collapses.
- Tightened **Midjourney turns image-gen into body hardware**: "Treat the MRI-rival language as unproven, but the company-shape shift is real" became "MRI-rival claims are unproven, but the company-shape shift is real" so the "Treat X as" wrapper drops without losing the disclaimer.
- Mirrored all three descriptions into `src/data.js` so Presentation Mode and the topic list stay aligned with the Markdown Archive.

## [2026-06-24] update | OpenAgents Tassadar copy refreshed

- Tightened the **OpenAgents pays the training run in sats** description to lead with the two X-post "world firsts" (first AI training run paid in Bitcoin, first public training run for Percepta's "LLM-computer" architecture) and added live board numbers (9 active Pylons, 21 open windows, 1,020 sats paid across 5 real settlements on Pylon v1.0.5) verified against `openagents.com/api/public/tassadar-run-summary` and `openagents.com/api/public/pylon-stats`.
- Replaced the soft "not a polished launch page" meta-commentary with an actionable invite ("install Pylon, watch sats land") so the topic lands as a real kick-the-tires ask rather than commentary about one.
- Mirrored the new description into `src/data.js` so Presentation Mode and the topic list stay aligned with the Markdown Archive.

## [2026-06-24] update | HRF Agent Camp mini-doc topic added

- Added **HRF turns AI hackathons into an activist training pipeline** as a June 24 Local Builds & Projects Topic from Alex Gladstein's mini-doc launch post and HRF's own AI for Individual Rights sources.
- Connected the Topic to Agent Camp, AI Hack for Freedom II, the Oslo Freedom Forum AI Lounge, and the room's participant angle rather than duplicating the older May 13 HRF grants story.
- Created [[Human Rights Foundation]], updated [[Agent Infrastructure]] and [[Privacy Tooling]], and mirrored the Topic into `src/data.js` with the X embed, YouTube mini-doc, and HRF support links.

## [2026-06-24] update | OpenAgents Tassadar training-run topic added

- Added **OpenAgents pays the training run in sats** as a June 24 Local Builds & Projects Topic from the meetup-chat request around Christopher David and OpenAgents.
- Verified the OpenAgents X launch post, the current Pylon v1.0 forum thread, live public Tassadar run summary, and live Pylon stats; framed the topic as a real kick-the-tires local/community build rather than a polished launch claim.
- Created [[Christopher David]] and [[OpenAgents]], updated [[Agent Infrastructure]] and [[Compute Strategy]], and mirrored the Topic into `src/data.js` with the OpenAgents X embed.

## [2026-06-24] update | Midjourney scanner hardware topic added

- Added **Midjourney turns image-gen into body hardware** as a June 24 Big Tech Moves Topic, grouping the official Midjourney Medical launch, technical scanner thread, Butterfly Network hardware statement, and skeptical medical-imaging coverage.
- Created [[Midjourney]] and updated [[Compute Strategy]] so the scanner stays tied to the recurring "AI labs become physical infrastructure companies" thread.
- Mirrored the Topic into `src/data.js` with the official Midjourney X embeds for Presentation Mode.

## [2026-06-24] update | OpenAI Broadcom inference chip topic added

- Added **OpenAI gets its own inference chip** as a June 24 Big Tech Moves Topic from the user's OpenAI X submission, backed by OpenAI's official Jalapeno announcement.
- Created [[Broadcom]] and updated [[OpenAI]] plus [[Compute Strategy]] so the custom inference-chip story stays connected to the recurring compute thread.
- Mirrored the Topic into `src/data.js` with the official OpenAI X embed for Presentation Mode.

## [2026-06-24] update | frontier-model rumor watch added

- Added **AI Twitter's model-release calendar slips** as a June 24 Models & Research Topic, preserving the user's research-agent source chain while framing GPT-5.6, Gemini 3.5 Pro, and Sonnet 5 timing as unconfirmed release-cadence chatter.
- Added source records for the core X scoop, Digg amplification and prior hype clusters, Google's official Gemini 3.5 Pro timing language, OpenAI release notes, and Anthropic release/model docs.
- Updated [[OpenAI]], [[Google]], and [[Anthropic]], and mirrored the Topic into `src/data.js` with the X scoop embed and official/Digg supporting links.

## [2026-06-24] update | model-orchestration topic added

- Added **One API, many models becomes the frontier wrapper** as a June 24 Agent Infrastructure Topic, combining OpenRouter Fusion and Sakana Fugu as the same emerging pattern: model panels and learned agent pools behind one API.
- Added public source records for the OpenRouter Fusion blog/product page, official OpenRouter X launch post, Sakana Fugu release/product page, and official Sakana AI X launch post.
- Created [[OpenRouter]] and [[Sakana AI]], updated [[Agent Infrastructure]], and mirrored the Topic into `src/data.js` with official X embeds and supporting links for Presentation Mode.

## [2026-06-23] update | vLLM serving-infra topic added

- Added **vLLM turns weird open models into runnable systems** as a June 24 Agent Infrastructure Topic, validating the non-duplicate research-agent suggestions around MiniMax M3 serving, DiffusionGemma runtime support, vLLM Semantic Router Fusion, and NVIDIA's local DiffusionGemma numbers.
- Added Stripe's Projects blog and Hermes Stripe Link CLI docs as stronger supporting sources for **Hermes Agent gets a Stripe wallet**.
- Created [[vLLM]] and updated [[Agent Infrastructure]], [[Open Models]], [[Local AI]], [[Compute Strategy]], [[MiniMax]], and [[NVIDIA]] with the June 24 serving-infra reference.
- Mirrored the new topic and supporting links into `src/data.js` for Presentation Mode.

## [2026-06-23] update | Ben's Bwen service added

- Added **Ben turns Bwen into Qwenstradamus** as a June 24 Local Builds & Projects Topic, combining Ben's `bwen:14b` Qwen3 fine-tune and qwenstradamus.com service launch.
- Added source records for the service announcement post, original Bwen X article, qwenstradamus product page, Hugging Face model, Hugging Face dataset, and bwen repo.
- Created [[Ben Carman]], updated [[Local AI]], [[Open Models]], and [[Coding Agents]], and backfilled the June 10 **Ben's twitter export to dataset** source record.
- Mirrored the Topic into `src/data.js` with the launch post as the embed and the service/model/dataset/repo links as supporting sources.

## [2026-06-23] update | June 24 model release super-slides rebuilt

- Replaced the separate June 24 GLM-5.2 and DiffusionGemma Topics with two Models & Research super-slides: **Closed model releases are a quiet week** and **Open models are eating the frontier gap**.
- Added OpenAI Daybreak access/productization context, GLM-5.2, Kimi K2.7 Code, MiniMax M3 weights, and Ai2 TMax source records with X, Hugging Face, and Digg links where available.
- Reframed the closed-model slide after duplicate audit: GPT-5.5-Cyber itself was already covered on May 13, so the June 24 angle is only Daybreak packaging/access rather than a net-new model release.
- Removed repeat closed-model links from the June 24 slide for Anthropic Fable/Mythos/Opus, Grok Imagine Preview, and Microsoft MAI because those were already covered on June 10.
- Removed the xAI Grok Imagine Video 1.5 item from the June 24 closed-model slide because the Grok Imagine launch was already covered on June 10.
- Removed repeat open-model links from the June 24 slide for NVIDIA Nemotron/Cosmos and Google DiffusionGemma because those were already covered on June 10, and dropped DeepSeek V4 because its release predates this meetup window.
- Created [[MiniMax]] and [[Moonshot AI]] and updated recurring wiki backlinks for Open Models, Compute Strategy, Coding Agents, AI Governance, MiniMax, Moonshot AI, OpenAI, and Z.ai.
- Confirmed the rebuilt Topics are represented in `src/data.js` as **Closed model releases are a quiet week** and **Open models are eating the frontier gap**, with X embeds and supporting links for Presentation Mode.

## [2026-06-16] update | Cursor Origin topic added to June 24 board

- Added **Cursor previews Origin, a GitHub competitor** as a Big Tech Moves Topic on the June 24 board.
- Added source link record for the Morgan Linton X post leaking Cursor's "Origin" positioning.
- Updated [[Cursor]] entity page with the June 24 reference.
- Mirrored the Topic into `src/data.js` with the X post as the embed.

## [2026-06-16] update | GLM-5.2 added to June 24 board

- Added **GLM-5.2 ships open weights with a 1M context** as a Models & Research Topic on the June 24 board.
- Added source link records for the Z.ai launch blog, Hugging Face model card, GitHub repo, Z.ai API docs, and both technical reports.
- Updated [[Z.ai]] and [[Open Models]] wiki pages with the June 24 reference.
- Added `[[Z.ai]]` to the June 24 meetup related-page spine.
- Mirrored the Topic into `src/data.js` with the launch X post as the embed and supporting links as linkPair.

## [2026-06-16] update | June 24 meetup board initialized

- Created the June 24 Meetup page with three submitted Topics: **Hermes Agent gets a Stripe wallet** (Agent Infrastructure), **DiffusionGemma makes text diffusion practical** (Models & Research), and **Who reported the Fable jailbreak?** (Security).
- Added source link records for the Nous Research Stripe announcement, DiffusionGemma blog/Hugging Face/developer guide, and the Politico/Anthropic/Sacks reporting around the Fable 5 export controls.
- Created entity pages for [[Amazon]] and [[Nous Research]] and updated [[Anthropic]] and [[Google]] with June 24 references.
- Updated `index.md` page count to 50 and added the new meetup, entities, and source record.
- Mirrored the June 24 board into `src/data.js` with Presentation Mode shape.

## [2026-06-13] update | Wiki gardening pass

- Fixed May 27 source record title drift: renamed "Composer 2.5 hits the sweet spot" to **Composer 2.5 = Opus at one tenth the cost??** and "Grok API stays separate from X Premium" to **Grok API gets X Premium OAuth integration** so source record headings match the May 27 meetup board wording.
- Added missing May 27 Digg source records: Link https://digg.com plus the two local Presentation Mode images `/images/digg-1.png` and `/images/digg-2.png` under the **Digg returns as AI signal detector** heading.
- Added **Fable's refusals go too far** to the [[Anthropic]] entity page Mentioned In for June 10 so the safety-classifier story travels with the entity.
- Added `[[xAI]]` wikilink inside the June 10 **Closed labs start the June model wave** topic body so the xAI entity page's June 10 Mentioned In entry is resolvable from the source topic.
- Added `[[Andrej Karpathy]]` wikilink inside the June 10 **AI Twitter advice has a six-month half-life** topic body and added the June 10 reference to the Karpathy entity page Mentioned In.
- Removed the duplicate `https://x.com/The_Only_Signal/status/2060321842716365147` entry at the end of the June 10 Vector compression source cluster; the same source is already captured under **Local AI becomes bandwidth math**.

## [2026-06-10] update | Peter/Boris agent loops topic added

- Added **Stop prompting agents, start designing loops** as an Agent Infrastructure Topic based on user submission.
- Added source records for Peter Steinberger's viral OpenClaw post (8.1M views), Boris Cherny's Claude Code self-verification loops, and the trending Digg AI topic.
- Mirrored the new Topic into `src/data.js` with dual embeds and supporting linkPair.
- Enhanced **Microsoft wants the whole agent stack** with six official X post embeds covering Build 2026, GitHub Copilot app, Work IQ APIs, and Windows agent platform announcements.
- Improved **Local AI becomes bandwidth math** by replacing non-English hype post with official OpenBMB VoxCPM2 technical report announcement for better source quality.
- Refactored confusing **Local AI becomes bandwidth math** topic by splitting into focused **Local AI becomes bandwidth math** (CPU/memory bottleneck angle) and new **Vector compression hits 10x without the quality tax** topic featuring Shard KV cache compression, TurboVec, and TurboQuant.
- Enhanced **Vector compression hits 10x without the quality tax** with key social posts: Krish Garg's viral Shard announcement (153K views) claiming to beat Google's TurboQuant, and Tim Dettmers' critical response about TurboQuant reproducibility issues.
- Simplified **Local AI becomes bandwidth math** to focus purely on hardware bandwidth constraints, removing specific model examples and showing just the hardware comparison tables post.

## [2026-06-09] update | Cohost bookmark sweep added

- Reviewed `ai-bookmarks-20260608.md` and omitted duplicate stories plus links older than the two-week cutoff.
- Added three June 10 Topics from the cohost list: **AI Twitter advice has a six-month half-life**, **Local AI becomes bandwidth math**, and **World models need a taxonomy, not another demo**.
- Added source records for the Karpathy-filter thread, parakeet.cpp, VoxCPM2, TurboVec/TurboQuant, local hardware bandwidth, and Fei-Fei Li's world-model taxonomy.
- Created the World Models concept page and updated Agent Infrastructure, Coding Agents, Local AI, Open Models, and index.md.
- Mirrored the new Topics into `src/data.js`.

## [2026-06-09] update | Claude cloud-bill topic added

- Added **Claude gets its cloud-bill moment** as an Agent Infrastructure Topic on the June 10 board.
- Added Axios, The Verge, Boing Boing, Polymarket, and Ali Alkhatib source records.
- Created the Agent Cost Controls concept page and updated Agent Infrastructure, Coding Agents, Anthropic, Microsoft, and index.md.
- Mirrored the Topic into `src/data.js` with the viral and skeptical X posts as embeds.

## [2026-06-09] update | Claude Fable 5 added to proprietary model slide

- Added Anthropic's Claude Fable 5 and Claude Mythos 5 release to the top of the June 10 proprietary model super-slide.
- Added the official Anthropic release and Claude X post to the source records.
- Updated the Anthropic entity page to reflect the Fable/Mythos release alongside Opus 4.8.
- Mirrored the new primary link and first embed into `src/data.js`.

## [2026-06-09] update | Cohere North Mini Code added

- Added Cohere's North Mini Code release to the June 10 open-weight model super-slide.
- Added the Cohere X post, Hugging Face launch post, BF16 model card, and FP8 model card to the June 10 source records.
- Created the Cohere entity page and updated Open Models, Local AI, and index.md.
- Mirrored the model source links and X embed into `src/data.js`.

## [2026-06-08] update | OpenAI plan memo topic added

- Added **OpenAI says AI research automation is the race** as a Big Tech Moves Topic on the June 10 board.
- Added OpenAI's June 8 plan memo and Sam Altman's X post as source records.
- Updated OpenAI and AI Governance wiki backlinks.
- Mirrored the Topic into `src/data.js`.

## [2026-06-08] update | Apple PCC Google/NVIDIA topic added

- Added **Apple stretches PCC onto Google/NVIDIA** as a Big Tech Moves Topic on the June 10 board.
- Added 9to5Mac, Google joint statement, Apple PCC security writeup, Apple WWDC26 announcement, AppleInsider context, and X post source records.
- Updated Apple, Google, NVIDIA, Compute Strategy, and Privacy Tooling wiki backlinks.
- Mirrored the Topic into `src/data.js` with Anthony Ronning, Ben Bajarin, and News from Google embeds.

## [2026-06-08] update | Open model firehose expanded

- Added the second-pass open-model scrape to the June 10 open-weight model super-slide.
- Added Liquid LFM2.5, PaddleOCR-VL, MiniCPM, Step-3.7-Flash, Hy-MT2, MOSS, NAVA, Lance, MiMo, LocateAnything, WALL-OSS, Macaron, Unsloth, Red Hat, NVIDIA, and Comfy/Kijai source links.
- Marked quantizations, Comfy packs, older HF-trending models, and watchlist items as deployment or caveat records rather than clean base-model launches.
- Mirrored the expanded source and X embed list into `src/data.js`.

## [2026-06-08] update | Apple Siri AI sneak peek added

- Added Apple's WWDC26 Siri AI preview as a Big Tech Moves Topic on the June 10 board.
- Added the submitted TFTC X post as the Presentation Mode embed.
- Added official Apple, TechCrunch, and Axios source records for the Siri AI announcement and first-look context.
- Created the Apple entity page and updated index.md.
- Mirrored the Topic into `src/data.js`.

## [2026-06-08] update | June 10 top stories added

- Added four non-model top stories to the June 10 board: Microsoft agent stack, frontier model review, Anthropic IPO mode, and Google renting SpaceX compute.
- Added source records for Microsoft Build, GitHub Copilot app, the White House AI executive order, Anthropic funding and S-1 posts, and the SpaceX-Google SEC filing.
- Created the AI Governance concept page for the frontier model review story.
- Updated recurring wiki pages for Agent Infrastructure, Coding Agents, Compute Strategy, Anthropic, Google, Microsoft, NVIDIA, and SpaceX.
- Mirrored the stories into `src/data.js` under Agent Infrastructure, Security, and Big Tech Moves.

## [2026-06-08] update | June 10 model release super-slides added

- Added two Models & Research Topics for the June 10 board: proprietary model releases and open-weight model releases.
- Added source link records for official release pages, model cards, repos, and X posts used as Presentation Mode embeds.
- Mirrored the two Topics into `src/data.js` as scrollable super-slides with supporting links and X embeds.
- Updated recurring wiki pages for Open Models, Compute Strategy, Anthropic, Microsoft, xAI, Google, and NVIDIA.

## [2026-06-08] create | June 10 meetup scaffold initialized

- Created the June 10 Meetup page with the standard Track headings and empty Community Slot.
- Added an empty June 10 source link record shell for incoming links.
- Added the authored Meetup to `src/data.js` so submissions target the real June 10 board.
- Updated index.md and README.md with the new Meetup and source record.

## [2026-05-27] update | Wiki gardening complete

- Created PrismML entity page for the 1-bit image generation topic.
- Updated Anthropic entity page with May 27 Topics (programmatic subsidy cut, first profit, Karpathy joins).
- Updated Coding Agents concept page with May 27 Topics (Composer 2.5, TrapDoor supply chain attack).
- Added missing SocketSecurity post link to TrapDoor source records.
- Updated index.md page count to 36.

## [2026-05-27] update | Epicure food embedding topic added

- Added Josef Chen's Epicure arXiv paper as a Models & Research Topic on the May 27 board.
- Backfilled source link records for the paper and launch post.
- Mirrored the Topic into `src/data.js` with the arXiv source and tweet embed.

## [2026-05-13] update | Wiki consistency gardened

- Backfilled missing April 1 board URLs into `raw/articles/2026-04-01-link-records.md` under the existing Track and Topic title groups.
- Updated the Microsoft entity page with May 13 references for frontier-model testing and classified AI stack Topics.
- Verified that dated Meetup URLs are covered by dated source records and that entity/concept `Mentioned In` Topic titles resolve to real Meetup board titles.

## [2026-05-13] update | Company Brain topic added

- Added YC's Company Brain post as a highlighted Agent Infrastructure Topic.
- Added the submitted Company Brain visual thumbnail as a local image asset.
- Created the Company Brain concept page and updated related wiki indexes.
- Mirrored the new Topic into `src/data.js` with a tweet embed and image.

## [2026-05-13] update | Missed May 13 highlight links added

- Added Matt Pocock's skills repo as a highlighted Agent Infrastructure Topic and source record.
- Added Attune as a Models & Research Topic about open-model tool-call reliability.
- Added ProgramBench as a Models & Research benchmark Topic for whole-program generation limits.
- Added the Claude-assisted 5 BTC wallet recovery as an Agent Infrastructure Topic about AI forensics and debugging workflows.
- Added Rohit's dumb AI loops article as an Agent Infrastructure and Agent Security Topic about production loop failures.
- Broadened the OpenAI Privacy Filter Topic into a local PII-filter comparison with NVIDIA GLiNER-PII and Nemotron PII.
- Added HRF's AI for Individual Rights grant round as a Security Topic about privacy-preserving AI and freedom tech.
- Added OpenAI Daybreak and same-day Palo Alto Networks coverage as support for the GPT-5.5-Cyber Topic.
- Added Project Loupe as a Security Topic about AI vulnerability scanning for open-source Bitcoin projects.
- Added the Mini Shai-Hulud npm/PyPI supply-chain wave as a highlighted Security Topic.
- Mirrored the new and broadened Topics into `src/data.js`.

## [2026-05-13] update | Source records grouped by board titles

- Added the source-record convention that dated link records are grouped by Track, then curated Topic or Showcase title, then supporting Links.
- Backfilled dated source link record pages so readers can see which Meetup board item each source supported.
- Added wiki lint coverage to reject dated source records with source bullets directly under Track headings.

## [2026-05-12] update | May 13 submitted links added

- Added submitted May 13 Topics covering agent harness placement, AI resume screening, Talkie, Cursor/PocketOS data loss, and red/blue button model behavior.
- Added public source records for the submitted links and updated Agent Infrastructure, Coding Agents, and Agent Security backlinks.
- Mirrored the new Topics into `src/data.js` for frontend and Presentation Mode rendering.

## [2026-05-11] update | May 13 catch-up links curated

- Added verified May 1-11 AI catch-up Topics to `2026-05-13.md`.
- Added source records for Claude Managed Agents, GPT-5.5-Cyber, Anthropic's public bug bounty, CAISI frontier-model testing agreements, and Pentagon classified AI network coverage.
- Mirrored the new Topics into `src/data.js` for frontend and Presentation Mode rendering.

## [2026-05-05] create | LLM Wiki scaffold initialized

- Path: `public/topics/`
- Domain: Sovereign AI Club Meetup Topic Boards, source Links, recurring AI concepts, and entities.
- Files: `SCHEMA.md`, `index.md`, `log.md`, raw/source directories, entity pages, concept pages, and one sample Meetup migration.
- Rendering decision: `src/data.js` remains the frontend Meetup Data contract.

## [2026-05-05] update | May 13, 2026 sample Meetup migrated

- Added wiki frontmatter and stable wikilinks to `2026-05-13.md`.
- Added public link records for May 13 sources under `raw/articles/`.
- Added central entity and concept pages referenced by the sample Meetup.

## [2026-05-05] update | Historical Meetup pages migrated

- Added wiki frontmatter and related-page spines to `2026-04-15.md`, `2026-04-01.md`, and `2026-03-18.md`.
- Added public link records for the March 18, April 1, and April 15 Meetup pages.
- Added recurring entity pages for Google, Meta, Microsoft, NVIDIA, Z.ai, and OpenClaw.
- Added recurring concept pages for Open Models, Local AI, Model Distillation, Coding Agents, Agent Security, and Supply Chain Security.

## [2026-05-05] update | Reverse links and template frontmatter

- Renamed entity/concept reverse-link sections to `Mentioned In` and filled missing Meetup backlinks for recurring pages.
- Tightened dated Meetup related-page spines where reverse pages were already treating a concept or entity as recurring.
- Updated `TEMPLATE.md` so future Meetup pages start with wiki frontmatter and related-page scaffolding.
## [2026-07-21] create | July 22 meetup curated

- Authored the July 22 Topic Board from submitted links, scanning-agent research, and primary-source verification.
- Deduplicated against July 8 and consolidated model coverage into paired proprietary and open/open-weight release Topics.
- Added source-verified coverage of agent economics and runtimes, local inference, safety research, security incidents, Android interoperability, enterprise adoption, and Meta's compute strategy.
- Preserved important caveats, omitted stale or insufficiently supported claims, and added source records, reciprocal wiki references, Meetup Data, calendar metadata, and generated artifacts.

## [2026-07-21] update | PersonaPlex community showcase added

- Filled the July 22 Community Slot with Austin Kelsay's short PersonaPlex 7B explainer and live Realtime Voice Arena demo from the local Spark cluster.
- Mirrored the Showcase into Meetup Data with casual slide copy, public presenter notes, a direct link to the arena folder, and a screenshot of the BenchPack UI.

## [2026-07-21] update | July 22 submitted model distribution links curated

- Folded Brian Bell's verified lossless GLM-5.2 weight-compression experiment into the existing local-inference Topic, preserving the distinction between the decoded byte-split result, K15 size accounting, and runtime microbenchmark.
- Added **llama.garden makes model distribution a protocol** as a Models & Research Topic covering signed Nostr discovery, BitTorrent transport, Hugging Face webseeds, and a forkable local catalog.
- Mirrored both Submissions into Meetup Data, dated source records, and reciprocal Open Models and Local AI wiki references.

## [2026-07-21] update | July 22 board gardened for policy and source caveats

- Tightened the Bun, proprietary-model, open-weight, local-inference, llama.garden, AI 2040, Grok Build, and Showcase copy for a cleaner spoken flow while distinguishing reported or experimental behavior from verified fact.
- Added the AI 2040 Topic to the existing AI Governance concept and reciprocal July 22 Meetup spine.
- Repointed the showcase from an unavailable Spark-cluster path to NVIDIA's public PersonaPlex repository and model card, while keeping the local demo screenshot and cues.
- Removed a redundant TechCrunch recap from Satya Nadella's source chain, kept his original essay and X post, and mirrored all wording and source-link changes into Meetup Data and dated source records.
- Folded OpenAI's incident follow-up into the existing Hugging Face security Topic, renamed it around the cyber-eval reveal, and synchronized its official source, X post, Meetup Data, and reciprocal wiki references.

## [2026-07-21] update | PersonaPlex showcase links published

- Linked the July 22 Showcase directly to the standalone Realtime Voice Arena BenchPack repository.
- Added the public BenchLocal repository as the platform link while retaining NVIDIA PersonaPlex and its Hugging Face model card as upstream sources.
- Synchronized the links across Meetup Data, the Markdown Archive, dated source records, and the generated wiki manifest without changing the slide copy or screenshot.

## 2026-09-18

Registered September 30 as the first public meetup, with confirmed event details and live Meetup and Luma links. Added the published Austin Computer Club listing alongside Bitcoin Park Meetup and Luma. Topic curation is pending.


## [2026-11-23] curate | November 25 topic board curated

- Curated 31 Topics across four Tracks (Agent Infrastructure, Models & Research, Security, Big Tech Moves) plus the open Community Slot for [[Sovereign AI Club - November 25, 2026]] from 68 submitted links and the November 11–23 model release sweep.
- Verified claims, primary sources, licenses, and pushback across X and primary pages, filtering out unverified Rockstar/GTA 6 hoaxes and non-AI items.
- Added [November 25, 2026 source records](./raw/articles/2026-11-25-link-records.md), updated reciprocal Mentioned In references across entity and concept pages, and mirrored the board with scannable Presenter Notes into `src/data.js`.
