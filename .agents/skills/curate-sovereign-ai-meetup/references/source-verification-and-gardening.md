# Source Verification, Grouping, and Wiki Gardening

Load this reference during Step 2 (verifying and grouping links) and Step 4 (gardening the wiki for both archive durability and Presentation Mode's related-history spine).

## 1. Live URL verification gate

Treat every candidate URL—whether user-supplied, returned by search, or gathered by a subagent/delegate sweep—as unverified input until checked live against the destination.

- **X / Twitter posts:** query the FxTwitter API (`https://api.fxtwitter.com/<handle>/status/<id>`) to verify the actual `@handle`, post timestamp, engagement, and full text.
  - Reject misattributed IDs (such as a reply mistaken for an official account's announcement).
  - Prefer the author's primary statement over a low-visibility reply thread (check likes/views and parent context).
- **Web, GitHub, Hugging Face, arXiv, and government URLs:** run a live HTTP check confirming `200 OK` and inspecting the `<title>` or body text for bot walls, `403` blocks, paywall redirects, or timeouts. Replace blocked or dead links with durable primary artifacts (dockets, commits, release tags, PDFs, arXiv pages, official blogs).
- **Primary record before commentary:** when a viral post cites a court date, legislative provision, FEC filing, benchmark result, or security advisory, verify the underlying record directly:
  - **Court / bankruptcy:** check the live claims-agent docket (e.g., Stretto) for continuances and current hearing dates before stating a ruling or schedule.
  - **Legislation / policy:** read the actual bill PDF (thresholds, section numbers, preemption floor vs. ceiling, sunset clauses) and check introduction status on Congress.gov rather than repeating secondary summaries.
  - **Campaign finance / disclosures:** check FEC committee summaries (`fec.gov/data/committee/<ID>/`), official funding updates, and named organizations' direct replies alongside any X tallies; separate verifiable filings from partisan extrapolations.
  - **Benchmarks & claims:** link both the original artifact/dataset and independent replications, methodology caveats, or author updates (e.g., retractions, hardware-only caveats, holdout drops).

## 2. Live freshness feeds (catch late-window changes)

Before finalizing a Meetup board, check live ground-truth feeds covering the window since the previous Meetup date (`>= YYYY-MM-DD`):

- **Model Release Roundups (`Closed` & `Open`):** query OpenRouter's live model catalog (`https://openrouter.ai/api/v1/models`, filtering `created >= <previous-meetup-unix-ts>`) alongside vendor blogs and Hugging Face orgs to catch quiet late-window launches and verify pricing/context/open-weight availability.
- **Security / Patch list:** query CISA's live KEV JSON feed (`https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json`, filtering `dateAdded >= <previous-meetup-date>`) instead of stopping at a single earlier alert. Check whether Microsoft Patch Tuesday fell inside the window, and reconcile conflicting trade press (such as patch-available vs. mitigation-only) against CISA KEV notes and MSRC.
- **Origin + rebuttal sweep:** for contested stories (privacy audits, security scares, model-sabotage claims, policy fights), run a targeted search for the primary artifact, the vendor/author reply, and independent technical pushback so the slide surfaces the real tension rather than one side of the timeline.

## 3. Grouping, splitting, and delta rules

- **Group by room angle, not by brand:** combine links that feed one debate (for example: three frontier labs pitching federal caps + cloud KYC in the same week; a privacy audit + repo `api-docs` commits + founder reply; rival benchmarks + vendor rebuttal + local audit).
- **Split when adjacent stories carry different turns:** keep distinct debates on separate slides even when they share an actor or week (for example: published asymptotic quantum-lattice math papers vs. vague zero-proof ECC warnings triggering P-256 cutoffs and a Usage Policy ban).
- **Lead revisits with the delta:** when a Topic continues a recent Meetup, open with what changed since that date (`Follow-up to <Month Day>: …`) and reuse the exact shared `[[entity]]` and `[[concept]]` wikilinks so the timeline connects cleanly.
- **Retain exact source roles:** order links with the durable primary artifact first (`Source`, `Blog`, `Paper`, `Docs`, `Repo`, `Dashboard`, `Article`) followed by builder reactions and rebuttals (`Post`). Strip tracking parameters (`utm_*`, `s=`, `t=`) to canonical URLs.

## 4. Gardening the wiki for durability and the live presentation spine

Presentation Mode's top-right **"Previously On…" chronological spine** (`src/features/presentation/relatedWikiTopics.js`) reads `public/wiki-manifest.json` (`manifest.topics` and `pagesById`) to surface prior-meetup Topics automatically. Clean wikilinking on the board directly powers that live feature.

- **How the spine matches past meetups:**
  - It strips track-level pages (`local-builds-projects`, `agent-infrastructure`, `models-research`, `security`, `big-tech-moves`), ranks prior-meetup Topics by IDF-weighted overlap on shared `[[entities]]` and `[[concepts]]` (giving `entity` pages an extra boost and downweighting generic `Closed model releases` / `Open model releases` roundups), and falls back to 1-hop `outgoingIds` (`## Related`) when direct overlap is sparse.
  - Because of this ranking, link the specific recurring `[[entity]]` or `[[concept]]` inside each Topic bullet (and in the board's `Related wiki pages:` line) rather than relying only on broad track links.
- **Compile durable prose, not just backlinks:** when gardening a board, append a concise dated factual paragraph to core recurring entity and concept pages summarizing what changed in the new Meetup so the wiki compounds context across months instead of accumulating bare `Mentioned In` lists.
- **Create new pages on centrality or recurrence:** create a dedicated entity or concept page when a subject anchors a Top Story/Showcase or recurs across 2+ Meetups. Backfill its `Mentioned In` bullets across earlier Meetups, populate `## Related` so 1-hop discovery works, and register it in `public/topics/index.md` with an updated `Total pages:` count.
- **Synchronize renamed Topic titles across all four surfaces:** whenever a Topic title changes during curation, update the exact title in:
  1. `public/topics/YYYY-MM-DD.md`
  2. `src/data.js`
  3. `public/topics/raw/articles/YYYY-MM-DD-link-records.md`
  4. Every reciprocal `Mentioned In` line on linked `entities/` and `concepts/` pages
- **Pre-publish graph audit:** after running `npm run lint:wiki`, `npm run build`, and `npm test`, confirm zero broken `[[wikilinks]]`, zero pages missing from `index.md`, zero stale `Mentioned In` titles for the target Meetup, zero missing `raw/articles/YYYY-MM-DD-link-records.md` entries in `sources`, zero missing reciprocal backlinks for board `[[wikilinks]]`, and zero orphan entity/concept pages.
