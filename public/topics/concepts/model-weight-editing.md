---
title: Model Weight Editing
created: 2026-12-08
updated: 2026-12-26
type: concept
tags: [concept, models-research, fine-tuning, interpretability, open-models, local-ai]
sources: [raw/articles/2027-01-06-link-records.md, raw/articles/2026-12-23-link-records.md, raw/articles/2026-12-09-link-records.md, raw/articles/2026-11-25-link-records.md, raw/articles/2026-11-11-link-records.md]
---

# Model Weight Editing

Model Weight Editing covers direct, targeted modification, grafting, or synthesis of neural network weights without running full pretraining or conventional SFT—bridging [[Mechanistic Interpretability]] and practical [[Model Uncensoring]].

Late-2026 Sovereign AI Club boards highlighted rapid progress in direct weight manipulation: Deletion Tuning, [[Astra]], and Qwenputer editing weights instead of retraining (November 11), Claude directly writing every weight of a tiny looped maze solver (November 25), and December 9's trio—Plato's Key / Ridge grafting bridging models without gradients, Weight Space Labs' Theta for reading and writing model weights, and [[Ben Carman]]'s [[Spellbreaker]] updating just 100 attention projections via Zero-SFT Bounded-IPO.

On December 21–22, 2026, Vals AI pushed weight-space programming to 100M parameters with `Loch Ericht` (200 GPT-Ada agents hand-writing a 1,024-layer Transformer over 73 hours to hit 1.54 BPB on `enwik8`), drawing pushback from François Chollet that standard Muon gradient descent beats it at 10,000–100,000× lower cost, while `Qwen4-35B-A3B-Thinkingless` demonstrated a training-free weight-space edit cutting GPQA Diamond reasoning tokens 38% at 97.1% accuracy. On December 26, Ash Eriga extended the same zero-training approach to [[Thinking Machines]]' looped [[Inkling|Inkling 2 Mini]] (`Inkling-2-Mini-Thinkingless`, Apache 2.0), applying a closed-form rank-1 patch to five BF16 attention layers inside its 3-pass loop while leaving MoE experts untouched.

## Mentioned In

- [[Sovereign AI Club - January 6, 2027]]: **Open model releases**.
- [[Sovereign AI Club - December 23, 2026]]: **Open model releases**, **Weight-space programming scales to 100M Loch Ericht as audits and tools catch up**, and **Catalyzed Finetuning unlocks continual learning on reasoning models without a base checkpoint**.
- [[Sovereign AI Club - December 9, 2026]]: **Plato's Key and Ridge grafting bridge models without gradients**, **Weight Space Labs ships Theta to read and write model weights**, and **Ben Carman releases Spellbreaker and uncensors Qwen4-35B-A3B down to 0.6% refusals**.
- [[Sovereign AI Club - November 25, 2026]]: **Claude writes every weight of a tiny looped maze solver**.
- [[Sovereign AI Club - November 11, 2026]]: **Editing weights instead of retraining: Deletion Tuning, Astra, and Qwenputer**.

## Related

- [[Mechanistic Interpretability]]
- [[Model Uncensoring]]
- [[Spellbreaker]]
- [[Heretic]]
- [[Abliterlitics]]
- [[Open Models]]
- [[Qwen]]
- [[Gemma]]
- [[Inkling]]
