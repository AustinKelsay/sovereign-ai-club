---
title: Jev
created: 2026-09-30
updated: 2026-12-08
type: entity
tags: [entity, model, agent-infrastructure, person]
sources: [raw/articles/2026-10-21-link-records.md, raw/articles/2026-09-30-link-records.md]
---

# Jev

Jev is TypeSafe AI's hosted System One decision model. Applications supply state and typed questions; it returns choices, scores and probabilities rather than generated prose. TypeSafe presents calibration as a core feature. Schema validity does not guarantee a correct decision, and the published speed and cost comparisons are vendor evaluations.

Builder demos use Jev for bounded game actions, steering choices in a browser driving simulator, browser actions from partial speech transcripts, call-outcome forecasting and live sentiment scoring. Their surrounding software supplies candidate actions and executes them. The Minecraft demo also uses Astra for planning; the receptionist experiment uses call structure without audio or transcripts.

Kev, DiffusionGemma serving and SGLang demonstrate open implementations of a similar decision interface. API compatibility alone does not establish equivalent calibration or quality.

## Mentioned In

- [[Sovereign AI Club - October 21, 2026]]: **Open model releases**.

- [[Sovereign AI Club - September 30, 2026]]: **Jev ships closed; open clones follow within days** and **Cua, json-render and Quail make the model pick from a menu**.

## Related

- [[Agent Infrastructure]]
- [[SGLang]]
- [[Astra]]
- [[DiffusionGemma]]
- [[Open Models]]
