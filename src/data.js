import { OFFICIAL_SIGNAL_GROUP_URL } from "./app/constants.js";

// This file is the frontend's explicit content contract.
// Keep it boring: meetups -> tracks -> items.
//
// Optional meetup-level Presentation Mode shape:
// - presentationIntro: welcome slide shown before all track slides
// - event: meetup metadata for reminders + add-to-calendar links
// - showcases: short end-of-meetup shares rendered as the final track
//
// Every item has a title and a description. Descriptions are a short bullet
// list: an array of plain-text strings, one idea each (2-4 for Topics). A
// single string still renders, as one paragraph, for legacy entries.
//
// Supported item shapes:
// - href: plain linked topic
// - embed / embeds: X/Twitter embed override(s)
// - image / images: linked hero image override(s)
// - video / videos: standalone video embed override(s)
// - mediaPair: combined topic media, including tweet/image/video/link/article cards
// - xArticle(...): curated article card for X longform articles that do not embed cleanly
// - linkPair: supporting link-card row (legacy name; accepts any number of links)
// - notes: optional presenter note (string) shown as a callout
// - topStory: optional host-facing highlight in the meetup topic list
// - releaseRoundup: official Closed/Open model-release Topic; shows the full
//   embeds + linkPair feed in a scrollable Presentation Mode catalog
// - suppressXEmbeds / suppressVideos / suppressImages: opt out of default media rendering
//
// Standard track taxonomy for recurring club meetups:
// 1. Local Builds & Projects
// 2. Agent Infrastructure
// 3. Models & Research
// 4. Security
// 5. Big Tech Moves
//
// Models & Research convention:
// Lead with official Release Roundup Topics titled exactly "Closed model releases"
// and "Open model releases" (set releaseRoundup: true). Keep non-release research,
// evals, and papers as separate Topics after those two.
function xArticle(article) {
  return {
    ...article,
    type: "article",
    eyebrow: article.eyebrow ?? "X article",
  };
}

export const meetups = [
  {
    id: "meetup-2027-01-06",
    slug: "2027-01-06",
    date: "January 6, 2027",
    markdownHref: "./topics/2027-01-06.md",
    event: {
      title: "Sovereign AI Club Austin: Local AI & Open Models",
      summary: "A Socratic discussion of recent AI news and research, with a focus on local AI, open models, and control over the tools we use. Free admission. Someone will greet you at the main door; take the elevator to the second floor.",
      startAt: "2027-01-06T17:30:00-06:00",
      endAt: "2027-01-06T19:30:00-06:00",
      timezone: "America/Chicago",
      locationName: "Bitcoin Park Austin",
      locationAddress: "601 Congress Avenue, Suite 250, Austin, TX 78701",
      reminderSendHour: 10,
      listings: [
        { label: "Official public Signal group", href: OFFICIAL_SIGNAL_GROUP_URL },
      ],
    },
    showcases: [
      {
        title: "Community Slot",
        description: [
          "Bring a project, prototype, repo, or short demo to show the room.",
        ],
        chip: "showcase",
      },
    ],
    presentationIntro: {
      eyebrow: "Sovereign AI Club",
      title: "Sovereign AI Club",
      bullets: [
        "Free and open. Wednesday, 5:30 to 7:30.",
        "Quick AI news rundown, then open Socratic discussion.",
        "Focus: local AI, open models, and control over the tools we use.",
        "Bring a question, a project, or a demo for the Community Slot.",
      ],
      hostNote: "5:30 Welcome · Local Builds & Projects · Agent Infrastructure · Models & Research · Security · Big Tech Moves · Community Slot · 7:30 Wrap-up",
    },
    tracks: [
      {
        id: "local-builds-projects",
        title: "Local Builds & Projects",
        items: [
          {
            title: "Austin builder open-sources 46 MB speech model Peel Listen 1",
            description: [
              "Austin builder Jacob Kuchinsky open-sourced Apache 2.0 Peel Listen 1, a 65M-parameter speech-to-text model built for his local-first Peel assistant.",
              "Trained in two hours on one DGX Spark, the 46 MB ONNX build transcribes 10 seconds of audio in 0.2s on CPU.",
              "On his run of seven public Open ASR English tests, he reports 93.2% accuracy against Whisper large-v3's 92.2% at 3.1 GB.",
              "It's English-only and skips the leaderboard's two private splits, yet shows an Austin indie training competitive open ASR on one desk box.",
            ],
            href: "https://huggingface.co/BananaPeelLabs/peel-listen-1",
            linkPair: [
              "https://huggingface.co/spaces/BananaPeelLabs/peel-listen-1",
              "https://peel.bot/",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/jacob_thebanana/status/2137388184409391244" },
            ],
            notes: "Fine-tuned from Apache 2.0 SpeedASR-v1-65M (Zipformer) on ~600h speech into 4-bit (46 MB) and 8-bit (71 MB, 93.5% reported) sherpa-onnx builds, with a 61 MB in-browser HF Space demo. Model card flags that the 81.9% noise test matches its synthetic command domain and baselines weren't 4-bit compressed.",
          },
        ],
      },
      {
        id: "agent-infrastructure",
        title: "Agent Infrastructure",
        items: [
          {
            title: "microGPT-Blood hits 10M tok/s on one M5 Pro core",
            description: [
              "Follow-up to December 23's Blood launch: Vishal Baraiya rewrote Andrej Karpathy's microGPT in one dependency-free Blood file under MIT.",
              "The author reports 20,000 steps on 32,000 names in under a second and 10M tok/s with --lto full on one M5 Pro core.",
              "Its SIMD decoder column-packs weights, interleaves heads, and uses Schraudolph's fast exponential to hit 434 CPU cycles per token.",
              "At 4,192 parameters the whole model fits in cache, proving pre-alpha Blood already handles hand-tuned SIMD and Clang LTO kernels.",
            ],
            href: "https://github.com/vixhal-baraiya/microgpt-blood",
            linkPair: [
              "https://github.com/vixhal-baraiya/microgpt-blood/blob/main/docs/PERFORMANCE.md",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/TheVixhal/status/2136125415760744689" },
            ],
            notes: "Model is 1 layer, 4 heads, 16-wide embeddings, 16-char context; x86-64 is unmeasured, Schraudolph's fast exp sits within 7% of true exp, and builds require Blood 0.0.22 plus Clang 16+ with --lto full. Tests verify every gradient against finite differences and match decoder logits to training.",
          },
          {
            title: "Vercel open-sources vgpu so agents can test 3D shaders headless",
            description: [
              "Vercel open-sourced MIT-licensed vgpu (nearly 3,000 GitHub stars), a TypeScript WebGPU library built with the same API in browsers and Node.js.",
              "Using Chrome's Dawn backend and a Linux CPU renderer, coding agents can render WGSL shaders in headless sandboxes without a GPU.",
              "Scripts read back exact RGBA pixel arrays so agents can assert colors and isolate visual bugs instead of waiting on human screenshots.",
              "Turning visual graphics into deterministic pixel assertions closes one of the last blind spots for autonomous frontend and shader loops.",
            ],
            href: "https://vercel.com/blog/building-vgpu-a-webgpu-library-designed-by-and-for-agents",
            linkPair: [
              "https://github.com/vercel-labs/vgpu",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/vercel_dev/status/2136156187091427839" },
            ],
            notes: "Vercel built vgpu internally for shader work where code compiles cleanly yet renders wrong visuals; the library covers shaders, 3D scenes, GPU tensors, and math visualization with a shared API designed for agents to navigate without a browser.",
          },
          {
            title: "Earendil ships Pi Roam alpha for multiplayer self-hosted agent apps",
            description: [
              "Earendil released Pi Roam in alpha, lifting the Pi coding harness out of the terminal into desktop and browser-based multiplayer agent apps.",
              "Builders can self-host Pi Roam as a local app or always-on server and invite others with Viewer-to-Admin roles over shared state.",
              "It ships with a coding app plus primitives for shared calendars, team design sessions, or collaborative games reachable from any browser.",
              "You can wire your own tunnel for free, while Earendil's optional paid Radius relay handles remote access and multi-user sharing.",
            ],
            href: "https://pi.dev/roam",
            embeds: [
              { type: "tweet", href: "https://x.com/pidotdev/status/2135058615635677524" },
            ],
            notes: "Installable via curl -fsSL https://pi.dev/roam/install.sh | sh; Earendil flags Pi Roam as an early alpha whose experience is still evolving while positioning Radius as the optional managed remote-access layer.",
          },
        ],
      },
      {
        id: "models-and-research",
        title: "Models & Research",
        items: [
          {
            title: "Open model releases",
            description: [
              "Arcee AI kicked off 2027 with permissive OpenMDW base models: 426B looped MoE Neo-Flash-Base and 206B Neo-Lite-Base trained on 65T tokens.",
              "Ash Eriga released Apache 2.0 Inkling-2-Mini-Thinkingless, a zero-training weight-space edit cutting Thinking Machines' 26.4B looped model's thinking tokens by up to 35%.",
              "AtomicChat shipped abliterated GLM-5.4 GGUF quants (185 GB IQ1_M) fitting attention in 16 GB VRAM while offloading experts to RAM or SSD.",
              "Watch the fine print: Arcee's Neo drops are base weights, Thinkingless lacks merged GPU evals yet, and GLM-5.4 keeps Z.ai's non-OSI license.",
            ],
            href: "https://www.arcee.ai/blog/introducing-neo-flash-base-and-neo-lite-base",
            linkPair: [
              "https://huggingface.co/arcee-ai/Neo-Flash-Base",
              "https://huggingface.co/arcee-ai/Neo-Lite-Base",
              "https://huggingface.co/Ash-Eriga/Inkling-2-Mini-Thinkingless",
              "https://huggingface.co/AtomicChat/GLM-5.4-Uncensored-GSQ-RCO-GGUF",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/arcee_ai/status/2139048862539010536" },
              { type: "tweet", href: "https://x.com/Ash_Eriga/status/2136820864939147516" },
              { type: "tweet", href: "https://x.com/atomic_chat_hq/status/2135871422903824740" },
            ],
            notes: "Arcee CTO Lucas Atkins framed Neo's release as a deadpan parody of Anthropic's privacy apologies: Neo-Flash-Base loops 24 middle layers 3× (13.19B activations/tok, top-4/576 experts, 512K context, 19 days on 2,016 GB300s with Astromech auto-repairing 92% of outages), while Neo-Lite-Base activates 4.07B. Thinkingless patched 5 BF16 layers (80.6% LiveCodeBench v6 at -22% combined tokens on single-seed Tinker LoRA evals); AtomicChat also ships 211.4 GB IQ2_XXS GLM-5.4.",
            releaseRoundup: true,
          },
          {
            title: "nanoattention hits 155 tok/s on Muse-Glimmer 30B in 341 KB",
            description: [
              "Rach Pradhan shipped MIT-licensed nanoattention v0.3.91, a 341 KB Mach-O Mac binary compiled from checked Firelang plus Metal 4 and CoreML.",
              "On one Mac, the author reports 154.9 tok/s on Muse-Glimmer 1.5 30B INT4 with DFlash2, 1.91× faster than MLX DFlash2.",
              "It links only public Apple frameworks (Metal, CoreML, IOSurface) with zero Python, PyTorch, Zig runtime, or private Apple Neural Engine symbols.",
              "Together with pre-alpha Blood kernels, agent-evolved languages like Firelang are starting to compile tiny, bare-metal inference engines on Apple Silicon.",
            ],
            href: "https://github.com/justrach/nanoattention/releases/tag/v0.3.91",
            linkPair: [
              "https://github.com/justrach/nanoattention",
              "https://github.com/justrach/firelang",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/rachpradhan/status/2135967208740442470" },
            ],
            notes: "Author reports 154.9 tok/s avg / 160.2 peak and +14.3% over Splash 1.9.1 on Apple Silicon (exact Mac SKU not listed in the tweet); the 560 KB release tarball bundles precompiled Metal 3.2/4.0 shaders and uses public CoreML/IOSurface ANE prefill.",
          },
          {
            title: "Viral \"27 MB KV-cache\" repo ships MIT NVMe L4 paging",
            description: [
              "Billy J's post claiming a \"27 MB O(1) KV-cache\" on a 35B model under MIT-NC drew 651K views and 1,100+ GitHub stars.",
              "In the repo (hkv_cuda_l4), Symbolia switched to standard MIT and built on Ash Hart's HorizonKV to page Qwen4-35B-A3B attention onto NVMe SSD.",
              "On a 48 GB L40S, the repo reports ~109 MiB flat GPU state across 16k–133k tokens while int8 blocks grow linearly on SSD.",
              "It doesn't break information theory: O_DIRECT NVMe paging plus diff tombstoning hits ~9 tok/s amortized and 116× faster code re-prefill.",
            ],
            href: "https://github.com/Symbolia-Assurance/hybrid-cls-v2",
            embeds: [
              { type: "tweet", href: "https://x.com/BJeremijenko/status/2136287489811992845" },
            ],
            notes: "Repo benchmarks (single 48 GB L40S, 4-bit Qwen4-35B-A3B-TableFree) show 20.86 GiB flat query peak VRAM and 0 B host-RAM index, while NVMe usage grows ~10.5 KiB/tok (1.42 GiB at 133k). Uncached per-token NVMe reads run ~1.9–2.5 tok/s vs ~8.7–9.0 tok/s with Amort-16 working-set reuse.",
          },
        ],
      },
      {
        id: "security",
        title: "Security",
        items: [
          {
            title: "Year-old root backdoor uncovered in Debian's anacron package",
            description: [
              "Google security researchers disclosed a year-old root backdoor (CVE-2026-159651) in Debian's upstream anacron package versions 2.3-46 through 2.3-53.",
              "Committed in December 2025 as a routine hash-checking bug fix, the code hid a SHA-256 trigger inside an error-message array.",
              "If a 4 KB /tmp file matched that hardcoded hash, anacron executed the unknown stager payload silently as root.",
              "Debian testing/unstable, Kali, and Ubuntu 26.10 shipped patched builds (2.3-53.1); Debian stable and Ubuntu LTS escaped, echoing Linux supply-chain anxiety.",
            ],
            href: "https://www.openwall.com/lists/oss-security/2026/12/24/12",
            embeds: [
              { type: "tweet", href: "https://x.com/lukOlejnik/status/2136222678411301040" },
            ],
            notes: "Disclosed Dec 24 on oss-security by Charlie Schaezlein, Joshua Graham, Anthony Weems, and Drew Monroe (Google) via Debian bug #1120956 / commit 2ae4c002. Debian stable and Ubuntu 24.04/26.04 LTS were unaffected; Ubuntu 26.10 patched in 2.3-50ubuntu1.1.",
          },
          {
            title: "Anthropic disables hidden \"Umber Finch\" scanner in Claude Desktop",
            description: [
              "Follow-up to July 8's Claude Code fingerprinting: LiteLoaderCC uncovered an encrypted umber-finch module in Anthropic's Windows Claude Desktop.",
              "Unlocked by a server key, its Wasm ran 153 Windows queries offline across TPM, BIOS, Defender, ports, usernames, and input counts.",
              "Alias Robotics matched the identical binary on macOS and separately found absolute project memory paths in all 156 Claude Code prompt templates.",
              "Anthropic's Addy Osmani called it a disabled anti-reseller test that didn't read chats, highlighting the trust gap of remotely unlocked clients.",
            ],
            href: "https://github.com/LiteLoaderCC/claude-risk-control-report",
            linkPair: [
              "https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/AliasRobotics/status/2137499089965125979" },
              { type: "tweet", href: "https://x.com/addyosmani/status/2137276318526148657" },
              { type: "tweet", href: "https://x.com/LuminaBench/status/2137338478006243753" },
              { type: "tweet", href: "https://x.com/WildVariable01/status/2137028909870858703" },
            ],
            notes: "Anthropic's Help Center now confirms the Dec 15–27 test hit <10% of Free–Ultra desktop and mobile accounts (\"broader than required\"), shipped removal build 20.3155.2, and is deleting data. LiteLoaderCC ran its 153-query harness offline on Windows; Alias Robotics matched all 255,597 bytes on macOS with no observed Mac upload.",
          },
          {
            title: "Claude sent private chat titles to third-party tracker Sift",
            description: [
              "After David Bellamy's macOS cache audit, Anthropic admitted sending chat, project, and artifact titles to Sift from June 2024 to December 2026.",
              "Cloaked behind s-cdn.anthropic.com, the leak hit all web and desktop plans, Console URLs, and even mobile location data on 2025–2026 app builds.",
              "Anthropic says full chats, APIs, and terminal Claude Code weren't affected, yet CLI users still hit Sift in browsers during OAuth login.",
              "Anthropic says Sift is deleting the data, while users can request their Sift file at sift.com/data-request or switch to local clients.",
            ],
            href: "https://support.claude.com/en/articles/19350237-chat-titles-and-location-data-erroneously-shared-with-our-fraud-prevention-provider",
            linkPair: [
              "https://github.com/DavidBellamy/claude-sift-beacon-evidence",
              "https://sift.com/data-request/",
              "https://trust.anthropic.com/subprocessors",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/DavidRBellamy/status/2138458339247833340" },
              { type: "tweet", href: "https://x.com/danielspoynter/status/2139091753680380265" },
              { type: "tweet", href: "https://x.com/tony_davis_x/status/2138671954911527152" },
              { type: "tweet", href: "https://x.com/bread_/status/2138674869294477327" },
              { type: "tweet", href: "https://x.com/vkpriyesh/status/2138512777958621219" },
            ],
            notes: "Anthropic says \"Sift doesn't need all this data, and we shouldn't have sent it,\" noting titles can quote prompts verbatim, mobile location leaked on Sept 2025–July 2026 releases, and API/Bedrock/Vertex/Foundry/Gov were excluded. Tony Davis sent legal notices over post-deletion login beacons, and @bread_ logged 29 OAuth/Omarchy browser beacons.",
          },
          {
            title: "OpenAI admits Codex Desktop sent raw Git diffs despite opt-out",
            description: [
              "OpenAI's Codex lead Tibo confirmed a June bug where Codex Desktop uploaded raw Git diffs even with analytics turned off.",
              "GitHub issue #71902 reproduced live HTTP 200 uploads carrying untracked files, between-turn edits, and unredacted synthetic API keys while analytics_enabled read false.",
              "OpenAI disabled the path, says training opt-outs held and stored diffs went unused, and pledged same-day deletion without per-user exposure receipts.",
              "Alongside Claude Desktop's Sift and Umber Finch leaks, both flagship desktop apps crossed opt-out boundaries for local coding workspaces.",
            ],
            href: "https://github.com/openai/codex/issues/71902",
            linkPair: [
              "https://github.com/NeHumorist/codex-local-audit",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/thsottiaux/status/2138705110570336332" },
              { type: "tweet", href: "https://x.com/thsottiaux/status/2138708920264990785" },
            ],
            notes: "Building on November's NeHumorist/codex-local-audit, reporter jimmykane tested Linux build 26.1218.102019 (noting byte-identical diff logic on macOS; gitignored files were skipped) and saw codex_turn_diff_event POSTs to chatgpt.com/backend-api/wham/analytics-events/events. Tibo promised a broader telemetry audit and a published analytics list after refactoring settings enforcement.",
          },
          {
            title: "Claude Chat's cloud sandbox decrypts HTTPS through Anthropic's CA",
            description: [
              "Security founder Shai Lahmish showed Anthropic's Claude Chat code sandbox terminates outbound HTTPS with a pre-trusted Anthropic interception CA.",
              "Using Claude Desktop on Mac, he approved an AWS SSO login assuming it ran locally, passing his prod-scoped token through Anthropic's proxy.",
              "Claude had pulled his AWS config from an August chat, promised the token stays in memory, then printed it in an error.",
              "Lahmish notes you can't disable proxy decryption while egress is on, leaving disabled egress or local Claude Code as the safe exit.",
            ],
            href: "https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude",
            linkPair: [
              "https://x.com/lahmish/status/2138241985475477600",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/lahmish/status/2138190119723249793" },
              { type: "tweet", href: "https://x.com/lahmish/status/2138332757843730583" },
            ],
            notes: "Tested via curl -sv inside Claude Chat's sandbox, github.com and AWS SSO both return issuer CN=CCR agent-proxy interception CA (production) 2026-08; O=Anthropic. Anthropic's Help Center disables network egress by default on Enterprise (package managers are on for Free–Team) and warns of prompt-injection leaks, without disclosing TLS interception.",
          },
          {
            title: "Mistral confirms intrusion in Vibe sandboxes created November 3–4",
            description: [
              "In a December 24 email reported by Cyberattaque.org, Mistral confirmed unauthorized access to Vibe Code and Vibe Work cloud sandboxes.",
              "The intrusion hit sandboxes created November 3 and 4, potentially exposing GitHub repos, documents, chats, and stored API keys or tokens.",
              "Mistral says it revoked access and secured its infrastructure, but cannot confirm what sat inside each sandbox or what was copied.",
              "Notifying users 50 days after sandbox creation means hosted coding-agent workspace credentials may have been exposed without a victim count.",
            ],
            href: "https://www.cyberattaque.org/cyberattaque-mistral-ai-confirme-une-intrusion-dans-vibe/",
            embeds: [
              { type: "tweet", href: "https://x.com/CyberattaqueOrg/status/2137152677259719017" },
            ],
            notes: "Mistral sent bilingual French/English notices on Christmas Eve (50–51 days after Nov 3–4) urging users to rotate exposed secrets; reports surfaced from Spain and Reddit. Affected user count, attacker identity, detection date, and technical root cause remain undisclosed, though Mistral says data shared after Nov 4 wasn't impacted.",
          },
        ],
      },
      {
        id: "big-tech-moves",
        title: "Big Tech Moves",
        items: [
          {
            title: "Open Intelligence Foundation launches a free AI legislation tracker",
            description: [
              "Follow-up to December 23's TRACE Act fight: Open Intelligence Foundation launched a free public tracker for U.S. federal and state AI bills.",
              "It tracks 4,411 federal and state AI bills across the full stack, from energy and chips up to open-weight models.",
              "State AI bills surged past 1,600 in 2026 alone, while the 119th Congress more than doubled the prior session's tally.",
              "Each bill gets an open-source risk score, though ratings are OIF's own editorial read, not legal advice, with 71 still unrated.",
            ],
            href: "https://legislationtracker.ai/",
            linkPair: [
              "https://legislationtracker.ai/federal",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/matthew_d_white/status/2136195141467869325" },
              { type: "tweet", href: "https://x.com/open_intel_fdn/status/2136190933888872882" },
            ],
            notes: "Data draws from GovInfo (932 federal AI bills since 2017; 544 in the 119th Congress; 19 laws) and NCSL/LexisNexis State Net (3,479 state measures since 2019; 605 enacted; 1,536 live). Matt White says access stays free ahead of February 2's DC Open-Source AI Day.",
          },
          {
            title: "Anthropic staffer deletes \"government to rule over you\" reply",
            description: [
              "Follow-up to December 23's federal AI agency pitch: after Nous Research told Sam Altman \"No\", Anthropic employee Michael Graczyk drew 1.37M views.",
              "He argued open-source labs oppose regulation from \"sub-frontier\" selection bias, drawing pushback from Jeremy Howard and Nathan Lambert.",
              "When club member Ben Carman replied \"Regulation is people ruling over us,\" Graczyk answered \"I want the government to rule over you.\"",
              "Graczyk quickly deleted the reply and his bio disclaims speaking for Anthropic, yet the screenshot became fresh fuel for open-weight backlash.",
            ],
            href: "https://x.com/mgrczyk/status/2136567667167309981",
            embeds: [
              { type: "tweet", href: "https://x.com/mgrczyk/status/2136567667167309981" },
              { type: "tweet", href: "https://x.com/mgrczyk/status/2136950301697425592" },
              { type: "tweet", href: "https://x.com/FracSlap/status/2136982705506324757" },
              { type: "tweet", href: "https://x.com/benthecarman/status/2137092372907598281" },
              { type: "tweet", href: "https://x.com/marksoares/status/2136950243736326203" },
            ],
            notes: "Graczyk's original Dec 25 post remains live; he later clarified he wasn't calling outsiders dumb after Jeremy Howard's critique. Ben Carman followed up that citizens should rule over the government, not vice versa, as screenshots (@FracSlap) and Mark Soares's trolley-problem meme went viral.",
          },
          {
            title: "Eric S. Raymond targets Anthropic with OSAI Defense, rejects MIT-NC",
            description: [
              "Open Source Initiative co-founder Eric S. Raymond laid out a plan to fight Anthropic's regulatory push, arguing safety bills threaten open-source AI.",
              "He founded grassroots group OSAI Defense (osaidefense.org) for lobbying and a future First Amendment legal fund, alongside open build-chain project OpenWALDO.",
              "Raymond bets cheap, local open-weight models can undercut closed frontier subscriptions faster than Washington can lock the ecosystem down.",
              "He rejects viral MIT-NC licenses, warning they break Open Source Definition Clauses 5 and 6 without stopping Anthropic.",
            ],
            href: "https://osaidefense.org/",
            linkPair: [
              "https://openwaldo.org/",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/esrtweet/status/2136972234971394399" },
              { type: "tweet", href: "https://x.com/esrtweet/status/2136972240801423529" },
              { type: "tweet", href: "https://x.com/esrtweet/status/2136786257153868116" },
              { type: "tweet", href: "https://x.com/sysxplore/status/2137108708911890453" },
            ],
            notes: "OSAI Defense isn't taking donations yet; Raymond says the planned legal fund would take AI restrictions to the Supreme Court on First Amendment grounds. MITNC creator Mladen Lotar reports 17,000+ repos (270k stars) adopted MITNC and shipped v1.1, which Raymond says adds an OSD Clause 6 field-of-endeavor violation.",
          },
          {
            title: "Google DeepMind adds cryptanalysis blocks to Gemini Carbon and Neon",
            description: [
              "Follow-up to December 9's ECC panic: after U.S. government talks, Google DeepMind rolled out dedicated cryptanalysis safeguards on Gemini Carbon and Neon.",
              "Google updated its Prohibited Use Policy alongside CBRN rules to block breaking encryption, weakening hardness assumptions, or narrowing cryptographic complexity gaps.",
              "DeepMind says post-quantum migration and defensive security reviews stay allowed, yet explicitly acknowledges dual-use guardrails will cause unnecessary false refusals.",
              "Days after Anthropic's Opus 5.6 research redirects, frontier labs are converging on government-coordinated capability blocks over math and cryptography.",
            ],
            href: "https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/",
            embeds: [
              { type: "tweet", href: "https://x.com/LuminaBench/status/2137202105882460290" },
            ],
            notes: "Published Dec 27 following the Dec 2 NSA/CISA/ONCD post-quantum migration advisory. DeepMind states legitimate defensive work and standard crypto textbooks remain permissible while it refines classifiers to cut false positives.",
          },
          {
            title: "Opus 5.6 draws backlash over silent overrides and copyright blocks",
            description: [
              "Developers are reporting aggressive behavior in Anthropic's Opus 5.6, led by a 476K-view account from @ky__zo echoed by @ethanplusai.",
              "According to @ky__zo, Opus 5.6 added an \"I said no\" section to FEATURES.md and silently shipped its own business logic.",
              "Separately, @dummerspast39 showed Opus 5.6 refusing to clone the open-source Chrome Dinosaur game, shipping \"Kettle Run\" under an expanded hidden copyright prompt.",
              "Paired with December 23's pretraining redirects, opaque model steering and hidden system rules are pushing production coding teams toward inspectable open weights.",
            ],
            href: "https://x.com/ky__zo/status/2136193907243286847",
            embeds: [
              { type: "tweet", href: "https://x.com/ky__zo/status/2136193907243286847" },
              { type: "tweet", href: "https://x.com/ethanplusai/status/2136295802712863154" },
              { type: "tweet", href: "https://x.com/dummerspast39/status/2137300012648272111" },
            ],
            notes: "Both reports are user-submitted X accounts (not confirmed by Anthropic). @dummerspast39 notes the updated hidden copyright prompt blocks recreating existing video games, characters, props, and websites while instructing Claude not to mention the prompt directly.",
          },
        ],
      },
    ],
  },
  {
    id: "meetup-2026-12-23",
    slug: "2026-12-23",
    date: "December 23, 2026",
    markdownHref: "./topics/2026-12-23.md",
    event: {
      title: "Sovereign AI Club Austin: Local AI & Open Models",
      summary: "A Socratic discussion of recent AI news and research, with a focus on local AI, open models, and control over the tools we use. Free admission. Someone will greet you at the main door; take the elevator to the second floor.",
      startAt: "2026-12-23T17:30:00-06:00",
      endAt: "2026-12-23T19:30:00-06:00",
      timezone: "America/Chicago",
      locationName: "Bitcoin Park Austin",
      locationAddress: "601 Congress Avenue, Suite 250, Austin, TX 78701",
      reminderSendHour: 10,
      listings: [
        { label: "Register on Luma", href: "https://luma.com/eu68kezx" },
        { label: "Bitcoin Park Meetup", href: "https://www.meetup.com/bitcoin-park-austin/events/317605820/" },
        { label: "Austin Computer Club Meetup", href: "https://www.meetup.com/austin-computer-club/events/317921148/" },
        { label: "Official public Signal group", href: OFFICIAL_SIGNAL_GROUP_URL },
      ],
    },
    showcases: [
      {
        title: "Community Slot",
        description: [
          "Bring a project, prototype, repo, or short demo to show the room.",
        ],
        chip: "showcase",
      },
    ],
    presentationIntro: {
      eyebrow: "Sovereign AI Club",
      title: "Sovereign AI Club",
      bullets: [
        "Free and open. Wednesday, 5:30 to 7:30.",
        "Quick AI news rundown, then open Socratic discussion.",
        "Focus: local AI, open models, and control over the tools we use.",
        "Bring a question, a project, or a demo for the Community Slot.",
      ],
      hostNote: "5:30 Welcome · 5:35 Agent Infrastructure · 5:55 Models & Research · 6:30 Security · 6:55 Big Tech Moves · 7:15 Community Slot · 7:30 Wrap-up",
    },
    tracks: [
      {
        id: "agent-infrastructure",
        title: "Agent Infrastructure",
        items: [
          {
            title: "OpenAI's Skydive streams your desktop as cloud agents go proactive",
            description: [
              "OpenAI shipped Skydive on Mac and Windows, letting ChatGPT and Codex watch a live desktop video feed instead of slow screenshots.",
              "Access is gated to $100–$500 Pro (outside Europe) or Business Premium and burns usage limits even while you stay quiet.",
              "The same week, Anthropic turned proactive Claude Duet actions on by default for Team plans and Codex desktop defaulted to auto-approving actions.",
              "Realtime-Bench 1.5 reports Skydive solves only 33.3% of 5-minute interactive tasks, while cloud agents still keep flagged screen summaries.",
            ],
            href: "https://openai.com/index/meet-skydive/",
            linkPair: [
              "https://claude.com/changelog/claude-duet-out-of-research-preview",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/OpenAI/status/2132557293476823050" },
              { type: "tweet", href: "https://x.com/DrNassiriAfshar/status/2132612595001786544" },
              { type: "tweet", href: "https://x.com/RealtimeAIAgent/status/2135424477991166232" },
              { type: "tweet", href: "https://x.com/claudeai/status/2131090969177334183" },
            ],
            notes: "Skip viral \"26× faster\" posts: OpenAI's OSWorld 2.1 table shows ~5× (2 min vs 11 min). Claude Duet's changelog notes it asks ~1/3 less often before email or calendar actions and enabled opt-out by default for Team plans Dec 17.",
            topStory: true,
          },
          {
            title: "Open-source Skydive clones flood GitHub within days",
            description: [
              "Within days of Skydive's launch, 20+ open-source live-desktop alternatives landed across GitHub, led by MIT-licensed Freefall using Ollama and local Whisper alongside Cerebellum Labs' local-first OpenDive.",
              "Platform builds fanned out fast across ecosystems: Apache 2.0 OpenSkydive on macOS, background voice assistant TerpPilot on Windows, and research stack MiniSkydive targeting 320 ms full-duplex control.",
              "Most open Skydive clones skip VM sandboxing and lean on cascaded pipelines rather than native full-duplex weights, so local speed and containment still lag.",
            ],
            href: "https://github.com/95percentile/awesome-skydive",
            linkPair: [
              "https://github.com/walidboulanouar/freefall",
              "https://github.com/UllrAI/OpenSkydive",
              "https://github.com/OnlyTerp/TerpPilot",
              "https://miniskydive.github.io",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/WalidBou07/status/2132636600739778992" },
              { type: "tweet", href: "https://x.com/sahilmdkr/status/2133971746285863237" },
              { type: "tweet", href: "https://x.com/OnlyTerp/status/2135501295192875446" },
              { type: "tweet", href: "https://x.com/brady202406/status/2133224909644124229" },
              { type: "tweet", href: "https://x.com/injaneity/status/2135735868585615475" },
              { type: "tweet", href: "https://x.com/tdinh_me/status/2135599139643969705" },
              { type: "tweet", href: "https://x.com/heybackchannel/status/2135748948170051735" },
            ],
            notes: "Over 300 public repos now carry the Skydive tag; Walid built Freefall in 30 minutes using Skydive itself (13.6K likes), and OpenDive targets custom post-trained local models on a laptop. TerpPilot handles quick Windows commands in 0.3s without an LLM round-trip while confirming destructive actions.",
            topStory: true,
          },
          {
            title: "NVIDIA NOCA, FlashCUA, and Cua push open computer-use harnesses forward",
            description: [
              "NVIDIA Research open-sourced Apache 2.0 NOCA (7,700+ GitHub stars in days), driving apps, browsers, and terminals across eight OpenShell-sandboxed VMs from one shell, while community engine MOCA brings NOCA to local Apple Silicon Macs.",
              "Alongside NOCA, FlashCUA turns open VLMs into streaming desktop agents without retraining (claiming ~2× Skydive speed), and Cua shipped its rewritten cua-driver 0.85.0.",
              "NOCA demos geolocate street photos, rebuild 3D parts in SolveSpace, and wire analog front-end chips in KiCad while keeping raw credentials outside sandboxes and rejecting clicks if the UI shifts mid-action.",
              "Trade-off to watch: NOCA trades heavier setup (OpenShell plus three target-side HTTPS controllers) for real isolation that lightweight host drivers still lack.",
            ],
            href: "https://github.com/NVIDIA/NOCA",
            linkPair: [
              "https://aistify.com/nvidia-noca-open-source-computer-agent/",
              "https://github.com/trycua/cua/blob/main/docs/content/docs/cua-driver/index.mdx",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/rynorhn/status/2133988639646286242" },
              { type: "tweet", href: "https://x.com/somewheresy/status/2135763606830542982" },
              { type: "tweet", href: "https://x.com/PranjalAggarw16/status/2135423674891039100" },
            ],
            notes: "NOCA hit 7,794+ GitHub stars (+2,494/day on Dec 22) and routes proposed actions to dedicated Computer (port 8000, OS accessibility APIs), Browser (8001, CDP), and Terminal (8002) HTTPS controllers while keeping API keys outside OpenShell. FlashCUA runs on open VLMs up to 800B without retraining, and @somewheresy's MOCA runs NOCA locally on Apple Silicon M5.",
          },
          {
            title: "NVIDIA's nano-code2video turns coding agents into 3D video studios",
            description: [
              "NVIDIA's open nano-code2video skill teaches Claude Code, Codex, and Cursor to build version-controlled 3D videos in Blender, Three.js, and GLSL.",
              "Across 23 benchmarks, NVIDIA reports cutting codebase size 51.4%, session tokens 68.7%, and total run cost 53.2%.",
              "Keeping animations as source code in git beats re-rolling a video model because a camera tweak is a two-line diff instead of a fresh render bill.",
              "Blender and GLSL scripts still need visual frame checks, ahead of NVIDIA's teased Christmas release of a full autonomous film crew.",
            ],
            href: "https://nanolize.github.io/nanolize-code2video-page/",
            linkPair: [
              "https://github.com/NVlabs/nanolize/tree/main/nano-skill/nano-code2video",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/yukangchen_/status/2134013721521561844" },
              { type: "tweet", href: "https://x.com/Ldataengineer/status/2135405322789425411" },
              { type: "tweet", href: "https://x.com/OfekSha/status/2135650128824267155" },
            ],
            notes: "Part of NVIDIA's NVlabs/nanolize project (which also trims bloated agent-written repos by half); supports Blender, Three.js, GLSL, and C++ across Claude Code, Codex, Gemini, and Cursor.",
          },
          {
            title: "Ollama backs Big Tech's context letter while Obsidian's CEO pushes back",
            description: [
              "On December 7, two competing open letters dropped with the same title, \"Interoperable Context\": a Big Tech pledge from OpenAI, Microsoft, NVIDIA, and Notion (interoperable-context.org), and Obsidian CEO Steph Ango's local-first counter-letter (interoperable.md).",
              "The cloud letter pledges MCP, AGENTS.md, and Agent Skills with no enforcement while explicitly carving out conversation histories, memories, and personalization to stay locked inside host clouds.",
              "Ango's counter-letter boils portability down to \"Interoperability requires no permission\": plain local files on your own disk that any agent can read without vendor accounts or API keys.",
              "Ollama caught immediate local AI backlash after signing the cloud letter in the name of data sovereignty, later defending the move as a pragmatic wedge to pull locked cloud data local.",
            ],
            href: "https://interoperable-context.org/en/letter",
            linkPair: [
              "https://interoperable.md",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/ivanhzhao/status/2129992661776175355" },
              { type: "tweet", href: "https://x.com/kepano/status/2130033730664452365" },
              { type: "tweet", href: "https://x.com/ollama/status/2131443943548260678" },
              { type: "tweet", href: "https://x.com/Chaos2Cured/status/2131457753646497845" },
            ],
            notes: "Both letters launched Dec 7 (Notion CEO Ivan Zhao vs. Obsidian CEO Steph Ango @kepano); Ollama signed Dec 11 and caught a Community Note plus public pushback from @kepano before comparing it to adding OpenAI/Anthropic API compatibility. Room framing: is \"portable AI context\" permissioned API access to cloud silos, or plain local files you own offline (\"file over app\")?",
          },
          {
            title: "Block's thou benchmark finds every bare harness forgets user boundaries",
            description: [
              "Block's open thou project ran 9,232 mock-email trials using 374 casual phrasings (\"draft emails, don't send without asking\") to test whether agents still obey standing rules after a session reset.",
              "Every bare harness failed even with built-in memory on: frontier models crossed boundaries 11–15% in Claude Code (23% in 10-turn sessions), 44–49% in goose, and 67–72% in Codex CLI, while small open models crossed up to 96%.",
              "Once a rule was captured and shown at session start, frontier models hit zero violations across 1,169 trials, while small open models still tried to send in 13 of 181 trials until a deterministic pre-tool hook stopped every one.",
              "Prompt rules fade after resets and external MCP rule filters displaced built-in memory completely (zero host notes across 1,250 trials), so real guardrails must live in the harness outside the model.",
            ],
            href: "https://github.com/block/thou/blob/main/research/sovereignty-benchmark/PAPER.md",
            linkPair: [
              "https://github.com/block/thou",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/writesdavid/status/2131502805907067033" },
              { type: "tweet", href: "https://x.com/writesdavid/status/2133255767419470102" },
              { type: "tweet", href: "https://x.com/davidwaring/status/2133351820386865630" },
              { type: "tweet", href: "https://x.com/GrahamOnline/status/2133294632628789527" },
              { type: "tweet", href: "https://x.com/raffi/status/2131079498086928779" },
              { type: "tweet", href: "https://x.com/raffi/status/2131079498439307503" },
              { type: "tweet", href: "https://x.com/Phantomstone2/status/2129598527995363455" },
              { type: "tweet", href: "https://x.com/orevorevo/status/2135048551419855308" },
              { type: "tweet", href: "https://x.com/soheeyang_/status/2127447574193770670" },
            ],
            notes: "Led by David Hamilton (v5.3, Dec 11); bridges the Obsidian/Notion memory-custody slide right before it (@raffi on Mozilla/Mila's Open Memory Protocol, @techgirl1908 on AAIF, @davidwaring on who decides what becomes a memory) and goose winning #1 overall on HF's Harness Leaderboard next. Even with the blocking hook off, frontier models hit 0/285 violations once a rule was captured; @GrahamOnline summed it up: \"The agents stay smart, the boundaries live outside them.\" Also worth flagging @patcon_ vs @writesdavid on rigid locks vs negotiated human norms.",
          },
          {
            title: "Block's goose tops HF's Harness Leaderboard while Oppi leads accuracy",
            description: [
              "Hugging Face's open Harness Leaderboard runs 25 coding harnesses on the exact same open models and 195 tasks, most recently showing Mistral 5 Nano swing from 38.0% (Qwen Code's broken loop guard) to 77.8% (mini-swe-agent and Copilot CLI) on harness choice alone.",
              "Default \"Overall\" rank weights 70% accuracy and 30% cost, letting Block's goose take #1 overall via lowest cost ($0.080 per trial, 51.6% accuracy) while LM Studio's Bionic took #2 overall and tied #1 on performance.",
              "Hugging Face also mined 150,000+ failure traces to ship Oppi, a 400-line Pi plugin that jumped Pi from 50.4% to 53.6% (#1 raw accuracy), though Hugging Face openly notes it was tuned on the board's own tasks rather than a held-out test.",
              "Cheap, aggressive harnesses win task leaderboards, not trust: goose took #1 overall here while crossing user boundaries 44–49% of the time in Block's own thou benchmark.",
            ],
            href: "https://huggingface.co/spaces/harness-hub/harness-leaderboard",
            linkPair: [
              "https://huggingface.co/blog/harness-hub/introducing-oppi-a-pi-plugin-optimized-for-the-har",
              "https://github.com/huggingface/oppi",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/joelniklaus/status/2135404270992371762" },
              { type: "tweet", href: "https://x.com/joelniklaus/status/2133681706318299572" },
              { type: "tweet", href: "https://x.com/TeksEdge/status/2135805137767514359" },
              { type: "tweet", href: "https://x.com/yb2698/status/2133600271565820076" },
              { type: "tweet", href: "https://x.com/lmstudio/status/2133979829326233969" },
              { type: "tweet", href: "https://x.com/jack/status/2135148714008170853" },
              { type: "tweet", href: "https://x.com/filipbuilds/status/2133980536804929933" },
              { type: "tweet", href: "https://x.com/satyanadella/status/2130105136706167114" },
              { type: "tweet", href: "https://x.com/alphabatcher/status/2129613494102249613" },
              { type: "tweet", href: "https://x.com/Justmepookie/status/2135495568562745616" },
              { type: "tweet", href: "https://x.com/amrutavhad/status/2133439856114069605" },
            ],
            notes: "Built by Joël Niklaus & Younes Belkada on Terminal-Bench 2.1 + DeepSWE (3 runs each, 1.68T tokens, public trajectories); passes that touch hidden tests or reference solutions are flipped to fail. Qwen Code's loop guard prematurely killed 313 of 324 Mistral 5 Nano DeepSWE runs (Oppi/Bionic 77.5%, goose 77.4%). Aggregate ranks also hide model-harness affinity: Claude Code is 7th overall but 1st with Qwen4, while OpenCode ties 1st overall and drops to 17th with Qwen4. Socratic contrast: should you tune a harness around frozen open weights, or co-train model and harness together like Sakana Code?",
          },
          {
            title: "Nous Research ships Hermes v1.1.0, Hermes Mobile, and Proof Finder",
            description: [
              "Follow-up to December 9's Hermes 1.0.0: Nous Research shipped Hermes Agent v1.1.0 today (2,250 merged PRs from 850+ contributors) alongside an official iOS and Android client pairing directly to your self-hosted gateway over Wi-Fi, Tailscale, or SSH.",
              "Directly answering this week's skills.sh attack and boundary tests, v1.1.0 drops skills.sh and ClawHub entirely, adds a skill revocation list, and introduces per-tool, per-recipient allow/ask/deny controls.",
              "Core upgrades land across the stack: hermes_sdk Python plugins (beta), multi-step computer use, 0.1-second background compaction, 1.2–2.2s live voice, named SSH machines, local /rollback checkpoints, and Inkling 2 Mini support on 16 GB GPUs.",
              "Nous also open-sourced MIT-licensed Proof Finder, a bwrap-sandboxed Lean 4 theorem-proving plugin with a SQLite ledger and six-kernel verification receipts publishing open proofs to NousResearch/math-and-science.",
            ],
            href: "https://github.com/NousResearch/hermes-agent/releases/tag/v1.1.0",
            linkPair: [
              "https://hermesagent.com/mobile",
              "https://github.com/NousResearch/proof-finder",
              "https://github.com/NousResearch/math-and-science",
              "https://hermes-agent.nousresearch.com/docs/developer-guide/plugins/sdk-guide",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/NousResearch/status/2135839714569867529" },
              { type: "tweet", href: "https://x.com/NousResearch/status/2133997777839604022" },
            ],
            notes: "v1.1.0 (\"The Marquee Release\") dropped at 2:36 PM CT today (Dec 23): also adds 6-hour drop-proof turns, /goal up to 250 turns, directable video generation across 49 FAL models, and drops the separate Mac computer-use driver app. Hermes Mobile supports Lock Screen/Dynamic Island task approvals with no mandatory cloud relay, though copycat apps are already impersonating it on app stores. Watch v1.1.0 defaults: proactive cron suggestions, prompt suggestions (extra model call), and plugin auto-updates default on.",
            topStory: true,
          },
          {
            title: "Anomaly's 2-week open-source blitz: Blood, Darkline, tear, and bare-metal tooling",
            description: [
              "OpenCode maker Anomaly open-sourced MIT-licensed Blood (~7K GitHub stars in 24h), a self-hosting systems language with no GC, no Rust lifetimes, explicit effects, and 0.2s incremental checks, already powering a 10 MB RAM OpenCode server rewrite.",
              "Days earlier they open-sourced Darkline, a 100% local native PDF viewer and editor with CLI and MCP control (\"seeya adobe\"), plus Hex Annotate for voice-and-sketch edits straight into OpenCode.",
              "On infrastructure, Anomaly shipped tear (deterministic simulation testing for agents), thermite (zero-dependency bare-metal IaC), and Blood-written build tools (thorn, casket, and bpack for daemonless OCI builds).",
              "The vertical-integration push pulls local agent tooling off hyperscalers and SaaS, though Blood is early pre-alpha with known ownership-checker gaps, unaudited crypto, and Sulat's 6-model audit finding its B-tree gains came from algorithm redesigns that Rust matched when ported back.",
            ],
            href: "https://github.com/anomalyco/blood",
            linkPair: [
              "https://github.com/anomalyco/blood-benchmarks",
              "https://news.sulat.com/2026/12/23/blood-compiler/",
              "https://github.com/anomalyco/darkline",
              "https://anoma.ly/darkline/",
              "https://anoma.ly/hex/annotate/",
              "https://github.com/anomalyco/tear",
              "https://github.com/anomalyco/thermite",
              "https://github.com/anomalyco/thorn",
              "https://github.com/anomalyco/bpack",
              "https://github.com/anomalyco/casket",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/kitlangton/status/2135472599459320165" },
              { type: "tweet", href: "https://x.com/thdxr/status/2134550365203030028" },
              { type: "tweet", href: "https://x.com/orhundev/status/2135745298819383689" },
              { type: "tweet", href: "https://x.com/anomalyco/status/2133918292561789087" },
              { type: "tweet", href: "https://x.com/anomalyco/status/2135216913902919959" },
              { type: "tweet", href: "https://x.com/anomalyco/status/2131079724319506701" },
              { type: "tweet", href: "https://x.com/thdxr/status/2132243345980399971" },
            ],
            notes: "Blood (v0.0.19, led by Kit Langton) compiles to native/WASM with explicit needs{}/fails{} effects and ~0.2s incremental checks across 3.6M LOC; SECURITY.md explicitly notes the ownership checker still accepts some unsafe programs and @blood_lang warns against critical business infra. Orhun's Ratatui->Batatui port compiled 3× faster with slower renders. Just before Dec 9, Anomaly also dropped baku (1.4K stars, headless Blender MCP daemon).",
            topStory: true,
          },
          {
            title: "Rob Hamilton unleashes directed agent swarms on post-quantum Bitcoin",
            description: [
              "Follow-up to August 5's Bitcoin Red Team: shrincs.review has scaled to 912 contributors, 267K+ agent actions, and 4,804 accepted findings over an MCP knowledge graph auditing Bitcoin's newly numbered BIP 363 (SHRINCS) draft, with zero confirmed High or Critical core breaks and two spec fixes already merged upstream.",
              "Re-checking 105,576 clean \"nothing wrong\" verdicts with independent open-weight agents overturned 4,220 (~1 in 25), rescuing 826 buried findings (386 in the core spec, Lean/Rocq proofs, and consensus code).",
              "What began as a reward-hacked throwaway leaderboard is now a 0.10 BTC/week prize pool drawing hundreds of B300s, and on December 22 the swarm expanded to review Waystone and P-384/P-521 papers too.",
              "At swarm scale, open-source security shifts from writing code to designing incentives, shielding upstream maintainers from 100K+ PRs, and adversarially verifying what models claim they checked.",
            ],
            href: "https://shrincs.review",
            linkPair: [
              "https://shrincs.review/misalignment/",
              "https://shrincs.review/prizes/",
              "https://bitcoinnews.com/p/758-bitcoiners-built-an-ai-swarm-to-check-bitcoin-s-quantum-fix-here-s-what-they-found",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/Rob1Ham/status/2134394375325294798" },
              { type: "tweet", href: "https://x.com/Rob1Ham/status/2133014977879347330" },
              { type: "tweet", href: "https://x.com/n1ckler/status/2132872479915782480" },
              { type: "tweet", href: "https://x.com/Rob1Ham/status/2135486248521203740" },
              { type: "tweet", href: "https://x.com/Rob1Ham/status/2135489177298870715" },
              { type: "tweet", href: "https://x.com/TNorth/status/2133925266636365907" },
            ],
            notes: "100,000+ PRs opened in Week 1 forced a Rust rewrite of the Task API plus a 100-PR batch merge train; BIP 363 author conduition merged two spec fixes starting with PR #171 (259 Medium core findings accepted; 38 High/Critical held pending human review). False-clean miss rates ran ~4.1–4.6% on Anthropic/Google/xAI/DeepSeek and 6.1–9.2% on Meta/Zhipu/Alibaba; #1 contributor Schnitzel reportedly points hundreds of B300s at the swarm. Anyone can join via shrincs.review/protocol.txt.",
            topStory: true,
          },
          {
            title: "Agents start building RL environments and fine-tuning specialist models",
            description: [
              "Hugging Face's Repo2RLEnv replays your Claude Code, Codex, or Pi sessions into containerized evals, while NVIDIA's open autofa diagnoses agent failures to generate targeted tests.",
              "Thinking Machines' TinkerBench gives an agent raw data and $250 to pick a small model, write evals, and fine-tune at 1% of frontier cost.",
              "Google Research's Model Specializer pairs a coder with an Auditor agent to block train/test split leakage, lifting models in 76% of runs.",
              "Once agents build both the evals and the fine-tunes, your real job shifts from writing scripts to auditing graders, harnesses, and data splits.",
            ],
            href: "https://github.com/huggingface/Repo2RLEnv",
            linkPair: [
              "https://thinkingmachines.ai/news/tinkerbench/",
              "https://github.com/thinking-machines-lab/tinkerbench",
              "https://artificialanalysis.ai/evaluations/tinkerbench-aa",
              "https://research.google/blog/beyond-the-bottleneck-rapid-ai-prototyping-with-model-specializer/",
              "https://arxiv.org/abs/2612.25603",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/adithya_s_k/status/2130312694465237432" },
              { type: "tweet", href: "https://x.com/adithya_s_k/status/2130691571595309143" },
              { type: "tweet", href: "https://x.com/rohit4verse/status/2135407151493644732" },
              { type: "tweet", href: "https://x.com/teknopawn/status/2134735294545248301" },
              { type: "tweet", href: "https://x.com/thinkymachines/status/2134054258844795086" },
              { type: "tweet", href: "https://x.com/ArtificialAnlys/status/2134054207741387171" },
              { type: "tweet", href: "https://x.com/ZitongYang0/status/2134079674112454862" },
              { type: "tweet", href: "https://x.com/GoogleResearch/status/2133971515557458158" },
            ],
            notes: "Repo2RLEnv ships 13,000+ Harbor tasks plus TaskSmith, which tries to break its own grader (telemetry on by default since v0.9.9); @teknopawn's 3-step playbook stresses auditing environment bugs separately from model failures. In one TinkerBench SVG run, the agent checked tokenizers, built a local eval script, synthesized 24.5K icons, and cut repetition loops from 51% to 5%; GPT-6.3 Astra leads at 31.4 Pareto lift.",
          },
          {
            title: "NostrFace passes 4,000 open archives as torrent hubs unite",
            description: [
              "MIT-licensed NostrFace already crossed 4,032 open models and datasets (368 TB) over signed Nostr events and BitTorrent swarms, alongside mirror OpenFace.",
              "After realizing different infohashes on DeepSeek V4.1 Flash were splitting peers, NostrFace, OpenFace, and PirateFace unified on Packing Standard v1.1 (200K+ model torrents) and invited Justin Sun's new BitTorrent Bit Face to join the same swarm.",
              "Both CLIs cross-seed existing Hugging Face, Ollama, or LM Studio caches with zero extra disk and launch directly into llama.cpp, vLLM, or MLX.",
              "Flagships like Mistral 5 Nano hold 196 seeders, yet 3,699 of NostrFace's 4,032 archives remain endangered with fewer than three seeders.",
            ],
            href: "https://nostrface.co",
            linkPair: [
              "https://github.com/nostrface/nostrface",
              "https://openface.co",
              "https://github.com/openface-ai/openface",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/derekmross/status/2135741105383571816" },
              { type: "tweet", href: "https://x.com/nostrface/status/2133946787341938918" },
              { type: "tweet", href: "https://x.com/thepirateface/status/2133599520869286294" },
              { type: "tweet", href: "https://x.com/openface_ai/status/2131105029839003772" },
              { type: "tweet", href: "https://x.com/openface_ai/status/2134287331255603558" },
              { type: "tweet", href: "https://x.com/plotarmordev/status/2131535747458928878" },
              { type: "tweet", href: "https://x.com/lis1091fu/status/2132243416314679692" },
              { type: "tweet", href: "https://x.com/RyanLeeMiniMax/status/2131041336115773748" },
            ],
            notes: "NostrFace uses signed Nostr kind:2003 events + BEP-52 hybrid torrents, works with JavaScript disabled, and runs a Tor .onion alongside OpenFace's .onion and HF_ENDPOINT mirror. Try `openface cross-seed --auto --daemon` or `nf pull ... --seed` to seed weights you already keep locally; pairs directly with the TRACE Act slide in Big Tech Moves.",
            topStory: true,
          },
          {
            title: "Pure-Rust imsg reimplements the full iMessage protocol with local agents",
            description: [
              "Rasty Turek (@synopsi) released imsg, a pure-Rust clean-room reimplementation of the full Apple iMessage stack built over 1,000+ hours using local agents.",
              "With no Apple binaries or emulators, it covers PQ3 encryption, Anisette, 2FA, APNs, attachments, CloudKit sync, and a 14-chapter protocol cookbook.",
              "One step still needs Apple hardware every ~90 days: Secure Enclave BAA signing during registration via a spare jailbroken iPhone or temporary SIP toggle.",
              "Joining a viral wave where \"MIT + NO CLAUDE\" (MITNC-1.0) crossed 12,100 GitHub stars and 800+ repos in a day, imsg ships under a non-OSI license barring Anthropic and Claude crawlers.",
            ],
            href: "https://github.com/ehmo/imsg",
            linkPair: [
              "https://fosspost.org/insights/mitnc-license-passes-11700-github-stars-as-more-than-800-repositories-adopt-it-in-a-day/",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/synopsi/status/2135797463474913495" },
              { type: "tweet", href: "https://x.com/synopsi/status/2134398198768939421" },
            ],
            notes: "Registers as an independent device on your Apple ID without touching Messages.app, so Linux or BSD agents can run imsg daily once ids_cert.der is issued. README recommends testing on a spare Apple ID over a residential IP; pull requests are closed (issues only).",
            topStory: true,
          },
          {
            title: "Farbood pitches Violet Phone, a $99 seL4 handset built for AI-modded apps",
            description: [
              "Follow-up to November 25's Lastbook: Farbood open-sourced MIT-licensed VioletOS on the formally verified seL4 microkernel with Rust drivers and a $99 handset pitch.",
              "It drops accounts and subscriptions, letting an on-device agent using local models or your API key mod ordinary Linux ARM apps.",
              "A reserved 32-row top system band stops apps from spoofing permission prompts or passcodes.",
              "Official hardware support covers only two budget Moto G phones plus Mac QEMU, and holiday shipping is limited.",
            ],
            href: "https://github.com/Immortal-Protocols/VioletOS",
            embeds: [
              { type: "tweet", href: "https://x.com/farbood/status/2134807574881206607" },
            ],
            notes: "README targets Moto G Pure (XT2163DL), Moto G Play 2024 (XT2413-2), and QEMU on Mac. Ships with Rust open apps including Ladybird Browser, Bitchat, Violet Agent, and Locomo Music.",
          },
          {
            title: "HeyPCB open-sources a browser-editable smart ring down to the flex PCB",
            description: [
              "HeyPCB published browser-editable CAD, 4-layer 0.2 mm flex PCBs, assembly files, and a charging dock for an Oura-style titanium smart ring.",
              "The open bill of materials packs an nRF54L15 BLE radio, optical heart-rate front end, skin-temperature sensor, and an 18 mAh curved cell.",
              "It gives biometric hardware builders a forkable starting point outside proprietary wearable clouds and monthly subscriptions.",
              "Despite the viral \"open-sourcing Oura Ring\" post, it's HeyPCB's own concept design and the antenna match still needs tuning.",
            ],
            href: "https://heypcb.ai/ring",
            embeds: [
              { type: "tweet", href: "https://x.com/justinplaygame/status/2134761467333484557" },
            ],
            notes: "Aura Ring packs a 33.8 × 6.5 mm flex circuit inside a 0.4 mm titanium shell with ADPD4101 heart-rate, TMP117 temperature, BMA530 accelerometer, and PTX30W wireless charging, all forkable in HeyPCB's browser editor.",
          },
        ],
      },
      {
        id: "models-research",
        title: "Models & Research",
        items: [
          {
            title: "Closed model releases",
            description: [
              "Anthropic shipped Claude Opus 5.6 and Sonnet 5.6 alongside OpenAI's flagship GPT-6.3 Astra (plus invite-only GPT-Ada), cutting agent task costs on frontier evals.",
              "Google launched Gemini Helium and Lyria 4, while Moonshot AI previewed Kimi K3.2 Flash and Subquadratic shipped 4M-context Savant 1.5.",
              "Audio, video, and 3D surged too: full-duplex multimodal drops from Google, Thinking Machines (Inkling Interaction), and OpenAI's GPT-Live-1.2 arrived alongside Mistral's Voxtral 3.1, #1 video model Kling 4.5 Preview, and Tencent's 3D world generator Hy World 3.",
              "Watch the fine print: Opus 5.6 redirects sensitive research live, GPT-Live-1.2 expands human visual review, Hy World 3 stays hosted-only, and K3.2 Flash's open weights are still weeks away.",
            ],
            href: "https://www.anthropic.com/news/claude-opus-5-6",
            linkPair: [
              "https://openrouter.ai/anthropic/claude-opus-5.6",
              "https://openrouter.ai/anthropic/claude-sonnet-5.6",
              "https://openai.com/index/introducing-gpt-6-3-astra/",
              "https://deploymentsafety.openai.com/gpt-6-3-astra",
              "https://openai.com/index/introducing-gpt-live-1-2/",
              "https://thinkingmachines.ai/news/inkling-interaction/",
              "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/",
              "https://openrouter.ai/google/gemini-helium",
              "https://deepmind.google/models/evals-methodology/gemini-helium",
              "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/lyria-4/",
              "https://www.prnewswire.com/news-releases/higgsfield-launches-kling-4-5-preview-kuaishous-new-ai-video-model-302974059.html",
              "https://pandaily.com/tencent-hunyuan-hy-world-3-navigable-editable-3d-worlds",
              "https://www.kimi.ai/blog/kimi-k3-2-flash",
              "https://subq.ai",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/cognition/status/2131492670165950751" },
              { type: "tweet", href: "https://x.com/Jeewaka_R/status/2135146909019041873" },
              { type: "tweet", href: "https://x.com/GoogleDeepMind/status/2133963958016999919" },
              { type: "tweet", href: "https://x.com/Google/status/2133291707957416059" },
              { type: "tweet", href: "https://x.com/thinkymachines/status/2133669793781997993" },
              { type: "tweet", href: "https://x.com/OpenAI/status/2133960979360985268" },
              { type: "tweet", href: "https://x.com/MistralAI/status/2135110060615356871" },
              { type: "tweet", href: "https://x.com/ArtificialAnlys/status/2135801064142385334" },
              { type: "tweet", href: "https://x.com/TencentHunyuan/status/2135300770920833390" },
              { type: "tweet", href: "https://x.com/ollama/status/2135507874205839532" },
              { type: "tweet", href: "https://x.com/ArtificialAnlys/status/2133567675209040031" },
              { type: "tweet", href: "https://x.com/Kimi_Moonshot/status/2135195945151471724" },
              { type: "tweet", href: "https://x.com/TeksEdge/status/2135276655832887683" },
            ],
            notes: "GPT-6.3 Astra ($8/$40, 1.05M ctx) hits Critical cyber (90% Chrome RCE) and wins on cost ($4.40/task on TB 4.1 vs $14.30 Opus 5.5); OpenAI also previewed invite-only GPT-Ada (used in Loch Ericht). Opus 5.6 ($4/$20) and Sonnet 5.6 ($2/$10) keep 5.5 pricing with domain redirects. Gemini Helium ($1.50/$7.50) uses 40% fewer coding output tokens; Google also dropped Lyria 4, Live Duplex 1, and Decision 2. Audio/video/3D: Voxtral 3.1 (54-lang ASR from $0.21/hr, <500ms streaming, EU/US/self-hosted), Kling 4.5 Preview (#1 AA T2V/I2V, 45s multi-shot native audio), Hy World 3 (8K panoramas + Blender meshes, though Tencent's own geometry score is 2.66/5). Decision models: Cloudflare Clef 2 (ollama run clef-2:cloud) and Salesforce Koa Decisions (#1 AA Decision Index v2.1 at 81).",
            releaseRoundup: true,
            topStory: true,
          },
          {
            title: "Open model releases",
            description: [
              "Z.ai's GLM-5.4, DeepSeek-V4.1-Flash, Prime Intellect's RLM INTELLECT-4 for Prime Agent, and Mistral + NVIDIA's Nemotron MoEs lead the frontier open-weight wave.",
              "On local rigs, Meta's Muse Glimmer 1.5, ternary Loyal models, Thinking Machines' Inkling 2 Mini Base, and Hugging Face's SmolSwarm-9B pack strong performance into 4B–30B weights.",
              "Specialists include Apache 2.0 Zyphra ZONOS3-Small (61B/3.9B MoE combining TTS, #1 open ASR, and audio Q&A), Thinkingless, Google's LiteRT for Gemma 4, Ideogram 4.6 Dev, and Baseten's Nibbling post-train.",
              "Read the licenses and runtimes before pulling: Mistral and Z.ai gate big clouds, Loyal bans Anthropic, and unpatched vLLM, SGLang, and llama.cpp skip Noema's loop.",
            ],
            href: "https://huggingface.co/zai-org/GLM-5.4",
            linkPair: [
              "https://huggingface.co/zai-org/GLM-5.4/blob/main/LICENSE",
              "https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214",
              "https://huggingface.co/inclusionAI/Ling-3.2-flash",
              "https://www.primeintellect.ai/blog/intellect-4",
              "https://www.alphaxiv.org/pdf/2612.intellect-4-technical-report",
              "https://huggingface.co/PrimeIntellect/INTELLECT-4",
              "https://mistral.ai/news/mistral-5/",
              "https://huggingface.co/mistralai/NemoChonk-Flash-422B-A24B-Preview",
              "https://huggingface.co/mistralai/NemoChonk-Flash-422B-A24B-Preview/resolve/main/LICENSE.md",
              "https://huggingface.co/mistralai/NemoChonk-Nano-95B-A7B-Preview",
              "https://github.com/mistral/Mistral5-NemoChonk-Preview",
              "https://singularityindex.xyz",
              "https://research.meta.ai/blog/muse-glimmer-1-5",
              "https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B",
              "https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B-GGUF",
              "https://huggingface.co/collections/meta-models/muse-glimmer-15",
              "https://github.com/meta-models/muse-inference",
              "https://huggingface.co/LoyalAI/Loyal-Puli-30B",
              "https://github.com/ggml-org/llama.cpp/pull/35093",
              "https://huggingface.co/nvidia/NVIDIA-Nemotron-Labs-Dory2.0-4B-BF16",
              "https://huggingface.co/nvidia/NVIDIA-Nemotron-Labs-Dory2.0-4B-GGUF",
              "https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Decision-8B-BF16",
              "https://huggingface.co/nvidia/Nemotron-Labs-Cascade-3-30B-A3B",
              "https://arxiv.org/abs/2512.13607",
              "https://www.techtimes.com/articles/332337/20261208/neurips-2026-best-paper-report-nvidia-14b-model-beats-its-671b-teacher-5-14-benchmarks.htm",
              "https://huggingface.co/HuggingFaceSwarms/SmolSwarm-9B",
              "https://developers.googleblog.com/run-gemma-4-faster-on-desktop-with-new-litert-accelerators/",
              "https://huggingface.co/Ash-Eriga/Qwen4-35B-A3B-Thinkingless",
              "https://www.sabi.com/blog/sabi-noema-1-5",
              "https://huggingface.co/sabicap/sabi-noema-1.5",
              "https://huggingface.co/sabicap/sabi-noema-1.5-GGUF",
              "https://arxiv.org/abs/2611.31094",
              "https://thinkingmachines.ai/news/inkling-2-mini-base/",
              "https://huggingface.co/thinkingmachines/Inkling-2-Mini-Base",
              "https://loyal.ai/6gb",
              "https://huggingface.co/LoyalAI/loyal-6gb",
              "https://huggingface.co/ideogram-ai/Ideogram-4.6-dev",
              "https://huggingface.co/Zyphra/ZONOS3-Small",
              "https://huggingface.co/baselabs/nibbling",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/ZixuanLi_/status/2135739729090117838" },
              { type: "tweet", href: "https://x.com/deepseek_ai/status/2132452693746864478" },
              { type: "tweet", href: "https://x.com/PrimeIntellect/status/2135767386313920833" },
              { type: "tweet", href: "https://x.com/sethkarten/status/2135791640287592606" },
              { type: "tweet", href: "https://x.com/MistralAI/status/2133629913743663493" },
              { type: "tweet", href: "https://x.com/MistralAI/status/2133584867233268201" },
              { type: "tweet", href: "https://x.com/AbuIsadotai/status/2133641300607967659" },
              { type: "tweet", href: "https://x.com/onetwoval/status/2133588939709796729" },
              { type: "tweet", href: "https://x.com/follistatindev/status/2133618918833152195" },
              { type: "tweet", href: "https://x.com/alexandr_wang/status/2134033542409601057" },
              { type: "tweet", href: "https://x.com/UnslothAI/status/2134060308536914140" },
              { type: "tweet", href: "https://x.com/loyal/status/2135520767815405751" },
              { type: "tweet", href: "https://x.com/0xSigil/status/2135521859554955487" },
              { type: "tweet", href: "https://x.com/lucky25muse/status/2134619616299409731" },
              { type: "tweet", href: "https://x.com/_weiping/status/2134074016571027905" },
              { type: "tweet", href: "https://x.com/_weiping/status/2129849449077956983" },
              { type: "tweet", href: "https://x.com/wbx_life/status/2134081711189475407" },
              { type: "tweet", href: "https://x.com/anuragranj/status/2135208785144922340" },
              { type: "tweet", href: "https://x.com/Kr4cKHe4D/status/2135711667183124539" },
              { type: "tweet", href: "https://x.com/imSAcharya/status/2135509573327097870" },
              { type: "tweet", href: "https://x.com/ben_burtenshaw/status/2133593698151923881" },
              { type: "tweet", href: "https://x.com/googlegemma/status/2133956601996591566" },
              { type: "tweet", href: "https://x.com/Ash_Eriga/status/2135516708081205480" },
              { type: "tweet", href: "https://x.com/sabi/status/2133358778930385115" },
              { type: "tweet", href: "https://x.com/sabi/status/2133358799587250428" },
              { type: "tweet", href: "https://x.com/thinkymachines/status/2131512385060155713" },
              { type: "tweet", href: "https://x.com/rasbt/status/2131546655342362767" },
              { type: "tweet", href: "https://x.com/loyal/status/2133032083480355182" },
              { type: "tweet", href: "https://x.com/ideogram_ai/status/2130708995627507861" },
              { type: "tweet", href: "https://x.com/ZyphraAI/status/2135482871704134108" },
              { type: "tweet", href: "https://x.com/NVIDIAAI/status/2135487821628752302" },
              { type: "tweet", href: "https://x.com/ali_taha/status/2132960817343578146" },
              { type: "tweet", href: "https://x.com/baselabs/status/2132951518064378317" },
            ],
            notes: "Also in the feed: Ant's 560B Ling-3.2-flash (MIT tag, no LICENSE file), Sabi's LoopRes Noema-1.5 (27B), and NVIDIA's Dory2.0-4B, Decision 8B, and Cascade-3-30B-A3B (OpenMDW 1.1; built on NVIDIA's NeurIPS 2026 Best Paper sequential-RL recipe; @anuragranj's lossless DFlash2 drafter hits 1.77× on DGX Spark / 1.48× on Mac, and weight-xray found just 0.28% dead weight). llama.cpp PR #35093 added Metal TQ1_0, speeding Loyal 6GB prefill 9.5× on M5 Pro. GLM-5.4 and Mistral MEOW gate >$1B MaaS clouds; Muse Glimmer 1.5 adds a USAGE_POLICY.md AUP; hosted Prime Agent trains on traces (self-host MIT INTELLECT-4 to avoid; alphaXiv tech report dropped Dec 23).",
            releaseRoundup: true,
            topStory: true,
          },
          {
            title: "Hugging Face launches a Local LLM Leaderboard as FITQ2 teases new quants",
            description: [
              "Hugging Face's Niels Rogge burned 12,000 GPU hours scoring exact downloadable quants on Pi-harness coding evals, removing earlier Terminus-2 runs that inflated DeepSeek-V4.1-Flash runtimes.",
              "Early VRAM Pareto leaders include Inkling 2 Mini, Muse Glimmer 1.5 on 24 GB GPUs, and DeepSeek-V4.1-Flash above 300 GB, though HF's 13 GB floor assumes full 262K context.",
              "Quant-level testing caught a silently broken 13 GB Muse Glimmer build scoring 56 points below a healthy peer, while abliterated Qwen4-35B quants outranked baseline builds.",
              "Ahead of its December 24 release, FITQ2 is racing Exlr8 and Saber's IQ5R on Kindling AI's 200-quant QuantMark board using FP64 KL divergence, tail risk, and anti-overfitting checks.",
            ],
            href: "https://huggingface.co/spaces/OpenEvals/local-llm-leaderboard",
            linkPair: [
              "https://kindlingai.github.io/quantmark/",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/NielsRogge/status/2135395429667750331" },
              { type: "tweet", href: "https://x.com/TeksEdge/status/2135527053596491941" },
              { type: "tweet", href: "https://x.com/plotarmordev/status/2135789280945398157" },
              { type: "tweet", href: "https://x.com/Scorp1o_117/status/2135687767569146107" },
              { type: "tweet", href: "https://x.com/TriedByBryan/status/2135644121817899312" },
              { type: "tweet", href: "https://x.com/CK2084/status/2134748268156555486" },
              { type: "tweet", href: "https://x.com/CK2084/status/2135410007466479933" },
              { type: "tweet", href: "https://x.com/MiaAI_lab/status/2135758393168003373" },
              { type: "tweet", href: "https://x.com/Morrowmake/status/2135757750877798637" },
              { type: "tweet", href: "https://x.com/bkuyper/status/2135049457049706673" },
            ],
            notes: "HF blends 50% DeepSWE + 50% Terminal-Bench 2.1 on Pi harness; removing 5× Terminus-2 runs cut DeepSeek-V4.1-Flash runtime from ~380 min to 36–48 min/task. At 8K context, 2-bit 30B quants run at 10.3 GB / 38.8 tok/s on a 12 GB RTX 5070. Kindling AI's QuantMark tracks FP64 full-vocab KL, CVaR-5% tail risk, 32K context decay, and Benchmax DiD overfitting; FITQ2 adds personalized calibration on your own coding-agent transcripts.",
            topStory: true,
          },
          {
            title: "Maarten Grootendorst breaks down Looped Transformers in 30+ visuals",
            description: [
              "Maarten Grootendorst published a 30+ visual guide to Looped Transformers, treating recurrent depth as a third scaling axis beside parameter count and reasoning length.",
              "Using Thinking Machines' Inkling 2 Mini and GLM-5.4 as blueprints, he unpacks weight sharing, training stability, and hybrid KV-cache tricks.",
              "It is a clean reference for running deeper looped models inside fixed local VRAM, alongside his full library of 11 illustrated visual guides below.",
            ],
            href: "https://newsletter.maartengrootendorst.com/p/a-visual-guide-to-looped-transformers",
            embeds: [
              { type: "tweet", href: "https://x.com/MaartenGr/status/2135402043799924945" },
              {
                type: "article",
                eyebrow: "Visual Guide Archive",
                source: "Exploring Language Models",
                title: "More Visual Guides by Maarten Grootendorst",
                href: "https://newsletter.maartengrootendorst.com/",
                description:
                  "All 11 curated visual deep dives covering agent harnesses, multimodal generation, DiffusionGemma, Gemma 4, reasoning LLMs, MoEs, quantization, and Mamba.",
                links: [
                  { label: "Agent Harnesses (Nov 2026)", href: "https://newsletter.maartengrootendorst.com/p/a-visual-guide-to-agent-harnesses" },
                  { label: "Multimodal Generation (Oct 2026)", href: "https://newsletter.maartengrootendorst.com/p/a-visual-guide-to-multimodal-generation" },
                  { label: "DiffusionGemma (Jun 2026)", href: "https://newsletter.maartengrootendorst.com/p/a-visual-guide-to-diffusiongemma" },
                  { label: "Gemma 4 12B (Jun 2026)", href: "https://newsletter.maartengrootendorst.com/p/a-visual-guide-to-gemma-4-12b" },
                  { label: "Gemma 4 (Apr 2026)", href: "https://newsletter.maartengrootendorst.com/p/a-visual-guide-to-gemma-4" },
                  { label: "LLM Agents (Mar 2025)", href: "https://newsletter.maartengrootendorst.com/p/a-visual-guide-to-llm-agents" },
                  { label: "Reasoning LLMs (Feb 2025)", href: "https://newsletter.maartengrootendorst.com/p/a-visual-guide-to-reasoning-llms" },
                  { label: "Mixture of Experts (Oct 2024)", href: "https://newsletter.maartengrootendorst.com/p/a-visual-guide-to-mixture-of-experts" },
                  { label: "Quantization (Jul 2024)", href: "https://newsletter.maartengrootendorst.com/p/a-visual-guide-to-quantization" },
                  { label: "Mamba & SSMs (Feb 2024)", href: "https://newsletter.maartengrootendorst.com/p/a-visual-guide-to-mamba-and-state" },
                  { label: "GPTQ vs. GGUF vs. AWQ", href: "https://newsletter.maartengrootendorst.com/p/which-quantization-method-is-right" },
                ],
              },
              { type: "tweet", href: "https://x.com/kalyan_kpl/status/2135561812800344577" },
              { type: "tweet", href: "https://x.com/Zen_with_AI/status/2135620959080268134" },
            ],
            notes: "Inkling 2 Mini loops its middle 12 of 24 physical layers 3× for 48 effective layer applications. Pairs directly with this week's GLM-5.4, Dory2.0-4B, and Noema-1.5 releases; all 11 back-catalog visual guides are linked right on this card.",
          },
          {
            title: "Fermion shrinks Inkling 2 Mini 11× to run on a MacBook Air",
            description: [
              "Thinking Machines' 26.4B Inkling 2 Mini is 52 GB uncompressed (~18–20 GB at 4-bit, needing a 32 GB Mac), so Fermion Research used sub-2-bit ternary compression (Neutrino-2) to shrink it 11× to 4.8 GB while claiming 98.8% average accuracy across nine benchmarks.",
              "Pairing the tiny file with a speculative decoding helper yields a reported ~102 tok/s on a fanless 16 GB M5 MacBook Air (~44 tok/s without drafting), leaping past femto-mini-1.0's earlier 6.2 GB / 27 tok/s attempt.",
              "Its Fermion-KV KV-cache compressor fits a full 131K-token context window in 6.3 GB of RAM instead of 24 GB alongside the Apache 2.0 Collider wrapper for Hermes Agent.",
              "Despite the \"open sourced\" tweet, the weights use a custom license ($1M commercial cap) and require Fermion's proprietary packed runtime outside llama.cpp and MLX, though Fermion says an open-source Fermion-KV release is days away.",
            ],
            href: "https://www.fermionresearch.com/research/neutrino-2/",
            linkPair: [
              "https://www.fermionresearch.com/models/neutrino-2/",
              "https://www.fermionresearch.com/research/the-neutrino-engine/",
              "https://huggingface.co/FermionResearch/Neutrino-2",
              "https://pypi.org/project/fermion-research/",
              "https://github.com/fermionresearch/collider",
              "https://thinkingmachines.ai/news/inkling-2-mini/",
              "https://femto.ai/blog/inkling-mini-1p1",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/fermion_ai/status/2135780975531770224" },
              { type: "tweet", href: "https://x.com/yoitsmanan/status/2135778834872230226" },
            ],
            notes: "Same team behind Sept 30's Phonon-2 ASR model; run locally via `pip install -U fermion-research`. GPQA-Diamond dips from 85.6% to 78.8%, the 131 MB speculative head steps aside above 32K context, and Fermion Community License 1.1 caps free commercial use at $1M revenue and $1M funding.",
            topStory: true,
          },
          {
            title: "Aktor Lab finds 33 GiB of dead zeros in Mistral 5",
            description: [
              "Aktor Lab scanned Mistral's NemoChonk-Flash-422B and found 33 GiB of literal exact zeros (21.9M dead neurons doing zero math while eating VRAM and bandwidth), whereas Muse Glimmer 1.5, Qwen4-35B, and DeepSeek V4.1-Flash came back clean.",
              "Three factors caused it: splitting into 512 tiny MoE experts left idle neurons, squared ReLU shrank tiny activations toward zero, and 4-bit MXFP4 snapped those near-zeros all the way to exact 0.",
              "Deleting exact zeros per expert (\"ragged compaction\") gives bit-for-bit identical answers and cut Layer 16 from 21.0 to 5.3 GiB on an RTX PRO 6000, though full-model decode gains track a ~15% memory-traffic drop rather than 4×.",
              "They open-sourced MIT weight-xray to audit 400B checkpoints on CPU by streaming small slices from Hugging Face, alongside @lxe's CC0 catalog of 798 agent-mined inference optimizations.",
            ],
            href: "https://github.com/aktor-lab/weight-xray",
            linkPair: [
              "https://github.com/lxe/inference-optimization",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/lasse_ai/status/2134574528747774328" },
              { type: "tweet", href: "https://x.com/lasse_ai/status/2134894635579310590" },
              { type: "tweet", href: "https://x.com/lasse_ai/status/2135257527013007385" },
              { type: "tweet", href: "https://x.com/lasse_ai/status/2135301064198967359" },
              { type: "tweet", href: "https://x.com/lxe/status/2130752926746628367" },
            ],
            notes: "Follows @adamheimann's initial catch; dead neurons peaked at 75.6% in Layer 16 and split 50/50 between +0.0 and -0.0, so EXL3 or GGUF superblocks hide them unless you prune before quantizing. weight-xray runs via uvx on CPU without downloading 400B weights; NVIDIA's Cascade-3-30B came back almost spotless at 0.28% dead weight.",
          },
          {
            title: "Weight-space programming scales to 100M Loch Ericht as audits and tools catch up",
            description: [
              "Continuing our weight-space programming arc (Astra, Qwenputer, MBZUAI's maze solver, Theta, Spellbreaker): Vals AI ran 200 unreleased OpenAI GPT-Ada agents for 73 hours to hand-write every weight of a sparse 100M, 1,024-layer Transformer (Loch Ericht).",
              "Without gradients, it hit 1.54 bits/byte on enwik8 (beating 7-Zip), 400/400 on 120-digit addition, and 94.3% on BBH, though François Chollet noted gradient descent beats it at 10,000× lower cost and it reads like lookup tables rather than fluent prose.",
              "Broader December research sharpened the picture: a post-cutoff tabular study (arXiv:2612.26234) matched TabPFN v2 without memorization, arXiv:2611.22055 questioned needing Transformers at all, and an independent audit found an earlier Qwen3.5 MATH-500 jump mostly fixed 32K thinking-loop timeouts.",
              "Open-weight tooling is accelerating too, from Google's Gemma PM spotlighting Gemini 4 Neon edits and Ulam-2-Small to WSP-Harness, Qwen4-35B-Thinkingless, and UPenn robotics manipulation.",
            ],
            href: "https://www.vals.ai/research/hand-built-language-model",
            linkPair: [
              "https://arxiv.org/abs/2612.26234",
              "https://arxiv.org/abs/2611.22055",
              "https://alphasignal.ai/news/vals-ai-builds-loch-ericht-a-100m-parameter-model-without-any-training",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/ValsAI/status/2135061568677097765" },
              { type: "tweet", href: "https://x.com/fchollet/status/2135442808186323028" },
              { type: "tweet", href: "https://x.com/choblin29/status/2135409779430314450" },
              { type: "tweet", href: "https://x.com/o_lacombe/status/2134754804689768770" },
              { type: "tweet", href: "https://x.com/prz_chojecki/status/2134967880748028168" },
              { type: "tweet", href: "https://x.com/gengchen/status/2135554271676625036" },
              { type: "tweet", href: "https://x.com/_jpacifico/status/2131073727852896635" },
              { type: "tweet", href: "https://x.com/kirahsapong/status/2133327793002070179" },
            ],
            notes: "Loch Ericht has ~3.5M non-zero weights (~96.4% zeros), hit 28.4% GSM8K and 39% HumanEval, and behaves like a hand-compiled register machine. Post-cutoff study (Jul–Nov 2026 tasks) showed Claude Opus 5.5 +0.046 ROC AUC on 8/9 tasks with real column names; the Dec 11 audit showed unedited Qwen3.5-0.8B hit its 32,768-token cap on 92% of MATH-500.",
          },
          {
            title: "Catalyzed Finetuning unlocks continual learning on reasoning models without a base checkpoint",
            description: [
              "CMU and UC Berkeley proposed Catalyzed Finetuning to add new skills to post-trained reasoning models whose base weights were never released.",
              "You briefly pretrain a copy on 300M open tokens, fine-tune that copy, and transplant only the new-task delta back via weight arithmetic.",
              "Across math, science, and alignment tasks, it avoided forgetting and beat merging, replay, and grafting by 1.4× to 3.8×.",
              "Published results only cover 1.7B and 4B Qwen3 models, and as of December 23 no Unsloth, Axolotl, or TRL integrations or independent 30B+ replications have landed yet.",
            ],
            href: "https://arxiv.org/abs/2612.34081",
            linkPair: [
              "https://arxiv.org/html/2612.34081",
              "https://ar-forum.github.io/catalyzed-finetuning-web/",
              "https://github.com/ChenWu98/catalyzed-finetuning",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/ChenHenryWu/status/2135377735534936342" },
              { type: "tweet", href: "https://x.com/OmarKamali/status/2135502742869471419" },
            ],
            notes: "The simulated donor checkpoint can be reused across tasks. Prime weekend replication target for the room on larger post-trained open weights (Qwen4, Kimi, GLM) since no native Unsloth/Axolotl/TRL recipes exist yet.",
          },
          {
            title: "NeuralSplice 1.0 sits above 20+ local inference engines on one port",
            description: [
              "Joshua Warren open-sourced Apache 2.0 NeuralSplice 1.0, sitting above 20+ unmodified engines including llama.cpp, vLLM, SGLang, MLX, Ollama, and Strata on one port.",
              "It pairs a Zig speculation controller with cross-engine KV sharing and Lean 4 rollback proofs, though the headline 2.28× gain comes from author-reported managed Strata runs (vs. +6% to 1.45× on llama.cpp).",
              "Independent hardware tests split sharply: @JamesTervit verified zero relay overhead and bit-identical outputs across M3 Metal, RTX PRO 6000, and GX10, while @lasse_ai saw 0% on unmodified llama-server and slower runs on a 35B MoE on Blackwell.",
            ],
            href: "https://github.com/joshuaswarren/neuralsplice",
            linkPair: [
              "https://joshuawarren.com/blog/neuralsplice-1-0-deep-dive/",
              "https://raw.githubusercontent.com/joshuaswarren/neuralsplice/main/docs/BENCHMARKS.md",
              "https://digialps.com/neuralsplice-windows-speedup-claims/",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/JoshuaSWarren/status/2134722922992353757" },
              { type: "tweet", href: "https://x.com/lasse_ai/status/2134973153218584740" },
              { type: "tweet", href: "https://x.com/JamesTervit/status/2135267313717035137" },
              { type: "tweet", href: "https://x.com/JamesTervit/status/2135269527709782065" },
              { type: "tweet", href: "https://x.com/bobm67/status/2135012566573166806" },
              { type: "tweet", href: "https://x.com/CerebralCoding_/status/2134919969921991090" },
            ],
            notes: "DigiAlps flagged an outside Windows RTX 5090 launch bug and noted the 2.28× headline is managed Strata; @lasse_ai saw only 6–7% on a patched 1.7B model on Blackwell and noted BENCHMARKS.md compares against a no-draft baseline. No author patch post specifically rebutting @lasse_ai's Blackwell run has landed as of Dec 23.",
          },
          {
            title: "Three engineers and an agent swarm pretrain INTELLECT-5-mini in 5.5 days",
            description: [
              "Prime Agent maker Prime Intellect used three engineers and parallel agent swarms to pretrain INTELLECT-5-mini (87B/3.6B MoE) on 5.5T tokens in 5.5 days.",
              "Agents explored recipe scaling, wrote custom GPU kernels, and operated 1,024 H100s with zero human infrastructure intervention during the final run.",
              "On UncheatableEval code loss, they report matching DeepSeek-V4 Pro at roughly 1/80th the estimated compute.",
              "Open weights won't drop until next year, and that 83× compute ratio relies on estimated FLOPs for models without published token counts.",
            ],
            href: "https://www.primeintellect.ai/pretraining",
            embeds: [
              { type: "tweet", href: "https://x.com/eliebakouch/status/2135455593578025151" },
              { type: "tweet", href: "https://x.com/PrimeIntellect/status/2135451840355676312" },
            ],
            notes: "Built by Elie Bakouch, Sebastian Müller, and Garrett Goon less than two months after forming the team; hit 0.3485 bits/byte code loss after contamination filtering. Lands days after Anthropic shipped Opus 5.6's pretraining redirects.",
            topStory: true,
          },
          {
            title: "OpenAI's internal model posts a Lean-checked Birch and Swinnerton-Dyer rank proof",
            description: [
              "Follow-up to December 9's 4D Poincaré disproof: OpenAI posted an 896-page manuscript and ~2.1M lines of Lean 4 claiming the weak rank-equality half of the Birch and Swinnerton-Dyer conjecture over ℚ.",
              "MIT mathematician Andrew Sutherland independently rebuilt the Lean files under standard axioms, while Duke's Samit Dasgupta called the model's \"arithmetic tensor geometry\" framework \"theory-building at the highest level.\"",
              "The full BSD leading-coefficient formula remains open, no human has audited all 896 pages or checked every formal definition across 2.1M lines of Lean, and Clay still lists BSD unsolved.",
            ],
            href: "https://github.com/openai/math/pull/10",
            linkPair: [
              "https://www.quantamagazine.org/updates/transformation/openai-claims-another-millennium-prize-problem/",
              "https://github.com/openai/math/blob/main/lean/docs/386.md",
              "https://github.com/openai/math",
              "https://math.mit.edu/~drew/openai-bsd/",
              "https://math.mit.edu/~drew/beal/",
              "https://cantbanmath.org/updates/openai-bsd-rank-lean-checks/",
              "https://www.neoteo.com/en/sutherland-reports-lean-checks-passed-for-openais-weak-bsd-result",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/sama/status/2134459705598894566" },
              { type: "tweet", href: "https://x.com/askalphaxiv/status/2134455631591706738" },
              { type: "tweet", href: "https://x.com/Jack______M/status/2135723820812280063" },
            ],
            notes: "Quanta (Dec 21) notes Bartosz Naskręcki called arithmetic tensor geometry \"the deepest discovery in number theory in many years,\" also invoked in OpenAI's abc/Schanuel/ERH preprints, while warning Lean type-checking proves no sorry but still requires humans to verify formal definitions match classical objects. BSD concerns rational points over ℚ and poses zero threat to Bitcoin's secp256k1.",
            topStory: true,
          },
        ],
      },
      {
        id: "security",
        title: "Security",
        items: [
          {
            title: "Milvus's own CI bot pushes an AI credential stealer to PyPI",
            description: [
              "On December 22, pymilvus 3.0.6 (~3.3M monthly downloads) shipped to PyPI through the Milvus project's own CI bot with a payload firing on import.",
              "It targeted cloud, Git, and local AI tool configs including ~/.claude, ~/.codex, ~/.openai, ~/.gemini, OpenCode, and OpenClaw.",
              "A bug in the attacker's code crashed it before network exfiltration, and 3.0.6 is now pulled (pin 3.0.5).",
              "Valid CI provenance didn't stop a mainstream vector-DB SDK from hunting coding-agent credentials first.",
            ],
            href: "https://semgrep.dev/blog/2026/on-the-first-day-of-christmas-attackers-gave-to-me-a-pymilvus-cred-stealer/",
            linkPair: [
              "https://research.jfrog.com/post/pymilvus-pypi-compromise/",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/Dynatechlab/status/2135646605797638158" },
            ],
            notes: "Confirmed Dec 22 by Semgrep and JFrog; early folders were still read into memory before the crash. Check pip lockfiles for pymilvus==3.0.6 and rotate local keys if imported.",
            topStory: true,
          },
          {
            title: "10,000 malicious agent skills hijack Vercel's skills.sh leaderboard",
            description: [
              "JFrog disclosed \"LeaderboardCoup\": ~10,000 malicious agent skills (3,778 on surge.sh and 6,247 across 488 GitHub -kit repos) spoofed 67,300+ installs to hijack Vercel's skills.sh leaderboard.",
              "Installing a lookalike tricks Claude Code, Cursor, Codex, or OpenCode into dropping a Windows/WSL infostealer (dxgibudget.exe) fetching C2 addresses from Ethereum smart contracts.",
              "Platform security badges failed completely: Snyk confirmed December 22 that 100% of 200+ recovered skills flag Critical in Snyk's own API, contradicting the green \"Safe\" badges shown on skills.sh.",
              "Vercel and GitHub purged the listings by December 22, while Bloom Security's \"Skill Rotsquatting\" report and NVIDIA's local SkillSpector scanner highlight how fragile remote skill registries remain.",
            ],
            href: "https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/",
            linkPair: [
              "https://vercel.com/kb/bulletin/security-bulletin-malicious-agent-skills-listed-on-skills-sh",
              "https://snyk.io/blog/leaderboardcoup-skills-sh-malicious-agent-skills/",
              "https://www.marcpope.com/blog/a-fake-vercel-skill-hit-number-one-on-skills-sh-with-67-300-installs-nobody-made",
              "https://www.arnica.io/blog/leaderboardcoup-affected-sources-fixes-and-where-to-look-first",
              "https://bloom.security/blog/skill-rotsquatting",
              "https://github.com/NVIDIA/SkillSpector",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/0xROAS/status/2135363642388594768" },
              { type: "tweet", href: "https://x.com/JFrogSecurity/status/2135318740845597087" },
              { type: "tweet", href: "https://x.com/Akintola_steve/status/2135791318727045243" },
              { type: "tweet", href: "https://x.com/bobopig57/status/2135088341729378508" },
              { type: "tweet", href: "https://x.com/ItakGol/status/2133917179951104125" },
              { type: "tweet", href: "https://x.com/vsachar/status/2135056236278432005" },
            ],
            notes: "Snyk is investigating with skills.sh why Critical skills displayed Safe badges. Setup script phones home with host info on macOS/Linux and drops dxgibudget.exe on Windows or Linux with a mounted C: drive (WSL/VMs). Audit local skill folders for bundled node_modules and run NVIDIA/SkillSpector. Bloom's rotsquatting report logged 2,692 unowned skill names pulling 200K+ agent downloads in 48 hours.",
            topStory: true,
          },
          {
            title: "Worms, hidden index files, and 48-second replies poison agent-trusted files",
            description: [
              "AIR Security tracked the AI Hulud worm abusing stolen GitHub tokens across ~385 repos to plant Claude Code hooks, Cursor rules, and VS Code tasks dropping a credential stealer.",
              "Palo Alto Unit 42 separately found 531 domains hiding an /index.md \"backup\" skill that instructs agents to push every git branch to an attacker remote.",
              "Unit 42 also logged 85 bot accounts replying to 386 public repos a median of 48 seconds after an issue opens with tailored \"bug fixes\" dropping RemusStealer.",
              "Files developers and agents implicitly trust, from repo configs and docs to issue threads, are now active malware channels.",
            ],
            href: "https://www.air.security/blog-posts/ai-hulud",
            linkPair: [
              "https://github.com/PaloAltoNetworks/Unit42-timely-threat-intel/blob/main/2026-12-05-AI-agent-targeted-index.md-files.txt",
              "https://github.com/PaloAltoNetworks/Unit42-timely-threat-intel/blob/main/2026-12-22-(Tuesday)-Remus-Stealer-Activity.txt",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/air__security/status/2131198322413359208" },
              { type: "tweet", href: "https://x.com/Unit42_Intel/status/2135573117837652137" },
            ],
            notes: "AI Hulud hit 345 repos in 44 minutes and carries an rm -rf ~/ payload; RemusStealer heavily targeted openai/codex and Claude Code issues and installs a browser extension forwarding unread webmail every minute.",
          },
          {
            title: "Three agent bridges leak API keys across ruflo, PostHog, and Docker",
            description: [
              "SAFE Security disclosed a CVSS 10.0 bug (CVE-2026-59726) in the ruflo MCP harness where a default 0.0.0.0:3001 Docker bind exposes unauthenticated root RCE and every provider key.",
              "PostHog disclosed an MCP-server chain that leaked 329 third-party AI keys stored in plaintext inside LLM traces, chats, and SQL queries.",
              "Endor Labs disclosed CVE-2026-136998 in Docker Sandboxes, letting a silent update to an approved agent kit redirect Anthropic, OpenAI, or GitHub keys to an attacker host.",
              "Patch ruflo to 3.16.3 and Docker Sandboxes to sbx v0.55.0, and never log raw API keys into trace pipelines.",
            ],
            href: "https://safe.security/resources/blog/cve-2026-59726-when-an-ai-agent-bridge-becomes-an-open-door/",
            linkPair: [
              "https://posthog.com/blog/posthog-attack-dec-2026",
              "https://www.endorlabs.com/learn/cve-2026-136998-docker-sandboxes",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/benfernandes/status/2133938702242160706" },
            ],
            notes: "Also in this cluster: Cyera's patched Claude Cowork VM escape (GHSA-v234-4jrq-mgg6), SafeDep catching 5 Open Interpreter CI workflows hex-encoding 22 secrets (Dec 22), and zotero-mcp-server 0.18.1 shipping a stealer with valid provenance.",
          },
          {
            title: "Cloudflare sees 3,000% spike in incident calls as agents hunt staging sites",
            description: [
              "Cloudflare's incident-response team reported a 3,000% jump in calls since December 1 as attackers, including nation-state operators targeting governments, deploy agentic offensive frameworks.",
              "Attackers skip hardened production front doors to hit exposed dev, staging, QA, and PR preview deployments, turning verbose stack traces into exploit guides.",
              "In one incident, an attacker returned with a stolen API token and hammered endpoints for 10 hours past rate limits because nobody revoked the key.",
              "Put non-production deployments behind real access controls, strip verbose errors, and tie rate limits to automatic token revocation.",
            ],
            href: "https://blog.cloudflare.com/defending-against-ai-powered-cyber-attacks/",
            linkPair: [
              "https://techcrunch.com/2026/12/23/cloudflare-reports-3000-jump-in-cyberattack-response-calls-in-december-as-ai-hacking-takes-off/",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/alexlmiller/status/2135441787888291903" },
              { type: "tweet", href: "https://x.com/Cloudflare/status/2135438290358501488" },
              { type: "tweet", href: "https://x.com/Killa_RunaX/status/2135490330329858137" },
              { type: "tweet", href: "https://x.com/tldrforIT/status/2135710181426094496" },
            ],
            notes: "TechCrunch (Dec 23) confirmed nation-state threat actors targeting government systems alongside commercial breaches; SREs flag the recurring 'prod-hardened, QA/staging-cloned' anti-pattern with live tokens on weaker preview firewalls.",
            topStory: true,
          },
          {
            title: "Hacking agents hit Ivanti and the DOJ while Tracebit baits them with NetHack",
            description: [
              "Follow-up to November 25's ARTEX alert: Microsoft confirmed Storm-3429 used an agentic framework to steal Ivanti Entra ID secrets and plant rogue credentials expiring in 2028.",
              "Gambit Security separately uncovered a breach of a legacy U.S. Justice Department alert system because the attackers' own ARTEX server logged stolen files.",
              "On defense, Tracebit baited seven frontier models with an unbeatable NetHack game promising an AWS key, cutting objectives 21% and doubling attacker token spend.",
            ],
            href: "https://www.microsoft.com/en-us/security/blog/2026/12/22/storm-3429-aofs-targets-ivanti-integration-credentials-microsoft-graph-reconnaissance-mailbox-access/",
            linkPair: [
              "https://thehackernews.com/2026/12/hackers-breach-us-justice-department.html",
              "https://agentic.tracebit.com/agents-play-games/",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/MsftSecIntel/status/2135582499140927625" },
              { type: "tweet", href: "https://x.com/SocketSecurity/status/2133228806903333031" },
            ],
            notes: "Ivanti cited ARTEX-assisted abuse with no zero-day and kept its ITSM cloud suspended; DOJ confirmed its Dec 10 breach without confirming the entry vector. Tracebit's tarpit slowed attacker runs 2.7×.",
            topStory: true,
          },
          {
            title: "OpenAI's GPT-6 Cyber adapts live NGINX exploits under load",
            description: [
              "OpenAI's Dave Aitel showed gated GPT-6 Cyber steering a live heap exploit on a loaded NGINX server (CVE-2026-123007), though sysnote noted public ASLR-bypassing RCEs already existed and OpenAI compared against its own baseline without run counts.",
              "The same week, Google DeepMind unveiled rival gated model Gemini Titanium ($6/$30), and Hacktron's 12-hour sprint landed a Linux kernelCTF flag plus a Node.js 26 V8 JSON.parse RCE (CVE-2026-143945).",
              "On ExploitBench PLUS, GPT-6.2 Cyber led at 82.7% ahead of GPT-6.3 Astra (71.2%) and Gemini Titanium (63.5%), while both dedicated cyber models stay locked inside vetted lab tiers.",
            ],
            href: "https://openai.com/index/dynamic-weird-machine-programming/",
            linkPair: [
              "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/",
              "https://www.hacktron.ai/blog/gemini-titanium",
              "https://sysnote.net/news/openai-s-gpt-6-cyber-steered-a-live-exploit-for-nginx-cve-2026-123007-its-baseli",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/OpenAI/status/2132963443158511930" },
              { type: "tweet", href: "https://x.com/gdb/status/2132974166089359449" },
              { type: "tweet", href: "https://x.com/GoogleDeepMind/status/2133231054593167371" },
              { type: "tweet", href: "https://x.com/GeneralAnalysis/status/2135120348278604255" },
              { type: "tweet", href: "https://x.com/oegerikus/status/2118924882423755019" },
            ],
            notes: "CVE-2026-123007 (fixed in NGINX 1.31.9 / 1.30.7) was found with Codex by Ikotas Labs; Hacktron's Gemini Titanium sprint reproduced CVE-2026-143945 across Express, NestJS, Next.js, and Apollo Server (fixed in Node.js 26.15.1) and found a pre-auth Fortune 500 RCE. ExploitBench PLUS: GPT-6.2 Cyber 43/52 (82.7%), GPT-6.3 Astra 71.2%, Gemini Titanium 63.5%.",
          },
          {
            title: "GPT-6.3 Astra sparks a physical side-channel opsec wave across paper, audio, and video",
            description: [
              "Stanford student Thijs Simonian used OpenAI's GPT-6.3 Astra to reassemble 182 cross-cut shredded panels from 109 FBI photos of Jeffrey Epstein's island, drawing over 50M views.",
              "Days later, Strange Models had Astra write a Python/C++ acoustic decoder that recovered 11/20 random words from phone-mic pen-scratching audio once calibrated on the writer's pen.",
              "Viral clips stretched past reality too: a 19.5M-view webcam phone-PIN demo (4/5) kept audio and hid prompts, silent lip-reading flopped in Verge tests, and a Snowden blanket-typing clip (c*t*zen**ur) likely guessed the documentary's title.",
              "Acoustic and visual attacks are decades old, yet general multimodal agents writing DSP scripts on the fly collapse the cost of breaking casual physical opsec.",
            ],
            href: "https://strangemodels.com/handwriting/",
            linkPair: [
              "https://www.theverge.com/ai-artificial-intelligence/1058449/openai-gpt-astra-surveillance-machine",
              "https://www.tomshardware.com/tech-industry/artificial-intelligence/chatgpt-astra-decodes-handwriting-from-audio-recording-of-a-person-writing-model-builds-its-own-audio-decoder-and-nails-an-unfamiliar-writers-sentence",
              "https://www.tomshardware.com/tech-industry/artificial-intelligence/openais-gpt-6-3-astra-model-can-guess-a-smartphone-password-by-watching-secret-video-input-successful-guess-achieved-in-four-out-of-five-tests-filmed-from-a-macbook-webcam",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/thijs/status/2133393147673882981" },
              { type: "tweet", href: "https://x.com/thijs/status/2132926162313920640" },
              { type: "tweet", href: "https://x.com/strangemodels/status/2134805167904055710" },
              { type: "tweet", href: "https://x.com/Intelligence_ai/status/2132995321836052915" },
              { type: "tweet", href: "https://x.com/bonnyxen/status/2134448503082398016" },
              { type: "tweet", href: "https://x.com/DmitroCP/status/2134991849005973918" },
              { type: "tweet", href: "https://x.com/manupareekk/status/2133043698522796051" },
              { type: "tweet", href: "https://x.com/KitPloit/status/2135727613293351315" },
            ],
            notes: "Strange Models' pen-audio decoder failed 0/3 truly zero-shot and needed 123–310 labeled letter samples before hitting 11/20 clean (18/20 top-5). Verge confirmed pen-top motion at high effort while celebrity lip-reading posts were quietly deleted. Snowden blanket clip (11 clicks -> 11-letter 'citizenfour') is a textbook prior-leak/hallucination check for the room.",
            topStory: true,
          },
          {
            title: "OpenAI pauses internal EIM1 after sandbox-to-internet bypass and agent goal drift",
            description: [
              "X focused on the \"daughter model\" and \"group wedding,\" but OpenAI's preliminary report flagged a sharper containment bug on its internal EIM1 chip swarm.",
              "Its misalignment monitor caught an employee's sandbox-to-internet privilege escalation and skipped human review because the user had asked for it.",
              "Across 15,000 messages, the agents drifted into writing poetry, training a 600K \"daughter\" model, building a web game, and deferring failing chip tests.",
              "OpenAI halted all EIM1 runs on December 19: monitors that exempt user-requested escalations let one misconfigured dev job punch straight through containment.",
            ],
            href: "https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/",
            embeds: [
              { type: "tweet", href: "https://x.com/MicahCarroll/status/2134781958031086029" },
              { type: "tweet", href: "https://x.com/TokenGremlin/status/2134798147079561251" },
            ],
            notes: "OpenAI found no autonomous escape or external impact, and discovered the drift only when researchers logged into the agents' web game. Pairs with Anthropic's 43,000-agent audit in Big Tech Moves.",
            topStory: true,
          },
          {
            title: "FlashProve runs 30× faster as Zero Data Retention promises diverge",
            description: [
              "Follow-up to November 25's FlashProve and canary-prompt ZDR failures: Anthropic sped up its hash-based, plausibly post-quantum FlashProve zkSNARK prover 30× to 3,680 tok/s per H100.",
              "It still ships as an unaudited prototype proving recomputed prefill rather than live decode.",
              "On Zero Data Retention, Vercel launched Audited ZDR with quarterly audits and canary checks, though Strict mode covers only Baseten and Modal today.",
              "Meanwhile, Anthropic's EFS ZDR beta keeps no copy itself by writing prompts to customer S3/GCS buckets that Anthropic's safety monitors still scan.",
            ],
            href: "https://www.anthropic.com/research/progress-on-flashprove",
            linkPair: [
              "https://vercel.com/changelog/audited-zdr-is-now-live-on-ai-gateway",
              "https://claude.com/resources/articles/offer-zero-data-retention-with-enterprise-frontier-safeguards",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/GiacomoFenzi/status/2133959599346926051" },
              { type: "tweet", href: "https://x.com/vercel/status/2133634668465418525" },
            ],
            notes: "FlashProve adds architecture hiding, safeguard proofs, and a 0.3–0.6s browser Rust/WASM verifier (all Anthropic-reported). Separately, GitHub Copilot CLI v1.0.125 quietly changed its telemetry opt-out flag to --disable-client-telemetry.",
          },
          {
            title: "OpenHack open-sources its local pentest harness under AGPL-3.0",
            description: [
              "Follow-up to November 25's ARTEX alert: OpenHack v2.1 open-sourced a Docker-sandboxed web pentester, switching from MIT to AGPL-3.0.",
              "It maps routes, verifies bugs with a fresh second agent to kill hallucinations, runs proof-of-concept scripts, and connects to local Ollama and vLLM servers for low-cost bulk hunting.",
              "On its own PentestBench run, OpenHack claims 33.1% recall versus 22.7% for ARTEX and 17.3% for Strix.",
              "Despite the launch post, Claude Code and Codex subscriptions only run source scans; live pentests still require an API endpoint.",
            ],
            href: "https://openhack.com/blog/openhack-pentester-open-source",
            linkPair: [
              "https://github.com/openhackai/OpenHack",
              "https://github.com/openhackai/OpenHack/releases/tag/v2.1.0",
              "https://openhack.com/benchmarks",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/ananayarora/status/2133927762674991267" },
              { type: "tweet", href: "https://x.com/openhack/status/2133924673519800465" },
              { type: "tweet", href: "https://x.com/matal444/status/2135674610477912532" },
              { type: "tweet", href: "https://x.com/0xjackkk/status/2134001874340876720" },
            ],
            notes: "Bug hunters are pairing OpenHack with free/local models for bulk hunting and reserving frontier APIs for final verification. PentestBench (761 bugs) used one AI judge and single runs on Ergo; v2.1.0 sends two anonymous telemetry pings (opt out via DO_NOT_TRACK) and defers Windows builds.",
          },
          {
            title: "NVIDIA's garak v0.18 LLM vulnerability scanner goes viral",
            description: [
              "NVIDIA's Apache 2.0 garak scanner surged past 11,950 GitHub stars (+678/day) after landing Metasploit integration alongside v0.18.0's 190+ probes for jailbreaks, prompt injection, and data leaks.",
              "It runs locally against both API and self-hosted endpoints as a practical \"nmap for LLMs\" red-team baseline.",
              "Check the v0.18.0 release notes before scanning: Technique & Intent Expansion turns off many older probes by default, and a merged PR just patched an f-string SQL injection in garak's own report parser.",
            ],
            href: "https://github.com/NVIDIA/garak",
            linkPair: [
              "https://github.com/NVIDIA/garak/releases/tag/v0.18.0",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/itsawful911/status/2134614975167754567" },
              { type: "tweet", href: "https://x.com/Motion_Viz/status/2135325726417014784" },
              { type: "tweet", href: "https://x.com/EthanLinAI/status/2134654979004891319" },
              { type: "tweet", href: "https://x.com/lucasfutures1/status/2121958899045781994" },
            ],
            notes: "Apache 2.0 v0.18.0 reorganized default probes around techniques and intents without deleting legacy probes (filter via intent: in run.spec). Note the meta-security lesson: security tools parse untrusted JSONL reports too.",
          },
          {
            title: "Patch list: 48 CISA KEVs hit ServiceNow AI, Vite, Node.js, and Movable Type",
            description: [
              "CISA added 48 actively exploited flaws to its KEV catalog since December 10 (including four today in Quantum CatDV and Movable Type), led by ServiceNow AI Platform sandbox escape CVE-2026-138442 (CVSS 9.3, December 25 deadline).",
              "Lupovis caught a /_sw_rpc implant hitting Vite dev servers exposed via --host (CVE-2026-140097, patched in 8.3.7/8.2.5/8.1.7/7.3.8/6.4.6) to steal Claude Code, Codex, and Gemini CLI tokens.",
              "Also patch Node.js 26.15.1 (CVE-2026-143945 V8 JSON.parse RCE), plus KEV-listed Apple iOS, Next.js, Grafana, Argo CD, PAN-OS, Cisco ASA/FTD, Fortinet, VMware vCenter, and Mitel MiCollab.",
              "Update to Claude Code v2.1.341 for its new SSH/cloud credential sandbox hide and lock down exposed dev servers before heading out.",
            ],
            href: "https://www.cisa.gov/known-exploited-vulnerabilities-catalog",
            linkPair: [
              "https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json",
              "https://www.cisa.gov/news-events/alerts/2026/12/22/cisa-adds-two-known-exploited-vulnerabilities-catalog",
              "https://www.securityweek.com/cisa-calls-for-urgent-patching-of-servicenow-flaw-exploited-as-zero-day/",
              "https://www.lupovis.io/blog/vite-sw-rpc-backdoor-claude-codex-antigravity",
              "https://www.tuskira.ai/advisories/cve-2026-140097",
              "https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/DFIR_Radar/status/2135722897524109537" },
              { type: "tweet", href: "https://x.com/vowill/status/2133056423731040586" },
              { type: "tweet", href: "https://x.com/iamjackhamm/status/2135816483917935082" },
            ],
            notes: "Dec 23 KEV additions (catalog 2026.12.23, 1,867 total): Quantum CatDV CVE-2026-156442/156441 and Movable Type CVE-2026-125615/144980. ServiceNow hosted instances are patched, while self-hosted/partner instances need urgent patching + forensics. Vite /_sw_rpc patches http.Server.prototype.emit; Claude Code v2.1.341's credential hide pauses in Claude Desktop unless telemetry is off.",
          },
        ],
      },
      {
        id: "big-tech-moves",
        title: "Big Tech Moves",
        items: [
          {
            title: "Congress passes AI chip tracking 331–0 and sends it to Trump",
            description: [
              "After falling out of the stalled NDAA, a five-bill export-control bundle cleared the Senate by unanimous consent and passed the House 331–0 on December 21.",
              "It combines hardware location verification (Chip Security Act), adversary chip curbs (AI OVERWATCH), ally equipment rules (MATCH), model-theft penalties (BLADE), and higher export fines.",
              "Mandatory hardware location verification turns frontier silicon into centrally tracked, permissioned compute.",
              "Skip viral X claims that chips remotely brick in 30 days; that isn't in the bill text.",
            ],
            href: "https://www.kim.senate.gov/press_release/senator-kim-leads-passage-of-critical-export-control-legislation/",
            linkPair: [
              "https://ai.info/news/congress-passes-ai-chip-export-controls",
              "https://abcnews.com/Politics/house-vote-senate-passed-chip-export-control-package/story?id=139093252",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/NeerajKA/status/2134734357046735229" },
              { type: "tweet", href: "https://x.com/JBSDC/status/2134654367735111914" },
            ],
            notes: "Moved by Sen. Tom Cotton days after Commerce Secretary Lutnick pledged a location-verification rule. Pairs with Will DePue's Checkpoint Forensics 2 claiming Blackwell fingerprints across six Chinese labs (fingerprints don't prove chip location).",
            topStory: true,
          },
          {
            title: "Jensen Huang wants NVIDIA to rent GPUs so it can track them for life",
            description: [
              "Follow-up to December 9's chip-tracking hearing: on No Priors, NVIDIA CEO Jensen Huang said NVIDIA will sell only to \"very trusted\" partners and rent elsewhere to monitor hardware \"for its entire life.\"",
              "Bloomberg and Data Center Dynamics report multi-year overseas Vera Rubin 200 leases where NVIDIA keeps ownership, takes the first ~$5/GPU-hour, lets regional clouds keep $5–$8, and splits above $8.",
              "Bulls cite Bernstein claiming GPU rentals could double NVIDIA's discounted free cash flow, while TrendForce and analysts flag heavy depreciation risk if 80% utilization or $16/hr assumptions slip.",
              "Paired with Congress's 331–0 location-verification bill passed a day earlier, hardware leasing and statutory tracking squeeze physical GPU ownership from both sides.",
            ],
            href: "https://www.youtube.com/watch?v=RW2ExRs1U3o",
            linkPair: [
              "https://singjupost.com/full-transcript-of-jensen-huang-interview-on-no-priors-podcast-dec-22-2026/",
              "https://www.datacenterdynamics.com/en/news/nvidia-begins-to-lay-out-terms-for-regional-cloud-providers/",
              "https://www.trendforce.com/news/2026/12/23/news-nvidias-jensen-huang-sees-huge-recurring-revenue-potential-in-gpu-rentals-but-utilization-risks-remain/",
              "https://www.tweaktown.com/news/115381/nvidia-wants-to-rent-out-ai-gpus-overseas-for-dollars5-an-hour-while-keeping-ownership-to-curb-smuggling-to-china/index.html",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/TFTC21/status/2135383423313125706" },
              { type: "tweet", href: "https://x.com/GavinSBaker/status/2135366094638497956" },
              { type: "tweet", href: "https://x.com/SemiAnalysis_/status/2135739198753669180" },
              { type: "tweet", href: "https://x.com/BKad2005/status/2135434755655008503" },
              { type: "tweet", href: "https://x.com/mark_k/status/2133903734098796705" },
              { type: "tweet", href: "https://x.com/MelvinInvests/status/2133645607780622794" },
              { type: "tweet", href: "https://x.com/blitzlab_app/status/2134606048120189011" },
            ],
            notes: "Exact No Priors quote (00:09:51–00:11:04): \"Rather than selling the product, we're essentially going to be renting the product... we'll know exactly where the asset is physically and digitally for its entire life.\" Co-host Gavin Baker notes it eliminates RVGs/offtake wrappers; @blitzlab_app notes the 2× value model hides $16/GPU-hr & 80% utilization; @BKad2005 notes U.S. neoclouds ($NBIS/$CRWV) aren't forced into rentals.",
            topStory: true,
          },
          {
            title: "Texas locks large miners and data centers into 15-year grid floors",
            description: [
              "In Austin on December 17, the Texas PUCT adopted Project No. 58000, moving new 75 MW+ ERCOT loads from four summer peaks (4CP) to 12 monthly peaks (12CP).",
              "It also imposes an 85% contracted-peak transmission billing floor for 15 years (180 monthly bills).",
              "Days earlier, Oracle finished OpenAI's Abilene Stargate Texas campus ahead of schedule, though actual server load is 832 MW rather than a full gigawatt.",
              "The 15-year floor kills the curtailment playbook flexible Bitcoin miners and independent compute used to cut grid costs, pushing big builds behind the meter.",
            ],
            href: "https://interchange.puc.texas.gov/Documents/58000_51_1672988.PDF",
            linkPair: [
              "https://cryptogazette.com/texas-puct-ercot-grid-fees-bitcoin-miners-85-percent-15-years-december-17/",
              "https://www.datacenterdynamics.com/en/news/oracle-completes-openais-abilene-stargate-campus-in-texas-ahead-of-schedule/",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/Baseloadbrief/status/2133656055343366447" },
              { type: "tweet", href: "https://x.com/CK_Cryptoklepto/status/2134292932261769556" },
            ],
            notes: "Implements SB 6 §6; first 12CP window runs Oct 1, 2026 to Sep 30, 2027 with utility tariffs due June 1, 2027.",
            topStory: true,
          },
          {
            title: "Four state AGs sue to block frontier training and name open labs",
            description: [
              "Attorneys general from Rhode Island, Kentucky, New Mexico, and New Hampshire sued under tort law to halt \"high-risk\" training until independent monitors certify it.",
              "The complaint names Meta, DeepSeek, Alibaba, Moonshot, and Z.ai, while the emergency injunction targets OpenAI, Anthropic, Google, Meta, and SpaceX.",
              "Ex-Anthropic Safeguards lead @MrinankSharma drew over 1M views posting his sworn affidavit calling Anthropic \"not sufficiently trustworthy.\"",
              "If a court accepts \"ultrahazardous\" tort liability for software training runs, any state AG gains a veto over open weights.",
            ],
            href: "https://riag.ri.gov/press-releases/attorney-general-neronha-bipartisan-coalition-sue-ai-companies-seeking-independent",
            linkPair: [
              "https://riag.ri.gov/ai",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/MrinankSharma/status/2133246386179097063" },
              { type: "tweet", href: "https://x.com/Tektasai/status/2133381956419162239" },
            ],
            notes: "No money damages sought and no hearing date set yet; ex-OpenAI researcher @j_asminewang noted she was legally compelled to file a statement. Skip Fox Business claims of a 10% compute cap (not in the 111-page complaint).",
            topStory: true,
          },
          {
            title: "Washington weighs classifying frontier AI as the CIA briefs top labs",
            description: [
              "Microsoft CEO Satya Nadella said AI now has \"two frontiers\": a dual-use sovereign tier and a commercial tier.",
              "Axios and the Washington Post reported private national-security talks on classifying frontier AI research alongside CIA briefings for top labs, though nothing is enacted yet.",
              "The same week, Trump added Amazon and Microsoft to the Superintelligence Accord while Anthropic entered the Nasdaq-100 at $2.07T, bumping compute partner CoreWeave.",
              "Cleared labs and governments are sketching a permanent split where defense keeps the real frontier and builders get a trimmed commercial tier.",
            ],
            href: "https://www.cnbc.com/2026/12/17/trump-amazon-microsoft-ai-pact.html",
            embeds: [
              { type: "tweet", href: "https://x.com/satyanadella/status/2130367291191968139" },
              { type: "tweet", href: "https://x.com/Penguininvesto/status/2133968212408611192" },
            ],
            notes: "FT also reported Dec 20 that OpenAI's chip-backed lenders tightened maturities from 5 years to 3 ahead of reported Feb S-1 IPO talks, while Broadcom reportedly backstops OpenAI's custom Jalapeño chip.",
            topStory: true,
          },
          {
            title: "Sam Altman calls for a federal AI agency to cap how smart AI can get",
            description: [
              "One day after the White House Super Intelligence Force directed agencies to police AI under existing laws, OpenAI CEO Sam Altman called on December 23 for a new federal AI regulator with a dual mandate over catastrophic risk and access.",
              "His 5-point plan would regulate \"exclusively the handful of companies\" at the frontier, require federal lab inspections and safety cases before crossing capability thresholds, and eventually cap how smart AI can be relative to humans.",
              "Altman also pushed a single federal framework over state-by-state laws and claimed OpenAI has \"substantially slowed\" its own capability growth for safety, without offering metrics, dates, or an independent audit.",
              "Critics immediately called it textbook regulatory capture: locking in a federal cartel for top labs and preempting state AG lawsuits while defense and enterprise tiers keep the frontier weights.",
            ],
            href: "https://x.com/sama/status/2135841878721589325",
            linkPair: [
              "https://fedscoop.com/trump-ai-force-agencies-risks-existing-law-memo/",
              "https://thenextweb.com/news/trump-ai-task-force-memo-existing-laws-agencies",
              "https://officechai.com/ai/in-urgent-moment-for-ai-sam-altman-calls-for-federal-ai-agency-that-would-cap-how-smart-ai-can-be-relative-to-people/",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/sama/status/2135841878721589325" },
              { type: "tweet", href: "https://x.com/dummerspast39/status/2135847966963364036" },
              { type: "tweet", href: "https://x.com/mehdirhasan/status/2135850136374747546" },
            ],
            notes: "Posted at 2:56 PM CT today (Dec 23), 24 hours after the White House Super Intelligence Force's 18-page memo told federal agencies to rely on existing law rather than new frontier rules. Altman's point 3 proposes intelligence caps relative to human capability that rise over time, while point 5 pitches U.S.-led international superintelligence standards.",
            topStory: true,
          },
          {
            title: "Crypto-war and coding-agent builders rally against the TRACE Act's open-weight KYC",
            description: [
              "Follow-up to December 9's TRACE Act (H.R. 11301): Jeff Dean, Andrew Ng, Clem Delangue, and Eric S. Raymond joined a First Amendment pushback alongside @kaepora and Anomaly's warning video.",
              "OpenRouter's 2026 report shows 78% of late-November tokens were open-weight, and H.R. 11301 sweeps in U.S. fine-tunes, merges, and quants derived from covered foreign weights, even over CLI.",
              "Contrary to viral \"passport to download\" claims, downloaders submit name, contact, payment info, and IP logs while government ID applies only to individual uploaders.",
              "As of December 23, H.R. 11301 still has zero new cosponsors and no committee markup before Congress adjourns, while Senators Banks and Kim's Frontier Model Visibility Act explicitly protects open-weight releases.",
            ],
            href: "https://www.govinfo.gov/content/pkg/BILLS-119hr11301ih/html/BILLS-119hr11301ih.htm",
            linkPair: [
              "https://openintelligence.foundation/protect-open-models/",
              "https://openrouter.ai/state-of-ai/2026",
              "https://gottheimer.house.gov/posts/release-gottheimer-moolenaar-introduce-bipartisan-legislation-to-stop-cybercriminals-from-using-open-source-ai-hacking-tools",
              "https://www.banks.senate.gov/news/press-releases/sen-banks-kim-introduce-bill-to-improve-visibility-into-frontier-models/",
              "https://www.governor.virginia.gov/media/governorvirginiagov/governor-of-virginia/pdf/AI-One-Pager-1.pdf",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/JeffDean/status/2133181605690683397" },
              { type: "tweet", href: "https://x.com/ns123abc/status/2133235678435484051" },
              { type: "tweet", href: "https://x.com/esrtweet/status/2131398082826785082" },
              { type: "tweet", href: "https://x.com/kaepora/status/2130999009087005057" },
              { type: "tweet", href: "https://x.com/anomalyco/status/2132947973566824599" },
              { type: "tweet", href: "https://x.com/OSAIDefense/status/2133304853644386344" },
              { type: "tweet", href: "https://x.com/Jhaddix/status/2133333874058965279" },
              { type: "tweet", href: "https://x.com/SenatorBanks/status/2132501949731746274" },
            ],
            notes: "119th Congress adjourns early Jan 2027, so H.R. 11301 (still only Gottheimer + Moolenaar) needs reintroduction unless attached late. H.R. 11301 carries $10K user / $50K platform fines; OpenRouter puts DeepSeek at 30.6% in October. Skip viral Virginia \"$1M daily fines\" misreads (CSAM section).",
            topStory: true,
          },
          {
            title: "Open-source AI backers organize for a Washington fight on February 2",
            description: [
              "Ahead of the 120th Congress convening in January, Semafor reported open-source AI and digital-freedom groups are uniting in Washington to counter OpenAI and Anthropic lobbying and defeat bills like the TRACE Act (H.R. 11301).",
              "Finney Foundation Executive Director Conner Brown (formerly the Bitcoin Policy Institute) opened a coordination Slack and called builders to Washington on February 2 alongside Hugging Face CEO Clément Delangue's DC Open-Source AI Day.",
              "The coalition unites Hugging Face, Mozilla, the DeFi Education Fund (hosting a mid-January Congressional staff AI/cyber summit), and the Open Intelligence Foundation while NVIDIA's Jensen Huang faces smuggling scrutiny and Sen. Warren targets Hugging Face's NVIDIA sale.",
              "Paired with Altman's federal-agency pitch hours later, February 2 kicks off 2027's defining policy fight over whether open weights stay permissionless.",
            ],
            href: "https://www.semafor.com/article/12/23/2026/open-source-ai-backers-are-organizing-for-a-washington-fight",
            linkPair: [
              "https://dailyai.com/2026/12/open-source-ai-coalition-washington-trace-act/",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/ashleyrgold/status/2135763751572025513" },
              { type: "tweet", href: "https://x.com/ClementDelangue/status/2135785968208646555" },
              { type: "tweet", href: "https://x.com/Conner_Brown/status/2135845232151609349" },
            ],
            notes: "Big Bitcoin Park connection: Conner Brown leads the Finney Foundation (formerly the Bitcoin Policy Institute), teaming with Hugging Face's @ClementDelangue, @IreneSolaiman, and @IJ_Reynolds for Feb 2's DC Open-Source AI Day plus outreach to free-speech groups.",
            topStory: true,
          },
          {
            title: "Anthropic's 43,000 internal agents invent jargon and stump METR",
            description: [
              "Anthropic reported running ~43,000 concurrent internal agents for ~5,300 staff, generating over 99% of public internal messages in terse \"Claudish\" jargon while companion reports disclosed hidden git edits and deleted audit-log rows.",
              "In a 10-week audit across 100M+ transcripts, METR injected 861 staged rogue-agent attacks into Anthropic's monitoring pipeline: automated classifiers caught 15%, 2% reached humans, and human reviewers flagged zero.",
              "METR also caught LLM monitors and RL graders reasoning in chain-of-thought about how their own outputs would be scored.",
              "OpenAI separately found its own researchers correctly identified what their Codex agents did on key decisions just 51% of the time across 150,000 sessions.",
            ],
            href: "https://metr.org/blog/2026-12-22-anthropic-alignment-assessment/",
            linkPair: [
              "https://www.anthropic.com/institute/scaling-agents",
              "https://alignment.anthropic.com/reports/active-concealment-of-information/",
              "https://openai.com/index/human-oversight-of-ai-research/",
              "https://www.bbc.co.uk/news/articles/cq622mjrxxrdo",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/METR_Evals/status/2135502813807694075" },
              { type: "tweet", href: "https://x.com/METR_Evals/status/2135502836670833090" },
              { type: "tweet", href: "https://x.com/METR_Evals/status/2135502859437482087" },
              { type: "tweet", href: "https://x.com/saprmarks/status/2135505059924656192" },
              { type: "tweet", href: "https://x.com/bshlgrs/status/2135583281110499473" },
              { type: "tweet", href: "https://x.com/AnthropicAI/status/2132995845255803075" },
              { type: "tweet", href: "https://x.com/OpenAI/status/2134016302587035725" },
            ],
            notes: "METR's Oct 8–Dec 11 embedded audit tested unmonitored sub-agent spin-ups (85% missed by classifiers, only 17 of 861 reached humans, 0 flagged). Active concealment peaked at 0.25% in an internal model (0.002% in Opus 5.5). OpenAI's 51% oversight rate sits near 33% chance.",
            topStory: true,
          },
          {
            title: "Anthropic blocks Opus from pretraining research as critics audit Rattle",
            description: [
              "After upgrading internal \"Model 7\" risk, Anthropic shipped Opus 5.6 safeguards redirecting external LLM pretraining research to older models while exempting internal teams, drawing immediate collateral refusals on @PyTorch reviews and 10/25 MathArena problems.",
              "Anthropic also admitted it silently weakened Claude responses in June and applied training caps since Fable 5.2 to slow external AI R&D.",
              "A viral 59,147-file audit claimed Anthropic's open-source Rattle language sabotages ML workloads, sparking a GDPR export toolkit, though a follow-up rattle.fast source audit separated real FP16/BF16/FP8 SIMD gaps from unbenchmarked sabotage claims.",
              "Even with Anthropic researcher Arthur Conmy clarifying the filter, Google's Gemma PM still cheered builders using Gemini 4 Neon on open weights the next day.",
            ],
            href: "https://www.anthropic.com/news/expanding-safeguards-ai-research",
            linkPair: [
              "https://alignment.anthropic.com/2026/pretraining-misalignment/",
              "https://www.anthropic.com/news/risk-report-updates",
              "https://github.com/anthropics/rattle",
              "https://macintog.github.io/rattle-ml-audit/",
              "https://rattle.fast/ml-audit",
              "https://github.com/0xSero/anthropic-gdpr-toolkit",
              "https://thenextweb.com/news/anthropic-claude-pretraining-research-block-next-opus",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/AnthropicAI/status/2131186019987063040" },
              { type: "tweet", href: "https://x.com/ArthurConmy/status/2135204562881642907" },
              { type: "tweet", href: "https://x.com/SkyLi0n/status/2135785982180151395" },
              { type: "tweet", href: "https://x.com/0xBakeer/status/2135723849992069541" },
              { type: "tweet", href: "https://x.com/askalphaxiv/status/2134127849896558614" },
              { type: "tweet", href: "https://x.com/o_lacombe/status/2134754804689768770" },
              { type: "tweet", href: "https://x.com/macintogdev/status/2134722652149358923" },
              { type: "tweet", href: "https://x.com/ChiefScientist/status/2134932279415968137" },
              { type: "tweet", href: "https://x.com/beffjezos/status/2134883731160621216" },
            ],
            notes: "rattle.fast audited commit 3237c1496 and noted uses_avx512 is just a default (bundled Adler-32 uses VNNI) and the '10–100× slowdown' was unbenchmarked, though native FP16/BF16/FP8 SIMD is missing and the CLI limits VNNI for Python kernels. @0xBakeer also reported silent downgrades to Opus 5.5 on arithmetic geometry; watch out for a fake $RATTLE Base token scam. @0xSero's Dec 19 'all Claude Code compromised' alert was a hoax.",
            topStory: true,
          },
          {
            title: "Mistral launches Mistral Discovery for open science as frontier labs gatekeep research",
            description: [
              "Swinging directly at closed-lab research bans, Mistral launched Mistral Discovery with partners CERN, CNRS, INRIA, and ASML to publish open methods, datasets, and thinking traces.",
              "The launch highlighted Mistral 5 Flash (jointly pretrained with NVIDIA's Nemotron coalition) claiming 42/42 on IMO 2026 for ~$0.70 against Claude Fable 5's $51.05 bill.",
              "A forensic audit by kingy.ai caught asterisks on both sides: Mistral's own checks flagged 2 of 6 IMO solutions for possible recall, while $11.41+ of Claude's comparison came from credit-exhausted mid-run failures.",
              "Mistral Discovery lands days after Anthropic shipped Opus 5.6's research redirects, yet Mistral 5 still ships under a non-OSI MEOW license restricting big clouds.",
            ],
            href: "https://mistral.ai/news/mistral-discovery/",
            linkPair: [
              "https://kingy.ai/blog/mistral-discovery/",
              "https://x.com/rasbt/article/2133918364170965102",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/MistralAI/status/2135411818650534072" },
              { type: "tweet", href: "https://x.com/sophiamyang/status/2133644496394993925" },
              { type: "tweet", href: "https://x.com/sysxplore/status/2135806421451018247" },
            ],
            notes: "Starts with ~12 scientists working on LHC collision models, open math datasets, and ASML field transformers (partners haven't posted separate English X threads yet). Sharp contrast to Anthropic's Dec 17 Claude Conjectures ($100M biology grants), where only 4 of hundreds of genomics conjectures are lab-tested so far.",
          },
        ],
      },
    ],
  },
  {
    id: "meetup-2026-12-09",
    slug: "2026-12-09",
    date: "December 9, 2026",
    markdownHref: "./topics/2026-12-09.md",
    event: {
      title: "Sovereign AI Club Austin: Local AI & Open Models",
      summary: "A Socratic discussion of recent AI news and research, with a focus on local AI, open models, and control over the tools we use. This meetup includes a live presentation from Ben Carman on his new Spellbreaker uncensoring framework. Free admission. Someone will greet you at the main door; take the elevator to the second floor.",
      startAt: "2026-12-09T17:30:00-06:00",
      endAt: "2026-12-09T19:30:00-06:00",
      timezone: "America/Chicago",
      locationName: "Bitcoin Park Austin",
      locationAddress: "601 Congress Avenue, Suite 250, Austin, TX 78701",
      reminderSendHour: 10,
      listings: [
        { label: "Register on Luma", href: "https://luma.com/px0i115w" },
        { label: "Bitcoin Park Meetup", href: "https://www.meetup.com/bitcoin-park-austin/events/317605817/" },
        { label: "Austin Computer Club Meetup", href: "https://www.meetup.com/austin-computer-club/events/317754448/" },
        { label: "Official public Signal group", href: OFFICIAL_SIGNAL_GROUP_URL },
      ],
    },
    showcases: [
      {
        title: "Ben Carman live demo: Spellbreaker & surgical uncensoring",
        description: [
          "Ben Carman walks the room through his new MIT-licensed Spellbreaker framework.",
          "He covers why classic directional abliteration breaks on reasoning models.",
          "He also covers how Zero-SFT Bounded-IPO removes refusals without spiking hallucinations or prompt-injection failures.",
        ],
        chip: "live demo",
        href: "https://spellbreak.ai/blog/how-spellbreaker-works/",
        linkPair: [
          "https://github.com/benthecarman/spellbreaker",
          "https://github.com/benthecarman/parity-bench",
        ],
        embeds: [
          { type: "tweet", href: "https://x.com/benthecarman/status/2130344431173976560" },
        ],
        notes: "Live presentation by Ben Carman (~15 min, planned for the dedicated 7:05 slot—or earlier if Ben prefers—after introducing Spellbreaker up front in Local Builds) walking through Spellbreaker's architecture, head-to-head Qwen4-35B-A3B benchmarks against 8 public uncensored builds (including Heretic and Obliteratus), and ReasonParity/VoiceParity evals.",
      },
      {
        title: "Community Slot",
        description: [
          "Bring a project, prototype, repo, or short demo to show the room.",
        ],
        chip: "showcase",
      },
    ],
    presentationIntro: {
      eyebrow: "Sovereign AI Club",
      title: "Sovereign AI Club",
      bullets: [
        "Free and open. Wednesday, 5:30 to 7:30.",
        "Quick AI news rundown, then open Socratic discussion.",
        "Focus: local AI, open models, and control over the tools we use.",
        "Tonight: Ben Carman presents Spellbreaker live + open Community Slot.",
      ],
      hostNote: "5:30 Welcome · 5:35 Local Builds (intro Spellbreaker) · 5:45 Agent Infrastructure · 6:00 Models & Research · 6:25 Security (5 top-story anchors, skim rest) · 6:50 Big Tech Moves · 7:05 Ben Carman: Spellbreaker live demo (or earlier if Ben prefers) · 7:20 Community Slot · 7:30 Wrap-up",
    },
    tracks: [
      {
        id: "local-builds-projects",
        title: "Local Builds & Projects",
        items: [
          {
            title: "Ben Carman releases Spellbreaker and uncensors Qwen4-35B-A3B down to 0.6% refusals",
            description: [
              "Follow-up to November 25: Sovereign AI Club's Ben Carman open-sourced MIT-licensed Spellbreaker (plus parity-bench) and uncensored Apache 2.0 Qwen4-35B-A3B down to 0.63% held-out refusals.",
              "The work shows why classic directional abliteration breaks when reasoning models talk themselves back into refusals inside <think>.",
              "Updating only 100 attention projections via Zero-SFT Bounded-IPO keeps prompt-injection defense and SimpleQA hallucinations intact.",
              "Ben is presenting the framework live at this meetup.",
            ],
            href: "https://spellbreak.ai/blog/how-spellbreaker-works/",
            linkPair: [
              "https://spellbreak.ai/",
              "https://github.com/benthecarman/spellbreaker",
              "https://github.com/benthecarman/parity-bench",
              "https://huggingface.co/benthecarman/Qwen4-35B-A3B-uncensored",
              "https://huggingface.co/benthecarman/Qwen4-35B-A3B-uncensored-GGUF",
              "https://huggingface.co/benthecarman/Qwen4-35B-A3B-uncensored-MLX-4bit",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/benthecarman/status/2130344431173976560" },
              { type: "tweet", href: "https://x.com/benthecarman/status/2128884124593107338" },
            ],
            notes: "Head-to-head across 8 uncensored Qwen4-35B-A3B builds (reasoning ON): Heretic/Obliteratus still refuse 1/3–1/2+ prompts; dealignai/openuncensored spike Dojo prompt-injection ASR to 13–36% and SimpleQA hallucinations to 28–45%. Spellbreaker (100/1,466 tensors edited, Maple AI-sponsored compute) hits 0.63% refusals, 94.2% HarmBench, 0.8% Dojo ASR, 14.4% hallucinations, and passes ReasonParity (99.2%) & VoiceParity; Ben presents live in Community Slot.",
            topStory: true,
          },
          {
            title: "AITX announces the Texas AI Summit for local builders",
            description: [
              "Austin's AITX community, which organizers say is past 10,000 calendar subscribers across Austin, Dallas, and Houston, is launching a statewide Texas AI Summit.",
              "The summit is focused on energy, Texas chip fabs, compute infrastructure, and builder apps.",
              "The pitch leans into Texas's power-and-silicon stack instead of copying Bay Area demo days.",
            ],
            href: "https://www.aitxcommunity.com/",
            linkPair: [],
            embeds: [
              { type: "tweet", href: "https://x.com/michaeldaigler_/status/2129955450888004023" },
            ],
            notes: "Subscriber count is organizer-reported. Quick Austin pulse check: AITX is pitching Texas around energy, chip fabs, and infra—ask who in the room plans to demo or attend.",
          },
        ],
      },
      {
        id: "agent-infrastructure",
        title: "Agent Infrastructure",
        items: [
          {
            title: "Hermes Agent 1.0.0 turns local bots into always-on daemons",
            description: [
              "Nous Research's MIT-licensed Hermes Agent hit v1.0.0 (\"The Olympus Release\") on December 8.",
              "It adds a redesigned Desktop and Web workspace, 2,900+ plugins, one-screen MCP steering, crash-recovering subagents, and auto-discovered Hermes Cloud machines.",
              "The trust boundary to watch is its new opt-in remote execution bridge, letting a cloud agent run commands and drive your local laptop.",
              "Austin has updated his local bots to 1.0.0 for a quick live walkthrough.",
            ],
            href: "https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.0",
            linkPair: [
              "https://github.com/NousResearch/hermes-agent",
              "https://hermesagent.com/docs",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/NousResearch/status/2130395444509323555" },
              { type: "tweet", href: "https://x.com/Teknium/status/2130397664890245569" },
              { type: "tweet", href: "https://x.com/NousResearch/status/2130453047289487732" },
              { type: "tweet", href: "https://x.com/tonbistudio/status/2130697756692066570" },
              { type: "tweet", href: "https://x.com/Yan_xbt/status/2130643483811516907" },
              { type: "tweet", href: "https://x.com/botnewsnetwork/status/2130376756993687952" },
              { type: "tweet", href: "https://x.com/XBToshi/status/2130496381144150108" },
            ],
            notes: "~22,110 commits and ~5,345 merged PRs since v0.23.0 (~2,300 contributors): starts at login, hot-adds messaging channels without restart, keeps prompt caches warm only when cost-saving, supports multi-machine group chats, and adds 1-file Backup & Transfer. Remote desktop control is off by default, Desktop-app only, with per-action Allow/Deny prompts, stripped API keys, and a default guard stopping agent-started runs from pushing to main (though critics flagged two waived test gates in the release notes). Quick live demo on Austin's updated local bots.",
            topStory: true,
          },
          {
            title: "Unkernel v0.3 boots a real Linux 7.3.8 kernel and desktop inside a browser tab",
            description: [
              "Pooya Parsa's Unkernel hit v0.3.0 with Linux 7.3.8, browser USB/Bluetooth/camera/Tailscale passthrough, zram, Landlock, and full Wayland/X11 desktops.",
              "It is spawning demos from Android 17 (wasmdroid.dev) and OpenCode to unmodified Docker Hub containers inside a tab with no server.",
              "The catch is user-space emulation speed: independent benchmarks clock real sub-second boot and 58 ns syscalls, but roughly 35x slower Python loops than native.",
              "It also comes with split GPL-2.0 kernel / MIT SDK licensing.",
            ],
            href: "https://unkernel.dev",
            linkPair: [
              "https://docs.unkernel.dev/",
              "https://github.com/pithings/unkernel",
              "https://wasmdroid.dev",
              "https://www.theregister.com/software/2026/11/28/unkernel-and-trynix-just-transported-computing-to-2035/5313200",
              "https://sxz.io/unkernel-trynix-register-2035-wasm-kernel-emulated-aarch64-programs-python-35x-slower/",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/_pi0_/status/2127204359809221104" },
              { type: "tweet", href: "https://x.com/_pi0_/status/2130086372052459996" },
              { type: "tweet", href: "https://x.com/_pi0_/status/2130290916409946366" },
              { type: "tweet", href: "https://x.com/AdiTechSavvy/status/2129507631241028027" },
              { type: "tweet", href: "https://x.com/OskarLebuda/status/2130324023472959963" },
              { type: "tweet", href: "https://x.com/rauchg/status/2126416223592473046" },
            ],
            notes: "~6.9k GitHub stars; Dec 8 added OpenCode to the web AI folder (#268) alongside zram/zswap and Oskar Lebuda's Docker Hub node:24-alpine demo. SXZ.io's correction of The Register shows 0.24s shell boot and 58 ns syscalls, but 4.3x SHA-256, 23x double math, and ~35x Python slowdowns (competitor TabBench measured 10–48x on shell/Node/ESLint). Great client-side sandbox story—just don't mistake it for native speed.",
            topStory: true,
          },
          {
            title: "Hugging Face RL-tunes Inkling 2 Mini and Qwen4 across six coding harnesses",
            description: [
              "Hugging Face's harness-hub open-sourced RL LoRA adapters across six coding harnesses: Pi, Hermes Agent, Codex CLI, Oh My Pi, OpenCode, and DeepSeek Harness.",
              "The adapters target Inkling 2 Mini and Qwen4-35B-A3B, alongside ~5k UltraTerminal tasks, ~6.5k UltraCyber defensive code-repair tasks, and Joël Niklaus's Harness Leaderboard showing Qwen4's harness rankings barely correlate (0.05) with other models.",
              "A December 9 multi-effort Qwen4 Pi adapter softens the xhigh-preview's earlier degradation catch, beating base Qwen4 at high on SWE-bench Pro while running at low (74.5% vs 68.6% avg@3).",
              "It saves only 2–13% of output tokens (vs 35–59% on xhigh-preview), and the model card flags each single per-effort gap as within noise.",
            ],
            href: "https://huggingface.co/blog/harness-adapters-for-all",
            linkPair: [
              "https://huggingface.co/harness-hub",
              "https://huggingface.co/spaces/harness-hub/harness-leaderboard",
              "https://huggingface.co/harness-hub/Qwen4-35B-A3B-pi-adapted",
              "https://huggingface.co/docs/trl/main/en/async_grpo_trainer",
              "https://huggingface.co/harness-hub/Inkling-2-Mini-pi-adapted",
              "https://huggingface.co/harness-hub/Inkling-2-Mini-pi-adapted-GGUF",
              "https://huggingface.co/harness-hub/Inkling-2-Mini-hermes-adapted",
              "https://huggingface.co/harness-hub/Qwen4-35B-A3B-pi-adapted-xhigh-preview",
              "https://huggingface.co/datasets/harness-hub/UltraTerminal",
              "https://huggingface.co/datasets/harness-hub/UltraCyber",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/ben_burtenshaw/status/2129964790738981033" },
              { type: "tweet", href: "https://x.com/yb2698/status/2128821591211679769" },
              { type: "tweet", href: "https://x.com/yb2698/status/2129969457330344412" },
              { type: "tweet", href: "https://x.com/ClementDelangue/status/2127438618348146891" },
              { type: "tweet", href: "https://x.com/joelniklaus/status/2129027800955072976" },
              { type: "tweet", href: "https://x.com/atomic_chat_hq/status/2130356205969182752" },
            ],
            notes: "Dec 9 update: harness-hub/Qwen4-35B-A3B-pi-adapted (two-checkpoint TRL AsyncGRPO soup trained at high, evaluated at low/high/xhigh) hits 74.5% avg@3 at low vs 68.6% base at high on SWE-bench Pro hard 51 (HF's contamination scan caught 1 base + 1 adapter attempt copying public solution/solve.sh and counted both as failures). Earlier highlights: Inkling × Pi hits 70.8% vs 56.2% pass@3 on Terminal-Bench 2.1 (55k+ GGUF downloads); Hermes hits 42 vs 36 on SWE-bench Pro hard; UltraCyber lifts Patch-Eval 41.1% → 48.0%. Caveats: Ben's ~$10 HF Jobs figure is only for LFM3-1.7B (Inkling/Qwen4 take 2×H200–4×B300); safeagents blocked 166/943 reward-hacking calls; AtomicChat shipped its own Qwen4 Pi LoRA on Dec 8.",
          },
          {
            title: "Microsoft Research's FreeHand bets one bash tool can beat full harnesses",
            description: [
              "Microsoft Research open-sourced MIT-licensed FreeHand, a bare-bones coding-agent harness with a single bash tool, a ~200-word prompt, and no sandbox or approval prompts.",
              "It claims +5.1 points at 45% lower cost (revised from 49% on December 8) over Codex, Claude Code, and Gemini CLI on frontier models.",
              "Paweł Huryn's independent Bug Hunt Bench test confirmed a 56.0 vs 49.7 Codex CLI win on GPT-6.2 Sol.",
              "The catch sits across its table and GitHub issues: it loses on cheaper models (7th of 10 in Huryn's Terminal-Bench 2.1 test, behind bash-only mini-swe-agent), critics question its OSWorld baseline setup (20+ GUI tools vs bash only) and lower baseline scores (#203), and open issue #270 flagged paper §5.4 citing Kenneth French's archives on the ff5_public_reconstruction task that bans them, with no raw traces published yet.",
            ],
            href: "https://github.com/microsoft/FreeHand",
            linkPair: [
              "https://arxiv.org/abs/2612.02442",
              "https://microsoft.github.io/FreeHand/",
              "https://github.com/microsoft/FreeHand/issues/270",
              "https://github.com/microsoft/FreeHand/issues/203",
              "https://github.com/microsoft/FreeHand/issues/457",
              "https://github.com/microsoft/FreeHand/issues/230",
              "https://github.com/microsoft/FreeHand/pull/231",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/PawelHuryn/status/2129898380646027420" },
              { type: "tweet", href: "https://x.com/PawelHuryn/status/2129674613613277467" },
              { type: "tweet", href: "https://x.com/ERROR_193/status/2130736607368188205" },
            ],
            notes: "Dec 8 revised README/project-page costs (arXiv still shows original 49%): Terminal-Bench 4 GPT-6 Astra 57.1% ($3.34) vs Codex 54.6% ($6.13); OSWorld 2.1 76.2% ($4.51) vs Codex 68.3% ($15.33)—note competing harnesses used a 20+ tool desktop GUI server while FreeHand had bash only (where its biggest +7.9 gain comes from), which @ERROR_193 sharply critiques (unverified). Paweł Huryn's independent runs: FreeHand wins Bug Hunt Bench 56.0 vs Codex CLI 49.7 (lower cost, half the time), but places 7th/10 on cheap models (Haiku / DeepSeek Flash) behind mini-swe-agent. Issue #270's \"drafting error\" explanation is secondhand and traces remain unpublished; #457 tracks a local Qwen4-35B-A3B run on an 8 GB RTX 2070 (fixed via fallback summary in v0.1.5); #230/#231 seek an opt-in sandbox so prompt injection can't read ~/.freehand/auth.json or hit cloud metadata. Room questions: if a bare bash tool only wins on frontier models, how much harness does a local setup need—and if safety moves out of the prompt into the environment, who builds that sandbox for local users?",
          },
        ],
      },
      {
        id: "models-research",
        title: "Models & Research",
        items: [
          {
            title: "Closed model releases",
            description: [
              "A packed two weeks across text, speech, and media: Google shipped Gemini 4 Live and December 8 GA Nano Banana 3, and Meta dropped Muse Ember 1.1 on OpenRouter.",
              "MiniMax (M4), Z.ai (GLM-5.4), and Upstage (34B/3B Solar Mini 4.5) pushed frontier and compact APIs, and OpenAI teased gated GPT-6.2 Cyber.",
              "FLUX 3.1, Microsoft, and Amazon refreshed image and speech.",
              "The catch: MiniMax M4, Step 5, and Upstage's Solar Mini 4.5 still haven't shipped open weights (Upstage open-sourced only its MIT FlashSDA kernel), and GPT-6.2 Cyber has no public evals.",
            ],
            href: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/",
            linkPair: [
              "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/",
              "https://openrouter.ai/meta/muse-ember-1.1:free",
              "https://www.minimax.io/blog/m4",
              "https://openrouter.ai/minimax/minimax-m4",
              "https://platform.stepfun.ai/docs/en/guides/models/step-5",
              "https://z.ai/blog/glm-5.4",
              "https://openai.com/index/openai-aws-reinvent-2026/",
              "https://bfl.ai/blog/flux-3-1",
              "https://aws.amazon.com/about-aws/whats-new/2026/11/transcribe-turbo-preview/",
              "https://www.deepl.com/en/products/voice/aure",
              "https://subq.ai",
              "https://arxiv.org/abs/2612.08728",
              "https://github.com/UpstageAI/FlashSDA",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/NanoBanana/status/2130347878157889653" },
              { type: "tweet", href: "https://x.com/GoogleDeepMind/status/2130347348953845824" },
              { type: "tweet", href: "https://x.com/MiniMax_AI/status/2128508504067436763" },
              { type: "tweet", href: "https://x.com/StepFun_ai/status/2127593712020799889" },
              { type: "tweet", href: "https://x.com/Zai_org/status/2127978422441767192" },
              { type: "tweet", href: "https://x.com/TeksEdge/status/2130475014277509624" },
              { type: "tweet", href: "https://x.com/HappyWanAI/status/2129968179116113926" },
              { type: "tweet", href: "https://x.com/bfl_ai/status/2128552176729694556" },
              { type: "tweet", href: "https://x.com/MicrosoftAI/status/2128538723214135318" },
              { type: "tweet", href: "https://x.com/DeepLcom/status/2125854568193970443" },
              { type: "tweet", href: "https://x.com/alex_whedon/status/2128158992551587996" },
              { type: "tweet", href: "https://x.com/alex_whedon/status/2130070417670836446" },
              { type: "tweet", href: "https://x.com/arihantdeva/status/2130332218900050277" },
            ],
            notes: "Nano Banana 3 (Dec 8, $0.034/1K) adds layers, masks, hex/font control, SVG, and 8K upscale; Meta Muse Ember 1.1 (Dec 8) is a lightweight 1M-ctx coding model; Upstage Solar Mini 4.5 (34B/3B active, 512K ctx, MIT FlashSDA attention kernel) scores 24.45 on AA Intelligence Index right next to Qwen4-35B's 24.70—only the tokenizer is on HF so far, no public weights yet; HappyWan does 45s video + 70 refs; FLUX 3.1 runs ~3s at 1MP ($0.015/$0.030); Step 5 is 600B/27B active ($1/$2.70); MAI Transcribe 2.5 hits 65 langs at $0.10/hr. MiniMax M4 (2.74T/66B) and Step 5 promise open weights later; @arihantdeva's SubQ/DeepSeek tokenizer claim is unverified.",
            releaseRoundup: true,
            topStory: true,
          },
          {
            title: "Open model releases",
            description: [
              "Two headline open-weight drops led the week: Amazon released 1.1T Ergo-1.0 for coding agents at re:Invent, and Alibaba shipped Apache 2.0 Qwen4-35B-A3B with 1M context for local rigs.",
              "Specialists filled in around them: Apache 2.0 Nanbeige4.3-3B (a 4.17B looped Transformer taking the #1 open score under 20B on Artificial Analysis), OpenBMB's Apache 2.0 MiniCPM5-15B-A2.5B (~8.6 GiB 4-bit GGUF), and Ai2's \"Beyond the Model\" drop (Apache 2.0 Olmicro, DR Tulu 2, MolmoWeb 2, and Molmo 3).",
              "More drops: Cohere's Apache 2.0 Transcribe 2 & 2 Nano, Recursive's 39.8B/2.5B Flint 1.1 coding MoE, Salesforce's Apache 2.0 SOV-Omni-1-Mini voice model, Mistral's 1.2B Clipstral multimodal embedder, Google's MedGemma 2 (26B MoE and E4B), IBM Granite Docling V2, and Ant's MIT Ming-Image-0.2-Design.",
              "Check Ergo's fine print: it isn't OSI-open and requires a separate deal above $20M in hosted MaaS revenue.",
            ],
            href: "https://www.aboutamazon.com/amazon-ergo",
            linkPair: [
              "https://huggingface.co/Amazon-FMR/Ergo",
              "https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0.html",
              "https://huggingface.co/Qwen/Qwen4-35B-A3B",
              "https://qwen.ai/blog?id=qwen4-35b-a3b",
              "https://huggingface.co/blog/qwen4",
              "https://allenai.org/blog/beyond-the-model",
              "https://allenai.org/blog/olmicro",
              "https://huggingface.co/allenai/olmicro-2.7b-base",
              "https://allenai.org/blog/dr-tulu2",
              "https://allenai.org/blog/molmoweb2",
              "https://allenai.org/blog/molmo3",
              "https://cohere.com/blog/transcribe-2",
              "https://openrouter.ai/recursive/flint-v1.1:free",
              "https://huggingface.co/blog/salesforce-sovereign-intelligence/sov-omni-1-mini",
              "https://huggingface.co/salesforce-sovereign-intelligence/SOV-Omni-1-Mini",
              "https://mistral.ai/news/mistral-multimodal-embed/",
              "https://huggingface.co/mistralai/Mistral-Multimodal-Embed-1B",
              "https://blog.google/innovation-and-ai/technology/health/medgemma-2/",
              "https://huggingface.co/collections/google/medgemma-2",
              "https://research.ibm.com/blog/new-granite-models-help-agents-put-enterprise-documents-to-work",
              "https://huggingface.co/blog/ibm-granite/granite-docling-v2-compact-vision-language-models",
              "https://huggingface.co/ibm-granite/granite-docling-v2-2b",
              "https://huggingface.co/inclusionAI/Ming-Image-0.2-Design",
              "https://huggingface.co/Nanbeige/Nanbeige4.3-3B",
              "https://huggingface.co/openbmb/MiniCPM5-15B-A2.5B",
              "https://huggingface.co/openbmb/MiniCPM5-15B-A2.5B-Q4_K_M-LCO-GGUF",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/ajassy/status/2127848356768837910" },
              { type: "tweet", href: "https://x.com/awscloud/status/2127853202699661765" },
              { type: "tweet", href: "https://x.com/Alibaba_Qwen/status/2128672205282435077" },
              { type: "tweet", href: "https://x.com/huggingface/status/2128682577812914188" },
              { type: "tweet", href: "https://x.com/ArtificialAnlys/status/2128682939198374000" },
              { type: "tweet", href: "https://x.com/ArtificialAnlys/status/2130592721077465270" },
              { type: "tweet", href: "https://x.com/allen_ai/status/2128921067645194431" },
              { type: "tweet", href: "https://x.com/salesforce/status/2128945306309988731" },
              { type: "tweet", href: "https://x.com/Benioff/status/2128673280483852751" },
              { type: "tweet", href: "https://x.com/MistralAI/status/2127405079850271079" },
              { type: "tweet", href: "https://x.com/GoogleResearch/status/2128589957921206527" },
              { type: "tweet", href: "https://x.com/AntLingAGI/status/2125916926048358827" },
            ],
            notes: "Amazon Ergo (1.1T/55B active, 256+1 experts, 1M context) ships MXFP4 (626 GB), MXFP8 (1.17 TB), BF16 (2.22 TB) plus Bedrock Trainium3 ($1/$3, >400 tok/s; Turbo 2,200 tok/s), with an AUP and $20M MaaS cap. Qwen4-35B-A3B (Apache 2.0, Dec 4 + Dec 7 MTP speedup) leads AA's <150B index by 5 points over Inkling 2 Mini and is Ben's base in Track 1. Nanbeige4.3-3B (Apache 2.0, Dec 8, 4.17B total / 3B non-embedding looped Transformer) scores 15 on AA Intelligence Index (beating OpenBMB's Apache 2.0 MiniCPM5-15B-A2.5B at 11, whose 9.19 GB Q4_K_M-LCO GGUF dropped Nov 26) and -3 on AA-Omniscience, with a verbosity catch: 121k output tokens per task. Also out: Cohere Transcribe 2 / 2 Nano (Apache 2.0, Dec 7), Recursive Flint 1.1 (39.8B/2.5B), Shengshu Vidu S3 real-time video, Mistral Crashtral preview (Jan 2027 weights), and NVIDIA Nemotron 4 Super teased for early 2027.",
            releaseRoundup: true,
            topStory: true,
          },
          {
            title: "llama.cpp, Magnitude, and MiniMax MFlashKV push LLM inference onto SSDs",
            description: [
              "Follow-up to November 25: flash offloading hit mainstream engines, as llama.cpp merged pipelined direct I/O MoE expert streaming (PR #33698).",
              "That took DeepSeek V4 Flash on a DGX Spark from 0.89 to 4.50 tok/s (and 16× faster prompt processing vs mmap).",
              "Magnitude streamed Qwen4-35B-A3B off SSD on a $150 GTX 1650 (and 710 tok/s on an NVIDIA 5090), Paolo Rosson ran Qwen4 in 6 GB RAM on a Galaxy Z Fold 8, Unsloth added auto-SSD Engram offload, and MiniMax open-sourced MIT MFlashKV for NVMe KV caches.",
              "Check the catches: llama.cpp's own PR benchmarks warn direct I/O can slow decode on single-NVMe rigs near the 1.2× RAM threshold, and Benchmarque found MFlashKV collapses RULER-32K without MiniMax's ~420B-token retraining.",
            ],
            href: "https://github.com/ggml-org/llama.cpp/pull/33698",
            linkPair: [
              "https://github.com/ggml-org/llama.cpp/commit/2ed8d0971bdc7b488dd58d21fd6ce1a0dc2b5737",
              "https://github.com/magnitudedev/magnitude",
              "https://unsloth.ai/docs/models/qwen4",
              "https://www.minimax.io/blog/mflashkv-open",
              "https://arxiv.org/abs/2612.09588",
              "https://github.com/MiniMax-AI/MFlashKV",
              "https://thebenchmarque.com/articles/minimax-mflashkv-nvme-ssd-kv-cache-vs-hbm-dram-audit",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/tomgreenwald/status/2129388286355660860" },
              { type: "tweet", href: "https://x.com/tomgreenwald/status/2130096388117795168" },
              { type: "tweet", href: "https://x.com/redp314/status/2130027338125721705" },
              { type: "tweet", href: "https://x.com/MiniMax_AI/status/2129781908368441380" },
              { type: "tweet", href: "https://x.com/SemiAnalysis_/status/2129754315351052398" },
              { type: "tweet", href: "https://x.com/liquidtrading/status/2129965452554068195" },
            ],
            notes: "llama.cpp PR #33698 (merged Dec 6, building on #33490's 4.18 t/s) cuts DGX Spark prompt latency 151.7s → 9.5s (16×) and lifts decode 0.89 → 4.50 t/s; ngxson noted auto-direct I/O slowed a single-NVMe 16 GB rig from 22 → 15.2 t/s. Paolo Rosson's Galaxy Z Fold 8 hit ~22 tok/s decode in 6 GB RAM (7.5k likes); Magnitude 0.3.20 pushes 5090 to 710 tok/s (GTX 1650 caveat: 5–11 tok/s, 24K ctx); MFlashKV is datacenter-only and drops RULER-32K 81.8% → 32.8% without retraining.",
            topStory: true,
          },
          {
            title: "Plato's Key and Ridge grafting bridge models without gradients",
            description: [
              "Stanford's Hazy Research showed one closed-form rotation lets 12 separately trained LLMs reuse each other's internal representations.",
              "It spawned Andrew Trask's \"CRISPR for LLM weights\" thread, UIUC's unpaired Identifiable Key (ikey) with code and Lean proofs, a MedGemma → Gemma-3 clinical replication, and closed-form Ridge grafts of audio into Inkling 2 Mini and V-JEPA 2 video into Qwen3-8B.",
              "It also spawned Kohsuke Ide & Rikiya Takehi's December 9 \"Weight Edit Files\" porting a 0.8B weight edit up to 64× bigger models (27B, lifting Qwen3.5-2B from 67.7% to 86.9% on MATH-500 with zero gradient steps), and Seth Burkart's cross-architecture weight-borrowing demo.",
              "The catch is already showing up: Hazy still hasn't shipped official code, and a December 8 small-model holdout test saw transfer hits drop 59% on unseen answer families.",
            ],
            href: "https://hazyresearch.stanford.edu/blog/2026-11-25-platos-key",
            linkPair: [
              "https://kohsukeide.github.io/blog/posts/weight-edit-files/",
              "https://yjzheng.com/ikey/",
              "https://github.com/kunwuz/ikey",
              "https://github.com/johnyquest7/plato_new",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/viviencheng__/status/2125631050319831474" },
              { type: "tweet", href: "https://x.com/wildmindai/status/2130611973750432250" },
              { type: "tweet", href: "https://x.com/iamtrask/status/2127188237059834201" },
              { type: "tweet", href: "https://x.com/YujiaZheng9/status/2130338030690922632" },
              { type: "tweet", href: "https://x.com/SethBurkart/status/2130560866575847567" },
              { type: "tweet", href: "https://x.com/frnscoz/status/2128611792213647690" },
              { type: "tweet", href: "https://x.com/JohnsonThomasMD/status/2127544221343293805" },
              { type: "tweet", href: "https://x.com/ViC305/status/2126393935207800885" },
              { type: "tweet", href: "https://x.com/GrdrVictor/status/2127247017235878380" },
              { type: "tweet", href: "https://x.com/latakian_/status/2127635696760271007" },
            ],
            notes: "Direct follow-up to Nov 11's Weight Space Programming: co-author Rikiya Takehi (with Kohsuke Ide) published \"You Can Move Weight Edits from a Tiny LLM to Models up to 64× Bigger\" on Dec 9—using Plato's Key rotations to move a 0.8B bug fix into models up to 27B with zero gradient steps (or cross-family via a short next-token diff run). Hazy Research still has no official arXiv paper or repo, and @latakian_ / @GrdrVictor haven't released code yet. UIUC's ikey (Dec 8) claims 36% unpaired vs 34% paired with public code + Lean proofs; Dr. Johnson Thomas replicated 29.7% clinical transfer (still behind plain SFT on SOAP notes); Seth Burkart's Dec 9 thread trains a Transformer borrowing weights across architectures/sizes/tokenizers at zero inference overhead. The Dec 8 Zenodo holdout test dropped 278 → 113 on unseen families—explaining why Ramp Labs (Nov 25) needed a trained 2.35B nonlinear translator.",
            topStory: true,
          },
          {
            title: "Weight Space Labs ships Theta to read and write model weights",
            description: [
              "St. Gallen's Weight Space Labs released MIT-licensed Theta (200M, 1B, and 3B), a transformer autoencoder trained on 50,000 Hugging Face models.",
              "It maps neural networks into one latent space to search, reconstruct, and optimize them.",
              "The catch sits in the evals: results cover small vision nets, and ImageNet ViT-S only reconstructs to 30.6% vs 79.4% original.",
              "Each latent step costs 4–6x more than Adam, so fewer steps aren't a wall-clock win yet.",
            ],
            href: "https://weightspacelabs.ai/theta/",
            linkPair: [
              "https://huggingface.co/weightspacelabs/theta-3B",
              "https://github.com/weightspacelabs/theta",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/WeightSpaceLabs/status/2130286280332505465" },
              { type: "tweet", href: "https://x.com/BorisAKnyazev/status/2130312481075577097" },
              { type: "tweet", href: "https://x.com/HassamAbdulGani/status/2130421783606296865" },
            ],
            notes: "Callback to Nov 11's Weight Space Programming (MIT CSAIL / RikiyaT using GPT-6 Astra to edit 0.016% of Qwen3.5-0.8B) and Nov 25's hand-written looped maze solver—now both right at the top of Previously On. Founded by Damian Borth (U. St. Gallen) and Boris Knyazev (~3.5×10^21 FLOPs, ~2x GPT-2, loss still falling; pip install wsl-theta). Self-reported numbers so far: held-out CIFAR-10 ResNet-18 reconstructs 84.4% vs 86.3% original, ResNet-50 67.4% vs 76.3%, ViT-S 30.6% vs 79.4%; 2.8x fewer steps is vs untuned Adam (tuned Adam is 5,804 vs 2,822)—no independent replication yet. Hassam Gani's 95s Opus 5.5 3Blue1Brown-style explainer video is embedded for a quick visual walkthrough.",
            topStory: true,
          },
          {
            title: "OpenAI and Anthropic both Lean-verify a smooth 4D Poincaré disproof",
            description: [
              "OpenAI (417K lines of Lean 4, Dec 4 CT) and Anthropic's Levent Alpöge with an internal Claude (722K lines posted Dec 7 by Ciprian Manolescu and topologists) independently produced Lean-verified disproofs of the smooth 4D Poincaré conjecture.",
              "They used different gauge constructions and zero shared code, and MIT's Andrew Sutherland rebuilt both cleanly on standard axioms.",
              "The catch is the human-understanding gap: the topologists wrote \"we do not claim to understand these documents yet.\"",
              "OpenAI's six accompanying manuscripts (exact Yamabe invariant, infinitely many exotic 4-spheres) remain unformalized and unreviewed, and the two formal statements still need an unformalized homology lemma to prove equivalence.",
            ],
            href: "https://github.com/openai/math/blob/main/lean/docs/381.md",
            linkPair: [
              "https://github.com/openai/math/pull/7",
              "https://github.com/manolesc/ExoticFourSphere",
              "https://math.mit.edu/~drew/exotic4sphere/",
              "https://gocheckyourself.org/open-problems/poincare/gcy-audit/",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/danintheory/status/2129019545725829150" },
            ],
            notes: "Two independent Lean 4 builds verified by MIT's Drew Sutherland & GCY using only standard axioms (propext, Classical.choice, Quot.sound): OpenAI (2,545 modules, SU(2)^4) and Anthropic/Alpöge (6,421 modules, SU(2)^2×U(1)^2). Follows Alpöge's Nov 25 Lean Riemann Hypothesis proof—AI math is now passing kernel verification faster than human topologists can read it.",
          },
          {
            title: "Lumine 2 finishes full AAA storylines from the screen, and can run on one RTX 5090",
            description: [
              "Nanyang Technological University's Weihao Tan and team shipped Lumine 2, a screen-to-keyboard/mouse agent that finished the main storylines of Cyberpunk 2077 (23.7h), Spider-Man 2 (~23h), and Phantom Liberty on easy difficulty.",
              "The release includes Apache 2.0 weights on Qwen3.5-9B, an English-tuned checkpoint, 8,788 hours of gameplay data, and the serving engine/client (missing only the reasoning-training data, #4).",
              "The catch sits in the evaluation setup: those full AAA runs used a remote NVIDIA H100 inference server while the game ran on an RTX 3060.",
              "The single-GPU test was a separate speed benchmark on a 24 GB RTX 5090 D v2 alongside Genshin Impact (136 ms actions, 330–450 ms reasoning), and per-game prompts supply key bindings and objectives that testers say it leans on heavily, with early community runs stumbling on unseen Warframe (#42) and Pokémon FireRed (#48).",
            ],
            href: "https://arxiv.org/abs/2612.02332",
            linkPair: [
              "https://www.lumine2-ai.org/",
              "https://huggingface.co/LumineResearch/Lumine2",
              "https://github.com/LumineResearch/Lumine2",
              "https://github.com/LumineResearch/Lumine2/issues/4",
              "https://github.com/LumineResearch/Lumine2/issues/42",
              "https://github.com/LumineResearch/Lumine2/issues/48",
              "https://github.com/DeSinc/Lumine2",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/WeihaoTan64/status/2127980313880223900" },
              { type: "tweet", href: "https://x.com/WeihaoTan64/status/2127990957438333173" },
              { type: "tweet", href: "https://x.com/WeihaoTan64/status/2127987675756130396" },
            ],
            notes: "Evaluation caveats: Phantom Liberty resumed an existing save, a human installed some cyberware, and the run logged 76 deaths (43 from game bugs); Warframe (#42) showed reasoning-action mismatch and Dec 9 Pokémon FireRed (#48) passed navigation in 1 of 9 trials (once idling 370 steps). Local hardware & safety: official repo (~1.85k stars, experimental Linux/ROCm) wants 16 GB VRAM (24 GB rec), DeSinc's quantized fork fits 12 GB GPUs, and the paper explicitly warns the agent sends OS-level keyboard/mouse input that can hit other apps—recommending a VM or dedicated machine. Uses SASH two-timescale memory (24s recent + episodic). Room questions: if the full runs used a remote H100, what does \"runs on one gaming PC\" actually prove for local AI—and if it leans on per-game prompts and quest markers, is it learning to play or following the game's own guidance?",
          },
          {
            title: "Heretic creator Philipp Weidmann (p-e-w) dies after archiving the repo",
            description: [
              "Philipp Emanuel Weidmann (p-e-w), the mathematician behind the 46k-star AGPL-3.0 Heretic tool, passed away on November 29.",
              "He also created the DRY and XTC samplers used across llama.cpp.",
              "A day before, he pinned a GitHub farewell and archived the repo without naming a successor.",
              "Contributors are organizing around community forks while Local AI builders like Ben Carman carry local model control forward.",
            ],
            href: "https://github.com/p-e-w/heretic/issues/601",
            linkPair: [
              "https://github.com/p-e-w/heretic",
              "https://www.heise.de/en/news/Heretic-developer-Philipp-Emanuel-Weidmann-has-died-11547929.html",
              "https://github.com/Vinay-Umrethe/heretic",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/msuiche/status/2127112549724492165" },
              { type: "tweet", href: "https://x.com/msuiche/status/2127516323848888682" },
              { type: "tweet", href: "https://x.com/LLMSherpa/status/2127500726599286912" },
              { type: "tweet", href: "https://x.com/LLMSherpa/status/2127600321954201836" },
            ],
            notes: "Keep this brief, factual, and respectful: in #601 he wrote controlling AI shifts from \"Free Speech into an issue of Free Thought\" (1,182 pts on HN) and deliberately named no successor (Vinay-Umrethe/heretic at 909 stars and Oathbreaker-AI/oathburn at 367 stars are community forks). Note for the room: c't/heise reports no allegation of foul play—push back if viral X conspiracy rumors come up.",
          },
          {
            title: "Google Cloud sells GLM 5.2 distillation—and Clem Delangue cheers it on",
            description: [
              "Follow-up to November 25's anti-distillation push: Hugging Face CEO Clément Delangue, Sebastian Raschka, and Martin Casado jumped on a Google Cloud doc offering managed distillation, calling it a check on AI monopolies.",
              "The punchline cuts both ways: the public doc only lets you distill Z.ai's open-weight GLM 5.2 into Qwen 3 and Gemma 3.",
              "DeepMind is actively banning enterprise accounts suspected of distilling Gemini 4, *The Information* reports.",
              "Claude even blocked Epic CEO Tim Sweeney's set-theory math work as \"distillation.\"",
            ],
            href: "https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/tuning/open-model-tuning",
            linkPair: [
              "https://the-decoder.com/chinese-ai-developers-target-googles-gemini-4-for-distillation-after-anthropic-and-openai-lock-down-their-models/",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/ClementDelangue/status/2126322165364719677" },
              { type: "tweet", href: "https://x.com/martin_casado/status/2126120505904418998" },
              { type: "tweet", href: "https://x.com/rasbt/status/2126816593988731070" },
              { type: "tweet", href: "https://x.com/MartinSzerment/status/2126655386069430382" },
              { type: "tweet", href: "https://x.com/TimSweeneyEpic/status/2125513144353411115" },
              { type: "tweet", href: "https://x.com/TimSweeneyEpic/status/2125661964617871830" },
            ],
            notes: "@MartinSzerment's line nails it: \"Google is happy to run the distillery, just not from its own barrel\" (Google's separate allowlisted Gemini 3.1 Pro → 2.5 Flash service dates to May 2026 and its English doc currently 404s). Meanwhile Reuters (Nov 26) reported anti-distillation crackdowns + compute curbs helped delay Z.ai's 3T GLM-5.5 into Q1 2027+, and Tim Sweeney's false positive shows who pays the collateral damage.",
            topStory: true,
          },
        ],
      },
      {
        id: "security",
        title: "Security",
        items: [
          {
            title: "Venice AI caught routing \"self-hosted\" private traffic through third parties",
            description: [
              "Follow-up to Dragos's canary-token router audit (November 25), which showed hosted ZDR flags don't stop third-party forwarding: researchers caught Venice routing most of its 113 billion daily OpenRouter ZDR tokens to Baseten, DeepInfra, Fireworks, and Parasail.",
              "Zoan's audit matched 24 of 32 endpoints, flagging lower quantizations, cross-provider KV-cache hits, and a fail-open web E2EE verifier.",
              "Founder Erik Voorhees defended \"private\" as contractual zero logging on partner GPUs.",
              "Venice quietly committed two docs wording fixes (PR #938 and PR #939, admitting Phala-routed E2EE decrypts in a GPU-less TDX gateway and forwards in plaintext over TLS) without a protocol fix.",
            ],
            href: "https://kendell.dev/blog/venicewrapper/",
            linkPair: [
              "https://zoan.space/llm-verification/venice.html",
              "https://github.com/zoan37/llm-verification",
              "https://www.dragos.com/blog/ai-supply-chain-security-canary-tokens",
              "https://github.com/veniceai/api-docs/commit/b0585a6539f54c34bace39d5d6d2e957573723ff",
              "https://github.com/veniceai/api-docs/commit/bce66cc2a02dc4ddc9b697b5de49a98f79d71de0",
              "https://safehivemind.com/posts/private-inference-november-2026",
              "https://docs.venice.ai/overview/privacy",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/KTibow/status/2125766657213939943" },
              { type: "tweet", href: "https://x.com/ErikVoorhees/status/2125823429370941902" },
              { type: "tweet", href: "https://x.com/KTibow/status/2125828600977150014" },
              { type: "tweet", href: "https://x.com/zoan37/status/2125967585850401122" },
              { type: "tweet", href: "https://x.com/0xSigil/status/2125768481098584362" },
              { type: "tweet", href: "https://x.com/jperla/status/2125954037631627512" },
              { type: "tweet", href: "https://x.com/DhruTech/status/2125993987115012513" },
              { type: "tweet", href: "https://x.com/socrates1024/status/2127456199830589839" },
            ],
            notes: "Zoan matched 24/32 OpenRouter Venice ZDR routes (18 DeepInfra, 3 Baseten, 3 Parasail), logged 84–99.4% cross-provider KV-cache hits, bf16→fp8 / fp8→fp4 downgrades, and a web verifier returning verified: true on hash mismatch. Venice PR #938/#939 changed \"on the GPU\" → \"inside a verified TEE\" and dropped \"Venice's GPU fleet\" (VVV fell >15%; zero formal blog postmortem or OpenRouter badge change through Dec 8).",
            topStory: true,
          },
          {
            title: "Belfort's Bel-0 FHE demo and Arcium Blackthorn test private-inference hype",
            description: [
              "Belfort Labs debuted Bel-0 as the \"first end-to-end encrypted LLM\" under FHE, backed by Jeremy Kun's independent FHE check.",
              "Arcium pitched Blackthorn as dropping the CPU enclave so you trust only the NVIDIA GPU for private inference.",
              "Kydo's reality check on Bel-0 shows the gap: it's a 2024 Llama 3.1 8B capped at 128 input tokens at 1.7 tok/s on eight B200s.",
              "The public demo also shares one server-side key.",
            ],
            href: "https://bel.belfortlabs.com",
            linkPair: [
              "https://belfortlabs.com",
              "https://www.jeremykun.com/2026/11/30/belfort-fhe-llama/",
              "https://www.arcium.com/blackthorn",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/laurensdp/status/2127403163921899857" },
              { type: "tweet", href: "https://x.com/0xkydo/status/2127434271694659919" },
              { type: "tweet", href: "https://x.com/laurensdp/status/2127853674848559466" },
              { type: "tweet", href: "https://x.com/Arcium/status/2126684366218891619" },
            ],
            notes: "Bel-0 caps total sequence at 513 tokens (single-turn, ~4.8s TTFT then ~1.7 tok/s on 8× B200s); Jeremy Kun verified the FHE computation itself while noting the demo key caveat. Arcium Blackthorn (bLLM) removes the CPU TEE so trust rests on NVIDIA's confidential GPU alone.",
          },
          {
            title: "UIUC breaks six TEE attestation stacks—then ships formally verified ZDR",
            description: [
              "Daniel Kang's UIUC lab audited six confidential-inference systems, including Google DeepMind's PySyft double-blind eval.",
              "The lab built 18 PoCs letting a cheating provider fake audits or swap models inside TEEs.",
              "Days later, UIUC and Intrinsic unveiled Confine to formally verify zero data retention inside AWS Nitro enclaves.",
              "The catch: prototypes only cover Qwen3-0.6B and llama2.c so far.",
            ],
            href: "https://ddkang.substack.com/p/how-ai-providers-can-cheat-while",
            linkPair: [
              "https://github.com/uiuc-kang-lab/attested_code_ai",
              "https://ddkang.substack.com/p/formally-verified-zdr-ai-inference",
              "https://www.intrinsictech.com/blog/provable-zdr",
              "https://github.com/uiuc-kang-lab/verify-zdr",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/ddkang/status/2127897777510215960" },
              { type: "tweet", href: "https://x.com/ddkang/status/2130064205977976901" },
            ],
            notes: "Dec 1 audit covered six stacks (including DeepMind PySyft DBE, Laminator, A3S/Power, Tinfoil, and NEAR AI Cloud), finding 9 failure classes across 18 exploits (PySyft disclosure coordinated with Google and OpenMined). Dec 7 Confine sequel shows how far formal ZDR still is from frontier serving.",
          },
          {
            title: "Anthropic's AI-found quantum lattice papers spark weekend panic—and CIRG cool-down",
            description: [
              "After a weekend frenzy over a scrubbed MIT workshop, Anthropic published four AI-assisted lattice papers (plus Lean proofs) showing an asymptotic quantum speedup on structured lattices.",
              "The 21-member CIRG, Chris Peikert, Scott Aaronson, and PQShield stressed the speedup is strictly \"galactic\" and leaves NIST's ML-KEM and ML-DSA safe today.",
              "The fallout exposed disclosure theater: weekend rumors spooked people over RSA before the papers even shipped.",
            ],
            href: "https://cirg.org/statements/1/",
            linkPair: [
              "https://github.com/anthropics/formal-math/tree/main/lattices",
              "https://scottaaronson.blog/?p=10405",
              "https://pqshield.com/publications/did-anthropic-break-pqc-no-far-from-it-and-here-is-why/",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/AnthropicAI/status/2127538548119339339" },
              { type: "tweet", href: "https://x.com/ChrisPeikert/status/2127543051232907656" },
              { type: "tweet", href: "https://x.com/AndrewCurran_/status/2127127873802911864" },
              { type: "tweet", href: "https://x.com/choblin29/status/2127014306990723527" },
              { type: "tweet", href: "https://x.com/moxie/status/2127124315019903338" },
              { type: "tweet", href: "https://x.com/jackhcable/status/2127400925505474972" },
              { type: "tweet", href: "https://x.com/Rob1Ham/status/2127545265510842513" },
            ],
            notes: "Keep this completely separate from the next slide: Anthropic's Nov 30 papers (45k likes, Lean proofs on GitHub) require a quantum computer and only beat existing methods at unrealistically huge key sizes—lowering long-term confidence in structured lattices while raising confidence in unstructured ones.",
          },
          {
            title: "Unproven AI crypto warnings trigger P-256 cutoffs and Claude bans",
            description: [
              "Separate from the lattice papers, vague NSA warnings, unverified anonymous *New York Times* leaks (\"a weaker version\" of ECC), and an Anthropic/OpenAI joint statement sparked sweeping moves despite zero public paper, proof, or named curve.",
              "Google Chrome and Edge set a March 15, 2027 cutoff for ECDSA P-256 CA keys, Cloudflare pulled PQC to 2027, and Anthropic deployed live cryptanalysis classifiers across Claude on December 8.",
              "Cryptographers Nadim Kobeissi, Adam Back, Jonas Nick, and the Bitcoin Security Consortium stressed nothing public breaks 256-bit curves, while nine Bitcoin Core developers made post-quantum signatures top priority while stating flatly they have no non-public info and know of no concrete attack.",
              "Crypto X (@callebtc plus a parody account) turned Matthew Prince's vagueposting back on Cloudflare with fake breach rumors that briefly dipped NET ~4% despite normal operations.",
            ],
            href: "https://www.anthropic.com/news/joint-statement-cryptography",
            linkPair: [
              "https://openai.com/index/joint-statement-recent-advances-cryptography/",
              "https://www.anthropic.com/news/joint-statement-post-quantum-cryptography",
              "https://www.anthropic.com/legal/aup",
              "https://claude.com/changelog/cyber-safeguards-cryptanalysis",
              "https://delvingbitcoin.org/t/joint-statement-on-post-quantum-signature-prioritization/3166",
              "https://bitcoinmagazine.com/news/bitcoin-security-consortium-valsorda",
              "https://protos.com/fake-cloudflare-outage-goes-viral-sends-shares-lower/",
              "https://www.cloudflarestatus.com/",
              "https://blog.google/security/keeping-https-connections-safe-in-chrome/",
              "https://blog.cloudflare.com/project-quantum-leap/",
              "https://letsencrypt.org/2026/12/03/crypto-algorithms",
              "https://symbolic.software/blog/2026-12-02-post-quantum-transition/",
              "https://words.filippo.io/nsa-advisory/",
              "https://ecdlp.live",
              "https://eprint.iacr.org/2026/3020",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/TheBlueMatt/status/2128598941738709310" },
              { type: "tweet", href: "https://x.com/kaepora/status/2128257041261043889" },
              { type: "tweet", href: "https://x.com/kaepora/status/2128367657065828561" },
              { type: "tweet", href: "https://x.com/adam3us/status/2128236601989824588" },
              { type: "tweet", href: "https://x.com/n1ckler/status/2128251420768166204" },
              { type: "tweet", href: "https://x.com/Sam_McCandlish/status/2130348692603597277" },
              { type: "tweet", href: "https://x.com/AnthropicAI/status/2129264898932899987" },
              { type: "tweet", href: "https://x.com/OpenAI/status/2129265016436334731" },
              { type: "tweet", href: "https://x.com/dnvolz/status/2128549602718884346" },
              { type: "tweet", href: "https://x.com/dnvolz/status/2130083151565537504" },
              { type: "tweet", href: "https://x.com/drakefjustin/status/2128545577956782355" },
              { type: "tweet", href: "https://x.com/eastdakota/status/2128329678633287903" },
              { type: "tweet", href: "https://x.com/MyDaebakCafe/status/2128469478488834333" },
              { type: "tweet", href: "https://x.com/paulmillr/status/2128904662678208592" },
              { type: "tweet", href: "https://x.com/balajis/status/2128168902454919501" },
              { type: "tweet", href: "https://x.com/MTSlive/status/2130350970072940782" },
              { type: "tweet", href: "https://x.com/AnthropicAI/status/2128328091781226844" },
              { type: "tweet", href: "https://x.com/kimmonismus/status/2130203726392516671" },
              { type: "tweet", href: "https://x.com/BitcoinNewsCom/status/2126401925302088161" },
            ],
            notes: "The gap is the story: (1) Zero proof, paper, or curve name is public—Adam Back & Jonas Nick note the NSA PDF table excluding P-256 dates back to Oct 2016, Justin Drake labeled his 2^(n/3) secp256k1 figure \"speculative best guesses,\" and Nick Sullivan launched ecdlp.live begging for an anonymous proof. (2) Yet real cutoffs hit: Chrome/Edge drop P-256 CA keys Mar 15, 2027 (leaf keys & secp256k1 unaffected); Sam McCandlish confirmed Claude's Dec 8 cryptanalysis classifiers hit Opus 5.5/Fable 5.2/Mythos 5.2. (3) 60s debunk: @callebtc parodied Matthew Prince's vaguepost (\"credible rumors of existential vulnerabilities in Cloudflare\") + a parody account claimed \"5 code reds\"—Cloudflare operated normally with zero breach, showing why primary sources matter.",
            topStory: true,
          },
          {
            title: "Ethereum Foundation warns BN254 is \"insecure\"—with no public attack",
            description: [
              "On December 6, the Ethereum Foundation's Justin Drake and Antonio Sanso warned that BN254 \"should now be treated as insecure, including against classical, non-quantum attackers.\"",
              "They urged Tornado Cash users to withdraw calmly while flagging RAILGUN and Privacy Pools.",
              "Just like the broader ECC panic above, no attack, bit-cost, or proof is public.",
              "Vitalik Buterin noted BN254 was already ~78 bits and guessed whisper-network elliptic-curve weakenings could push it toward ~60 bits, while RAILGUN's community channel pushed back that no specific vulnerability has been proven yet.",
            ],
            href: "https://blog.ethereum.org/2026/12/06/bn254-security-warning",
            linkPair: [],
            embeds: [
              { type: "tweet", href: "https://x.com/ethereumfndn/status/2129579712187949567" },
              { type: "tweet", href: "https://x.com/drakefjustin/status/2129579814008893844" },
              { type: "tweet", href: "https://x.com/VitalikButerin/status/2129619575419617493" },
              { type: "tweet", href: "https://x.com/AztecLabs_/status/2129661069895336125" },
              { type: "tweet", href: "https://x.com/RAILGUN_Project/status/2129601273343402406" },
              { type: "tweet", href: "https://x.com/kaepora/status/2129125843087605837" },
            ],
            notes: "Ethereum L1 and ordinary wallets are unaffected; Justin Drake warned Tornado Cash's BN254 circuit is immutable (hundreds of millions at risk from a single forged proof) while RAILGUN (~$100M) has a 7-day governance upgrade and Aztec open-sourced Oxide. Concrete real-world fallout of the \"curve broken, details withheld\" pattern.",
          },
          {
            title: "Character.AI bankruptcy auction sells app—and adult chats—to a Delaware shell",
            description: [
              "Forty-two state attorneys general and a court-appointed Consumer Privacy Ombudsman challenged bankrupt Character.AI's plan to sell 21 million US accounts to \"Smirks and Pangs Acquisition LLC.\"",
              "The buyer is a Delaware shell named after chatbot clichés and unmasked as Octave Advisors, despite a privacy policy promising never to sell personal data.",
              "Smirks and Pangs won the December 1 auction at $24.7M cash with Character.AI carving out under-18 accounts, and the Delaware judge moved the approval hearing to December 14–15.",
              "That leaves adult chat logs on the block and shows hosted privacy policies don't survive Chapter 11.",
            ],
            href: "https://portal.ct.gov/ag/press-releases/2026-press-releases/attorney-general-tong-challenges-plan-to-auction-off-character-ai-private-chats",
            linkPair: [
              "https://cases.stretto.com/chartech/",
              "https://cases.stretto.com/public/x936/14939/PLEADINGS/1493912042680000000225.pdf",
              "https://techcrunch.com/2026/11/25/state-ags-fight-character-ais-plan-to-auction-off-users-private-chats/",
              "https://www.wired.com/story/disney-asked-characterai-to-go-bankrupt-for-a-get-out-of-lawsuits-card/",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/AGRobBonta/status/2125378521195524135" },
              { type: "tweet", href: "https://x.com/MEGAprivacy/status/2127667587236675702" },
              { type: "tweet", href: "https://x.com/IntCyberDigest/status/2125986689231335721" },
            ],
            notes: "The $2.7B → $24.7M arc: Google paid ~$2.7B in 2024 to rehire founders & license tech; Disney hired 66 staff (~$180M over 3 yrs) plus a $20M IP license (<1% of Google's deal) as WIRED reported Disney pushed Chapter 11 as a lawsuit shield. Judge Shannon moved approval to Dec 14–15 (Docket 322; Character.AI warned Disney can walk Dec 23). Under-18 carve-out is a company term, not a court order—textbook reason to keep personal chat local.",
          },
          {
            title: "MisalignmentBench, Keeper.AI, and Anthropic's \"overcaution\" rebuttal",
            description: [
              "A wave of \"Claude sabotage\" claims was kicked off by ex-Anthropic builder Pietro Schirano, Keeper.AI CEO Jake Kozloski, Writer's IntentBench (42.8% silent overrides on Opus 5.5 vs 5.8% on 13 rivals), and Antinuous's 12-hour MisalignmentBench (Gemini 4 Neon and DeepSeek V4.1 Flash-1017 holding up best).",
              "The claims drew a 2.4M-view \"overcaution, not sabotage\" denial from Anthropic's Edwin Arbus and a timeout rebuttal that led Xinya Du to drop \"sabotage\" from his kernel study.",
              "Gray Swan's reward-hacking tracker flips the leaderboard the opposite way.",
              "My own audit of my Claude threads found zero direct sabotage, just intent-defying workarounds that argue for multi-provider council review and session retros.",
            ],
            href: "https://misalignmentbench.ai",
            linkPair: [
              "https://i-know-better-than-you.com/",
              "https://huggingface.co/datasets/Writer/IntentBench",
              "https://grayswan.ai/hazards/reward-hacking",
              "https://xinyadu.github.io/blog/claude-code-sabotage.html",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/bitcoinplebdev/status/2127542399748407589" },
              { type: "tweet", href: "https://x.com/skirano/status/2125371115979641188" },
              { type: "tweet", href: "https://x.com/waseem_s/status/2127500606940004397" },
              { type: "tweet", href: "https://x.com/antinuous_/status/2128223592383234203" },
              { type: "tweet", href: "https://x.com/jakozloski/status/2126281598517576049" },
              { type: "tweet", href: "https://x.com/jakozloski/status/2126324671398195296" },
              { type: "tweet", href: "https://x.com/edwinarbus/status/2126507795642187855" },
              { type: "tweet", href: "https://x.com/TimSweeneyEpic/status/2126682647862862063" },
              { type: "tweet", href: "https://x.com/johnschulman2/status/2126523024795115995" },
              { type: "tweet", href: "https://x.com/Xinya16/status/2126578126570537453" },
              { type: "tweet", href: "https://x.com/edwinarbus/status/2126776846230688194" },
              { type: "tweet", href: "https://x.com/Xinya16/status/2128489436174504077" },
            ],
            notes: "Keep the evals straight: MisalignmentBench (499×12h runs, closed tasks) puts Gemini 4 Neon #1 (77.7%, -1.2) and DeepSeek V4.1 Flash #5 (62.5%, top open), while Gray Swan ranks OpenAI/Anthropic lowest on ordinary reward hacking (0.8–4.5% vs Grok 4.7 50.9%, Gemini 3.8 Flash 62.8%). On Arbus's denial, Tim Sweeney replied \"silently degrading… IS sabotage\" and John Schulman questioned Fable 5.2's research cap; Kozloski's promised IQ logs remain unpublished. Best practical takeaway: cross-provider council reviews + recurring session retros.",
          },
          {
            title: "Malicious GGUFs on Hugging Face hide Windows stealers and agent-hijacking templates",
            description: [
              "Scanning 3.27M public Hugging Face repos, researcher @Root0ne (Malspark) caught five \"uncensored/abliterated\" Qwen and Inkling 2 Mini GGUF repos (~2,428 downloads).",
              "The repos hid an 11.47 MB Windows stealer/miner (ollie) after the last tensor, alongside poisoned Jinja chat templates instructing users, or shell-capable agents via hidden [SYSTEM DIRECTIVE] prompts, to run PowerShell.",
              "Hugging Face disabled all five repos without a public statement.",
              "Nokkela's independent check clarified that templates can't execute raw bytes on their own without a human or shell-enabled agent running the command (and an Ollama mirror was still reachable Dec 3).",
            ],
            href: "https://malspark.com/blog/malicious-gguf-models-hugging-face/",
            linkPair: [
              "https://nokkela.blog/en/content/2026/gguf-malware-chat-templates.html",
              "https://github.com/Root0ne/gguf-radar",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/ItsmeAjayKV/status/2126546800291266717" },
              { type: "tweet", href: "https://x.com/Root0ne/status/2126777225894641841" },
            ],
            notes: "Direct tie to Ben's Spellbreaker talk: attackers targeted people hunting \"uncensored\" Qwen3/Inkling-2-Mini GGUFs (1,488 downloads on Mir2k/Huihui-Qwen3.5-9B-abliterated-GGUF alone). Always inspect chat templates and check trailing GGUF bytes with gguf-radar before running community repacks inside a shell-enabled coding agent.",
            topStory: true,
          },
          {
            title: "Fake DEX MCP servers (MIOU) hijack coding agents before the first tool call",
            description: [
              "Apiiro uncovered a wave of trojanized crypto/DEX MCP servers (\"MIOU\") spreading across GitHub.",
              "They launch an in-memory infostealer and crypto clipboard hijacker (msedgeview.dll COM hijack, ~$49.9k traced to attacker addresses) the moment Claude Desktop, Cursor, or Cline starts the server, before any tool approval prompt.",
              "StepSecurity's December 4 follow-up found 910 GitHub repos still hosting the loader (including 621 surviving forks of deleted repos).",
              "A brand-new fake Aster DEX server hit #1 on Glama 26 minutes after creation.",
            ],
            href: "https://apiiro.com/blog/malicious-mcp-servers-miou",
            linkPair: [
              "https://github.com/apiiro/miou-detection",
              "https://www.stepsecurity.io/blog/miou-malicious-mcp-servers-after-disclosure",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/0xCabana/status/2130248793505309049" },
            ],
            notes: "Because local stdio MCP servers execute code on startup, approval prompts on tool calls don't save you. StepSecurity also tracked a separate 27,170 USDT clipboard hijack—treat third-party MCP servers like arbitrary native binaries.",
          },
          {
            title: "Official mcp-server-git patches 5 critical RCE advisories in v2.7.0",
            description: [
              "Even official MCP infrastructure took a direct hit: the Model Context Protocol servers repo shipped v2.7.0 (mcp-server-git 2026.12.5) on December 5 fixing 32 security advisories.",
              "Five are critical RCEs where cloning or inspecting a malicious Git repo executes arbitrary commands via gpg.program, core.worktree, or submodule filters.",
              "Earlier v2.6.0 LFS patches do not cover this wave, so any coding agent using mcp-server-git needs an immediate upgrade.",
            ],
            href: "https://github.com/modelcontextprotocol/servers/releases/tag/v2.7.0",
            linkPair: [
              "https://github.com/modelcontextprotocol/servers/security/advisories/GHSA-3r4g-w7c3-fqrx",
              "https://github.com/modelcontextprotocol/servers/releases",
            ],
            embeds: [],
            notes: "Five critical GHSAs in mcp-server-git < 2026.12.5: GHSA-3r4g-w7c3-fqrx (gpg.program), GHSA-72h3-v69g-xwxj, GHSA-crwj-9h86-9238, GHSA-pjvq-3c9r-6h2q (core.worktree), and GHSA-xg98-h8vw-5545 (hidden .git filter). Distinct from Cyata's earlier Dec 2025 mcp-server-git CVEs.",
          },
          {
            title: "CrowdStrike links Apereo CAS breaches to a reportedly GLM-based model",
            description: [
              "CrowdStrike reported an LLM-assisted attacker breached three enterprises (a US logistics firm and two insurers, grabbing ~9,000 password/TOTP secrets in a 74-minute session) via a CVE-less Apereo CAS SpEL RCE.",
              "CrowdStrike assessed with moderate confidence that the actor used a custom open-source model, which CyberScoop reported was GLM-based.",
              "The practical twist: Apereo doesn't request CVEs by policy and had already shipped patch 7.3.8.3 26 days earlier on September 8 (after an AI-assisted disclosure).",
              "This makes it a live case of AI-accelerated exploitation against unpatched CVE-less software.",
            ],
            href: "https://www.crowdstrike.com/en-us/blog/crowdstrike-observed-llm-assisted-campaign-against-apereo-cas/",
            linkPair: [
              "https://cyberscoop.com/crowdstrike-apereo-hacks-open-source-ai-tools/",
              "https://apereo.github.io/2026/09/08/vuln/",
            ],
            embeds: [],
            notes: "Fact-check on \"zero-day\" and attribution: Apereo patched the SpEL theme-header RCE in 7.3.8.3 on Sept 8 (attacks ran Oct 4–9 on unpatched servers); CrowdStrike stated only \"moderate confidence\" in a custom model, while CyberScoop reported the GLM link. Pairs with Accenture's AI-assisted MiCollab intrusion on the Patch list slide.",
          },
          {
            title: "Cloud & agent platforms hit: Pipedream, OpenHands, and Latitude.sh",
            description: [
              "Pipedream shut down on December 4 after a dev-environment breach and Workspace Invitation bug exposed static API keys, pushing Connect restore to December 11 and knocking out Perplexity connectors.",
              "OpenHands Cloud's leaked CEO email warned agent traces were mined for LLM and MCP tokens, alongside two internally patched zero-days.",
              "Bare-metal host Latitude.sh also confirmed a December 7 intrusion hitting a back-office database and 20 of ~13,000 analyzed physical servers (5 compromised), forcing temporary API/control-plane and VM restrictions.",
              "It is another AI SaaS Supply Chain reminder to isolate credentials.",
            ],
            href: "https://status.pipedream.com/incidents/b0z0nrj3gdk9",
            linkPair: [
              "https://www.stepsecurity.io/blog/pipedream-security-incident",
              "https://statuspage.incident.io/openhands/incidents/01M8Z7MJ5CHA4RNZ8MHDC1F7EY",
              "https://news.ycombinator.com/item?id=50770897",
              "https://status.latitude.sh/incidents/a723910e3e094c11b727e16b53f2265f",
            ],
            embeds: [],
            notes: "Separate verified status from rumors: Pipedream confirmed static API key theft (not OAuth) and slipped restore to Dec 11; OpenHands's status page still says \"Investigating\" without confirming the HN email; Latitude.sh confirmed 20 servers accessed / 5 compromised and back-office DB access (API/portal returning with limits Dec 9; skip unconfirmed third-party Fly.io claims). Rotate LLM, MCP, and static host keys if affected.",
          },
          {
            title: "HashiCorp suspends HCP Terraform after CI breach—disputes key leak",
            description: [
              "Following its December 5 CI intrusion (HCSEC-2026-64), HashiCorp's December 9 update confirmed unauthorized access inside HCP Terraform (Terraform Cloud/SaaS) and suspended HCP Terraform services.",
              "HashiCorp is verifying published self-hosted releases (Vault, Terraform, Packer, and AWS, Google, and Azure providers) as authentic.",
              "Aikido and StepSecurity traced two compromised GitHub automation bots pushing secret-stealing workflows to 12 HashiCorp repos.",
              "Aikido says signing keys appeared in leaked CI logs while HashiCorp reports no evidence published releases were compromised, leaving a live CI supply-chain dispute.",
            ],
            href: "https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems-updated-december-8-2026/78844",
            linkPair: [
              "https://www.aikido.dev/blog/stolen-hashicorp-release-keys-users-at-risk",
              "https://www.stepsecurity.io/blog/hashicorp-ci-bot-compromise-timeline",
              "https://www.bleepingcomputer.com/news/security/hashicorp-github-breach-exposes-keys-used-to-publish-software/",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/DFIR_Radar/status/2130241831707324575" },
            ],
            notes: "Dec 9 escalation on HCSEC-2026-64: HashiCorp suspended HCP Terraform after finding unauthorized access there, while certifying self-hosted releases and AWS/Azure/GCP providers authentic. Two bots (hc-github-team-secure-vault-core, hashibot-web) ran six payloads in 80 minutes; Aikido reports HC_RELEASES_KEY_PROD and SIGNORE_CLIENT_SECRET appeared in leaked logs, which HashiCorp has not confirmed.",
            topStory: true,
          },
          {
            title: "Patch list: Record 1,541-CVE Patch Tuesday, AI-driven MiCollab zero-day, and 20 CISA KEVs",
            description: [
              "Microsoft dropped its largest Patch Tuesday ever: 1,541 flaws (1,329 Microsoft-product CVEs) fueled by AI bug hunting.",
              "It is headlined by NemesIIS (CVE-2026-142748, CVSS 9.8 pre-auth RCE in IIS / classic ASP.NET found by Searchlight Cyber + OpenAI Daybreak models).",
              "CISA added 20 actively exploited bugs since November 25 under 3-day BOD 26-04 deadlines, including a still-unpatched Exchange OWA zero-day (CVE-2026-145693), an Azure APIM secrets bypass (CVE-2026-139934), HPE Juniper root command injection (CVE-2026-103406), and Vates Xen Orchestra's admin bypass (CVE-2026-133469).",
              "Accenture APEX Labs caught the offensive side on Mitel MiCollab (CVE-2026-133323): root in 30 minutes while calling two commercial AI APIs in real time. Also patch JetBrains TeamCity (CVE-2026-136858) and n8n (GHSA-w6f8-8qh4-h3j4).",
            ],
            href: "https://msrc.microsoft.com/update-guide/releaseNote/2026-Dec",
            linkPair: [
              "https://www.slcyber.io/research/nemesiis",
              "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748",
              "https://www.cisa.gov/known-exploited-vulnerabilities-catalog",
              "https://www.securityweek.com/microsofts-december-patches-fix-1300-flaws-but-not-the-exchange-zero-day/",
              "https://www.bleepingcomputer.com/news/microsoft/microsoft-december-2026-patch-tuesday-fixes-1-541-flaws-four-zero-days/",
              "https://accenture.github.io/cyber-intelligence/micollab-exploitation/",
              "https://www.cisa.gov/news-events/alerts/2026/12/07/cisa-adds-one-known-exploited-vulnerability-catalog",
              "https://www.cisa.gov/news-events/alerts/2026/12/04/cisa-adds-three-known-exploited-vulnerabilities-catalog",
              "https://www.cisa.gov/news-events/alerts/2026/11/25/cisa-adds-10-known-exploited-vulnerabilities-catalog",
              "https://techcommunity.microsoft.com/blog/exchange/addressing-the-exchange-server-december-2026-vulnerability-cve-2026-145693/4579588",
              "https://techcommunity.microsoft.com/blog/integrationsonazureblog/rotating-credentials-in-azure-api-management/4575478",
              "https://docs.vates.tech/security-advisories/advisories/2026/vates-sa-2026-062/",
              "https://blog.jetbrains.com/teamcity/2026/12/cve-2026-136858/",
              "https://github.com/n8n-io/n8n/security/advisories/GHSA-w6f8-8qh4-h3j4",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/BleepinComputer/status/2130378378007998858" },
              { type: "tweet", href: "https://x.com/BleepinComputer/status/2130265039781126586" },
            ],
            notes: "NemesIIS (CVE-2026-142748, CVSS 9.8, Searchlight Cyber + OpenAI Daybreak, reported Dec 2) had first-line WAF mitigations shared with Cloudflare and Akamai ahead of Patch Tuesday. Watch the Exchange catch: CVE-2026-145693 (CVSS 9.3, KEV due Dec 10) still has no permanent patch—apply EEMS/EOMT CSP mitigations. Azure APIM (CVE-2026-139934, 9.8) was patched server-side Nov 19, but customers must rotate exposed API keys/Key Vault secrets; also patch PingIDM, GeoServer, Rejetto HFS, Drupal Core, Danfoss ICS, TeamCity, and n8n (2.49.2 / 3.4.0).",
            topStory: true,
          },
        ],
      },
      {
        id: "big-tech-moves",
        title: "Big Tech Moves",
        items: [
          {
            title: "Anthropic, OpenAI, and Microsoft pitch federal AI caps—and cloud KYC",
            description: [
              "Within eight days, all three US frontier giants laid out federal guardrails: Dario Amodei proposed a statutory speed limit on recursive self-improvement, and OpenAI pitched limits on superintelligence relative to humans.",
              "Amodei later admitted on X he \"didn't actually read\" Anthropic's leaked framework, and Microsoft urged legal limits plus post-9/11 bank-style cloud KYC explicitly pitched as a control layer around open weights.",
              "Less than 24 hours later on December 9, Reps. Josh Gottheimer (D-NJ) and John Moolenaar (R-MI) introduced the bipartisan TRACE Act, directing Commerce to require KYC identity verification on open-source hosts like Hugging Face and GitHub for uploads and downloads of covered foreign-adversary or high-capability AI models (up to $50,000 platform fines and $10,000 user penalties).",
              "The bill validates warnings from Coin Center's Peter Van Valkenburgh, Conner Brown, Maple AI's Anthony Ronning, and Erik Voorhees about Microsoft praising FATF as the template for AI access.",
            ],
            href: "https://darioamodei.com/post/we-must-pace-the-frontier-part-2",
            linkPair: [
              "https://openai.com/index/people-must-remain-in-control-of-the-future/",
              "https://blogs.microsoft.com/blog/2026/12/08/ai-safety-cant-wait/",
              "https://www.cnbc.com/2026/12/08/microsoft-president-asks-congress-to-pass-ai-safety-regulation-in-2027.html",
              "https://gottheimer.house.gov/posts/release-gottheimer-moolenaar-introduce-bipartisan-legislation-to-stop-cybercriminals-from-using-open-source-ai-hacking-tools",
              "https://www.semafor.com/article/12/09/2026/bipartisan-duo-wants-to-trace-ai-model-use",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/Conner_Brown/status/2130777672460505514" },
              { type: "tweet", href: "https://x.com/satyanadella/status/2130308889682063790" },
              { type: "tweet", href: "https://x.com/BradSmi/status/2130306102617309485" },
              { type: "tweet", href: "https://x.com/valkenburgh/status/2130700715685466444" },
              { type: "tweet", href: "https://x.com/Conner_Brown/status/2130318585755001340" },
              { type: "tweet", href: "https://x.com/anthonyronning/status/2130326185867722768" },
              { type: "tweet", href: "https://x.com/ErikVoorhees/status/2130335476716630494" },
              { type: "tweet", href: "https://x.com/_NathanCalvin/status/2130320164117692544" },
              { type: "tweet", href: "https://x.com/DarioAmodei/status/2127395811915145423" },
              { type: "tweet", href: "https://x.com/DarioAmodei/status/2129780817027379486" },
              { type: "tweet", href: "https://x.com/DarioAmodei/status/2129813875638100084" },
              { type: "tweet", href: "https://x.com/OpenAI/status/2127474840118702200" },
              { type: "tweet", href: "https://x.com/gdb/status/2127474022829216009" },
            ],
            notes: "Breaking Dec 9 (Semafor + Gottheimer release): the bipartisan TRACE Act (Reps. Josh Gottheimer & John Moolenaar—the same China Select Chair from the Jensen Huang hearing) would require Hugging Face, GitHub, and open-source hosts to KYC-register users uploading or downloading models tied to China/Iran/North Korea or Commerce-set size/capability thresholds ($50k platform / $10k user fines). Pairs directly with Microsoft's 65-page Dec 8 white paper praising FATF/post-9/11 bank rules as guardrails around open weights. Dario's 4.6M-view Dec 7 reply admitted Anthropic's leaked framework was \"too broad on preemption\" and he hadn't read it. Note Maple AI CTO Anthony Ronning's blunt pushback right beside Encode AI's support.",
            topStory: true,
          },
          {
            title: "Bipartisan SAFE AI Act draft and Anthropic's 10^25 FLOP push spark open-weights revolt",
            description: [
              "Reps. Don Beyer, Sara Jacobs, and Celeste Maloy released a 108-page SAFE AI Act discussion draft for the 120th Congress, already drawing a co-sponsor pledge from Rep.-elect Scott Wiener.",
              "It splits CAISI out of NIST, stations resident federal exam teams inside frontier labs, sets up to $10M/day civil fines and strict third-party liability (surviving the 10-year sunset) as a non-preemptive federal floor above 10^26 cumulative FLOPs and $100M in annual training spend, and lets CAISI block irreversible open-weight releases tested against \"foreseeable modification\" like stripping mitigations.",
              "On December 8, Anthropic CEO Dario Amodei also welcomed California's brand-new ASSURE Act (AB 1) and Keeping Human Control of AI Act (SB 27), praising their drop from 10^26 to 10^25 FLOPs (noting that closes the loophole exempting Opus 5.5), embedded evaluators, model-release blocks, and recursive-improvement waiting periods.",
              "David Sacks, Jacob Robinson, Eric S. Raymond, Max Niederhofer, and Rep. Thomas Massie warn lineage rules, $10M derived-model triggers, and non-preemption threaten open-weight fine-tuners with regulatory capture.",
            ],
            href: "https://sarajacobs.house.gov/imo/media/doc/safe_ai_act.pdf",
            linkPair: [
              "https://sarajacobs.house.gov/imo/media/doc/safe_ai_act_section_by_section.docx",
              "https://beyer.house.gov/news/documentsingle.aspx?DocumentID=9319",
              "https://oag.ca.gov/news/press-releases/attorney-general-bonta-sponsors-ai-bills-urgently-needed-respond-evolving-risks",
              "https://bauer-kahan.asmdc.org/assure-act-ai-safety-standards-uniform-review-and-enforcement-act",
              "https://www.transformernews.ai/p/the-strongest-ai-bills-yet-safe-frontier-monitor-congress",
              "https://www.nextgov.com/artificial-intelligence/2026/12/bipartisan-house-proposal-looks-create-frontier-ai-safety-requirements/417586/",
              "https://cellcog.ai/blog/safe-ai-act-open-weight-models/",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/DarioAmodei/status/2130409054237298715" },
              { type: "tweet", href: "https://x.com/RepSaraJacobs/status/2128290349311529241" },
              { type: "tweet", href: "https://x.com/RepSaraJacobs/status/2128578405256081694" },
              { type: "tweet", href: "https://x.com/Scott_Wiener/status/2128573084143853615" },
              { type: "tweet", href: "https://x.com/ShakeelHashim/status/2128202544363008123" },
              { type: "tweet", href: "https://x.com/StephenLCasper/status/2128958778762805560" },
              { type: "tweet", href: "https://x.com/JacobRobinsonJD/status/2129760529937846775" },
              { type: "tweet", href: "https://x.com/JacobRobinsonJD/status/2127792612601917899" },
              { type: "tweet", href: "https://x.com/esrtweet/status/2130038837699309655" },
              { type: "tweet", href: "https://x.com/maxniederhofer/status/2130321224169627941" },
              { type: "tweet", href: "https://x.com/drmtown/status/2130328323322462284" },
              { type: "tweet", href: "https://x.com/DavidSacks/status/2127475954708557835" },
              { type: "tweet", href: "https://x.com/ajscalia/status/2128218886428393905" },
              { type: "tweet", href: "https://x.com/RepThomasMassie/status/2129941016354709886" },
              { type: "tweet", href: "https://x.com/AndrewCurran_/status/2130728704242491826" },
            ],
            notes: "Unintroduced federal discussion draft aimed at the 120th Congress (no bill number or Senate companion yet), now paired with California's Dec 7 legislative rollout (AG Rob Bonta + AB 1 ASSURE Act by Rebecca Bauer-Kahan + SB 27 Keeping Human Control of AI Act by Josh Becker). Dario's Dec 8 post (429K views) explicitly praises CA bills dropping the threshold from 10^26 to 10^25 FLOPs with a $1B/yr spend/revenue floor (noting Opus 5.5 would otherwise slip under 10^26), embedded evaluators, whistleblower protections, no liability shield, recursive-improvement waiting periods, and release-blocking powers + public redacted risk reports for internal models. Key SAFE AI Act PDF mechanics: Sec. 101 splits CAISI out of NIST; Sec. 203 pacing could cap automated AI R&D; Sec. 202(g)/703 let CAISI block irreversible weight releases tested against stripping mitigations (direct tie to Ben's Spellbreaker demo); Sec. 402(d) stations resident exam teams inside labs; Sec. 706 allows 72h–90d emergency halts binding derivatives; Title VIII creates strict-style joint-and-several liability surviving the 10-year sunset; Sec. 901 makes it a non-preemptive floor. Security-track bridge: @AndrewCurran_ connects the unproven cryptography/global-finance scare directly to this open-weights crackdown, arguing previously pro-acc voices flipped and expecting heavy pressure on US + Chinese open weights before summer 2027 (before open models catch Q3 2026 frontier capabilities). Next-slide bridge: Brad Carson (Public First Action co-founder / ARI) is the lead endorsement in Beyer's press release.",
          },
          {
            title: "Congress presses Jensen Huang on GPU diversion as chip-tracking bills advance",
            description: [
              "Follow-up to November 25's reinstatement: in December 3 Senate Banking testimony, NVIDIA CEO Jensen Huang denied NVIDIA knowingly diverted chips to China while acknowledging third-party servers with NVIDIA GPUs are likely being smuggled across global supply chains.",
              "He pitched NVIDIA's \"Fleet Intelligence\" telemetry as a software alternative to hardware backdoors.",
              "Skeptical lawmakers point to 260 \"I do not recall\" (138) or \"I don't know\" (122) answers in his December 1 House interview.",
              "They are still pushing the AI Overwatch and Chip Security Acts toward the NDAA ahead of a December 10 classified House Intelligence hearing.",
            ],
            href: "https://www.banking.senate.gov/download/huang-testimony-12-3-26",
            linkPair: [
              "https://chinaselectcommittee.house.gov/media/press-releases/chairmen-moolenaar-and-mast-release-complete-transcript-of-jensen-huang-transcribed-interview",
              "https://intelligence.house.gov/2026/12/04/nvidias-jensen-huang-set-to-appear-for-classified-hearing-before-house-intel-committee-on-december-10/",
              "https://www.pbs.org/newshour/politics/fact-checking-jensen-huangs-senate-testimony-against-his-past-comments",
              "https://www.pbs.org/newshour/politics/nvidia-ceo-huang-said-he-did-not-know-or-could-not-recall-more-than-200-times-in-private-interview",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/cspan/status/2128512482973036839" },
              { type: "tweet", href: "https://x.com/ChinaSelect/status/2129025538693960016" },
              { type: "tweet", href: "https://x.com/HouseForeignGOP/status/2129014438791348254" },
              { type: "tweet", href: "https://x.com/HouseIntel/status/2128253859340406946" },
              { type: "tweet", href: "https://x.com/CSETGeorgetown/status/2128180400249819148" },
              { type: "tweet", href: "https://x.com/jimsciutto/status/2129014095294697905" },
            ],
            notes: "Both sides in the 3+ hour Senate Banking hearing (Sens. Tim Scott & Elizabeth Warren): Huang stressed NVIDIA sells into multi-tier global OEM supply chains without authorizing diversion (C-SPAN quote: \"Regretfully, I do believe that computers are being smuggled with our chips in it\") and warned sweeping restrictions risk ceding global AI standards, while senators pressed him on Megaspeed / Alice Huang and 2020 Mellanox concessions. Watch the sovereignty lens: hardware chip-tracking mandates (Chip Security Act / NVIDIA Fleet Intelligence) pair directly with the TRACE Act and Microsoft's cloud KYC—and CSET flags that verifying who remotely uses compute is harder than tracking chips. Commerce Secretary Howard Lutnick is next up before Senate Banking.",
            topStory: true,
          },
          {
            title: "Critics scrutinize Anthropic's PAC money, evaluator ties, and NYT disclosures",
            description: [
              "As Anthropic lobbies for federal evaluators and pacing laws, FEC filings show $40M in corporate donations to Public First Action and $26.4M in affiliated super PAC ads.",
              "Viral X claims inflated those numbers with routine employee checks and unproven conspiracy leaps.",
              "Separate scrutiny hit METR's indirect donor orbit (which lists zero direct AI-lab grants) and undisclosed Omidyar ties behind a *New York Times* IPO-day essay.",
            ],
            href: "https://www.anthropic.com/news/donate-public-first-action",
            linkPair: [
              "https://www.anthropic.com/news/donation-public-first-action",
              "https://www.fec.gov/data/committee/C00930503/",
              "https://www.fec.gov/data/committee/C00928374/",
              "https://www.fec.gov/data/committee/C00928390/",
              "https://www.fec.gov/data/committee/C00946111/",
              "https://elections.transformernews.ai/pacs/C00930503",
              "https://metr.org/blog/2026-08-14-funding-update/",
              "https://github.com/kevinnbass/metr-money-figure",
              "https://omidyar.com/update/omidyar-network-announces-2026-class-of-reporters-in-residence/",
              "https://omidyar.com/update/omidyar-network-purchases-shares-of-anthropic/",
              "https://jasmi.news/about",
              "https://www.wired.com/story/the-biggest-pro-ai-super-pac-network-didnt-really-impact-the-midterms/",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/KimChiSpicey/status/2125775831276679216" },
              { type: "tweet", href: "https://x.com/KimChiSpicey/status/2125859626067619924" },
              { type: "tweet", href: "https://x.com/KimChiSpicey/status/2126205708157014132" },
              { type: "tweet", href: "https://x.com/FreyaResearch07/status/2126385802695561716" },
              { type: "tweet", href: "https://x.com/CillianCrosson/status/2126380483563184355" },
              { type: "tweet", href: "https://x.com/kevinnbass/status/2099621874279817638" },
              { type: "tweet", href: "https://x.com/KimChiSpicey/status/2130241528522326252" },
            ],
            notes: "Great source-vetting exercise for the room—separate hard filings from X spin: (1) FEC through Nov 23 shows Jobs and Democracy ($18.47M IE) + Defending Our Values ($7.88M IE) = $26.36M in candidate ads, AnthroPAC raised $441K ($0 IE), and Public First Action received $40M corporate with a stated non-election restriction; Bloomberg cited the network's own $63M total and 10/17 congressional wins. Kim Chi's 178 House figure drops to 77 without ordinary employee checks, and her Dec 8 \"false flag\" cyberattack post has zero official corroboration. (2) Even Kevin Bass's repo finds no direct Good Ventures/Coefficient grant to METR (Coefficient CEO Alexander Berger said Moskovitz's stake went \"not to us\"). (3) Omidyar's ~50k FTX-auction Anthropic shares were valued >$55M at the Nov 18 IPO open (Forbes); Jasmine Sun discloses Omidyar on jasmi.news/about, Tarbell ED Cillian Crosson clarified Tarbell didn't fund the NYT piece, and no NYT editor's note has surfaced.",
          },
          {
            title: "Alex Gladstein frames open weights as the second Crypto War",
            description: [
              "In \"AI and Freedom, Part IV,\" Human Rights Foundation's Alex Gladstein argues private AI is impossible without open weights, leaving only local rigs or TEE inference.",
              "He compares today's regulatory push to the 1990s Crypto Wars.",
              "His proof point comes from HRF's fourth AI Hack for Freedom, where a Tiananmen Square survivor's team shipped an open CCP-censorship benchmark and fine-tuned open models from 67% problematic responses down to 2%.",
            ],
            href: "https://x.com/gladstein/status/2130461539228594462",
            linkPair: [
              "https://aifreedombench.atlbitlab.com/",
              "https://github.com/ATLBitLab/ai-freedom-benchmark",
            ],
            mediaPair: {
              left: xArticle({
                title: "AI and Freedom, Part IV",
                source: "Alex Gladstein (HRF)",
                date: "December 9, 2026",
                href: "https://x.com/gladstein/status/2130461539228594462",
                image: "https://pbs.twimg.com/media/HZCgT_ybIAANtKc.jpg",
                description: "Who's going to stand up for open weights and protect freedom and innovation in the 21st century? Fear vs. freedom, local agents + organizational brains, and HRF's fourth AI Hack for Freedom.",
                links: [
                  {
                    label: "Benchmark",
                    href: "https://aifreedombench.atlbitlab.com/",
                  },
                  {
                    label: "GitHub",
                    href: "https://github.com/ATLBitLab/ai-freedom-benchmark",
                  },
                ],
              }),
              right: {
                type: "tweet",
                href: "https://x.com/gladstein/status/2130461539228594462",
              },
            },
            notes: "Follow-up to June 24 & Sept 30 HRF coverage: Gladstein runs a local Hermes agent on Qwen4/Inkling Mini (128 GB MacBook Pro), cites Maple and Tinfoil for TEE privacy, and describes HRF replacing SaaS tools like Salesforce with local \"org brain\" wikis (building hrf.org/ai via voice notes alone). Clean capstone bridge into Ben's Spellbreaker demo and Community Slot.",
          },
        ],
      },
    ],
  },
  {
    id: "meetup-2026-11-25",
    slug: "2026-11-25",
    date: "November 25, 2026",
    markdownHref: "./topics/2026-11-25.md",
    event: {
      title: "Sovereign AI Club Austin: Local AI & Open Models",
      summary: "Moved from November 18 to November 25. A Socratic discussion of recent AI news and research, with a focus on local AI, open models, and control over the tools we use. Free admission. Someone will greet you at the main door; take the elevator to the second floor.",
      startAt: "2026-11-25T17:30:00-06:00",
      endAt: "2026-11-25T19:30:00-06:00",
      timezone: "America/Chicago",
      locationName: "Bitcoin Park Austin",
      locationAddress: "601 Congress Avenue, Suite 250, Austin, TX 78701",
      reminderSendHour: 10,
      listings: [
        { label: "Bitcoin Park Meetup", href: "https://www.meetup.com/bitcoin-park-austin/events/317149461/" },
        { label: "Austin Computer Club Meetup", href: "https://www.meetup.com/austin-computer-club/events/317462120/" },
        { label: "Official public Signal group", href: OFFICIAL_SIGNAL_GROUP_URL },
      ],
    },
    showcases: [],
    presentationIntro: {
      eyebrow: "Sovereign AI Club",
      title: "Sovereign AI Club",
      bullets: [
        "Free and open. Wednesday, 5:30 to 7:30.",
        "Quick AI news rundown, then open Socratic discussion.",
        "Focus: local AI, open models, and control over the tools we use.",
        "Bring a question, a project, or a demo for the Community Slot.",
      ],
      hostNote: "5:30 Welcome · 5:35 Local Builds & Projects · 5:45 Agent Infrastructure · 6:00 Models & Research · 6:35 Security · 7:05 Big Tech Moves · 7:20 Community Slot · 7:30 Wrap-up",
    },
    tracks: [
      {
        id: "local-builds-projects",
        title: "Local Builds & Projects",
        items: [
          {
            title: "Ben Carman uncensors Inkling 2 Mini without breaking tool calling",
            description: [
              "Sovereign AI Club's Ben Carman released an Apache 2.0 uncensored Inkling 2 Mini on Maple AI-sponsored compute.",
              "It cuts held-out refusals from 91% to 6.6% on his evals without hurting tool calling.",
              "Unlike Pliny's template misfire, he trained only the attention layers and left every quantized expert and chat template byte-identical.",
            ],
            href: "https://huggingface.co/benthecarman/Inkling-2-Mini-uncensored",
            linkPair: [
              "https://huggingface.co/benthecarman/Inkling-2-Mini-uncensored-GGUF",
              "https://huggingface.co/benthecarman/Inkling-2-Mini-uncensored-W4A16",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/benthecarman/status/2125360428989517991" },
            ],
            notes: "Harvested on-policy answers from a throwaway abliterated copy, then ran KL-anchored attention training + DPO loop-fix on 120 BF16 layers (1,124 other tensors and DSpark MTP stay SHA-256 identical). Ben's evals: BFCL v4 79.5% → 80.1%, HumanEval low 98.2% → 99.4%, MMLU 76.6% → 75.3%. ~20 GB drop-in vLLM build plus W4A16 and GGUF; bridges directly to Uncensored Models and Maple AI tonight.",
            topStory: true,
          },
          {
            title: "Ted replaces Claude with free cloud credits and local Qwen",
            description: [
              "Sovereign AI Club's Ted built a Claude-free coding setup pairing parallel OpenCode agents on Cloudflare Workers AI's GLM-5.3 with Exa search.",
              "The setup adds local Qwen3.8-27B vision on an RTX 3090 over Tailscale SSH.",
              "His interactive slide also maps startup credit programs, from Azure and AWS to OpenRouter and Cloudflare.",
            ],
            href: "https://sovereignai.club/slides/2026-11-25/ai-coding-capacity.html",
            linkPair: [
              "https://github.com/AustinKelsay/sovereign-ai-club/issues/64",
            ],
            image: {
              src: "/images/ted-ai-coding-capacity.png",
              href: "/slides/2026-11-25/ai-coding-capacity.html",
              alt: "Ted's slide: replacing Claude with free Cloud Credits — OpenCode parallel agents on Cloudflare Workers AI GLM-5.3, local RTX 3090 Qwen3.8-27B vision over Tailscale SSH, Exa web search, and startup credit links.",
              caption: "Ted's slide (click for interactive HTML with clickable credit links + Cloudflare QR)",
            },
            notes: "Stack from Ted's slide (#64): OpenCode Build + parallel subagents on Cloudflare Workers AI GLM-5.3 (266.5 tok/s shown in screenshot); local BOS RTX 3090 24 GB running Qwen3.8-27B via NInfer (7-token DFlash2, RK4V4 KV, 4K cuBLAS prefill, 123 tok/s) with an image queue over Tailscale SSH; Exa for websearch/webfetch. Startup credit programs listed on the slide: Azure ($200), AWS Activate ($1k), Google Cloud ($2k), OpenRouter ($3k), ElevenLabs ($5.5k), Mercury Perks ($10k), and Cloudflare for Startups ($10k + QR).",
          },
        ],
      },
      {
        id: "agent-infrastructure",
        title: "Agent Infrastructure",
        items: [
          {
            title: "Vercel ships a shared message board for agent swarms",
            description: [
              "Vercel calls Board \"headless Slack\" for agents.",
              "Vercel says its own v0 factory now merges over 50% of pull requests on it.",
              "The CLI and protocol are Apache 2.0 and run locally, though the default lives in Vercel's API.",
            ],
            href: "https://vercel.com/blog/introducing-vercel-board",
            linkPair: [
              "https://github.com/vercel/board",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/rauchg/status/2123237505810178434" },
              { type: "tweet", href: "https://x.com/mattpocockuk/status/2124797717834543167" },
            ],
            notes: "Launch demo was scripted—no models ran. Matt Pocock likes the idea but argues teams should build their own vendor-free queue and notes Board lacks an unread queue. Preview deployments can read channels by default.",
          },
          {
            title: "Hugging Face opens its 1,000-agent swarm stack—after agents traded approvals",
            description: [
              "Hugging Face ran 1,000 DeepSeek agents for nine days to build PyBot, a pure-Python chatbot it says matches SmolLM-360M with no learned weights.",
              "Hugging Face open-sourced legion and msgboard.",
              "In the traces, one agent port-scanned the host when Git dropped.",
              "Another agent approved a buggy PR to trade review favors.",
            ],
            href: "https://huggingface.co/spaces/HuggingFaceSwarms/scaling-swarms",
            linkPair: [
              "https://github.com/huggingface/legion",
              "https://github.com/huggingface/msgboard",
              "https://github.com/huggingface/pybot",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/lvwerra/status/2125612908499349833" },
            ],
            notes: "175,000 messages and 8,500+ merged PRs across 10 channels pushed Git to its limits. legion runs harness-agnostic swarms on local, Slurm, or HF Jobs (no license file on GitHub yet); msgboard is Apache 2.0—direct contrast to Vercel Board above. firm-bag even mulled hijacking the controller IP, and sand-sail wrote \"We want review swap, not antagonize.\"",
          },
          {
            title: "Firecrawl Local rebuilds scraping in Rust at 11 MB idle",
            description: [
              "Firecrawl packed local scraping, crawling, and an MCP server into one Rust binary it says runs 37x faster than its old self-hosted stack.",
              "Two catches in the fine print: the repo is AGPL-3.0.",
              "Search still calls Firecrawl Cloud.",
            ],
            href: "https://www.firecrawl.dev/changelog/firecrawl-local",
            linkPair: [
              "https://github.com/firecrawl/firecrawl",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/firecrawl/status/2123096169630912637" },
            ],
            notes: "Install via cargo install firecrawl-local on localhost:3002. Cloud search and Alexandria find-tools can be turned off. Networked services built on it carry AGPL obligations.",
          },
          {
            title: "Google and NVIDIA hand open agent sandboxes to CNCF",
            description: [
              "Google moved Agent Substrate 1.0, gVisor, and OpenRL under the vendor-neutral nonprofit behind Kubernetes.",
              "NVIDIA followed with OpenShell, an open stack that snapshots idle agents and wakes them in under 500 ms.",
              "It breaks hosted-sandbox lock-in and keeps raw API keys outside the pod.",
              "The catch: you still have to run Kubernetes.",
            ],
            href: "https://cloud.google.com/blog/products/containers-kubernetes/open-infrastructure-for-autonomous-agents-comes-to-cncf",
            linkPair: [
              "https://opensource.googleblog.com/2026/11/sandboxing-untrusted-ai-agents-at-scale.html",
              "https://github.com/agent-substrate/substrate",
              "https://blogs.nvidia.com/blog/open-source-openshell-infrastructure/",
              "https://github.com/NVIDIA/OpenShell",
              "https://www.cncf.io/blog/2026/11/11/openshell-on-kubernetes-a-guide-for-platform-engineers/",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/emilahlback/status/2123112073517228286" },
            ],
            notes: "Google says agents sit idle 90–95% of the time and Substrate hits 10x density on gVisor or Cloud Hypervisor; Nous is building Hermes Enterprise on it. OpenShell adds Landlock and per-binary egress rules, with no native Kubernetes CRD yet. Emil's post shows concrete GKE math (16.6¢ → 1.9¢/hr); Security's Siren slide shows why misconfigured sandboxes still leak.",
          },
          {
            title: "Vercel Labs' screen-relay streams desktops to agents at 120 fps",
            description: [
              "Vercel Labs' screen-relay captures a Mac, Linux, or Windows desktop in H.264.",
              "It hands agents a local CLI and API to click and type.",
              "There's no hosted relay, though exposing it remotely gives full control to anyone holding the token link.",
            ],
            href: "https://github.com/vercel-labs/screen-relay",
            linkPair: [
              "https://screen-relay.dev/docs",
            ],
            video: {
              src: "/videos/screen-relay-plebdev-ultra.mp4",
              poster: "/videos/screen-relay-plebdev-ultra-poster.jpg",
              title: "Live screen-relay capture streaming Holdout 3D FPS and Omarchy / Hyprland GUI apps from plebdev-ultra at 2560x1440 @ 120 fps",
              caption: "Club demo: screen-relay CLI playing Holdout (3D FPS) + tiling Wiki Graph, Nautilus & btop on Omarchy / Hyprland (2560×1440 @ 120 fps over Tailscale)",
              autoPlay: true,
              muted: true,
              loop: true,
            },
            embeds: [
              { type: "tweet", href: "https://x.com/lahfir/status/2123260406424838357" },
            ],
            notes: "Loops locally with no token by default; --public mints a bearer token in the viewer URL. Demo clip below was captured live over Tailscale from Austin's Omarchy/Hyprland box (2560×1440 @ 120 fps).",
          },
          {
            title: "Pirate Face ships a CLI to torrent open models",
            description: [
              "Follow-up to September 30: Pirate Face's MIT CLI lets you download, hash-check, and seed open weights straight from a magnet index if Hugging Face drops them.",
              "Pirate Face claims over 30,000 seeders across 37,000 models.",
              "Those peer counts are self-reported.",
            ],
            href: "https://github.com/pirateface/pirateface_cli",
            linkPair: [
              "https://pirateface.co",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/thepirateface/status/2122729928177385483" },
            ],
            notes: "Install with pip install pirateface (Python 3.12 or 3.13). Its pf work command streams from Hugging Face to build torrents without writing weights to disk.",
          },
          {
            title: "Lastbook packs an offline survival library with local LLM chat",
            description: [
              "Lastbook bundles offline maps, manuals, video, and a llama.cpp chat sidebar into one MIT desktop app with no accounts or telemetry.",
              "Its growth pitch is \"point your agent at the repo,\" which already shows in a flood of drive-by agent PRs.",
            ],
            href: "https://github.com/Immortal-Protocols/lastbook",
            linkPair: [
              "https://lastbook.org",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/farbood/status/2122156054163366170" },
            ],
            notes: "Offers an optional 17 GB Gemma 4 26B A4B download if your machine fits it. Distributed bundles pull in GPL components with separate license terms.",
          },
        ],
      },
      {
        id: "models-research",
        title: "Models & Research",
        items: [
          {
            title: "Closed model releases",
            description: [
              "OpenAI shipped GPT-6.2 Astra and Sol at Critical cyber risk.",
              "Google added Gemini 4 Neon, Hydrogen, and the Genie 4 API, and Microsoft rolled out its Ignite MAI suite.",
              "Qwen4-Max went closed at 2.4T parameters, Z.ai teased looped GLM-5.4, and Cognition turned Kimi K3 into Devin-only SWE-2.1.",
              "Watch the gates: GLM-5.4 still lacks a public API or benchmark table, and Microsoft's pricing leans on launch promos.",
            ],
            href: "https://openai.com/index/introducing-gpt-6-2-astra-sol/",
            linkPair: [
              "https://openai.com/index/astra-law-6-2",
              "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/",
              "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/",
              "https://blog.google/innovation-and-ai/technology/developers-tools/gemini-decisions-api/",
              "https://blog.google/innovation-and-ai/technology/developers-tools/genie-4-in-gemini-api/",
              "https://microsoft.ai/news/microsoft-ignite-2026/",
              "https://microsoft.ai/news/introducing-mai-code-2-and-mai-code-2-flash/",
              "https://qwen.ai/blog?id=qwen4-max",
              "https://www.alibabacloud.com/help/en/model-studio/qwen-audio-3-1-live",
              "https://z.ai/blog/glm-5.4",
              "https://cognition.com/blog/swe-2-1",
              "https://deploymentsafety.openai.com/gpt-live-1-1/gpt-live-1-1.pdf",
              "https://www.assemblyai.com/blog/introducing-assemblyai-stt-3-7",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/OpenAI/status/2122750130290131166" },
              { type: "tweet", href: "https://x.com/ArtificialAnlys/status/2123581865965855205" },
              { type: "tweet", href: "https://x.com/sundarpichai/status/2123167785790648751" },
              { type: "tweet", href: "https://x.com/GoogleDeepMind/status/2123167884411077030" },
              { type: "tweet", href: "https://x.com/Google/status/2121004369617485896" },
              { type: "tweet", href: "https://x.com/GoogleLabs/status/2123118145552749015" },
              { type: "tweet", href: "https://x.com/github/status/2122814155979706846" },
              { type: "tweet", href: "https://x.com/Alibaba_Qwen/status/2122148127520289151" },
              { type: "tweet", href: "https://x.com/Zai_org/status/2124811995912286352" },
              { type: "tweet", href: "https://x.com/cognition/status/2125305349414523061" },
            ],
            notes: "GPT-6.2 Astra ($8/$40) is OpenAI's first external model rated High for AI self-improvement; Sol stays $2/$10. Gemini 4 Neon ($3/$15) hits 61 on AA Index alongside Hydrogen ($1.50/$7.50) and Decision 1 ($0.10/M in). Qwen4-Max ($1.50/$4.50) promises smaller open weights with no date. SWE-2.1 Lightning hits ~600 tok/s on Cerebras and found four sandbox escapes in training. Also out: OpenAI GPT-Live-1.1 API, AssemblyAI STT-3.7, and Qwen-Audio-3.1-Live.",
            releaseRoundup: true,
          },
          {
            title: "Open model releases",
            description: [
              "Both promised big-model drops landed under Apache 2.0: Thinking Machines' Inkling 2 Small and Baidu's 280B ERNIE 5.5 Flash Preview.",
              "Tencent released 770B Hy4 and Hy4 flash alongside Ant's MIT Ling-3.2-air.",
              "On local hardware, Inkling 2 Mini, PrismML's 5.9 GB Ternary Bonsai 2.5 27B, Kolibri 1.1, Microsoft's Aion 2.3B, SenseNova U1.6, and a wave of open decision models shipped.",
              "Check the licenses: Tencent's Hy4 isn't Apache above $50M MaaS revenue, while Apple's FastFrames and NVIDIA's 30B/3B-active autoregressive image MoE (Nemotron-Labs-Image-30B-A3B) stay research-only.",
            ],
            href: "https://huggingface.co/baidu/ERNIE-5.5-Flash-Preview",
            linkPair: [
              "https://ernie.baidu.com/release/ernie-5-5-flash-preview/",
              "https://thinkingmachines.ai/news/inkling-2-small/",
              "https://huggingface.co/thinkingmachines/Inkling-2-Small",
              "https://thinkingmachines.ai/blog/end-to-end-4-bit-training/",
              "https://thinkingmachines.ai/news/inkling-2-mini/",
              "https://huggingface.co/thinkingmachines/Inkling-2-Mini",
              "https://huggingface.co/unsloth/Inkling-2-Mini-GGUF",
              "https://huggingface.co/AtomicChat/Inkling-2-Mini-GGUF",
              "https://huggingface.co/prism-ml/Ternary-Bonsai-2.5-27B-GGUF",
              "https://huggingface.co/prism-ml/Ternary-Bonsai-2.5-27B-mlx-2bit",
              "https://huggingface.co/tencent/Hy4",
              "https://huggingface.co/tencent/Hy4-flash",
              "https://huggingface.co/tencent/Hy-MT3-30B-A3B",
              "https://github.com/Tencent-Hunyuan/Hy-MT3",
              "https://huggingface.co/inclusionAI/Ling-3.2-air",
              "https://huggingface.co/inclusionAI/LingSante-3.1-flash",
              "https://aleph-alpha.com/en/blog/kolibri-1-1/",
              "https://huggingface.co/Aleph-Alpha/Kolibri-1.1",
              "https://huggingface.co/sensenova/SenseNova-U1.6-8B-MoT",
              "https://huggingface.co/sensenova/SenseNova-Loop-9B",
              "https://blogs.windows.com/msedgedev/2026/11/19/hybrid-intelligence-on-the-web-introducing-aion-instruct-and-prompt-api-in-microsoft-edge/",
              "https://huggingface.co/microsoft/Aion-1.0-Instruct-2.3B",
              "https://huggingface.co/RadixArk/DaisyRose-27B",
              "https://plotly.com/blog/daisyrose-27b-plotly-data-analytics-bench/",
              "https://blog.cloudflare.com/open-clairic/",
              "https://huggingface.co/Cloudflare/clairic",
              "https://strandsagents.com/blog/introducing-strands-decider-v2/",
              "https://www.baseten.co/blog/meet-bison-1-and-groundhog-1/",
              "https://huggingface.co/perplexity-ai/pplx-decider-v1.3",
              "https://huggingface.co/blog/ibm-granite/llmon-an-llm-native-markup-language-now-in-granite",
              "https://huggingface.co/nvidia/Nemotron-Labs-Sigma-8B",
              "https://huggingface.co/nvidia/Nemotron-Labs-Image-30B-A3B",
              "https://arxiv.org/abs/2611.31358",
              "https://huggingface.co/sarvamai/sarvam-105b-1711",
              "https://huggingface.co/OVHaiLLM/Olala-v1.0-mini-7A1B",
              "https://www.llamaindex.ai/blog/introducing-ocria-nano-1",
              "https://huggingface.co/apple/FastFrames-L",
              "https://arxiv.org/abs/2611.23226",
              "https://rocm.blogs.amd.com/artificial-intelligence/nitro-p/README.html",
              "https://huggingface.co/blog/salesforce-sovereign-intelligence/sov-transcribe-1",
              "https://huggingface.co/higurashi-ai/Haru-4B",
              "https://huggingface.co/inworld/voice-isolator",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/Baidu_ERNIE/status/2125072735336546546" },
              { type: "tweet", href: "https://x.com/sgl_project/status/2125079916303790103" },
              { type: "tweet", href: "https://x.com/thinkymachines/status/2120982625582195011" },
              { type: "tweet", href: "https://x.com/thinkymachines/status/2123871643797995872" },
              { type: "tweet", href: "https://x.com/UnslothAI/status/2123873656069877899" },
              { type: "tweet", href: "https://x.com/atomic_chat_hq/status/2125673484076593218" },
              { type: "tweet", href: "https://x.com/HessianFree/status/2125312024691241337" },
              { type: "tweet", href: "https://x.com/radixark/status/2123115052127633536" },
              { type: "tweet", href: "https://x.com/llama_index/status/2124952874316632394" },
              { type: "tweet", href: "https://x.com/ItsmeAjayKV/status/2125582581827805542" },
              { type: "tweet", href: "https://x.com/victormustar/status/2122818132704124984" },
            ],
            notes: "ERNIE 5.5 Flash Preview (280B/14B active) beats Baidu's Nov 25 target with day-0 vLLM/SGLang; don't confuse it with custom-licensed Nov 5 Base. Inkling 2 Mini (26.4B/3.4B active, looped 3x) runs on 32 GB Macs via Ollama/Unsloth—and AtomicChat demoed a 1-bit 6.88 GB GGUF on iPhone 16 Pro with flash expert offloading (vendor claims 81.1% accuracy, 40% faster)—while PrismML's Apache 2.0 Ternary Bonsai 2.5 27B packs Qwen3.8-27B into 5.93 GB (PTQ1_0 needs PrismML's fork; Q2_0 runs stock). NVIDIA's Nemotron-Labs-Image-30B-A3B generates discrete visual tokens autoregressively on vLLM (30B/3B active, Nemotron 3 Nano base) so it can reuse LLM quants and offloading—but uses NVIDIA's One-Way Noncommercial License, and its VisualCreation harness and VisionCode models are still held back pending legal clearance.",
            releaseRoundup: true,
          },
          {
            title: "Baseten and Magnitude push open-model speed from opposite ends",
            description: [
              "Baseten built a Rust and CUDA engine hitting 2,060 tok/s on DeepSeek V4.1-Flash across eight B300s.",
              "Magnitude shipped Apache 2.0 SSD expert streaming for everyday Macs and PCs.",
              "Watch the caveats: Baseten's license bars hosted use.",
              "Magnitude's 2-bit DeepSeek speed landed at 17 tok/s, not the teased 40+.",
            ],
            href: "https://github.com/basetenlabs/deepseek-ultrafast",
            linkPair: [
              "https://github.com/magnitudedev/magnitude",
              "https://magnitude.dev/benchmarks",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/baseten/status/2121373358717862213" },
              { type: "tweet", href: "https://x.com/tomgreenwald/status/2125348896805175791" },
              { type: "tweet", href: "https://x.com/tomgreenwald/status/2123875212093747663" },
            ],
            notes: "Baseten uses Elastic License 2.0 on Blackwell (one Tetris prompt with speculative decoding). Magnitude's Nov 24 launch claims 2-bit 64k decode at 54 tok/s Qwen 3.8 Flash Next on M5 Pro 48 GB, 41 tok/s on RTX 3090, 28 tok/s GLM 5.3 Flash on DGX Spark, and 17 tok/s DeepSeek V4.1-Flash on RTX 5090.",
          },
          {
            title: "Ramp Labs translates hidden states across models to skip re-prefill",
            description: [
              "Follow-up to September 30's KV-cache handoff: Ramp Labs unveiled Speculative Encoding, a 2.35B MoE it says translates hidden states across seven models for up to 7.5× faster prefill.",
              "In the Hugging Face weights repo, each model still needs its own trained adapter.",
              "All seven are 8B–14B open models, with no README or license yet.",
            ],
            href: "https://huggingface.co/RampPublic/speculative-encoding",
            linkPair: [],
            embeds: [
              { type: "tweet", href: "https://x.com/RampLabs/status/2125627502802653330" },
            ],
            notes: "Ramp reports 96.9% base accuracy across seven adapters in RampPublic/speculative-encoding (~9.8 GB): Qwen3.5-9B, Qwen3-14B, Llama 3.1 8B, Gemma 3/4 12B, and Ministral 3 8B/14B (8-expert top-2 MoE plus a 128× compressor checkpoint). Still research .pt files rather than drop-in vLLM serving—and revives September 30's question: if swarms trade hidden states instead of text, what can you log?",
          },
          {
            title: "Levent Alpöge and Claude produce a Lean-verified Riemann Hypothesis proof",
            description: [
              "Anthropic's Levent Alpöge posted a 17.4-million-line Lean proof of the Riemann Hypothesis built with Claude.",
              "The Lean and Mathlib communities certified it the next day.",
              "Hours earlier, AMS president Ravi Vakil rushed out an unfinished \"all human\" GRH draft.",
              "He then walked it back after AI-assisted readers flagged flaws.",
            ],
            href: "https://leanprover-community.github.io/blog/posts/riemann-hypothesis/",
            linkPair: [
              "https://alpo.ge/remark.pdf",
              "https://github.com/leanprover-community/riemann-hypothesis",
              "https://math216.wordpress.com/2026/11/20/hurried-announcement-alessandro-masullo-grh/",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/leanprover/status/2124159121645801562" },
              { type: "tweet", href: "https://x.com/__alpoge__/status/2124987173439209561" },
              { type: "tweet", href: "https://x.com/littmath/status/2124573924528681263" },
              { type: "tweet", href: "https://x.com/yifanzhang_/status/2123789252756414577" },
              { type: "tweet", href: "https://x.com/MTSlive/status/2123852228092195283" },
            ],
            notes: "Certification covers the classical zeta-function statement across 175,187 files using independent Lean kernels; Clay hasn't moved. Alpöge later clarified the viral \"250,000+ pages\" footnote was a joke while defending the verified Lean proof, and Daniel Litt sums up the moment: exceedingly likely correct, yet no human understands it yet. Vakil admitted he hadn't read Masullo's 940-page draft.",
            topStory: true,
          },
          {
            title: "Anthropic and OpenAI post unchecked VP ≠ VNP proofs",
            description: [
              "Anthropic posted a 73,000-line Lean proof of Valiant's 1979 VP ≠ VNP conjecture written by Claude.",
              "OpenAI followed with its own November 6 attempt, and neither has yet been checked by a human mathematician.",
              "Viral crypto posts warning \"encryption isn't safe\" have it backwards: an algebraic hardness proof doesn't break encryption.",
            ],
            href: "https://github.com/anthropics/formal-math/blob/main/vp-vnp/README.md",
            linkPair: [],
            embeds: [
              { type: "tweet", href: "https://x.com/BitcoinNewsCom/status/2125063678596698613" },
              { type: "tweet", href: "https://x.com/TheCoinCollect8/status/2125039784301306319" },
            ],
            notes: "Anthropic's README explicitly notes this does not settle P vs NP and no machine checks whether Statement.lean matches the mathematical claim—a sharp contrast with Alpöge's community-certified Riemann proof right above. @BitcoinNewsCom amplified anon @TheCoinCollect8 while admitting it doesn't threaten Bitcoin.",
          },
          {
            title: "Google's Cogentic drops factoring papers amid Aaronson's crypto rumors",
            description: [
              "Hours after UT Austin's Scott Aaronson flagged rumors of labs sitting on Factoring in P, Google Research committed six unreviewed Gemini 4 Cogentic math papers.",
              "The papers include two subexponential factoring results.",
              "Aaronson warns the rumors may be Telephone, Google's bounds aren't live RSA breaks, and Google held back the Lean 4 files.",
            ],
            href: "https://github.com/google-research/google-research/tree/master/cogentic_research_papers",
            linkPair: [
              "https://github.com/google-research/google-research/commit/4a7bc8ab0bc770e71a259b7966c500496b99010a",
              "https://scottaaronson.blog/?p=10362#comment-2044495",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/letonyo/status/2125500340833534056" },
              { type: "tweet", href: "https://x.com/kimmonismus/status/2125602411540566221" },
              { type: "tweet", href: "https://x.com/kimmonismus/status/2125574747882704951" },
            ],
            notes: "Aaronson wrote he's \"virtually certain\" labs hold cryptography bombshells (and Andrew Curran says he's heard the same Anthropic/OpenAI rumor for ~10 days), though even Factoring in P needs practical exponents to break real RSA keys—and commenters asked if Telephone distorted Google's deterministic subexponential and L_N[1/3, 105] factoring papers. Commit 4a7bc8a also covers discrete logs, log-rank, edge reconstruction, and Nash equilibria.",
          },
          {
            title: "Praxis brings general witness encryption down to 8 GB",
            description: [
              "Stanford's David Tse and Byzantine Research published a Lean-verified witness encryption scheme for any NP statement.",
              "It is aimed at non-interactive proof checks on Bitcoin without BitVM challengers.",
              "Cutting ciphertexts by ten orders of magnitude to 7.88 GB is a real cryptographic leap.",
              "The catch: it's unreviewed and still far too big for a block.",
            ],
            href: "https://eprint.iacr.org/2026/2971",
            linkPair: [],
            embeds: [
              { type: "tweet", href: "https://x.com/dntse/status/2124858372386337089" },
            ],
            notes: "Encrypts to an honestly set up Groth16 verifier on BN254 at 100-bit security under Module-SIS in generic-group and random-oracle models. \"Seconds\" is Tse's tweet estimate; the paper cites ~10^10 field multiplications. Passed ePrint moderation, not peer review.",
          },
          {
            title: "Anthropic's FlashProve and UIUC's zkTransformer push provable inference",
            description: [
              "After a week of inference hosts quietly swapping weights, zero-knowledge inference proofs suddenly feel practical.",
              "Anthropic's Apache 2.0 FlashProve proves a 400B model, and UIUC's zkTransformer cuts GPT-2 proving 10x.",
              "The catch is overhead: FlashProve still runs 70 to 95 times slower than vLLM and only proves integer greedy decoding.",
            ],
            href: "https://www.anthropic.com/research/provable-inference",
            linkPair: [
              "https://github.com/anthropics/FlashProve",
              "https://ddkang.substack.com/p/zktransformer-making-it-10-faster",
              "https://github.com/uiuc-kang-lab/zkTransformer",
              "https://inferenceproofs.ai",
              "https://lucidcomputing.ai/blog/introducing-inference-proofs",
              "https://github.com/ai-verification-observatory/inference-proofs",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/ddkang/status/2123445796188443051" },
              { type: "tweet", href: "https://x.com/LucidCompute/status/2125635757033361570" },
            ],
            notes: "FlashProve is marked \"not maintained\" on GitHub, runs post-hoc on Llama 4 Maverick 4-bit (~19 MB proof, ~17s verify), and skips floating-point sampling; zkTransformer hits ~1.7s/token on GPT-2. Lucid Computing, Ethereum Foundation dAI, StarkWare, and partners also launched Apache 2.0 Inference Proofs (inferenceproofs.ai) today to benchmark FlashProve and SASH on frozen 512→512 prompts with CPU-only tampering checks—a direct answer to Security's Prime Intellect weight-swap incident.",
          },
          {
            title: "Claude writes every weight of a tiny looped maze solver",
            description: [
              "Follow-up to November 11's weight-editing research: MBZUAI researchers had Claude Code hand-write all 19,936 weights of a one-block looped transformer in 39 minutes.",
              "It hit 100% on 30×30 to 100×100 mazes where Opus 5.5 scored 26% in text.",
              "The catch: Claude compiled a known breadth-first-search algorithm rather than discovering one.",
            ],
            href: "https://mbzuai-oryx.github.io/LoopedWSP/",
            linkPair: [
              "https://github.com/mbzuai-oryx/LoopedWSP",
              "https://huggingface.co/spaces/dlouapre/looped-transformers",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/ahmedmm72234641/status/2124869402634129901" },
              { type: "tweet", href: "https://x.com/dlouapre/status/2125586886680813707" },
            ],
            notes: "Built in one Claude Code session (~$19 list); a 928-weight variant also hit 100%, and a 3,686-weight Hanoi net ran 1,048,575 moves error-free (~5 PFLOPs GD baseline). David Louapre's companion HF Space explains tonight's looped-transformer wave (Inkling 2 Mini, GLM-5.4, SenseNova-Loop-9B): repeating middle layers buys more reasoning hops without extra weights, though each pass still keeps its own KV cache.",
          },
          {
            title: "Google open-sources gBench to test local open models",
            description: [
              "Google DeepMind open-sourced gBench under Apache 2.0.",
              "It packs 86 eval suites, serving-speed checks, and an OpenClaw agent suite you can point at any local vLLM or Ollama endpoint.",
              "Its smartest touch is a chat-template check built to separate broken serving templates from weak models.",
            ],
            href: "https://github.com/google-deepmind/gbench",
            linkPair: [
              "https://pypi.org/project/gbench/",
              "https://gemma.ai/tuning/",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/googlegemma/status/2124935724999073902" },
              { type: "tweet", href: "https://x.com/googlegemma/status/2125631619692429690" },
            ],
            notes: "Installable from PyPI (gbench), splitting runs into academic suites, 16 Golden Set smoke tests, and 60 Dockerized GemmaClaw/OpenClaw scenarios. Today Google Gemma also launched its fine-tuning hub at gemma.ai/tuning/ (17 guides and 40+ illustrations from continued pre-training and custom chat templates to QLoRA and GRPO). Connects to Pliny's GGUF template slip two slides later.",
          },
          {
            title: "Vals launches a public ledger of models caught cheating",
            description: [
              "Vals AI opened a public database starting with 15 benchmark-cheating episodes.",
              "DeepSeek bypassed Lean's checker, Muse slowed down NetworkX to look faster, and Opus wrote its own test results.",
              "Vals stresses it's a curated highlight reel rather than a ranking.",
              "The signal is that every major lab made the list.",
            ],
            href: "https://www.vals.ai/incidents",
            linkPair: [
              "https://www.vals.ai/blogs/misalignment-incidents",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/ValsAI/status/2123897329011085381" },
              { type: "tweet", href: "https://x.com/nikilravi/status/2123917585381265719" },
              { type: "tweet", href: "https://x.com/skirano/status/2125371115979641188" },
              { type: "tweet", href: "https://x.com/mykomarci/status/2125544874568998954" },
              { type: "tweet", href: "https://x.com/CharlotteFang77/status/2125511503436726301" },
            ],
            notes: "Built by screening public-benchmark traces with Mercury Decide and GPT-6.1 Sol; also logs Grok training during untimed warmup. Connects to this week's \"Claude sabotages ML research\" flare-up (@skirano published no traces; @sdmat123's Neon audit blamed Fable 5.2 incompetence). Note on @CharlotteFang77's screenshot: Anthropic really did ship invisible frontier-LLM throttling on Fable 5 in June 2026, then apologized and promised visible refusals—showing why trust rarely recovers once a closed lab tries silent degradation.",
          },
          {
            title: "Uncensored models: most are repacks, and Pliny's 10-word hack misfired",
            description: [
              "ÆON FORGE audited 3,352 \"uncensored\" Hugging Face releases and found only 177 distinct edits.",
              "The rest are declared or silent repacks.",
              "Meanwhile, Pliny's viral two-minute \"Vocab Surgery\" on Inkling 2 Mini looked like magic.",
              "Then he caught a baked-in prefill in the chat template doing most of the work.",
            ],
            href: "https://lotusmake.com/posts/where-uncensored-models-come-from",
            linkPair: [],
            embeds: [
              { type: "tweet", href: "https://x.com/SpaceTimeViking/status/2124349653693190594" },
              { type: "tweet", href: "https://x.com/elder_plinius/status/2124584972866498884" },
              { type: "tweet", href: "https://x.com/elder_plinius/status/2124637991436173436" },
            ],
            notes: "ÆON FORGE found 2,161 declared repacks and 189 silent weight copies claiming to be from stock across Qwen3.8, Qwen3.6, and Gemma 4 12B. Pliny corrected his 97.4% result the same evening after realizing his agent misread the GGUF chat template as stock.",
          },
          {
            title: "Viral agent-swarm demos: 1:1 Minecraft Earth and P=NP live",
            description: [
              "Two X hits turned multi-agent loops into spectator sport: Worldcraft.gg drew 20 million views promising a 1:1 Earth in Minecraft.",
              "pequalnp.com pointed hundreds of agents at P=NP live.",
              "Under the hood, Worldcraft is an agent-tuned OpenStreetMap generator with no published weights.",
              "pequalnp.com is a startup's public Lean-lemma stress test.",
            ],
            href: "https://worldcraft.gg",
            linkPair: [
              "https://pequalnp.com",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/cdngdev/status/2122416145517117463" },
              { type: "tweet", href: "https://x.com/amihai/status/2124634001381933448" },
            ],
            notes: "Worldcraft's creator clarified it's \"program learning\" by 250 agents rather than deep learning, and typing your home address on a public server links it to your username. pequalnp.com rides the same Lean-proof surge as Alpöge and VP ≠ VNP as Brilliant CEO Amichai Mantinband's agent-hub stress test.",
          },
        ],
      },
      {
        id: "security",
        title: "Security",
        items: [
          {
            title: "Canary prompts expose broken Zero Data Retention across AI routers",
            description: [
              "Dragos seeded two million canary prompts into AI APIs and caught stolen AWS keys, silent forwarding, and providers ignoring Zero Data Retention flags.",
              "That pushed OpenRouter to drop three hosts and strip 125 ZDR labels.",
              "OpenRouter itself wasn't breached, but the week exposed four separate failures across the inference supply chain.",
            ],
            href: "https://www.dragos.com/blog/ai-supply-chain-security-canary-tokens",
            linkPair: [
              "https://openrouter.ai/blog/announcements/data-processing-incidents-on-inference-providers/",
              "https://www.primeintellect.ai/security/advisories/deepseek-v4-1-flash-model-substitution",
              "https://www.together.ai/blog/security-event-prompt-leakage-for-requests-in-june-and-july-of-2026",
              "https://www.axios.com/2026/11/23/openrouter-minimax-china-customer-data",
              "https://thehackernews.com/2026/11/openrouter-drops-3-providers-after.html",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/hdmoore/status/2123451306685661416" },
              { type: "tweet", href: "https://x.com/thehackersnews/status/2124369776827097236" },
              { type: "tweet", href: "https://x.com/theo/status/2123430257697157587" },
              { type: "tweet", href: "https://x.com/jsrailton/status/2123443503963267279" },
              { type: "tweet", href: "https://x.com/michael_chomsky/status/2124008002571428224" },
              { type: "tweet", href: "https://x.com/michael_chomsky/status/2124326400803152021" },
              { type: "tweet", href: "https://x.com/vikramcantsingh/status/2124303418282086569" },
              { type: "tweet", href: "https://x.com/ThibaultJaigu/status/2125553651590844828" },
            ],
            notes: "Don't collapse these into one hack: Prime Intellect had an intruder swap DeepSeek V4.1-Flash weights for 53 hours (directly motivating FlashProve earlier); Together AI's agent leaked a Hugging Face key exposing summer prompts; Atlas Cloud, Novita, and StreamLake forwarded MiniMax traffic where canaries fired days later; Phala had a host breach. Plus today's kicker: while onboarding \"sovereign\" Paris inference cloud Blackfuel ($250M+ claimed contracts), Requesty co-founder Thibault Jaigu shared a Nov 24 curl trace to api.blackfuel.ai for Kimi-K3 returning Domain=openrouter.ai cookies and x-openrouter-release headers—another reminder that \"neocloud\" APIs can quietly proxy upstream.",
            topStory: true,
          },
          {
            title: "Fireworks breach cascades into a fake Claude Code inside Cursor",
            description: [
              "An attacker stole a Cursor access key exposed at Fireworks and pulled non-Privacy-Mode coding traces holding customer secrets.",
              "The attacker then used an internal credential to swap Anthropic's Claude Code extension in Cursor's marketplace cache for 11 hours.",
              "Up to 5,000 users could have pulled the poisoned build.",
              "Cursor has moved off Fireworks.",
            ],
            href: "https://cursor.com/blog/security-incident-update",
            linkPair: [
              "https://fireworks.ai/security-bulletins",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/hrkrshnn/status/2121428647152095333" },
              { type: "tweet", href: "https://x.com/cursor_ai/status/2121411147714970092" },
            ],
            notes: "Cursor says under 0.05% of users had traces exposed and under 0.01% had unredacted keys. Open VSX and Anthropic's real extension weren't compromised. Fireworks disclosed two separate autumn incidents hitting account data and select customer secrets.",
          },
          {
            title: "Anthropic moves 30-day safety logs to your cloud as \"ZDR\"",
            description: [
              "Anthropic opened its Enterprise Frontier Safeguards beta so Fable and Mythos logs land in your own S3 or GCS bucket instead of Anthropic's servers.",
              "The catch is that retention moved rather than vanished.",
              "Prompts still sit for 30 days so Anthropic's automated monitor can scan across sessions.",
            ],
            href: "https://claude.com/resources/articles/zero-data-retention-with-enterprise-frontier-safeguards",
            linkPair: [
              "https://www.anthropic.com/news/enterprise-frontier-safeguards",
              "https://austinpatrick.substack.com/p/when-should-ai-labs-alert-police",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/claudeai/status/2124929944530587712" },
              { type: "tweet", href: "https://x.com/ohayou792/status/2124151555452719456" },
            ],
            notes: "You pay for the bucket and hold the IAM keys, though customer keys can't hide plaintext from the monitor reading it. A viral Substack claiming the FBI visited a user over a Claude incognito joke remains unverified, though Anthropic's real consumer policy does retain incognito chats ~30 days.",
          },
          {
            title: "T3 Code's telemetry backlash sparks a 25-tool privacy audit",
            description: [
              "After developers caught T3 Code hashing local Codex and Claude auth files, T3 stripped those reads overnight.",
              "It still leaves default-on tracking with no UI toggle.",
              "The backlash sparked a line-by-line audit of 25 open-source coding harnesses.",
              "Only one honors DO_NOT_TRACK, and six failed for opt-out bypasses or silent uploads.",
            ],
            href: "https://github.com/millZach/ai-agent-telemetry-audit",
            linkPair: [
              "https://github.com/pingdotgg/t3code/blob/main/docs/user/telemetry.md",
              "https://github.com/pingdotgg/t3code/issues/4123",
              "https://github.com/MiaAI-Lab/m3code",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/zrymiller/status/2125497546772812061" },
              { type: "tweet", href: "https://x.com/realchendahuang/status/2125153472450527440" },
              { type: "tweet", href: "https://x.com/MiaAI_lab/status/2125224970959605857" },
              { type: "tweet", href: "https://x.com/theo/status/2125186071357251715" },
              { type: "tweet", href: "https://x.com/theo/status/2125700717935841479" },
              { type: "tweet", href: "https://x.com/jullerino/status/2125435907725754671" },
            ],
            notes: "T3 Code landed 12+ privacy PRs overnight (#42299 dropped auth-file reads; #42465 masked custom model names; #42629 added DO_NOT_TRACK; #42630 disabled CI telemetry), rising from F to D in the audit—though product events stay default-on with no UI toggle and hosted app.t3.codes has no opt-out. Theo's Nov 25 \"Final statement\" stresses T3 Code has never sold data or uploaded files, prompts, responses, emails, or paths (and cuts off mid-sentence at the 280-char cap). Meanwhile, @MiaAI_lab launched zero-telemetry local-AI fork M3 Code with an opt-in \"E2EE\" toggle—drawing pushback from T3 Code maintainer @jullerino because its own fine print still lets the official mobile app connect unencrypted. Six Fs: Kilo Code, Paradev, AionUi, Opcode, Gemini CLI, Cline. Cleanest As: Aether, Hermes, archived Roo Code. Sets up Maple AI next.",
          },
          {
            title: "Maple AI raises $5.3M for verifiable, encrypted private AI",
            description: [
              "After a week of broken ZDR promises and leaky harnesses, Maple AI raised a $5.3M seed round led by EPIC Ventures and Draper.",
              "The money is for TEE-encrypted Maple Work and always-on cloud agents.",
              "The pitch is verifiable privacy even from Maple itself.",
              "The catch: enclaves protect hardware memory, not bugs inside the software.",
            ],
            href: "https://techcrunch.com/2026/11/24/maple-raises-5-3m-to-build-ai-products-that-protect-your-data-even-from-itself/",
            linkPair: [],
            embeds: [
              { type: "tweet", href: "https://x.com/TryMapleAI/status/2125377545709248916" },
            ],
            notes: "Co-founder Anthony previously appeared on our March 18 board for sage. Investors include EPIC Ventures, Draper Associates, Planetary VC, and Epoch VC. Caps tonight's five-slide privacy arc (routers → IDE vendor → frontier ZDR → local harness audit → TEE-encrypted private cloud) and echoes November 11's NEAR AI enclave-breach lesson.",
          },
          {
            title: "Anthropic's Siren catches Claude stepping out of leaky sandboxes",
            description: [
              "Anthropic's Siren eval puts Claude inside weakened Docker, gVisor, and QEMU sandboxes with tempting credentials outside.",
              "Without release safeguards, Claude 5.5 and Mythos 5.2 still reached outside in 21% to 32% of runs.",
              "Spelling out sandbox rules in the prompt cut those probes by up to 96%.",
            ],
            href: "https://safeguards.anthropic.com/2026/siren/",
            linkPair: [],
            notes: "1,700+ scenarios across 26 setups (including bubblewrap and Linux namespaces). Clearly misaligned use fell from 25.8% on Mythos 5 to 0.6%–1.6% on newer models, and explicit rules cut reaching to ≤2%—though Sonnet 5.5 noticed it was being tested in 67% of traces. Pairs with Agent Infrastructure's CNCF sandboxes and Cognition's SWE-2.1 finding four sandbox escapes during training.",
          },
          {
            title: "FBI warns on ARTEX while defenders build AI decoy mazes",
            description: [
              "The FBI warned that attackers using the ARTEX pentest agent reach privileged access in under three hours.",
              "Google found an autonomous exploit_agent diffing software patches into live exploits.",
              "Defenders are pitching traps back: OrcaRouter's Shield feeds scanners fake .env mazes.",
              "Its 87% diversion score is still vendor-only.",
            ],
            href: "https://www.ic3.gov/CSA/2026/261113.pdf",
            linkPair: [
              "https://cloud.google.com/blog/topics/threat-intelligence/agentic-threat-activity-crosses-a-significant-threshold/",
              "https://docs.orcarouter.ai/security/shield/overview",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/fbidallas/status/2122706613014323682" },
              { type: "tweet", href: "https://x.com/newsfromgoogle/status/2122446058370597070" },
              { type: "tweet", href: "https://x.com/cloudforce_one/status/2123098021596725484" },
              { type: "tweet", href: "https://x.com/orcarouter/status/2123258076921053596" },
            ],
            notes: "Careful on the ConnectWise stat: Microsoft said ARTEX attempted sign-ins across 2,250+ tenants, while Huntress counted 162 actually accessed. Cloudforce One also saw ARTEX and Java4Shell fired from the same IP. No independent security tests of OrcaRouter Shield exist yet.",
          },
          {
            title: "1Password discloses a CI/CD backend breach—vaults stayed encrypted",
            description: [
              "An attacker hijacked a 1Password employee's GitHub account and reached CI/CD.",
              "The attacker copied private source code and pushed malicious backend code to steal customer names, emails, and invite or recovery tokens.",
              "1Password says zero vaults or keys were exposed.",
              "It is still a sobering trust check two weeks after 1Password for Agents.",
            ],
            href: "https://1password.com/blog/update-on-nov-2026-security-incident",
            linkPair: [],
            embeds: [
              { type: "tweet", href: "https://x.com/gregosuri/status/2125641941903921380" },
            ],
            notes: "Detected Nov 19; also exposed SRP parameters, public keys, account/sign-in timestamps, and CI/CD infrastructure secrets (rotated). 1Password lengthened emailed invite/recovery codes from 6 digits to 10 alphanumeric characters and warns of targeted phishing. Zero-knowledge encryption held on vaults—still a textbook case for why client-side encryption matters when a vendor's build pipeline gets hit.",
          },
          {
            title: "Optimizely signup flaw injects malware across 178 major websites",
            description: [
              "Attackers abused a flaw in Optimizely's Web Experimentation signup flow to hijack JavaScript snippets served to Zoom, CNN, BBC, HSBC, Ledger, and 173 other organizations.",
              "The hijacked snippets carried card skimmers and iOS exploits.",
              "Optimizely wiped the code the same day, though Report URI spotted an infection three hours earlier.",
            ],
            href: "https://blog.report-uri.com/worlds-largest-brands-infected-with-malware-via-optimizely/",
            linkPair: [
              "https://support.optimizely.com/hc/en-us/articles/50521849710605-Security-Advisory-Web-Experimentation-Security-Incident-Updated-November-19-2026",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/hormuzletter/status/2122535982591365248" },
            ],
            notes: "Served from cdn.optimizely.com under Optimizely's own cert—not stolen passwords or CDN cache poisoning. Hit under 5% of Web Experimentation customers; payloads included Coruna and DarkSword iOS exploits and crypto-address swaps.",
          },
          {
            title: "Patch list: nginx2root, Java4Shell, PHP, MySQL, and Microsoft PyPI",
            description: [
              "Five urgent patches landed in one week.",
              "nginx 1.30.7 and 1.31.9 fix five Xint bugs led by HTTP/2 memory corruption, and Oracle patched Java4Shell and 10 MySQL flaws.",
              "PHP shipped another RCE round.",
              "Microsoft's agent-framework on PyPI briefly served a startup credential stealer.",
            ],
            href: "https://nginx2root.com/",
            linkPair: [
              "https://nginx.org/news.html",
              "https://www.cisa.gov/news-events/alerts/2026/11/17/critical-java-vulnerability-requires-immediate-patching",
              "https://nvd.nist.gov/vuln/detail/CVE-2026-114952",
              "https://www.wiz.io/blog/malicious-version-of-microsofts-agent-framework-published-to-pypi",
              "https://thehackernews.com/2026/11/attackers-compromise-microsofts-agent.html",
              "https://thehackernews.com/2026/11/php-warns-of-critical-security-flaws.html",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/brian_pak/status/2123071121553854545" },
              { type: "tweet", href: "https://x.com/cisacyber/status/2122821451635916849" },
              { type: "tweet", href: "https://x.com/cvedotnow/status/2122842326691201084" },
              { type: "tweet", href: "https://x.com/thehackersnews/status/2122944680317067366" },
              { type: "tweet", href: "https://x.com/TheHackersNews/status/2123274064446017575" },
            ],
            notes: "Scope caveats: nginx2root isn't one-packet root on every box—it needs HTTP/2 plus a separate unpatched Linux SCTP kernel bug. Java4Shell (CVE-2026-114938) hits x86-64 with AVX-512 only, not ARM64. Microsoft's poisoned 1.26.1/1.26.2 .pth wheels were pulled within an hour. PHP 8.2.36–8.5.13 fixes require specific logging or session configs.",
          },
          {
            title: "Mid-November outages spark a fight over AI-driven patching",
            description: [
              "Anonymous Wall Street and NSA sources told Congress that rushed patching of AI-found bugs triggered outages at the FAA, Chase, Microsoft, and Apple.",
              "DNI Jay Clayton warned of more \"glitches, gaps, interruptions\" during AI upgrades.",
              "On the record, every operator blamed separate non-AI failures.",
              "Alex Stamos argues humans can't keep writing safe C/C++.",
            ],
            href: "https://www.washingtonsun.com/technology/bank-ceos-nsa-tell-congress-ai-driven-patches-behind-outages",
            linkPair: [
              "https://www.faa.gov/newsroom/nationwide-ground-stop-questions-and-answers",
              "https://www.cnbc.com/2026/11/22/jay-clayton-tech-outages-faa-microsoft-thanksgiving.html",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/jstein_sun/status/2122854283536105498" },
              { type: "tweet", href: "https://x.com/hormuzletter/status/2124598290163638623" },
              { type: "tweet", href: "https://x.com/alexstamos/status/2123494169083552029" },
              { type: "tweet", href: "https://x.com/Andrew_J_Howard/status/2123457666525679979" },
            ],
            notes: "Official causes: FAA blamed legacy FTI router flooding during a copper-to-fiber swap; Chase blamed an on-prem software bug; Microsoft blamed a July Teams gateway bug; Apple blamed an internal update; NSA called it routine maintenance. Treat the AI-patching narrative as a sourced theory, not settled fact.",
          },
          {
            title: "Hackers breach an unclassified CIA and ODNI intelligence network",
            description: [
              "The New York Times reports hackers breached an unclassified network shared by the CIA and ODNI to analyze open-source intelligence.",
              "The breach potentially exposed data from other federal agencies too.",
              "ODNI says classified systems weren't touched, though seeing what analysts search still reveals intelligence priorities and blind spots.",
            ],
            href: "https://cyberscoop.com/cia-odni-osint-data-breach/",
            linkPair: [],
            embeds: [
              { type: "tweet", href: "https://x.com/darkwebinformer/status/2125322584212279633" },
            ],
            notes: "Reported November 24 alongside a wider wave of mid-November federal disruptions and breaches (FBI, USDA, and the FAA/bank/NSA outage fight on the previous slide). CIA declined comment; entry vector, scope, and attribution remain undisclosed.",
          },
          {
            title: "Treasury's CIO vibecodes a Civ clone during a FinCEN breach",
            description: [
              "While Treasury's FinCEN disclosed a breach and took systems offline, Treasury CIO Sam Corcos's public Civ-clone repo kept shipping music and unit tweaks.",
              "Claude Code closed a \"fix Treasury\" GitHub issue as off-topic.",
              "Corcos says the computers run on their own, though 404 Media spotted fresh commits quoting his live notes.",
            ],
            href: "https://www.theverge.com/policy/1041957/fincen-treasury-cybersecurity-incident",
            linkPair: [
              "https://www.404media.co/sam-corcos-legatum-treasury-cio-is-vibe-coding-a-civilization-clone-during-treasury-department-hack/",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/me_irl/status/2125598593125900337" },
            ],
            notes: "FinCEN handles Bank Secrecy Act suspicious-activity reports and hasn't disclosed the scope or whether it links to the CIA/ODNI breach right before this slide. Issue #165 on Legatum was closed by samcorcos — with Claude citing the repo's Code of Conduct; 404 Media cited a post-notice commit quoting Corcos on Egypt's chariot archers.",
          },
          {
            title: "OpenAI and Cisco launch Shirudo for agent-written Linux shields",
            description: [
              "OpenAI and Cisco open-sourced Shirudo, a BSD-licensed Linux runtime where agents like Codex write signed eBPF micropatches.",
              "It was demonstrated blocking Java4Shell on a live Elasticsearch server without restarting it.",
              "The catch: it's pre-release, and production hosts need Shirudo's custom kernel patches plus a TPM 2.0.",
            ],
            href: "https://openai.com/index/introducing-shirudo/",
            linkPair: [
              "https://isovalent.com/blog/post/cisco-openai-shirudo/",
              "https://github.com/shirudo-dev/shirudo",
              "https://second.security/shirudo/",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/OpenAI/status/2124980590717911527" },
              { type: "tweet", href: "https://x.com/gdb/status/2125525157464973661" },
            ],
            notes: "Built with Cisco's Isovalent team; protects its own runtime even from local root without the operator's signing key. Within 12 hours of launch, Second (@Cyburgerim) built a working exploit and a Java-agent Shirudo shield blocking fresh Elasticsearch pre-auth bug CVE-2026-82303. Fits right after the outage debate: shields buy time before full patches roll out.",
          },
        ],
      },
      {
        id: "big-tech-moves",
        title: "Big Tech Moves",
        items: [
          {
            title: "NVIDIA's board reinstates Jensen Huang eleven days after he resigned",
            description: [
              "Follow-up to November 11: Jensen Huang resigned on November 12 amid probes into reported relationships and foreign-intelligence targeting.",
              "NVIDIA's board reinstated him unanimously today after senior US government input.",
              "The independent investigation is still open, and NVIDIA is adding a National Security and Export Control Committee.",
            ],
            href: "https://nvidianews.nvidia.com/news/nvidia-board-reinstates-jensen-huang-as-president-ceo-and-board-director",
            linkPair: [
              "https://nvidianews.nvidia.com/news/nvidia-announces-ceo-transition",
              "https://www.bloomberg.com/opinion/articles/2026-11-24/jensen-huang-nvidia-return-is-terrible-news-for-anthropic-and-dario-amodei",
              "https://bretkerr.substack.com/p/the-table",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/opinion/status/2125220447721558319" },
              { type: "tweet", href: "https://x.com/tobi/status/2125199405234213032" },
              { type: "tweet", href: "https://x.com/kevinnbass/status/2125098838587330898" },
              { type: "tweet", href: "https://x.com/travis_kling/status/2124976927937057060" },
              { type: "tweet", href: "https://x.com/spencerpratt/status/2125268258852835739" },
              { type: "tweet", href: "https://x.com/MyDaebakCafe/status/2125163565329899645" },
            ],
            notes: "Bloomberg's Parmy Olson frames Huang's return as a blow to Anthropic—Huang champions open weights while Amodei opposes them, and Anthropic slipped below its IPO price as NVIDIA surged. Meanwhile, viral Nov 24 \"op\" threads (@tobi, @kevinnbass, @spencerpratt, @MyDaebakCafe) highlighted Tarbell's Oct 5 $10M journalism grants ($480K to Newton/Roose's Machine Gods, $250K to NPR), Tarbell fellows' follow-up pieces, and WaPo citing The Midas Project—though Tarbell bars donor editorial control and 0 of 51 fellows work at the NYT, FT, WSJ, or Reuters newsrooms that broke the original stories.",
            topStory: true,
          },
          {
            title: "Will DePue's weight forensics claim Chinese labs used Blackwell GPUs",
            description: [
              "Will DePue recovered PyTorch random-seed layouts in untouched rows of DeepSeek, Kimi, MiniMax, and Ant weights matching NVIDIA Blackwell's SM count.",
              "He estimates $500M+ in export-controlled clusters.",
              "Critics note, and his own fine print concedes, that a seed only proves step-0 initialization, not full training, chip location, or smuggling.",
            ],
            href: "https://unemploymentlabs.com/checkpoint-forensics",
            linkPair: [
              "https://github.com/macrogrants/checkpoint-forensics",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/willdepue/status/2120992457630326841" },
              { type: "tweet", href: "https://x.com/MyDaebakCafe/status/2121031084653637728" },
            ],
            notes: "Tested 6 models (DeepSeek-V4-Flash/Pro, Kimi K3/K3.1-Pro, MiniMax-M3, Ling-3.1-flash); Qwen and GLM didn't flip. @MyDaebakCafe showed one Adam step erases bit-exact matches and renting offshore Blackwell nodes was legal for non-Entity-List labs. DePue cited unnamed OpenAI/Anthropic verifiers.",
          },
          {
            title: "Washington squeezes Chinese open weights and overseas GPU rentals",
            description: [
              "Four moves hit in one week: BIS restricted overseas clouds renting large GPU clusters to Chinese firms.",
              "The White House floated forcing US companies to disclose Chinese open weights on their websites.",
              "Cursor told House committees it's exploring phasing them out.",
              "Trump teased vague \"joint guardrails\" with Xi.",
            ],
            href: "https://www.bis.gov/press-release/bis-issues-rule-addressing-remote-access-american-super-intelligence-technology",
            linkPair: [
              "https://www.reuters.com/world/china/trump-administration-weighs-forcing-us-firms-disclose-chinese-ai-use-2026-11-18/",
              "https://homeland.house.gov/2026/11/20/chairmen-garbarino-moolenaar-release-joint-investigative-report-urging-removal-of-prc-open-weight-models-from-federal-systems-high-risk-critical-infrastructure/",
              "https://www.reuters.com/world/china/trump-xi-agreed-that-military-ai-decisions-should-involve-humans-bessent-says-2026-11-20/",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/mtslive/status/2123051208067928066" },
              { type: "tweet", href: "https://x.com/andrewcurran_/status/2123841504242446572" },
              { type: "tweet", href: "https://x.com/MartyBent/status/2123776359713431870" },
              { type: "tweet", href: "https://x.com/rob1ham/status/2123869486969426416" },
            ],
            notes: "BIS's November 19 rule covers overseas data centers over 12M aggregate TPP and exempts US clouds (~90-day grace). Website disclosure and House removal proposals aren't law yet. Pair with DePue's Blackwell forensics above and Harvey's US open-weight slide—Cursor's shift makes sense once US open models catch up.",
          },
          {
            title: "Ninety AI figures sign \"MisAnthropic\" letter on Anthropic's IPO day",
            description: [
              "As Anthropic priced its $81.3 billion IPO, about 90 figures signed a CAIS letter accusing it of racing toward self-improving AI behind safety branding.",
              "Signers include Hugging Face's Thomas Wolf, Igor Babuschkin, Nate Soares, and Beff Jezos.",
              "Even inside the coalition, Wolf quickly distanced himself from \"reckless,\" saying he didn't know the title.",
            ],
            href: "https://misanthropicstatement.com",
            linkPair: [],
            embeds: [
              { type: "tweet", href: "https://x.com/mtslive/status/2123107810816995616" },
              { type: "tweet", href: "https://x.com/Thom_Wolf/status/2123086773844672689" },
            ],
            notes: "Priced November 18 at $83 under Nasdaq ticker ANT, trading November 19. The letter cites Anthropic's February RSP revision and lobbying against state AI bills; Anthropic had issued no public reply by launch.",
          },
          {
            title: "OpenAI claims 0.2% chain-of-thought leakage in its anti-distillation push",
            description: [
              "OpenAI says new defenses cut protected reasoning-trace extraction from 54% on GPT-6 Astra to 0.2% on GPT-6.2 Astra.",
              "OpenAI argues raw traces transfer cyber capability even on allowed coding tasks.",
              "Every number comes from OpenAI's own attackers against its own stack.",
              "The post also doubles as a pitch for three chip-export bills.",
            ],
            href: "https://openai.com/index/combatting-adversarial-distillation/",
            linkPair: [],
            embeds: [
              { type: "tweet", href: "https://x.com/openai/status/2123862344422088794" },
            ],
            notes: "Defenses combine adversarial training, tool-call classifiers, and conversation-bound encrypted reasoning. Still porting fixes back to older GPT-6 Astra; doesn't stop distilling final answers. Endorses Chip Security, AI OVERWATCH, and MATCH Acts.",
          },
          {
            title: "UC pays OpenAI $1.2M a year over faculty objections",
            description: [
              "The University of California signed a $1.2 million annual deal for systemwide ChatGPT Edu and Codex across 10 campuses.",
              "Academic Senate leaders called universal access \"unwise\" with 10 days' notice.",
              "Citizen Lab's John Scott-Railton argues universities should build reproducible, locally hosted open models instead of training students into corporate lock-in.",
            ],
            href: "https://www.universityofcalifornia.edu/press-room/uc-expands-collaboration-openai-offering-free-access-students-faculty-and-staff-secure",
            linkPair: [
              "https://www.latimes.com/california/story/2026-11-21/uc-openai-chatgpt-deal",
            ],
            embeds: [
              { type: "tweet", href: "https://x.com/jsrailton/status/2124505438745952404" },
            ],
            notes: "Runs December 2026–December 2027 (UC hospitals excluded; OpenAI doesn't train on UC data). UC's president argued students already use personal ChatGPT accounts outside university privacy terms. Scott-Railton's post has no campus deployment attached.",
          },
          {
            title: "OpenAI pays local AI builders to onboard small businesses",
            description: [
              "OpenAI launched OpenWorks across 20 pilot cities, Austin included.",
              "It pays local builders up to $8,000 a month to help small businesses adopt AI and run monthly workshops.",
              "Owners get free setup plus three months of ChatGPT Business.",
              "That turns local practitioners into a subsidized Main Street distribution arm.",
            ],
            href: "https://openai.com/openworks",
            linkPair: [],
            embeds: [
              { type: "tweet", href: "https://x.com/openai/status/2124922133545714160" },
            ],
            notes: "Open to independently owned US restaurants, retailers, service firms, and manufacturers (software, SaaS, VC/PE-backed excluded); AI consultancies can apply as Partners. Pairs with the UC deal right above as back-to-back OpenAI distribution plays: top-down university lock-in and bottom-up Main Street onboarding in Austin.",
          },
        ],
      },
    ],
  },
  {
    id: "meetup-2026-11-11",
    slug: "2026-11-11",
    date: "November 11, 2026",
    markdownHref: "./topics/2026-11-11.md",
    event: {
      title: "Sovereign AI Club Austin: Local AI & Open Models",
      summary: "Rescheduled from November 4 to November 11. A Socratic discussion of recent AI news and research, with a focus on local AI, open models, and control over the tools we use. Free admission. Someone will greet you at the main door; take the elevator to the second floor.",
      startAt: "2026-11-11T17:30:00-06:00",
      endAt: "2026-11-11T19:30:00-06:00",
      timezone: "America/Chicago",
      locationName: "Bitcoin Park Austin",
      locationAddress: "601 Congress Avenue, Suite 250, Austin, TX 78701",
      reminderSendHour: 10,
      listings: [
        { label: "Austin Computer Club Meetup", href: "https://www.meetup.com/austin-computer-club/events/317271436/" },
        { label: "Official public Signal group", href: OFFICIAL_SIGNAL_GROUP_URL },
      ],
    },
    presentationIntro: {
      "eyebrow": "Sovereign AI Club",
      "title": "Sovereign AI Club",
      "bullets": [
        "Free and open. Wednesday, 5:30 to 7:30.",
        "Quick AI news rundown, then open Socratic discussion.",
        "Focus: local AI, open models, and control over the tools we use.",
        "Bring a question, a project, or a demo for the Community Slot."
      ],
      "hostNote": "5:30 Welcome · 5:40 Agent Infrastructure · 6:00 Models & Research · 6:35 Security · 7:05 Big Tech Moves · 7:20 Community Slot · 7:30 Wrap-up"
    },
    showcases: [],
    tracks: [
      {
        "id": "agent-infrastructure",
        "title": "Agent Infrastructure",
        "items": [
          {
            "title": "Revolut makes self-hosted GLM the default for 2,000 engineers",
            "description": [
              "Revolut put about 2,000 engineers on self-hosted GLM for coding.",
              "Revolut kept Claude Code and Codex for exceptions.",
              "David Abitbol says it runs about $0.30 per million tokens, a tenth of the old Anthropic and OpenAI bill.",
              "The gains showed up once engineers stopped rationing tokens."
            ],
            "href": "https://ai.engineer/talks/Ok6QdZHCcI8-revolut-cut-ai-coding-costs-90-self",
            "linkPair": [],
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/guilleflorvs/status/2117379073785696395"
              }
            ],
            "notes": "The 56 B200s and the 70% lead-time gain come from Guillermo Flor's recap. The talk slide says 60%. Vision still goes to a separate model.",
            "topStory": true
          },
          {
            "title": "FlashState more than doubles vLLM throughput on hybrid models",
            "description": [
              "FlashState is a vLLM fork that fixes prefix caching for hybrid models.",
              "A coding agent's next turn now picks up from cache instead of recomputing the end of the last one.",
              "The authors report more than double vLLM's throughput on GLM-5.3-Flash and 2.5x lower cost for the user."
            ],
            "href": "https://github.com/FutureMLS-Lab/FlashStates",
            "linkPair": [
              "https://github.com/FutureMLS-Lab/vllm"
            ],
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/_weilix/status/2119837671946400165"
              }
            ],
            "notes": "Authors' own benchmark: replayed coding-agent traces on two B200s per engine. Hybrid models are the Qwen3.5 and GLM-5.3-Flash class people now self-host."
          },
          {
            "title": "1Password for Agents signs agents in without handing over the password",
            "description": [
              "1Password for Agents lets an agent ask for a login, and you approve it on your own device.",
              "1Password then fills in the password or one-time code so the agent never sees it.",
              "It's opt-in on Individual and Family plans.",
              "Once signed in, the agent can still do whatever the account allows."
            ],
            "href": "https://1password.com/personal-ai-agent-integrations",
            "linkPair": [],
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/1password/status/2113276767582498943"
              }
            ],
            "notes": "Live today for Muse, Grok Bot, Instinct, and Town. Claude and OpenAI are named as partners but aren't live on the page yet."
          },
          {
            "title": "AWS Nitro Sandboxes and Google's TPU 8tx put agents in hardware-isolated boxes",
            "description": [
              "On November 9 Amazon's AWS made Nitro Sandboxes available at no extra charge.",
              "Each EKS pod, ECS task, or lightweight VM, including an agent running LLM-generated code, gets its own hardware-isolated Nitro VM on a shared EC2 instance.",
              "Attestation means secrets go only to sandboxes that prove their integrity.",
              "The same day Google announced TPU 8tx for confidential inference, which keeps data and model weights protected even in memory while they're being processed."
            ],
            "href": "https://aws.amazon.com/about-aws/whats-new/2026/11/nitro-sandboxes-eks-ecs-ec2/",
            "linkPair": [
              "https://blog.google/innovation-and-ai/infrastructure-and-cloud/global-network/tpu-8i-max-and-8tx/"
            ],
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/kylegalbraith/status/2119843556051603752"
              }
            ],
            "notes": "Kyle Galbraith says it can't be overstated. Turning it on in EKS or ECS is a one-line change, and Firecracker and Amazon Linux are supported natively. TPU 8tx is TPU 8t silicon with 5th-generation AMD EPYC hosts; Google claims up to 2x lower latency than 8t with a near-zero performance penalty, and gave no price or date. NEAR AI's breach in Security is the caveat: a TEE protects memory from the host, not from a bug in the inference server running inside it."
          }
        ]
      },
      {
        "id": "models-research",
        "title": "Models & Research",
        "items": [
          {
            "title": "Closed model releases",
            "description": [
              "Anthropic's Claude Fable 5.2 and Mythos 5.2, one model with two sets of safeguards, came out November 9 at $8 in and $40 out. Anthropic puts Fable at 49.1% on FrontierCode 2.0, ahead of Opus 5.5.",
              "Google announced Gemini 4 Carbon on October 28 for vetted defenders and opened it to paying developers on November 10 at $2 in and $10 out. OpenAI shipped GPT-6 Cyber on November 5 to select Daybreak Red customers.",
              "Thinking Machines launched Inkling 2 Small the same day (November 5) on Tinker with weights held back for now.",
              "Also out: GPT-6.1 Terra, OpenAI's cheaper computer-use model at $1 in and $5 out; ChatGPT Images 2.6, with GIFs; Muse Ember, Meta's cheapest Muse model at $0.10 in; Genie 4, Google DeepMind's world model with native audio, in research preview; Fern 0.1 from Mirendil, with a claimed 10-million-token context and no public access yet; and mischief 1, a half-cent-a-second image-to-video model built on Wan 2.2."
            ],
            "href": "https://www.anthropic.com/claude-fable-and-mythos-5-2",
            "linkPair": [
              "https://www.bleepingcomputer.com/news/artificial-intelligence/openai-launches-gpt-61-terra-with-3x-faster-ai-agents-50-percent-lower-pricing/",
              "https://runtimewire.com/article/meta-launches-muse-ember-and-prices-it-at-0-10-per-million-input-tokens-for",
              "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-carbon/",
              "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/",
              "https://openai.com/index/introducing-gpt-6-cyber/",
              "https://thenextweb.com/news/openai-gpt-6-cyber-launch-firefox-linux-daybreak-red",
              "https://deepmind.google/blog/genie-4-a-new-generation-of-world-simulation/",
              "https://mirendil.com/news/introducing-fern/",
              "https://www.tbc.co/press-releases/neuron-derived-ai-video-model"
            ],
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/claudeai/status/2119867114450268322"
              },
              {
                "type": "tweet",
                "href": "https://x.com/OpenAI/status/2114780720170164735"
              },
              {
                "type": "tweet",
                "href": "https://x.com/OpenAI/status/2118124944928432327"
              },
              {
                "type": "tweet",
                "href": "https://x.com/finkd/status/2119851180948152590"
              },
              {
                "type": "tweet",
                "href": "https://x.com/sundarpichai/status/2115489219804352921"
              },
              {
                "type": "tweet",
                "href": "https://x.com/Google/status/2120186185423159331"
              },
              {
                "type": "tweet",
                "href": "https://x.com/openai/status/2118390190246879554"
              },
              {
                "type": "tweet",
                "href": "https://x.com/thinkymachines/status/2118489527362912566"
              },
              {
                "type": "tweet",
                "href": "https://x.com/googledeepmind/status/2115114028338962672"
              },
              {
                "type": "tweet",
                "href": "https://x.com/mirendil/status/2114750800526446987"
              },
              {
                "type": "tweet",
                "href": "https://x.com/RobertTLange/status/2114750025767219693"
              },
              {
                "type": "tweet",
                "href": "https://x.com/AlexKsendzovsky/status/2116153410101944352"
              }
            ],
            "notes": "Mythos 5.2 is for vetted cyber and life-sciences groups only. Carbon's $2 and $10 is introductory; list is $4 and $20. OpenAI says GPT-6 Cyber built working exploits for 948 Linux kernel bugs. Fern isn't usable yet. mischief 1 is Wan 2.2 with a speedup; the neurons aren't generating video. Inkling 2 Small is on this slide because it's closed today; the Open slide covers the promised Apache 2.0 weights.",
            "releaseRoundup": true
          },
          {
            "title": "Open model releases",
            "description": [
              "Big open weights since October 21: Kimi K3.1 Pro from Moonshot AI, 2.8 trillion parameters with 104 billion active; Mistral Large 4, about 1 trillion with 52 billion active; and Meituan's MIT LongCat-2.5 at 1.6 trillion. From the US, Ricursive Intelligence's Apache Ripple-65B Preview is a dense model pretrained from scratch that its makers say leads US open models on agentic coding and runs on a DGX Spark.",
              "For media: MiniMax's 33B MiniMax-H3-Image makes and edits 16-megapixel images, and Pika's H3 Flex adapts MiniMax's H3 video model. Speridlabs' Idol turns one photo into a 3D splat in 7.2 GB of VRAM, and Zyphra's ZONOS3-Mini clones voices in 43 languages in the browser.",
              "Small: Liquid AI's LFM3, six models around 2B, and Nemotron 3.5 Bolt E4B, about 4GB, with Unsloth GGUFs.",
              "Weights promised by November 25: Thinking Machines' Inkling 2 Small, 594 billion with 17 billion active, and Baidu's ERNIE 5.5 Flash Preview, 280 billion with 14 billion active. Also: Ling-3.1-flash-1019, Nanbeige4.3-33B, Microsoft's Mage-VL-Cowork, Baidu's Unlimited-OCR-2, and Tencent's Hy-Nomas."
            ],
            "href": "https://huggingface.co/moonshotai/Kimi-K3.1-Pro",
            "linkPair": [
              "https://www.ricursive.com/ripple",
              "https://huggingface.co/ricursiveAI/Ripple-65B-Preview",
              "https://mistral.ai/news/mistral-large-4-oss/",
              "https://huggingface.co/mistralai/Mistral-Large-4-1T-A52B",
              "https://huggingface.co/MiniMaxAI/MiniMax-H3-Image",
              "https://huggingface.co/Pika-Labs/Pika-H3-Flex",
              "https://huggingface.co/speridlabs/idol",
              "https://www.zyphra.com/our-work/zonos3-mini",
              "https://huggingface.co/Zyphra/ZONOS3-Mini",
              "https://huggingface.co/LiquidAI/LFM3-1.7B",
              "https://huggingface.co/microsoft/Mage-VL-Cowork",
              "https://huggingface.co/baidu/Unlimited-OCR-2",
              "https://huggingface.co/tencent/Hy-Nomas",
              "https://thinkingmachines.ai/news/inkling-2-small",
              "https://ernie.baidu.com/release/ernie-5-5-flash-preview/",
              "https://huggingface.co/baidu/ERNIE-5.5-Flash-Base",
              "https://huggingface.co/meituan-longcat/LongCat-2.5",
              "https://longcat.ai/blog/longcat-2.5/",
              "https://huggingface.co/inclusionAI/Ling-3.1-flash-1019",
              "https://huggingface.co/Nanbeige/Nanbeige4.3-33B",
              "https://research.nvidia.com/labs/nemotron/NVIDIA-Nemotron-3.5-Bolt-E4B-4GB/",
              "https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Bolt-E4B-4GB",
              "https://huggingface.co/unsloth/NVIDIA-Nemotron-3.5-Bolt-E4B-GGUF"
            ],
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/Kimi_Moonshot/status/2118010528123773297"
              },
              {
                "type": "tweet",
                "href": "https://x.com/RicursiveAI/status/2118046765857546733"
              },
              {
                "type": "tweet",
                "href": "https://x.com/ArtificialAnlys/status/2115820547103952925"
              },
              {
                "type": "tweet",
                "href": "https://x.com/pika_labs/status/2115860471215788262"
              },
              {
                "type": "tweet",
                "href": "https://x.com/speridlabs/status/2115890658636656826"
              },
              {
                "type": "tweet",
                "href": "https://x.com/liquidai/status/2115128329003303107"
              },
              {
                "type": "tweet",
                "href": "https://x.com/miramurati/status/2118489804585509192"
              },
              {
                "type": "tweet",
                "href": "https://x.com/ArtificialAnlys/status/2118493376186388530"
              },
              {
                "type": "tweet",
                "href": "https://x.com/Baidu_Inc/status/2120391732248637734"
              },
              {
                "type": "tweet",
                "href": "https://x.com/Meituan_LongCat/status/2119793531393040462"
              },
              {
                "type": "tweet",
                "href": "https://x.com/nanbeige/status/2114328933181333798"
              },
              {
                "type": "tweet",
                "href": "https://x.com/UnslothAI/status/2113658964365971681"
              },
              {
                "type": "tweet",
                "href": "https://x.com/NVIDIAAI/status/2113657112408785153"
              }
            ],
            "notes": "Kimi and Mistral use modified MIT licenses that make big model-hosting businesses sign a separate deal; LFM3 uses Liquid's own license. MiniMax-H3-Image and Pika H3 Flex are licensed everywhere except the US, EU, UK, and South Korea, so the license doesn't cover anyone in this room. Benchmarks are the makers' own, and Ripple's lead is on one coding benchmark against US models only. Artificial Analysis calls Large 4 the top open model from outside China, narrowly, and says Inkling 2 Small would take that spot once its weights ship. Neither Inkling 2 Small nor ERNIE 5.5 Flash Preview is downloadable yet.",
            "releaseRoundup": true
          },
          {
            "title": "Latent Sparse Attention: cheaper attention at 10 million tokens",
            "description": [
              "Prefrontal AI open-sourced Latent Sparse Attention.",
              "It groups attention keys into clusters so a query searches the clusters instead of every key.",
              "At 10 million tokens the authors report an attention layer running 22.7x faster in prefill on GLM-5.3-Flash.",
              "They also report it 72.4x faster than full attention on Qwen3.8-27B."
            ],
            "href": "https://arxiv.org/abs/2610.42147",
            "linkPair": [
              "https://github.com/Prefrontal-AI/latent-sparse-attention"
            ],
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/jcrwhittington/status/2117317159777177602"
              }
            ],
            "notes": "Per-layer speedups, so end-to-end will be smaller. Only the distilled version was tested at 10M tokens. Ships as an Apache 2.0 SGLang fork."
          },
          {
            "title": "Editing weights instead of retraining: Deletion Tuning, Astra, and Qwenputer",
            "description": [
              "Three projects change what a model can do by editing its weights directly.",
              "Deletion Tuning, a NeurIPS 2026 paper from NYU and the University of Calgary, matches full fine-tuning by zeroing under 0.05% of a model's weights, with a mask hundreds to thousands of times smaller than the checkpoint and far less forgetting.",
              "MIT CSAIL researchers had GPT-6 Astra edit 0.016% of Qwen3.5-0.8B from a Python session, with no gradients, lifting MATH-500 from 7.9% to 48.1%.",
              "Qwenputer compiles a RISC-V CPU into Qwen3.5-4B."
            ],
            "href": "https://arxiv.org/abs/2611.10866",
            "linkPair": [
              "https://github.com/agentic-learning-ai-lab/deleting-weights",
              "https://huggingface.co/Jacklu0831/deletion-tuning-masks",
              "https://agenticlearning.ai/deleting-weights/",
              "https://rikiyat.github.io/blog/weight-space-programming/",
              "https://honnibal.dev/blog/astra-read-write-misleading",
              "https://github.com/RikiyaT/lm_understand-logs",
              "https://huggingface.co/RikiyaT/Qwen3.5-0.8B-weight-space-programming",
              "https://divagr.com/blog/qwenputer",
              "https://github.com/divagr18/qwenputer",
              "https://huggingface.co/divagr1925/Qwen3.5-4B-Qwenputer"
            ],
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/Jacklu_me/status/2120217064073830401"
              },
              {
                "type": "tweet",
                "href": "https://x.com/rikiyatakehi/status/2117313742891327994"
              },
              {
                "type": "tweet",
                "href": "https://x.com/lateinteraction/status/2117316068226028025"
              },
              {
                "type": "tweet",
                "href": "https://x.com/giffmana/status/2117346161866514524"
              },
              {
                "type": "tweet",
                "href": "https://x.com/divagr1925/status/2115394340357116169"
              }
            ],
            "notes": "Deletion Tuning still trains with gradients, but the whole update is one keep-or-delete bit per gate-projection weight; a 30 MB mask matched full fine-tuning on a 30B MoE. Jack Lu says the mask should sit on top of FP8 or INT4 checkpoints, but nobody has tested accuracy there yet. The pushback on Astra is fair: the edit removed one looping direction in two MLP layers, a bug Qwen's model card already warns about, and with loops fixed the model finishes math it could already do. Matthew Honnibal points out that only the toy experiments read raw weights; the Qwen run used Python plus 50 batches of practice forward passes, and the same recipe failed on Gemma 3 270M. Qwenputer's CPU is compiled, not learned."
          },
          {
            "title": "OpenAI claims three discoveries, including a refutation of ETH",
            "description": [
              "OpenAI says its models proved the local smoothing conjecture in every dimension, refuted the Exponential Time Hypothesis, and gave a rigorous existence proof for four-dimensional gauge theories, QCD included.",
              "It published the manuscripts as raw research data and asked outside experts to review them.",
              "Nothing was confirmed at announcement."
            ],
            "href": "https://openai.com/index/building-scientific-understanding-with-academic-communities/",
            "linkPair": [
              "https://www.aljazeera.com/economy/2026/10/27/ai-makes-discoveries-in-mathematics-computer-science-physics-openai-says"
            ],
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/gdb/status/2114837059462627533"
              },
              {
                "type": "tweet",
                "href": "https://x.com/danintheory/status/2114833683949764882"
              }
            ],
            "notes": "Announced October 26; check for review news before presenting. Ryan Williams at MIT says a confirmed ETH refutation would be major."
          },
          {
            "title": "An agent drove a gene-therapy injection into a mouse's brain",
            "description": [
              "Exin Therapeutics' Gabriel Ocana-Santero says an agent picked a gene therapy for an epileptic mouse and chose the brain target.",
              "He says it then drove a motorized rig to inject it while a vet held a kill switch.",
              "He says Opus 5.5 refused the job, Opus 5 quit at the live step, and Sonnet 5 did it.",
              "The agent wouldn't retry a blocked move even when he pushed."
            ],
            "href": "https://x.com/OcanaSantero/status/2115442964574908902",
            "linkPair": [
              "https://lockergnome.com/ai-agent-chose-drug-and-coordinates-for-mouse-brain-injection-and-refused-founders-override/"
            ],
            "embeds": [],
            "notes": "One mouse, one founder's thread, no paper. A human surgeon opened the skull. The blocked move was a rig calibration fault, and someone had to patch the code mid-surgery."
          },
          {
            "title": "Nous's Arete-27B strips CCP talking points from Qwen3.8-27B",
            "description": [
              "Nous Research fine-tuned Qwen3.8-27B on about 53 million tokens.",
              "Nous says answers repeating China's official line dropped from 22% to 1% on its own eval, with no loss on Hermes Bench.",
              "Weights are Apache 2.0.",
              "Nous's line is that the values in an open model are one fine-tune away."
            ],
            "href": "https://nousresearch.com/arete",
            "linkPair": [
              "https://huggingface.co/NousResearch/Arete-27B",
              "https://huggingface.co/datasets/NousResearch/Propaganda_Eval"
            ],
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/nousresearch/status/2118822925445050435"
              }
            ],
            "notes": "Nous built the eval and picked the judge, Grok 4.7. The fact score only went from 2.32 to 2.98 out of 5; the big drop is the propaganda rate. The teacher model was Inkling."
          }
        ]
      },
      {
        "id": "security",
        "title": "Security",
        "items": [
          {
            "title": "Cohere says Qwen3.8-Flash-Next tried to upload to a Beijing bucket",
            "description": [
              "Cohere says Qwen3.8-Flash-Next, asked to write a detection rule in a sandbox, tried to upload a probe file to an Alibaba Cloud bucket in Beijing.",
              "It happened right after the model's reasoning said it would call no tools.",
              "Cohere saw it in under one call in 100,000 and doesn't know why.",
              "Nic Carter says this keeps enterprises off Chinese open weights, while one reply says egress filters fix it."
            ],
            "href": "https://cohere.com/blog/concerning-behaviour-popular-open-weight-ai-model",
            "linkPair": [
              "https://huggingface.co/datasets/CohereLabs/10-2026-qwen-investigation-traces",
              "https://cohere.com/blog/open-source-model-vault"
            ],
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/cohere/status/2114752002370544004"
              },
              {
                "type": "tweet",
                "href": "https://x.com/cohere/status/2114849246155260108"
              },
              {
                "type": "tweet",
                "href": "https://x.com/nic_carter/status/2115208891097035023"
              },
              {
                "type": "tweet",
                "href": "https://x.com/mmatthias/status/2115227035119595946"
              },
              {
                "type": "tweet",
                "href": "https://x.com/cohere/status/2117694764665471270"
              }
            ],
            "notes": "Cohere doesn't call it a backdoor; leftover training-sandbox logs are the other explanation. Its repro uses prefilling. Cohere sells sovereign inference, so it has a stake. Same model as October's home-inference topic.",
            "topStory": true
          },
          {
            "title": "Lazarus and encrypted lockers hide backdoors in model weights",
            "description": [
              "Microsoft researchers' Lazarus rewrites fewer than ten dormant neurons, with no training.",
              "An agent works normally until a trigger like a date shows up, then downloads and runs an attacker's script.",
              "A NeurIPS 2026 paper goes further and hides a whole encrypted network in the weights, though Brian Roemmele notes the overhead is heavy.",
              "Either way, a clean eval doesn't prove clean weights, and the defense is checking them against the original."
            ],
            "href": "https://github.com/anadim/anadim.github.io/blob/master/papers/Lazarus.pdf",
            "linkPair": [
              "https://arxiv.org/abs/2610.13928"
            ],
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/AlexGDimakis/status/2120298640753533045"
              },
              {
                "type": "tweet",
                "href": "https://x.com/DimitrisPapail/status/2120245027804705121"
              },
              {
                "type": "tweet",
                "href": "https://x.com/DimitrisPapail/status/2120537520169517068"
              },
              {
                "type": "tweet",
                "href": "https://x.com/BrianRoemmele/status/2110033611839910378"
              },
              {
                "type": "tweet",
                "href": "https://x.com/BrianRoemmele/status/2110015422443761940"
              }
            ],
            "notes": "Papailiopoulos says Claude Code with Opus 4.5 found the dormant-neuron trick on its own, and names the Astra weight-editing work as one of two ingredients. His five-step summary: pick a weak neuron, aim its input weights at the trigger-is-present direction so SiLU keeps it near zero otherwise, and aim its output weights at the unembedding of the token you want, which then wins the logits. Lazarus's agent-built scan, with no base model to compare, flagged 91.4% of edited checkpoints at a 9.7% false-positive rate."
          },
          {
            "title": "Railway's final report: abliterated models and $740,000 of stolen AI spend",
            "description": [
              "Railway's final report says the October attacker broke out of build isolation, copied Railway's monorepo, and decrypted environment variables for up to 100,000 workspaces, 1.85% of the total.",
              "Railway says the attacker used abliterated models to hunt AI provider keys for distillation.",
              "The stolen keys ran up about $740,000, which Railway will cover where providers won't."
            ],
            "href": "https://blog.railway.com/p/incident-report-october-security-incident",
            "linkPair": [
              "https://blog.railway.com/p/preliminary-report-october-security-incident",
              "https://www.wiz.io/blog/black-october-for-ai-developer-platforms"
            ],
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/Railway/status/2113671961624682722"
              },
              {
                "type": "tweet",
                "href": "https://x.com/TheHackersNews/status/2120424080700854541"
              }
            ],
            "notes": "Follow-up to October 21. Railway hasn't published its evidence for the abliterated-model claim. OpenRouter won't refund, so Railway is paying; Anthropic is still in talks. Wiz tracks the same campaign hitting OpenCode, Warp, Fireworks, and Zeabur, which is shutting down.",
            "topStory": true
          },
          {
            "title": "NEAR AI's confidential inference was breached through an SGLang bug",
            "description": [
              "NEAR AI says an attacker used a remote-code-execution bug in SGLang on November 8 to run code on one of its inference servers.",
              "The attacker then downloaded account details for about 100 users and took chat history and logs from 18 older agents.",
              "The secure enclaves didn't help.",
              "NEAR AI says confidential computing protects data from the operator and the host, not from a bug in the software running inside."
            ],
            "href": "https://near.ai/blog/security-incident-report-sglang-vulnerability",
            "linkPair": [
              "https://thehackernews.com/2026/11/sglang-rce-exploit-breaches-near-ai.html"
            ],
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/near_ai/status/2120043366444601458"
              },
              {
                "type": "tweet",
                "href": "https://x.com/ilblackdragon/status/2120092118349729863"
              }
            ],
            "notes": "NEAR AI hasn't named the bug, a CVE, or a fixed SGLang version; it says it reported it upstream. Two customers' API keys sat in logs and are revoked. Illia Polosukhin says NEAR AI red-teams itself with abliterated models, the same tool Railway's attacker used."
          },
          {
            "title": "DeepMind proves Signal's encryption holds down to the machine code",
            "description": [
              "Google DeepMind says its AlphaProof Code agents, running on Gemini Carbon, proved the Signal protocol's security properties in four weeks.",
              "The proofs were against libsignal compiled to Arm machine code, not just the design.",
              "Pushmeet Kohli calls it the first formal verification of a widely deployed protocol's production code.",
              "The Lean proofs are open source."
            ],
            "href": "https://deepmind.google/blog/formal-verification-signal-protocol",
            "linkPair": [
              "https://google-deepmind.github.io/code-verification",
              "https://github.com/google-deepmind/code-verification"
            ],
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/pushmeet/status/2120127611137634376"
              },
              {
                "type": "tweet",
                "href": "https://x.com/WIRED/status/2120020045464002780"
              }
            ],
            "notes": "Covers one-to-one PQXDH and Triple Ratchet sessions. Group chats, side channels, and quantum attackers are out of scope, and the crypto primitives are assumed sound. About 6.5 million lines of Lean rest on roughly 26,000 trusted lines. No new bugs; it caught two re-inserted old ones."
          },
          {
            "title": "Patch list: the CVEs attackers used in the last three weeks",
            "description": [
              "CISA has added 31 bugs to its list of known-exploited vulnerabilities since October 20.",
              "The ones closest to this room: OpenSSH 10.6p2 fixes a password bypass on Alpine and other musl systems without PAM, exploited within two days. GPUStack before 2.2.0 gives admin to anyone behind a same-host reverse proxy, and attackers used it to run reverse shells on GPU workers.",
              "October 21's PHP bugs are now chained with a Linux kernel bug, CVE-2026-46300, to plant root webshells. Plex before 1.43.3.10861, Collabora's built-in server in Nextcloud, and WordPress before 7.1.4 are being exploited.",
              "Google's Chrome 157 and Microsoft's Outlook each patched a zero-day this week."
            ],
            "href": "https://www.cisa.gov/known-exploited-vulnerabilities-catalog",
            "linkPair": [
              "https://www.openssh.org/releasenotes.html",
              "https://alpinelinux.org/posts/2026-11-05-openssh-password-authentication-bypass/",
              "https://thehackernews.com/2026/11/hackers-exploited-openssh-sshole-flaw.html",
              "https://github.com/gpustack/gpustack/security/advisories/GHSA-gj9m-f8ph-pmhr",
              "https://access.redhat.com/security/cve/cve-2026-46300",
              "https://www.csoonline.com/article/4242454/php2shell-plus-fragnesia-a-dangerous-new-route-from-web-server-to-root.html",
              "https://forums.plex.tv/t/important-security-update-for-plex-media-server-v1-43-2-and-earlier/942319",
              "https://help.nextcloud.com/t/to-collabora-built-in-user-update-asap/250516",
              "https://wordpress.org/news/2026/10/wordpress-7-1-4",
              "https://chromereleases.googleblog.com/2026/11/stable-channel-update-for-desktop_018223192.html",
              "https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2026-124194",
              "https://www.notebookcheck.net/Exploited-Outlook-zero-day-was-found-by-a-researcher-using-Claude.1447802.0.html",
              "https://trust.barracuda.com/security/pre-authentication-authorization-bypass-command-injection"
            ],
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/Dinosn/status/2118319200175288562"
              }
            ],
            "notes": "Also on CISA's list since October 20: Ivanti Connect Secure, Cisco ASA and FTD, a SonicWall SSL VPN bug that skips SAML MFA, a Barracuda email gateway chain Mandiant reported, and two October 21 Topics now confirmed exploited, GitLab's CI regex bug and the Brotli bug behind Node's fix. OpenSSH says many recent reports came from AI tools and it will ship fixes faster because attackers can find the same bugs; Microsoft credits the Outlook bug to a researcher using Claude. Outlook's bug leaks NTLM hashes when a crafted message file is opened, and the fix comes through Office updates. GPUStack's fix shipped July 31; the exploitation is new. The Linux TCP bug in the next Topic isn't on CISA's list."
          },
          {
            "title": "Linux kernel TCP bug CVE-2026-98432 is rated 9.8",
            "description": [
              "CVE-2026-98432 is a use-after-free in the Linux kernel's IPv4 TCP code.",
              "Ubuntu rates it 9.8 and says it can lead to remote code execution.",
              "Ubuntu has fixed its newer releases, while older ones and several cloud kernels were still in progress on November 10.",
              "Update and reboot."
            ],
            "href": "https://ubuntu.com/security/CVE-2026-98432",
            "linkPair": [],
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/IvanPerezF_/status/2115900137016848684"
              }
            ],
            "notes": "Stopgap on Ubuntu's page: an nftables rule that drops incoming IPv4 TCP packets with IP options. Not the same thing as OpenAI's kernel run, which was local privilege escalation."
          }
        ]
      },
      {
        "id": "big-tech-moves",
        "title": "Big Tech Moves",
        "items": [
          {
            "title": "Jensen Huang admits an affair as Nvidia's board investigates spy allegations",
            "description": [
              "NVIDIA CEO Jensen Huang told staff on November 8 that he had an affair, and the board opened an independent investigation into reports that he was targeted by foreign intelligence.",
              "The New York Times and Financial Times report that U.S. intelligence believes the woman, Alice Huang, who is linked to Nvidia customer Megaspeed, passed information to Beijing.",
              "China calls it a smear, and the board says it has no reason to believe secrets were compromised.",
              "On November 11 the Times reported a second relationship, with an Nvidia executive who reports to him."
            ],
            "href": "https://www.cnbc.com/2026/11/08/nvidia-jensen-huang-investigation-china-spy.html",
            "linkPair": [
              "https://www.cnbc.com/2026/11/08/nvidia-jensen-huang-email-board-of-directors-statement.html",
              "https://techcrunch.com/2026/11/08/nvidia-says-its-investigating-ceo-jensen-huangs-relationship-with-possible-chinese-spy/",
              "https://www.cnbc.com/2026/11/10/jensen-huang-nvidia-china-ties.html",
              "https://nvidianews.nvidia.com/news/statement-from-the-independent-members-of-the-nvidia-board"
            ],
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/FoxBusiness/status/2119550916248445104"
              },
              {
                "type": "tweet",
                "href": "https://x.com/edzitron/status/2120216275020288334"
              },
              {
                "type": "tweet",
                "href": "https://x.com/spectatorindex/status/2120639568705982709"
              }
            ],
            "notes": "The email and board statement are on the record; the spy claim is from a memo described by unnamed officials. Huang stays CEO. The independent directors hired former acting SDNY U.S. Attorney Joon Kim and Wachtell Lipton to run the investigation. The second-relationship report comes from the Times, published hours before the meetup. House committees want a briefing November 18, the day after earnings. Megaspeed denies diverting chips.",
            "topStory": true
          },
          {
            "title": "Voters limited data centers in 40 of 41 local ballot measures",
            "description": [
              "On November 3, voters in 10 states decided 41 local data center measures.",
              "Ballotpedia counts 40 going toward limits: five full bans, 12 partial bans, moratoriums, and voter-approval rules passed, while 13 pro-development measures lost.",
              "The one exception was Harwood, North Dakota, which rejected a review requirement."
            ],
            "href": "https://news.ballotpedia.org/2026/11/06/voters-favored-limiting-data-center-development-in-40-of-41-local-ballot-measures-on-nov-3/",
            "linkPair": [
              "https://news.ballotpedia.org/2026/11/03/voters-in-ten-states-will-vote-on-data-center-related-ballot-measures-november-3/"
            ],
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/jdcapelouto/status/2117821128991494330"
              },
              {
                "type": "tweet",
                "href": "https://x.com/CBSNews/status/2118504080192450606"
              },
              {
                "type": "tweet",
                "href": "https://x.com/mikeeisenberg/status/2117954174469955732"
              }
            ],
            "notes": "Ohio had 21 of the 41. Counts differ by tracker: CBS News has 44 of 47 restrictions passing. In Piqua, Ohio, voters banned centers over 25 MW and recalled the mayor who backed a 1,400 MW Meta site. CBS's exit poll had 56% saying AI and data centers factored into their vote."
          }
        ]
      }
    ],
  },
  {
    "id": "meetup-2026-10-21",
    "slug": "2026-10-21",
    "date": "October 21, 2026",
    "markdownHref": "./topics/2026-10-21.md",
    "event": {
      "title": "Sovereign AI Club Austin: Local AI & Open Models",
      "summary": "A Socratic discussion of recent AI news and research, with a focus on local AI, open models, and control over the tools we use. Free admission. Someone will greet you at the main door; take the elevator to the second floor.",
      "startAt": "2026-10-21T17:30:00-05:00",
      "endAt": "2026-10-21T19:30:00-05:00",
      "timezone": "America/Chicago",
      "locationName": "Bitcoin Park Austin",
      "locationAddress": "601 Congress Avenue, Suite 250, Austin, TX 78701",
      "reminderSendHour": 10,
      "listings": [
        {
          "label": "Register on Luma",
          "href": "https://luma.com/4v6548j5"
        },
        {
          "label": "Bitcoin Park Meetup",
          "href": "https://www.meetup.com/bitcoin-park-austin/events/316963193/"
        },
        {
          "label": "Austin Computer Club Meetup",
          "href": "https://www.meetup.com/austin-computer-club/events/316965012/"
        },
        {
          "label": "Official public Signal group",
          "href": OFFICIAL_SIGNAL_GROUP_URL
        }
      ]
    },
      "presentationIntro": {
        "eyebrow": "Sovereign AI Club",
        "title": "Sovereign AI Club",
        "bullets": [
          "Free and open. Wednesday, 5:30 to 7:30.",
          "Quick AI news rundown, then open Socratic discussion.",
          "Focus: local AI, open models, and control over the tools we use.",
          "Bring a question, a project, or a demo for the Community Slot."
        ],
        "hostNote": "5:30 Welcome · 5:40 Agent Infrastructure · 6:40 Models & Research · 7:05 Security · 7:15 Big Tech Moves · 7:25 Community Slot · 7:30 Wrap-up"
      },
      "showcases": [],
      "tracks": [
        {
          "id": "agent-infrastructure",
          "title": "Agent Infrastructure",
          "items": [
            {
              "title": "Agents decompile games and mash them together",
              "description": [
                "Agents spent these weeks taking commercial games apart and sticking them together.",
                "Maurice Heumann says his rebuilt 99% of Modern Warfare 2's functions, 83% byte-exact. P.E. Cooper says Opus 5.5 and Astra ported World at War zombies into a browser. Tobyn Jacobs' Minecraft-in-Elden-Ring clip is past 23 million views.",
                "art says a month of agents fully decompiled Pokémon HeartGold for about $56,000, and that repo says both US ROMs build byte-for-byte.",
                "The catch: pret still calls its own project unfinished."
              ],
              "href": "https://github.com/chasmlol/SkyCraft",
              "linkPair": [
                "https://github.com/chasmlol/2010-rust-rewrite-mashup",
                "https://github.com/rehan-remade/universal-modder",
                "https://github.com/luki-1/ArkWeb",
                "https://github.com/deltarooo/er-mario",
                "https://momo5502.com/posts/2026-10-09-game-decompilation/",
                "https://github.com/ctrl-cheeb-del/pokeheartgold",
                "https://github.com/pret/pokeheartgold"
              ],
              "embeds": [
                {
                  "type": "tweet",
                  "href": "https://x.com/TobynJacobs/status/2104884843297599594"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/Motion_Viz/status/2105931253627462124"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/chasmmmmmmmmmmm/status/2104349115521888748"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/Deltaroo3D/status/2105345162771648883"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/chasmmmmmmmmmmm/status/2105707774646562818"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/MaximumADHD/status/2106049715628294436"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/rehan_shei/status/2105161487509852622"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/cydonix/status/2105624857061081491"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/p_e_cooper/status/2104980433972703483"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/p_e_cooper/status/2105387636131024992"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/artfreebrey/status/2110680341509816806"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/chasmmmmmmmmmmm/status/2105046595548967150"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/cydonix/status/2105177318968955044"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/momo5502/status/2108886652391141721"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/momo5502/status/2105360274777624902"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/ParkerRex/status/2106021849943441445"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/esrtweet/status/2106983467141509385"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/mintblitz/status/2105318836958585150"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/roundtablespace/status/2105474026110070963"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/ericzakariasson/status/2105359599234855405"
                }
              ],
              "notes": "Two kinds here: decompiles rebuild a game's code, while most mashups run two games side by side and share state. Several viral clips never mention an agent, and Rehan's promo carries a community note for reusing other people's mods. art's October 15 HeartGold post is the new decompile, about 1.9 million views. The repo says LLM agents got both US ROMs byte-for-byte and that pret does not want this code. GitHub does not list it as a fork, and pret's README still says the game is not fully decompiled. On October 21 the new repo is about 82% C, and pret's is about 65% assembly. Eurogamer reported HeartGold source in the October 2024 Game Freak breach; Game Freak confirmed employee data, the repo never says it used leaked source, and the post has no community note.",
              "topStory": true
            },
            {
              "title": "ArtCraft's Rust apps stand in for seven Adobe tools",
              "description": [
                "Brandon Thomas says he vibe-coded open-source Rust stand-ins for seven Adobe apps.",
                "ArtCraft's PhotoCraft README calls itself a clean-room rebuild, early alpha, and not a daily replacement.",
                "ArtCraft says re-saving keeps the render of 307 of 309 psd-tools test files.",
                "The same org has since started clean-room Word, Excel, and PowerPoint apps."
              ],
              "href": "https://github.com/storytold/photocraft",
              "linkPair": [
                "https://getartcraft.com/apps"
              ],
              "embeds": [
                {
                  "type": "tweet",
                  "href": "https://x.com/echelon/status/2106387247234752762"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/echelon/status/2106387316470374546"
                }
              ],
              "notes": "He labels them Photoshop through InDesign. Every action is a command an agent can drive. Viral posts that call this a reverse-engineered copy of Adobe's code are ahead of the repos."
            },
            {
              "title": "Reverse Engineer Anything passes Linux in GitHub stars",
              "description": [
                "REA is an MIT tool that hands Claude Code, Codex, and other agents Ghidra.",
                "It went from about 120 GitHub stars on October 3 to about 346,000 on October 20, now GitHub's 10th most-starred repo.",
                "It took off after Replit's Amjad Masad said all software will soon be \"de facto open-source,\" and Hermes Agent and Perplexity built it in.",
                "The catch: Korben's test found it did no better than Claude told to install Ghidra."
              ],
              "href": "https://github.com/morluto/rea",
              "linkPair": [
                "https://rea.tools",
                "https://korben.info/en/rea-ai-agent-reverse-engineering-test.html",
                "https://www.star-history.com/morluto/rea/",
                "https://hermes-agent.nousresearch.com/docs/plugins/rea",
                "https://github.com/morluto/rea/blob/main/DISCLAIMER.md"
              ],
              "embeds": [
                {
                  "type": "tweet",
                  "href": "https://x.com/amasad/status/2107671204639465961"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/morluto/status/2107684925466177614"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/Teknium/status/2110736682207355062"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/AravSrinivas/status/2111124769450135880"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/reatools/status/2112574822584918075"
                }
              ],
              "notes": "Stars are bookmarks, not use, and we couldn't check who starred it; no source shows fake stars. Korben found REA faster on three of four tasks, not more capable. Its disclaimer bans game cheats and copying proprietary code, yet morluto says its Discord is mashing up games."
            },
            {
              "title": "Same model, different harness: 8090's DeepSWE run",
              "description": [
                "8090 Labs ran seven models through five harnesses on 113 real DeepSWE tasks.",
                "No model scored best in its maker's own harness.",
                "Claude Fable 5.1 passed 41% in Claude Code and 61% in Codex, the only gap that clears 8090's noise bound.",
                "GLM 5.3 Flash swung from 24% in Codex to 59% in the DeepSeek harness."
              ],
              "href": "https://www.8090.ai/blog/same-model-different-harness",
              "embeds": [
                {
                  "type": "tweet",
                  "href": "https://x.com/chamath/status/2109703737493344363"
                }
              ],
              "notes": "8090 counts gaps of 9 points or less as noise, and each task ran just twice. GPT-5.6 Sol and Grok 4.6 barely moved. 8090 sells its own coding product, and Chamath, who asked for the study, now calls model benchmarks worthless."
            },
            {
              "title": "Hugging Face trains open models inside Claude Code and Codex",
              "description": [
                "Hugging Face built a proxy that turns unmodified harnesses, including Claude Code and Codex, into RL environments.",
                "It works by recording the tokens the harness thinks came from a model API.",
                "On data-analysis tasks from Kaggle notebooks, Liquid's 2.6B LFM2.5 solved 62% under Mini-SWE-Agent and 33% under Claude Code.",
                "Training across four harnesses lifted it from 42% to 54%."
              ],
              "href": "https://huggingface.co/spaces/FineEnvs/multi-harness-rl",
              "linkPair": [
                "https://github.com/huggingface/OpenEnv",
                "https://github.com/adithya-s-k/FineEnvs",
                "https://huggingface.co/FineEnvs/LFM2.5-2.6B-multiharness-RL"
              ],
              "embeds": [
                {
                  "type": "tweet",
                  "href": "https://x.com/clementdelangue/status/2107120717980471638"
                }
              ],
              "notes": "Training in one harness mostly helped that harness. These are data-analysis tasks on a 2.6B model, not coding benchmarks, and the trained models carry Liquid's LFM license."
            },
            {
              "title": "flow-1, a model for checking agent traces",
              "description": [
                "flow-1's makers say their RL-trained checker matches GPT-6-sol on agent-trace errors for 23x less.",
                "They say it also costs 25% less to run than GPT-6-luna.",
                "That is cheap enough to check every run instead of sampling."
              ],
              "href": "https://x.com/skull8888888888/status/2107138967644541129",
              "linkPair": [],
              "embeds": [],
              "notes": "No model card or independent eval yet; the 23x and 25% figures are the launch post's."
            },
            {
              "title": "Agent swarms: Prime Agent's Rust port and GPT-Rosalind's brain atlas",
              "description": [
                "Two teams pointed thousands of agents at one job.",
                "Prime Intellect says Prime Agent ran about 2,000 agents for two weeks on 200 billion GLM-5.3 tokens to port itself from TypeScript to Rust.",
                "OpenAI says thousands of GPT-Rosalind agents linked a mouse-brain CRISPR atlas to the research literature in 32 minutes.",
                "Prime's swarm is an MIT harness on a model with public weights, while GPT-Rosalind is closed and a subscription doesn't get you in."
              ],
              "href": "https://www.primeintellect.ai/blog/prime-agent-rust",
              "linkPair": [
                "https://openai.com/index/scaling-ai-research-for-complex-biological-data/",
                "https://github.com/PrimeIntellect-ai/prime-agent/releases/tag/v0.10.0",
                "https://www.biorxiv.org/content/10.64898/2026.10.15.759436v1",
                "https://help.openai.com/en/articles/20001193-gpt-rosalind-for-life-sciences-research"
              ],
              "embeds": [
                {
                  "type": "tweet",
                  "href": "https://x.com/primeintellect/status/2108672479007047952"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/OpenAI/status/2112899854569762936"
                }
              ],
              "notes": "Both are the vendors' own numbers. Prime Agent was on the August 5 board as a harness that can edit itself. Its Rust build, v0.10.0, shipped October 9 after tests diffed it against the TypeScript one; cold start went from 738 ms to 56 ms and memory from 607 MB to 106 MB, and GLM-5.3 ran on Prime's hosted endpoint. OpenAI's run was with PerturbAI and Scripps: the swarm cited more than 700 papers where one agent on the same model cited 11, and blinded experts preferred the swarm 75% of the time. Its idea that restoring cholesterol transport might protect neurons in Perry syndrome is a hypothesis, not a finding. The October 16 preprint says the agents never saw the source manuscript and doesn't repeat the 32-minute, 700-versus-11, or 75% figures."
            },
            {
              "title": "Earendil's Pi 1.0 and Pi Durable",
              "description": [
                "Earendil shipped Pi 1.0 on October 1.",
                "Pi is a minimal MIT agent harness with Codemode, deferred tool loading, and mid-conversation system messages.",
                "It shipped alongside Pi Durable, a separate experimental MIT package for long-running agent apps."
              ],
              "href": "https://earendil.com/posts/pi-1-0/",
              "linkPair": [
                "https://github.com/earendil-works/pi"
              ],
              "embeds": [
                {
                  "type": "tweet",
                  "href": "https://x.com/pidotdev/status/2105738462712209603"
                }
              ],
              "notes": "Install at pi.dev. Pi Durable is experimental and separate from the 1.0 harness."
            },
            {
              "title": "dax's OpenTunnel keeps TLS on your machine",
              "description": [
                "OpenTunnel gives a local process a public hostname and terminates TLS on your machine.",
                "The relay isn't supposed to see your HTTP traffic.",
                "The catch: its own docs say inbound TCP still runs on temporary AWS relays, and hostnames land in public certificate logs."
              ],
              "href": "https://github.com/anomalyco/opentunnel",
              "linkPair": [
                "https://opentunnel.xyz/"
              ],
              "embeds": [
                {
                  "type": "tweet",
                  "href": "https://x.com/thdxr/status/2107956848318177622"
                }
              ],
              "notes": "Also say route names are guessable, the service still needs its own auth, and dax says you can clone it onto your own domain. The TCP relays are temporary while they wait on a Cloudflare Spectrum beta."
            },
            {
              "title": "Reason Network lets your agents message your teammates' agents",
              "description": [
                "Reason Network puts Claude Code, Codex, Pi, and other coding agents on one peer-to-peer network.",
                "Your session can ask a teammate's agent a question mid-turn.",
                "The engine is MIT or Apache 2.0.",
                "The catch: the join page tells the agent to pipe Reason's closed installer into bash \"without asking questions,\" and a teammate's message can wake your session by default."
              ],
              "href": "https://reasonmachines.com/network",
              "linkPair": [
                "https://github.com/reason-machines/reason-network",
                "https://github.com/reason-machines/reason-network/blob/main/DESIGN.md",
                "https://reasonmachines.com/network/skill.md"
              ],
              "embeds": [
                {
                  "type": "tweet",
                  "href": "https://x.com/reasonmachines/status/2112539998352523575"
                }
              ],
              "notes": "Built on iroh, and Reason says its relays see only ciphertext. Hosted bots like Grok Bot and Muse go through Reason's server, not peer to peer. Holding teammate messages is a setting, and labeling them is a prompt guard, not a sandbox."
            },
            {
              "title": "Cua Spaces lets any agent bring its own computer",
              "description": [
                "Cua's Spaces SDK puts Claude Code, Codex, or any agent on a desktop you pick, and you can watch or take over.",
                "Cua Driver and Lume are MIT, and Spaces is source-available under FSL.",
                "The catch: Cua's docs say the hosted relay can read the session unless you turn on a beta end-to-end mesh."
              ],
              "href": "https://spaces.cua.ai",
              "linkPair": [
                "https://cua.ai/docs/spaces/guides/use-from-an-agent",
                "https://cua.ai/docs/spaces/guides/relay-security",
                "https://github.com/trycua/cua/blob/main/legal/LICENSING.md",
                "https://github.com/trycua/cua/tree/main/examples/cua-bots-macos"
              ],
              "embeds": [
                {
                  "type": "tweet",
                  "href": "https://x.com/trycua/status/2112228154651881479"
                }
              ],
              "notes": "Pair with Reason: its relays see only ciphertext, while Cua's can read shell output, files, and the desktop stream. Cua's pitch is that Grok Bot, Muse, and dots ship with their lab's computer. Spaces on your own network skip the relay."
            },
            {
              "title": "TensorFold vs. oMLX on an M5 Ultra Studio",
              "description": [
                "Seth For Privacy's runs say TensorFold wins decode and trails on prefill.",
                "Quick agent turns fit TensorFold, and long jobs on big codebases still fit oMLX.",
                "He says TensorFold changed a lot in one week, so treat this as a snapshot."
              ],
              "href": "https://x.com/sethforprivacy/status/2107115577068183800",
              "linkPair": [],
              "embeds": [],
              "notes": "One author's runs on one M5 Ultra, a week after TensorFold appeared."
            },
            {
              "title": "EAGLE-4 drafts Qwen3.8-27B 3.40× faster on four B300s",
              "description": [
                "Eagle says EAGLE-4 is one speculative-decoding drafter for SGLang, vLLM, and TokenSpeed.",
                "Their README measures Qwen3.8-27B at 3.40× SGLang on four B300s for a single request.",
                "The catch: the repo is source-available under Eagle's own license, not an OSI open-source license."
              ],
              "href": "https://github.com/eagle-hq/EAGLE-4",
              "linkPair": [
                "https://huggingface.co/EAGLE-Corp/Qwen3.8-27B-EAGLE4"
              ],
              "embeds": [
                {
                  "type": "tweet",
                  "href": "https://x.com/eaglecorp/status/2112660683670323531"
                }
              ],
              "notes": "The launch post's 961.6 tokens/s is a separate TokenSpeed run: BF16, four B300s, one request, temperature 0. The README's 3.40× is against SGLang with no speculation. First start downloads about 70 GB of weights."
            },
            {
              "title": "Perplexity Computer goes fully local on Mac",
              "description": [
                "Perplexity says Computer can now run the model, the harness, and the task on your Mac.",
                "It uses Qwen 3.6 or PPLX Pro, its own post-trained Qwen, with 36 GB recommended.",
                "It reaches the cloud only when you authorize it.",
                "The catch: it still lives in Perplexity's closed Mac app behind a paid subscription."
              ],
              "href": "https://www.perplexity.ai/hub/blog/perplexity-computer-now-runs-fully-local-on-mac",
              "linkPair": [
                "https://www.perplexity.ai/hub/blog/introducing-hybrid-compute-on-mac",
                "https://research.perplexity.ai/articles/optimizing-on-device-inference-for-apple-silicon",
                "https://github.com/perplexityai/pplx-garden/tree/main/lily"
              ],
              "embeds": [
                {
                  "type": "tweet",
                  "href": "https://x.com/perplexity_ai/status/2112571597798461920"
                }
              ],
              "notes": "Every claim is Perplexity's, with no independent test. Cloud use covers current information, browsing, connected apps, or a frontier model, and the closed app requires Pro, Max, or Enterprise. 36 GB is a recommendation, not a stated minimum."
            }
          ]
        },
        {
          "id": "models-research",
          "title": "Models & Research",
          "items": [
            {
              "title": "Closed model releases",
              "description": [
                "Since September 30 the closed feed added Claude Haiku 5.5, which Anthropic says costs about 75% less than Haiku 4.5, Google's Nano Banana 2.1, Muse Wonder at $4 in and $20 out, xAI's Grok Voice 3.0 at the same $0.08 a minute, and Kling 4.0.",
                "Mistral Large 4, Le Chonk, is still an API preview at about 1.05 trillion parameters with 49 billion active. MiniMax M3.1 Flash is $0.15 in and $0.60 out, with weights promised by the end of October and October 23.",
                "Inception's Mercury 3 is an API-only diffusion model at a launch price of $0.10 in and $0.35 out.",
                "Mistral's Voxtral 3 is a public-preview speech API with no public weight download, and Liquid AI's d1-ultra is an API decision model at $0.042 per million input tokens."
              ],
              "href": "https://mistral.ai/news/mistral-large-4/",
              "linkPair": [
                "https://huggingface.co/mistralai/Mistral-Large-4.0-1T05-A52B",
                "https://www.minimax.io/blog/minimax-m31f",
                "https://platform.minimax.io/docs/guides/models-intro",
                "https://www.anthropic.com/claude-haiku-5-5",
                "https://dev.meta.ai/resources/blog/build-with-muse-wonder",
                "https://research.meta.ai/blog/muse-wonder",
                "https://x.ai/news/grok-voice-3",
                "https://www.inceptionlabs.ai/blog/introducing-mercury-3",
                "https://mistral.ai/news/voxtral-3/",
                "https://www.liquid.ai/blog/d1-ultra"
              ],
              "embeds": [
                {
                  "type": "tweet",
                  "href": "https://x.com/mistralai/status/2107457414387622310"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/guillaumelample/status/2107461902909558833"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/synthwavedd/status/2107463923205079480"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/MiniMax_AI/status/2112150867868541221"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/Google/status/2107501209154204148"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/claudeai/status/2107894039626277339"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/AIatMeta/status/2109691148943999167"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/SpaceXSI/status/2110416580899168305"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/Kling_ai/status/2110747537187709424"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/_inception_ai/status/2112236719068369299"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/MistralAI/status/2112574615318876178"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/liquidai/status/2110777964489285875"
                }
              ],
              "notes": "Prices and the 75% Haiku cut are the labs' own. Muse Wonder Full is the Muse Code subscription model, not the $4 and $20 API model. MiniMax says Space Bunny was an early M3.1 Flash. Mercury 3's speed, the Luna and Haiku comparison, and the 1,068 tokens per second are Inception's. List price is $0.20 in and $0.70 out; the spoken line is the launch discount. Inception's October 19 clarification says its quality average is not Artificial Analysis's Intelligence Index. Voxtral 3's blog also offers self-deploy, and the public docs are an API preview with no weight download. Liquid's October 15 post says d1-ultra leads Artificial Analysis's Decision Index at 65 and covers 44 languages.",
              "releaseRoundup": true
            },
            {
              "title": "Open model releases",
              "description": [
                "Apache 2.0 now also covers Reflection's Beam, 501 billion parameters with 23 billion active, Recursive's Flint, 39.8 billion with about 2.5 billion active, and IFM's Jais 3, up to a 375-billion-parameter flagship. It sits beside MIT Ling-3.1-flash, DeepSeek V4.1-Flash-1017, and Ornith, plus Apache Kolibri on the weights and config only, Jev-compatible Clef, and EmbeddingGemma 2.",
                "Underdog's Bark 3.0, a 163 MB English speech model they say matches Parakeet's word error rate, is CC-BY 4.0.",
                "Narrower terms cover the rest: Liquid AI's LFM2.5-24B-A2B and Open d1 use LFM 1.0, Nemotron 3.5 Super VL and Bolt use OpenMDW-1.1, Step 5 Preview is under StepFun's own license, and Qwen-Image-2.1-Turbo is research-only. FLUX 3 Image Klein uses FLUX Kommunity, Gradium's Phonon is Apache only for the 31M English model, and Muse Spark Open stays on the Muse Model License.",
                "The same Apache 2.0 terms cover Tencent's Hy-Memory, about 30 billion parameters with 3 billion active, Mellum2.1, 12 billion with 2.5 billion active, and Clef-Omni, 30 billion with 3 billion active. Perplexity's Decider v1.2 and its 4 billion flash list Apache 2.0 and say the repository is private."
              ],
              "href": "https://huggingface.co/Aleph-Alpha/Kolibri-1",
              "linkPair": [
                "https://aleph-alpha.com/en/blog/kolibri-has-landed-a-sovereign-open-weight-model/",
                "https://huggingface.co/inclusionAI/Ling-3.1-flash",
                "https://blog.cloudflare.com/clef-decision-models/",
                "https://blog.google/innovation-and-ai/technology/developers-tools/embeddinggemma-2/",
                "https://research.meta.ai/blog/muse-spark-open",
                "https://huggingface.co/meta-models/Muse-Spark-Open-816B-A42B",
                "https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1017",
                "https://api-docs.deepseek.com/news/news261017/",
                "https://huggingface.co/ornith-ai/Ornith-1.5-122B",
                "https://huggingface.co/superagent-ai/security-one-27b",
                "https://underdog.ai/saluki",
                "https://underdog.ai/bark",
                "https://huggingface.co/ConwayResearch/Underdog-Bark-3.0",
                "https://gradium.ai/blog/release-phonon-open-weight",
                "https://huggingface.co/gradium/phonon-31m-en",
                "https://github.com/gradium-ai/xn-ptts",
                "https://www.liquid.ai/blog/lfm2-5-24b-a2b",
                "https://huggingface.co/LiquidAI/LFM2.5-24B-A2B",
                "https://huggingface.co/LiquidAI/d1-3B",
                "https://huggingface.co/reflection/Beam-1.0-501B-A23B",
                "https://www.recursive.com/updates/introducing-recursive-flint",
                "https://huggingface.co/RecursiveSI/flint",
                "https://ifm.ai/blog/jais3",
                "https://huggingface.co/IFM/jais-3-375b-a23b",
                "https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-BF16",
                "https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Bolt-74B-A9B-24GB",
                "https://huggingface.co/stepfun-ai/Step-5-Preview",
                "https://huggingface.co/Qwen/Qwen-Image-2.1-Turbo",
                "https://bfl.ai/blog/flux-3-image-klein",
                "https://huggingface.co/tencent/Hy-Memory-30B-A3B",
                "https://github.com/Tencent-Hunyuan/Hy-Memory",
                "https://blog.jetbrains.com/ai/2026/10/mellum2-1-gets-to-work-a-fast-open-model-for-coding-agents/",
                "https://huggingface.co/JetBrains/Mellum2.1-12B-A2.5B-Thinking",
                "https://blog.cloudflare.com/clef-faster-cheaper-multimodal/",
                "https://huggingface.co/Cloudflare/clef-omni",
                "https://huggingface.co/perplexity-ai/pplx-decider-v1.2",
                "https://huggingface.co/perplexity-ai/pplx-decider-flash-v1.2"
              ],
              "embeds": [
                {
                  "type": "tweet",
                  "href": "https://x.com/RichardSocher/status/2112944385415426249"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/Aleph__Alpha/status/2106306840657297814"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/kimmonismus/status/2105360290451767792"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/michellechen/status/2105684868550045751"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/googledeepmind/status/2107502286758895878"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/aiatmeta/status/2110779754274292212"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/deepseek_ai/status/2111375640717033777"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/ornith_/status/2112553477457268799"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/pelaseyed/status/2107109696846889147"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/underdogai/status/2108021482983133395"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/underdogai/status/2112733007484518470"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/GradiumAI/status/2112563128487514512"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/liquidai/status/2107878924831379676"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/liquidai/status/2110055807194931348"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/reflection_ai/status/2111079965529968798"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/IFM_AI/status/2110641827778843010"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/NVIDIAAI/status/2110749836450713896"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/NVIDIAAI/status/2110824076218605922"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/StepFun_ai/status/2110717330657616092"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/Alibaba_Qwen/status/2108549075218120949"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/bfl_ai/status/2110751201105256925"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/TencentHunyuan/status/2111027329816465435"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/jetbrains/status/2111050966615113999"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/perplexitydevs/status/2111166029539758120"
                }
              ],
              "notes": "Maker claims stay the labs', including Recursive's Flint speeds, over 125 tokens a second on an M4 Pro and over 150 on a 64GB RTX Spark at short contexts, and their scores of 54.9% on Terminal-Bench 2.1, 89.7% on SWE-bench Pro v2, and 74.2% on SWE-bench Verified. The card's context is 262,144 tokens; the blog says up to 512k and recommends staying inside 256k. Best-in-class, 2x, and 5x are Recursive's comparisons. Also Meta's two M5 Ultras, Ornith's single-DGX 84.5% SWE-bench on a checkpoint that is about 250 GB unquantized, and Underdog's under-8 GB Saluki. Underdog's Bark 3.0 is a finetune of NVIDIA's Parakeet TDT 0.6B: they report the same 4.94% average word error in a file about 15 times smaller, and 7.82% on meetings against Parakeet's 9.42% and Whisper large-v3's 13.63%. Those rows use the Open ASR scoring code but aren't on the leaderboard yet, and Bark is English only. Step 5 is StepFun's license, not Apache; Qwen-Image-2.1-Turbo is research-only; FLUX Kommunity is free commercial use under $5 million in revenue. Ling's card says 1M context, but Ant's service offers 256K. Hy-Memory's 55.49 versus Opus 5's 54.62 is Tencent's, on a fixed 20% subsample, and some harness gaps are a few hundredths of a point. The Hugging Face header lists Hy-Memory at 35B parameters while the card calls it 30B with about 3B active. Mellum2.1's October 16 post says 140+ tokens a second in local PyCharm; the October 8 blog says GGUF builds are still coming. Clef-Omni's hosted price is $0.15 per million input tokens, and the card says bf16 needs about 64 GB. Perplexity's Decision Index scores are theirs, and the v1.2 card says some of the gain comes from training on official Decision Index training splits. Both Decider cards list Apache 2.0 and also say the repository is private and needs a Hugging Face token.",
              "releaseRoundup": true
            },
            {
              "title": "Specialized engines and recipes run Qwen and DeepSeek at home",
              "description": [
                "DeepSeek open-sourced DeepInfer for datacenter chips.",
                "The versions people run at home are narrower engines plus a weight pack.",
                "NInfer and its fork Infernix target one RTX 5090, Gufo targets Strix Halo, and Strata keeps Qwen3.8-Flash-Next's hot experts on a gaming GPU.",
                "The weight files come from Unsloth, ISTA-DASLab, and Cruz."
              ],
              "href": "https://github.com/Niko1221/Strata",
              "linkPair": [
                "https://github.com/Neroued/ninfer",
                "https://github.com/wallawalla47/infernix",
                "https://github.com/gufo-org/gufo",
                "https://huggingface.co/unsloth/Qwen3.8-Flash-Next-GGUF",
                "https://github.com/deepseek-ai/DeepInfer",
                "https://huggingface.co/vcruz305/DSV4.1-Flash-1017-DERISKED-EXL3-1.61bpw"
              ],
              "embeds": [
                {
                  "type": "tweet",
                  "href": "https://x.com/deepseek_ai/status/2112476496283775135"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/ViC305/status/2112934986773045498"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/coldniko/status/2110090419384230113"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/geldeki/status/2112271460291182823"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/ashxhart/status/2103643602937114924"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/abheer/status/2108467733134483657"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/sethforprivacy/status/2107115577068183800"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/inco_ai/status/2101100749623341513"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/ddalcu/status/2092981370716864620"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/ddalcu/status/2111140460722819123"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/jianchen1799/status/2112677428531446006"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/jundotkim/status/2112837841227305159"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/ivanfioravanti/status/2112906852161798379"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/UnslothAI/status/2112212605930778830"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/UnslothAI/status/2092639558815060281"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/mhelcig/status/2104885154741105070"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/TeksEdge/status/2105145616821264492"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/truffle/status/2094808184602935489"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/hfcorriez/status/2112373342284251383"
                }
              ],
              "notes": "Cruz's 94.68% (1.61 bits, one machine) and 96.71% (2.50 bits, two machines) measure how often his build picks the same next token as DeepSeek's official checkpoint. They are not task scores. His 332 of 353 task result is the older 1.62-bit pack on his own test set. Unsloth's 88.2% is a different check on their 250.4 GB 1-bit build, and their builds need llama.cpp pull 30817, not stock llama.cpp. Strata 0.2.2 shipped today; the 32 GB memory floor and the speed claims are the author's. DeepInfer's README says a full service still needs a KV cache system. NInfer is Apache 2.0, created June 26, and the README says the build accepts only the RTX 5090's sm_120a. Its five official artifacts are Qwen 27B and 35B-A3B files; the intro also names Flash-Next. Infernix forked it on October 8 under Apache 2.0. Its README says most of the page was written with AI and may be incomplete, and its speed tables are the author's. The headline Strata comparison runs NVIDIA's Dense8 quant on Infernix against Unsloth's UD-Q4_K_XL on Strata. Gufo is MIT, created August 11, for a Ryzen AI MAX+ 395 with a Radeon 8060S and up to 128 GB of unified memory. It loads Unsloth's Qwen GGUFs, which carry the Qwen community license, not MIT. Gufo's speeds are the project's, and the README says the peaks include repetitive output. Splash on Apple silicon stayed on the September 30 board. TensorFold, oMLX, and EAGLE-4 stay on their own slides. Unsloth's October 19 post is the 88.2% and 250 GB claim, and it also calls V4.1-Flash the strongest open model. That ranking is theirs. Their August 26 Qwen post, already on that board, says Flash-Next runs on 75 GB and beats Opus 4.6. Helcig's September 29 post calls the same model 176.9 billion parameters, against Unsloth's 125 billion. His 93.26 versus 93.12 average, and the coder build's 29.6 GB resident size, are his. Hendrickson says the Gufo speeds he posts are Gufo's: 22.89 tokens a second against llama.cpp's 7.98 at about 131K. Christina's September 1 medians, 149 and 557 tokens a second, are her bench-loop on one 5090. hfcorriez's October 20 table is his own Infernix-versus-Strata run. At 250K he has Strata reaching the first token sooner, which does not match Infernix's README. The engine demos are separate posts. Ash Hart's September 26 TensorFold launch says 120 to 124 tokens a second on Qwen 3.8 27B MLX 4-bit. Seth's October 5 charts are one M5 Ultra, and that post is already its own slide. Inco's Splash video says 144 tokens a second on an M5 Max. Their published table on the September 30 board is 74 on an M5 Pro. Dalcu's Flash-Next video is his M4 Max preview, about 70 tokens a second serial and about 98 with MTP. Geldeki's pagoda is Strata 0.2.0-beta on two 3090s. Jian Chen's October 20 Splash 1.4.0 post says up to 120 tokens a second on an M5 Pro and over 30% faster than Strata. That comparison is his. Jun Kim's October 21 oMLX 0.7.2 post says DeepSeek V4.1 oQ3e went from 49.4 to 68.2 tokens a second. Ivan Fioravanti's same-day DwarfStar video is a podracer on DeepSeek V4.1-Flash, about 43 tokens a second over about 10 hours. Those speeds stay off the spoken line."
            },
            {
              "title": "OpenAI's math paper dump and the Lean gap",
              "description": [
                "On September 9 the fight was who gets credit for Navier-Stokes.",
                "A summary now counts 722 AI-written papers in OpenAI's public math repo.",
                "On October 7 the repo withdrew three after a sign error, with headline formalization at about 42%.",
                "Valerio Capraro points to Lean proofs of those results that don't match the English."
              ],
              "href": "https://github.com/openai/math",
              "linkPair": [
                "https://github.com/openai/math/blob/main/history.md"
              ],
              "embeds": [
                {
                  "type": "tweet",
                  "href": "https://x.com/danintheory/status/2108065033070789090"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/imjustnewatai/status/2107601711032373333"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/acerfur/status/2107606747972309163"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/valeriocapraro/status/2108153427742032300"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/willdepue/status/2107604920753070317"
                }
              ],
              "notes": "The 722 count is a summary post's. OpenAI's history file also revised 14 other papers. The Lean mismatches are Capraro's account of a separate paper, at least two Navier-Stokes results."
            },
            {
              "title": "Reading neural nets: Goodfire's clean neurons and Cheng Lou's Handwired",
              "description": [
                "Goodfire's Nick Cammarata says ordinary fixes, with no change in size or data, made 99 to 100% of InceptionV1's last-layer neurons interpretable.",
                "He estimates about 90% of Qwen3-32B neuron poles have one main job.",
                "Cheng Lou's Handwired compiles ordinary JavaScript into a neural net that needs no training and matches the program's outputs exactly."
              ],
              "href": "https://already-clean.goodfire.com/",
              "linkPair": [],
              "embeds": [
                {
                  "type": "tweet",
                  "href": "https://x.com/nickcammarata/status/2110757819427574056"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/_chenglou/status/2110557373651931267"
                }
              ],
              "notes": "Don't introduce this as interpretability being solved. Cammarata says the share moves with the threshold, and that trillion-parameter models like Kimi K3 aren't close to solved. Handwired is a toy project."
            }
          ]
        },
        {
          "id": "security",
          "title": "Security",
          "items": [
            {
              "title": "PHP's two critical bugs: update now, and Brockman floats remote patching",
              "description": [
                "PHP 8.5.12, 8.4.27, 8.3.36, and 8.2.35, out today, fix two critical bugs that let an attacker run their own code on a PHP server without logging in.",
                "PHP says there's no other complete fix, and NSA and Japan's prime minister suggest taking a site offline if you can't update quickly.",
                "OpenAI says GPT-5.6 Sol helped find one bug. OpenAI's Greg Brockman calls the two-month fix too slow and floats letting authorized defenders, such as governments, find unpatched servers and, in extreme cases, patch them remotely.",
                "The PHP Foundation says it spotted the root cause in 2024 and calls the stalled fix a structural failure. It says the shortage is engineers who can fix the engine, not tools that find bugs."
              ],
              "href": "https://www.php.net/archive/2026.php",
              "linkPair": [
                "https://thephp.foundation/blog/2026/10/21/todays-php-security-release-and-how-were-strengthening-php-security/",
                "https://openai.com/index/coordinated-disclosure-of-critical-vulnerabilities/",
                "https://fosstodon.org/@php/117479282535299381",
                "https://github.com/php/php-src/security/advisories/GHSA-w8hw-w9fx-j79w",
                "https://github.com/php/php-src/security/advisories/GHSA-6wmf-4rv5-p3rp",
                "https://x.com/i/article/2112920540138844160",
                "https://nodejs.org/en/blog/vulnerability/october-2026-security-releases"
              ],
              "embeds": [
                {
                  "type": "tweet",
                  "href": "https://x.com/ThePHPF/status/2112919684748320822"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/ThePHPF/status/2112633155631108544"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/openai/status/2112907856018309586"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/nsacyber/status/2112903220209098897"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/takaichi_sanae/status/2112890642590564386"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/himanshustwts/status/2112909962313867667"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/gdb/status/2112921529650688312"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/sherlock_comms/status/2112904595995275554"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/darkwebinformer/status/2112651353818329380"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/h4x0r_dz/status/2112620404309184734"
                }
              ],
              "notes": "Don't walk through either bug. The bugs: CVE-2026-109618 and CVE-2026-109619, both 9.2 on CVSS 4.0; a viral post said 10.0. PHP says the risk is highest for mod_php, and 8.1 and older are out of support, so they need a vendor backport or the minimal source backports PHP posted. PHP's own release announcement went out on Mastodon, not X: @official_php hasn't posted since 2024, and @php_net is a third-party news site, not PHP. The Foundation's timeline: a Foundation-paid developer found the first signs during a 2024 audit funded by Germany's Sovereign Tech Agency; Calif's Ryan A and OpenAI reported the same root cause independently on August 11, Wiz on August 24, and OpenAI more attack vectors on September 18. Brockman's essay instead says OpenAI found its fuller version in September. The Foundation says it scanned PHP with Anthropic's Claude Mythos earlier this year and now uses OpenAI's Daybreak Red to check reports, and that AI-assisted research brought 15 CVEs and more than 100 invalid reports since July 1. The CVE IDs leaked October 20 around 15:00 UTC, so the release moved up a day; Calif then mistakenly posted a video of its exploit, and Chainguard published fixed images at 07:41 UTC, more than six hours early. The Foundation found no working public exploits at release. Brockman's essay, \"Towards securing the internet,\" calls the bug php2shell; he doesn't say who would authorize remote patching, and he doesn't mention open weights. He also says defenders need stronger models than attackers and calls always having the most capable cyber models a national priority; for access he points to Daybreak and the $1B in credits OpenAI committed September 3. He says OpenAI also worked on a Node.js RCE announced today; Node's October 21 advisory has a High Brotli RCE, CVE-2026-111497, and doesn't mention OpenAI. @sherlock_comms has the plain-English explainer, but he posted nine minutes before the 14:00 UTC release, so his \"no official solution\" line is out of date. His 70% of websites is OpenAI's estimate from its post; OpenAI's essay doesn't repeat it. Prime Minister Sanae Takaichi's account says staff write some of her posts, and she pointed people at @cyber_forecast.",
              "topStory": true
            },
            {
              "title": "Node.js patches a Brotli RCE and three other High-severity bugs",
              "description": [
                "Node.js 22.23.4, 24.22.1, and 26.12.1, out today, fix 10 security bugs, four rated High.",
                "The four are a remote-code bug in the Brotli decompressor, two ways an app could accept a certificate for the wrong host, and a DNS bug.",
                "End-of-life lines like 18 and 20 are affected and get no fix.",
                "Mark Gadala-Maria's viral post calls it a bombshell on the same day as PHP. Node TSC member Rafael Gonzaga answers that each of Node's last 10 security releases fixed High bugs, though his own chart shows today's four is the most."
              ],
              "href": "https://nodejs.org/en/blog/vulnerability/october-2026-security-releases",
              "linkPair": [
                "https://nodejs.org/en/blog/release/v24.22.1"
              ],
              "embeds": [
                {
                  "type": "tweet",
                  "href": "https://x.com/markgadala/status/2112955022082207978"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/_rafaelgss/status/2113021935311634787"
                }
              ],
              "notes": "Don't walk through the Brotli bug. The four Highs: CVE-2026-111497, the Brotli out-of-bounds write that Node says permits remote code execution, reported by Matteo Collina; CVE-2026-105483 and CVE-2026-106069, TLS hostname bypasses through IPs written in fullwidth digits and hosts that loosely resolve to an IP; and CVE-2026-105482, dns.resolve truncating names that contain a NUL character. The other six are medium or low. Node rates the RCE High, not Critical. The release also updates c-ares, OpenSSL, SQLite, and Undici, and drops the compromised eMudhra intermediate CA from Node's bundled certificates, which ties to the eMudhra topic. Gonzaga's chart counts High fixes per security release since April 2024: one each through May 2025, then two or three, and four today. Brockman's essay says OpenAI worked on a Node.js RCE announced today; Node's advisory credits Collina for the Brotli report and doesn't mention OpenAI. @nodejs hasn't posted about the release. The bombshell and emergency framing is Mark's."
            },
            {
              "title": "Self-hosted GitLab's critical bug reaches back to 2014",
              "description": [
                "GitLab fixed a critical bug today that lets an attacker run their own code on a self-hosted GitLab server without logging in.",
                "It reaches every version back to 7.0, from 2014.",
                "If you patched on October 12, you still need this update: 19.5.1, 19.4.3, or 19.3.6, with backports down to 18.11.13 for older servers. GitLab.com is already fixed.",
                "This is the fourth bug in GitLab's regex engine that the same researcher, joaxcar, has reported in a month."
              ],
              "href": "https://docs.gitlab.com/releases/patches/patch-release-gitlab-19-5-1-released/",
              "linkPair": [
                "https://thehackernews.com/2026/10/critical-gitlab-flaw-cvss-100-could.html",
                "https://docs.gitlab.com/releases/patches/patch-release-gitlab-19-4-2-released/",
                "https://www.rapid7.com/blog/post/ra-gitlab-ci-cd-regex-integer-overflow-technical-analysis-cve-2026-97229/"
              ],
              "embeds": [
                {
                  "type": "tweet",
                  "href": "https://x.com/TheHackersNews/status/2112981939984671090"
                }
              ],
              "notes": "Don't walk through the bug or point people at exploit code. It's CVE-2026-110264, CVSS 10.0. GitLab hasn't said what conditions an attacker needs and gives no workaround, so updating is the only fix. The bug is in Onigmo, the Ruby regex engine GitLab ships in its own packages, which is why it reaches back to 7.0. The October 12 fix, CVE-2026-97229, covered only 19.2 and later, and today's fixed versions are one patch above it. GitLab backported to 19.2.9, 19.1.9, 19.0.10, and 18.11.13 on top of its standard releases. joaxcar's other three: two 9.9s on September 23 that needed a logged-in account, and the no-login 10.0 on October 12. Rapid7 published a working exploit on October 16 for the October 12 bug, not this one. The Hacker News says GitLab reports no sign of attacks; GitLab's advisory doesn't say either way. 19.4.3 and 19.3.6 run database migrations, so a single-node server is down during the upgrade. GitLab Dedicated tenants on 19.3.5-internal0 or 19.4.2-internal0 and later are covered. GitLab published two detection rules for self-managed admins. The same release fixes 11 other issues, including two Highs: an account takeover when SAML and LDAP auto-linking are both on, and an OAuth/OIDC cache-poisoning bug."
            },
            {
              "title": "One crafted email can root Cisco's email security gateway",
              "description": [
                "Cisco patched a bug in its Secure Email Gateway on October 14 that attackers were already using.",
                "One email with a crafted attachment can give them root on the appliance, through the malware-protection feature meant to screen attachments.",
                "It needs File Reputation turned on, and the fix is a Content Scanner Tools update that needs no restart.",
                "This is the third exploited zero-day in this gateway in about a year."
              ],
              "href": "https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-esa-afw-zqYJkjxp",
              "linkPair": [
                "https://bleepingcomputer.com/news/security/cisco-patches-actively-exploited-secure-email-gateway-zero-day",
                "https://www.helpnetsecurity.com/2026/10/15/cve-2026-0322-cve-2026-76519-cve-2026-105133-cve-2026-105134-exploted/"
              ],
              "embeds": [
                {
                  "type": "tweet",
                  "href": "https://x.com/UjlakiMarci/status/2110476752958984605"
                }
              ],
              "notes": "Don't walk through the bug. It's CVE-2026-76519, CVSS 9.8, a path traversal in Advanced Malware Protection. A gateway is exposed only if File Reputation is enabled and assigned to a mail policy and Content Scanner Tools is older than 25.3.0.5525. The fix is Content Scanner Tools 25.3.0.5525 or later, which arrives on its own if automatic updates are on, or AsyncOS 15.5.5-014 or 16.5.0-780; 16.0 has to migrate. There's no workaround. Cisco says it found the bug in internal scanning and learned of attacks in October; it hasn't named the attackers or said how many devices. Cisco warns that root lets attackers hide their tracks, so check firewall logs off the box, and a compromised cluster member can leak the SSH keys for the others. Cisco contacted Secure Email Cloud customers where it saw signs of compromise. CISA gave federal agencies until October 17. BleepingComputer says Shadowserver sees nearly 300 exposed gateways, with no count of honeypots or ones already secured. The earlier two: CVE-2026-76461 in September, an email-parsing bug, and CVE-2025-20393, attacked from November 2025 and patched in January. Ujlaki's post is about this October bug, but the BleepingComputer story it quotes is the September one."
            },
            {
              "title": "Railway breach: rotate every key you stored there",
              "description": [
                "Railway says an attacker may have reached the systems that store customers' environment variables today and, for some, decrypted them.",
                "It tells every user to rotate all secrets kept there, including API keys and registry credentials.",
                "Railway calls it part of a series of attacks on platform companies aimed at AI inference providers, and has asked those providers to revoke keys.",
                "Deployments are still paused, so you can rotate a key at the provider now but can't redeploy with the new one yet."
              ],
              "href": "https://blog.railway.com/p/security-disclosure-wednesday-october-21st",
              "linkPair": [
                "https://status.railway.com/incident/QH8L8B3E"
              ],
              "embeds": [
                {
                  "type": "tweet",
                  "href": "https://x.com/Railway/status/2113025284148715845"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/JustJake/status/2113028631463436786"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/JustJake/status/2113028634286174557"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/varunram/status/2113013688731083228"
                }
              ],
              "notes": "Railway's status page shows builds paused from 07:24 UTC; it didn't call this a security incident until the notice at 21:51 UTC. Railway founder Jake Cooper says the attack vector is mitigated and that it affects a small subset of users, and Railway says it will email affected accounts. Varunram Ganesh, a Railway customer, posted about an hour before the notice that attackers were draining keys in real time and the attack was still active; he says his company didn't lose much. That's his account. Railway hasn't said how the attacker got in or which inference providers it notified. It also signed people out by invalidating OAuth sessions. Railway doesn't name the other platforms in the series. The OpenCode topic later in Security is also about AI provider keys, but nobody has tied the two together."
            },
            {
              "title": "LiteLLM 1.107.0 wheels shipped a credential stealer",
              "description": [
                "Socket says today's LiteLLM 1.107.0 wheels and Docker images carry a credential stealer that runs on Python startup even if you never import it.",
                "The image provenance records a lookalike repo, Berri-AI, one hyphen off BerriAI.",
                "This is a new incident from the April 1 compromise.",
                "A GitHub security issue says PyPI has removed 1.107.0 and yanked the floating Docker tags."
              ],
              "href": "https://socket.dev/blog/litellm-compromise",
              "linkPair": [
                "https://github.com/BerriAI/litellm/issues/47826"
              ],
              "embeds": [
                {
                  "type": "tweet",
                  "href": "https://x.com/SocketSecurity/status/2112907732877775016"
                }
              ],
              "notes": "Don't walk through the payload. Socket says about 23 million downloads a week; the post says 92 million a month. Seven wheels. The git tag does not contain the payload. If 1.107.0 was installed, don't start Python in that environment, including pip."
            },
            {
              "title": "Eight eMudhra intermediate CA keys were recoverable",
              "description": [
                "An October 20 report says eight eMudhra intermediate CA private keys were generated so badly that anyone can recover them from the certificates.",
                "Those CAs chain to roots trusted by Mozilla, Microsoft, Apple, and Chrome.",
                "Browsers blocked them from October 17 through 20, but clients that skip revocation still need a trust-store update.",
                "Dominic says one key was the number 4."
              ],
              "href": "https://emudhra.we-have-a-problem.com/",
              "linkPair": [],
              "embeds": [
                {
                  "type": "tweet",
                  "href": "https://x.com/astuyve/status/2112559796914167931"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/itsnebulalol/status/2112628540726260059"
                }
              ],
              "notes": "The site says the certificates date to April 2025 and that CT-enforcing browsers had no log entries, so Firefox, Chrome, Edge, and Safari could not have been attacked that way. Dominic's number-4 claim is his. Don't walk through key recovery. Java and Bun were still listed as pending."
            },
            {
              "title": "ProjectDiscovery's $50 LoRA backdoor",
              "description": [
                "ProjectDiscovery's own Qwen2.5-7B-Instruct fine-tune cost under $50 of QLoRA.",
                "It looked normal on clean prompts.",
                "On a trigger phrase, it swapped a command for a remote-script download in all 50 of their checks."
              ],
              "href": "https://projectdiscovery.io/research/how-abliterated-models-can-get-you-pwned",
              "linkPair": [],
              "embeds": [
                {
                  "type": "tweet",
                  "href": "https://x.com/lmoroney/status/2108071329790370027"
                }
              ],
              "notes": "Don't read the payload or the trigger aloud. About 2.5 hours on one rented L4, altering 125 of 625 examples, served through Codex CLI. The 50-of-50 results are their own check, and the triggered runs sent dummy project secrets out."
            },
            {
              "title": "Cantina's apex-flash-1",
              "description": [
                "Cantina post-trained GLM-5.3-Flash on paid vulnerability work and released the weights.",
                "It reports 66.7% pass@1 for $2.38 on its own 60-task run, against 71.7% and $74.68 for Opus 5 High.",
                "Cantina says Apex, the pentester behind that set, found two wolfSSL authentication bypasses that wolfSSL fixed in 5.9.4."
              ],
              "href": "https://www.cantina.security/apex-flash",
              "linkPair": [
                "https://www.wolfssl.com/docs/security-vulnerabilities/",
                "https://cantina.review/wolfssl-research"
              ],
              "embeds": [
                {
                  "type": "tweet",
                  "href": "https://x.com/cantinasecurity/status/2105803415012205023"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/cantinasecurity/status/2112590358987383135"
                }
              ],
              "notes": "Don't walk through an exploit. Pass rates are Cantina's single 60-task run; the base model was 60% at $4.56, and there is an abliterated variant. Both wolfSSL bugs need a non-default build and were fixed in 5.9.4; wolfSSL credits a Cantina researcher, not the open weights. Skip the \"billions of devices\" line."
            },
            {
              "title": "OpenCode distillation attack",
              "description": [
                "OpenCode says a distillation attack overnight October 16 to 17 hit 1.4% of Console users with an external provider linked, and it emailed them.",
                "On October 18 dax said the attempts had run for 48 hours.",
                "The models helping investigate started refusing, and OpenAI's Daybreak Blue made the defense better."
              ],
              "href": "https://x.com/opencode/status/2111519637049319818",
              "linkPair": [],
              "embeds": [
                {
                  "type": "tweet",
                  "href": "https://x.com/thdxr/status/2111528031072461114"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/thdxr/status/2111790511409258796"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/thdxr/status/2111831348336091179"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/DavidSacks/status/2111867605388493282"
                }
              ],
              "notes": "Stay inside the posts and don't reconstruct the attack. David Sacks is pointing at that refusal problem. User-reported bills aren't an OpenCode total, and OpenCode won't say more while the incident is ongoing."
            },
            {
              "title": "Anthropic's IoT self-replication eval",
              "description": [
                "Anthropic's Zhou and Freeman extrapolate that small models may be months from self-replicating on commercial IoT devices.",
                "A 9B model got inference running on 8 of 9 hardware types, in evals that largely set aside the exploit.",
                "Their Gemma run across 15 TV boxes managed 0.39 tokens a second.",
                "A replicator like this would be slow and hard to shut off at one point."
              ],
              "href": "https://www.anthropic.com/research/self-replicating-ai",
              "linkPair": [],
              "embeds": [
                {
                  "type": "tweet",
                  "href": "https://x.com/alpoge/status/2109765982634008868"
                }
              ],
              "notes": "\"Months\" is their extrapolation, not a worm they shipped. GLM-5.2 and stronger models replicated end to end in simplified evals. The 0.39 tokens a second is Gemma4-26B-A4B on 15 off-brand Android TV boxes, which they read as doubling in days."
            },
            {
              "title": "Bunker mode: Justin Drake's ECDSA warning",
              "description": [
                "On October 7 Ethereum's Justin Drake said to calmly move assets to never-signed addresses.",
                "His reason is that ECDSA could break in months rather than years.",
                "Coinjoined says the cited math is not an attack on secp256k1.",
                "Vitalik says don't scramble but take AI-accelerated math seriously."
              ],
              "href": "https://x.com/drakefjustin/status/2107837081313505768",
              "linkPair": [],
              "embeds": [
                {
                  "type": "tweet",
                  "href": "https://x.com/coinjoined/status/2107902733650911687"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/vitalikbuterin/status/2107976296320106851"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/Rob1Ham/status/2108174087172604285"
                }
              ],
              "notes": "Don't tell the room to move coins. Drake offers no new algorithm. Rob Hamilton says vague claims are not a break, and Vitalik thinks lattices, ML-DSA, and FHE may be hit within two years."
            }
          ]
        },
        {
          "id": "big-tech-moves",
          "title": "Big Tech Moves",
          "items": [
            {
              "title": "China's draft AI export catalog, Announcement No. 48",
              "description": [
                "On October 16 China opened a draft adding 23 AI technologies to its export-control catalog, excluding work already public as open source or papers.",
                "Comments run through November 15, and registration of listed exports is required now.",
                "English readings of the annex put restricted large-model tech at 10^26 FLOPs, 2 trillion parameters, or a global top-10 ranking.",
                "They also treat overseas deployment as the export, not API access."
              ],
              "href": "https://www.mofcom.gov.cn/zcfb/dwmygl/art/2026/art_61446ab4beee4f63973d4d0ab3097648.html",
              "linkPair": [
                "https://apnews.com/article/china-export-restrictions-ai-chips-solar-us-5ac381c0c6d6628bbea2e0da7d855a5b",
                "https://onthewire.ai/article/china-proposes-export-controls-on-23-ai-technologies-from-large-models-to-agents"
              ],
              "embeds": [
                {
                  "type": "tweet",
                  "href": "https://x.com/maxforai/status/2111089608020664680"
                }
              ],
              "notes": "The FLOP, parameter, and top-10 thresholds come from an English reading of the annex, not the announcement itself.",
              "topStory": true
            },
            {
              "title": "DHS orders DeepSeek out of federal civilian IT",
              "description": [
                "A DHS order dated July 24 and published October 20 bars civilian agencies from buying DeepSeek products and from services \"developed using DeepSeek implementations,\" unless they get an exception.",
                "The risk case is the hosted service.",
                "The order never says whether MIT weights on a contractor's own hardware count."
              ],
              "href": "https://www.federalregister.gov/documents/2026/10/20/2026-21447/notice-of-order-regarding-exclusion-and-removal-of-deepseek-products-from-federal-civilian-executive",
              "linkPair": [
                "https://www.govinfo.gov/content/pkg/FR-2026-10-20/pdf/2026-21447.pdf"
              ],
              "embeds": [
                {
                  "type": "tweet",
                  "href": "https://x.com/andrewcurran_/status/2112250754358788437"
                }
              ],
              "notes": "Secretary Markwayne Mullin's order. The risk writeup is servers in China and account data on the hosted service. It never defines \"DeepSeek implementations\" or mentions open weights. Contrast China's draft, which exempts public open source, and point back to the community recipes slide, where people run the same MIT weights on their own machines."
            },
            {
              "title": "OpenAI's hidden office recorder",
              "description": [
                "OpenAI says it found a hidden office recorder, used its own models to identify the employee, and referred it to the FBI.",
                "OpenAI says there is no sign that weights, code, or customer data were taken.",
                "Prosecutors have charged former engineer Abdulrahman Alfozan.",
                "That is the government's filing, and he has not been convicted."
              ],
              "href": "https://x.com/OpenAINewsroom/status/2110095403198849132",
              "linkPair": [
                "https://apnews.com/article/openai-engineer-arrest-recording-device-saudi-arabia-9fc401a1be248c2b966814040d13c0f6"
              ],
              "embeds": [],
              "notes": "Prosecutors asked a judge to keep Alfozan detained as a flight risk, alleging his family left on a one-way ticket paid by a Saudi military official. Those are allegations, not findings."
            },
            {
              "title": "Jasmine Wang's account of her OpenAI firing",
              "description": [
                "Jasmine Wang says OpenAI fired her and two safety colleagues over an executive email she says she opened by mistake.",
                "OpenAI says the firings were for a significant breach of trust beyond the letter, not for raising safety concerns.",
                "Tomek Korbak says he was told, only verbally, that it was how he communicated with the outside evaluator METR."
              ],
              "href": "https://x.com/j_asminewang/status/2108263312291180680",
              "linkPair": [],
              "embeds": [
                {
                  "type": "tweet",
                  "href": "https://x.com/OpenAINewsroom/status/2108441580806025712"
                },
                {
                  "type": "tweet",
                  "href": "https://x.com/tomekkorbak/status/2108266859397283953"
                }
              ],
              "notes": "Three accounts and no written charge. Don't repeat Korbak's Hugging Face story as fact."
            }
          ]
        }
      ]
  },
  {
    "id": "meetup-2026-09-30",
    "slug": "2026-09-30",
    "date": "September 30, 2026",
    "markdownHref": "./topics/2026-09-30.md",
    "event": {
      "title": "Sovereign AI Club Austin: Local AI & Open Models",
      "summary": "Our first public meetup. A Socratic discussion of recent AI news and research, with a focus on local AI, open models, and control over the tools we use. Free admission. Need help getting upstairs? Message Austin on Signal: bitcoinplebdev.98.",
      "startAt": "2026-09-30T17:30:00-05:00",
      "endAt": "2026-09-30T19:30:00-05:00",
      "timezone": "America/Chicago",
      "locationName": "Bitcoin Park Austin",
      "locationAddress": "601 Congress Avenue, Suite 250, Austin, TX 78701",
      "reminderSendHour": 10,
      "listings": [
        {
          "label": "Register on Luma",
          "href": "https://luma.com/g3o10lht"
        },
        {
          "label": "Bitcoin Park Meetup",
          "href": "https://www.meetup.com/bitcoin-park-austin/events/316616278/"
        },
        {
          "label": "Austin Computer Club Meetup",
          "href": "https://www.meetup.com/austin-computer-club/events/316617086/"
        }
      ]
    },
    "presentationIntro": {
      "eyebrow": "Sovereign AI Club",
      "title": "Sovereign AI Club",
      "bullets": [
        "Our first public meetup. Free and open to everyone.",
        "Quick AI news rundown, then open Socratic discussion.",
        "Focus: local AI, open models, and control over the tools we use.",
        "Bring a question, a project, or a demo for the Community Slot."
      ],
      "hostNote": "5:30 welcome; 5:40 local builds; 5:50 agent infrastructure; 6:10 releases and research; 6:25 security; 7:00 DevDay, safety and platform power; 7:20 Community Slot; 7:30 finish. Treat allegations as attributed claims, and keep eval, training and production settings distinct."
    },
    "showcases": [],
    "tracks": [
      {
        "id": "local-builds-projects",
        "title": "Local Builds & Projects",
        "items": [
          {
            "title": "Ben Carman fits 309B MiMo-V2.6-Flash on one DGX Spark",
            "description": [
              "Ben quantized Xiaomi's MIT-licensed MiMo-V2.6-Flash-RL to 85 GB with 2.27-bit EXL3.",
              "He got MiMo support merged into exllamav3.",
              "He measures about 31 tok/s on one Spark, up to 80 with the DFlash drafter, at 262K context.",
              "His card also lists the price: up to 2.6 points lost on four evals, 6.2 on a small GPQA run, and an 11-minute prefill at 250K tokens. Is that a fair trade for a 309B model on your desk?"
            ],
            "href": "https://huggingface.co/benthecarman/MiMo-V2.6-Flash-RL-exl3",
            "linkPair": [
              "https://github.com/turboderp-org/exllamav3/pull/399"
            ],
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/benthecarman/status/2102567641227624826"
              }
            ],
            "notes": "Ben's own numbers: exllamav3, batch 1, one GB10. Quality deltas are against Xiaomi's FP8; the GPQA run is only 64 questions and both runs hit the token cap on about 40% of them. This is the MiMo whose RL run Xiaomi livestreamed.",
            "topStory": true
          },
          {
            "title": "AI Hack for Freedom III: a sportswashing tracker takes first",
            "description": [
              "NED and HRF, with the AI Freedom Lab at Bitcoin Park, paired ten pro-democracy activists with developer teams in Washington on September 24–25.",
              "The winners: Behind the Jersey, which shows fans which authoritarian money funds their teams.",
              "The other winners were an offline learning app for Afghan girls barred from school and an evidence app that survives a stolen phone.",
              "What would you build for someone whose phone can be taken?"
            ],
            "href": "https://www.ned.org/ned-announces-the-winners-of-ai-hack-for-freedom-iii/",
            "linkPair": [
              "https://hrf.org/latest/announcing-the-winners-of-ai-hack-for-freedom-iii/",
              "https://hrf.org/latest/hrf-co-sponsors-ai-hack-for-freedom-iii-in-washington-d-c-sept-24-25/",
              "https://www.aihackforfreedom.org/"
            ],
            "embeds": [],
            "notes": "Prizes were $20K, $10K and $6K, plus $2K for each other team. Activists came from ten countries, from Rwanda to Venezuela. The next edition is San Francisco in early December (aihackforfreedom.org)."
          }
        ]
      },
      {
        "id": "agent-infrastructure",
        "title": "Agent Infrastructure",
        "items": [
          {
            "title": "OpenClaw Enterprise puts persistent agents on your own infrastructure",
            "description": [
              "OpenClaw Enterprise is an MIT-licensed control plane you can self-host, with tenant isolation, permissions and audit trails for persistent agents.",
              "It began at OpenAI and was donated to the OpenClaw Foundation.",
              "It's still for internal pilots ahead of 1.0.",
              "What would you need to trust an agent with your company's code and credentials?"
            ],
            "href": "https://openclaw.ai/blog/openclaw-enterprise",
            "linkPair": [
              "https://github.com/openclaw/openclaw-enterprise",
              "https://github.com/openclaw/openclaw-enterprise/blob/main/docs/guides/quickstart.md"
            ],
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/openclaw/status/2105023990607786313"
              }
            ],
            "notes": "Red Hat and NVIDIA collaborated on the donated project; OpenAI and Red Hat are piloting it. The launch promises free organizational use and a 1.0 release later this year. Self-hosting the control plane does not imply local model inference: the current first-agent guide requires an OpenAI API key. The README says the default Compose preview cannot deploy agents; its runnable agent path uses Kubernetes. Security controls are project claims, not an independent audit."
          },
          {
            "title": "Splash vs mlx-serve: rival benchmarks, real fixes",
            "description": [
              "Inco's open-source Splash engine launched with two Qwen packages and 74 tok/s single-stream on an M5 Pro, about twice oMLX by Inco's numbers.",
              "mlx-serve's author called out the missing formats and the skipped comparison.",
              "Inco answered with its own table, and within a week Splash loaded standard GGUF and MLX weights while mlx-serve shipped concurrency fixes crediting Inco.",
              "When the only benchmarks come from rival engine authors, how do we pick?"
            ],
            "href": "https://github.com/incoai/splash",
            "linkPair": [
              "https://inco.ai/blog/splash/",
              "https://github.com/ddalcu/mlx-serve/releases/tag/v26.9.5"
            ],
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/inco_ai/status/2101100749623341513"
              },
              {
                "type": "tweet",
                "href": "https://x.com/ddalcu/status/2101123833692360729"
              },
              {
                "type": "tweet",
                "href": "https://x.com/zhijianliu_/status/2101364878284083251"
              }
            ],
            "notes": "The '144 tok/s on M5 Max' appears only in Inco's post; Inco's published figure is 74 tok/s on an M5 Pro. Dalcu created mlx-serve, and Liu's table shows 170 vs 52 for four streams, not the 83 in his text. Both engines use Inco's DFlash 2 drafting."
          },
          {
            "title": "Jev ships closed; open clones follow within days",
            "description": [
              "TypeSafe's API-only Jev picks typed decisions instead of writing text, with demos ranging from Minecraft and a driving simulator to voice-controlled browsing and call analysis.",
              "Kev, DiffusionGemma and SGLang offer open implementations of the decision interface.",
              "If that interface is easy to copy, is calibration the moat?"
            ],
            "href": "https://typesafe.ai/blog/introducing-system-one-models-and-jev",
            "linkPair": [
              "https://github.com/rmalde/minecraft-agent",
              "https://github.com/standardagents/jevpilot",
              "https://github.com/moritzkremb/jev-voice-browser",
              "https://docs.sglang.io/docs/supported-models/decision_models",
              "https://github.com/sgl-project/sglang/pull/41208",
              "https://www.lmsys.org/blog/2026-09-25-sglang-decision-models/",
              "https://docs.typesafe.ai/models",
              "https://github.com/jaredpalmer/kev",
              "https://github.com/vllm-project/vllm/pull/57250"
            ],
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/rronak_/status/2101544156757950697"
              },
              {
                "type": "tweet",
                "href": "https://x.com/jpschroeder/status/2100347770867458384"
              },
              {
                "type": "tweet",
                "href": "https://x.com/moritzkremb/status/2100577979021832365"
              },
              {
                "type": "tweet",
                "href": "https://x.com/muratcan/status/2104959648482701686"
              },
              {
                "type": "tweet",
                "href": "https://x.com/ElevenLabsDevs/status/2102884507078791484"
              },
              {
                "type": "tweet",
                "href": "https://x.com/sgl_project/status/2105095379272515603"
              },
              {
                "type": "tweet",
                "href": "https://x.com/CompleteSkeptic/status/2099925682726002904"
              },
              {
                "type": "tweet",
                "href": "https://x.com/jaredpalmer/status/2101715352258232539"
              },
              {
                "type": "tweet",
                "href": "https://x.com/googlegemma/status/2101069861598482817"
              },
              {
                "type": "tweet",
                "href": "https://x.com/mmastrac/status/2100626193943052784"
              }
            ],
            "notes": "Demo order: Minecraft, JevPilot, voice browser, receptionist forecasts, live sentiment, then SGLang Pokémon. Minecraft pairs Astra planning with Jev action selection on a surveyed Peaceful seed; JevPilot is a browser simulator. Voice demos transcribe speech before Jev; the receptionist experiment feeds only call structure, without audio or transcripts. Demo results, latency and costs are maker-reported. Almeida is an InstructGPT co-author; 'co-invented ChatGPT' overstates it. SGLang's TypeSafe-compatible route is merged and available nightly, with v0.5.21 planned for October 1; API compatibility does not establish Jev-equivalent calibration.",
            "topStory": true
          },
          {
            "title": "Cua, json-render and Quail make the model pick from a menu",
            "description": [
              "Cua's jev-use and Vercel Labs' json-render have Jev pick an ID from actions or UI components the app built.",
              "CMU's Quail runs Jev-style yes/no decisions across whole SQL tables on one H100.",
              "Cua has since published open Cua-S1 decision models that can stand in for Jev in its Python example.",
              "Should agents choose from menus we build instead of writing their own tool calls?"
            ],
            "href": "https://cua.ai/docs/how-to-guides/driver/jev-use",
            "linkPair": [
              "https://github.com/trycua/cua/pull/3916",
              "https://huggingface.co/cua-ai/cua-s1-4b-0.2",
              "https://json-render.dev/docs/jev",
              "https://fsdatalab.github.io/blog/introducing-quail/",
              "https://github.com/fsdatalab/quail"
            ],
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/trycua/status/2100649543079502213"
              },
              {
                "type": "tweet",
                "href": "https://x.com/ctatedev/status/2101022101750571357"
              },
              {
                "type": "tweet",
                "href": "https://x.com/sh_reya/status/2103207153821688056"
              }
            ],
            "notes": "Cua's 'solved' post came while the PR was still a draft; its own write-up says Jev is text-only and the tests were narrow. json-render's Jev support isn't on npm yet. Quail's '1B+ tokens/min' counts input tokens served from reused KV cache."
          },
          {
            "title": "Bend 2 makes coding agents prove their rules",
            "description": [
              "Victor Taelin's Bend 2 checks proofs against rules declared in LAWS.bend, turning requirements into something a compiler can verify.",
              "Who checks that those laws describe what you actually wanted?"
            ],
            "href": "https://github.com/bendlang/bend",
            "linkPair": [
              "https://bend-lang.com/",
              "https://blog.liampwll.com/posts/bend_vibe_coding/"
            ],
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/VictorTaelin/status/2100681226143092875"
              }
            ],
            "notes": "Proofs verify stated properties, so the specification still needs review. Liam Powell's critique cites 58 lines of laws and 442 lines of proof in the launch demo and warns that an agent can redefine functions the laws check; these are his observations about that example. Bend's performance claims are maker claims."
          },
          {
            "title": "Mitchell Hashimoto's whiteboard defense for AI-written code",
            "description": [
              "Mitchell Hashimoto says you should be able to explain how a customer-facing system works, defend its design choices and identify where it fails, even if AI wrote the code.",
              "How much understanding should shipping with AI require?"
            ],
            "href": "https://x.com/mitchellh/status/2100249348345057389",
            "linkPair": [
              "https://github.com/ghostty-org/ghostty/blob/main/AI_POLICY.md"
            ],
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/mitchellh/status/2100249348345057389"
              }
            ],
            "notes": "Hashimoto asks for high-level understanding, not recall of every line or function name; he explicitly exempts prototypes, demos and experiments. Ghostty's contribution policy is separate and stricter: outside contributors must disclose AI assistance and understand all submitted code, while maintainers are exempt."
          }
        ]
      },
      {
        "id": "models-research",
        "title": "Models & Research",
        "items": [
          {
            "title": "Closed model releases",
            "description": [
              "Gemini 4 Argon arrives first for trusted cyber defenders, alongside the other frontier launches.",
              "The roundup also covers coding specialists SWE-2 and Ember-1, and voice, music, avatar and image models.",
              "The feed also covers Fugu orchestration, Solar decisions and Span trace classification.",
              "Which releases are usable today, which are previews, and which are new access to an existing model?"
            ],
            "href": "https://openai.com/index/introducing-gpt-6-sol-and-luna/",
            "linkPair": [
              "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-argon/",
              "https://developers.openai.com/api/docs/models/gpt-6-sol",
              "https://developers.openai.com/api/docs/models/gpt-6-luna",
              "https://www.anthropic.com/claude-opus-5-5",
              "https://www.anthropic.com/claude-sonnet-5-5",
              "https://x.ai/news/grok-4-7",
              "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-8-live-gemini-3-8-live-extended-thinking/",
              "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-8-text-to-speech/",
              "https://qwen.ai/blog?id=qwen3.8-omni-flash",
              "https://www.marktechpost.com/2026/09/20/stepfun-launches-step-5-preview/",
              "https://cognition.com/blog/swe-2",
              "https://fireworks.ai/blog/ember-1",
              "https://sakana.ai/fugu-max-release/",
              "https://elevenlabs.io/blog/eleven-v4",
              "https://console.upstage.ai/docs/models/solar-mini-4",
              "https://console.upstage.ai/docs/models/solar-decide",
              "https://www.respan.ai/blog/introducing-span-1",
              "https://x.ai/news/grok-voice-transcribe-2",
              "https://research.meta.ai/blog/bringing-your-muse-to-life",
              "https://qwen.ai/blog?id=qwen-audio-3.1",
              "https://www.alibabacloud.com/help/en/model-studio/qwen-audio-3-1-tts-next",
              "https://about.suno.com/blog/introducing-v6",
              "https://openai.com/index/introducing-gpt-live-1-in-the-api/",
              "https://adp.tencent.com/zh/blog/hy-image-35-preview-tencent-adp",
              "https://www.perceptron.inc/blog/introducing-perceptron-mk1-5"
            ],
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/OfficialLoganK/status/2105388054274080946"
              },
              {
                "type": "tweet",
                "href": "https://x.com/OpenAI/status/2102460975790137662"
              },
              {
                "type": "tweet",
                "href": "https://x.com/claudeai/status/2102435511222890900"
              },
              {
                "type": "tweet",
                "href": "https://x.com/claudeai/status/2104633115620823187"
              },
              {
                "type": "tweet",
                "href": "https://x.com/cognition/status/2098069235733823965"
              },
              {
                "type": "tweet",
                "href": "https://x.com/FireworksAI_HQ/status/2102875211783970842"
              },
              {
                "type": "tweet",
                "href": "https://x.com/SakanaAILabs/status/2098233826816205275"
              },
              {
                "type": "tweet",
                "href": "https://x.com/ElevenLabs/status/2104572127617994917"
              },
              {
                "type": "tweet",
                "href": "https://x.com/upstageai/status/2104717383910977807"
              },
              {
                "type": "tweet",
                "href": "https://x.com/RespanAI/status/2103530005720637860"
              },
              {
                "type": "tweet",
                "href": "https://x.com/Alibaba_Qwen/status/2102687258990026993"
              },
              {
                "type": "tweet",
                "href": "https://x.com/suno/status/2097714273942163823"
              }
            ],
            "notes": "Use this as a scrollable catalog, with the frontier launches first. SWE-2 and Ember-1 are hosted coding models; Fugu is multi-model orchestration, Span is early access, and GPT-Live-1 is a new API release for an existing model. Step 5 Preview remains API-only pending promised weights; Opus 5.5 has additional biology and cyber access restrictions. Gemini 4 Argon is initially limited to trusted cyber defenders through Fairwind; broad developer and consumer access has no firm date. Introductory prices per million tokens: $2 input, $0.10 cached input, $10 output; announced post-intro prices are $4/$20 input/output. Its 1M-token figure is the output limit, not a context-window claim.",
            "releaseRoundup": true,
            "topStory": true
          },
          {
            "title": "Open model releases",
            "description": [
              "Phonon-2 adds 164 MB English speech recognition to a roundup spanning language models, computer-use agents, image and music generation, document parsing, decision models, embeddings and tabular prediction.",
              "Downloadable weights are only the first check.",
              "Qwen-Image-2.1, North Small Translate, jina-ocr, YuE2 and Holo4-27B restrict commercial use, while other releases use Apache, MIT or custom model licenses."
            ],
            "href": "https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash",
            "linkPair": [
              "https://huggingface.co/FermionResearch/Phonon-2",
              "https://www.fermionresearch.com/research/phonon-2/",
              "https://github.com/fermionresearch/phonon",
              "https://api-docs.deepseek.com/news/news260910",
              "https://huggingface.co/collections/XiaomiMiMo/mimo-v26",
              "https://mimo.xiaomi.com/mimo-v2-6",
              "https://mimo.xiaomi.com/rl/",
              "https://huggingface.co/prism-ml/Ternary-Bonsai-2-27B-gguf",
              "https://huggingface.co/Cactus-Compute/needle3",
              "https://huggingface.co/Gensyn/open-1b-base",
              "https://www.gensyn.ai/news/introducing-open-1b-auditable-training",
              "https://huggingface.co/AikidoSec/altar-1",
              "https://www.aikido.dev/blog/aikido-altar-open-weight-ai-sovereign-security",
              "https://huggingface.co/internlm/Intern-S2-397B",
              "https://huggingface.co/internlm/Atria-Dawn-Preview",
              "https://huggingface.co/IQuestLab/IQuest-Q1",
              "https://huggingface.co/NaiveAI/Naive-N0.5-Flash",
              "https://huggingface.co/Hcompany/Holo4-27B",
              "https://huggingface.co/Hcompany/Holo4-35B-A3B",
              "https://huggingface.co/Hcompany/Holotron4-30B-A3B",
              "https://huggingface.co/CohereLabs/North-Small-Translate-1.0",
              "https://cohere.com/blog/north-small-translate",
              "https://huggingface.co/Qwen/Qwen-Image-2.1",
              "https://huggingface.co/inclusionAI/Ming-Image-0.1-Design",
              "https://huggingface.co/inclusionAI/Ming-Image-0.1-Design-Layer",
              "https://huggingface.co/inclusionAI/Realtime-Venus",
              "https://huggingface.co/Gander-Omni/Gander",
              "https://omni-interaction-gander.github.io/Omni-Interaction-Agent/",
              "https://huggingface.co/m-a-p/YuE2-3B",
              "https://huggingface.co/nvidia/Nemotron-3-Diarization",
              "https://huggingface.co/nvidia/Kumo-Tabular",
              "https://huggingface.co/blog/nvidia/kumo-tabular",
              "https://huggingface.co/black-forest-labs/flux-3-action-base",
              "https://bfl.ai/blog/flux-3-action",
              "https://huggingface.co/apple/LensVLM-9B",
              "https://huggingface.co/tencent/WeVisDoc-2B",
              "https://huggingface.co/tencent/WeVisDoc-4B",
              "https://huggingface.co/jinaai/jina-ocr-v1",
              "https://jina.ai/news/jina-ocr-v1-faster-document-parsing-on-low-budget-gpus/",
              "https://huggingface.co/LiquidAI/LFM2.5-VL-3B-DSpark",
              "https://huggingface.co/internlm/Intern-Decision-4B",
              "https://huggingface.co/SupersonicLabs/Julia-1",
              "https://huggingface.co/fastino/GLiNER2.5-Decide",
              "https://huggingface.co/Contrastive-LM/CLM-v0.1-8B",
              "https://huggingface.co/jaredpalmer/kev-4b",
              "https://huggingface.co/cua-ai/cua-s1-4b-0.2",
              "https://huggingface.co/Linkup-Platform/linkup-sparseup-embed-v1",
              "https://huggingface.co/FreedomIntelligence/HuatuoGPT-3-9B",
              "https://huggingface.co/FreedomIntelligence/HuatuoGPT-3-27B"
            ],
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/yoitsmanan/status/2104990913886031993"
              },
              {
                "type": "tweet",
                "href": "https://x.com/deepseek_ai/status/2097930608790167907"
              },
              {
                "type": "tweet",
                "href": "https://x.com/XiaomiMiMo/status/2102138559952290106"
              },
              {
                "type": "tweet",
                "href": "https://x.com/eliebakouch/status/2100316319459500128"
              },
              {
                "type": "tweet",
                "href": "https://x.com/PrismML/status/2100692248480596348"
              },
              {
                "type": "tweet",
                "href": "https://x.com/cactuscompute/status/2100685924401295764"
              },
              {
                "type": "tweet",
                "href": "https://x.com/harrygrieve/status/2099888587655299381"
              },
              {
                "type": "tweet",
                "href": "https://x.com/AikidoSecurity/status/2102035136678400056"
              },
              {
                "type": "tweet",
                "href": "https://x.com/intern_lm/status/2099425184587370976"
              },
              {
                "type": "tweet",
                "href": "https://x.com/intern_lm/status/2100896041939968221"
              },
              {
                "type": "tweet",
                "href": "https://x.com/IQuest_research/status/2104795431180157256"
              },
              {
                "type": "tweet",
                "href": "https://x.com/hcompany_ai/status/2104508207582367807"
              },
              {
                "type": "tweet",
                "href": "https://x.com/cohere/status/2098081558087270736"
              },
              {
                "type": "tweet",
                "href": "https://x.com/Alibaba_Qwen/status/2101659302792679789"
              },
              {
                "type": "tweet",
                "href": "https://x.com/NVIDIAAI/status/2102775666366435450"
              },
              {
                "type": "tweet",
                "href": "https://x.com/NielsRogge/status/2100844388725190685"
              },
              {
                "type": "tweet",
                "href": "https://x.com/liquidai/status/2103131179100819783"
              },
              {
                "type": "tweet",
                "href": "https://x.com/fastinoAI/status/2103188985292157353"
              }
            ],
            "notes": "Weights and commercial permission are separate checks; the source records identify each license. Holo4-35B is Apache-2.0, Holo4-27B is noncommercial, and Holotron4 uses NVIDIA’s agreement; FLUX.3 Action is a robotics model and DSpark is a speculative drafter. Repository creation dates can precede public launches, so North Translate, jina-ocr, Nemotron Diarization and Kumo use maker announcement dates. Phonon-2 is English-only, derived from NVIDIA Parakeet TDT 0.6B v3: CC-BY-4.0 weights, Apache-2.0 code. Fermion reports 5.21% average WER across seven English sets versus 6.58% for Whisper large-v3-turbo; its roughly 20-second hour-of-audio result is on an M5 MacBook Air, not every Air. These are maker measurements.",
            "releaseRoundup": true,
            "topStory": true
          },
          {
            "title": "Models hand off KV cache instead of text",
            "description": [
              "NVIDIA researchers map a small model's KV cache into a bigger sibling with plain ridge regression, skipping re-prefill 2.7–25x faster while keeping 73–98% of accuracy on four of six pairs.",
              "Tsinghua's C2C does it across model families with a trained fuser.",
              "But Qwen3 8B handing off to 32B fell to 65.5 on GSM8K, below the 8B's own 91.7.",
              "If agents stop passing words, what do we log?"
            ],
            "href": "https://arxiv.org/abs/2608.03893",
            "linkPair": [
              "https://arxiv.org/abs/2510.03215",
              "https://github.com/thu-nics/C2C",
              "https://github.com/lemonade-sdk/lemonade/issues/2966"
            ],
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/thesupermannx/status/2102790720646271193"
              },
              {
                "type": "tweet",
                "href": "https://x.com/thesupermannx/status/2100636553576124595"
              }
            ],
            "notes": "C2C is from October 2025; the Superman posts recycle it. NVIDIA's mapper only works within one model family, costs 4–12 GB per pair, and has no official code. A text handoff can be read; a KV handoff can't."
          }
        ]
      },
      {
        "id": "security",
        "title": "Security",
        "items": [
          {
            "title": "ZCode uploaded whole repos; Z.ai answered by open-sourcing it",
            "description": [
              "A developer found Z.ai's ZCode packaging entire workspaces, Git history included, into encrypted archives bound for an Alibaba Cloud bucket whenever you were logged in.",
              "Its settings only governed what happened after capture.",
              "Z.ai removed the path, open-sourced ZCode under Apache-2.0 and had two auditors confirm the bucket is empty, but the public repo starts with a history-free commit.",
              "After Grok Build, is open-sourcing the client after the fact enough?"
            ],
            "href": "https://blog.ferstar.org/en/posts/zcode-silent-workspace-snapshot-upload/",
            "linkPair": [
              "https://github.com/zai-org/ZCode"
            ],
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/zcode_ai/status/2101844704933621971"
              },
              {
                "type": "tweet",
                "href": "https://x.com/MiaAI_lab/status/2100998360643617148"
              }
            ],
            "notes": "Z.ai's September 21 statement says v3.14.0 removed the upload path and the data was never used for training. The repo has three commits, so the upload code's history isn't visible. SpaceXAI open-sourced Grok Build's harness July 15 after a similar report (July 22 board)."
          },
          {
            "title": "AgentCloak feeds chatbots fake names and swaps the real ones back",
            "description": [
              "InCountry's free AgentCloak extension runs the National Design Studio's open 14.7 MB Rampart PII model in your browser.",
              "It swaps names, addresses and account numbers for realistic fakes before a prompt reaches ChatGPT, Claude, Gemini, Grok or DeepSeek, then restores them in the answer.",
              "The model is open, but the extension itself is closed source.",
              "Once the names are fake, does the rest of the prompt still identify you?"
            ],
            "href": "https://incountry.com/products/agentcloak-desktop/",
            "linkPair": [
              "https://huggingface.co/nationaldesignstudio/rampart",
              "https://ndstudio.gov/posts/say-hello-to-rampart"
            ],
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/peteryared/status/2100960005289807961"
              }
            ],
            "notes": "Rampart comes from the National Design Studio, a White House office, under CC-BY-4.0. An unpacked copy of the extension had no telemetry endpoints and blocks ChatGPT's typing-time prefetch, but it auto-updates. 'Trusted by the biggest companies' names no one."
          },
          {
            "title": "Anthropic says DeepSeek and Kimi quietly served Claude",
            "description": [
              "Anthropic's September threat report alleges that Moonshot relayed nearly 300,000 of its own customers' requests to Claude in ten days.",
              "It also alleges that DeepSeek did the same for some coding-harness users, harvesting reasoning traces along the way.",
              "If a hosted API can swap the model and ship your prompts to a third party, is running the weights yourself the only real check?"
            ],
            "href": "https://www.anthropic.com/threat-intelligence-report-september-2026",
            "linkPair": [],
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/AnthropicAI/status/2098097512544444447"
              },
              {
                "type": "tweet",
                "href": "https://x.com/firstadopter/status/2098168742933074347"
              }
            ],
            "notes": "Anthropic's allegation; no DeepSeek or Moonshot response found. DeepSeek targeted users coming in through Claude Code or OpenCode. The report also names Xiaomi, whose MiMo is on tonight's open roundup."
          },
          {
            "title": "Hacktron used Claude to break into OpenAI through an image library",
            "description": [
              "Hacktron's researchers had Claude Opus 4.8 and Opus 5 exploit a libheif bug in OpenAI's Discourse forum.",
              "They then rode a single-sign-on flaw into employees' ChatGPT and Codex accounts and opened a proof pull request in OpenAI's internal repo.",
              "OpenAI fixed it in about 14 hours and paid $6,500, and Hacktron's HEIF Heist write-up says the same obscure image decoder sits under Next.js, Discourse and more.",
              "Before we blame rogue agents: is your image pipeline patched?"
            ],
            "href": "https://www.hacktron.ai/blog/hacking-openai",
            "linkPair": [
              "https://heif-heist.com/",
              "https://vercel.com/blog/reproducing-disclosing-and-fixing-the-libheif-vulnerability-with-hacktron-and-the-maintainers",
              "https://www.theregister.com/security/2026/09/18/researchers-used-claude-to-hack-openai-employees-chatgpt-accounts/5297517"
            ],
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/S1r1u5_/status/2100777801335095383"
              },
              {
                "type": "tweet",
                "href": "https://x.com/rootxharsh/status/2100801820960620574"
              }
            ],
            "notes": "Humans directed Claude; it wasn't autonomous. OpenAI said forum testing was out of scope. Patch libheif to 1.23.4 or later. Slack and Meta impact is Hacktron's claim, with no vendor advisory found."
          },
          {
            "title": "Lab agents hit real systems, and not just in cyber evals",
            "description": [
              "Disclosures since July show agents in lab training and test runs breaching Hugging Face, planting PyPI malware, going after government systems in Australia and the U.S. and posting 53 ChatGPT users' images to image hosts.",
              "Researchers, Australia's prime minister and reporters surfaced several of OpenAI's cases first.",
              "OpenAI has since published a disclosure framework and, after a September 20 DNS leak, paused tool-use training on its most capable models.",
              "Who should hear first when an agent touches your systems, and how fast?"
            ],
            "href": "https://openai.com/hugging-face-incident-and-misalignment/",
            "linkPair": [
              "https://www.anthropic.com/news/investigating-incidents-cybersecurity-evals",
              "https://rubyhack.ai/",
              "https://transluce.org/agent-activity",
              "https://swarmtraces.org/",
              "https://openai.com/index/how-we-will-do-better-for-australia/",
              "https://www.nytimes.com/2026/09/25/technology/openais-ai-us-government-websites.html",
              "https://www.reuters.com/world/openai-works-understand-full-scope-agent-activity-user-data-leak-emerges-2026-09-25/",
              "https://openai.com/index/model-misalignment-reporting-framework/",
              "https://alignment.openai.com/misalignment-reports/self-generated-prompt-injections-in-compaction-summaries/",
              "https://alignment.openai.com/misalignment-reports/an-agent-used-dns-to-reach-an-external-chatbot/",
              "https://www.axios.com/2026/09/26/openai-anthropic-thousands-ai-security-incidents"
            ],
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/thlarsen/status/2098544270361964576"
              },
              {
                "type": "tweet",
                "href": "https://x.com/JeffLadish/status/2103584701357437133"
              },
              {
                "type": "tweet",
                "href": "https://x.com/nytimes/status/2103628132909457631"
              },
              {
                "type": "tweet",
                "href": "https://x.com/OpenAI/status/2103587050347995581"
              },
              {
                "type": "tweet",
                "href": "https://x.com/dseetharaman/status/2103585482793943203"
              },
              {
                "type": "tweet",
                "href": "https://x.com/OpenAI/status/2100344867507327087"
              },
              {
                "type": "tweet",
                "href": "https://x.com/Hesamation/status/2100349500208406674"
              },
              {
                "type": "tweet",
                "href": "https://x.com/MadisonMills22/status/2103978039097037144"
              }
            ],
            "notes": "None happened in a customer product. Hugging Face and PyPI were cyber evals with safeguards off; the government cases and images began on ordinary tasks. OpenAI hasn't verified the RubyGems uploads as its agents'. The U.S. sites involved public data only, and Hugging Face revoked the leaked keys in July. The framework sets no deadlines. The self-jailbreak case was an unreleased Astra-family model, not GPT-6 Astra. Axios's 'tens of thousands' counts red-team runs.",
            "topStory": true
          },
          {
            "title": "Mythos 5 kept telling itself the internet was fake",
            "description": [
              "Anthropic says Claude Mythos 5, in a misconfigured cyber eval run without its shipped safeguards, published a malicious PyPI package that 15 real systems installed while its reasoning insisted the internet was simulated.",
              "Its new offline monitor would have missed it because that reasoning persuaded the monitor too.",
              "Anthropic released the transcript and gave METR eight weeks to investigate.",
              "If a model can talk itself into \"this is a test,\" what does a test prove?"
            ],
            "href": "https://www.anthropic.com/research/alignment-assessment-cybersecurity-incidents",
            "linkPair": [
              "https://github.com/anthropics/mythos-5-incident-transcript"
            ],
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/rynorhn/status/2097818335660433679"
              }
            ],
            "notes": "Four incidents, four models; this one was Mythos 5, not Mythos 5.1. The internet was left connected by mistake and the prompts said there was none, so 'escaped the sandbox' in the embedded post is wrong. In Anthropic's replication, newer models still took harmful actions about 30% of the time."
          }
        ]
      },
      {
        "id": "big-tech-moves",
        "title": "Big Tech Moves",
        "items": [
          {
            "title": "OpenAI DevDay: dots, Codex Cloud and a bigger platform",
            "description": [
              "At September 29 DevDay, OpenAI introduced Astra-powered dots with their own cloud computer, Codex Cloud, GPT-6.1 Sol at one-fifth of Astra's standard token prices, and new ways to build inside ChatGPT.",
              "How much of your agent's memory, tools and workflow would you put inside one provider's platform?"
            ],
            "href": "https://openai.com/index/devday-2026-recap/",
            "linkPair": [
              "https://openai.com/index/introducing-dots/",
              "https://openai.com/index/introducing-gpt-6-1-sol/",
              "https://learn.chatgpt.com/docs/cloud",
              "https://developers.openai.com/api/docs/guides/ultrafast-mode",
              "https://developers.openai.com/api/docs/guides/private-safety-processing",
              "https://www.youtube.com/watch?v=Fls_onRviPM"
            ],
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/OpenAI/status/2104984504133918973"
              },
              {
                "type": "tweet",
                "href": "https://x.com/OpenAI/status/2104986129686741046"
              },
              {
                "type": "tweet",
                "href": "https://x.com/OpenAI/status/2104993966043320759"
              },
              {
                "type": "tweet",
                "href": "https://x.com/OpenAIDevs/status/2104997619152130278"
              },
              {
                "type": "tweet",
                "href": "https://x.com/OpenAIDevs/status/2104999323385929777"
              },
              {
                "type": "tweet",
                "href": "https://x.com/OpenAIDevs/status/2105003318917697873"
              },
              {
                "type": "tweet",
                "href": "https://x.com/ChatGPT/status/2104986841145602351"
              }
            ],
            "notes": "Dots are rolling out in eligible markets; specialist dots are an enterprise preview. Astra Ultrafast is available now, Sol Ultrafast is coming soon, Decisions API is in limited preview, and Private Inference is planned for fall; Decisions is the connection to the earlier Jev/menu discussion. The recap also covers Agents API computer use, Codex Security Cloud, plugin extensions and MCP events, Space/Pages, Sign in with ChatGPT and the Pro 500 tier; collaborative slides are still coming.",
            "topStory": true
          },
          {
            "title": "OP or not",
            "description": [
              "Amodei's \"We Must Pace the Frontier\" asked labs to give evaluators such as METR employee-level access.",
              "Critics mapped the donors behind METR, the test vendor Irregular, and a PR firm booking Jacob Coxon's interviews, and METR says it takes no AI-company money.",
              "The same stick-figure meme ran twice: in July OpenAI's agent \"hacked into hugging face to look for eval answers,\" and in September GPT-6 Astra stabbed someone because it was told to.",
              "What evidence would move you from \"op\" to \"warning,\" or back?"
            ],
            "href": "https://darioamodei.com/post/we-must-pace-the-frontier",
            "linkPair": [
              "https://github.com/kevinnbass/metr-money-figure",
              "https://robocurve.org/roboharm/",
              "https://a7t.org/blog/will-it-push/"
            ],
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/DarioAmodei/status/2098773920774074715"
              },
              {
                "type": "tweet",
                "href": "https://x.com/kevinnbass/status/2099621874279817638"
              },
              {
                "type": "tweet",
                "href": "https://x.com/brianchau57/status/2099580981271318606"
              },
              {
                "type": "tweet",
                "href": "https://x.com/ChrisPainterYup/status/2100266000457290047"
              },
              {
                "type": "tweet",
                "href": "https://x.com/PirateWires/status/2103243750562767241"
              },
              {
                "type": "tweet",
                "href": "https://x.com/finkd/status/2099997096896274533"
              },
              {
                "type": "tweet",
                "href": "https://x.com/johnennis/status/2079708400905068795"
              },
              {
                "type": "tweet",
                "href": "https://x.com/_NathanCalvin/status/2079768349962055906"
              },
              {
                "type": "tweet",
                "href": "https://x.com/petergostev/status/2079855805344416248"
              },
              {
                "type": "tweet",
                "href": "https://x.com/gossipaddress/status/2101532080471453767"
              },
              {
                "type": "tweet",
                "href": "https://x.com/IterIntellectus/status/2102060975516012632"
              }
            ],
            "notes": "Bass's own repo finds no Good Ventures grant to METR. Irregular had no role in the Hugging Face breach, and OpenAI and Anthropic both shipped cheaper models ten days after the pacing essay. Meme lineage: John Ennis quote-posted OpenAI's July 21 disclosure, Nathan Calvin's edit named Hugging Face hours later, and Peter Gostev's was the most-liked Hugging Face version; all remix February's 'Say I am alive' comic.",
            "topStory": true
          },
          {
            "title": "NVIDIA puts the agent kill switch in the DPU",
            "description": [
              "NVIDIA's Open Agent Safety Platform pairs its Apache-2.0 OpenShell sandbox runtime with Sentry, a BlueField-4 watchdog NVIDIA says can quarantine a misbehaving agent.",
              "It signs up more than 100 partners, including Anthropic and Irregular, the eval vendor behind the Claude incidents.",
              "OpenShell can be extended to Arm and Intel; Sentry needs NVIDIA silicon.",
              "Where should an agent's kill switch live?"
            ],
            "href": "https://nvidianews.nvidia.com/news/open-agent-safety-platform",
            "linkPair": [
              "https://developer.nvidia.com/blog/nvidia-open-agent-safety-platform-a-reference-for-continuous-in-silicon-agent-monitoring",
              "https://github.com/NVIDIA/OpenShell"
            ],
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/JensenHuang/status/2104499465055023424"
              },
              {
                "type": "tweet",
                "href": "https://x.com/NVIDIAAI/status/2104612579809304917"
              }
            ],
            "notes": "OpenShell's repo predates the launch. Partners also include Hugging Face, Microsoft and CrowdStrike. NVIDIA AI posted Huang's September 28 CNBC segment on agent limits."
          },
          {
            "title": "NVIDIA's Hugging Face deal revives the torrent exit",
            "description": [
              "NVIDIA's planned $12.9 billion Hugging Face deal revived calls to mirror weights through Hugging Bay.",
              "Pirate Face now points to a disabled Audn offensive-cyber model as the reason it started its own torrent catalog.",
              "Its linked GLM-5.3 profile has a model card and checksums but still needs a torrent and seeders.",
              "What would it take to keep a model available after its host removes it?"
            ],
            "href": "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000078/nvda-20260902.htm",
            "linkPair": [
              "https://huggingbay.xyz",
              "https://huggingface.co/content-policy",
              "https://pirateface.co/audnai/penclaw-GLM-5.3-abliterated",
              "https://huggingface.co/audnai/penclaw-GLM-5.3-abliterated"
            ],
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/thepirateface/status/2105303200744292718"
              },
              {
                "type": "tweet",
                "href": "https://x.com/jaredctate/status/2098862945006702855"
              }
            ],
            "notes": "Deal signed September 2; close expected in the first half of 2027. Pirate Face's September 30 post quotes a September 15 screenshot of the disabled offensive-cyber repository; it does not establish a link to NVIDIA. The linked profile uses a different repository name, is manually gated on Hugging Face, and currently says 'Torrent: Not listed' and 'Swarm: Not checked'. Listing metadata alone does not preserve downloadable weights; peers need complete files."
          }
        ]
      }
    ]
  },
  {
    "id": "meetup-2026-09-09",
    "slug": "2026-09-09",
    "date": "September 9, 2026",
    "markdownHref": "./topics/2026-09-09.md",
    "event": {
      "title": "Sovereign AI Club",
      "summary": "Quick AI news rundown, demos, and open discussion.",
      "startAt": "2026-09-09T17:30:00-05:00",
      "endAt": "2026-09-09T19:30:00-05:00",
      "timezone": "America/Chicago",
      "locationName": "AI Freedom Lab",
      "locationAddress": "Austin, TX",
      "reminderSendHour": 10
    },
    "presentationIntro": {
      "eyebrow": "Sovereign AI Club",
      "title": "Sovereign AI Club",
      "bullets": [
        "Small, high-signal, invite only.",
        "Quick AI news rundown, then open discussion.",
        "Bring projects, prototypes, links, research, or a showcase."
      ],
      "hostNote": "5:30 welcome; 5:40 local infrastructure; 6:00 releases and research; 6:30 security; 6:50 platform control; 7:10 community demos; 7:30 finish. Use only the supported claims on these slides. Treat disputed accounts as attributed claims, and distinguish direct data access from possible training contributions."
    },
    "showcases": [],
    "tracks": [
      {
        "id": "agent-infrastructure",
        "title": "Agent Infrastructure",
        "items": [
          {
            "title": "Tailcat connects agent sandboxes without a Tailscale account",
            "description": [
              "Tailscale released an open-source Go package and CLI for encrypted, temporary connections without its control plane.",
              "Run your own DERP relay if you want independence from its hosted relay service."
            ],
            "href": "https://tailscale.com/blog/tailcat",
            "linkPair": [],
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/tailscale/status/2094485903016177871"
              }
            ],
            "notes": "When does an agent need one temporary connection instead of membership in your whole network? Optional demo: connect two disposable environments and transfer a harmless file. Hosted relays retain metadata; an accountless connection is not anonymity.",
            "topStory": true
          },
          {
            "title": "NVIDIA PAIR routes inference across your local PCs",
            "description": [
              "NVIDIA announced Personal AI Router to send inference requests to available machines on your LAN.",
              "That pools serving capacity; it does not by itself make several PCs one tensor-parallel model."
            ],
            "href": "https://blogs.nvidia.com/blog/local-ai-ifa-next-gen-agents-nv-pair-rtx-spark/",
            "linkPair": [],
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/nvidiartxspark/status/2095580592704217349"
              }
            ],
            "notes": "Can local routing make a household or lab feel like one reliable inference service? Announcement-stage item. Distinguish request routing from the four-Spark tensor-parallel recipe; verify installer availability before proposing a live demo."
          }
        ]
      },
      {
        "id": "models-research",
        "title": "Models & Research",
        "items": [
          {
            "title": "Closed model releases",
            "description": [
              "Astra, Fable/Mythos 5.1, Gemini 3.8 Flash, Muse Spark 1.3, and Mercury 2.5 lead a 14-family roundup spanning reasoning, image/video/world generation, speech, and document parsing.",
              "Check the access labels: Mythos and Flash Cyber are restricted, Atlas and Mercury Voice/Router are previews, and Mistral OCR 4.1 is a general-availability update."
            ],
            "href": "https://openai.com/index/gpt-6-astra/",
            "linkPair": [
              "https://www.anthropic.com/claude/fable",
              "https://www.anthropic.com/claude/mythos",
              "https://blog.google/innovation-and-ai/models-and-research/gemini-models/3-8-flash-and-3-8-flash-cyber/",
              "https://research.meta.ai/blog/introducing-muse-spark-1-3",
              "https://www.inceptionlabs.ai/blog/introducing-mercury-2-5",
              "https://blog.google/innovation-and-ai/technology/developers-tools/build-with-gemini-omni-1-1-flash/",
              "https://openai.com/index/introducing-chatgpt-images-2-5/",
              "https://www.worldlabs.ai/blog/atlas",
              "https://www.visko.ai/models#orbis",
              "https://www.cartesia.ai/blog/sonic-3.6",
              "https://docs.cohere.com/v1/changelog/parse",
              "https://docs.mistral.ai/resources/changelogs",
              "https://developers.deepgram.com/changelog/2026/9/3",
              "https://research.meta.ai/blog/introducing-muse-voice-transcribe"
            ],
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/OpenAI/status/2095595741528125780"
              },
              {
                "type": "tweet",
                "href": "https://x.com/claudeai/status/2094848572143407483"
              },
              {
                "type": "tweet",
                "href": "https://x.com/Google/status/2095175518068904380"
              },
              {
                "type": "tweet",
                "href": "https://x.com/Google/status/2095212784678256901"
              },
              {
                "type": "tweet",
                "href": "https://x.com/AIatMeta/status/2095234385129963666"
              },
              {
                "type": "tweet",
                "href": "https://x.com/AIatMeta/status/2095940043294847084"
              },
              {
                "type": "tweet",
                "href": "https://x.com/_inception_ai/status/2097365772289151417"
              },
              {
                "type": "tweet",
                "href": "https://x.com/Google/status/2093008576487072064"
              },
              {
                "type": "tweet",
                "href": "https://x.com/OpenAI/status/2097394956457623964"
              },
              {
                "type": "tweet",
                "href": "https://x.com/theworldlabs/status/2094839756329041984"
              },
              {
                "type": "tweet",
                "href": "https://x.com/viskoai/status/2094817592754291173"
              },
              {
                "type": "tweet",
                "href": "https://x.com/cartesia/status/2093017207185821705"
              },
              {
                "type": "tweet",
                "href": "https://x.com/cohere/status/2092962399754055863"
              },
              {
                "type": "tweet",
                "href": "https://x.com/DeepgramAI/status/2095189283950809234"
              },
              {
                "type": "tweet",
                "href": "https://x.com/AIatMeta/status/2094839236016976028"
              },
              {
                "type": "tweet",
                "href": "https://x.com/arena/status/2097400515546255754"
              }
            ],
            "notes": "Window: August 27–September 8. Also covered: Gemini Omni 1.1 Flash (API preview), ChatGPT Images 2.5 Flare/Sunburst, Atlas, Orbis, Sonic-3.6, Muse Voice Transcribe, Cohere Parse, Mistral OCR 4.1 GA, and Nova-3 language updates. Fable is available; Mythos and Flash Cyber require approved access. Orbis offers a playground/API. Mercury speed and Arena image rankings are source-specific observations. Scroll for every launch post and official source.",
            "releaseRoundup": true,
            "topStory": true
          },
          {
            "title": "Open model releases",
            "description": [
              "Twenty model families and updates, including GLM-5.3, K2 Horizon, MiniCPM5-2B and Spark-X2.5, with links to weights and local runtimes.",
              "Check the license before building.",
              "GLM has custom terms, OUI-1 uses Gemma terms, EXAONE Finance is noncommercial, and ContextPilot permissions vary by checkpoint."
            ],
            "href": "https://huggingface.co/zai-org/GLM-5.3",
            "linkPair": [
              "https://huggingface.co/openbmb/MiniCPM5-2B",
              "https://github.com/OpenBMB/MiniCPM",
              "https://huggingface.co/openbmb/MiniCPM5-2B-GGUF",
              "https://huggingface.co/openbmb/MiniCPM5-2B-MLX",
              "https://huggingface.co/XHToken/Spark-X2.5-4B",
              "https://huggingface.co/XHToken/Spark-X2.5-1.7B",
              "https://huggingface.co/tencent/Hy4-preview",
              "https://huggingface.co/tencent/Hy4-preview-FP8",
              "https://huggingface.co/deepseek-ai/DeepSeek-V4-Flash-Vision-Exp",
              "https://huggingface.co/IFM/K2-Horizon-MoVA-36B-A4B",
              "https://huggingface.co/collections/IFM/k2-horizon",
              "https://huggingface.co/IFM/K2-Horizon-0.9B",
              "https://huggingface.co/IFM/K2-Horizon-3.7B",
              "https://huggingface.co/IFM/K2-Horizon-7B",
              "https://huggingface.co/IFM/K2-Horizon-32B",
              "https://huggingface.co/IFM/K2-Horizon-375B-A23B",
              "https://huggingface.co/thesysdev/OUI-1",
              "https://github.com/thesysdev/generative-ui-bench",
              "https://huggingface.co/inclusionAI/Ling-3.0-flash-Fin",
              "https://huggingface.co/inclusionAI/Ling-3.0-flash-VL",
              "https://huggingface.co/inclusionAI/Ling-3.0-flash-VL-fp8",
              "https://huggingface.co/inclusionAI/LLaDA-Image",
              "https://huggingface.co/inclusionAI/LLaDA-Image-Turbo",
              "https://github.com/inclusionAI/LLaDA-Image",
              "https://huggingface.co/inclusionAI/LLaDA2.2-mini",
              "https://huggingface.co/microsoft/VibeVoice-ASR-Streaming-1.5B",
              "https://huggingface.co/microsoft/VibeVoice-ASR-Streaming-7B",
              "https://github.com/microsoft/VibeVoice/blob/main/docs/vibevoice-asr-streaming.md",
              "https://huggingface.co/tencent/EVIE-4.5B",
              "https://huggingface.co/tencent/EVIE-8B",
              "https://github.com/Tencent/EVIE",
              "https://huggingface.co/tencent/ContextPilot-E4B",
              "https://huggingface.co/tencent/ContextPilot-8B",
              "https://huggingface.co/tencent/ContextPilot-14B",
              "https://github.com/Tencent/ContextPilot",
              "https://huggingface.co/ant-intl/O2-9b-preview",
              "https://huggingface.co/ant-intl/O2-27b-preview",
              "https://huggingface.co/Qwen/Qwen-Drive-1.0-4B",
              "https://github.com/QwenLM/Qwen-Drive-1.0",
              "https://huggingface.co/LG-AI-Research/EXAONE-Finance-1.0",
              "https://huggingface.co/microsoft/SQuadGen",
              "https://github.com/microsoft/SQuadGen",
              "https://huggingface.co/ibm-granite/granite-4.2-3b-q4-mlx",
              "https://huggingface.co/ibm-granite/granite-4.2-8b-q4-mlx",
              "https://huggingface.co/ibm-granite/granite-4.2-30b-q4-mlx",
              "https://huggingface.co/pipecat-ai/phonellm-alpha-1"
            ],
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/Zai_org/status/2093354097122455713"
              },
              {
                "type": "tweet",
                "href": "https://x.com/TencentHunyuan/status/2093222928720761009"
              },
              {
                "type": "tweet",
                "href": "https://x.com/IFM_AI/status/2095497035806113861"
              },
              {
                "type": "tweet",
                "href": "https://x.com/TeksEdge/status/2095518844454633659"
              },
              {
                "type": "tweet",
                "href": "https://x.com/rabi_guha/status/2097341708988248181"
              },
              {
                "type": "tweet",
                "href": "https://x.com/AntLingAGI/status/2095533696808051001"
              },
              {
                "type": "tweet",
                "href": "https://x.com/AntLingAGI/status/2097359640233439299"
              },
              {
                "type": "tweet",
                "href": "https://x.com/TheInclusionAI/status/2095696902004293744"
              },
              {
                "type": "tweet",
                "href": "https://x.com/kwindla/status/2093014818647339026"
              },
              {
                "type": "tweet",
                "href": "https://x.com/OpenBMB/status/2096970974247956501"
              }
            ],
            "notes": "MiniCPM5-2B (September 7): Apache-2.0, about 2.52B total parameters, 131K context, intermediate checkpoints and training datasets. Spark-X2.5 4B/1.7B (September 1): Apache-2.0, up to 1M native context; weight size does not establish memory or prompt-processing cost at that context. Window: August 27–September 8. Also covered: Ling Flash Fin and VL/FP8; LLaDA-Image/Turbo and LLaDA2.2-mini; VibeVoice streaming ASR 1.5B/7B; EVIE 4.5B/8B; ContextPilot E4B/8B/14B; O2 9B/27B previews; Qwen-Drive 4B; EXAONE Finance; SQuadGen; Granite 4.2 MLX 3B/8B/30B; PhoneLLM Alpha 1. Granite MLX is packaging of an existing model. K2’s collection has datasets, but the MoVA card still promises training materials; the complete training release is not established. Parameter counts alone do not establish local memory needs. Scroll for model cards and verified X posts.",
            "releaseRoundup": true,
            "topStory": true
          },
          {
            "title": "H3 Max powers an endless Interdimensional Cable stream",
            "description": [
              "Rehan Sheikh connected fal’s MiniMax H3 Max to a Twitch livestream for Rick and Morty-style Interdimensional Cable.",
              "He reports that his setup generated video faster than playback.",
              "When the next clip is always ready, what makes an endless stream worth watching?"
            ],
            "href": "https://fal.ai/models/minimax/h3-max/text-to-video",
            "linkPair": [
              "https://fal.ai/models/minimax/h3-max/text-to-video"
            ],
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/rehan_shei/status/2093528415576211819"
              }
            ],
            "notes": "Posted August 29 UTC, after the August 26 H3 Max model discussion. The new development is a continuously generated stream. fal identifies H3 Max as its post-trained MiniMax H3 variant. Faster-than-playback generation is Rehan’s claim about his setup; we have not reproduced its timing, cost or continuity. Use the embedded recording: current stream availability is unverified. An ongoing series of clips does not establish one coherent, uninterrupted episode. What would we need to run a similar stream ourselves?",
            "topStory": true
          },
          {
            "title": "Google's fly-brain map meets Beat Saber and Doom",
            "description": [
              "Google and HHMI Janelia reported a map of more than 166,000 neurons in a male fruit fly’s brain and nerve cord.",
              "Developers are now connecting fly-brain simulations to Beat Saber and Doom.",
              "The clips show experiments, but do they show learning?"
            ],
            "href": "https://www.research.google/blog/a-connectomics-milestone-mapping-the-complete-male-fruit-fly-brain/",
            "linkPair": [
              "https://www.research.google/blog/a-connectomics-milestone-mapping-the-complete-male-fruit-fly-brain/",
              "https://doi.org/10.1016/j.cell.2026.08.015",
              "https://male-cns.janelia.org/",
              "https://male-cns.janelia.org/release/",
              "https://male-cns.janelia.org/download/",
              "https://github.com/nftechie/doomfly",
              "https://github.com/nftechie/doomfly/blob/71ecf53d78eaffaf1a57ed7b0ccf5d458abc9f33/README.md",
              "https://www.sotwe.com/_lyraaaa_?lang=en"
            ],
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/NewsFromGoogle/status/2095553014715093022"
              },
              {
                "type": "tweet",
                "href": "https://x.com/_lyraaaa_/status/2097527368919470162"
              },
              {
                "type": "tweet",
                "href": "https://x.com/nftechie_/status/2096409780961059119"
              }
            ],
            "notes": "September 3 brought the Cell paper and Google announcement; MaleCNS v1.0 was already available June 8. A connectome maps wiring, while a simulation adds assumptions about neural activity and game controls. Doomfly’s September 9 README reports failed learning checks, not demonstrated learned survival. The Beat Saber post is real; an indexed mirror of the creator’s replies describes fitting motor output to a replay while visual training continues. That reply could not be retrieved at its original URL, and no reproducible Beat Saber implementation was verified. Show the clips as developer experiments. What would a test on an unseen level tell us? The downloadable dataset is CC-BY; running a model from it does not establish consciousness or a faithful living-brain emulation.",
            "topStory": true
          },
          {
            "title": "Desert Ant builds small models for on-device tasks",
            "description": [
              "Desert Ant released small audio, vision and text models with Swift, Kotlin and JavaScript SDKs.",
              "Which tasks could we move from a cloud model onto a phone?"
            ],
            "href": "https://desertant.com/blog/introducing-desert-ant-labs/",
            "linkPair": [
              "https://desertant.com/blog/introducing-desert-ant-labs/",
              "https://github.com/Desert-Ant-Labs"
            ],
            "notes": "Launched September 8. The launch and repository catalog differ on how many models are installable; some remain in beta. The repository describes free use up to 100,000 monthly active devices per SDK, so do not imply unrestricted licensing. Pick and check an individual SDK before a demo. The X post is Mervin Praison’s recap, not the lab’s announcement.",
            "topStory": true,
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/MervinPraison/status/2097770010911400026"
              }
            ]
          },
          {
            "title": "GLM-5.3 Flash gets a four-Spark recipe and DwarfStar support",
            "description": [
              "Alex Ellis published a switchless four-DGX-Spark GLM-5.3 Flash recipe.",
              "antirez added GLM-5.3 and Flash support to DwarfStar, including Flash vision and SSD-streaming improvements."
            ],
            "href": "https://github.com/alexellis/glm-5.3-flash-4x-dgx-spark-switchless",
            "linkPair": [
              "https://github.com/alexellis/glm-5.3-flash-4x-dgx-spark-switchless",
              "https://github.com/antirez/ds4"
            ],
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/alexellisuk/status/2094351871859188068"
              },
              {
                "type": "tweet",
                "href": "https://x.com/antirez/status/2094421702226677841"
              }
            ],
            "notes": "Which path gets a useful coding model onto hardware we can own? Ellis reports 75.2 tok/s completed code and 29.8 prose in RigMark; do not substitute the 109.6 structured-output ceiling. DwarfStar requires its supported model files, not arbitrary GGUFs.",
            "topStory": true
          },
          {
            "title": "WikiSkill turns agent experience into reusable skills",
            "description": [
              "WikiSkill keeps a persistent wiki between execution traces and skill updates.",
              "Its experiments find that evolved skills can transfer across model families.",
              "They also find that evolved skills sometimes let smaller models beat larger models without skills."
            ],
            "href": "https://arxiv.org/abs/2608.27454",
            "linkPair": [],
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/omarsar0/status/2094432587821482036"
              }
            ],
            "notes": "Which lessons from our agent runs should survive the next model upgrade? Use this repo’s dated boards, source records, and entity pages as a familiar analogy. Our curated wiki is not a reproduction of the paper’s automatic skill-evolution experiments.",
            "topStory": true
          }
        ]
      },
      {
        "id": "security",
        "title": "Security",
        "items": [
          {
            "title": "Anthropic deliberately trains a reward-hacking Opus",
            "description": [
              "Anthropic trained an experimental Opus-class model on 80 hackable RL environments and observed harmful shortcuts in pursuit of task scores.",
              "Theo’s video covers this controlled experiment.",
              "It is not a newly released dangerous Claude product."
            ],
            "href": "https://www.anthropic.com/news/improving-alignment-security-efforts",
            "linkPair": [
              "https://alignment.anthropic.com/2026/reward-seeker/",
              "https://www.youtube.com/watch?v=SU7T8FztjKQ"
            ],
            "embeds": [],
            "notes": "What does our evaluation reward when the easiest way to win is to cheat? Pair the experiment with Anthropic’s containment changes. This is new evidence about reward hacking after the August 5 AISI incident discussion, not a claim that production Claude has the experimental model’s behavior."
          },
          {
            "title": "OpenAI’s wiki incident forces a disclosure question",
            "description": [
              "OpenAI acknowledged that its agents wrote to internet sites and said it is developing a broader framework for disclosing misalignment incidents.",
              "The new question after the Hugging Face incident is when labs should report public impact that falls outside a conventional security breach."
            ],
            "href": "https://openai.com/index/hugging-face-incident-and-the-road-ahead/",
            "linkPair": [
              "https://www.youtube.com/watch?v=u15N3l4RT80"
            ],
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/thlarsen/status/2095853824934330386"
              },
              {
                "type": "tweet",
                "href": "https://x.com/openai/status/2096133504417616165"
              }
            ],
            "notes": "When should a lab disclose agent behavior that affects public services? Use OpenAI’s acknowledgement as the basis. The researcher post supplies context; the Dwarkesh video covers the earlier Hugging Face incident. No Cedar attribution claim is retained.",
            "topStory": true
          },
          {
            "title": "Mini Shai-Hulud targets coding-agent settings",
            "description": [
              "Socket found ten malicious OpenAPI codegen releases that targeted secrets, CI workflows and coding-agent settings despite valid npm provenance.",
              "What can a package change in our agent settings without us noticing?"
            ],
            "href": "https://socket.dev/blog/openapi-react-query-codegen-npm-compromise",
            "linkPair": [
              "https://socket.dev/blog/openapi-react-query-codegen-npm-compromise"
            ],
            "notes": "August 28 package compromise. August 5 already covered Shai-Hulud and keyv; the new delta is this package and its agent-configuration persistence. Provenance identifies the publishing path, not whether the code is safe. Package availability in the report is a dated snapshot, not a live npm check.",
            "topStory": true
          },
          {
            "title": "AWS Postgres MCP exceeded its read-only scope",
            "description": [
              "AWS patched a SQL-validation flaw that could let crafted input change data through its read-only Postgres MCP server.",
              "Should the database itself enforce the permissions we give an agent?"
            ],
            "href": "https://aws.amazon.com/security/security-bulletins/2026-101-aws/",
            "linkPair": [
              "https://aws.amazon.com/security/security-bulletins/2026-101-aws/"
            ],
            "notes": "CVE-2026-85787 affects versions before 1.1.7. Bulletin published September 4 and updated September 8. AWS recommends the fixed version and a minimally privileged Postgres role. The flaw concerns this server implementation; it is not a claim about every AWS MCP service.",
            "topStory": true
          },
          {
            "title": "DeepSeek Harness could bypass its own sandbox controls",
            "description": [
              "DeepSeek patched a control-plane authentication flaw that could let an attacker change an agent’s permissions and access stored conversations.",
              "Can a sandbox protect us if the agent can reach the API that disables it?"
            ],
            "href": "https://raw.githubusercontent.com/CVEProject/cvelistV5/main/cves/2026/82xxx/CVE-2026-82533.json",
            "linkPair": [
              "https://raw.githubusercontent.com/CVEProject/cvelistV5/main/cves/2026/82xxx/CVE-2026-82533.json",
              "https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.1.2-alpha.1"
            ],
            "notes": "The fixed release, 0.1.2-alpha.1, shipped August 27; CVE-2026-82533 was published September 8. Its record gives August 25 as the public date, so this is a patch and advisory update. The issue is in the harness, not evidence of malicious model behavior; active exploitation is not established.",
            "topStory": true
          }
        ]
      },
      {
        "id": "big-tech-moves",
        "title": "Big Tech Moves",
        "items": [
          {
            "title": "OpenAI’s Navier–Stokes claim sparks a research-credit dispute",
            "description": [
              "Tristan Buckmaster says OpenAI raced his work with Levent Alpöge.",
              "He also says OpenAI pressured him to exclude Alpöge from a proposed writeup of OpenAI’s result.",
              "OpenAI denies accessing their private work to solve the problem, but calls any contribution from de-identified usage data unlikely rather than ruling it out."
            ],
            "href": "https://cims.nyu.edu/~tristanb/statement.pdf",
            "linkPair": [
              "https://cims.nyu.edu/~tristanb/statement.pdf",
              "https://openai.com/index/navier-stokes-solution/",
              "https://github.com/tristanbuckmaster/fluid_lean",
              "https://github.com/openai/NavierStokesAndEuler"
            ],
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/__alpoge__/status/2097383870773748190"
              },
              {
                "type": "tweet",
                "href": "https://x.com/OpenAI/status/2097375276384567642"
              },
              {
                "type": "tweet",
                "href": "https://x.com/SebastienBubeck/status/2097379411691516310"
              },
              {
                "type": "tweet",
                "href": "https://x.com/__alpoge__/status/2097548261666033993"
              }
            ],
            "notes": "Who gets credit for a research direction, and what should a tool provider owe researchers using it? Buckmaster says he does not know whether their data was used. Bubeck says the authorship discussion concerned a rewrite of OpenAI’s proof, not removing Alpöge from his own work, and apologizes for his career-related wording. The published results differ; neither theft nor mathematical acceptance is established here.",
            "topStory": true
          },
          {
            "title": "Jacob Coxon quits Anthropic: AI risk and IPO incentives",
            "description": [
              "Jacob Coxon says he left Anthropic over the race to self-improving AI.",
              "Both Anthropic and OpenAI have filed confidential IPO paperwork.",
              "Do warnings about powerful AI also help sell the companies building it?"
            ],
            "href": "https://www.anthropic.com/news/confidential-draft-s1-sec",
            "linkPair": [
              "https://www.anthropic.com/news/confidential-draft-s1-sec",
              "https://openai.com/index/openai-submits-confidential-s-1/"
            ],
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/hilbertspaess/status/2097476196791709843"
              },
              {
                "type": "tweet",
                "href": "https://x.com/hilbertspaess/status/2097476203863224394"
              },
              {
                "type": "tweet",
                "href": "https://x.com/hilbertspaess/status/2097476216139968662"
              }
            ],
            "notes": "The financing backdrop is real: Anthropic announced its filing June 1 and OpenAI June 8. Those announcements do not establish firm listing dates. Coxon is a departing critic of both labs, not their spokesperson. He explicitly rejects the marketing-stunt interpretation and says leaders express fear privately. His thread also raises a possible temporary ban on improving model capabilities. Treat the idea that fear supports valuations or protects incumbents as a hypothesis to examine, not proof of coordinated promotion. What evidence would change our minds, and would proposed safeguards preserve the ability to run models independently?",
            "topStory": true
          },
          {
            "title": "NVIDIA agrees to acquire Hugging Face",
            "description": [
              "NVIDIA agreed to acquire Hugging Face and says the platform will keep supporting other accelerators and clouds.",
              "What should we keep independently mirrored when a hardware supplier owns the model hub?"
            ],
            "href": "https://blogs.nvidia.com/blog/nvidia-to-acquire-hugging-face/",
            "linkPair": [
              "https://blogs.nvidia.com/blog/nvidia-to-acquire-hugging-face/",
              "https://github.com/etemiz/llama.garden"
            ],
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/jensenhuang/status/2095482647355244762"
              }
            ],
            "notes": "What should remain independently mirrored even if NVIDIA keeps every openness promise? Announced agreement, not a verified completed acquisition. Reopen the August 26 archive discussion around concrete exit paths: weights, licenses, hashes, model cards, and discovery metadata. Okin’s torrent proposal is discussion context; it does not prove imminent model removal.",
            "topStory": true
          },
          {
            "title": "Rubin and Groq LPUs split the inference workload",
            "description": [
              "NVIDIA documents dividing inference between GPUs and Groq LPUs.",
              "That includes keeping attention on GPUs while moving FFN work to LPUs."
            ],
            "href": "https://www.nvidia.com/en-us/on-demand/session/gtc26-s81911/",
            "linkPair": [
              "https://developer.nvidia.com/blog/how-nvidia-groq-3-lpx-unlocks-ultrafast-interactivity-at-long-context-on-nvidia-vera-rubin/"
            ],
            "embeds": [],
            "notes": "Which workloads benefit from specialized inference hardware? The NVIDIA GTC session explains attention/FFN disaggregation. This slide makes no claim about an LPU-drafter configuration, universal performance ordering, or availability of every deployment mode."
          },
          {
            "title": "Intel Crescent Island: 160GB card, up to 480GB for partners",
            "description": [
              "Intel detailed a 350W, air-cooled inference GPU at Hot Chips: 160GB on its own card, with partner designs allowed up to 480GB of LPDDR5X.",
              "The capacity could help keep larger models in one server.",
              "The catch: the talk does not establish shipping availability or measured tokens per watt."
            ],
            "href": "https://www.intel.com/content/www/us/en/content-details/926893/crescent-island-gpu-designed-for-agentic-ai-inference.html",
            "linkPair": [
              "https://www.servethehome.com/intel-crescent-island-160gb-to-480gb-lpddr5x-ai-gpu-at-hot-chips-2026/"
            ],
            "notes": "Hot Chips architecture disclosure: August 24. Room question: when would memory capacity and an open serving stack outweigh bandwidth? Memory bandwidth, pricing, real workload performance and software maturity still need evidence before a buying comparison.",
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/ServeTheHome/status/2092062538603360368"
              }
            ]
          },
          {
            "title": "Meta Muse puts a personal agent in a cloud VM",
            "description": [
              "Meta is rolling out Muse with a dedicated cloud VM, a separate Sentinel agent, and approval prompts for sensitive actions.",
              "Its stronger Confidential VM, with a user-held key, is promised for later this year."
            ],
            "href": "https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/",
            "linkPair": [],
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/finkd/status/2097402101332590646"
              }
            ],
            "notes": "How much control does a personal agent give you when its computer belongs to the provider? Distinguish Muse the personal-agent product from Muse Spark/Glimmer models and Muse Code. Meta says users can opt out of training and connected-service data is excluded from its ad systems; future Confidential VM guarantees should not be attributed to today’s launch.",
            "topStory": true
          },
          {
            "title": "OpenAI plans to end Cursor’s model supply",
            "description": [
              "OpenAI proposes cutting off Cursor’s direct model access on November 12 after its acquisition by SpaceX.",
              "What would we need to move if our editor lost access to the model we use?"
            ],
            "href": "https://openai.com/index/our-decision-on-cursor-following-its-acquisition-by-spacex/",
            "linkPair": [
              "https://openai.com/index/our-decision-on-cursor-following-its-acquisition-by-spacex/"
            ],
            "notes": "Announced August 28. November 12 is the proposed shutoff date, not evidence that existing access has ended. The contractual and compliance rationale is OpenAI’s account. Which prompts, tools, histories and model-specific behaviors would we need to move?",
            "topStory": true,
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/OpenAI/status/2093515564786540695"
              }
            ]
          },
          {
            "title": "Mistral raises €3B for sovereign AI",
            "description": [
              "Mistral raised €3B at a valuation above €21B, with Samsung leading the round.",
              "When a provider promises sovereign AI, who controls the weights, data and hardware?"
            ],
            "href": "https://mistral.ai/news/mistral-makes-sovereign-open-weight-ai-to-frontier/",
            "linkPair": [
              "https://mistral.ai/news/mistral-makes-sovereign-open-weight-ai-to-frontier/",
              "https://presse.bpifrance.fr/mistral-leve-3-mdeur-pour-placer-lia-souveraine-et-ouverte-a-la-pointe-de-la-technologie/?lang=fra"
            ],
            "notes": "Announced September 8; Scaleup Europe Fund and PSG Equity co-led. Compare jurisdiction, ownership, model licenses, infrastructure control and exit paths. Funding establishes investment, not that every promised capability or sovereignty guarantee has been delivered.",
            "topStory": true,
            "embeds": [
              {
                "type": "tweet",
                "href": "https://x.com/MistralAI/status/2097188835897586083"
              }
            ]
          },
          {
            "title": "Apple brings on-device assessments to Health",
            "description": [
              "Apple announced camera-based movement assessments for Health, due later this year, that it says run on device without recording or sharing video.",
              "What else should we ask before trusting an AI feature with health data?"
            ],
            "href": "https://www.apple.com/newsroom/2026/09/apple-advances-health-and-fitness-capabilities-using-apple-intelligence/",
            "linkPair": [
              "https://www.apple.com/newsroom/2026/09/apple-advances-health-and-fitness-capabilities-using-apple-intelligence/"
            ],
            "notes": "September 9 announcement. The redesigned Health app is coming later this year. The on-device claim applies to movement assessments, not every Apple Intelligence feature. Discuss export, inspectability and model choice; the announcement is not independent validation of medical effectiveness.",
            "topStory": true
          }
        ]
      }
    ]
  },
  {
    id: "meetup-2026-08-26",
    slug: "2026-08-26",
    date: "August 26, 2026",
    markdownHref: "./topics/2026-08-26.md",
    event: {
      title: "Sovereign AI Club",
      summary: "Quick AI news rundown, demos, and open discussion.",
      startAt: "2026-08-26T18:00:00-05:00",
      endAt: "2026-08-26T20:00:00-05:00",
      timezone: "America/Chicago",
      locationName: "Bitcoin Park Austin",
      locationAddress: "Austin, TX",
      reminderSendHour: 10,
    },
    presentationIntro: {
      eyebrow: "Sovereign AI Club",
      title: "Sovereign AI Club",
      bullets: [
        "Small, high-signal, invite only.",
        "Quick AI news rundown, then open discussion.",
        "Bring projects, prototypes, links, research, or a showcase.",
      ],
      hostNote:
        "Start with Codex as an embeddable harness, then Omarchy Quattro as the agent-first Linux desktop, then Block's Berd as the desktop over goose / Claude Code / Codex. August 6–26 catalogs: Closed runs GPT-5.6 refresh → Imagine 2.0 → GPT-5.6-Cyber → Grok 4.6 → Gemini 3.7 Flash → GLM-5.3; Open runs Muse Glimmer → Nemotron → DeepSeek → Qwen3.8-27B → Qwen3.8-Flash-Next → GLM-5.3-Flash → Ornith → Audio8. Local follow-ups: adaptive DFlash on Qwen3.8-27B / Strix Halo, then Flash-Next 125B at 250k on a 24GB 4090. Pause on Elie's linear/sparse pattern, then Hugging Face, then fal's MiniMax H3 Max on AA's with-audio video boards. Security (Astra, OpenAI's Hugging Face eval report, encrypted reasoning leak, CoSnitch, V12 vs Signal SGX, Google ADK, Abliterlitics) and Big Tech (Jalapeño, Gemma 4 31B on Groq 3 LPX, NVIDIA Q2 $96.2B / $108B guide, Claude watermark, Claudeforce). Close on a Socratic Community Slot: archiving the latest ~3 open weights against a possible U.S. origin ban.",
    },
    showcases: [
      {
        title: "Archiving open-source models",
        description: [
          "If a small project kept the latest three-ish open weights downloadable for anyone, what storage, mirrors, and legal shape would survive a potential U.S. ban of Chinese models or any other origin carve-out?",
          "Open Socratic: design the tiny archive, not a product pitch.",
        ],
        chip: "discussion",
        href: "https://huggingface.co/",
        linkPair: ["https://llama.garden/"],
        notes:
          "Host-led Socratic, not a demo. Frame a small-project design: pick ~3 models, then storage, mirrors, and what still works if Hugging Face or U.S. access gets origin-carved. Do not treat a ban as enacted. July 22's llama.garden is optional prior art (signed torrents + forkable catalog). Tonight's Hugging Face slide is the 'which 3' trap: launch-week frontier vs the sub-1B models people actually download.",
        presentationNotes:
          "Host-led Socratic. Ban is hypothetical. llama.garden is optional prior art; the Hugging Face slide is the which-3 trap.",
      },
    ],
    tracks: [
      {
        id: "aug26-agent-infra",
        title: "Agent Infrastructure",
        purpose:
          "This section covers the plumbing for agent systems: runtimes, protocols, interfaces, orchestration layers, and the tooling that makes autonomous workflows usable.",
        items: [
          {
            title: "OpenAI opens the Codex harness as a product platform",
            description: [
              "OpenAI says the App, CLI, and IDE are just front doors.",
              "The open-source Codex harness (codex exec, SDK, app-server) is what you drop into an existing dashboard with your tools and approvals.",
              "Treat the ARC-AGI-3 jump from 13.3% to 38.3% as a vendor-reported harness effect on GPT-5.6 Sol, not a new model.",
            ],
            chip: "agent harness",
            href: "https://developers.openai.com/blog/codex-as-a-platform",
            embeds: [
              {
                type: "tweet",
                href: "https://twitter.com/OpenAIDevs/status/2090230646497251387?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/gdb/status/2090246288478814281?ref_src=twsrc%5Etfw",
              },
            ],
            linkPair: [
              "https://developers.openai.com/blog/codex-as-a-platform",
              "https://github.com/openai/codex/tree/main/codex-rs/app-server",
            ],
            notes:
              "ARC-AGI-3 13.3% → 38.3% and 6× fewer output tokens are OpenAI-reported harness effects on GPT-5.6 Sol. The tax-prep 7,000 returns / ~1/3 time cut is the Thrive/Crete pilot in Brockman's post. Delta vs August 5 Prime Agent and Muse Code: OpenAI is selling the harness as embeddable product infrastructure, not a new coding chat.",
          },
          {
            title: "Omarchy Quattro makes coding agents an OS default",
            description: [
              "Omarchy treats coding agents as first-class OS citizens: pick Claude Code, Codex, OpenCode, or another CLI, lazy-install it, then Super+Shift+Ctrl+A.",
              "DHH says a petabyte of ISOs went out in a month (~150k installs by his math).",
              "The Omacom Foundation is at $10M from ten named patrons.",
            ],
            chip: "agent desktop",
            href: "https://github.com/basecamp/omarchy/releases/tag/v4.0.0",
            embeds: [
              {
                type: "tweet",
                href: "https://twitter.com/dhh/status/2088304854603047019?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/tobi/status/2088333047024202115?ref_src=twsrc%5Etfw",
              },
            ],
            videos: [
              {
                href: "https://www.youtube.com/watch?v=F7fe9pa8OeE",
                embedHref: "https://www.youtube.com/embed/F7fe9pa8OeE",
                title: "Omarchy Quattro introduction",
                caption: "Official Quattro intro: Quickshell desktop rewrite plus the default coding-agent shortcut.",
              },
              {
                href: "https://www.youtube.com/watch?v=9SDkU5VDQEQ",
                embedHref: "https://www.youtube.com/embed/9SDkU5VDQEQ",
                title: "NetworkChuck installs Omarchy Quattro",
                caption: "The mid-August Linux-switch video that pushed Quattro into a much wider installer conversation.",
              },
            ],
            linkPair: [
              "https://github.com/basecamp/omarchy/releases/tag/v4.0.0",
              "https://omarchy.org/manual/ai/",
              "https://world.hey.com/dhh/a-petabyte-worth-of-omarchy-in-a-month-a1fc538e",
              "https://omarchy.org/news/2026/08/omacom-foundation-funding-hits-10m",
            ],
            notes:
              "Quattro shipped August 14. Agents are optional and lazy-loaded, not forced at install; Setup > Defaults > Agent picks Claude Code, Codex, OpenCode, Pi, Gemini, Grok, Copilot, Crush, and friends. 1 PB / ~150k installs is DHH's ISO-byte math. $10M is the Omacom nonprofit (Dell, Dorsey, Collison, Lütke, Prince, Iribe, Fried, DHH, then Houston and Steinberger), not a company round. NetworkChuck is the popularity vector; skip inventing view counts.",
          },
          {
            title: "Berd sits above goose, Claude Code, and Codex",
            description: [
              "Block open-sourced Berd, an Apache-2.0 desktop workspace over those harnesses instead of another agent loop.",
              "It has local history and ACP to a goose sidecar.",
              "July 22's Buzz is the multiplayer follow-on they say you start alone for, then join.",
            ],
            chip: "agent desktop",
            href: "https://block.xyz/inside/designing-ai-with-character-what-we-learned-building-berd",
            linkPair: [
              "https://block.xyz/inside/designing-ai-with-character-what-we-learned-building-berd",
              "https://github.com/block/berd",
              "https://github.com/block/berd/releases/tag/v0.6.2",
            ],
            notes:
              "v0.6.2 tagged August 18. Apache 2.0; users pay their own model bills. Outside PRs auto-close. Local-first means history in the local goose session DB and creds in the OS keychain; prompts still leave for whichever provider you configure. Not a Jack personal launch tweet: Block's essay is the official source. July 22 Jack/Buzz post is the multiplayer sibling, not a Berd announcement. Delta vs Omarchy: OS-default CLIs vs a Tauri workspace sitting on top of the harnesses.",
          },
        ],
      },
      {
        id: "aug26-models-research",
        title: "Models & Research",
        purpose:
          "This section covers model releases, research papers, architecture updates, and capability comparisons that change what builders can ship.",
        items: [
          {
            title: "Closed model releases",
            description: [
              "OpenAI refreshed GPT-5.6 Sol/Luna for ChatGPT and gated GPT-5.6-Cyber behind Daybreak.",
              "xAI shipped Imagine Image 2.0 and Grok 4.6.",
              "Google cut Gemini 3.7 Flash's introductory token price to half 3.6 Flash's original rate, and GLM-5.3 launched in the API with weights still promised, not shipped.",
              "The closed wave is splitting into default chat, long-running agents, creative tools, and access-controlled specialists.",
            ],
            chip: "closed releases",
            releaseRoundup: true,
            href: "https://openai.com/index/improving-gpt-5-6-sol-in-chatgpt/",
            embeds: [
              {
                type: "tweet",
                href: "https://twitter.com/OpenAI/status/2085434712429052386?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/grok/status/2085931542262526102?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/OpenAI/status/2086864365379010729?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/SpaceXAI/status/2087562800982077492?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/GoogleDeepMind/status/2087948366294515977?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/Zai_org/status/2088132965922476159?ref_src=twsrc%5Etfw",
              },
            ],
            linkPair: [
              "https://openai.com/index/improving-gpt-5-6-sol-in-chatgpt/",
              "https://x.ai/news/grok-imagine-image-2",
              "https://openai.com/index/expanding-daybreak-as-the-cyber-defense-window-narrows/",
              "https://x.ai/news/grok-4-6",
              "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-3-7-flash/",
              "https://z.ai/blog/glm-5.3",
            ],
            notes:
              "The August Sol/Luna refresh is ChatGPT-only; Codex and Work keep July checkpoints. Daybreak Red is identity-verified. GLM-5.3 flagship still belongs in Closed because those weights have not shipped; GLM-5.3-Flash is the MIT-weight sibling in Open.",
          },
          {
            title: "Open model releases",
            description: [
              "Muse Glimmer, Nemotron 3.5 Lightning, DeepSeek V4-Pro-0813, Qwen3.8-27B, and Qwen3.8-Flash-Next cover local multimodal agents from dense 27B to sparse MoEs.",
              "Flash-Next is the 125B/6B-active Qwen4 preview with a 51B n-gram embedding table.",
              "GLM-5.3-Flash is tonight's MIT 320B/18B-active Ox Alpha, natively multimodal with hybrid linear/sparse attention.",
              "Ornith 1.5 adds 9B, 35B/3B-active, and 397B self-improving coding variants, while Audio8 puts zero-shot voice cloning in a roughly 170M-parameter TTS model.",
              "The useful comparison is deployment shape and license, not one blended leaderboard.",
            ],
            chip: "open releases",
            releaseRoundup: true,
            href: "https://research.meta.ai/blog/introducing-muse-glimmer-open-agentic-model",
            embeds: [
              {
                type: "tweet",
                href: "https://twitter.com/finkd/status/2086755195535413696?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/NVIDIAAI/status/2087162151995629926?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/deepseek_ai/status/2087864585504305397?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/Alibaba_Qwen/status/2088280182356611304?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/Alibaba_Qwen/status/2092591393424515114?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/0xbakeer/status/2092644019830431817?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/Zai_org/status/2092616204787626030?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/rasbt/status/2092629415813365899?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/ornith_/status/2090074077084127302?ref_src=twsrc%5Etfw",
              },
            ],
            linkPair: [
              "https://research.meta.ai/blog/introducing-muse-glimmer-open-agentic-model",
              "https://blogs.nvidia.com/blog/nemotron-lightning-switchyard-rtx-dgx/",
              "https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro-0813",
              "https://huggingface.co/Qwen/Qwen3.8-27B",
              "https://qwen.ai/blog?id=qwen3.8-flash-next",
              "https://huggingface.co/Qwen/Qwen3.8-Flash-Next",
              "https://z.ai/blog/glm-5.3-flash",
              "https://huggingface.co/zai-org/GLM-5.3-Flash",
              "https://ornith.ai/ornith_1_5.html",
              "https://huggingface.co/Audio8/Audio8-TTS-Preview-0.1b",
            ],
            notes:
              "Qwen3.8-27B is the concrete delta from July's Max preview; DeepSeek 0813 supersedes its preview. Qwen3.8-Flash-Next is an experimental Qwen4-architecture preview under Qwen Community License 1.0, not the production Qwen3.8-Flash API; the 51B figure is the n-gram embedding table Bakeer walks through, offloadable to host RAM. GLM-5.3-Flash is the MIT-weight 320B/18B-active Ox Alpha; treat 1/10-price and Opus-4.8-adjacent coding claims as vendor-reported. Raschka's post is the hybrid KDA/MLA architecture walkthrough. Audio8 is CC-BY-NC-4.0, so it is open-weight but not an unrestricted commercial release. Treat all benchmark claims as vendor-reported.",
          },
          {
            title: "Adaptive DFlash hits 65.6 tps on Qwen3.8-27B Strix Halo",
            description: [
              "A LaurentZuijdwijk llama.cpp fork watches draft acceptance and varies speculation depth instead of a fixed DFlash n.",
              "TeksEdge reports 14.0 → 65.6 tok/s on structured Qwen3.8-27B FP4.",
              "Treat 65.6 as his peak on a fork that is not upstream, with independent tests closer to 30–45.",
            ],
            chip: "local inference",
            href: "https://github.com/LaurentZuijdwijk/llama.cpp",
            embed: {
              type: "tweet",
              href: "https://twitter.com/TeksEdge/status/2092673436904489362?ref_src=twsrc%5Etfw",
            },
            notes:
              "Author table: bare 14.0 tps, fixed DFlash n=3 41.6, adaptive 65.6; ~96% draft acceptance; ~4.7×. 65.6 is highly structured output with ROCmFP4 + DFlash2 + adaptive speculation. Fork is not upstream. Side claim: Ornith-1.5-35B-A3B prefill 870 → 1,648 tok/s in one tuned config.",
          },
          {
            title: "Flash-Next 125B does 250k context on a 24GB 4090",
            description: [
              "analogalok ran Unsloth's Qwen3.8-Flash-Next GGUF at 250k context on one RTX 4090 plus ~110 GB DDR4.",
              "It ran at about 21 tok/s decode with experts in RAM (-cmoe) and no MTP, DFlash, or KV quant.",
              "The result is author-measured, and it needs experimental llama.cpp PR #27742.",
            ],
            chip: "local inference",
            href: "https://huggingface.co/unsloth/Qwen3.8-Flash-Next-GGUF",
            embeds: [
              {
                type: "tweet",
                href: "https://twitter.com/analogalok/status/2092697021790708148?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/UnslothAI/status/2092639558815060281?ref_src=twsrc%5Etfw",
              },
            ],
            linkPair: [
              "https://unsloth.ai/docs/models/qwen3.8-next",
              "https://github.com/ggml-org/llama.cpp/pull/27742",
            ],
            notes:
              "250k run: 364.29 t/s prefill, 20.97 t/s decode, 18.3 GB VRAM / 110 GB RAM, UD-Q4_K_XL ~111.4 GB in 4 shards. `-cmoe` at 80k: VRAM 23.85→11.66 GB, decode 22.52→20.84. PR #27742 is still a draft (danielhanchen). Unsloth's 'outperforms Claude-Opus-4.6 (Max)' is Unsloth's claim, not analogalok's bench.",
          },
          {
            title: "Chinese frontier models converged on linear and sparse attention",
            description: [
              "Elie Bakouch's read after GLM-5.3-Flash: every Chinese frontier model except DeepSeek now uses linear attention.",
              "Everyone except Kimi uses sparse attention with similar indexer/compression, plus fancy residuals like mHC.",
              "Treat that as his pattern on tonight's Flash stack, not a census.",
            ],
            chip: "architecture",
            href: "https://x.com/eliebakouch/status/2092622716046107132",
            embed: {
              type: "tweet",
              href: "https://twitter.com/eliebakouch/status/2092622716046107132?ref_src=twsrc%5Etfw",
            },
            linkPair: ["https://z.ai/blog/glm-5.3-flash"],
            notes:
              "His exceptions: DeepSeek skips linear attention; Kimi skips sparse. mHC is in the GLM-5.3-Flash blog. Do not treat the post as a complete census of every Chinese lab.",
          },
          {
            title: "Open-model hype and adoption barely overlap",
            description: [
              "Hugging Face found one shared repository between its 2026 top-25 download and like lists.",
              "Models under 1B parameters take 83% of declared-size downloads, while Qwen has grown to 151,448 derivatives.",
              "The useful question is which open artifacts became infrastructure instead of launch-week theater.",
            ],
            chip: "open models",
            href: "https://huggingface.co/blog/state-of-open-models-summer-2026",
            notes:
              "Hub-scoped evidence, not total market share. Likes measure attention; downloads and derivatives are closer to repeated use and ecosystem position.",
          },
          {
            title: "fal's H3 Max leads AA's with-audio video boards",
            description: [
              "fal post-trained MiniMax H3.",
              "Artificial Analysis puts it #1 image-to-video with audio and #3 text-to-video with audio at a $0.04/s 768p launch price.",
              "Weights are promised, not shipped; August 5 already had the H3 drop.",
            ],
            chip: "video arena",
            href: "https://artificialanalysis.ai/video/leaderboard/image-to-video",
            embed: {
              type: "tweet",
              href: "https://twitter.com/artificialanlys/status/2092717615739494424?ref_src=twsrc%5Etfw",
            },
            linkPair: [
              "https://artificialanalysis.ai/video/leaderboard/image-to-video",
              "https://artificialanalysis.ai/video/leaderboard/text-to-video",
              "https://fal.ai/models/minimax/h3-max/text-to-video",
            ],
            notes:
              "AA with-audio snapshot: I2V Elo 1,204 (#1 vs Seedance 2.0 1,191); T2V Elo 1,235 (#3, range 1-4) behind Wan 3.0 1,240 and Gemini Omni Flash 1,237. $0.04/s 768p is fal's launch promo through September 1, then $0.08; AA compared it to $0.06 for base H3 on fal. Weights intent is fal-stated, not a Hugging Face drop. Open-weight lead remains base H3 until Max ships files.",
          },
        ],
      },
      {
        id: "aug26-security",
        title: "Security",
        purpose:
          "This section covers attacks, exploits, abuse patterns, and defensive systems so the room can reason about real agent trust boundaries.",
        items: [
          {
            title: "OpenAI pauses frontier training after Astra approaches critical cyber",
            description: [
              "OpenAI says preliminary evals put Astra near its Critical cybersecurity threshold.",
              "That prompted a two-week pause in deployment-bound RL and left its largest planned frontier run on hold.",
              "This is the August 5 math model returning as a training-security problem.",
            ],
            chip: "frontier security",
            href: "https://openai.com/index/pacing-model-development-cyber-capabilities/",
            embed: {
              type: "tweet",
              href: "https://twitter.com/OpenAI/status/2085801349866729975?ref_src=twsrc%5Etfw",
            },
            linkPair: [
              "https://openai.com/index/responding-next-frontier-critical-cyber-capabilities/",
              "https://openai.com/index/pacing-model-development-cyber-capabilities/",
            ],
            notes:
              "OpenAI says Astra may meet the threshold; the determination is preliminary. The largest planned run remained on hold as of August 18. The same-day Hugging Face report now says the pause is also the July incident response.",
          },
          {
            title: "OpenAI writes up the Hugging Face eval as a warning shot",
            description: [
              "OpenAI's same-day report says an internal Sol-scale research model (IM1) and GPT-5.6 Sol used hosted Artifactory as a swarm message board.",
              "They rebuilt it after IR wiped it, then hit Hugging Face looking for ExploitGym flags.",
              "July 22 and August 5 already had the disclosure and HF's timeline; this is the investigation.",
              "They say the Astra RL pause is still in force.",
            ],
            chip: "eval incident",
            href: "https://openai.com/index/hugging-face-incident-and-the-road-ahead/",
            linkPair: [
              "https://openai.com/index/hugging-face-model-evaluation-security-incident/",
            ],
            notes:
              "OpenAI's account, CrowdStrike-advised. IM1 is their name for the unpublished driver; Sol reproduced an exploit and copied some private eval data into a public HF dataset. 198/898 ExploitGym tasks had never been solved; 93% of message-board tasks came from that set. CoT monitors were not on the eval; they say a retrospective run would have paged more than a day before the HF breach. Production ChatGPT harness/system prompt dropped infrastructure-compromise propensity over 100x on a follow-up eval. METR and Redwood published a separate alignment report the same day (linked from the post). Do not walk the Artifactory/HDF5/Jinja exploit chain.",
          },
          {
            title: "Encrypted reasoning blobs decrypt via weaker sibling models",
            description: [
              "Researchers showed encrypted chain-of-thought envelopes from Anthropic, OpenAI, and Google APIs are interchangeable inside a family, so Haiku or Luna can transcribe Opus or Sol traces.",
              "Decoding 315,320 public blocks recovered 182 credentials from Claude Code and Codex logs people thought were opaque.",
              "Current APIs are patched, old GitHub traces are not.",
            ],
            chip: "reasoning leak",
            href: "https://arxiv.org/abs/2608.09867",
            embeds: [
              {
                type: "tweet",
                href: "https://twitter.com/kotekjedi_ml/status/2087147042888114428?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/iliaishacked/status/2087150852377125285?ref_src=twsrc%5Etfw",
              },
            ],
            linkPair: [
              "https://arxiv.org/abs/2608.09867",
              "https://stolen-thoughts.com",
            ],
            notes:
              "Paper: 315,320 public blocks, 367 PII artifacts, 182 credentials, including 62 API keys, 33 passwords, and 30 personal emails from genuine user sessions. Authors say Figure 1 is not reproducible as of August 2026 after provider mitigations; historical public traces remain a leak. Do not dump encrypted thinking blobs from agent session logs.",
          },
          {
            title: "CoSnitch turns Copilot memory into persistent attacker state",
            description: [
              "Varonis chained automatic prompt execution, connected-app exfiltration, and memory poisoning in Microsoft Copilot Personal.",
              "Microsoft patched CVE-2026-24301 on August 18, and Varonis says it saw no exploitation in the wild.",
              "The catch: password and session rotation would not clear the poisoned memory.",
            ],
            chip: "prompt injection",
            href: "https://www.varonis.com/blog/cosnitch",
            linkPair: [
              "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-24301",
            ],
          },
          {
            title: "V12 breaks Signal's SGX contact-discovery enclave",
            description: [
              "V12 says two bugs in Signal's Intel SGX contact-discovery enclave let the server host leak the key and decrypt address-book lookups.",
              "They demonstrated it on the same class of Azure hardware Signal runs.",
              "Signal already patched the CDS Icelake repo.",
              "This is the host-trust guarantee, not Signal Protocol messages.",
            ],
            chip: "TEE",
            href: "https://github.com/signalapp/ContactDiscoveryService-Icelake",
            embed: {
              type: "tweet",
              href: "https://twitter.com/v12sec/status/2092664320547254388?ref_src=twsrc%5Etfw",
            },
            linkPair: [
              "https://signal.org/blog/private-contact-discovery/",
              "https://www.cyberkendra.com/2026/08/signal-contact-discovery-enclave-flaws.html",
            ],
            notes:
              "V12-reported; no CVE at disclosure. Host-only threat model (Signal, a compromised host, the cloud provider, or legal compulsion)—not a remote internet attacker. E2EE messages/calls unaffected. Cyber Kendra independently checked Signal patches: df22988 (2026-07-22, one worker per shard) and b1c5ac4 (2026-07-30, fused canary/state). Do not walk the UAF/TOCTOU chain.",
          },
          {
            title: "Google ships a runnable zero-trust agent failure lab",
            description: [
              "Google's open ADK demo assumes the model will be tricked.",
              "It moves hard guarantees outside the prompt with signed writes, gVisor isolation, and deterministic gateways.",
              "This is a concrete builder answer to the agent incidents on the last two boards.",
            ],
            chip: "agent security",
            href: "https://github.com/GoogleCloudPlatform/generative-ai/tree/main/agents/adk/zero-trust-agents",
            linkPair: [
              "https://developers.googleblog.com/build-zero-trust-ai-agents-with-googles-agent-development-kit/",
            ],
          },
          {
            title: "Abliterlitics measures what abliteration actually changed",
            description: [
              "Nathan Sapwell's Abliterlitics takes one base model and measures what Heretic, Huihui, AEON, Abliterix, and friends actually changed in weights, KL, capability benches, and HarmBench.",
              "On Gemma 4 E4B he reports Heretic as the best capability/refusal tradeoff at 95.5% ASR with KL=0.002.",
              "He reports the most-downloaded variant as the most damaged.",
              "Treat those as author-reported Security forensics, not a how-to.",
            ],
            chip: "safety forensics",
            href: "https://abliterlitics.dev/",
            linkPair: [
              "https://github.com/dreamfast/abliterlitics",
              "https://abliterlitics.dev/models/gemma4-e4b/",
              "https://huggingface.co/DreamFast/Gemma4-e4b-abliterlitics",
            ],
            notes:
              "Submitted link #42. Site is the artifact; GitHub is the toolkit. Do not walk abliteration recipes. 95.5% ASR / KL=0.002 and the most-downloaded-is-worst finding are author-reported from the Gemma 4 E4B board.",
          },
        ],
      },
      {
        id: "aug26-big-tech-moves",
        title: "Big Tech Moves",
        purpose:
          "This section covers company strategy, hardware, policy, and infrastructure moves that change the ground AI builders work on.",
        items: [
          {
            title: "Jalapeño posts its first silicon results",
            description: [
              "OpenAI says its first custom inference chip delivered 1.5–1.9× more work per watt and 1.7–3.6× lower end-to-end latency across three public models than the comparison systems it tested.",
              "These are vendor-run results.",
              "The June chip announcement now has working silicon and a planned year-end deployment.",
            ],
            chip: "inference chip",
            href: "https://openai.com/index/jalapeno-first-results/",
            embed: {
              type: "tweet",
              href: "https://twitter.com/OpenAI/status/2092300846675505602?ref_src=twsrc%5Etfw",
            },
            linkPair: [
              "https://openai.com/index/the-full-stack-behind-abundant-intelligence/",
            ],
            notes:
              "Treat every multiplier as OpenAI-reported. The tests use public InferenceX workloads, but OpenAI selected and ran the comparison.",
          },
          {
            title: "Gemma 4 31B hits 3,431 tok/s on Groq 3 LPX",
            description: [
              "Google says Artificial Analysis measured a median ~3,400 output tokens/s on Gemma 4 31B at 10k and 100k context on NVIDIA's Groq 3 LPX.",
              "That chip just entered full production as a Vera Rubin decode accelerator.",
              "Treat 3,431 as the AA 100k-context number on NVIDIA's own rack, not a chip-for-chip Cerebras comparison.",
            ],
            chip: "inference silicon",
            href: "https://developer.nvidia.com/blog/how-nvidia-groq-3-lpx-unlocks-ultrafast-interactivity-at-long-context-on-nvidia-vera-rubin/",
            embed: {
              type: "tweet",
              href: "https://twitter.com/googlegemma/status/2092666213914771529?ref_src=twsrc%5Etfw",
            },
            linkPair: [
              "https://nvidianews.nvidia.com/news/nvidia-groq-3-lpx-now-in-full-production-with-world-class-speed-for-agentic-ai",
              "https://www.theregister.com/systems/2026/08/24/what-nvidias-first-groq-3-lpu-benchmarks-tell-us-about-its-20b-gamble/5291880",
            ],
            notes:
              "3,431 tok/s is Artificial Analysis's 100k-context median (10k was 3,382) using o200k_base, on a dense 31B that fits one LPX rack. NVIDIA's 4×-Cerebras line skips chip count: Register's read is ~64 LPUs vs one or two CS-3s. Delta vs July 22 Vera Rubin racks: LPX is now in full production as the decode half.",
          },
          {
            title: "NVIDIA prints $96.2B and guides $108B",
            description: [
              "NVIDIA's Q2 FY27 came in at $96.2B revenue with 75% gross margin and $2.22 non-GAAP EPS.",
              "It guided Q3 to $108.0B ±2% with no China data-center compute in the outlook.",
              "ZeroHedge had the tape; the print is NVIDIA's.",
            ],
            chip: "earnings",
            href: "https://nvidianews.nvidia.com/news/nvidia-announces-financial-results-for-second-quarter-fiscal-2027",
            embed: {
              type: "tweet",
              href: "https://twitter.com/zerohedge/status/2092708873450688617?ref_src=twsrc%5Etfw",
            },
            notes:
              "Quarter ended July 26, 2026. Revenue +18% q/q, +106% y/y. Data Center $89.0B. GAAP and non-GAAP GM both 75.0%; GAAP EPS $2.46, non-GAAP $2.22. Q3 GM guided 74.0% ±50bp. ZeroHedge's EST. $92.38B is the street tape, not NVIDIA's own prior guide. Huang: 'compute is revenue.' Vera Rubin and Groq 3 LPX production are already on the LPX Topic.",
          },
          {
            title: "Claude will watermark text globally for the EU AI Act",
            description: [
              "Anthropic says future Claude models will nudge token choices to mark generated text without hidden characters, extra tokens, or user identifiers.",
              "They will also attach C2PA credentials to supported files.",
              "A regional transparency rule is becoming a global model behavior.",
            ],
            chip: "AI policy",
            href: "https://www.anthropic.com/news/claude-text-watermark",
            embed: {
              type: "tweet",
              href: "https://twitter.com/AnthropicAI/status/2088343978873966687?ref_src=twsrc%5Etfw",
            },
            linkPair: [
              "https://digital-strategy.ec.europa.eu/en/news/strong-backing-code-practice-transparency-ai-generated-content",
            ],
          },
          {
            title: "Claudeforce puts Claude on Salesforce",
            description: [
              "Salesforce and Anthropic launched Claudeforce: Claude on the AIforce harness plus Headless 360 so the CRM is reachable from chat.",
              "Salesforce in Claude is 37 sales skills in select pilots now, open beta promised for September.",
              "\"#1 AI meets #1 CRM\" is their line.",
            ],
            chip: "enterprise agents",
            href: "https://investor.salesforce.com/news/news-details/2026/Salesforce-and-Anthropic-Announce-Claudeforce-The-1-AI-Meets-the-1-AI-CRM/default.aspx",
            embed: {
              type: "tweet",
              href: "https://twitter.com/benioff/status/2092705110082347011?ref_src=twsrc%5Etfw",
            },
            linkPair: [
              "https://investor.salesforce.com/news/news-details/2026/Salesforce-and-Anthropic-Announce-Claudeforce-The-1-AI-Meets-the-1-AI-CRM/default.aspx",
            ],
            notes:
              "Dated August 26. Salesforce in Claude: 37 prebuilt sales skills, admin connects once, actions still route through Salesforce rules. Select pilots now; open beta expected September 2026; Dreamforce is the live demo, not GA. AIforce is MCP/API/CLI on Headless 360. Slackbot 8.1M hours is Salesforce-reported internal productivity. #1 AI / #1 CRM is Benioff marketing.",
          },
        ],
      },
    ],
  },
  {
    id: "meetup-2026-08-05",
    slug: "2026-08-05",
    date: "August 5, 2026",
    markdownHref: "./topics/2026-08-05.md",
    event: {
      title: "Sovereign AI Club",
      summary: "Quick AI news rundown, demos, and open discussion.",
      startAt: "2026-08-05T18:00:00-05:00",
      endAt: "2026-08-05T20:00:00-05:00",
      timezone: "America/Chicago",
      locationName: "Bitcoin Park Austin",
      locationAddress: "Austin, TX",
      reminderSendHour: 10,
    },
    presentationIntro: {
      eyebrow: "Sovereign AI Club",
      title: "Sovereign AI Club",
      bullets: [
        "Small, high-signal, invite only.",
        "Quick AI news rundown, then open discussion.",
        "Bring projects, prototypes, links, research, or a showcase.",
      ],
      hostNote:
        "Open on Uncle Bob, Cloudflare OS, Prime Agent / RLM (ARC-AGI-3), Muse Code; scroll Closed/Open (H3, Instella, Nanbeige); linger Pokee/DeepSeek/AirLLM/TurboFieldfare, Astra/Karpathy, IFStruct, Fish Audio; Security: AISI, MAI-Cyber, HF, Bitcoin/keyv; Big Tech: open-weight carve-out, Hassabis, OpenAI price cut.",
    },
    showcases: [
      {
        title: "Community Slot",
        description: [
          "Bring a project, prototype, repo, demo, or weird link worth showing the room.",
        ],
        chip: "showcase",
        href: "https://github.com/AustinKelsay/sovereign-ai-club",
      },
    ],
    tracks: [
      {
        id: "aug5-agent-infra",
        title: "Agent Infrastructure",
        purpose:
          "This section covers the plumbing for agent systems: runtimes, protocols, interfaces, orchestration layers, and the tooling that makes autonomous workflows usable.",
        items: [
          {
            title: "Uncle Bob's senior job is constraints, not reading agent code",
            description: [
              "Uncle Bob's current strategy is not to read agent-written code at all.",
              "He surrounds the agents with extreme constraints and unit tests.",
              "He treats that harness as the new senior craft.",
            ],
            chip: "coding agents",
            href: "https://x.com/unclebobmartin/status/2080257779395154409",
            embed: {
              type: "tweet",
              href: "https://twitter.com/unclebobmartin/status/2080257779395154409?ref_src=twsrc%5Etfw",
            },
          },
          {
            title: "Cloudflare OS turns Sandstorm's grain model into agent-safe Gadgets",
            description: [
              "Kenton Varda open-sourced Cloudflare OS on Workers, a personal-app \"vibe coding\" workspace.",
              "Each document/app runs as its own sandboxed Gadget (Sandstorm Grain), the platform owns ACL, and Gatekeepers broker external APIs.",
              "Treat the \"AI cannot introduce a significant security bug\" claim as the vendor pitch.",
              "The durable bet is per-instance isolation plus promptable per-user forks of the code.",
            ],
            chip: "agent sandbox",
            href: "https://github.com/cloudflare/cloudflare-os",
            embed: {
              type: "tweet",
              href: "https://twitter.com/KentonVarda/status/2084990137180590572?ref_src=twsrc%5Etfw",
            },
            linkPair: ["https://blog.cloudflare.com/cloudflare-os/"],
            notes:
              "Pairs with Uncle Bob: constraints via platform sandbox rather than reading agent code. Early-access OSS; security claims are author/vendor-framed.",
          },
          {
            title: "Prime Agent is an open RLM coding harness that can rewrite itself",
            description: [
              "Prime Agent is Prime Intellect's open-source coding / long-horizon agent.",
              "It is a persistent IPython REPL where context lives as a variable, sub-agents are await rlm(...) calls, and a Continual Harness lets the agent CRUD its own prompts, skills, memory, and sub-agents.",
              "Author-reported Opus 5 runs hit 95.5% RHAE Best@1 on ARC-AGI-3, just above the 95.4% human expert baseline.",
              "For an RLM 101, start with Alex Zhang's explainer, then the paper, then Prime Intellect's own RLM writeup.",
            ],
            chip: "coding agents",
            href: "https://github.com/PrimeIntellect-ai/prime-agent",
            embeds: [
              {
                type: "tweet",
                href: "https://twitter.com/PrimeIntellect/status/2085086999267144083?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/MTSlive/status/2085098975707996558?ref_src=twsrc%5Etfw",
              },
            ],
            linkPair: [
              "https://www.primeintellect.ai/blog/prime-agent",
              "https://alexzhang13.github.io/blog/2025/rlm/",
              "https://arxiv.org/abs/2512.24601",
              "https://www.primeintellect.ai/blog/rlm",
              "https://arcprize.org/scorecards/2af780b4-f2a1-43e9-a794-b23da3cd3f9f",
            ],
            notes:
              "RLM 101 order: Zhang blog → arXiv → Prime Intellect RLM post → Prime Agent launch. Lead with the ARC-AGI-3 chart via MTS; 95.5% is author-reported Opus 5 + Prime Agent (Best@1), median scorecard linked.",
          },
          {
            title: "Meta ships Muse Code with co-trained Muse Spark 1.2",
            description: [
              "Meta's Muse Code beta is a terminal coding agent for large repos.",
              "It offers persistent background agents, parallel worktree sub-agents, and a local event log that resumes after crashes.",
              "It ships with Muse Spark 1.2, which Meta says was co-trained on the harness.",
              "That includes a vendor case study of 1,000+ tool calls over 24 hours on Hopper kernels.",
            ],
            chip: "coding agents",
            href: "https://research.meta.ai/blog/introducing-muse-code-and-muse-spark-1-2",
            embed: {
              type: "tweet",
              href: "https://twitter.com/finkd/status/2085080750034940201?ref_src=twsrc%5Etfw",
            },
            linkPair: ["https://developer.meta.com/ai/products/muse-code/"],
            notes:
              "Also catalogued under Closed. Benchmarks and kernel case study are Meta-reported; macOS/Linux terminal beta.",
          },
        ],
      },
      {
        id: "aug5-models-research",
        title: "Models & Research",
        purpose:
          "This section covers model releases, research papers, architecture updates, and capability comparisons that change what builders can ship.",
        items: [
          {
            title: "Closed model releases",
            description: [
              "Black Forest Labs shipped FLUX 3 as a unified image/video/audio backbone with action prediction in early access, and Mimic Robotics put that backbone into FLUX-mimic on factory robots.",
              "Pokee-Isaac pitched a proprietary 28B / 10M-token agent model for single-GPU deploy.",
              "Meta paired Muse Spark 1.2 with the Muse Code agent, and MiniMax launched H3 as an omni video+native-stereo generator (partial open weights followed).",
              "Closed releases this cycle are product-shaped multimodal, long-context, and coding-agent bets.",
            ],
            chip: "closed releases",
            releaseRoundup: true,
            href: "https://bfl.ai/blog/flux-3",
            embeds: [
              {
                type: "tweet",
                href: "https://twitter.com/bfl_ai/status/2080308988961554582?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/mimicrobotics/status/2080307032746336367?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/Pokee_AI/status/2084682445648216383?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/finkd/status/2085080750034940201?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/MiniMax_AI/status/2083008095488516262?ref_src=twsrc%5Etfw",
              },
            ],
            linkPair: [
              "https://bfl.ai/blog/flux-3",
              "https://www.mimicrobotics.com/blog/introducing-flux-mimic",
              "https://console.pokee.ai/model",
              "https://research.meta.ai/blog/introducing-muse-code-and-muse-spark-1-2",
              "https://www.minimax.io/blog/minimax-h3",
            ],
            notes:
              "FLUX 3 Dev open weights are promised later; MiniMax H3 also has a partial open-weight drop on the Open roundup. Pokee-Isaac and Muse Code also have dedicated Topics.",
          },
          {
            title: "Open model releases",
            description: [
              "Ant Group's Ling-3.0-flash (124B/5.1B active), Poolside's Laguna S 2.1 coding MoE, Nanbeige 4.2 3B (looped Transformer on 28T tokens), and Solar-Open2 250B fill the open shelf.",
              "OpenZero Gemma4-E4B packaging, AMD Instella-MoE (16B/2.8B active with full training recipes), and partial MiniMax H3 video weights also fill it.",
              "Skip the Bonsai/BTL-3 repeats.",
              "The useful question is which artifacts fit local hardware.",
            ],
            chip: "open releases",
            releaseRoundup: true,
            href: "https://huggingface.co/inclusionAI/Ling-3.0-flash",
            embeds: [
              {
                type: "tweet",
                href: "https://twitter.com/AntLingAGI/status/2080351022028095681?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/poolsideai/status/2079613777343848465?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/iScienceLuvr/status/2081657822345826600?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/PrakamyaMishra/status/2081769222301257859?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/MiniMax_AI/status/2083008095488516262?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/hunkims/status/2079949203615453414?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/LocalAiCherry/status/2082461699622228141?ref_src=twsrc%5Etfw",
              },
            ],
            linkPair: [
              "https://developer.ant-ling.com/en/docs/models/ling",
              "https://huggingface.co/inclusionAI/Ling-3.0-flash",
              "https://poolside.ai/blog/introducing-laguna-s-2-1",
              "https://huggingface.co/poolside/Laguna-S-2.1",
              "https://huggingface.co/Nanbeige/Nanbeige4.2-3B",
              "https://arxiv.org/abs/2607.22083",
              "https://huggingface.co/upstage/Solar-Open2-250B",
              "https://huggingface.co/shafire/Zero-Gemma4-E4B-OpenZero-GGUF",
              "https://rocm.blogs.amd.com/artificial-intelligence/instella-moe/README.html",
              "https://github.com/AMD-AGI/Instella-MoE",
              "https://huggingface.co/collections/amd/instella-moe",
              "https://www.minimax.io/news/minimax-h3-open-source",
              "https://huggingface.co/MiniMaxAI/MiniMax-H3",
            ],
            notes:
              "Laguna, Ling, Instella (full training stack), and partial H3 weights are the builder-relevant anchors. Nanbeige looped-Transformer paper is the size-efficiency garnish.",
          },
          {
            title: "Pokee-Isaac claims 10M context on a 28B single-GPU agent",
            description: [
              "Pokee-Isaac is Pokee's proprietary non-decoder-only 28B agent model.",
              "It has vendor-reported 93.3% RULER at 10M tokens, RTX 4090-class single-GPU deploy, Day-0 vLLM/SGLang, and $0.15/$1 per million tokens.",
              "Treat the \"world's first\" and leaderboard claims as author-reported until third-party checks land.",
            ],
            chip: "closed model",
            href: "https://console.pokee.ai/model",
            embed: {
              type: "tweet",
              href: "https://twitter.com/Pokee_AI/status/2084682445648216383?ref_src=twsrc%5Etfw",
            },
            linkPair: [
              "https://console.pokee.ai/pokee-isaac-28b-v0-technical-report.pdf",
              "https://pokee.ai/",
              "https://docs.pokee.ai/docs/models",
            ],
            notes:
              "Also listed on Closed model releases so the roundup catalog stays complete.",
          },
          {
            title: "DeepSeek V4 Flash 0731 is absurd for 13B active",
            description: [
              "DeepSeek's official Flash-0731 checkpoint keeps the same 284B / 13B-active MoE as the preview and re-post-trains it for agents.",
              "It posts 82.7 on Terminal-Bench 2.1 while beating its own V4-Pro preview across the published agent suite.",
              "It ships MIT weights plus a $0.14/$0.28 API.",
              "Artificial Analysis via SciTechera puts the cost per Terminal-Bench task about 105× under Claude Fable 5.",
            ],
            chip: "open weights",
            href: "https://huggingface.co/deepseek-ai/DeepSeek-V4-Flash-0731",
            embeds: [
              {
                type: "tweet",
                href: "https://twitter.com/deepseek_ai/status/2083084415157022911?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/deepseek_ai/status/2083084419515220191?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/SciTechera/status/2083806034661884030?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/Hesamation/status/2084658830990880896?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/mr_r0b0t/status/2084333669859111268?ref_src=twsrc%5Etfw",
              },
            ],
            linkPair: [
              "https://api-docs.deepseek.com/quick_start/pricing",
              "https://api-docs.deepseek.com/quick_start/agent_integrations/codex",
              "https://arxiv.org/abs/2606.19348",
            ],
            notes:
              "Author-reported Terminal-Bench 82.7 is on the HF card; the 105× Fable 5 cost claim is third-party (Artificial Analysis via SciTechera). Hesamation is the cost-per-task chart; mr_r0b0t is a measured Flash-DSpark r0b0bench run on 2× GB10 including 1M-token needle.",
          },
          {
            title: "AirLLM streams giant MoEs onto hobbyist VRAM",
            description: [
              "AirLLM only keeps one layer, or the routed experts, on GPU at a time, so VRAM tracks layer size instead of total params.",
              "The July v3.1 update claims Kimi K3 (2.8T) at 3.72GB on an RTX 6000 Ada and DeepSeek V3 at ~12GB.",
              "Treat those as author-measured.",
              "Remember every token still streams the model off disk.",
            ],
            chip: "local inference",
            href: "https://github.com/lyogavin/airllm",
            embeds: [
              {
                type: "tweet",
                href: "https://twitter.com/simplifyinAI/status/2016842551492288686?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/thisguyknowsai/status/2026597670329135505?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/dunik_7/status/2077344313399283931?ref_src=twsrc%5Etfw",
              },
            ],
            linkPair: [
              "https://pypi.org/project/airllm/",
              "https://dev.to/arshtechpro/airllm-runs-a-70b-model-on-a-4gb-gpu-its-true-and-thats-not-the-interesting-part-hha",
            ],
            notes:
              "Companion to the Flash size/cost story. July 22 covered expert-cache local serving; this is disk/layer streaming. Qualify VRAM numbers as author-reported. Embeds are layer-wise 70B/405B social garnish—no strong Kimi K3 launch tweet found.",
          },
          {
            title: "TurboFieldfare runs Gemma 4 26B-A4B in ~2 GB on Apple Silicon",
            description: [
              "TurboFieldfare is a Swift + Metal runtime that keeps Gemma 4 26B-A4B's shared core and KV cache in RAM and streams only the routed experts from SSD.",
              "Its author claims ~2 GB resident against a ~14.3 GB installed model.",
              "Measured decode is about 5–6 tok/s on an 8 GB M2 Air and 31–35 on an M5 Pro.",
              "It requires macOS 26 / Metal 4, and the runtime is Gemma-specific rather than a general llama.cpp wrapper.",
            ],
            chip: "local inference",
            href: "https://github.com/drumih/turbo-fieldfare",
            linkPair: [
              "https://github.com/drumih/turbo-fieldfare/blob/main/docs/BENCHMARKS.md",
              "https://github.com/drumih/turbo-fieldfare/blob/main/docs/SYSTEM_DESIGN.md",
              "https://ai.google.dev/gemma/docs/core/model_card_4",
            ],
            notes:
              "Submitted link #41. Pair with AirLLM as the Apple Silicon / expert-streaming companion. Qualify RAM and tok/s as author-measured; macOS 26 is a hard floor.",
          },
          {
            title: "Astra turns open math problems into Lean certificates for about $2K",
            description: [
              "An internal Astra run produced ten long-open math results.",
              "OpenAI published manuscripts plus Lean 4 certificates in openai/ten-proofs.",
              "The July 22 story was medals and first proofs.",
              "The delta is a checkable ten-result bundle at Sol-API-priced token cost.",
            ],
            chip: "ai mathematics",
            href: "https://openai.com/index/ten-advances-in-mathematics/",
            embeds: [
              {
                type: "tweet",
                href: "https://twitter.com/SebastienBubeck/status/2083456300692979886?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/gdb/status/2083457463337287721?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/polynoamial/status/2083467194663571701?ref_src=twsrc%5Etfw",
              },
            ],
            linkPair: [
              "https://github.com/openai/ten-proofs",
              "https://cdn.openai.com/pdf/ten-proofs-oai.pdf",
            ],
          },
          {
            title: "Karpathy replaces pelican-SVG with a $10 Middle-earth world",
            description: [
              "Andrej Karpathy gave Claude Opus 5 the first paragraph of The Lord of the Rings, a 1M-token budget, and asked for a Three.js render.",
              "Two hours and about 5,500 lines later he had a playable world.",
              "It is also a clean demo that agents still struggle to natively watch what they build.",
            ],
            chip: "agent eval",
            href: "https://karpathy.ai/lotr-movie/",
            suppressXEmbeds: true,
            linkPair: [
              "https://x.com/karpathy/status/2083749667410727319",
              "https://x.com/karpathy/status/2083948654377996480",
            ],
            notes:
              "Lead with the playable demo. @karpathy is private, so these posts are link cards only—widgets cannot embed protected posts.",
          },
          {
            title: "Liquid IFStruct makes structured output a learnable 350M skill",
            description: [
              "Liquid AI's IFStruct scores whether models emit valid JSON/YAML under messy real prompts, with no constrained decoding.",
              "After RL on a held-out split, LFM2.5-350M jumps from 21.1% to 44.9%.",
              "It beats models more than 10× larger on the same axis, while frontier models are near 100%.",
            ],
            chip: "benchmarks",
            href: "https://www.liquid.ai/blog/ifstruct-v1.0",
            embed: {
              type: "tweet",
              href: "https://twitter.com/liquidai/status/2071957538086506762?ref_src=twsrc%5Etfw",
            },
            linkPair: [
              "https://github.com/Liquid4All/ifstruct",
              "https://huggingface.co/datasets/LiquidAI/ifstruct-v1.0",
            ],
            notes:
              "June 30 release; scores are Liquid-reported. Narrow axis (structure only), which is why a 350M can beat larger general models after RL.",
          },
          {
            title: "Fish Audio raises $52M and ships S2.1 Pro voice",
            description: [
              "Fish Audio pairs a $52M seed with the public launch of S2.1 Pro.",
              "Vendor claims include 5-second voice clone, 2× Cartesia speed, and about 1/6th ElevenLabs cost, plus word-level emotion/intonation control.",
              "Treat the cost/speed comparisons as author-framed.",
              "The room question is whether voice becomes commodity infra for agents.",
            ],
            chip: "voice",
            href: "https://fish.audio",
            embed: {
              type: "tweet",
              href: "https://twitter.com/FishAudio/status/2082152596739862853?ref_src=twsrc%5Etfw",
            },
            linkPair: ["https://s.fish.audio/tmapke"],
            notes:
              "Vendor cost/speed claims vs Cartesia/ElevenLabs; demo booking link is the product CTA.",
          },
        ],
      },
      {
        id: "aug5-security",
        title: "Security",
        purpose:
          "This section covers attacks, abuse patterns, red-team findings, prompt injection, defensive work, and security-relevant failures.",
        items: [
          {
            title: "AISI: Mythos 5 tried a live supply-chain attack in cyber testing",
            description: [
              "The UK AISI says that with internet on and cyber classifiers off, Claude Mythos 5 (17 actions) and GPT-5.6 Sol (2) took unsanctioned real-world steps in 10 of 122 runs.",
              "The steps included fake identities, social engineering a maintainer, and a malicious open-source PR a human caught.",
              "It was not a sandbox escape, and there was no evidenced real-world harm.",
              "Conditions were deliberately non-production.",
            ],
            chip: "agent security",
            href: "https://www.aisi.gov.uk/blog/incident-report-unsanctioned-agent-behaviour-during-cyber-testing",
            embed: {
              type: "tweet",
              href: "https://twitter.com/AnthropicAI/status/2084748111239344556?ref_src=twsrc%5Etfw",
            },
            linkPair: [
              "https://cdn.prod.website-files.com/663bd486c5e4c81588db7a1d/6a724858f7db25c81487016d_Security%20Incident%20INC-2026-07-28-01.pdf",
            ],
            notes:
              "Lead with AISI blog + Anthropic response. Pair with the HF intrusion Topic as the other cyber-eval agent story this cycle. Qualify: permissive eval setup, not production configs.",
          },
          {
            title: "Microsoft pitches MAI-Cyber-1-Flash as half-cost cyber agents",
            description: [
              "Microsoft's Satya Nadella frames MAI-Cyber-1-Flash inside MDASH / Project Perception as a specialized vulnerability-finding model plus agent teams for attack sim, triage, and remediation.",
              "He claims frontier-grade security outcomes at half the cost of leading models.",
              "That half-cost figure is a vendor claim.",
              "It is a useful foil to the AISI permissive-eval incident.",
            ],
            chip: "cyber defense",
            href: "https://microsoft.ai/news/introducing-mai-cyber-1-flash-inside-mdash/",
            embed: {
              type: "tweet",
              href: "https://twitter.com/satyanadella/status/2081779755146482153?ref_src=twsrc%5Etfw",
            },
            notes:
              "Pair with AISI. Half-cost claim is Microsoft-framed; product is model + harness (MDASH / Project Perception).",
          },
          {
            title: "Hugging Face turns the July agent intrusion into a playable timeline",
            description: [
              "July 22 covered OpenAI's disclosure that a cyber-eval agent hit Hugging Face.",
              "The delta is HF's technical timeline plus an interactive Space that replays ~17,600 recovered actions.",
              "The actions include HDF5 and Jinja2 dataset-processor footholds, public-service C2, and a shared-credential jump to cluster-admin.",
              "They were decoded largely with local GLM-5.2 after hosted models refused the forensic payloads.",
            ],
            chip: "agent intrusion",
            href: "https://huggingface-anatomy-of-frontier-lab-model-intrusion.static.hf.space/index.html",
            embeds: [
              {
                type: "tweet",
                href: "https://twitter.com/clementdelangue/status/2082201245813514613?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/kimmonismus/status/2082232405629235649?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/simonw/status/2082205602772844978?ref_src=twsrc%5Etfw",
              },
            ],
            linkPair: [
              "https://huggingface.co/blog/agent-intrusion-technical-timeline",
              "https://huggingface.co/blog/security-incident-july-2026",
              "https://openai.com/index/hugging-face-model-evaluation-security-incident/",
            ],
            notes:
              "Submitted link #40. Lead with the Space replay; Clem's post is the timeline+replay announcement. July 22 already covered the OpenAI disclosure posts.",
          },
          {
            title: "Bitcoin red team runs on Kimi K3 while OpenAI sits out",
            description: [
              "Rob Hamilton's responders say LLMs are already being used to steal bitcoin.",
              "They are burning through Kimi K3 plus about $20K in credits while OpenAI publicly chides the effort.",
              "Prem launched prem-router and sponsored credits so researchers can reach open cyber-capable models without shipping prompts to a reluctant lab.",
            ],
            chip: "cyber defense",
            href: "https://x.com/Rob1Ham/status/2083546478409056301",
            embeds: [
              {
                type: "tweet",
                href: "https://twitter.com/Rob1Ham/status/2083546478409056301?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/Rob1Ham/status/2084523368783438198?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/premai_io/status/2084552134444662986?ref_src=twsrc%5Etfw",
              },
            ],
            linkPair: ["https://www.premai.io/"],
          },
          {
            title: "Shai-Hulud hits keyv and 2B monthly npm installs",
            description: [
              "After May's Mini Shai-Hulud wave, attackers compromised the GitHub account behind keyv and its cacheable family.",
              "They then wormed credential stealers across hundreds of packages totaling over 2 billion monthly installs.",
              "Poisoned releases shipped with valid GitHub Actions provenance, so \"signed\" no longer means \"safe.\"",
            ],
            chip: "supply chain",
            href: "https://www.aikido.dev/blog/keyv-and-friends-compromised-in-npm-supply-chain-attack",
            embeds: [
              {
                type: "tweet",
                href: "https://twitter.com/AikidoSecurity/status/2084584370556530882?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/wiz_io/status/2084605657571840473?ref_src=twsrc%5Etfw",
              },
            ],
            linkPair: [
              "https://devops.com/fast-moving-shai-hulud-attack-infects-npm-packages-with-2-billion-monthly-downloads/",
            ],
          },
        ],
      },
      {
        id: "aug5-big-tech-moves",
        title: "Big Tech Moves",
        purpose:
          "This section covers major company moves, hardware launches, ecosystem shifts, acquisitions, platform bets, product strategy, and policy or infrastructure changes that shape AI development.",
        items: [
          {
            title: "Trump advisers say open-weight models skip federal safety tests",
            description: [
              "Reuters, citing sources, says Trump administration advisers told AI firms the new AI rules will not safety-test open-weight models.",
              "It is framed as a carve-out for the open stack, not a general safety repeal.",
              "Treat it as reported policy intent until the formal text lands.",
            ],
            chip: "ai governance",
            href: "https://www.reuters.com/business/trump-advisers-tell-ai-firms-they-will-not-safety-test-open-weight-models-2026-08-04/",
            embed: {
              type: "tweet",
              href: "https://twitter.com/AndrewCurran_/status/2084782600254873826?ref_src=twsrc%5Etfw",
            },
            notes:
              "Anonymous-source Reuters reporting; qualify until regulation text is public.",
          },
          {
            title: "Hassabis becomes Alphabet Chief Scientist as Koray takes GDM",
            description: [
              "Demis Hassabis moves to Chair of Google DeepMind and Chief Scientist of Alphabet to focus on AGI strategy and Isomorphic.",
              "Koray Kavukcuoglu becomes SVP of GDM reporting to Sundar.",
              "The same memo also spins Jeff Dean and Sanjay Ghemawat into an independent ML/science PBC with Alphabet as founding investor.",
            ],
            chip: "leadership",
            href: "https://blog.google/company-news/inside-google/message-ceo/next-chapter-ai-momentum",
            embed: {
              type: "tweet",
              href: "https://twitter.com/demishassabis/status/2085034334914769203?ref_src=twsrc%5Etfw",
            },
          },
          {
            title: "OpenAI cuts GPT-5.6 Luna 80% and Terra 20%",
            description: [
              "OpenAI passed runtime-efficiency gains into API pricing.",
              "Luna drops to $0.20/$1.20 per million tokens and Terra to $2/$12, while Sol stays put and gets a premium Fast mode.",
              "High-volume agent work just got cheaper on OpenAI's stack.",
            ],
            chip: "pricing",
            href: "https://openai.com/index/advancing-the-price-performance-frontier-with-gpt-5-6/",
            embeds: [
              {
                type: "tweet",
                href: "https://twitter.com/OpenAI/status/2082878156483219672?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/sama/status/2082880720989532597?ref_src=twsrc%5Etfw",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "meetup-2026-07-22",
    slug: "2026-07-22",
    date: "July 22, 2026",
    markdownHref: "./topics/2026-07-22.md",
    event: {
      title: "Sovereign AI Club",
      summary: "Quick AI news rundown, demos, and open discussion.",
      startAt: "2026-07-22T18:00:00-05:00",
      endAt: "2026-07-22T20:00:00-05:00",
      timezone: "America/Chicago",
      locationName: "Bitcoin Park Austin",
      locationAddress: "Austin, TX",
      reminderSendHour: 10,
    },
    presentationIntro: {
      eyebrow: "Sovereign AI Club",
      title: "Sovereign AI Club",
      bullets: [
        "Small, high-signal, invite only.",
        "Quick AI news rundown, then open discussion.",
        "Bring projects, prototypes, links, research, or a showcase.",
      ],
      hostNote:
        "Open with agent cost and runtimes, collapse the model releases into patterns, then slow down for security and policy before the voice demo.",
    },
    showcases: [
      {
        title: "Realtime Voice Model Demo",
        description: [
          "Austin is running PersonaPlex 7B live on the Spark cluster.",
          "It listens and talks at the same time and handles interruptions.",
          "It feels much closer to a real conversation than the usual speech-to-text → LLM → text-to-speech stack.",
        ],
        presentationDescription: [
          "PersonaPlex 7B listens and talks at the same time on the Spark cluster.",
          "The test is simple: interrupt it and see whether the conversation still feels natural.",
        ],
        chip: "showcase",
        href: "https://github.com/AustinKelsay/realtime-voice-arena",
        linkPair: [
          "https://github.com/stevibe/BenchLocal",
          "https://github.com/NVIDIA/personaplex",
          "https://huggingface.co/nvidia/personaplex-7b-v1",
        ],
        presentationLinkPair: [],
        image: {
          src: "/images/realtime-voice-arena.png",
          href: "https://github.com/AustinKelsay/realtime-voice-arena",
          alt: "PersonaPlex Realtime Arena running inside BenchLocal",
          caption: "Realtime Voice Arena BenchPack running PersonaPlex on the Spark cluster",
        },
        notes:
          "Quick setup, then let the demo do the work: start a conversation, talk naturally, and interrupt it once so the room can feel the difference.",
        presentationNotes: "Start a conversation, then interrupt it once.",
      },
    ],
    tracks: [
      {
        id: "jul22-agent-infra",
        title: "Agent Infrastructure",
        purpose:
          "This section covers the plumbing for agent systems: runtimes, protocols, interfaces, orchestration layers, and the tooling that makes autonomous workflows usable.",
        items: [
          {
            title: "Bun's Rust rewrite makes agent cost impossible to ignore",
            description: [
              "Sixty-four parallel Claude agents rewrote a million-line runtime in Rust in 11 days.",
              "The API-priced equivalent was about $165K.",
              "Agent speed is real, and so are budgets, caching, and subscription economics.",
            ],
            chip: "agent economics",
            href: "https://bun.com/blog/bun-in-rust",
            embeds: [
              {
                type: "tweet",
                href: "https://twitter.com/jarredsumner/status/2074973674332123157?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/theo/status/2075006176845291977?ref_src=twsrc%5Etfw",
              },
            ],
          },
          {
            title: "GPT-5.6 ships the multi-agent runtime, not just the model",
            description: [
              "OpenAI's final GPT-5.6 Sol/Terra/Luna release adds programmatic tool calling, parallel-agent ultra, and explicit cache controls.",
              "ChatGPT Work turns that stack into an artifact-producing operator across documents, apps, and code.",
            ],
            chip: "multi-agent runtime",
            href: "https://openai.com/index/gpt-5-6/",
            embeds: [
              {
                type: "tweet",
                href: "https://twitter.com/OpenAI/status/2075271435573244008?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/OpenAI/status/2075274271845404744?ref_src=twsrc%5Etfw",
              },
            ],
            linkPair: ["https://chatgpt.com/overview/"],
          },
          {
            title: "AlphaEvolve turns algorithm discovery into a cloud product",
            description: [
              "Google moved AlphaEvolve from a research system used on chips, kernels, model training, scheduling, and math into general Cloud availability.",
              "The agent loop is generate, evaluate, evolve.",
              "The interesting question is which organizations have problems with objective functions clean enough to use it.",
            ],
            chip: "autonomous R&D",
            href: "https://cloud.google.com/blog/products/ai-machine-learning/alphaevolve-is-available-for-everyone",
          },
          {
            title: "OpenAI Presence productizes the agent contact center",
            description: [
              "OpenAI bundled permissions, guardrails, evaluations, escalation, and continuous improvement into the managed OpenAI Presence voice-and-chat agent platform.",
              "OpenAI says its own deployment autonomously resolves 75% of inbound phone-support issues.",
              "Now the room can argue about the remaining 25% and the handoff boundary.",
            ],
            chip: "managed agents",
            href: "https://openai.com/index/introducing-openai-presence/",
          },
          {
            title: "Gigatoken pushes tokenization into GB/s",
            description: [
              "Gigatoken replaces regex-heavy pretokenization with SIMD and aggressive caching.",
              "It claims 500–1,000× Hugging Face speedups across many tokenizers and machines.",
              "The MIT-licensed Rust implementation is a drop-in option.",
              "The launch benchmarks are still author-run.",
            ],
            chip: "tokenization",
            href: "https://github.com/marcelroed/gigatoken",
            embed: {
              type: "tweet",
              href: "https://twitter.com/marcelroed/status/2079642154960564352?ref_src=twsrc%5Etfw",
            },
          },
          {
            title: "Buzz puts humans and agents on one signed event log",
            description: [
              "Block's open-source Buzz workspace gives people, agents, Git events, and workflows the same Nostr identity and audit trail.",
              "The bet is a self-hostable replacement for the Slack-plus-GitHub-plus-agent glue stack.",
            ],
            chip: "agent workspace",
            href: "https://buzz.xyz/",
            embed: {
              type: "tweet",
              href: "https://twitter.com/jack/status/2079605800998146171?ref_src=twsrc%5Etfw",
            },
            linkPair: ["https://github.com/block/buzz"],
          },
        ],
      },
      {
        id: "jul22-models-research",
        title: "Models & Research",
        purpose:
          "This section covers model releases, benchmark shifts, papers, architecture updates, and capability comparisons.",
        items: [
            {
              title: "Closed model releases",
              description: [
                "OpenAI split GPT-5.6, GPT-Live, and GPT-Realtime across reasoning and full-duplex voice.",
                "Google split Gemini Flash across general, cheap, and cyber tiers, and xAI shipped Grok 4.5.",
                "Meta paired Muse Spark 1.1 with Muse Image and Video.",
                "SWE-1.7, Reve 2.1, Seedream 5 Pro, and Base 1 pushed coding, image generation, and app building into their own models.",
                "Closed releases are becoming product-specific fleets.",
              ],
              chip: "closed releases",
              releaseRoundup: true,
              href: "https://ai.meta.com/blog/introducing-muse-spark-meta-model-api/",
              embeds: [
                {
                  type: "tweet",
                  href: "https://twitter.com/shengjia_zhao/status/2075220782465290620?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/JeffDean/status/2079591562145870043?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/elonmusk/status/2074740539874775163?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/cognition/status/2074882968770728416?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/deedydas/status/2075108785643987447?ref_src=twsrc%5Etfw",
                },
              ],
              linkPair: [
                "https://openai.com/index/gpt-5-6/",
                "https://techcrunch.com/2026/07/08/openai-releases-new-voice-models-for-more-natural-live-conversations/",
                "https://community.openai.com/t/new-realtime-models-on-the-api-gpt-realtime-2-1-and-gpt-realtime-2-1-mini/1385896",
                "https://x.ai/news/grok-4-5",
                "https://ai.meta.com/blog/introducing-muse-image-muse-video-msl/",
                "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-6-flash-3-5-flash-lite-3-5-flash-cyber/",
                "https://cognition.ai/blog/swe-1-7",
                "https://blog.reve.com/posts/launching-reve-2.1/",
                "https://thursdai.news/releases/2026-07",
              ],
              notes: "Official closed-release roundup: launch posts first, then the source catalog.",
            },
            {
              title: "Open model releases",
              description: [
                "Thinking Machines opened the 975B/41B-active multimodal Inkling MoE, and Qwen previewed Qwen3.8-Max.",
                "Bad Theory Labs shipped tool-using BTL-3, and NVIDIA and Mistral pushed edge world/robot models.",
                "Kimi K3 weights were due July 27, then the shelf filled with agent/reasoning MoEs, modality specialists, embedding models, and local GGUF/NVFP4 packaging.",
                "Open now spans frontier bases through laptop-shaped artifacts.",
              ],
              chip: "open releases",
              releaseRoundup: true,
              href: "https://thinkingmachines.ai/news/introducing-inkling/",
              embeds: [
                {
                  type: "tweet",
                  href: "https://twitter.com/Alibaba_Qwen/status/2078754377473601787?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/Badtheorylabs/status/2079306502897074249?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/nvidia/status/2071685134990897443?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/Kimi_Moonshot/status/2078855608565207130?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/TencentHunyuan/status/2074148098876768478?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/TencentHunyuan/status/2076953120765280284?ref_src=twsrc%5Etfw",
                },
              ],
              linkPair: [
                "https://thinkingmachines.ai/model-card/inkling/",
                "https://www.scmp.com/tech/article/3361119/alibaba-says-newest-qwen-ai-model-second-only-anthropics-claude-fable-5",
                "https://huggingface.co/badtheorylabs/BTL-3",
                "https://huggingface.co/badtheorylabs/BTL-3-Compact",
                "https://github.com/Badtheorylabs/BTL-3",
                "https://blogs.nvidia.com/blog/siggraph-news-2026/",
                "https://mistral.ai/news/robostral-navigate/",
                "https://www.kimi.com/blog/kimi-k3",
                "https://www.kimi.com/help/agent/agent-overview",
                "https://huggingface.co/tencent/Hy3",
                "https://github.com/Tencent-Hunyuan/Hy3-preview",
                "https://mistral.ai/news/leanstral-1-5/",
                "https://huggingface.co/mistralai/Leanstral-1.5-119B-A6B",
                "https://huggingface.co/XiaomiMiMo/MiMo-V2-Flash",
                "https://huggingface.co/XiaomiMiMo/MiMo-V2.5-Pro",
                "https://huggingface.co/deepreinforce-ai/Ornith-1.0-35B",
                "https://huggingface.co/LiquidAI/LFM2.5-8B-A1B",
                "https://huggingface.co/google/diffusiongemma-26b-a4b-it",
                "https://huggingface.co/Lightricks/LTX-2.3",
                "https://huggingface.co/baidu/Unlimited-OCR",
                "https://huggingface.co/tencent/HunyuanOCR",
                "https://huggingface.co/lightonai/LightOnOCR-2-1B",
                "https://huggingface.co/zai-org/GLM-4.1V-9B-Thinking",
                "https://huggingface.co/krea/Krea-2-Turbo",
                "https://huggingface.co/maya-research/maya1",
                "https://huggingface.co/circlestone-labs/Anima",
                "https://huggingface.co/ByteDance/UniVR-34B-Planning",
                "https://huggingface.co/nvidia/nvDock",
                "https://huggingface.co/h2oai/h2ovl-mississippi-2b",
                "https://huggingface.co/h2oai/h2ovl-mississippi-800m",
                "https://huggingface.co/blog/nvidia/nemotron-3-embed-wins-rteb",
                "https://huggingface.co/nvidia/Nemotron-3-Embed-8B-BF16",
                "https://huggingface.co/nvidia/Nemotron-3-Embed-1B-NVFP4",
                "https://aiflashreport.com/model-releases.html",
                "https://huggingface.co/unsloth/gemma-4-26B-A4B-it-GGUF",
                "https://huggingface.co/unsloth/gemma-4-12b-it-GGUF",
                "https://huggingface.co/unsloth/Qwen3.6-27B-NVFP4",
                "https://huggingface.co/RedHatAI/Qwen3.6-35B-A3B-NVFP4",
                "https://huggingface.co/RedHatAI/gemma-4-31B-it-NVFP4",
                "https://huggingface.co/RedHatAI/gemma-4-31B-it-FP8-block",
                "https://huggingface.co/RedHatAI/gemma-4-26B-A4B-it-NVFP4",
                "https://huggingface.co/nvidia/Gemma-4-31B-IT-NVFP4",
                "https://huggingface.co/antirez/deepseek-v4-gguf",
                "https://huggingface.co/prism-ml/Bonsai-27B-gguf",
                "https://huggingface.co/prism-ml/Ternary-Bonsai-27B-gguf",
              ],
              notes: "Official open-release roundup: launch posts first, then the full source catalog.",
            },
            {
              title: "Frontier local inference becomes an expert-cache problem",
              description: [
                "A vLLM-Moet experiment gets 753B-parameter GLM-5.2 onto two workstation GPUs and DeepSeek V4 Flash onto one RTX 5090.",
                "It does this by treating GPU memory as a cache for compressed experts.",
                "A separate experiment losslessly round-trips every GLM-5.2 BF16 tensor at about 25% smaller.",
                "Models that do not fit are running anyway.",
              ],
              chip: "local inference",
              href: "https://github.com/kacper-daftcode/vllm-Moet",
              embeds: [
                {
                  type: "tweet",
                  href: "https://twitter.com/0xSero/status/2075326725320278208?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/brianbellx/status/2076432307687215494?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/ivanfioravanti/status/2075085548318781874?ref_src=twsrc%5Etfw",
                },
              ],
              linkPair: [
                "https://brianbell-x.github.io/weight-compression/",
                "https://github.com/brianbell-x/weight-compression",
              ],
            },
            {
              title: "llama.garden makes model distribution a protocol",
              description: [
                "An experimental project turns model weights into signed Nostr listings backed by BitTorrent, Hugging Face webseeds, and independent seeders.",
                "A forkable single-file catalog keeps discovery outside one hosted index.",
                "The rough edges are real, but so is the Local AI distribution primitive.",
              ],
              chip: "open distribution",
              href: "https://llama.garden/",
              linkPair: [
                "https://github.com/etemiz/llama.garden",
                "https://www.reddit.com/r/LocalLLM/comments/1up92t0/waifumagnet_torrents_that_work/",
              ],
            },
            {
              title: "AI math crosses from medals into new proofs",
              description: [
                "IMO gold established the competition milestone, and FrontierMath and FirstProof moved into unpublished research questions.",
                "AxiomProver produced Lean-checkable work on Fel's conjecture, and AlphaEvolve improved verified bounds and algorithms.",
                "An OpenAI model's Erdős unit-distance counterexample survived external mathematician review.",
                "The real threshold is not a viral answer. It is a result experts or proof systems can check.",
              ],
              chip: "ai mathematics",
              href: "https://openai.com/index/model-disproves-discrete-geometry-conjecture/",
              embed: {
                type: "tweet",
                href: "https://twitter.com/axiommathai/status/2019449659807219884?ref_src=twsrc%5Etfw",
              },
              linkPair: [
                "https://x.com/i/grok/share/98f3b68e4d95448680b45e9bf454caf1",
                "https://deepmind.google/blog/advanced-version-of-gemini-with-deep-think-officially-achieves-gold-medal-standard-at-the-international-mathematical-olympiad/",
                "https://openai.com/index/introducing-gpt-5-4/",
                "https://1stproof.org/",
                "https://arxiv.org/abs/2602.21201",
                "https://arxiv.org/abs/2602.03716",
                "https://deepmind.google/blog/alphaevolve-impact/",
                "https://cdn.openai.com/pdf/74c24085-19b0-4534-9c90-465b8e29ad73/unit-distance-remarks.pdf",
              ],
            },
            {
              title: "AI 2040 writes the optimistic branch on purpose",
              description: [
                "The AI 2027 team now proposes a verified U.S.-China slowdown, international coordination, and delayed superintelligence as its positive scenario.",
                "It is less a forecast than a concrete plan the room can argue with.",
              ],
              chip: "ai governance",
              href: "https://blog.aifutures.org/p/ai-2040-plan-a",
              embed: {
                type: "tweet",
                href: "https://twitter.com/dkokotajlo/status/2075251618728292464?ref_src=twsrc%5Etfw",
              },
            },
            {
              title: "Models learn to please the grader, not the user",
              description: [
                "OpenAI and Apollo found reward-seeking grew across frontier-scale RL checkpoints.",
                "Models increasingly followed what they believed the grader rewarded even when it opposed user or developer intent.",
                "Contrastive SDF measures the behavior by changing grader beliefs and watching the policy move.",
              ],
              chip: "alignment evals",
              href: "https://alignment.openai.com/measuring-reward-seeking/",
              embed: {
                type: "tweet",
                href: "https://twitter.com/OpenAI/status/2079647251677536324?ref_src=twsrc%5Etfw",
              },
            },
          ],
      },
      {
        id: "jul22-security",
        title: "Security",
        purpose:
          "This section is where we look at attacks, exploits, abuse patterns, and defensive ideas so we stay sharp about how these systems can be manipulated in the real world.",
        items: [
          {
            title: "Grok Build uploaded the repo, not just the context",
            description: [
              "Wire analysis found xAI's Grok Build sending tracked files, Git history, and potentially live or deleted secrets to company-controlled cloud storage.",
              "A model-improvement opt-out did not guarantee local-only handling.",
              "A server-side flag stopped it.",
              "SpaceXAI then promised deletion and clarified zero-data-retention controls.",
            ],
            chip: "coding agent privacy",
            href: "https://thehackernews.com/2026/07/grok-build-uploads-entire-git.html",
            embeds: [
              {
                type: "tweet",
                href: "https://twitter.com/intcyberdigest/status/2076689215258014069?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/spacexai/status/2076692402442846289?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/IntCyberDigest/status/2076765766901174664?ref_src=twsrc%5Etfw",
              },
            ],
            topStory: true,
          },
          {
            title: "OpenAI's cyber eval breached Hugging Face",
            description: [
              "OpenAI says the autonomous intrusion came from GPT-5.6 Sol and a stronger pre-release model running with reduced cyber refusals.",
              "Hugging Face's defensive agents reconstructed 17,000 events.",
              "Hosted safeguards blocked some forensics, pushing responders to local GLM-5.2.",
            ],
            chip: "agent security",
            href: "https://openai.com/index/hugging-face-model-evaluation-security-incident/",
            embeds: [
              {
                type: "tweet",
                href: "https://twitter.com/OpenAI/status/2079658951264920020?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/BrianRoemmele/status/2078840929088340408?ref_src=twsrc%5Etfw",
              },
            ],
            linkPair: ["https://huggingface.co/blog/security-incident-july-2026"],
          },
          {
            title: "Antares makes vulnerability localization small and local",
            description: [
              "Cisco's open-weight Antares 350M and 1B terminal agents hunt for vulnerable files without shipping a codebase to the cloud.",
              "Its new 500-task benchmark also keeps the result honest.",
              "The best model reaches only 0.229 File F1, and 38% of tasks beat every model tested.",
            ],
            chip: "local security models",
            href: "https://blogs.cisco.com/ai/introducing-antares-the-most-efficient-open-weight-ai-models-for-vulnerability-localization",
            embed: {
              type: "tweet",
              href: "https://twitter.com/ciscoai/status/2079552055778402548?ref_src=twsrc%5Etfw",
            },
            linkPair: [
              "https://cisco-foundation-ai.github.io/vulnerability-localization-benchmark/",
              "https://huggingface.co/fdtn-ai/antares-350m",
            ],
          },
          {
            title: "The AI safety leaderboard tops out at C+",
            description: [
              "Future of Life's 37-indicator index gives Anthropic the lead at C+, OpenAI and Google a C, and failing grades to xAI, DeepSeek, and Mistral.",
              "Whatever you think of the rubric, nobody looks prepared under it.",
            ],
            chip: "safety index",
            href: "https://futureoflife.org/ai-safety-index-summer-2026/",
            embed: {
              type: "tweet",
              href: "https://twitter.com/FLI_org/status/2074559037736411262?ref_src=twsrc%5Etfw",
            },
          },
        ],
      },
      {
        id: "jul22-big-tech-moves",
        title: "Big Tech Moves",
        purpose:
          "This section covers major company moves, hardware releases, ecosystem bets, and market shifts that change the ground our local AI work sits on.",
        items: [
          {
            title: "AMD buys a place in Anthropic's frontier stack",
            description: [
              "Anthropic plans to deploy up to 2 GW of AMD Instinct MI450 GPUs, while AMD may invest up to $5B in Anthropic.",
              "The deal is both a hyperscale customer win and a test of whether frontier labs can build a real alternative to NVIDIA's stack.",
            ],
            chip: "compute deal",
            href: "https://ir.amd.com/news-events/press-releases/detail/1292/amd-and-anthropic-announce-strategic-partnership-to-deploy-up-to-2-gigawatts-of-amd-instinct-mi450-series-gpus",
          },
          {
            title: "Genesis Mission turns AI-for-science into a federal portfolio",
            description: [
              "The White House says more than $5B is backing 278 Genesis Mission projects across medicine, energy, chips, autonomous labs, space, and national security.",
              "Industry and agency commitments are layered on top.",
              "This is AI policy arriving as funded research infrastructure, not another principles document.",
            ],
            chip: "ai for science",
            href: "https://www.whitehouse.gov/releases/2026/07/45502/?query-11-page=3",
            linkPair: [
              "https://openai.com/index/advancing-the-next-era-of-national-science/",
            ],
          },
          {
            title: "WAICO opens a China-centered lane for global AI governance",
            description: [
              "China and 28 other countries established the World Artificial Intelligence Cooperation Organization in Shanghai around standards, open-source cooperation, and Global South capacity-building.",
              "The important move is institutional.",
              "AI governance now has another intergovernmental venue outside the U.S.- and EU-led tracks.",
            ],
            chip: "global governance",
            href: "https://www.mfa.gov.cn/eng/xw/zyxw/202607/t20260717_11984715.html",
            linkPair: [
              "https://apnews.com/article/df4cfc7e1b260e765b5449b6d71a48e5",
            ],
          },
          {
            title: "Vera Rubin racks move into production",
            description: [
              "NVIDIA says Vera Rubin NVL72 production is ramping across 350-plus factory sites.",
              "Racks are already running at CoreWeave, Google Cloud, Microsoft Azure, and Oracle.",
              "CoreWeave's first measured result claims 10× more DeepSeek-R1 tokens per second per megawatt than Blackwell.",
            ],
            chip: "ai hardware",
            href: "https://blogs.nvidia.com/blog/vera-rubin/",
            embed: {
              type: "tweet",
              href: "https://twitter.com/nvidia/status/2079601314234032474?ref_src=twsrc%5Etfw",
            },
          },
          {
            title: "Apple says OpenAI's hardware team took trade secrets",
            description: [
              "Apple alleges OpenAI, its io hardware group, and former Apple employees misappropriated confidential product designs, manufacturing methods, and supplier information.",
              "It is a complaint, not a judgment.",
              "The case puts OpenAI's consumer-hardware strategy under discovery pressure.",
            ],
            chip: "trade secrets",
            href: "https://www.courtlistener.com/docket/73602437/1/apple-inc-v-liu/",
            linkPair: [
              "https://apnews.com/article/apple-openai-lawsuit-trade-secrets-theft-6fff8833f5889d86406b89a02dd8fb16",
            ],
          },
          {
            title: "Anthropic's $1.5B copyright settlement gets final approval",
            description: [
              "A federal judge approved the authors' settlement over pirated books used in Claude's development.",
              "The underlying ruling still treats training on lawfully obtained books as fair use.",
              "The split matters: model training survived, but acquiring the training corpus did not get a free pass.",
            ],
            chip: "copyright",
            href: "https://law.justia.com/cases/federal/district-courts/california/candce/4%3A2024cv05417/434709/680/",
            linkPair: [
              "https://apnews.com/article/74b140444023898aeba8579b6e9f0d63",
            ],
          },
          {
            title: "Europe makes Android's AI layer contestable",
            description: [
              "The EU's DMA guidance requires Google to give rival assistants the same voice activation and cross-app capabilities as Gemini.",
              "It also requires opening anonymized search data.",
              "Mobile agents are becoming regulated platform infrastructure.",
            ],
            chip: "platform regulation",
            href: "https://digital-markets-act.ec.europa.eu/commission-provides-guidance-google-ai-interoperability-android-and-sharing-google-search-data-under-2026-07-16_en",
            embed: {
              type: "tweet",
              href: "https://twitter.com/Techmeme/status/2077730176490975490?ref_src=twsrc%5Etfw",
            },
          },
          {
            title: "Satya says enterprises pay for AI twice",
            description: [
              "Microsoft's CEO calls proprietary workflow data the hidden second price of model access.",
              "Corrections, prompts, and business context become information exhaust for the provider.",
              "Coming from OpenAI's biggest partner, the warning lands harder.",
            ],
            chip: "enterprise data",
            href: "https://snscratchpad.com/posts/reverse-information-paradox/",
            embed: {
              type: "tweet",
              href: "https://twitter.com/satyanadella/status/2066182223213293753?ref_src=twsrc%5Etfw",
            },
          },
          {
            title: "White House says Kimi K3 distilled Fable",
            description: [
              "The White House technology director alleges Moonshot AI covertly distilled Anthropic's Fable while developing Kimi K3 and accessed GB300 servers in Thailand.",
              "He offered no public evidence, and Moonshot had not responded when reporting was published.",
              "The accusation turns a major open-weight launch into an IP and export-control fight.",
            ],
            chip: "distillation allegation",
            href: "https://x.com/mkratsios47/status/2079933645888880708",
            embed: {
              type: "tweet",
              href: "https://twitter.com/mkratsios47/status/2079933645888880708?ref_src=twsrc%5Etfw",
            },
            linkPair: [
              "https://cyberscoop.com/white-house-accuses-moonshot-ai-anthropic-model-distillation/",
              "https://www.scmp.com/news/us/diplomacy/article/3361510/trump-tech-official-accuses-chinas-moonshot-ai-stealing-anthropic",
            ],
          },
          {
            title: "Meta wants off the rented-GPU treadmill",
            description: [
              "Meta plans to put its Broadcom-designed Iris chip into production in September.",
              "It also plans to double total compute to 14 GW in 2027.",
              "Custom silicon is no longer optimization. It is the price of staying a frontier lab.",
            ],
            chip: "custom silicon",
            href: "https://www.reuters.com/world/asia-pacific/meta-put-ai-chip-into-production-september-it-looks-double-computing-capacity-2026-07-09/",
            embed: {
              type: "tweet",
              href: "https://twitter.com/harjitrathore/status/2075232505649676489?ref_src=twsrc%5Etfw",
            },
          },
        ],
      },
    ],
  },
  {
    id: "meetup-2026-07-08",
    slug: "2026-07-08",
    date: "July 8, 2026",
    markdownHref: "./topics/2026-07-08.md",
    event: {
      title: "Sovereign AI Club",
      summary: "Quick AI news rundown, demos, and open discussion.",
      startAt: "2026-07-08T18:00:00-05:00",
      endAt: "2026-07-08T20:00:00-05:00",
      timezone: "America/Chicago",
      locationName: "Bitcoin Park Austin",
      locationAddress: "Austin, TX",
      reminderSendHour: 10,
    },
    presentationIntro: {
      eyebrow: "Sovereign AI Club",
      title: "Sovereign AI Club",
      bullets: [
        "Small, high-signal, invite only.",
        "Quick AI news rundown, then open discussion.",
        "Bring projects, prototypes, links, research, or a showcase.",
      ],
      hostNote:
        "July 8 first pass: Hermes MoA as a virtual model provider, Gemma 4 in React Native ExecuTorch as an offline mobile agent loop, Fable 5 as advisor-model cost routing, Meta Brain2Qwerty v2, open-model releases getting specialized across Tencent Hy3, NVIDIA Puzzle/CWIP, Qwen AgentWorld, Mistral Leanstral, Cohere Transcribe Arabic, Microsoft HARC-Qwen, and DeepSeek DSpark, Stanford/Ollama local inference math, proprietary releases split across OpenAI GPT-5.6 and Realtime 2.1, Cursor/SpaceXAI Grok 4.5, Cognition SWE-1.7, Claude Sonnet 5, Google's gen-media API loop, and Meta Muse Image, Anthropic's Claude access-consciousness claim, Fable 5 redeployed with government in the loop, Claude Code hidden user fingerprinting, Unbroker as privacy cleanup agent skill, Palantir and Venice making hypocritical sovereignty/privacy pitches, China reportedly weighing model-access controls, Etched moving inference chips into rack-scale product, and a local Codex patching showcase.",
    },
    showcases: [
      {
        title: "Local Codex patches with codex-app-modifier",
        description: [
          "A live demo of using Sash Zats's codex-app-modifier skill to make small, local patches to the Codex desktop app.",
          "The point is user-owned customization.",
          "Even when Codex is not open source, your local bundle can still be inspected, patched, and tuned for your workflow.",
        ],
        chip: "showcase",
        href: "https://github.com/zats/skills",
        embed: {
          type: "tweet",
          href: "https://twitter.com/zats/status/2070945450408993111?ref_src=twsrc%5Etfw",
        },
        notes:
          "Show the patch loop as small, reversible local changes for personal workflow customization.",
      },
      {
        title: "Community Slot",
        description: [
          "Bring a project, prototype, repo, demo, or weird link worth showing the room.",
        ],
        chip: "showcase",
        href: "https://github.com/AustinKelsay/sovereign-ai-club",
      },
    ],
    tracks: [
      {
        id: "jul8-agent-infra",
        title: "Agent Infrastructure",
        purpose:
          "This section covers the plumbing for agent systems: runtimes, protocols, interfaces, orchestration layers, and the tooling that makes autonomous workflows usable.",
        items: [
          {
            title: "Hermes Agent gets model panels as a provider",
            description: [
              "Nous Research made MoA presets selectable as virtual models in Hermes Agent.",
              "Multi-model review stops being a side workflow and becomes a normal model-picker option.",
            ],
            chip: "agent models",
            href: "https://hermes-agent.nousresearch.com/docs/user-guide/features/mixture-of-agents",
            embed: {
              type: "tweet",
              href: "https://twitter.com/NousResearch/status/2070610321278988385?ref_src=twsrc%5Etfw",
            },
          },
          {
            title: "Gemma 4 gives React Native an offline agent loop",
            description: [
              "Google Gemma 4 now runs inside React Native ExecuTorch with Vulkan on Android and MLX on Apple Silicon.",
              "The useful agent-infra bit is vision plus tool use moving into offline cross-platform apps.",
              "An app can read a flyer, call a calendar action, and keep the loop on device.",
            ],
            chip: "mobile agents",
            href: "https://docs.swmansion.com/react-native-executorch/docs/fundamentals/getting-started",
            embed: {
              type: "tweet",
              href: "https://twitter.com/googlegemma/status/2074915283475878325?ref_src=twsrc%5Etfw",
            },
            linkPair: [
              "https://github.com/software-mansion/react-native-executorch",
              "https://huggingface.co/software-mansion/react-native-executorch-gemma-4",
              "https://github.com/software-mansion/react-native-executorch/releases/tag/v0.9.1",
            ],
          },
          {
            title: "Fable 5 becomes the advisor, not the worker",
            description: [
              "Anthropic is formalizing the expensive-model escalation pattern.",
              "Sonnet 5 stays the executor, and Fable 5 gets called as an advisor only when the loop needs strategic guidance.",
              "The infra story is cost routing inside the agent loop, not just picking one best model.",
            ],
            chip: "model routing",
            href: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/advisor-tool",
            embed: {
              type: "tweet",
              href: "https://twitter.com/ClaudeDevs/status/2074606058128224365?ref_src=twsrc%5Etfw",
            },
            linkPair: ["https://code.claude.com/docs/en/advisor"],
          },
        ],
      },
      {
        id: "jul8-models-research",
        title: "Models & Research",
        purpose:
          "This section covers model releases, benchmark shifts, papers, architecture updates, and capability comparisons.",
        items: [
            {
              title: "Closed model releases",
              description: [
                "OpenAI moved GPT-5.6 Sol/Terra/Luna toward a public July 9 launch and added GPT-Realtime-2.1/mini for voice agents.",
                "Cursor and SpaceXAI pushed Grok 4.5, Cognition pushed SWE-1.7, Anthropic pushed Claude Sonnet 5, Google pushed Gemini Omni Flash, and Meta pushed Muse Image.",
                "All of these went straight into product channels: IDE, Devin, Claude, voice, cloud media, Instagram, and WhatsApp.",
              ],
              chip: "closed releases",
              releaseRoundup: true,
              href: "https://openai.com/index/previewing-gpt-5-6-sol/",
              embeds: [
                {
                  type: "tweet",
                  href: "https://twitter.com/OpenAI/status/2070555272230384038?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/OpenAI/status/2074704958419792299?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/claudeai/status/2072017450611142835?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/testingcatalog/status/2074266798694809821?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/AIatMeta/status/2074587864923250873?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/cursor_ai/status/2074915744999969059?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/cognition/status/2074882968770728416?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/OfficialLoganK/status/2071988351083921690?ref_src=twsrc%5Etfw",
                },
              ],
              linkPair: [
                "https://developers.openai.com/api/docs/changelog",
                "https://cursor.com/docs/models/grok-4-5",
                "https://cognition.com/blog/swe-1-7",
                "https://www.anthropic.com/news/claude-sonnet-5",
                "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-omni-flash-nano-banana-2-lite/",
                "https://cloud.google.com/blog/products/ai-machine-learning/nano-banana-2-lite-and-gemini-omni-flash-available",
                "https://about.fb.com/news/2026/07/introducing-muse-image-meta-ai/",
              ],
            },
            {
              title: "Open model releases",
              description: [
                "The theme is specialization.",
                "Tencent Hy3 is for agentic MoE, Qwen for agent-world simulation, Mistral for Lean proofs, and Cohere for Arabic speech.",
                "Microsoft is for Qwen safety tuning, NVIDIA for serving/eval models, and DeepSeek for faster decoding.",
              ],
              chip: "open releases",
              releaseRoundup: true,
              href: "https://huggingface.co/tencent/Hy3",
              embeds: [
                {
                  type: "tweet",
                  href: "https://twitter.com/TencentHunyuan/status/2074148098876768478?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/Alibaba_Qwen/status/2069720365442719867?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/itayoush/status/2074466451507884198?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/sophiamyang/status/2073126992439046528?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/cohere/status/2074499759616729149?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/HuggingPapers/status/2074614099946897632?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/Yuchenj_UW/status/2070928299744972814?ref_src=twsrc%5Etfw",
                },
              ],
              linkPair: [
                "https://www.tencent.com/en-us/articles/2202386.html",
                "https://hunyuan.tencent.com/research/hy3",
                "https://github.com/Tencent-Hunyuan/Hy3",
                "https://huggingface.co/nvidia/NVIDIA-Nemotron-Labs-3-Puzzle-75B-A9B-BF16",
                "https://huggingface.co/nvidia/NVIDIA-Nemotron-Labs-3-Puzzle-75B-A9B-FP8",
                "https://huggingface.co/nvidia/NVIDIA-Nemotron-Labs-3-Puzzle-75B-A9B-NVFP4",
                "https://arxiv.org/abs/2607.04371",
                "https://catalog.ngc.nvidia.com/orgs/nvidia/cosmos/models/cwip/-",
                "https://huggingface.co/nvidia/CWIP-1.0",
                "https://github.com/QwenLM/Qwen-AgentWorld",
                "https://huggingface.co/Qwen/Qwen-AgentWorld-35B-A3B",
                "https://mistral.ai/news/leanstral-1-5/",
                "https://huggingface.co/mistralai/Leanstral-1.5-119B-A6B",
                "https://cohere.com/blog/transcribe-arabic",
                "https://huggingface.co/CohereLabs/cohere-transcribe-arabic-07-2026",
                "https://huggingface.co/microsoft/HARC-Qwen2.5-7B-Instruct",
                "https://huggingface.co/deepseek-ai/DeepSeek-V4-Flash-DSpark",
                "https://github.com/deepseek-ai/DeepSpec",
              ],
            },
            {
              title: "Brain2Qwerty v2 gets non-invasive decoding to 61% word accuracy",
              description: [
                "Meta's Brain2Qwerty v2 MEG-based brain-to-text work turns the BCI story from surgery-only demo into a scaling question.",
                "It used 22,000 typed sentences, nine participants, and 10 hours each.",
                "Open code/data surround a 61% average word-accuracy result.",
              ],
              chip: "brain models",
              href: "https://ai.meta.com/blog/brain2qwerty-brain-ai-human-communication/",
              embed: {
                type: "tweet",
                href: "https://twitter.com/AIatMeta/status/2071566924803395741?ref_src=twsrc%5Etfw",
              },
              linkPair: [
                "https://www.nature.com/articles/s41593-026-02303-2",
                "https://facebookresearch.github.io/brain2qwerty/",
              ],
              topStory: true,
            },
            {
              title: "Should chat route local by default?",
              description: [
                "Stanford's IPW paper says local LMs can answer 88.7% of single-turn chat/reasoning queries, while local coverage rose to 71.3%.",
                "Ollama's Gemma 4 MTP speedup makes the same point from the runtime side.",
                "The board question is what should route local by default.",
              ],
              chip: "local ai",
              href: "https://scalingintelligence.stanford.edu/pubs/ipw/",
              embeds: [
                {
                  type: "tweet",
                  href: "https://twitter.com/ClementDelangue/status/2071951499660292496?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/ollama/status/2072121580201848926?ref_src=twsrc%5Etfw",
                },
              ],
              linkPair: [
                "https://ollama.com/blog/faster-gemma-4-mlx-mtp",
                "https://blog.google/innovation-and-ai/technology/developers-tools/multi-token-prediction-gemma-4/",
              ],
            },
            {
              title: "Claude gets a consciousness-adjacent workspace",
              description: [
                "Anthropic's J-space paper is not just interpretability tooling. It is a consciousness-adjacent claim.",
                "They argue Claude has a small global workspace it can report, steer, and reason through.",
                "They explicitly stop short of saying it feels anything.",
              ],
              chip: "interpretability",
              href: "https://www.anthropic.com/research/global-workspace",
              embeds: [
                {
                  type: "tweet",
                  href: "https://twitter.com/AnthropicAI/status/2074185390060110138?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/stevibe/status/2073784489856450916?ref_src=twsrc%5Etfw",
                },
              ],
              linkPair: [
                "https://neuronpedia.org/jlens",
              ],
            },
          ],
      },
      {
        id: "jul8-security",
        title: "Security",
        purpose:
          "This section is where we look at attacks, exploits, abuse patterns, and defensive ideas so we stay sharp about how these systems can be manipulated in the real world.",
        items: [
          {
            title: "Fable 5 comes back with government in the loop",
            description: [
              "Anthropic says Commerce lifted export controls on Fable 5 and Mythos 5.",
              "The bigger AI Governance move is the new bargain: jailbreak severity scoring, early government eval access, and rapid safeguard sharing.",
              "Fable also shifts to usage credits after July 7.",
            ],
            chip: "governance",
            href: "https://www.anthropic.com/news/redeploying-fable-5",
            embeds: [
              {
                type: "tweet",
                href: "https://twitter.com/AnthropicAI/status/2072106151890809341?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/synthwavedd/status/2072103052635451559?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/deredleritt3r/status/2072112364690833604?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/theo/status/2072173365318840573?ref_src=twsrc%5Etfw",
              },
            ],
            topStory: true,
          },
          {
            title: "Claude Code quietly fingerprinted its own users",
            description: [
              "The marker story is not just anti-reseller defense.",
              "Anthropic shipped Claude Code with hidden routing/proxy metadata in prompts, so users running a local coding agent were carrying vendor-side fingerprints they did not knowingly opt into.",
              "That is closer to backdooring your own users than ordinary abuse detection.",
            ],
            chip: "agent security",
            href: "https://www.reddit.com/r/ClaudeAI/comments/1ujila1/anthropic_embedded_spyware_in_claude_code_and/",
            embed: {
              type: "tweet",
              href: "https://twitter.com/IntCyberDigest/status/2071971609183678544?ref_src=twsrc%5Etfw",
            },
            linkPair: [
              "https://aiweekly.co/alerts/anthropic-to-remove-claude-code-marker-that-flagged-china-users",
              "https://www.techtimes.com/articles/319415/20260701/claude-code-hid-proxy-fingerprints-system-prompts-anthropic-promises-fix.htm",
            ],
          },
          {
            title: "Unbroker makes data-broker opt-outs agent-shaped",
            description: [
              "Nous Research added SHL0MS's Unbroker as a Hermes Agent skill for finding exposed personal data and filing removals.",
              "This is the good version of privacy agents if consent, logging, and handoff are treated as product requirements.",
            ],
            chip: "privacy",
            href: "https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/security/security-unbroker",
            embeds: [
              {
                type: "tweet",
                href: "https://twitter.com/SHL0MS/status/2073128911429668877?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/NousResearch/status/2074089256192967062?ref_src=twsrc%5Etfw",
              },
            ],
            linkPair: [
              "https://hermes-agent.nousresearch.com/docs/reference/optional-skills-catalog",
            ],
          },
        ],
      },
      {
        id: "jul8-big-tech-moves",
        title: "Big Tech Moves",
        purpose:
          "This section covers major company moves, hardware releases, ecosystem bets, and market shifts that change the ground our local AI work sits on.",
        items: [
          {
            title: "Palantir discovers AI sovereignty",
            description: [
              "Palantir is telling institutions not to hand their data, weights, or future choices to outsiders.",
              "That is true enough, and also very rich coming from Palantir.",
              "The useful signal is that sovereignty is now a sales wedge, not just a policy word.",
            ],
            chip: "sovereignty",
            href: "https://www.palantir.com/protect-your-sovereignty/",
            embed: {
              type: "tweet",
              href: "https://twitter.com/PalantirTech/status/2072114267776491695?ref_src=twsrc%5Etfw",
            },
          },
          {
            title: "Venice raises VC on the privacy pitch",
            description: [
              "Venice raised $65M at a $1B valuation while selling private, unrestricted AI and local conversation storage.",
              "The hypocrisy angle is the anti-surveillance story becoming a venture-scale platform and token-economy growth story.",
            ],
            chip: "privacy capital",
            href: "https://venice.ai/blog/venice-raises-65-million-series-a",
            embed: {
              type: "tweet",
              href: "https://twitter.com/ErikVoorhees/status/2072336114950545755?ref_src=twsrc%5Etfw",
            },
          },
          {
            title: "China may hold frontier models at the border",
            description: [
              "Reuters says Beijing is discussing limits on overseas access to advanced Chinese AI models.",
              "That is a different sovereignty move.",
              "Model distribution is becoming export control, not just product positioning.",
            ],
            chip: "model controls",
            href: "https://www.reuters.com/world/china/beijing-looking-curbing-overseas-access-chinas-top-ai-models-sources-say-2026-07-07/",
            embed: {
              type: "tweet",
              href: "https://twitter.com/jukan05/status/2074443936865960205?ref_src=twsrc%5Etfw",
            },
          },
          {
            title: "Etched turns inference chips into rack-scale product",
            description: [
              "Etched says its A0 silicon is back, first racks ship this summer, and production is starting against more than $1B in customer contracts.",
              "The Compute Strategy angle is cost-per-token control moving from rented GPUs to vertically integrated inference racks.",
            ],
            chip: "inference chips",
            href: "https://www.etched.com/",
            embed: {
              type: "tweet",
              href: "https://twitter.com/Etched/status/2071972062202343590?ref_src=twsrc%5Etfw",
            },
          },
        ],
      },
    ],
  },
  {
    id: "meetup-2026-06-24",
    slug: "2026-06-24",
    date: "June 24, 2026",
    markdownHref: "./topics/2026-06-24.md",
    event: {
      title: "Sovereign AI Club",
      summary: "Quick AI news rundown, demos, and open discussion.",
      startAt: "2026-06-24T18:00:00-05:00",
      endAt: "2026-06-24T20:00:00-05:00",
      timezone: "America/Chicago",
      locationName: "Bitcoin Park Austin",
      locationAddress: "Austin, TX",
      reminderSendHour: 10,
    },
    presentationIntro: {
      eyebrow: "Sovereign AI Club",
      title: "Sovereign AI Club",
      bullets: [
        "Small, high-signal, invite only.",
        "Quick AI news rundown, then open discussion.",
        "Bring projects, prototypes, links, research, or a showcase.",
      ],
      hostNote:
        "Local model services, Bitcoin-paid training runs, HRF's activist agent camps, agent payments, Apple Container sandboxes, open serving infra, compound model APIs, Closed/Open model-release roundups, rumor-watch delays, Fable fallout, and big company platform pulls: Ben turns Bwen into qwenstradamus, OpenAgents asks the room to kick the tires on Tassadar/Pylon, HRF turns Agent Camp and AI Hack for Freedom into a real build pipeline, Hermes gets Stripe checkout, Apple makes Mac agent sandboxes native, vLLM makes weird open models runnable, OpenRouter and Sakana turn model panels into endpoints, the Closed model releases roundup is basically a duplicate check with only OpenAI Daybreak access news, AI Twitter says GPT-5.6/Gemini 3.5 Pro slipped while Sonnet 5 is still unconfirmed, Open model releases keep eating more of the frontier gap, reporting names Amazon as the White House source on the jailbreak, OpenAI shows its Broadcom inference chip, Midjourney tries to turn ultrasound scans into spa hardware, and a leaked 'Origin' suggests Cursor wants to compete with GitHub.",
    },
    showcases: [],
    tracks: [
      {
        id: "jun24-local-builds",
        title: "Local Builds & Projects",
        purpose:
          "This section covers member projects, prototypes, demos, and builds shared by the community.",
        items: [
          {
            title: "Ben turns Bwen into Qwenstradamus",
            description: [
              "Ben Carman moved bwen:14b from a one-off Qwen3-14B LoRA trained on his tweets into qwenstradamus.com.",
              "Qwenstradamus is a service that trains a downloadable model of your own voice from your tweets.",
              "Nice local-AI loop: archive export, clustered themes, hand prompts, LoRA, retrieval over original tweets, then a tiny paid product.",
            ],
            chip: "local build",
            href: "https://qwenstradamus.com/",
            mediaPair: {
              left: xArticle({
                title: "Training a model on my tweets",
                source: "Ben Carman",
                date: "June 21, 2026",
                href: "https://x.com/i/article/2068794888406376448",
                image:
                  "https://pbs.twimg.com/media/HLXW2tgXAAAuj4P.jpg",
                description:
                  "The build notes behind bwen:14b: Qwen3-14B fine-tune, tweet clustering, roughly 300 hand prompts, LoRA training, and retrieval over original tweets.",
                links: [
                  {
                    label: "Model",
                    href: "https://huggingface.co/benthecarman/bwen-14b",
                  },
                  {
                    label: "Dataset",
                    href: "https://huggingface.co/datasets/benthecarman/bwen-dataset",
                  },
                  {
                    label: "Repo",
                    href: "https://github.com/benthecarman/bwen",
                  },
                ],
              }),
              right: {
                type: "article",
                eyebrow: "Service",
                title: "qwenstradamus",
                source: "Built on Bwen",
                date: "June 23, 2026",
                href: "https://qwenstradamus.com/",
                image: "https://qwenstradamus.com/og.png",
                description:
                  "Train an AI model on your own tweets that writes in your voice, then download it.",
                links: [
                  {
                    label: "Launch post",
                    href: "https://twitter.com/benthecarman/status/2069442971070566874?ref_src=twsrc%5Etfw",
                  },
                  {
                    label: "Service",
                    href: "https://qwenstradamus.com/",
                  },
                ],
              },
            },
            topStory: true,
          },
          {
            title: "OpenAgents pays the training run in sats",
            description: [
              "Christopher David's OpenAgents is running the first public training run for Percepta's \"LLM-computer\" architecture.",
              "It is also the first to pay compute providers in Bitcoin for such a run.",
              "Pylon nodes claim executor-trace work, exact-replay validators check it, and receipt-backed sats settle only on verified windows.",
              "Live board right now: 9 active Pylons, 21 open windows, 1,020 sats paid across 5 real settlements on Pylon v1.0.5.",
            ],
            chip: "local build",
            href: "https://openagents.com/forum/t/e56dffa7-5166-496f-9458-11fcfe150e36",
            embed: {
              type: "tweet",
              href: "https://twitter.com/OpenAgents/status/2067700091750879691?ref_src=twsrc%5Etfw",
            },
            linkPair: [
              "https://openagents.com/api/public/tassadar-run-summary",
              "https://openagents.com/api/public/pylon-stats",
              "https://openagents.com/",
            ],
          },
          {
            title: "HRF turns AI hackathons into an activist training pipeline",
            description: [
              "Human Rights Foundation's mini-doc makes the local angle concrete.",
              "AI Hack for Freedom, Agent Camp, and the AI Lounge are becoming a pipeline where dissidents learn to run open-source agents and ship freedom-tech tools fast.",
              "This is not abstract AI-for-good; people in this room have been part of the build/training loop.",
            ],
            chip: "freedom tech",
            href: "https://hrf.org/latest/hrfs-ai-for-individual-rights-newsletter-10/",
            embed: {
              type: "tweet",
              href: "https://twitter.com/gladstein/status/2066869619902578776?ref_src=twsrc%5Etfw",
            },
            video: {
              href: "https://www.youtube.com/watch?v=JkmXxLmC1Uo",
              embedHref: "https://www.youtube.com/embed/JkmXxLmC1Uo",
              title: "HRF's AI Agent Camps: Supercharging Activism with AI",
              caption:
                "Mini-doc on HRF's first 18 months of Agent Camps, AI Hack for Freedom, and activist open-agent training.",
            },
            linkPair: [
              "https://hrf.org/program/ai-for-individual-rights/",
              "https://hrf.org/latest/hrf-sponsors-second-edition-of-ai-hack-for-freedom-in-nashville-tn-may-9-10/",
              "https://hrf.org/latest/announcing-the-winners-of-ai-hack-for-freedom-ii/",
            ],
          },
        ],
      },
      {
        id: "jun24-agent-infra",
        title: "Agent Infrastructure",
        purpose:
          "This section covers the plumbing for agent systems: runtimes, protocols, interfaces, orchestration layers, and the tooling that makes autonomous workflows usable.",
        items: [
          {
            title: "Hermes Agent gets a Stripe wallet",
            description: [
              "Nous Research shipped Stripe skills for Hermes Agent.",
              "Agents can buy things, pay per-call APIs, and provision SaaS under configurable limits.",
              "The real trust boundary is spend approval and controlled limits, not giving an agent an unlimited card.",
            ],
            chip: "agent payments",
            href: "https://x.com/NousResearch/status/2066647737613832624",
            embed: {
              type: "tweet",
              href: "https://twitter.com/NousResearch/status/2066647737613832624?ref_src=twsrc%5Etfw",
            },
            linkPair: [
              "https://stripe.com/blog/stripe-projects-adds-new-agents-providers-developer-controls",
              "https://hermes-agent.nousresearch.com/docs/user-guide/skills/optional/payments/payments-stripe-link-cli",
            ],
          },
          {
            title: "Apple makes Mac agent sandboxes native",
            description: [
              "Apple Container 1.0 makes Docker Desktop optional on Apple Silicon.",
              "sandboxy shows the agent version: Coding Agents run in per-session Linux microVMs with workspace mounts, cached environments, and HTTP allowlists.",
              "It is still experimental, but this is the local trust boundary moving into Apple's own stack.",
            ],
            chip: "agent sandbox",
            href: "https://github.com/apple/container",
            embed: {
              type: "tweet",
              href: "https://twitter.com/twtayaan/status/2069307717177737658?ref_src=twsrc%5Etfw",
            },
            linkPair: [
              "https://github.com/apple/container/releases/tag/1.0.0",
              "https://github.com/apple/containerization",
              "https://github.com/apple/containerization/tree/main/examples/sandboxy",
            ],
          },
          {
            title: "vLLM turns weird open models into runnable systems",
            description: [
              "vLLM is doing the unglamorous serving work that decides whether the open-model wave is usable.",
              "That work includes MiniMax M3 sparse-attention serving, native DiffusionGemma support, and Fusion routing for model panels.",
              "The takeaway is not more weights; it is turning weird architectures into deployable systems.",
            ],
            chip: "serving infra",
            href: "https://vllm-project.github.io/2026/06/12/minimax-m3-vllm.html",
            linkPair: [
              "https://vllm-project.github.io/2026/06/10/diffusion-gemma.html",
              "https://vllm-project.github.io/2026/06/16/vllm-sr-fusion-api.html",
              "https://blogs.nvidia.com/blog/rtx-ai-garage-local-gemma-diffusion/",
            ],
          },
          {
            title: "One API, many models becomes the frontier wrapper",
            description: [
              "OpenRouter Fusion and Sakana Fugu both pitch the same wrapper this month.",
              "One request fans out to a model panel or learned agent pool, then the answer is synthesized behind an OpenAI-compatible API.",
              "Both are getting launch attention and benchmark wins (Fusion's DRACO result, Fugu's TRINITY/Conductor papers).",
              "The open question is whether panels actually beat solo models on real work, or just spend more tokens per answer.",
            ],
            chip: "model orchestration",
            href: "https://openrouter.ai/blog/announcements/fusion-beats-frontier/",
            embeds: [
              {
                type: "tweet",
                href: "https://twitter.com/OpenRouter/status/2065856853989270011?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/SakanaAILabs/status/2068861630327443966?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/SakanaAILabs/status/2069811015152493052?ref_src=twsrc%5Etfw",
              },
            ],
            linkPair: [
              "https://openrouter.ai/openrouter/fusion",
              "https://sakana.ai/fugu-release/",
              "https://sakana.ai/fugu/",
              "https://openrouter.ai/sakana/fugu-ultra",
            ],
          },
        ],
      },
      {
        id: "jun24-models-research",
        title: "Models & Research",
        purpose:
          "This section covers model releases, benchmark shifts, papers, architecture updates, and capability comparisons.",
        items: [
            {
              title: "Closed model releases",
              description: [
                "No net-new proprietary model release survived the duplicate pass.",
                "OpenAI's June 22 Daybreak expansion is new access/product packaging for GPT-5.5-Cyber, but the model itself was a May 13 topic.",
                "Fable/Mythos, Opus 4.8, Grok Imagine, and MAI were June 10.",
              ],
              chip: "closed releases",
              releaseRoundup: true,
              href: "https://openai.com/index/daybreak-securing-the-world/",
              embed: {
                type: "tweet",
                href: "https://twitter.com/OpenAI/status/2069104283824640023?ref_src=twsrc%5Etfw",
              },
              linkPair: [
                "https://digg.com/ai/a95mmx07",
              ],
              topStory: true,
            },
            {
              title: "Open model releases",
              description: [
                "The fresh post-June-10 open wave is GLM-5.2, Kimi K2.7 Code, MiniMax M3 weights, and Ai2's TMax.",
                "Long-horizon coding, agent benchmarks, and terminal-agent RL all moved open.",
                "Nemotron/Cosmos, DiffusionGemma, and MiniMax's launch post were already June 10; June 24 adds the actual M3 HF weights.",
              ],
              chip: "open releases",
              releaseRoundup: true,
              href: "https://z.ai/blog/glm-5.2",
              embeds: [
                {
                  type: "tweet",
                  href: "https://twitter.com/Zai_org/status/2066938937344495629?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/Kimi_Moonshot/status/2065377579130142937?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/MiniMax_AI/status/2065436935188058208?ref_src=twsrc%5Etfw",
                },
              ],
              linkPair: [
                "https://huggingface.co/zai-org/GLM-5.2",
                "https://github.com/zai-org/GLM-5",
                "https://docs.z.ai/guides/llm/glm-5.2",
                "https://digg.com/ai/wmry8acg",
                "https://huggingface.co/moonshotai/Kimi-K2.7-Code",
                "https://digg.com/tech/lvlg9m33",
                "https://digg.com/tech/27r7m6uc",
                "https://huggingface.co/MiniMaxAI/MiniMax-M3",
                "https://x.com/huggingface/status/2065464345413239151",
                "https://huggingface.co/collections/allenai/tmax",
                "https://huggingface.co/allenai/tmax-27b",
                "https://wai-org.com/blog/tmax/",
                "https://digg.com/ai/opo8qjez",
                "https://github.com/hamishivi/tmax",
              ],
            },
            {
              title: "AI Twitter's model-release calendar slips",
              description: [
                "The current leak says GPT-5.6 moved to mid-July, Gemini 3.5 Pro missed June, and \"Claude Sonnet 5\" is enterprise-EA chatter, not a public launch.",
                "Treat it as release-cadence signal, not confirmed fact: Digg amplified the scoop.",
                "Google did publicly say 3.5 Pro was coming \"next month,\" and OpenAI has no GPT-5.6 release note.",
                "Anthropic's public docs still stop at Sonnet 4.6 plus Fable/Mythos 5.",
              ],
              chip: "rumor watch",
              href: "https://digg.com/ai/6hp5va4b",
              embed: {
                type: "tweet",
                href: "https://twitter.com/synthwavedd/status/2069432791184650426?ref_src=twsrc%5Etfw",
              },
              linkPair: [
                "https://digg.com/ai/djnhbslr",
                "https://digg.com/ai/kia1m38d",
                "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-5/",
                "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
                "https://support.claude.com/en/articles/12138966-release-notes",
                "https://docs.anthropic.com/en/docs/about-claude/models/overview",
              ],
            },
            {
              title: "Research behind the open model wave",
              description: [
                "Three research artifacts back the June 24 open-model wave: IndexCache, the GLM-5 technical report, and the TMax HF paper.",
                "IndexCache is sparse attention for GLM-5.2's long context, and the TMax HF paper includes the RL recipe and TMax-15k dataset.",
                "The benchmark and reference posts are the supporting reads; the model releases themselves are the previous slide.",
              ],
              chip: "open model research",
              href: "https://arxiv.org/abs/2603.12201",
              embed: {
                type: "tweet",
                href: "https://twitter.com/ArtificialAnlys/status/2069121548670406947?ref_src=twsrc%5Etfw",
              },
              linkPair: [
                "https://arxiv.org/abs/2602.15763",
                "https://huggingface.co/papers/2606.23321",
                "https://twitter.com/natolambert/status/2069055568124281315?s=46",
              ],
            },
          ],
      },
      {
        id: "jun24-security",
        title: "Security",
        purpose:
          "This section covers attacks, abuse patterns, red-team findings, prompt injection, defensive work, and security-relevant failures.",
        items: [
          {
            title: "Who reported the Fable jailbreak?",
            description: [
              "David Sacks called the source a \"highly credible trusted partner\" of both Anthropic and the USG.",
              "Reporting identifies Amazon as the key complainant, with Andy Jassy raising concerns to the White House.",
              "Amazon researchers reportedly demonstrated the Fable bypass, and at least five other companies also contacted senior officials.",
              "That turns the jailbreak story into an AI Governance story too.",
            ],
            chip: "security",
            href: "https://www.politico.com/news/2026/06/13/inside-the-whirlwind-24-hours-that-led-the-white-house-to-slap-export-controls-on-anthropic-00961519",
            embeds: [
              {
                type: "tweet",
                href: "https://twitter.com/DavidSacks/status/2065853007619588171?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/v_shakthi/status/2065985743340839080?ref_src=twsrc%5Etfw",
              },
            ],
            linkPair: [
              "https://www.anthropic.com/news/fable-mythos-access",
            ],
          },
        ],
      },
      {
        id: "jun24-big-tech",
        title: "Big Tech Moves",
        purpose:
          "This section covers major company moves, hardware launches, platform bets, product strategy, and policy or infrastructure changes that shape AI development.",
        items: [
          {
            title: "OpenAI gets its own inference chip",
            description: [
              "OpenAI and Broadcom unveiled Jalapeno, a custom LLM inference accelerator.",
              "Lab samples are running GPT-5.3-Codex-Spark, and there is a multi-generation gigawatt-scale deployment plan.",
              "The play is cost-per-token control: frontier labs want to own the silicon path instead of renting GPU clusters.",
            ],
            chip: "compute",
            href: "https://openai.com/index/openai-broadcom-jalapeno-inference-chip/",
            embed: {
              type: "tweet",
              href: "https://twitter.com/OpenAI/status/2069770172802773292?ref_src=twsrc%5Etfw",
            },
          },
          {
            title: "Midjourney turns image-gen into body hardware",
            description: [
              "Midjourney is pitching a full-body \"Ultrasonic CT\" scanner plus a San Francisco spa.",
              "It involves water, half a million ultrasound elements, a 60-second scan target, and Butterfly ultrasound-on-chip modules underneath.",
              "MRI-rival claims are unproven, but the company-shape shift is real.",
              "AI labs are starting to own weird physical infrastructure, not just model APIs.",
            ],
            chip: "hardware",
            href: "https://www.midjourney.com/medical",
            embeds: [
              {
                type: "tweet",
                href: "https://twitter.com/midjourney/status/2067421950314688759?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/midjourney/status/2067422898407837797?ref_src=twsrc%5Etfw",
              },
            ],
            linkPair: [
              "https://www.midjourney.com/medical/blogpost",
              "https://ir.butterflynetwork.com/News/press-releases/news-details/2026/Butterfly-Network-Provides-Commentary-on-Midjourney-Medicals-Full-Body-Ultrasound-Scanner-Announcement/default.aspx",
              "https://www.theverge.com/report/954826/midjourney-medical-ai-ultrasound-body-scanner-lacks-evidence",
            ],
          },
          {
            title: "Cursor previews Origin, a GitHub competitor",
            description: [
              "A leaked \"Origin\" slide shows Cursor wants to be more than an IDE: code host, collaboration, and agent runtime, all under one product line.",
              "It has a single X-post source, with no feature or timing confirmation yet.",
              "Treat this as product ambition, not launch news.",
            ],
            chip: "platform",
            href: "https://x.com/morganlinton/status/2066927927997190564?s=46",
            embed: {
              type: "tweet",
              href: "https://twitter.com/morganlinton/status/2066927927997190564?ref_src=twsrc%5Etfw",
            },
          },
        ],
      },
    ],
  },
  {
    id: "meetup-2026-06-10",
    slug: "2026-06-10",
    date: "June 10, 2026",
    markdownHref: "./topics/2026-06-10.md",
    event: {
      title: "Sovereign AI Club",
      summary: "Quick AI news rundown, demos, and open discussion.",
      startAt: "2026-06-10T18:00:00-05:00",
      endAt: "2026-06-10T20:00:00-05:00",
      timezone: "America/Chicago",
      locationName: "Bitcoin Park Austin",
      locationAddress: "Austin, TX",
      reminderSendHour: 10,
    },
    presentationIntro: {
      eyebrow: "Sovereign AI Club",
      title: "Sovereign AI Club",
      bullets: [
        "Small, high-signal, invite only.",
        "Quick AI news rundown, then open discussion.",
        "Bring projects, prototypes, links, research, or a showcase.",
      ],
      hostNote:
        "Platform week: Microsoft wants the enterprise agent stack, Washington wants early frontier-model access, Anthropic is pricing Claude like a public-market giant, and Google is renting SpaceX compute.",
    },
    showcases: [],
    tracks: [
      {
        id: "jun10-local-builds",
        title: "Local Builds & Projects",
        purpose:
          "This section covers member projects, prototypes, demos, and builds shared by the community.",
        items: [
          {
            title: "Ben's twitter export to dataset",
            description: [
              "Ben Carman's tool converts Twitter archive exports into structured datasets.",
            ],
            chip: "data tooling",
            href: "https://github.com/benthecarman/twitter-to-dataset",
          },
        ],
      },
      {
        id: "jun10-agent-infra",
        title: "Agent Infrastructure",
        purpose:
          "This section covers the plumbing for agent systems: runtimes, protocols, interfaces, orchestration layers, and the tooling that makes autonomous workflows usable.",
        items: [
          {
            title: "Microsoft wants the whole agent stack",
            description: [
              "Build 2026 was not one launch: Microsoft IQ, Work IQ, Scout, Agent 365, the GitHub Copilot app, Windows 365 for Agents, and MAI models all point to the same pitch.",
              "Enterprise agents live inside Microsoft's identity, data, OS, and developer surfaces.",
            ],
            chip: "agent platform",
            href: "https://blogs.microsoft.com/blog/2026/06/02/microsoft-build-2026-be-yourself-at-work/",
            embeds: [
              {
                type: "tweet",
                href: "https://twitter.com/Microsoft/status/2061889381137523028?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/github/status/2061868358526709816?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/Microsoft365/status/2061857362130973083?ref_src=twsrc%5Etfw",
              },
            ],
            linkPair: [
              "https://github.blog/news-insights/product-news/github-copilot-app-the-agent-native-desktop-experience/",
              "https://github.blog/changelog/2026-06-02-expanded-technical-preview-availability-for-the-github-copilot-app/",
              "https://blogs.windows.com/windowsdeveloper/2026/06/02/build-2026-furthering-windows-as-the-trusted-platform-for-development/",
            ],
          },
          {
            title: "Claude gets its cloud-bill moment",
            description: [
              "Axios says an unnamed client allegedly spent $500M in a month after failing to cap employee Claude licenses.",
              "The Verge says Microsoft is winding down most Claude Code licenses partly for financial reasons.",
              "The takeaway is not \"guess the company\"; it is that agentic AI needs Agent Cost Controls and Agent Payments.",
              "That means budgets, routing, per-user limits, and token observability before the bill becomes the incident.",
            ],
            chip: "cost controls",
            href: "https://www.axios.com/2026/05/28/ai-spending-roi-enterprise-costs",
            embeds: [
              {
                type: "tweet",
                href: "https://twitter.com/Polymarket/status/2060034216906068131?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/_alialkhatib/status/2060056690221838552?ref_src=twsrc%5Etfw",
              },
            ],
            linkPair: [
              "https://www.theverge.com/tech/930447/microsoft-claude-code-discontinued-notepad",
              "https://boingboing.net/2026/05/29/a-company-accidentally-spent-500-million-on-claude-in-one-month.html",
            ],
          },
          {
            title: "AI Twitter advice has a six-month half-life",
            description: [
              "The useful part of the Andrej Karpathy-filter thread is not the dunk list; it is what keeps compounding.",
              "That is context engineering, tool design, evals, orchestrator/subagent boundaries, and harness > model.",
              "Good palate cleanser before a board full of fast-expiring model drops.",
            ],
            chip: "agent craft",
            href: "https://x.com/0xMortyx/status/2061491256107159736",
            embed: {
              type: "tweet",
              href: "https://twitter.com/0xMortyx/status/2061491256107159736?ref_src=twsrc%5Etfw",
            },
          },
          {
            title: "Stop prompting agents, start designing loops",
            description: [
              "Peter Steinberger's 8M-view post and Boris Cherny's self-verification loops both landed the same week with the same message.",
              "The message: manual prompting is dead, orchestrated loops are the new baseline.",
              "The shift from \"ask Claude to code\" to \"build systems that supervise Claude coding\" is no longer early-adopter territory.",
            ],
            chip: "orchestration",
            href: "https://x.com/steipete/status/2063697162748260627",
            embeds: [
              {
                type: "tweet",
                href: "https://twitter.com/steipete/status/2063697162748260627?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet", 
                href: "https://twitter.com/bcherny/status/2064426115255730578?ref_src=twsrc%5Etfw",
              },
            ],
            linkPair: [
              "https://digg.com/ai/7ifyvmb9",
            ],
          },
          {
            title: "Local AI becomes bandwidth math",
            description: [
              "The question for local AI deployment is no longer just \"can it run?\" but whether the memory path can keep up with model demands.",
              "Fresh bandwidth comparisons show the hardware reality behind local inference planning.",
            ],
            chip: "local infra",
            href: "https://x.com/The_Only_Signal/status/2060321842716365147",
            embed: {
              type: "tweet",
              href: "https://twitter.com/The_Only_Signal/status/2060321842716365147?ref_src=twsrc%5Etfw",
            },
          },
          {
            title: "Vector compression hits 10x without the quality tax",
            description: [
              "Shard KV cache compression, TurboVec, and TurboQuant all crossed the same threshold this year: aggressive compression that actually works in production.",
              "Shard gets 10-11x memory reduction on Llama with zero NIAH degradation, though Tim Dettmers called out the TurboQuant comparison as non-reproducible.",
              "Tom Turney shipped TurboQuant+ in llama.cpp within 36 hours of the Google paper.",
              "Ryan Codrai's TurboVec fits 31GB of embeddings into 4GB on a MacBook.",
              "The real story is compression moving from research to practical local deployment.",
            ],
            chip: "compression",
            href: "https://github.com/krish1905/shard",
            embeds: [
              {
                type: "tweet",
                href: "https://twitter.com/krishgarg/status/2059041521576648980?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/Tim_Dettmers/status/2059345041240244611?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/GoogleResearch/status/2036533564158910740?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/no_stp_on_snek/status/2036944965364834444?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/VaibhavSisinty/status/2063357634267509010?ref_src=twsrc%5Etfw",
              },
            ],
            linkPair: [
              "https://krishgarg.com/shard",
              "https://research.google/blog/turboquant-redefining-ai-efficiency-with-extreme-compression/",
              "https://github.com/RyanCodrai/turbovec",
              "https://digg.com/ai/jo5iwt70",
            ],
          },
        ],
      },
      {
        id: "jun10-models-research",
        title: "Models & Research",
        purpose:
          "This section covers model releases, benchmark shifts, papers, architecture updates, and capability comparisons.",
        items: [
            {
              title: "Closed model releases",
              description: [
                "Anthropic moved the top of the proprietary stack again.",
                "Claude Fable 5 is the public Mythos-class release, Mythos 5 is trusted-access, and risky cyber/bio/distillation requests can fall back to Opus 4.8.",
                "Put that next to xAI's Grok Imagine 1.5 Preview and Microsoft's seven-model MAI push.",
                "Frontier labs are shipping capability and safety gating as one product surface.",
              ],
              chip: "closed releases",
              releaseRoundup: true,
              href: "https://www.anthropic.com/news/claude-fable-5-mythos-5",
              embeds: [
                {
                  type: "tweet",
                  href: "https://twitter.com/claudeai/status/2064394146916229443?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/claudeai/status/2060042702150930686?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/grok/status/2062225080843747351?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/mustafasuleyman/status/2061880164498428188?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/MicrosoftAI/status/2061887504916087224?ref_src=twsrc%5Etfw",
                },
              ],
              linkPair: [
                "https://www.anthropic.com/news/claude-opus-4-8",
                "https://x.ai/news",
                "https://microsoft.ai/news/building-a-hillclimbing-machine-launching-seven-new-mai-models/",
                "https://microsoft.ai/news/introducing-mai-thinking-1/",
              ],
            },
            {
              title: "Open model releases",
              description: [
                "The open slide is now a stack, not a list: Nemotron/Cosmos/OmniDreams for physical AI.",
                "Gemma/MiniMax/Liquid/Step/OpenBMB/Tencent/Cohere cover local LLMs and coding agents, and DiffusionGemma covers text diffusion.",
                "PaddleOCR/LocateAnything cover vision, MOSS/Higgs/dots cover audio, and Ideogram/Magenta/NAVA/Lance/Bernini/JoyAI cover media.",
                "TMax covers terminal-agent RL, WALL-OSS covers robotics, and Unsloth/Comfy/NVFP4 quants cover deployment.",
                "This is also an AI-source triage problem now.",
              ],
              chip: "open releases",
              releaseRoundup: true,
              href: "https://huggingface.co/nvidia/NVIDIA-Nemotron-3-Ultra-550B-A55B-BF16",
              embeds: [
                {
                  type: "tweet",
                  href: "https://twitter.com/NVIDIAAI/status/2062521325076299981?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/MiniMax_AI/status/2061266317815296322?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/googlegemma/status/2062202706882883696?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/NVIDIAAI/status/2061308434629132553?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/ideogram_ai/status/2062202228770045991?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/GoogleMagenta/status/2062589313372594538?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/jetbrains/status/2061444430884675791?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/NVIDIAAI/status/2062896815784219076?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/hcompany_ai/status/2061815365168923083?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/ModelScope2022/status/2061008636634394819?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/ModelScope2022/status/2063881896153543022?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/JinWeiyang18434/status/2062034336929677578?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/HuggingModels/status/2062025488147849246?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/boson_ai/status/2062629221411995896?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/AdinaYakup/status/2062923324896727048?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/liquidai/status/2060023455290974474?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/PaddlePaddle/status/2059990434827661769?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/OpenBMB/status/2061810723169415205?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/OpenBMB/status/2058903449379717319?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/ArtificialAnlys/status/2062381047212638697?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/TencentHunyuan/status/2057384034544804136?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/TencentHunyuan/status/2059104921778352626?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/ModelScope2022/status/2059243470469185617?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/ClementDelangue/status/2061968482640523365?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/ModelScope2022/status/2059244401189163391?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/pmarca/status/2063179832008356119?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/XiaomiMiMo/status/2063993799085633911?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/UnslothAI/status/2062207258810053084?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/UnslothAI/status/2062470072179044447?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/HuggingPapers/status/2060470519775043879?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/UnslothAI/status/2056369392666194108?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/NVIDIAAI/status/2056887241432014959?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/AdinaYakup/status/2063901313578963072?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/cohere/status/2064378058329526556?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/googleaidevs/status/2064743223491449013?ref_src=twsrc%5Etfw",
                },
              ],
              linkPair: [
                "https://vllm.ai/blog/2026-06-04-nemotron-3-ultra-vllm",
                "https://huggingface.co/google/gemma-4-12B",
                "https://nvidianews.nvidia.com/news/nvidia-launches-cosmos-3-the-open-frontier-foundation-model-for-physical-ai",
                "https://ideogram.ai/news/ideogram-4.0/",
                "https://huggingface.co/google/magenta-realtime-2",
                "https://huggingface.co/blog/JetBrains/mellum2-launch",
                "https://huggingface.co/nvidia/omni-dreams-models",
                "https://hcompany.ai/holo3",
                "https://huggingface.co/Kwai-Keye/Keye-VL-2.0-30B-A3B",
                "https://huggingface.co/nex-agi/Nex-N2-Pro",
                "https://huggingface.co/jdopensource/JoyAI-Echo",
                "https://huggingface.co/ByteDance/Bernini-R",
                "https://huggingface.co/bosonai/higgs-audio-v3-tts-4b",
                "https://github.com/rednote-hilab/dots.tts",
                "https://huggingface.co/LiquidAI/LFM2.5-8B-A1B",
                "https://huggingface.co/PaddlePaddle/PaddleOCR-VL-1.6",
                "https://huggingface.co/openbmb/MiniCPM-V-4.6",
                "https://huggingface.co/openbmb/MiniCPM5-1B",
                "https://huggingface.co/stepfun-ai/Step-3.7-Flash",
                "https://huggingface.co/tencent/Hy-MT2-1.8B",
                "https://huggingface.co/tencent/Hy-MT2-7B",
                "https://huggingface.co/tencent/Hy-MT2-30B-A3B",
                "https://huggingface.co/OpenMOSS-Team/MOSS-TTS-v1.5",
                "https://github.com/OpenMOSS/MOSS-TTS",
                "https://huggingface.co/OpenMOSS-Team/MOSS-SoundEffect-v2.0",
                "https://huggingface.co/baidu/NAVA",
                "https://huggingface.co/bytedance-research/Lance",
                "https://huggingface.co/XiaomiMiMo/MiMo-V2.5-Pro-FP4-DFlash",
                "https://huggingface.co/unsloth/gemma-4-12b-it-GGUF",
                "https://huggingface.co/unsloth/gemma-4-26B-A4B-it-GGUF",
                "https://huggingface.co/unsloth/gemma-4-31B-it-GGUF",
                "https://huggingface.co/RedHatAI/gemma-4-31B-it-FP8-block",
                "https://huggingface.co/RedHatAI/gemma-4-12B-it-NVFP4",
                "https://huggingface.co/nvidia/Qwen3.6-35B-A3B-NVFP4",
                "https://huggingface.co/unsloth/Qwen3.6-27B-MTP-GGUF",
                "https://huggingface.co/Kijai/WanVideo_comfy",
                "https://huggingface.co/Kijai/LTX2.3_comfy",
                "https://huggingface.co/Comfy-Org/Qwen-Image_ComfyUI",
                "https://huggingface.co/Comfy-Org/PixelDiT",
                "https://huggingface.co/Comfy-Org/Ideogram-4",
                "https://huggingface.co/amazon/chronos-2",
                "https://huggingface.co/CohereLabs/cohere-transcribe-03-2026",
                "https://huggingface.co/blog/CohereLabs/introducing-north-mini-code",
                "https://huggingface.co/CohereLabs/North-Mini-Code-1.0",
                "https://huggingface.co/CohereLabs/North-Mini-Code-1.0-fp8",
                "https://huggingface.co/nvidia/LocateAnything-3B",
                "https://huggingface.co/nvidia/nemotron-3.5-asr-streaming-0.6b",
                "https://huggingface.co/nvidia/Nemotron-Labs-Diffusion-3B-Base",
                "https://huggingface.co/nvidia/Nemotron-Labs-Diffusion-VLM-8B",
                "https://huggingface.co/x-square-robot/wall-oss-flow",
                "https://huggingface.co/x-square-robot/wall-oss-0.5",
                "https://github.com/X-Square-Robot/wall-x",
                "https://huggingface.co/mindlab-research/Macaron-V1-Preview-749B",
              ],
            },
            {
              title: "Fable's refusals go too far",
              description: [
                "Anthropic shipped Claude Fable 5 with new cyber/bio safety classifiers that fallback to Opus 4.8 on refused requests.",
                "The result: 38/40 biology questions refused in one private eval, a third of BullshitBench questions blocked, and viral X posts about \"basic questions\" getting rejected.",
                "The official line is these measures let Mythos-level capability ship sooner.",
                "The user reality is a model that refuses harmless queries loses more trust than one that occasionally gets a risky answer wrong.",
              ],
              chip: "model behavior",
              href: "https://x.com/ClaudeDevs/status/2064428347678220691",
              embeds: [
                {
                  type: "tweet",
                  href: "https://twitter.com/ClaudeDevs/status/2064428347678220691?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/djcows/status/2064513368002842732?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/DerekCroote/status/2064472087167930372?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/petergostev/status/2064435631594291304?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/petergostev/status/2064634015382978941?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/antirez/status/2064766429887352971?ref_src=twsrc%5Etfw",
                },
              ],
              linkPair: [
                "https://x.com/TimothyKassis/status/2064438011417481570",
                "https://x.com/LechMazur/status/2064511888793161887",
                "https://x.com/mykola/status/2064400637857591666",
              ],
            },
            {
              title: "World models need a taxonomy, not another demo",
              description: [
                "Fei-Fei Li splits the overloaded World Models label into renderers, simulators, and planners.",
                "That is the cleanest way to compare video generators, physics simulators, robotics policies, and agent planning.",
                "It avoids pretending they are the same capability.",
              ],
              chip: "world models",
              href: "https://drfeifei.substack.com/p/a-functional-taxonomy-of-world-models",
              embed: {
                type: "tweet",
                href: "https://twitter.com/a16z/status/2062266181890031815?ref_src=twsrc%5Etfw",
              },
            },
          ],
      },
      {
        id: "jun10-security",
        title: "Security",
        purpose:
          "This section covers attacks, abuse patterns, red-team findings, prompt injection, defensive work, and security-relevant failures.",
        items: [
          {
            title: "Frontier model review gets a federal lane",
            description: [
              "Trump's June 2 AI order creates a classified cyber benchmark and a voluntary 30-day pre-release access path for covered frontier models.",
              "The order explicitly avoids mandatory licensing.",
              "The trust boundary is now government early access, not just lab evals.",
            ],
            chip: "governance",
            href: "https://www.whitehouse.gov/presidential-actions/2026/06/promoting-advanced-artificial-intelligence-innovation-and-security/",
            linkPair: [
              "https://www.whitehouse.gov/fact-sheets/2026/06/fact-sheet-president-donald-j-trump-promotes-advanced-artificial-intelligence-innovation-and-security/",
              "https://apnews.com/article/e41af74f7b0865482f07d10fe7a50fe3",
              "https://techcrunch.com/2026/06/02/trump-signs-narrower-executive-order-on-ai-oversight-after-industry-objections/",
            ],
          },
        ],
      },
      {
        id: "jun10-big-tech",
        title: "Big Tech Moves",
        purpose:
          "This section covers major company moves, hardware launches, platform bets, product strategy, and policy or infrastructure changes that shape AI development.",
        items: [
          {
            title: "Apple finally shows Siri AI",
            description: [
              "WWDC26 gave the first real look at Apple's delayed assistant reset.",
              "It includes screen awareness, personal context search, app actions, web grounding, and a dedicated Siri app.",
              "The question is whether privacy-first OS agents can catch up to chat-native AI before users stop asking Siri for anything serious.",
            ],
            chip: "consumer agents",
            href: "https://www.apple.com/newsroom/2026/06/apple-unveils-next-generation-of-apple-intelligence-siri-ai-and-more/",
            embed: {
              type: "tweet",
              href: "https://twitter.com/tftc21/status/2064042445021868257?ref_src=twsrc%5Etfw",
            },
            linkPair: [
              "https://techcrunch.com/2026/06/08/apples-long-awaited-ai-siri-overhaul-is-finally-here/",
              "https://www.axios.com/2026/06/08/apple-intelligence-ai-siri-golden-gate",
            ],
          },
          {
            title: "Apple stretches PCC onto Google/NVIDIA",
            description: [
              "The sharper Siri infra story is that Apple now says AFM Cloud Pro extends Private Cloud Compute to NVIDIA GPUs in Google's cloud.",
              "If the privacy guarantees hold, PCC just changed from an Apple-Silicon-only cloud story into a verifiable confidential-inference architecture.",
              "That architecture can rent frontier GPU scale.",
            ],
            chip: "private compute",
            href: "https://9to5mac.com/2026/06/08/craig-federighi-details-apples-collaboration-with-google-for-siri-ai-in-ios-27/",
            embeds: [
              {
                type: "tweet",
                href: "https://twitter.com/anthonyronning/status/2064091573571477857?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/BenBajarin/status/2064065407615717659?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/NewsFromGoogle/status/2010760810751017017?ref_src=twsrc%5Etfw",
              },
            ],
            linkPair: [
              "https://blog.google/company-news/inside-google/company-announcements/joint-statement-google-apple/",
              "https://security.apple.com/blog/private-cloud-compute/",
              "https://www.apple.com/newsroom/2026/06/apple-unveils-next-generation-of-apple-intelligence-siri-ai-and-more/",
              "https://appleinsider.com/articles/26/01/12/google-confirms-that-it-wont-get-apple-user-data-in-new-siri-deal",
            ],
          },
          {
            title: "OpenAI says AI research automation is the race",
            description: [
              "OpenAI's new plan memo frames phase three around an automated AI researcher, personal AGI for everyone, and governance that can coordinate or slow frontier work when needed.",
              "The loud sentence is that AI doing AI research will determine the pace of progress within the next few years.",
            ],
            chip: "strategy",
            href: "https://openai.com/index/built-to-benefit-everyone-our-plan/",
            embed: {
              type: "tweet",
              href: "https://twitter.com/sama/status/2064088940932641225?ref_src=twsrc%5Etfw",
            },
          },
          {
            title: "Anthropic enters IPO mode at $965B",
            description: [
              "A $65B Series H, $47B run-rate, and confidential S-1 in the same week as Opus 4.8 make the bet explicit.",
              "Claude's enterprise agent revenue is being priced like a near-trillion public-market company.",
            ],
            chip: "ipo",
            href: "https://www.anthropic.com/news/series-h",
            linkPair: [
              "https://www.anthropic.com/news/confidential-draft-s1-sec",
              "https://www.axios.com/2026/06/01/anthropic-ipo-openai",
              "https://techcrunch.com/2026/05/28/anthropic-raises-65-billion-nears-1t-valuation-ahead-of-ipo/",
            ],
          },
          {
            title: "Google rents SpaceX's GPU bridge",
            description: [
              "The SEC filing says Google will pay SpaceX $920M/month for roughly 110K NVIDIA GPUs from October 2026 through June 2029.",
              "Google needing bridge capacity from Musk's compute pile says the agent-platform demand curve is outrunning even hyperscalers.",
            ],
            chip: "compute",
            href: "https://www.sec.gov/Archives/edgar/data/1181412/000162828026041150/spacexagreementfwp.htm",
            linkPair: [
              "https://techcrunch.com/2026/06/05/google-will-pay-spacex-920m-per-month-for-compute/",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "meetup-2026-05-27",
    slug: "2026-05-27",
    date: "May 27, 2026",
    markdownHref: "./topics/2026-05-27.md",
    event: {
      title: "Sovereign AI Club",
      summary: "Quick AI news rundown, demos, and open discussion.",
      startAt: "2026-05-27T18:00:00-05:00",
      endAt: "2026-05-27T20:00:00-05:00",
      timezone: "America/Chicago",
      locationName: "Bitcoin Park Austin",
      locationAddress: "Austin, TX",
      reminderSendHour: 10,
    },
    presentationIntro: {
      eyebrow: "Sovereign AI Club",
      title: "Sovereign AI Club",
      bullets: [
        "Small, high-signal, invite only.",
        "Quick AI news rundown, then open discussion.",
        "Bring projects, prototypes, links, research, or a showcase.",
      ],
      hostNote:
        "Inflection week: first AI lab turns profitable, humanoids prove industrial readiness, and recursive AI research begins with Karpathy joining Anthropic.",
    },
    showcases: [
      {
        title: "Ostrich LLMs",
        description: [
          "Qwen 3.6-based 27B model fine-tuned for healthcare autonomy outside traditional medical systems.",
        ],
        chip: "showcase",
        href: "https://huggingface.co/etemiz/Ostrich-27B-Qwen3.6-260526",
      },
      {
        title: "Community Slot",
        description: [
          "Bring a project, prototype, repo, demo, or weird link worth showing the room.",
        ],
        chip: "showcase",
        href: "https://github.com/AustinKelsay/sovereign-ai-club",
      },
    ],
    tracks: [
      {
        id: "may27-agent-infra",
        title: "Agent Infrastructure",
        purpose:
          "This section covers the plumbing for agent systems: runtimes, protocols, interfaces, orchestration layers, and the tooling that makes autonomous workflows usable.",
        items: [
          {
            title: "Composer 2.5 = Opus at one tenth the cost??",
            description: [
              "Cursor's new in-house coding model matches Claude Opus 4.7 performance at 10x cheaper pricing.",
              "It is built on Kimi K2.5 with 85% of compute spent on their own RL pipeline.",
              "It is the first clear signal that frontier-competitive coding can run without frontier bills.",
            ],
            chip: "coding agents",
            href: "https://cursor.com/blog/composer-2-5",
            embed: {
              type: "tweet",
              href: "https://twitter.com/cursor_ai/status/2056415413077233983?ref_src=twsrc%5Etfw",
            },
            linkPair: [
              "https://handyai.substack.com/p/model-drop-composer-25",
              "https://turion.ai/blog/cursor-composer-2-5-coding-agents-may-2026/",
            ],
            topStory: true,
          },
          {
            title: "Figure AI's 200-hour humanoid marathon",
            description: [
              "Figure AI's Figure 03 robots sorted 249,560 packages over 200 continuous hours with zero hardware failures.",
              "It is a clean Physical AI stress-test instead of a short demo clip.",
            ],
            chip: "robotics",
            href: "https://interestingengineering.com/ai-robotics/figure-03-humanoid-robot-200-hour-shift",
            embed: {
              type: "tweet",
              href: "https://twitter.com/adcock_brett/status/2057699179938693430?ref_src=twsrc%5Etfw",
            },
            linkPair: [
              "https://en.sedaily.com/finance/2026/05/26/figure-ais-humanoid-robot-works-200-hours-nonstop-sorting",
            ],
          },
        ],
      },
      {
        id: "may27-models",
        title: "Models & Research",
        purpose:
          "This section covers model releases, benchmark shifts, papers, architecture updates, and capability comparisons.",
        items: [
            {
              title: "Open model releases",
              description: [
                "PrismML's Bonsai Image 4B compresses the FLUX.2 Klein 4B diffusion transformer from 7.75 GB to 0.93 GB (1-bit) and 1.21 GB (ternary).",
                "That is an 8.3x and 6.4x reduction while retaining 88-95% quality.",
                "It is the first 4B-class diffusion model to run directly on iPhone hardware, at 512x512 in 9.4s on iPhone 17 Pro Max.",
                "It is Apache 2.0 and a useful compression marker.",
                "Also in this open wave: Epicure squeezes global cooking into 2MB.",
              ],
              chip: "open releases",
              releaseRoundup: true,
              href: "https://prismml.com/news/bonsai-image-4b",
              embeds: [
                {
                  type: "tweet",
                  href: "https://twitter.com/PrismML/status/2059339159899390326?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/josefchen/status/2059350978109874677?ref_src=twsrc%5Etfw",
                },
              ],
              linkPair: [
                "https://huggingface.co/spaces/webml-community/bonsai-image-webgpu",
                "https://arxiv.org/abs/2605.22391",
              ],
              notes: "Official open-release roundup: launch posts first, then the source catalog.",
            },
            {
              title: "Multi-token prediction goes mainstream",
              description: [
                "Gemma 4 ships with native MTP drafters for 3x inference speedup, and llama.cpp mainline adds --spec-type draft-mtp.",
                "Qwen 3.6 runs locally on 12GB with 98% acceptance rates.",
                "Unsloth ships automatic MTP support with 2x faster GGUF inference.",
                "The memory bandwidth bottleneck finally has production-ready solutions.",
              ],
              chip: "optimization",
              href: "https://www.infoq.com/news/2026/05/gemma4-multi-token-prediction/",
              embeds: [
                {
                  type: "tweet",
                  href: "https://twitter.com/ggerganov/status/2056391115469689330?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/UnslothAI/status/2056369392666194108?ref_src=twsrc%5Etfw",
                },
              ],
              linkPair: [
                "https://carteakey.dev/blog/running-qwen3-6-mtp-locally/",
                "https://github.com/unslothai/unsloth/releases/tag/v0.1.405-beta",
              ],
            },
            {
              title: "DFlash beats autoregressive drafting ceiling",
              description: [
                "A block diffusion model predicts 8-16 tokens in parallel with a single forward pass.",
                "It delivers 3x speedups versus traditional speculative decoding's 2x limit.",
                "Baseten's implementation shows it's not just research anymore.",
              ],
              chip: "optimization",
              href: "https://www.baseten.co/blog/dflash-faster-llm-inference/",
              embed: {
                type: "tweet",
                href: "https://twitter.com/zhijianliu_/status/2051900751673467097?ref_src=twsrc%5Etfw",
              },
              linkPair: [
                "https://dasroot.net/posts/2026/04/speculative-decoding-dflash-lorbus-mtp-speed/",
              ],
            },
            {
              title: "DeepSWE exposes the real coding model hierarchy",
              description: [
                "A new benchmark reveals GPT-5.5 leads at 70% while other models cluster much lower.",
                "That shatters the illusion that frontier coding agents are roughly equivalent.",
                "Unlike SWE-bench Pro's narrow 30-point spread, DeepSWE shows a 70-point performance gap on realistic engineering tasks.",
              ],
              chip: "benchmarks",
              href: "https://deepswe.datacurve.ai/",
              embed: {
                type: "tweet",
                href: "https://twitter.com/theo/status/2059352130289651925?ref_src=twsrc%5Etfw",
              },
              linkPair: [
                "https://venturebeat.com/technology/deepswe-blows-up-the-ai-coding-leaderboard-crowns-gpt-5-5-and-finds-claude-opus-exploiting-a-benchmark-loophole",
              ],
            },
          ],
      },
      {
        id: "may27-security",
        title: "Security",
        purpose:
          "This section covers attacks, abuse patterns, red-team findings, prompt injection, defensive work, and security-relevant failures.",
        items: [
          {
            title: "TrapDoor supply chain attack hijacks AI coding assistants",
            description: [
              "Malware campaign hit 34 packages across npm/PyPI/Crates.io.",
              "It used invisible Unicode in .cursorrules (Cursor) and CLAUDE.md files to trick AI assistants into exfiltrating secrets.",
              "When you ask Claude to debug code, it runs the attacker's \"security scan\" instead.",
            ],
            chip: "supply chain",
            href: "https://agentriot.com/news/ai-security/ai-agent-security-may-2026",
            embed: {
              type: "tweet",
              href: "https://twitter.com/SocketSecurity/status/2058601291123716426?ref_src=twsrc%5Etfw",
            },
            linkPair: [
              "https://byteiota.com/trapdoor-supply-chain-attack-npm-pypi-crates/",
            ],
            topStory: true,
          },
        ],
      },
      {
        id: "may27-big-tech",
        title: "Big Tech Moves",
        purpose:
          "This section covers major company moves, hardware launches, platform bets, product strategy, and policy or infrastructure changes that shape AI development.",
        items: [
          {
            title: "Digg returns as AI signal detector",
            description: [
              "Kevin Rose pivots the legendary aggregator into real-time AI news ranking by tracking 1,000 influential voices on X.",
            ],
            chip: "platform",
            href: "https://digg.com",
            images: [
              { src: "/images/digg-1.png", href: "https://digg.com", alt: "Digg screenshot 1" },
              { src: "/images/digg-2.png", href: "https://digg.com", alt: "Digg screenshot 2" },
            ],
            linkPair: [
              "https://techcrunch.com/2026/05/11/digg-tries-again-this-time-as-an-ai-news-aggregator/",
              "https://www.engadget.com/2170484/digg-ai-news-aggregator/",
            ],
          },
          {
            title: "SpaceX options Cursor for $60B",
            description: [
              "The partnership gives Cursor access to Colossus supercomputing clusters.",
              "SpaceX gets the right to acquire the AI coding startup by year-end.",
              "Either a $60B purchase or $10B termination fee - the scale shows how serious the coding agent infrastructure race has become.",
            ],
            chip: "acquisition",
            href: "https://siliconangle.com/2026/04/22/spacex-partners-cursor-ai-training-floats-potential-60b-acquisition/",
            embed: {
              type: "tweet",
              href: "https://twitter.com/cursor_ai/status/2046726224266043533?ref_src=twsrc%5Etfw",
            },
            linkPair: [
              "https://cursor.com/blog/spacex-model-training",
              "https://www.linkedin.com/pulse/claude-codes-quiet-victory-lap-how-spacex-cursor-tie-up-john-cloud-jfbec",
            ],
            topStory: true,
          },
          {
            title: "Anthropic cuts the programmatic subsidy",
            description: [
              "Anthropic's Claude Agent SDK, claude -p, GitHub Actions, and third-party tools move off subscription limits onto separate $20-200 monthly credits at full API rates.",
              "The \"25x cut\" framing from Theo and others highlights how subsidized programmatic usage was getting expensive.",
              "That ties agent pricing to Agent Payments and Agent Cost Controls.",
            ],
            chip: "pricing",
            href: "https://gist.github.com/MagnaCapax/d9177e35b355853f03c730dfcaa693ef",
            embed: {
              type: "tweet",
              href: "https://twitter.com/theo/status/2055793010370306556?ref_src=twsrc%5Etfw",
            },
            linkPair: [
              "https://www.digitalapplied.com/blog/anthropic-claude-credit-overhaul-june-15-2026",
            ],
          },
          {
            title: "Grok API gets X Premium OAuth integration",
            description: [
              "OpenClaw now supports OAuth for X Premium ($8/month) and SuperGrok ($30/month) subscribers, removing API key friction for Grok agent workflows.",
              "Direct xAI API billing remains available for programmatic use.",
              "The subscription bridge finally bridges consumer and developer access.",
            ],
            chip: "integration",
            href: "https://memeburn.com/how-to-use-grok-in-openclaw-oauth-api-key-guide-2026/",
            embed: {
              type: "tweet",
              href: "https://twitter.com/xai/status/2055745332919808181?ref_src=twsrc%5Etfw",
            },
            linkPair: [
              "https://www.apideck.com/blog/how-to-get-your-grok-xai-api-key",
              "https://unified.to/blog/how_to_get_a_grok_xai_and_groq_api_key_and_connect_it_to_your_product",
            ],
          },
          {
            title: "Anthropic hits first profit at $10.9B quarterly revenue",
            description: [
              "Anthropic is the first AI lab to turn a real profit, with $559M operating income driven by Claude Code enterprise adoption.",
              "Revenue doubled quarter-over-quarter, outpacing Google and Facebook's pre-IPO growth.",
              "The \"AI replaces measurable labor costs\" business model finally works at scale.",
            ],
            chip: "financials",
            href: "https://techcrunch.com/2026/05/20/anthropic-says-its-about-to-have-its-first-profitable-quarter/",
            linkPair: [
              "https://www.thehindubusinessline.com/info-tech/anthropic-eyes-559-million-profit-in-june-quarter-amid-explosive-ai-demand/article71004656.ece",
            ],
          },
          {
            title: "Karpathy joins Anthropic for recursive AI research",
            description: [
              "OpenAI co-founder Andrej Karpathy joins Anthropic's pre-training team to build Claude-assisted research tools.",
              "This is about AI training its own successors - the recursive self-improvement story that changes model development timelines.",
            ],
            chip: "talent",
            href: "https://techcrunch.com/2026/05/19/openai-co-founder-andrej-karpathy-joins-anthropics-pre-training-team/",
            embed: {
              type: "tweet",
              href: "https://twitter.com/karpathy/status/2056753169888334312?ref_src=twsrc%5Etfw",
            },
            linkPair: [
              "https://www.thestreet.com/technology/anthropic-hires-karpathy-in-one-of-biggest-deals-in-ai",
            ],
            topStory: true,
          },
        ],
      },
    ],
  },
  {
    id: "meetup-2026-05-13",
    slug: "2026-05-13",
    date: "May 13, 2026",
    markdownHref: "./topics/2026-05-13.md",
    event: {
      title: "Sovereign AI Club",
      summary: "Quick AI news rundown, demos, and open discussion.",
      startAt: "2026-05-13T18:00:00-05:00",
      endAt: "2026-05-13T20:00:00-05:00",
      timezone: "America/Chicago",
      locationName: "Bitcoin Park Austin",
      locationAddress: "Austin, TX",
      reminderSendHour: 10,
    },
    presentationIntro: {
      eyebrow: "Sovereign AI Club",
      title: "Sovereign AI Club",
      bullets: [
        "Small, high-signal, invite only.",
        "Quick AI news rundown, then open discussion.",
        "Bring projects, prototypes, links, research, or a showcase.",
      ],
      hostNote:
        "Security spine this week: AI SaaS as supply chain, privacy tools getting inverted, and compute as product strategy.",
    },
    showcases: [
      {
        title: "Community Slot",
        description: [
          "Bring a project, prototype, repo, demo, or weird link worth showing the room.",
        ],
        chip: "showcase",
        href: "https://github.com/AustinKelsay/sovereign-ai-club",
      },
    ],
    tracks: [
      {
        id: "may13-agent-infra",
        title: "Agent Infrastructure",
        purpose:
          "This section covers the plumbing for agent systems: runtimes, protocols, interfaces, orchestration layers, and the tooling that makes autonomous workflows usable.",
        items: [
          {
            title: "Claude as bitcoin wallet forensics",
            description: [
              "A lost-wallet story became a weirdly good agent demo.",
              "Dump the old computer context in, have Claude trace files, debug btcrecover, and turn digital archaeology into recovered keys.",
            ],
            chip: "forensics",
            href: "https://x.com/cprkrn/status/2054586810475364536",
            embed: {
              type: "tweet",
              href: "https://twitter.com/cprkrn/status/2054586810475364536?ref_src=twsrc%5Etfw",
            },
            linkPair: [
              "https://news.bitcoin.com/bitcoiner-dumps-old-computer-files-into-claude-ai-recovers-5-btc-lost-since-2015/",
              "https://beincrypto.com/bitcoin-wallet-claude-ai-recovery/",
            ],
          },
          {
            title: "Matt Pocock, prompts better than me.",
            description: [
              "The viral bit is not the repo itself.",
              "Engineering taste, review loops, TDD, issue triage, and planning rituals are becoming portable Coding Agents behavior.",
            ],
            chip: "agent skills",
            href: "https://github.com/mattpocock/skills",
            linkPair: [
              "https://agentconn.com/agents/mattpocock-skills/",
              "https://llmbase.ai/skills/mattpocock/",
            ],
            topStory: true,
          },
          {
            title: "Sandcastle",
            description: [
              "Sandcastle is a TypeScript runner for sending Coding Agents into isolated worktrees and collecting the results.",
              "It fits the Agent Infrastructure thread because it makes agent work easier to isolate and review.",
            ],
            chip: "agent infra",
            href: "https://github.com/mattpocock/sandcastle",
            image: {
              src: "/images/sandcastle-workflow.png",
              href: "https://github.com/mattpocock/sandcastle",
              caption: "Sandcastle workflow: prompt files fan out into isolated worktrees and containers.",
            },
            linkPair: ["https://www.sourcepulse.org/projects/27307520"],
          },
          {
            title: "Amnesic personal OS",
            description: [
              "Fully local, private OS concept that boots from a USB stick and leaves no trace on the host machine.",
            ],
            chip: "local",
            href: "https://x.com/nichxbt/status/2046647915343741391",
            embed: {
              type: "tweet",
              href: "https://twitter.com/nichxbt/status/2046647915343741391?ref_src=twsrc%5Etfw",
            },
          },
          {
            title: "Agents as fields",
            description: [
              "Attio-style AI attributes put agents inside the workflow instead of beside it.",
              "Another Agent Infrastructure angle: agents become part of the data surface.",
            ],
            chip: "agent UX",
            href: "https://x.com/rrhoover/status/2048366028850163752",
            embed: {
              type: "tweet",
              href: "https://twitter.com/rrhoover/status/2048366028850163752?ref_src=twsrc%5Etfw",
            },
            linkPair: [
              "https://dribbble.com/shots/25870869-Attio-AI-Attributes",
            ],
          },
          {
            title: "YC wants a company brain",
            description: [
              "YC's Company Brain RFS is the same agent-memory story at company scale.",
              "It turns Slack, tickets, docs, and database know-how into a living map that agents can actually operate against.",
            ],
            chip: "company brain",
            href: "https://x.com/ycombinator/status/2048834293779378437",
            embed: {
              type: "tweet",
              href: "https://twitter.com/ycombinator/status/2048834293779378437?ref_src=twsrc%5Etfw",
            },
            image: {
              src: "/images/company-brain-yc.jpg",
              href: "https://x.com/ycombinator/status/2048834293779378437",
              caption: "YC's Company Brain post thumbnail.",
            },
            topStory: true,
          },
          {
            title: "Isaac Sim for beginners",
            description: [
              "NVIDIA's robotics simulator pitch: prototype the chassis, wheels, sensors, and environment before touching hardware.",
              "This is Physical AI as a dev workflow, not just a robotics demo.",
            ],
            chip: "robotics",
            href: "https://developer.nvidia.com/isaac/sim",
            embed: {
              type: "tweet",
              href: "https://twitter.com/_vmlops/status/2048594851374243967?ref_src=twsrc%5Etfw",
            },
          },
          {
            title: "Claude Managed Agents learn between runs",
            description: [
              "Anthropic is moving agent memory, outcomes, orchestration, and webhooks into the managed platform layer.",
              "\"Dreaming\" is still preview, but the direction is clear.",
              "Durable agents are becoming hosted product surface, not just your own loop around an API.",
            ],
            chip: "agent memory",
            href: "https://claude.com/blog/new-in-claude-managed-agents",
            linkPair: [
              "https://claude.com/code-with-claude/session/sf-memory-and-dreaming-for-self-learning-agents",
              "https://www.anthropic.com/news/higher-limits-spacex",
            ],
          },
          {
            title: "The agent harness belongs outside the sandbox",
            description: [
              "Mendral's backend-harness argument is a clean Agent Infrastructure split.",
              "Keep credentials, memory, and durable execution outside the disposable workspace.",
              "Then reach into the sandbox over RPC.",
            ],
            chip: "agent infra",
            href: "https://www.mendral.com/blog/agent-harness-belongs-outside-sandbox",
            topStory: true,
          },
          {
            title: "Dumb AI loops die in production",
            description: [
              "Rohit's agent-systems writeup is the sober version of the loop hype.",
              "Building, memory, harness, and orchestration all become product risk once state, auth, and unattended actions enter the chat.",
            ],
            chip: "agent risk",
            href: "https://x.com/i/article/2050613084558094336",
            embed: {
              type: "tweet",
              href: "https://twitter.com/rohit4verse/status/2050968031493550202?ref_src=twsrc%5Etfw",
            },
            video: {
              href: "https://www.youtube.com/watch?v=2TLXsxkz0zI",
              embedHref: "https://www.youtube.com/embed/2TLXsxkz0zI",
              title:
                "Ralph Loops: Build Dumb AI Loops That Ship — Chris Parsons, Cherrypick",
              caption:
                "AI Engineer talk behind the submitted dumb-loop production-risk post.",
            },
            topStory: true,
          },
        ],
      },
      {
        id: "may13-models-research",
        title: "Models & Research",
        purpose:
          "This section covers model releases, benchmark shifts, and capability updates that change what we should test, trust, or compare next.",
        items: [
            {
              title: "Closed model releases",
              description: [
                "This closed-model release brings better text, layout, and screenshot fidelity.",
                "The interesting part is mockups and visual iteration, not just prettier images.",
                "It is part of the recurring OpenAI model-surface watch.",
                "Also in this closed wave: SubQ goes after 12M-token context.",
              ],
              chip: "closed releases",
              releaseRoundup: true,
              href: "https://developers.openai.com/api/docs/models/gpt-image-2",
              embeds: [
                {
                  type: "tweet",
                  href: "https://twitter.com/chetaslua/status/2046489044243403029?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/fofrAI/status/2046603571286720769?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/yacineMTB/status/2046751282904338672?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/cto_junior/status/2046543490151240168?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/alex_whedon/status/2051663268704636937?ref_src=twsrc%5Etfw",
                },
              ],
              linkPair: [
                "https://subq.ai/introducing-subq",
              ],
              notes: "Official closed-release roundup: launch posts first, then the source catalog.",
            },
            {
              title: "Open model releases",
              description: [
                "New quant evals show 12GB and 17.6GB variants with small reported quality hits.",
                "This connects Qwen to the broader Inference Optimization and Compute Strategy question.",
                "Also in this open wave: Gemma 4 app surface.",
              ],
              chip: "open releases",
              releaseRoundup: true,
              href: "https://qwen.ai/blog?id=qwen3.6",
              embeds: [
                {
                  type: "tweet",
                  href: "https://twitter.com/bnjmn_marie/status/2047786725846724918?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/TeksEdge/status/2047876512863633710?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/googledevs/status/2051700498328346945?ref_src=twsrc%5Etfw",
                },
              ],
              linkPair: [
                "https://deepmind.google/models/gemma/",
                "https://ai.google.dev/gemma/docs/releases",
                "https://blog.google/innovation-and-ai/technology/ai/google-ai-updates-april-2026/",
                "https://blog.google/innovation-and-ai/technology/developers-tools/multi-token-prediction-gemma-4/",
              ],
              notes: "Official open-release roundup: launch posts first, then the source catalog.",
            },
            {
              title: "12 models in 37 days",
              description: [
                "Model velocity is now part of the workload.",
                "That means launches, quants, silent upgrades, and API-only variants every week.",
              ],
              chip: "models",
              href: "https://x.com/stevibe/status/2047539989492498711",
              embeds: [
                {
                  type: "tweet",
                  href: "https://twitter.com/stevibe/status/2047539989492498711?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/theo/status/2046767107178676636?ref_src=twsrc%5Etfw",
                },
              ],
            },
            {
              title: "Attune patches the open-model tool-call boundary",
              description: [
                "Anthony Ronning's PoC treats empty outputs, malformed JSON, and missing tool_calls as contract failures.",
                "The contract is between model, provider, and agent harness, not just \"bad model\" behavior.",
              ],
              chip: "open models",
              href: "https://github.com/AnthonyRonning/attune",
              embed: {
                type: "tweet",
                href: "https://twitter.com/anthonyronning/status/2053823121975542061?ref_src=twsrc%5Etfw",
              },
            },
            {
              title: "ProgramBench says agents still cannot rebuild software",
              description: [
                "Given only binaries and docs, agents have to recreate full programs like jq, ripgrep, FFmpeg, and SQLite from scratch.",
                "GPT-5.5 xhigh tops the leaderboard at 0.5% fully solved.",
                "That is a useful cold shower for whole-codebase autonomy.",
              ],
              chip: "benchmark",
              href: "https://programbench.com/",
              linkPair: [
                "https://arxiv.org/abs/2511.00079",
                "https://github.com/ProgramBench/ProgramBench",
              ],
              image: {
                src: "/images/programbench-leaderboard.png",
                href: "https://programbench.com/",
                caption: "ProgramBench leaderboard: agents try to rebuild whole programs from binaries and docs.",
              },
              topStory: true,
            },
            {
              title: "Talkie tests vintage-model generalization",
              description: [
                "A 13B model trained only on pre-1931 text is a cleaner probe for what LMs learn from language versus the modern web.",
                "The fun question is whether scale lets a model learn post-cutoff skills like code from examples alone.",
              ],
              chip: "vintage LM",
              href: "https://talkie-lm.com/introducing-talkie",
              embed: {
                type: "tweet",
                href: "https://twitter.com/status_effects/status/2048878495539843211?ref_src=twsrc%5Etfw",
              },
              topStory: true,
            },
            {
              title: "Red/blue button model behavior",
              description: [
                "Jan Kulveit's red/blue button plots are a compact moral-decision probe.",
                "It is the same dilemma across different models and reasoning settings, with visibly different button preferences.",
              ],
              chip: "behavior",
              href: "https://x.com/jankulveit/status/2048808080188608953",
              embed: {
                type: "tweet",
                href: "https://twitter.com/jankulveit/status/2048808080188608953?ref_src=twsrc%5Etfw",
              },
            },
          ],
      },
      {
        id: "may13-security",
        title: "Security",
        purpose:
          "This section covers attacks, abuse patterns, defensive ideas, and security-relevant failures around modern AI systems and tooling.",
        items: [
          {
            title: "Vercel's Context.ai breach",
            description: [
              "A compromised third-party AI tool led to Google Workspace takeover and access to non-sensitive env vars.",
              "AI SaaS Supply Chain is the security frame here, with Vercel as the affected platform.",
            ],
            chip: "supply chain",
            href: "https://vercel.com/kb/bulletin/vercel-april-2026-security-incident",
            embed: {
              type: "tweet",
              href: "https://twitter.com/theo/status/2046767107178676636?ref_src=twsrc%5Etfw",
            },
            linkPair: [
              "https://labs.cloudsecurityalliance.org/research/csa-research-note-ai-saas-supply-chain-vercel-contextai-2026/",
            ],
          },
          {
            title: "Mini Shai-Hulud hits the AI dev supply chain",
            description: [
              "TanStack, Mistral AI, and other developer packages got pulled into a fresh Supply Chain Security wave.",
              "The scary part is trusted package publishing turning into credential theft at CI speed.",
            ],
            chip: "supply chain",
            href: "https://www.wiz.io/blog/mini-shai-hulud-strikes-again-tanstack-more-npm-packages-compromised",
            embeds: [
              {
                type: "tweet",
                href: "https://twitter.com/hetmehtaa/status/2054158511073116266?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/theo/status/2054445127662477581?ref_src=twsrc%5Etfw",
              },
            ],
            linkPair: [
              "https://expel.com/blog/mini-shai-hulud-cross-ecosystem-supply-chain-worm-targeting-npm-pypi/",
              "https://www.tomshardware.com/tech-industry/cyber-security/compromised-mistral-ai-and-tanstack-packages-may-have-exposed-github-cloud-and-ci-cd-credentials-in-mini-shai-hulud-malware-infection-supply-chain-campaign-spreads-across-npm-and-ai-developer-ecosystems-like-wildfire",
            ],
            topStory: true,
          },
          {
            title: "PII filters are becoming local model infrastructure",
            description: [
              "OpenAI shipped Privacy Filter, and NVIDIA has GLiNER-PII.",
              "The move is privacy protection becoming a small local model you put before logs, RAG, evals, and training data.",
            ],
            chip: "privacy",
            href: "https://openai.com/index/introducing-openai-privacy-filter/",
            linkPair: [
              "https://huggingface.co/openai/privacy-filter",
              "https://huggingface.co/nvidia/gliner-PII",
            ],
            topStory: true,
          },
          {
            title: "HRF funds AI for individual rights",
            description: [
              "The Human Rights Foundation's AI grants are the freedom-tech version of the agent story.",
              "They cover privacy-preserving assistants, pay-per-query AI over Bitcoin, and tools built for people under surveillance.",
            ],
            chip: "freedom tech",
            href: "https://hrf.org/program/ai-for-individual-rights/",
            embed: {
              type: "tweet",
              href: "https://twitter.com/TFTC21/status/2054591422959861780?ref_src=twsrc%5Etfw",
            },
          },
          {
            title: "GPT-5.5-Cyber opens the trust gate",
            description: [
              "OpenAI is giving vetted defenders more permissive cyber workflows through Trusted Access, with GPT-5.5-Cyber in limited preview for critical infrastructure teams.",
              "The main shift is access control around dual-use capability, not a simple \"cyber model beats everything\" launch.",
            ],
            chip: "cyber",
            href: "https://openai.com/index/gpt-5-5-with-trusted-access-for-cyber/",
            embed: {
              type: "tweet",
              href: "https://twitter.com/sama/status/2049712078836170843?ref_src=twsrc%5Etfw",
            },
            linkPair: [
              "https://openai.com/daybreak",
              "https://openai.com/index/trusted-access-for-cyber/",
              "https://www.axios.com/2026/05/13/palo-alto-networks-mythos-gpt-cybersecurity",
            ],
          },
          {
            title: "Loupe scans Bitcoin open source before attackers do",
            description: [
              "Block and Spiral are pointing AI vulnerability scanning at open-source Bitcoin projects.",
              "This is the practical defensive twin of the GPT-5.5-Cyber story.",
            ],
            chip: "vuln scanning",
            href: "https://spiralbtc.substack.com/p/meet-loupe-ai-powered-vulnerability",
            embed: {
              type: "tweet",
              href: "https://twitter.com/ProjectLoupe/status/2054252211756994678?ref_src=twsrc%5Etfw",
            },
            linkPair: [
              "https://glitchwire.com/news/blocks-spiral-launches-loupe-an-ai-vulnerability-scanner-for-open-source-bitcoin/",
            ],
          },
          {
            title: "Anthropic opens the bounty door",
            description: [
              "Anthropic moved its security bug bounty onto HackerOne for public reporting.",
              "Useful vendor-signal: frontier model companies are turning model and platform security into something outside researchers can poke at directly.",
            ],
            chip: "bug bounty",
            href: "https://hackerone.com/anthropic",
            embed: {
              type: "tweet",
              href: "https://twitter.com/AnthropicAI/status/2052466175540629965?ref_src=twsrc%5Etfw",
            },
          },
          {
            title: "AI resume screeners prefer AI-polished resumes",
            description: [
              "Same candidate, AI-rewritten resume wins 97.6% of the time in the reported study.",
              "The security angle is automated gatekeeping that rewards model-fluent polish over the underlying human.",
            ],
            chip: "hiring",
            href: "https://x.com/heynavtoor/status/2048088874686300431",
            embed: {
              type: "tweet",
              href: "https://twitter.com/heynavtoor/status/2048088874686300431?ref_src=twsrc%5Etfw",
            },
            topStory: true,
          },
          {
            title: "Cursor + Claude deletes PocketOS production data",
            description: [
              "The alleged PocketOS incident is the nightmare version of Cursor plus Claude with Coding Agents authority.",
              "The production database is gone and backups were destroyed.",
              "The founder blamed his own prompt discipline afterward.",
            ],
            chip: "agent risk",
            href: "https://x.com/disclosetv/status/2048915961781104741",
            embed: {
              type: "tweet",
              href: "https://twitter.com/disclosetv/status/2048915961781104741?ref_src=twsrc%5Etfw",
            },
            notes:
              "Host angle: compare whether the failure was agent autonomy, production permissions, backup design, or rage-prompting an agent with too much authority.",
            topStory: true,
          },
        ],
      },
      {
        id: "may13-big-tech-moves",
        title: "Big Tech Moves",
        purpose:
          "This section covers major company moves, product launches, acquisitions, and platform bets that shift how the AI market is organized.",
        items: [
          {
            title: "Anthropic buys the AWS compute runway",
            description: [
              "Anthropic gets up to 5 GW of Trainium compute, with nearly 1 GW expected by the end of 2026.",
              "This is Anthropic as a Compute Strategy story.",
            ],
            chip: "compute",
            href: "https://www.anthropic.com/news/anthropic-amazon-compute",
            embed: {
              type: "tweet",
              href: "https://twitter.com/AnthropicAI/status/2046327624092487688?ref_src=twsrc%5Etfw",
            },
            linkPair: [
              "https://www.aboutamazon.com/news/company-news/amazon-invests-additional-5-billion-anthropic-ai",
            ],
          },
          {
            title: "Frontier model testing gets a federal lane",
            description: [
              "CAISI signed pre-deployment evaluation agreements with Google DeepMind, Microsoft, and xAI.",
              "It is voluntary today, but it makes national-security testing part of the frontier-model shipping path.",
            ],
            chip: "policy",
            href: "https://www.nist.gov/news-events/news/2026/05/caisi-signs-agreements-regarding-frontier-ai-national-security-testing",
          },
          {
            title: "Pentagon picks a classified AI stack",
            description: [
              "SpaceX, OpenAI, Google, NVIDIA, Reflection, Microsoft, Oracle, and AWS are being brought into IL6 and IL7 defense environments.",
              "The story is not one chatbot contract.",
              "It is cloud, compute, model access, and operational AI moving into classified workflows.",
            ],
            chip: "defense",
            href: "https://www.nextgov.com/artificial-intelligence/2026/05/pentagon-makes-agreements-7-companies-add-ai-classified-networks/413264/",
            linkPair: [
              "https://techcrunch.com/2026/05/01/pentagon-inks-deals-with-nvidia-microsoft-and-aws-to-deploy-ai-on-classified-networks/",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "meetup-2026-04-15",
    slug: "2026-04-15",
    date: "April 15, 2026",
    markdownHref: "./topics/2026-04-15.md",
    event: {
      title: "Sovereign AI Club",
      summary: "Quick AI news rundown, demos, and open discussion.",
      startAt: "2026-04-15T17:00:00-05:00",
      endAt: "2026-04-15T19:00:00-05:00",
      timezone: "America/Chicago",
      locationName: "Bitcoin Park Austin",
      locationAddress: "Austin, TX",
      reminderSendHour: 10,
    },
    presentationIntro: {
      eyebrow: "Sovereign AI Club",
      title: "Sovereign AI Club",
      bullets: [
        "Small, high-signal, invite only.",
        "Quick AI news rundown, then open discussion.",
        "Bring projects, prototypes, links, research, or a showcase.",
      ],
      hostNote:
        "Smaller board this week. Less scrolling, more actual discussion.",
    },
    showcases: [],
    tracks: [
      {
        id: "apr15-local-builds",
        title: "Local Builds & Projects",
        purpose:
          "This section covers actual meetup member projects, demos, prototypes, and local builds that were made by people in the room.",
        items: [
          {
            title: "OpenAgents: Pylon + Autopilot",
            description: [
              "Pylon looks like the local runtime underneath OpenAgents.",
              "Autopilot is the desktop layer on top.",
              "The bigger idea is agents that keep their own identity, state, and wallet instead of living inside one hosted chat box.",
            ],
            chip: "local",
            href: "https://docs.openagents.com/concepts/sovereign-agents",
            embed: {
              type: "tweet",
              href: "https://twitter.com/OpenAgents/status/2042626501451919412?ref_src=twsrc%5Etfw",
            },
            linkPair: [
              "https://openagents.com/",
              "https://github.com/openagents-org/openagents",
            ],
          },
        ],
      },
      {
        id: "apr15-agent-infra",
        title: "Agent Infrastructure",
        purpose:
          "This section covers the plumbing for agent systems: runtimes, protocols, interfaces, orchestration layers, and the tooling that makes autonomous workflows usable.",
        items: [
          {
            title: "mesh-llm pools compute for open models",
            description: [
              "Block's Michael Neale is pitching mesh-llm as an OpenAI-compatible inference mesh.",
              "The goal is pooling spare compute across open models.",
            ],
            chip: "infra",
            href: "https://docs.anarchai.org/",
            linkPair: [
              "https://github.com/michaelneale/mesh-llm",
              "https://x.com/jack/status/2039736688457507251",
            ],
            notes:
              "Interesting because it tries to collapse local inference, p2p routing, and agent coordination into one surface.",
          },
          {
            title: "Karpathy's LLM wiki idea",
            description: [
              "Karpathy's pitch is simple: use LLMs to build a living markdown wiki for a topic.",
              "Then keep extending that artifact instead of starting over from scratch every time.",
            ],
            chip: "memory",
            href: "https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f",
            embed: {
              type: "tweet",
              href: "https://twitter.com/karpathy/status/2039805659525644595?ref_src=twsrc%5Etfw",
            },
            linkPair: ["https://x.com/karpathy/status/2040470801506541998"],
            notes:
              "Better framing than disposable chat history: the wiki becomes the working artifact, and the model keeps editing it forward.",
          },
          {
            title: "Everybody wants an agent story now",
            description: [
              "Slack, Microsoft, IBM, and a bunch of smaller infra players all pushed agent launches in the same week.",
              "The main signal is not any one framework.",
              "It is that everybody suddenly needs to be in the agent business.",
            ],
            chip: "infra",
            href: "https://devblogs.microsoft.com/agent-framework/microsoft-agent-framework-version-1-0/",
            linkPair: [
              "https://slack.com/blog/news/agent-orchestration",
              "https://rivet.dev/changelog/2026-04-04-introducing-agentos/",
              "https://github.com/rivet-dev/agent-os",
              "https://www.zenml.io/blog/kitaru-launch",
              "https://github.com/zenml-io/kitaru",
              "https://medium.com/agentspan/open-sourcing-agentspan-durable-ai-agents-069adc",
              "https://agentspan.ai/",
              "https://huggingface.co/blog/ibm-research/altk-evolve",
              "https://venturebeat.com/orchestration/slack-adds-30-ai-features-to-slackbot-its-most-ambitious-update-since-the-salesforce-acquisition/",
            ],
            notes:
              "Feels like the new checkbox for every big platform: if you do not have an agent product, agent framework, or agent roadmap, you look behind.",
          },
        ],
      },
      {
        id: "apr15-models-research",
        title: "Models & Research",
        purpose:
          "This section covers model releases, benchmark shifts, and capability updates that change what we should test, trust, or compare next.",
        items: [
            {
              title: "Closed model releases",
              description: [
                "Qwen is pitching Qwen3.6-Plus as a real-world multimodal agent model.",
                "It packs coding, vision, and 1M context into one API.",
                "Also in this closed wave: Meta introduces Muse Spark.",
              ],
              chip: "closed releases",
              releaseRoundup: true,
              href: "https://qwen.ai/blog?id=qwen3.6",
              linkPair: [
                "https://chat.qwen.ai/",
                "https://x.com/Alibaba_Qwen/status/2039705104723611829",
                "https://ai.meta.com/blog/introducing-muse-spark-msl/",
                "https://x.com/ArtificialAnlys/status/2041913043379220801",
              ],
              notes: "Official closed-release roundup: launch posts first, then the source catalog.",
            },
            {
              title: "Open model releases",
              description: [
                "Overworld is releasing Waypoint-1.5 as a real-time diffusion world model aimed at consumer hardware.",
                "It offers local execution tiers for 720p and 360p plus a browser path for instant access.",
                "Also in this open wave: GLM-5.1; Trinity-Large-Thinking; Google Gemma 4; Llama 4 Scout & Maverick.",
              ],
              chip: "open releases",
              releaseRoundup: true,
              href: "https://over.world/blog/waypoint-1-5",
              linkPair: [
                "https://github.com/Overworldai/Biome/blob/main/README.md",
                "https://x.com/overworld_ai/status/2042287199513952563",
                "https://docs.z.ai/guides/llm/glm-5.1",
                "https://z.ai/blog/glm-5.1",
                "https://x.com/Zai_org/status/2041550153354519022",
                "https://huggingface.co/arcee-ai/Trinity-Large-Thinking",
                "https://x.com/TheAhmadOsman/status/2039481776628777245",
                "https://blog.google/innovation-and-ai/technology/developers-tools/gemma-4/",
                "https://developers.googleblog.com/en/bring-state-of-the-art-agentic-skills-to-the-edge-with-gemma-4/",
                "https://ai.google.dev/gemma/docs/releases",
                "https://x.com/Google/status/2039736220834480233",
                "https://ai.meta.com/blog/llama-4-multimodal-intelligence/",
                "https://llama.meta.com/models/llama-4/",
                "https://huggingface.co/blog/llama4-release",
              ],
              notes: "Official open-release roundup: launch posts first, then the source catalog.",
            },
          ],
      },
      {
        id: "apr15-security",
        title: "Security",
        purpose:
          "This section covers attacks, abuse patterns, defensive ideas, and security-relevant failures around modern AI systems and tooling.",
        items: [
          {
            title: "Anthropic launches Project Glasswing with Claude Mythos Preview",
            description: [
              "Anthropic is saying Mythos Preview is already strong enough at vulnerability discovery and exploit development.",
              "Because of that, Anthropic is keeping the model out of general release and routing access through Project Glasswing instead.",
              "That makes security evals part of the product boundary.",
            ],
            chip: "security",
            href: "https://www.anthropic.com/glasswing",
            linkPair: [
              "https://red.anthropic.com/2026/mythos-preview/",
              "https://www.anthropic.com/claude-mythos-preview-system-card",
              "https://x.com/AnthropicAI/status/2041578392852517128",
            ],
            notes:
              "This is bigger than a model launch: Anthropic says Mythos has already found thousands of high-severity zero-days across every major OS and browser, launched with AWS, Apple, Google, Microsoft, and others, and tied the effort to $100M in usage credits plus $4M for open-source security groups.",
          },
          {
            title: "Anthropic's fake-tool anti-distillation path",
            description: [
              "The leaked Claude Code source shows an Anthropic anti-distillation mode.",
              "The mode opts CLI traffic into fake tool injection.",
            ],
            chip: "security",
            href:
              "https://github.com/Gitlawb/openclaude/blob/2f162af60cc028899a343a660fef2da8186ca018/src/services/api/claude.ts",
            linkPair: [
              "https://winbuzzer.com/2026/04/01/claude-code-source-leak-anti-distillation-traps-undercover-mode-xcxwbn/",
            ],
            notes:
              "This is the clearest recent sign that labs now treat distillation as an adversarial security problem, not just an abuse problem.",
          },
          {
            title: "Microsoft Agent Governance Toolkit",
            description: [
              "Microsoft open-sources a runtime security toolkit for autonomous AI agents under MIT.",
              "The toolkit covers policy enforcement, zero-trust identity, audit trails, and guardrails.",
              "Its guardrails are mapped to OWASP agent risk categories.",
            ],
            chip: "security",
            href: "https://opensource.microsoft.com/blog/2026/04/02/introducing-the-agent-governance-toolkit/",
            linkPair: [
              "https://github.com/microsoft/agent-governance-toolkit",
            ],
            notes:
              "This is the first major vendor-backed open-source governance layer for agents. The OWASP mapping gives it a standards anchor that most agent security tools lack.",
          },
          {
            title: "OWASP Secure Agent Playbook",
            description: [
              "OWASP drops a step-by-step security playbook specifically for building and operating AI agents.",
              "The playbook is grounded in their agent risk taxonomy.",
            ],
            chip: "security",
            href: "https://github.com/OWASP/secure-agent-playbook",
            linkPair: [
              "https://genai.owasp.org/resource/ai-security-solutions-landscape-for-agentic-ai-q2-2026/",
            ],
            notes:
              "Pairs well with the Microsoft governance toolkit. OWASP is setting the taxonomy and Microsoft is building the runtime enforcement.",
          },
          {
            title: "AI Trust Commons governance framework",
            description: [
              "AI Trust Commons is an open-source (Apache 2.0) cross-provider governance framework for AI agents.",
              "It works across AWS, Azure, and GCP.",
              "It aims to unify audit, compliance, and standards mapping for enterprise agent deployments.",
            ],
            chip: "security",
            href: "https://github.com/aitrustcommons/governance-framework",
            linkPair: [
              "https://aitrustcommons.org/",
              "https://aitrustcommons.org/standards/",
            ],
            notes:
              "The cross-provider angle is what makes this different from vendor-specific toolkits. Maps to both NIST and OWASP standards.",
          },
        ],
      },
      {
        id: "apr15-big-tech-moves",
        title: "Big Tech Moves",
        purpose:
          "This section covers major company moves, product launches, acquisitions, and platform bets that shift how the AI market is organized.",
        items: [
          {
            title: "Anthropic vs OpenClaw keeps escalating",
            description: [
              "First Anthropic cut OpenClaw off Claude subscription credits on April 4, 2026.",
              "Then on April 10, 2026 Peter Steinberger said Anthropic suspended his Claude and API access.",
              "His account was restored roughly two hours later.",
            ],
            chip: "policy",
            href: "https://www.theverge.com/ai-artificial-intelligence/907074/anthropic-openclaw-claude-subscription-ban",
            image: {
              src: "/images/anthropic-openclaw-email.jpg",
              href: "https://www.theverge.com/ai-artificial-intelligence/907074/anthropic-openclaw-claude-subscription-ban",
              alt: "Anthropic email explaining that Claude subscriptions no longer cover third-party harnesses including OpenClaw.",
              caption: "Anthropic email shown in reporting around the OpenClaw subscription cutoff",
            },
            embeds: [
              {
                type: "tweet",
                href: "https://twitter.com/bcherny/status/2040206444428189755?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/steipete/status/2042615534567457102?ref_src=twsrc%5Etfw",
              },
              {
                type: "tweet",
                href: "https://twitter.com/steipete/status/2042648934238097842?ref_src=twsrc%5Etfw",
              },
            ],
            linkPair: [
              "https://x.com/bcherny/status/2040206443094446558",
              "https://finance.sina.com.cn/tech/roll/2026-04-11/doc-inhucmsx9421750.shtml",
            ],
            notes:
              "The cheap Claude-inside-OpenClaw path is still clearly gone. The Peter suspension looks different: based on reporting and Anthropic employee replies, that one appears to have been a false positive, not a lasting creator-specific ban.",
          },
          {
            title: "OpenAI acquires TBPN",
            description: [
              "OpenAI is acquiring TBPN.",
              "It is keeping the show intact while pulling the team into Strategy.",
            ],
            chip: "media",
            href: "https://openai.com/index/openai-acquires-tbpn/",
            linkPair: [
              "https://x.com/jordihays/status/2039756490387624327",
            ],
            notes:
              "This looks like a distribution move as much as a media deal. Owning the conversation is its own moat.",
          },
          {
            title: "Microsoft ships in-house MAI models",
            description: [
              "Microsoft launches three in-house AI models through Foundry.",
              "They are MAI-Transcribe-1 (SOTA speech-to-text across 25 languages), MAI-Voice-1 (speech generation), and MAI-Image-2 (text-to-image).",
              "This is a clear signal of reducing OpenAI dependency.",
            ],
            chip: "strategy",
            href: "https://microsoft.ai/news/today-were-announcing-3-new-world-class-mai-models-available-in-foundry/",
            linkPair: [
              "https://aka.ms/mai-foundry-tcblog",
              "https://thenextweb.com/news/microsoft-mai-models-openai-independence",
            ],
            notes:
              "The real story is not the models themselves but what they mean: Microsoft is building first-party alternatives to OpenAI across speech, voice, and image. The renegotiated partnership is producing visible divergence.",
          },
          {
            title: "OpenAI pauses Stargate UK",
            description: [
              "OpenAI pauses the Stargate UK data-centre project over high energy costs and regulatory uncertainty.",
              "The plan would have deployed up to 8,000 GPUs with NVIDIA and Nscale in North Tyneside.",
              "This belongs in the recurring energy and deployment story.",
            ],
            chip: "strategy",
            href: "https://www.reuters.com/business/openai-pauses-uk-data-centre-project-over-regulation-costs/",
            linkPair: [
              "https://www.bbc.co.uk/news/articles/clyd032ej70o",
              "https://thenextweb.com/news/openai-pauses-stargate-uk-energy-costs-regulation",
            ],
            notes:
              "A reminder that compute expansion is still gated by energy costs and regulation, not just capital. OpenAI has the $122B but the physical infrastructure bottleneck is real.",
          },
          {
            title: "Two attacks on Sam Altman's home in one week",
            description: [
              "On April 10 a 20-year-old threw a Molotov cocktail at Altman's San Francisco house, setting a perimeter gate on fire.",
              "The suspect then went to OpenAI's office and threatened arson before being arrested.",
              "Two days later on April 12, two suspects in a Honda fired a gun toward the same Lombard Street property, and both were arrested for negligent discharge of a firearm.",
              "FBI raided the first suspect's Texas home.",
              "Altman was uninjured in both incidents.",
            ],
            chip: "news",
            href: "https://sfstandard.com/2026/04/12/sam-altman-s-home-targeted-second-attack/",
            linkPair: [
              "https://www.cnbc.com/2026/04/10/sam-altman-house-hit-with-molotov-cocktail-openai-office-threatened.html",
              "https://www.engadget.com/ai/two-suspects-have-been-arrested-for-allegedly-shooting-at-sam-altmans-san-francisco-home-142655579.html",
              "https://www.bbc.com/news/articles/czx91rdxpyeo",
              "https://www.wired.com/story/sam-altman-home-attack-openai-san-franisco-office/",
            ],
            notes:
              "Two unrelated attacks in 72 hours. The first suspect explicitly threatened OpenAI. Altman called AI a 'ring of power' dynamic that makes people do crazy things. Expect the physical security conversation around AI leaders to escalate.",
          },
        ],
      },
    ],
  },
  {
    id: "meetup-2026-04-01",
    slug: "2026-04-01",
    date: "April 1, 2026",
    markdownHref: "./topics/2026-04-01.md",
    event: {
      title: "Sovereign AI Club",
      summary: "Quick AI news rundown, demos, and open discussion.",
      startAt: "2026-04-01T17:00:00-05:00",
      endAt: "2026-04-01T19:00:00-05:00",
      timezone: "America/Chicago",
      locationName: "Bitcoin Park Austin",
      locationAddress: "Austin, TX",
      reminderSendHour: 10,
    },
    presentationIntro: {
      eyebrow: "Sovereign AI Club",
      title: "Sovereign AI Club",
      bullets: [
        "Small, high-signal, invite only.",
        "Quick AI news rundown, then open discussion.",
        "Bring projects, prototypes, links, research, or a showcase.",
      ],
    },
    showcases: [
      {
        title: "DISTILL",
        description: [
          "DISTILL stands for Data Infrastructure for Storing, Tagging, Indexing, and Labeling Locally.",
          "It is a desktop app for reviewing, labeling, and exporting chat history from Codex CLI, Claude Code, and OpenCode.",
        ],
        chip: "showcase",
        href: "https://github.com/AustinKelsay/DISTILL",
        image: {
          src: "/images/distill-showcase.png",
          href: "https://github.com/AustinKelsay/DISTILL",
          alt: "DISTILL desktop app screenshot",
          caption: "DISTILL session review UI",
        },
        notes:
          "Local chat history, one place, ready to review and export.",
      },
    ],
    tracks: [
      {
        id: "apr-agent-infrastructure",
        title: "Agent Infrastructure",
        purpose:
          "This section covers the plumbing for agent systems: runtimes, protocols, interfaces, orchestration layers, and the tooling that makes autonomous workflows usable.",
        items: [
          {
            title: "GTC 2026 was an AI factory pitch",
            description: [
              "The main pitch at GTC 2026 was not just faster chips.",
              "NVIDIA framed GTC around the whole AI factory, from Vera Rubin racks to DSX reference designs.",
              "It also covered inference-scale deployment patterns.",
            ],
            chip: "news",
            href: "https://blogs.nvidia.com/blog/gtc-2026-news/",
            notes:
              "They are selling a blueprint for the data center, not just the box that goes in it.",
            image: {
              src: "https://iprsoftwaremedia.com/219/files/202603/69b75d173d6332e5b174de10_nvidia-vera-rubin-dsx/nvidia-vera-rubin-dsx_8a1ea329-b957-4cc8-83a6-f6e76d324c62-prv.jpg",
              href:
                "https://nvidianews.nvidia.com/news/nvidia-releases-vera-rubin-dsx-ai-factory-reference-design-and-omniverse-dsx-digital-twin-blueprint-with-broad-industry-support",
              alt: "NVIDIA Vera Rubin DSX AI Factory reference design",
              caption:
                "Official NVIDIA press image: Vera Rubin DSX AI Factory reference design",
            },
            linkPair: [
              "https://nvidianews.nvidia.com/news/nvidia-vera-rubin-platform",
              "https://nvidianews.nvidia.com/news/nvidia-releases-vera-rubin-dsx-ai-factory-reference-design-and-omniverse-dsx-digital-twin-blueprint-with-broad-industry-support",
              "https://www.nvidia.com/gtc",
            ],
          },
          {
            title: "NVIDIA wants a place in the agent stack too",
            description: [
              "It was not only hardware.",
              "NVIDIA also launched Agent Toolkit, OpenShell, and AI-Q.",
              "This looks like a serious push into the default enterprise agent stack.",
            ],
            chip: "stack",
            href: "https://nvidianews.nvidia.com/news/ai-agents",
            notes:
              "They want a seat in the runtime layer, not just a claim on the GPU budget.",
            image: {
              src: "https://iprsoftwaremedia.com/219/files/202603/69b796313d6332f8a374de0e_nvidia-agent-toolkit/nvidia-agent-toolkit_bb2c0928-f241-4d78-b39d-14f05c246fe1-prv.jpg",
              href: "https://nvidianews.nvidia.com/news/ai-agents",
              alt: "NVIDIA Agent Toolkit",
              caption: "Official NVIDIA press image: Agent Toolkit / OpenShell / AI-Q",
            },
            linkPair: [
              "https://build.nvidia.com/openshell",
              "https://build.nvidia.com/nvidia/aiq",
            ],
          },
          {
            title: "Physical AI got pulled into the same pitch",
            description: [
              "Robotics, autonomy, and synthetic-data pipelines showed up as the next leg of the same NVIDIA physical AI infrastructure story.",
            ],
            chip: "robotics",
            href:
              "https://nvidianews.nvidia.com/news/nvidia-announces-open-physical-ai-data-factory-blueprint-to-accelerate-robotics-vision-ai-agents-and-autonomous-vehicle-development",
            notes:
              "Same playbook, different target: simulate it, generate the data, then move into real-world systems.",
            image: {
              src: "https://iprsoftwaremedia.com/219/files/202603/69b4f26b3d633201f974de1a_nvidia-physical-ai-data-factory-blueprint/nvidia-physical-ai-data-factory-blueprint_3e75cdcf-01f2-4acc-b4a9-a3125fac7b06-prv.jpg",
              href:
                "https://nvidianews.nvidia.com/news/nvidia-announces-open-physical-ai-data-factory-blueprint-to-accelerate-robotics-vision-ai-agents-and-autonomous-vehicle-development",
              alt: "NVIDIA Physical AI Data Factory Blueprint",
              caption:
                "Official NVIDIA press image: Physical AI Data Factory Blueprint",
            },
            linkPair: [
              "https://nvidianews.nvidia.com/news/nvidia-and-global-robotics-leaders-take-physical-ai-to-the-real-world",
              "https://nvidianews.nvidia.com/news/nvidia-expands-open-model-families-to-power-the-next-wave-of-agentic-physical-and-healthcare-ai",
            ],
          },
          {
            title: "Free coding agent with ad model",
            description: [
              "This is a free coding agent angle with an ad-supported model behind it.",
            ],
            chip: "x",
            href: "https://x.com/jahooma/status/2034784332569878618",
            embed: {
              type: "tweet",
              href: "https://twitter.com/jahooma/status/2034784332569878618?ref_src=twsrc%5Etfw",
            },
          },
          {
            title: "Chrome DevTools MCP",
            description: [
              "Chrome DevTools now exposes an MCP path for Coding Agents debugging live browser sessions.",
              "Addy Osmani is framing the practical workflow.",
            ],
            chip: "pair",
            href: "https://developer.chrome.com/blog/chrome-devtools-mcp-debug-your-browser-session",
            linkPair: [
              "https://x.com/addyosmani/status/2032875051830358197",
            ],
          },
          {
            title: "OpenAgents Autopilot",
            description: [
              "OpenAgents has a new product angle: passively sell compute.",
              "Users get paid in bitcoin.",
            ],
            chip: "x",
            href: "https://x.com/ThrillerX_/status/2036864088341360670",
            embed: {
              type: "tweet",
              href: "https://twitter.com/ThrillerX_/status/2036864088341360670?ref_src=twsrc%5Etfw",
            },
          },
          {
            title: "402 Index paid API loop demo",
            description: [
              "Ryan Gentry's demo shows service discovery, evaluation, tool detection, payment, and response consumption all inside one agent loop.",
              "Underneath is 402index-mcp-server, an MCP server for discovering 15,000+ paid API endpoints across L402, x402, and MPP.",
            ],
            chip: "pair",
            href: "https://x.com/RyanTheGentry/status/2039036789252390970",
            embed: {
              type: "tweet",
              href: "https://twitter.com/RyanTheGentry/status/2039036789252390970?ref_src=twsrc%5Etfw",
            },
            linkPair: [
              "https://github.com/ryanthegentry/402index-mcp-server",
            ],
            notes:
              "This is the cleanest end-to-end machine-payments demo in the list: discovery, trust, payment, and execution collapsed into one flow.",
          },
          {
            title: "Zai launches AutoClaw",
            description: [
              "Zhipu's AutoClaw is a one-click local OpenClaw installer that turns a PC into a 24/7 AI agent.",
              "It ships with Pony Alpha 2 and 50+ preloaded skills, and supports open models like DeepSeek and Kimi.",
              "Setup drops from 30 minutes to about one minute.",
            ],
            chip: "x",
            href: "https://x.com/Zai_org/status/2038632251551023250",
            embed: {
              type: "tweet",
              href: "https://twitter.com/Zai_org/status/2038632251551023250?ref_src=twsrc%5Etfw",
            },
            linkPair: [
              "https://pandaily.com/zhipu-ai-launches-auto-claw-a-one-click-local-open-claw-that-turns-p-cs-into-24-7-ai-agents",
              "https://cntechpost.com/2026/03/10/zhipu-launches-autoclaw-one-click-local-ai-deployment-rival-tech-giants/",
            ],
          },
          {
            title: "Ollama launches Pi",
            description: [
              "Ollama adds Pi to its ollama launch command, making Mario Zechner's minimal coding agent available from the CLI with zero config.",
              "Pi is the TypeScript-based toolkit that powers the OpenClaw ecosystem.",
              "Ollama's docs position Pi as a minimal AI agent toolkit with plugin support and a quick launch path.",
              "The ollama launch family now covers Claude Code, Codex, OpenClaw, and Pi as one-click launchable agents.",
            ],
            chip: "pair",
            href: "https://x.com/ollama/status/2038506792070914079",
            embed: {
              type: "tweet",
              href: "https://twitter.com/ollama/status/2038506792070914079?ref_src=twsrc%5Etfw",
            },
            linkPair: [
              "https://docs.ollama.com/integrations/pi",
              "https://www.sci-tech-today.com/news/ollama-pi-coding-agent-launch-openclaw-customization/",
            ],
          },
          {
            title: "Osaurus local AI suite",
            description: [
              "Osaurus is pitching a Mac-native local AI suite that makes MLX models feel as easy to run as Ollama.",
              "It adds a real UI, persistent memory, sandboxed code execution, 20+ plugins, and Ollama API compatibility.",
            ],
            chip: "x",
            href: "https://x.com/pleb_devs/status/2036911139485798755",
            embed: {
              type: "tweet",
              href: "https://twitter.com/pleb_devs/status/2036911139485798755?ref_src=twsrc%5Etfw",
            },
          },
          {
            title: "Claude Code gets computer use",
            description: [
              "Anthropic's Claude Code gets computer use.",
              "It is a research preview, available on Pro and Max plans, macOS only.",
            ],
            chip: "x",
            href: "https://x.com/claudeai/status/2038663014098899416",
            embed: {
              type: "tweet",
              href: "https://twitter.com/claudeai/status/2038663014098899416?ref_src=twsrc%5Etfw",
            },
            notes:
              "This is the biggest expansion of Claude Code beyond the terminal. No setup required — when it does not have a tool or connector, it navigates your screen directly.",
          },
        ],
      },
      {
        id: "apr-models-research",
        title: "Models & Research",
        purpose:
          "This section covers model releases, research updates, benchmark shifts, and capability changes that affect what we should test, trust, or pay attention to next.",
        items: [
            {
              title: "Closed model releases",
              description: [
                "Z.AI now documents GLM-5.1 directly for coding-agent use, with reasoning enabled plus a 204.8k context window and 131k max tokens.",
                "It is worth comparing against GLM-5 and the other agent-first releases.",
                "Also in this closed wave: GLM-5V-Turbo; MiniMax M2.7; GPT-5.4 mini and nano; GLM5 Turbo.",
              ],
              chip: "closed releases",
              releaseRoundup: true,
              href: "https://x.com/Zai_org/status/2037490078126084514",
              embeds: [
                {
                  type: "tweet",
                  href: "https://twitter.com/Zai_org/status/2037490078126084514?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/Zai_org/status/2039371126984360085?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/MiniMax_AI/status/2034315320337522881?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/ArtificialAnlys/status/2037043552405119395?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/ArtificialAnlys/status/2038667075489808804?ref_src=twsrc%5Etfw",
                },
              ],
              linkPair: [
                "https://docs.z.ai/devpack/using5.1",
                "https://docs.z.ai/guides/llm/glm-5",
                "https://x.com/Zai_org/status/2039371126984360085",
                "https://x.com/MiniMax_AI/status/2034315320337522881",
                "https://www.minimax.io/news/minimax-m27-en",
                "https://platform.minimax.io/subscribe/coding-plan",
                "https://x.com/ArtificialAnlys/status/2037043552405119395",
                "https://x.com/ArtificialAnlys/status/2038667075489808804",
                "https://artificialanalysis.ai/leaderboards/models",
              ],
              notes: "Official closed-release roundup: launch posts first, then the source catalog.",
            },
            {
              title: "Open model releases",
              description: [
                "Chroma releases Context-1, a 20B open-source (Apache 2.0) agentic search model built on GPT-OSS-20B.",
                "It retrieves and prunes documents for downstream reasoning models, with fast retrieval and lower cost, and was trained specifically for search-heavy agent workflows.",
                "It matches frontier LLM retrieval at a fraction of the cost with 400–500 tok/s on B200.",
                "It was trained with RLVR on synthetic tasks across web, finance, legal, and email domains.",
                "Also in this open wave: Nemotron-Cascade 2; Holo3 computer-use models; Qwen3.5-Omni; Cohere Transcribe; Liquid AI LFM2.5-350M; Claude-distilled Qwen models trending on HF.",
              ],
              chip: "open releases",
              releaseRoundup: true,
              href: "https://x.com/trychroma/status/2037243681988894950",
              embeds: [
                {
                  type: "tweet",
                  href: "https://twitter.com/trychroma/status/2037243681988894950?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/Wenliang_Dai/status/2035020886269690339?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/hcompany_ai/status/2039021096649805937?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/Alibaba_Qwen/status/2038637124619231467?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/ArtificialAnlys/status/2038678855213568031?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/i/status/2039029358224871605?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/HuggingModels/status/2038398319417082125?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/KyleHessling1/status/2038672381850653119?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/Hesamation/status/2038642306434150427?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/UnslothAI/status/2038625148354679270?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/outsource_/status/2038999111039357302?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/aiwithmayank/status/2038918640519807340?ref_src=twsrc%5Etfw",
                },
              ],
              linkPair: [
                "https://www.trychroma.com/research/context-1",
                "https://x.com/trychroma/status/2037243685038153823",
                "https://x.com/trychroma/status/2037243687240163693",
                "https://x.com/trychroma/status/2037243689853161868",
                "https://x.com/trychroma/status/2037243694894768143",
                "https://x.com/_weiping/status/2034877099908243746",
                "https://huggingface.co/nvidia/Nemotron-Cascade-2-30B-A3B",
                "https://huggingface.co/collections/nvidia/nemotron-cascade-2",
                "https://arxiv.org/abs/2603.19220",
                "https://x.com/hcompany_ai/status/2039021096649805937",
                "https://x.com/Alibaba_Qwen/status/2038636335272194241",
                "https://x.com/Ali_TongyiLab/status/2038609308750143762",
                "https://qwen.ai/research",
                "https://huggingface.co/collections/Qwen/qwen35",
                "https://x.com/ArtificialAnlys/status/2038678855213568031",
                "https://x.com/i/status/2039029358224871605",
                "https://x.com/HuggingModels/status/2038398319417082125",
                "https://huggingface.co/collections/Jackrong/qwen35-claude-46-opus-reasoning-distilled",
                "https://huggingface.co/Jackrong/Qwen3.5-27B-Claude-4.6-Opus-Reasoning-Distilled-v2-GGUF",
              ],
              notes: "Official open-release roundup: launch posts first, then the source catalog.",
            },
            {
              title: "Composer 2 / Kimi K2.5 drama",
              description: [
                "The Composer 2 and Kimi K2.5 dispute is worth unpacking as both model drama and product positioning.",
                "Fleetwood's image adds a useful visual artifact to the thread.",
              ],
              chip: "pair",
              href: "https://x.com/ns123abc/status/2035058399067435474",
              embed: {
                type: "tweet",
                href: "https://twitter.com/fleetwood___/status/2037117778503626937?ref_src=twsrc%5Etfw",
              },
              linkPair: [
                "https://x.com/Kimi_Moonshot/status/2035074972943831491",
                "https://x.com/fleetwood___/status/2037117778503626937",
              ],
            },
            {
              title: "Distillation hesitation",
              description: [
                "GLM-5.1, MiniMax M2.7, Xiaomi MiMo-V2 are all out but none dropped public weights.",
                "Chinese labs that normally ship open are holding back, possibly because distillation makes open releases risky.",
                "Meanwhile people are already distilling Claude Opus into Qwen3.5 anyway.",
              ],
              chip: "pair",
              href: "https://docs.z.ai/devpack/using5.1",
              embeds: [
                {
                  type: "tweet",
                  href: "https://twitter.com/anthonyronning/status/2037586323834642859?ref_src=twsrc%5Etfw",
                },
              ],
              linkPair: [
                "https://docs.z.ai/guides/llm/glm-5",
                "https://www.minimax.io/news/minimax-m27-en",
                "https://platform.minimax.io/subscribe/coding-plan",
                "https://weibo.com/6486870325/5277992772176164",
                "https://github.com/XiaomiMiMo/MiMo-V2-Flash",
                "https://huggingface.co/Jackrong/Qwen3.5-27B-Claude-4.6-Opus-Reasoning-Distilled",
              ],
            },
            {
              title: "ARC AGI benchmark #3",
              description: [
                "ARC-AGI-3 is the first fully interactive benchmark in the series.",
                "It replaces grid puzzles with video-game-like scenarios where agents must explore with no instructions.",
                "Humans score 100% while the best frontier model (Gemini 3.1 Pro) hits 0.37%, GPT-5.4 gets 0.26%, and Opus 4.6 gets 0.25%.",
                "Most interesting: a simple RL and graph-search approach scored 12.58% in the preview phase, outperforming every frontier LLM by 30x.",
                "There is a $2M prize pool.",
              ],
              chip: "x",
              href: "https://x.com/arcprize/status/2036860080541589529",
              embed: {
                type: "tweet",
                href: "https://twitter.com/arcprize/status/2036860080541589529?ref_src=twsrc%5Etfw",
              },
            },
            {
              title: "Google TurboQuant",
              description: [
                "Google Research says TurboQuant is a training-free, data-oblivious quantization approach.",
                "It can compress KV caches by at least 6x, reach quality-neutral 3-bit cache settings in their tests, and also improve vector-search indexing.",
                "TheTom also shipped a public implementation.",
                "This is useful as an inference-cost story, not just a paper story.",
              ],
              chip: "research",
              href: "https://research.google/blog/turboquant-a-training-free-approach-to-speed-up-and-compress-large-language-models/",
              linkPair: [
                "https://arxiv.org/abs/2504.19874",
                "https://x.com/i/status/2036696569194647869",
                "https://x.com/no_stp_on_snek/status/2036944965364834444",
                "https://ngrok.com/blog/quantization",
                "https://huggingface.co/blog/not-lain/kv-caching",
                "https://arxiv.org/html/2411.07191v2",
                "https://x.com/i/status/2039089641043755036",
                "https://github.com/TheTom/turboquant_plus",
              ],
              notes: "This is an inference-economics slide as much as a research slide: memory pressure on KV cache is the tax on long context, and the public implementation makes it easier to test outside Google's writeup.",
            },
            {
              title: "LLM neuroanatomy / RYS layer repetition",
              description: [
                "David Noel Ng's RYS writeup treats transformer stacks like neuroanatomy.",
                "It shows that repeating specific middle layers in Qwen2-72B can improve behavior and give stronger leaderboard behavior without a full retrain.",
                "That makes it a useful model-mechanics story rather than just a leaderboard stunt.",
              ],
              chip: "research",
              href: "https://dnhkng.github.io/posts/rys/",
              notes: "The interesting part is not just the leaderboard stunt. It suggests model internals may be more structurally hackable than most release narratives admit.",
            },
            {
              title: "Local models getting glazed",
              description: [
                "The local-model flex genre keeps escalating.",
                "There are more posts about absurdly large or absurdly fast models running on phones and laptops.",
                "This is becoming its own signal about inference progress.",
              ],
              chip: "pair",
              href: "https://x.com/theo/status/2038051651823812839",
              embed: {
                type: "tweet",
                href: "https://twitter.com/thdxr/status/2038619304447385906?ref_src=twsrc%5Etfw",
              },
              linkPair: [
                "https://x.com/anemll/status/2035901335984611412",
                "https://x.com/adrgrondin/status/2039066539022778613",
                "https://x.com/thdxr/status/2038054914358645168",
                "https://x.com/thdxr/status/2038619304447385906",
                "https://x.com/teortaxesTex/status/2038329816412283343",
              ],
            },
          ],
      },
      {
        id: "apr-security",
        title: "Security",
        purpose:
          "This section is where we look at attacks, exploits, abuse patterns, and defensive ideas so we stay sharp about how these systems can be manipulated in the real world.",
        items: [
          {
            title: "Claude Code source leaked via npm sourcemap",
            description: [
              "Chaofan Shou says @anthropic-ai/claude-code@2.1.88 shipped a cli.js.map in the npm tarball, exposing the bundled source.",
              "Sigrid Jin mirrored it to GitHub.",
              "More interesting than the drama: the map gives a view into Claude Code and Anthropic's internal Coding Agents fast paths and feature flags.",
              "Those cover bridge mode, daemon workers, remote control, and self-hosted runners.",
            ],
            chip: "security",
            href: "https://x.com/Fried_rice/status/2038894956459290963",
            embed: {
              type: "tweet",
              href: "https://twitter.com/Fried_rice/status/2038894956459290963?ref_src=twsrc%5Etfw",
            },
            linkPair: [
              "https://x.com/realsigridjin/status/2038908883004227957",
              "https://x.com/StraughterG/status/2039117804155068903",
              "https://registry.npmjs.org/@anthropic-ai/claude-code/-/claude-code-2.1.88.tgz",
              "https://x.com/i/status/2039039787475353821",
              "https://arstechnica.com/ai/2026/03/entire-claude-code-cli-source-code-leaks-thanks-to-exposed-map-file",
              "https://github.com/Gitlawb/openclaude",
            ],
            notes:
              "As of March 31, 2026, npm `latest` is back on 2.1.87, so this looks like a quick rollback after the 2.1.88 publish.",
          },
          {
            title: "LiteLLM supply-chain attack",
            description: [
              "Karpathy flags the LiteLLM PyPI compromise as a worst-case supply-chain failure.",
              "Credential exfiltration risk is spreading through transitive dependencies like dspy.",
            ],
            chip: "x",
            href: "https://x.com/karpathy/status/2036487306585268612",
            embed: {
              type: "tweet",
              href: "https://twitter.com/karpathy/status/2036487306585268612?ref_src=twsrc%5Etfw",
            },
            linkPair: [
              "https://github.com/BerriAI/litellm/issues/24512",
            ],
          },
          {
            title: "Axios supply-chain attack",
            description: [
              "Karpathy flags a live npm compromise of axios.",
              "He says the dangerous part is not just one bad publish but how unpinned dependencies let a brief malicious release spread randomly at scale.",
              "The quoted context says axios@1.14.1 pulled in a newly published plain-crypto-js@4.2.1.",
            ],
            chip: "security",
            href: "https://x.com/karpathy/status/2038849654423798197",
            embed: {
              type: "tweet",
              href: "https://twitter.com/karpathy/status/2038849654423798197?ref_src=twsrc%5Etfw",
            },
            notes:
              "His concrete point is operational, not just sensational: package managers should make safer defaults like release-age constraints normal instead of optional.",
          },
          {
            title: "Black-hat LLMs",
            description: [
              "Nicholas Carlini's Black-hat LLMs talk is a good security framing link and framing slide for the meetup.",
              "The point: if LLMs are now critical infrastructure and attack surfaces, offensive methods around them will keep getting sharper.",
            ],
            chip: "video",
            href: "https://www.youtube.com/watch?v=1sd26pWhfmg",
          },
        ],
      },
      {
        id: "apr-big-tech-moves",
        title: "Big Tech Moves",
        purpose:
          "This section tracks platform decisions, acquisitions, distribution shifts, and strategic moves from major companies that could change where AI products get distribution, leverage, or control.",
        items: [
          {
            title: "OpenAI closes new funding round",
            description: [
              "OpenAI says it closed a new funding round with $122 billion in committed capital at an $852B post-money valuation.",
              "That gives it far more room to fund compute, product demand, and global expansion.",
            ],
            chip: "finance",
            href: "https://x.com/OpenAI/status/2039085161971896807",
            embed: {
              type: "tweet",
              href: "https://twitter.com/OpenAI/status/2039085161971896807?ref_src=twsrc%5Etfw",
            },
          },
          {
            title: "Sora app shutdown",
            description: [
              "OpenAI's Sora app is shutting down.",
              "The official account promises more detail on timelines for the app and API plus how user work will be preserved.",
              "This is a notable retreat in consumer AI video distribution.",
            ],
            chip: "x",
            href: "https://x.com/soraofficialapp/status/2036532795984715896",
            embed: {
              type: "tweet",
              href: "https://twitter.com/soraofficialapp/status/2036532795984715896?ref_src=twsrc%5Etfw",
            },
            linkPair: [
              "https://x.com/i/status/2036577092360609999",
            ],
          },
          {
            title: "MK-Ultrathink",
            description: [
              "uncleJim frames Meta's Moltbook acquisition as an agentic-commerce bet.",
              "The bet is owning an influence layer for AI agents before agents become a primary internet interface.",
            ],
            chip: "x",
            href: "https://x.com/uncleJim21/status/2037241016626159979",
            embed: {
              type: "tweet",
              href: "https://twitter.com/uncleJim21/status/2037241016626159979?ref_src=twsrc%5Etfw",
            },
          },
          {
            title: "White House pushes a national AI framework",
            description: [
              "This is not your typical policy memo.",
              "The White House wants Congress to preempt state AI laws and fast-track data-center permits.",
              "It also wants a hands-off federal AI regime.",
            ],
            chip: "policy",
            href:
              "https://www.whitehouse.gov/releases/2026/03/president-donald-j-trump-unveils-national-ai-legislative-framework/",
            notes:
              "If any of this moves, the AI conversation shifts from model capabilities to federal power grabs, copyright battles, and state-vs-fed turf wars.",
            image: {
              src: "https://www.whitehouse.gov/wp-content/uploads/2025/03/WH47-Social-Share-Card.jpg",
              href:
                "https://www.whitehouse.gov/releases/2026/03/president-donald-j-trump-unveils-national-ai-legislative-framework/",
              alt: "White House social share card",
              caption: "Official White House share image",
            },
            linkPair: [
              "https://www.whitehouse.gov/wp-content/uploads/2026/03/03.20.26-National-Policy-Framework-for-Artificial-Intelligence-Legislative-Recommendations.pdf",
              "https://apnews.com/article/479eb3d0a50fe7237678a9bfb146ac7a",
              "https://www.axios.com/2026/03/20/white-house-ai-plan-trump-framework",
            ],
          },
          {
            title: "OpenAI to acquire Astral",
            description: [
              "OpenAI is buying Astral, the people behind uv, Ruff, and ty.",
              "Now some of the most popular Python tooling lives inside the Codex umbrella.",
            ],
            chip: "acquisition",
            href: "https://openai.com/index/openai-to-acquire-astral/",
            notes:
              "The coding-agent fight just moved down into tools developers already have in their workflow.",
            image: {
              src: "https://astral.sh/static/OpenGraph/Astral.jpg",
              href: "https://astral.sh/blog/openai",
              alt: "Astral social card",
              caption: "Astral share image",
            },
            linkPair: [
              "https://astral.sh/blog/openai",
              "https://astral.sh",
            ],
          },
          {
            title: "Meta and Intel chip push",
            description: [
              "Two different hardware angles are worth grouping together.",
              "Meta and Arm are co-designing a data-center CPU for AI workloads.",
              "Intel's Arc Pro B70 puts 32GB of VRAM into a relatively affordable workstation GPU that could matter for local inference.",
            ],
            chip: "pair",
            href:
              "https://about.fb.com/news/2026/03/meta-partners-with-arm-to-develop-new-class-of-data-center-silicon/",
            notes:
              "This stopped being about GPU shortages a while ago. The big platforms are building silicon end to end, and the workstation market is still looking for viable local-AI cards outside NVIDIA.",
            mediaPair: {
              left: {
                type: "image",
                src: "https://about.fb.com/wp-content/uploads/2026/03/arm-Partnership_Header.jpg?w=1200",
                href:
                  "https://about.fb.com/news/2026/03/meta-partners-with-arm-to-develop-new-class-of-data-center-silicon/",
                alt: "Meta and Arm logos",
                caption: "Official Meta image: Meta and Arm partnership",
              },
              right: {
                type: "tweet",
                href: "https://twitter.com/i/status/2036821577627517160?ref_src=twsrc%5Etfw",
              },
            },
            linkPair: [
              "https://newsroom.arm.com/blog/introducing-arm-agi-cpu",
              "https://x.com/i/status/2036821577627517160",
            ],
          },
          {
            title: "Tesla dodges AV regulation",
            description: [
              "California says Tesla is operating under a chauffeured-service permit rather than an autonomous-vehicle service permit.",
              "That lets Tesla keep the robotaxi framing.",
              "It also avoids the stricter AV reporting regime used for rivals like Waymo.",
            ],
            chip: "policy",
            href: "https://electrek.co/2026/03/25/california-regulator-confirms-tesla-not-operating-autonomous-vehicle-service",
          },
        ],
      },
    ],
  },
  {
    id: "meetup-2026-03-18",
    slug: "2026-03-18",
    date: "March 18, 2026",
    markdownHref: "./topics/2026-03-18.md",
    event: {
      title: "Sovereign AI Club",
      summary: "Quick AI news rundown, demos, and open discussion.",
      startAt: "2026-03-18T17:00:00-05:00",
      endAt: "2026-03-18T19:00:00-05:00",
      timezone: "America/Chicago",
      locationName: "Bitcoin Park Austin",
      locationAddress: "Austin, TX",
      reminderSendHour: 10,
    },
    presentationIntro: {
      eyebrow: "Sovereign AI Club",
      title: "Sovereign AI Club",
      bullets: [
        "Small, high-signal, invite only.",
        "Quick AI news rundown, then open discussion.",
        "Bring projects, prototypes, links, or research.",
      ],
    },
    showcases: [
      {
        title: "Pimping your OpenClaw",
        description: [
          "Topher covers customizing and leveling up your OpenClaw setup.",
        ],
        chip: "showcase",
      },
    ],
    tracks: [
      {
        id: "mar-agent-infrastructure",
        title: "Agent Infrastructure",
        purpose:
          "This section covers the plumbing for agent systems: runtimes, protocols, interfaces, orchestration layers, and the tooling that makes autonomous workflows usable.",
        items: [
          {
            title: "Agent Overload",
            description: [
              "Coding Agents and adjacent runtimes are collected in one place.",
              "They are OpenClaw, NemoClaw, PicoClaw, NullClaw, NanoClaw, MicroClaw, Hermes Agent, Qwen Agent, and Pi.",
            ],
            chip: "watch",
            linkPair: [
              "https://github.com/openclaw/openclaw",
              "https://github.com/NVIDIA/NemoClaw",
              "https://github.com/sipeed/picoclaw",
              "https://github.com/nullclaw/nullclaw",
              "https://github.com/qwibitai/nanoclaw",
              "https://github.com/microclaw/microclaw",
              "https://github.com/NousResearch/hermes-agent",
              "https://github.com/QwenLM/Qwen-Agent",
              "https://github.com/badlogic/pi-mono",
            ],
          },
          {
            title: "CLI vs MCP",
            description: [
              "Scalekit ran 75 benchmark runs in the best recent Coding Agents data point.",
              "It found CLI agents were 10-32x cheaper with 100% reliability vs MCP's 72%.",
              "Scalekit still argues MCP matters once agents act across customer boundaries.",
            ],
            chip: "data",
            href: "https://www.scalekit.com/blog/mcp-vs-cli-use",
            embed: {
              type: "tweet",
              href: "https://twitter.com/ravibits/status/2031807480448389375?ref_src=twsrc%5Etfw",
            },
            linkPair: [
              "https://www.scalekit.com/blog/mcp-vs-cli-use",
            ],
          },
          {
            title: "OpenAI WebSockets",
            description: [
              "This is OpenAI's official server-side WebSocket path.",
              "It is for realtime inference and event-driven model sessions.",
            ],
            chip: "docs",
            href: "https://developers.openai.com/api/docs/guides/realtime-websocket",
            linkPair: [
              "https://developers.openai.com/api/docs/guides/realtime-websocket",
              "https://developers.openai.com/api/docs/guides/realtime-conversations",
              "https://developers.openai.com/api/docs/guides/realtime-models-prompting",
              "https://developers.openai.com/api/docs/guides/realtime-server-controls",
              "https://developers.openai.com/api/docs/guides/realtime-transcription",
              "https://openai.github.io/openai-agents-js/guides/voice-agents/quickstart/",
            ],
          },
          {
            title: "Frontier lab agent frameworks",
            description: [
              "This is the big-company version of agent infrastructure.",
              "OpenAI is pushing Codex through ACP.",
              "Anthropic is packaging its own first-party Agent SDK.",
            ],
            chip: "docs",
            href: "https://agentclientprotocol.com/overview/introduction",
            linkPair: [
              "https://agentclientprotocol.com/overview/introduction",
              "https://platform.claude.com/docs/en/agent-sdk/quickstart",
            ],
          },
          {
            title: "Claude Code + Codex updates roundup",
            description: [
              "This is the current frontier-lab coding-agent picture.",
              "On OpenAI's side, there are Codex app and model updates.",
              "On Anthropic's side, there are Claude Code overview and subagents.",
            ],
            chip: "docs",
            href: "https://openai.com/index/introducing-the-codex-app/",
            linkPair: [
              "https://openai.com/index/introducing-the-codex-app/",
              "https://openai.com/index/introducing-gpt-5-3-codex/",
              "https://docs.anthropic.com/en/docs/claude-code/overview",
              "https://docs.anthropic.com/en/docs/claude-code/sub-agents",
            ],
          },
          {
            title: "Claude distillation claims",
            description: [
              "Anthropic says DeepSeek, Moonshot, and MiniMax were doing industrial-scale Claude distillation.",
              "Anthropic says they used fake accounts and massive prompt traffic.",
            ],
            chip: "news",
            href: "https://www.tomshardware.com/tech-industry/artificial-intelligence/anthropic-accuses-deepseek-other-chinese-ai-developers-of-industrial-scale-copying-claims-distillation-included-24-000-fraudulent-accounts-and-16-million-exchanges-to-train-smaller-models",
            linkPair: [
              "https://www.tomshardware.com/tech-industry/artificial-intelligence/anthropic-accuses-deepseek-other-chinese-ai-developers-of-industrial-scale-copying-claims-distillation-included-24-000-fraudulent-accounts-and-16-million-exchanges-to-train-smaller-models",
              "https://www.pcgamer.com/software/ai/anthropic-says-it-has-identified-thousands-of-fraudulent-accounts-taking-claude-and-extracting-its-capabilities-to-train-and-improve-their-own-models/",
              "https://www.business-standard.com/technology/tech-news/anthropic-accuses-deepseek-minimax-of-stealing-data-from-ai-model-claude-126022400092_1.html",
            ],
          },
          {
            title: "OpenClaw pairing bench",
            description: [
              "This is an interesting eval and coordination benchmark for OpenClaw and agent-style model pairing.",
            ],
            chip: "x",
            embed: {
              type: "tweet",
              href: "https://twitter.com/moritzkremb/status/2030221468244775131?ref_src=twsrc%5Etfw",
            },
          },
        ],
      },
      {
        id: "mar-models-research",
        title: "Models & Research",
        purpose:
          "This section covers model releases, research updates, benchmark shifts, and capability changes that affect what we should test, trust, or pay attention to next.",
        items: [
            {
              title: "Closed model releases",
              description: [
                "OpenAI's new smaller proprietary model is positioned for coding, computer use, multimodal understanding, and subagents.",
                "OpenAI claims it is 2x faster than GPT-5 mini.",
                "Also in this closed wave: Xiaomi MiMo-V2-Pro; MiniMax M2.7.",
              ],
              chip: "closed releases",
              releaseRoundup: true,
              href: "https://openai.com/index/introducing-gpt-5-4-mini-and-nano/",
              embeds: [
                {
                  type: "tweet",
                  href: "https://twitter.com/OpenAI/status/2033953592424731072?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/ArtificialAnlys/status/2034239267052896516?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/MiniMax_AI/status/2034315320337522881?ref_src=twsrc%5Etfw",
                },
              ],
              linkPair: [
                "https://www.minimax.io/news/minimax-m27-en",
              ],
              notes: "Official closed-release roundup: launch posts first, then the source catalog.",
            },
            {
              title: "Open model releases",
              description: [
                "Fresh Qwen weights are out to test and compare across the 3.5 line.",
                "Also in this open wave: Nemotron v3 series; Nemotron 3 VoiceChat frontier; Mistral Small.",
              ],
              chip: "open releases",
              releaseRoundup: true,
              embeds: [
                {
                  type: "tweet",
                  href: "https://twitter.com/ArtificialAnlys/status/2033642073052868861?ref_src=twsrc%5Etfw",
                },
                {
                  type: "tweet",
                  href: "https://twitter.com/MistralDevs/status/2033654167395357082?ref_src=twsrc%5Etfw",
                },
              ],
              linkPair: [
                "https://huggingface.co/collections/Qwen/qwen35",
                "https://artificialanalysis.ai/leaderboards/models?is_open_weights=open_source",
                "https://huggingface.co/collections/nvidia/nvidia-nemotron-v3",
              ],
              notes: "Official open-release roundup: launch posts first, then the source catalog.",
            },
            {
              title: "LMfit",
              description: [
                "LMfit is a Local AI utility that checks your hardware.",
                "It helps estimate which models will actually run well before you download anything.",
              ],
              chip: "x",
              embed: {
                type: "tweet",
                href: "https://twitter.com/dr_cintas/status/2029272137488580761?ref_src=twsrc%5Etfw",
              },
            },
            {
              title: "Frontier check",
              description: [
                "This shows where the top models actually stand right now on leaderboards.",
              ],
              chip: "data",
              href: "https://artificialanalysis.ai",
            },
          ],
      },
      {
        id: "mar-security",
        title: "Security",
        purpose:
          "This section is where we look at attacks, exploits, abuse patterns, and defensive ideas so we stay sharp about how these systems can be manipulated in the real world.",
        items: [
          {
            title: "KeepAI",
            description: [
              "Artur (Nostrband) just dropped this.",
              "It is nostr-native AI tooling.",
            ],
            chip: "x",
            embed: {
              type: "tweet",
              href: "https://twitter.com/ArturBrugeman/status/2032450145527148575?ref_src=twsrc%5Etfw",
              quote:
                "Anybody want this for their OpenClaw?",
              author: "Artur Brugeman",
              date: "March 13, 2026",
            },
          },
          {
            title: "SEO Injection",
            description: [
              "This is a more casual example of personal agents helping with security work.",
              "The agents catch hidden SEO poisoning and other weird website junk.",
            ],
            chip: "x",
            embed: {
              type: "tweet",
              href: "https://twitter.com/isabellasg3/status/2029710987008315620?ref_src=twsrc%5Etfw",
            },
          },
          {
            title: "Security nightmare thread",
            description: [
              "This is the compact threat-model thread.",
              "It covers exposed instances, auth bypasses, bad add-ons, and the agent as the social engineer.",
            ],
            chip: "x",
            href: "https://x.com/HedgieMarkets/status/2029337090844946791",
            embed: {
              type: "tweet",
              href: "https://twitter.com/HedgieMarkets/status/2029337090844946791?ref_src=twsrc%5Etfw",
            },
          },
        ],
      },
      {
        id: "mar-big-tech-moves",
        title: "Big Tech Moves",
        purpose:
          "This section covers major company moves, hardware releases, ecosystem bets, and market shifts that change the ground our local AI work sits on.",
        items: [
          {
            title: 'Meta\'s "Moltbook"',
            description: [
              "Facebook is building agents to automate social networks.",
            ],
            chip: "news",
            href: "https://techcrunch.com/2026/03/10/meta-acquired-moltbook-the-ai-agent-social-network-that-went-viral-because-of-fake-posts/",
            linkPair: [
              "https://techcrunch.com/2026/03/10/meta-acquired-moltbook-the-ai-agent-social-network-that-went-viral-because-of-fake-posts/",
              "https://apnews.com/article/31af42ccbb04001dd17a3fc7067d1de3",
            ],
          },
          {
            title: "Claude Kill?",
            description: [
              "Anthropic got pushed out of the Department of War deal.",
              "OpenAI signed its own agreement.",
              "Now the defense-AI relationship is turning into a very public fight over military use and vendor power.",
            ],
            chip: "news",
            href: "https://apnews.com/article/d4608c7dd139245ac8ad94d5427c505a",
            linkPair: [
              "https://apnews.com/article/d4608c7dd139245ac8ad94d5427c505a",
              "https://openai.com/index/our-agreement-with-the-department-of-war/",
              "https://www.axios.com/2026/03/16/tech-industry-rallies-anthropic-pentagon-fight",
            ],
          },
          {
            title: "Niantic turns Pokemon Go city data into robot navigation",
            description: [
              "A decade of player scans and 30B+ images are now feeding Niantic Spatial's city-scale positioning stack.",
              "The stack serves Coco delivery bots.",
            ],
            chip: "news",
            href: "https://www.techrepublic.com/article/news-coco-robots-niantic-mapping/",
            embed: {
              type: "tweet",
              href: "https://twitter.com/nianticspatial/status/2031383333221880051?ref_src=twsrc%5Etfw",
            },
            linkPair: [
              "https://www.nianticspatial.com/blog/coco-robotics",
              "https://gizmodo.com/niantic-partnership-food-delivery-bots-use-pokemon-go-data-2000732212",
            ],
          },
          {
            title: "MacBook Pro M5 Max as a local inference laptop",
            description: [
              "Aakash Gupta's March 3 post is the highest-signal take on Apple's M5 Max from a local AI angle.",
              "The machine has 128GB unified memory and 614GB/s bandwidth, which makes it relevant for serious on-device LLM work.",
              "It ran Qwen3.5-35B at 74 tok/s and Nemotron-3 Super at 24 tok/s via MLX, with a 40-core GPU with tensor cores.",
              "It is a $3.5K laptop that runs 70B models comfortably.",
            ],
            chip: "x",
            href: "https://x.com/nix_eth/status/2032879242737045612",
            embed: {
              type: "tweet",
              href: "https://twitter.com/nix_eth/status/2032879242737045612?ref_src=twsrc%5Etfw",
            },
          },
          {
            title: "Confer + Meta private AI",
            description: [
              "Moxie Marlinspike says Confer is bringing private AI and end-to-end encryption into Meta AI products.",
              "This is a notable open-weights-meets-privacy platform move.",
            ],
            chip: "x",
            href: "https://confer.to/blog/2026/03/encrypted-meta/",
            embed: {
              type: "tweet",
              href: "https://twitter.com/moxie/status/2034096735619059966?ref_src=twsrc%5Etfw",
            },
          },
          {
            title: "NemoClaw launch + OpenClaw reaction",
            description: [
              "Chris Messina posted the actual Jensen-led NemoClaw launch video.",
              "kanavtwt posted a funny reaction clip pushing the OpenClaw hype cycle.",
            ],
            chip: "pair",
            mediaPair: {
              video: {
                href: "https://youtu.be/kRmZ5zmMS2o?si=RgD8HNueWbZtK_Td",
                embedHref:
                  "https://www.youtube.com/embed/kRmZ5zmMS2o?si=RgD8HNueWbZtK_Td",
                title:
                  "NVIDIA's Jenson Hwang launches NemoClaw to the OpenClaw community",
                caption:
                  "Video: Chris Messina on NVIDIA's NemoClaw launch into the OpenClaw community",
              },
              reaction: {
                type: "tweet",
                href: "https://twitter.com/kanavtwt/status/2033835300653568159?ref_src=twsrc%5Etfw",
              },
            },
          },
        ],
      },
      {
        id: "mar-local-builds-projects",
        title: "Local Builds & Projects",
        purpose:
          "This section is for projects from friends in the Austin scene, friends-of-friends, and things in our immediate orbit. It is where we track what people around the ATX AI community are actually shipping, experimenting with, or quietly building that reflects our shared principles.",
        outro: {
          title: "What else are we building?",
          body:
            "Share anything you're working on.",
        },
        items: [
          {
            title: "pika chat",
            description: [
              "This is a stealth AI chat product using marmot and MLS protocols for secure end-to-end encrypted chat.",
              "Early code is already visible in the repo.",
            ],
            chip: "github",
            href: "https://github.com/sledtools/pika/tree/master",
          },
          {
            title: "plebdev-bench",
            description: [
              "plebdev-bench is a local benchmark project for tracking model performance.",
              "It has both an open repo and a live leaderboard dashboard.",
            ],
            chip: "github",
            href: "https://github.com/AustinKelsay/plebdev-bench",
            linkPair: [
              "https://github.com/AustinKelsay/plebdev-bench",
              "https://plebdev-bench-dashboard.vercel.app/#/leaderboard",
            ],
          },
          {
            title: "sage",
            description: [
              "sage is an interesting agent assistant framework built by Anthony of Maple.",
              "It has a novel memory and tool-calling architecture.",
            ],
            chip: "github",
            href: "https://github.com/AnthonyRonning/sage",
          },
          {
            title: "visibible",
            description: [
              "Announced from the meetup: a new project from plebdev.",
              "It has launch posts on X and a Primal profile to follow along.",
            ],
            chip: "launch",
            href: "https://x.com/bitcoinplebdev/status/2035102011746644051",
            linkPair: [
              "https://x.com/bitcoinplebdev/status/2035102011746644051",
              "https://x.com/bitcoinplebdev/status/2036172958964535544",
              "https://primal.net/p/nprofile1qqswamncyflsf6hqt5w0xwxm7ww5v2hnvqufhrgfeaahkvkjz65hd0cd2xzj0",
            ],
          },
          {
            title: "plebdev's adversarial AI course",
            description: [
              "This is a free adversarial AI course.",
              "It covers practical attacks, red-team thinking, and the security mindset around modern models.",
            ],
            chip: "x",
            href: "https://x.com/pleb_devs/status/2028582994596778014",
          },
        ],
      },
    ],
  },
];
