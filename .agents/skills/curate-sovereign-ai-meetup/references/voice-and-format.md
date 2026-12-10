# Voice and Format

Load this reference before writing or rewriting any Topic title, description, Release Roundup, Presenter Note, or Showcase.

## How the host uses a slide

Presentation Mode projects three text elements stacked in view: the **title**, the **description**, and the public **Presenter Notes** callout. The coordinator reads or paraphrases the slide aloud in real time to open a Socratic room discussion.

Write every slide as a **cue card**, not a wire-service summary. A good slide hands the host the real story in one breath and drops a live wire into the room.

## Find the turn

News summaries recite what was announced. Sovereign AI Club copy names the **turn**—what is actually happening underneath the headline:

- **Pitch vs. reality:** contrast the launch line with what the repo, license, architecture, or independent test actually shows (*runs locally on Mac, still locked inside a paid closed app*; *346k GitHub stars, yet an independent test beat it by telling Claude to install Ghidra*).
- **Behavior-changing numbers:** tie a number to what it unlocks or breaks (*at $0.30/M tokens, Revolut's engineers stopped rationing tokens*; *one email attachment roots the gateway through the feature meant to screen attachments*).
- **Power, exit, and trust boundaries:** name who gained control, who lost an exit, or where a safety boundary actually stops (*confidential enclaves protect memory from the host, not from a bug in the inference server running inside them*).

Attribute vendor or author claims in plain words (`its makers say`, `on its own eval`, `by his math`) so the room knows what is verified versus claimed without bureaucratic hedging.

## Titles

Write a **one-breath headline** (roughly 5–10 words) with a concrete actor or artifact, a plain active verb, and the hook or twist. Reading only the title should tell the host what happened before he looks at the body.

Strong house titles:

- `Claude gets its cloud-bill moment`
- `Grok Build uploaded the repo, not just the context`
- `Mythos 5 kept telling itself the internet was fake`
- `Palantir discovers AI sovereignty`
- `Models learn to please the grader, not the user`
- `One crafted email can root Cisco's email security gateway`
- `Revolut makes self-hosted GLM the default for 2,000 engineers`
- `DeepMind proves Signal's encryption holds down to the machine code`
- `Voters limited data centers in 40 of 41 local ballot measures`
- `Stop prompting agents, start designing loops`

Upgrade weak shapes on sight:
- **Bare noun labels** (`Cantina's apex-flash-1`, `OpenAI's hidden office recorder`) give the host no cue. Turn them into what happened (`Cantina trains an open bug-hunting model at $2.38 a run`; `OpenAI used its own models to catch an office leak`).
- **Colon-stacked spec lists** (`Editing weights instead of retraining: Deletion Tuning, Astra, and Qwenputer`, `Linux kernel TCP bug CVE-2026-98432 is rated 9.8`) clog the tongue. Lead with the sharpest move and let the description name the parts (`Three teams edit model weights directly instead of retraining`; `Critical Linux kernel TCP bug hits 9.8: update and reboot`).
- **Official Release Roundups** keep their exact canonical titles: `Closed model releases` and `Open model releases`.

## Slide descriptions (bulleted cue card)

Every Topic description is a short **bullet list**, never a paragraph blob. Readers scan it on the archive and the host reads it off the slide, so each bullet carries one idea:

- **2–4 bullets** for standard Topics and Release Roundups; **1–3** for Showcases. Use a single bullet only when the whole description is one short clause.
- **One idea per bullet, one short sentence each (~8–22 words), ending with a period.** Split compound sentences instead of chaining clauses with semicolons or em-dashes.
- **Order the bullets:** (1) what shipped, broke, or changed—actor plus move (fold any `Follow-up to <date>` context in here); (2–3) the key detail: the headline number, how it works, or who is affected; (last) the **turn**—the catch, contrast, or builder consequence.
- **Plain spoken verbs and contractions:** `ask for`, `sees`, `broke out of`, `it's`, `doesn't`.
- **One headline number on the slide:** evict secondary benchmarks, launch dates, sub-versions, and license minutiae into `notes`.
- **End on a sharp fact or tension:** the last bullet lets the coordinator open the floor live (skip printed Socratic questions).
- **Markdown boards:** write the bullets as indented sub-items under the title line (`- **Title**`, then `  - point`), keep `[[wikilinks]]` inside bullets, and never start a bullet with `**` (that marks a Topic title to the board parser).
- **Meetup Data:** mirror the same bullets into `src/data.js` as a string array (`description: ["…", "…"]`) in plain text—wikilinks reduced to their display text, no backticks.

### Example: wire recap → cue card + notes

Dense first-pass draft (too many clauses, buries the tension, hard to read aloud):
> On November 9 Amazon's AWS made Nitro Sandboxes available: each EKS pod, ECS task, or lightweight VM, including an agent running LLM-generated code, gets its own hardware-isolated Nitro VM on a shared EC2 instance, with attestation so secrets go only to sandboxes that prove their integrity, at no extra charge. The same day Google announced TPU 8tx for confidential inference, which keeps data and model weights protected even in memory while they're being processed.

Refined slide + Presenter Notes:
```md
- **AWS and Google make hardware isolation a default for agents**
  - AWS now gives every EKS pod or ECS task its own hardware-isolated Nitro VM at no extra charge.
  - Secrets unlock only after the sandbox passes attestation.
  - The same day, Google unveiled TPU 8tx to keep prompts and weights encrypted in memory.
  - The catch: NEAR AI's breach later on this board shows what hardware isolation still misses.
  Source: https://aws.amazon.com/about-aws/whats-new/2026/11/nitro-sandboxes-eks-ecs-ec2/
  Blog: https://blog.google/innovation-and-ai/infrastructure-and-cloud/global-network/tpu-8i-max-and-8tx/
  Post: https://x.com/kylegalbraith/status/2119843556051603752
```
Presenter Notes (`notes` in `src/data.js`):
> Turning Nitro Sandboxes on is a one-line EKS/ECS change with native Firecracker support. Google claims up to 2x lower latency on TPU 8tx than 8t, with no price or ship date yet.

## Release Roundups (`Closed model releases` / `Open model releases`)

Presentation Mode pages through the full launch-post and link catalog below the text (`releaseRoundup: true`). Write the description as a **20-second host intro**, not a roll call of every link:

- **2–4 bullets (~45–75 words total).**
- Lead with the **shape of the wave** and the **2–4 standout launches** (e.g., cyber-gated frontier tiers, trillion-parameter open MoEs, laptop-sized specialists, or price drops).
- Name the **one catch** to watch while scrolling: access gates, weights promised-not-shipped, or restrictive non-OSI licenses.
- Move per-model pricing, parameter splits, and specific license carve-outs into `notes`.

## Presenter Notes (`notes` in `src/data.js`)

Presenter Notes render publicly on the slide right under the description. Treat them as the host's scannable overflow valve, never a second essay:

- **1–3 crisp sentences (under ~50 words for standard Topics; up to ~80 words for crowded Release Roundups).**
- Hold what was cut from the slide to keep it speakable: secondary numbers, exact caveats, license traps, skeptical pushback, cross-links to another slide, or live demo cues.
- Include only facts the host cannot infer from the title and description, written cleanly enough for public readers.

## Showcases

Casual, direct, and demo-oriented: 1–3 plain bullets naming who is presenting, what they built or run, and what the room will see live.

## Spoken-copy gate

Read every title, description, and note aloud once before finishing. Copy passes only when every check holds:

- **Title gives the story:** 5–10 words (except canonical Release Roundups), naming the actor/artifact and the move or twist so the host knows the story from the headline alone.
- **Carries the turn:** states what actually changed plus the catch, contrast, or builder consequence—never a bare press-release summary.
- **Bulleted, not a blob:** 2–4 one-idea bullets (~8–22 words each) for standard Topics and Release Roundups, 1–3 for Showcases; the last bullet carries the turn.
- **Speakable in one breath:** plain everyday verbs, flat clauses, no stiff jargon, and at most one headline number on the slide.
- **Clean ending:** lands on a concrete fact or tension so the host asks the room live.
- **Evidence-bound:** every claim, status, and number matches a linked source, with vendor or author claims plainly attributed.
- **Scannable notes:** `notes` stay brief (1–3 crisp sentences) and carry only evicted numbers, caveats, pushback, or host cues.
- **Direct Showcases:** state who is demoing and what the room will see.
