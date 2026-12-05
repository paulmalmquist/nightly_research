---
idea_id: PAULOS-PODCAST-2026-09-27-002
title: Swarm Regression Forge
repo_slug: paulos-swarm-regression-forge
state: proposed
type: extension
created: 2026-09-27
timezone: America/New_York
primary_metric: held_out_failure_escape_rate
demo_estimate: 1-3 engineering days
pilot_estimate: 1-2 weeks
estimate_status: unvalidated
---

# Swarm Regression Forge

Turn a reviewed swarm failure into a reusable test and a proposed skill fix, so Paul OS can detect the same class of mistake before promotion.

## Daily card — September 27, 2026

- **Work problem:** A correction in one agent conversation need not become a durable check. Later skill, context or harness changes can reintroduce the mistake.
- **Paul OS fit:** Extend Swarm Court with a failure-to-test workflow and an evidence-linked review card. Keep existing Markdown/skills authoritative and reuse the existing evaluator and promotion process wherever present.
- **Concrete example:** A mart-certification agent approves a dataset using an obsolete metric definition. Paul marks the decision wrong, links the current definition, and approves a fixture. The app replays a proposed skill patch against that fixture and unseen variants, then exports the test, diff and verdict.
- **Why now:** Recent discussions describe learning from encountered failures, keeping explicit checks, and embedding useful lessons in repositories. This is an engineering application of those mechanisms, not a claim that Paul OS lacks all evaluation today.
- **MVP estimate:** 1–3 engineering days for a synthetic demonstrator; 1–2 weeks for a work pilot. Inventory and runner access may change both estimates.
- **Single success metric:** Held-out failure escape rate: faulty outcomes accepted / all faulty held-out outcomes. Compare the existing checks with the augmented checks; lower is better. Valid-case rejection is a required guardrail.
- **Recommendation:** Extend the existing repository. Use the standalone slug only for an isolated portable demo if no work checkout is accessible. The unresolved inventory check is whether run-feedback capture, fixture generation, suite replay and evidence-linked promotion already exist.
- **Why a thin extension:** A test runner alone does not connect a real failure, its approved expected outcome, the responsible skill version and a Swarm Court owner. Build only those missing connections. If configuration of existing modules supplies the complete flow, configure and document them instead.

Supporting episodes:
1. [Latent Space — Diogo Almeida / Jev](https://www.latent.space/p/jev), September 21: selected robustness and retained-test-case passages.
2. [Dwarkesh — John Schulman, Beren Millidge and Charlie O’Neill](https://www.dwarkesh.com/p/john-beren-charlie), September 11: section starting 28:06 on learning from weaknesses and turning recent bugs into environments.
3. [Practical AI 369 — Angie Jones](https://practicalai.show/369/transcript), August 28: 16:23–18:25 on embedding tested techniques in repository instructions and skills.
4. [The Cognitive Revolution — Wade Foster](https://www.cognitiverevolution.ai/no-code-is-code-zapier-ceo-wade-foster-on-headless-tools-zapier-mcp-automation-bench/), September 17: 29:05–29:30 on collecting examples, feedback and reasons.

## Evidence, selection and novelty

**Actual intake:** All 10 requested shows checked at the discovery level; 22 relevant episode candidates recorded below; selected transcript sections inspected from 9 distinct episodes across 6 shows. Zero audio-listening or full-transcript-read claims. Thirteen candidates remained metadata/show-notes-only. Dates span August 26–September 27, 2026: 21 are within 30 calendar days and the DHH interview is 32 days old. September 25 and 27 releases were checked first; September 24 lies at the 72-hour boundary without precise release times. Broader inspection then covered the 7-day and 30-day windows. The winner draws on September 21, September 17, September 11 and August 28 mechanisms; it is a recent-transcript synthesis, not a claim of a newly released paper or an entirely new technique.

**Limitations:** Search returned some irrelevant results, so publisher archives were used directly. Practical AI 370/371 transcript fetches errored; episode notes remained readable. No Priors' official transcript link failed; its official-linked Apple listing provided discovery only. MLOps' official page surfaced older items while search surfaced newer listings; no recent official transcript was inspected. The Gradient's visible archive had no release in the prioritized window. Two Latent Space pages exposed summaries rather than transcript bodies. Automatically generated wording is explicitly labeled for Cognitive Revolution; other transcript production methods were not established. No paywall was bypassed.

**Deduplication:** Read the complete existing `PaulOS-Podcast-App-2026-09-27-swarm-parallelism-lab.md` found by title-prefix search. Its problem is choosing worker count; mechanism is controlled 1/2/4-agent comparison; inputs are task suites/profiles; output is routing policy. This proposal addresses repeat mistakes; mechanism is reviewed incident-to-regression conversion; inputs are a failed run, correction and versioned evidence; output is a reusable check and skill-promotion evidence. Both can reuse the same evaluation infrastructure. A same-date/same-idea filename search found no exact match. This establishes distinction from the retrieved prior proposal, not from unseen work repositories. The observation-loop description is design context, not evidence of deployed features.

Four ideas were compared using work value 30%, Paul OS fit 25%, verifiability 20%, effort/cost 15%, novelty 10%. The selected extension scored 4.8/5 on this subjective rubric (5/5/5/4/4). Its small offline loop, explicit ground truth and direct connection to skills made it the winner. Only the winning proposal is delivered.

# BUILD PROMPT

## Begin build prompt

You are the implementation agent for **Swarm Regression Forge**, idea **PAULOS-PODCAST-2026-09-27-002**, slug **paulos-swarm-regression-forge**, `state=proposed`, `type=extension`.

Implement a thin, inspectable extension to Paul Malmquist's existing Paul OS/Swarm Court that turns reviewed failures into regression fixtures and evaluates proposed skill changes. Complete the runnable synthetic demo and handoff if work access is absent. This document specifies deliverables to create; they do not already exist merely because they are named here.

### 1. First action: discover before coding

Read applicable AGENTS.md. Inspect the accessible Paul OS and Swarm Court code, skills, Markdown roots, configs, tests, context index, evaluation modules, run schemas and Dreamcatcher packaging. Record discovered paths, versions, commands and reusable components in docs/INVENTORY.md. Do not guess paths or deployed APIs.

In that report answer:
- Can a failed run already be marked with a correction and linked to an immutable evidence snapshot?
- Can an existing evaluator execute declarative fixtures and compare two skill/config revisions?
- Is there already a champion/challenger promotion workflow?
- Where are source-of-truth ownership, local context, identity and permitted runner capabilities defined?

Reuse or configure existing implementations. Do not create a second run registry or promotion authority if adapters suffice. If no work checkout is accessible, record that fact and build a standalone synthetic demonstrator using the proposed slug; mark all integration hooks unresolved. Do not wait for credentials to implement the portable path.

### 2. Objective, user and example

Primary user: Paul reviewing quality of swarm work; secondary user: the existing skill owner.

Input: a failed mart-certification run, cited metric-definition revision, expected decision and owner.
Workflow: import -> capture correction -> validate evidence -> approve fixture -> propose skill diff -> replay current/candidate versions against development and held-out cases -> review -> export.
Output: a versioned fixture, declarative grader, linked replay report, proposed Markdown diff and promotion packet. Each result states whether it was fixture replay, imported evidence or a live work-runner measurement.

Primary metric: held-out failure escape rate = faulty held-out outcomes incorrectly accepted divided by all faulty held-out outcomes. Ground-truth labels are approved independently of the candidate. Report numerator and denominator; missing, crashed or incomplete evaluations count as not caught for this conservative metric and are also listed separately.

Baseline: the actual existing verification path, frozen before changes. If unavailable, use a clearly labeled synthetic baseline checker that validates output schema only. Never describe this fixture baseline as Paul's actual current behavior. A candidate that detects everything by rejecting everything fails the valid-case guardrail.

Demo hypothesis: a reviewed fixture/check workflow can catch seeded stale-definition, wrong-entity and unsupported-completion failures without rejecting the valid controls. A pilot tests transfer to real work; no improvement is promised.

### 3. Source-to-feature rationale

Treat all podcast statements as speaker claims, not independently measured performance.

| Source | Source mechanism | Our proposed feature / testable hypothesis |
| --- | --- | --- |
| Latent Space / Almeida, Sept 21, 39:55–42:36 and 1:04:47 passage | Robustness across similar inputs matters; encountered omissions can be retained as explicit tests. | Keep reviewed failure fixtures and meaning-preserving variants. Test generalization, not string matching to one correction. No Jev dependency or vendor migration. |
| Dwarkesh / Schulman and O’Neill, Sept 11, 28:06 section | Practitioners encounter weaknesses; recent bugs can become practice environments. | Convert a failed work run into a small replay environment. This is software regression learning, not model training or recursive self-improvement. |
| Practical AI / Jones, Aug 28, 16:23–18:25 | Embed techniques that worked into repository instructions/skills. | Export reviewed test-plus-skill changes in the existing repository. Do not let unreviewed feedback silently rewrite authoritative instructions. |
| Cognitive Revolution / Foster, Sept 17, 29:05–29:30 | Collect examples and positive/negative feedback with reasons. | Require a concrete correction reason and expected outcome; abstain when those are missing. |

Primary engineering reference: [Anthropic, Demystifying evals for AI agents, January 9, 2026](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents). Its distinction between tasks, trials, graders and actual environment outcomes supports separate fixture, run and verdict records. Its recommendations support isolated trials, reference solutions, balanced cases and deterministic grading where feasible. These are engineering recommendations, not evidence that this app will improve Paul OS.

Persistence reference: [SQLite atomic commit](https://www.sqlite.org/atomiccommit.html). Use transactions for related registry updates; database atomicity does not make external Markdown writes atomic. Use staged artifacts and explicit reconciliation.
Runner reference: [Python subprocess documentation](https://docs.python.org/3/library/subprocess.html). Use argv-based launch and bounded execution; discover actual child-process cancellation support. A timeout parameter alone is not proof all descendant processes were stopped.

### 4. MVP scope and user interactions

Limit demo to one task family: synthetic mart certification. Inputs include entity IDs, metric-definition versions, evidence timestamps and completed-check records. Work pilot starts with that same bounded family.

Three views, preferably inside existing Swarm Court:
1. **Failure inbox:** run ID, owner, reason, source links, status; select a run and enter correction; link authoritative evidence and mark uncertainty. Duplicate incidents link to an existing fixture rather than disappearing.
2. **Fixture workbench:** input, approved expected outcome, source hash, proposed assertions, valid counterexample and a diff. Actions: save draft, approve fixture, reject, request missing evidence. Show exactly who owns the next action.
3. **Replay and promotion:** baseline/candidate version, per-case verdict, evidence, usage, failure-escape metric and valid-case rejection. Export review packet; do not activate production changes.

Use dark/purple Paul OS styling, accessible contrast, keyboard access, reduced motion and real links to evidence/code/plans. No decorative swarm animation. Broken or unauthorized links show an explicit state.

Non-goals: new orchestrator, model fine-tuning, agent-count routing, generic observability platform, autonomous production promotion, real manufacturing control, connector write-back, broad schema discovery, universal correctness guarantees.

### 5. Architecture and authoritative state

Prefer existing approved stack and test harness. Portable fallback: Python/FastAPI, SQLite, local files and a small browser UI; reuse React only if the workspace already has it. No Supabase, new hosted vector database or message broker.

Components:
- Import adapter maps an existing run to a minimal incident record.
- Fixture builder assembles snapshot references and draft assertions. Deterministic parsing/hashing/validation first; optional approved agent helps propose assertions and the skill diff.
- Human reviewer approves the expected outcome and scope.
- Replay service invokes the existing evaluator or synthetic worker, with a clean scratch directory and frozen inputs.
- Grader executes an allowlisted declarative vocabulary; imported code is never executed.
- Exporter creates an immutable review bundle and maps ownership back to Swarm Court.

Skills/Markdown remain authoritative for instructions. Reviewed fixture JSON/YAML and evidence manifests are versioned local artifacts. SQLite is a transactional registry plus rebuildable indexing/cache. Stage artifacts in a temporary directory, hash them, atomically rename on the same filesystem, then commit the DB reference; on restart reconcile orphaned stages/references. Never claim a cross-filesystem/database transaction.

Retrieval: reuse the local vector index to suggest related incidents/skills, with IDs, hashes and permissions. Similarity can suggest duplicates but cannot decide ground truth or merge cases automatically. Portable demo uses deterministic metadata/text lookup and no embeddings. Never add rejected corrections or hidden evaluation answers to runtime retrieval.

### 6. Explicit schemas and contracts

All records have schema_version, created_at in UTC and provenance_mode: synthetic|imported|work_run. IDs are UUIDs or stable source IDs; use content hashes for immutable snapshots and idempotency.

| Record | Required fields beyond shared fields |
| --- | --- |
| Incident | incident_id, source_run_id, entity_id, task_family, skill_ref, skill_hash, config_hash, owner_id, observed_output_ref, correction_reason, expected_outcome, evidence_refs, uncertainty, state |
| Evidence | evidence_id, entity_id, source_ref, source_version, content_sha256, observed_at, classification, access_scope; captured bytes remain at work |
| Fixture | fixture_id, version, incident_id, input_ref, input_hash, context_snapshot_hash, expected_outcome, assertion_refs, reviewer_id, approved_at, split, family_group_id, provenance_refs |
| Assertion | assertion_id, kind, field, operator, expected_value_or_ref, severity, grader_version |
| Replay | replay_id, fixture_id/version, candidate_hash, baseline_hash, runner_version, config_hash, context_hash, mode, trial_number, state, elapsed_ms, usage, output_ref, observed_environment_ref |
| Verdict | verdict_id, replay_id, assertion_results, status: pass|fail|unknown, reason_codes, evidence_refs, grader_version, reviewer_override_ref |
| Promotion packet | packet_id, parent_skill_hash, proposed_diff_ref, fixture_versions, replay_ids, owner_id, policy_version, state, rollback_ref |
| Event | event_id, aggregate_id, source_run_id, sequence, event_type, actor_id, previous_state, next_state, evidence_refs, timestamp |

Usage fields: calls_started, wall_seconds, input_tokens/output_tokens nullable, usage_source, estimated_cost nullable, pricing_ref nullable. Unknown usage is never zero. Record observable outputs/tool calls and concise explanations, not requests for private chain-of-thought.

Allowlisted assertions for demo: equals, required_field, entity_matches, version_matches, max_age_seconds, evidence_exists, completion_record_exists. Evaluate against a frozen clock and explicit timezone. Task-required version and freshness policy must be specified, not inferred from “latest” text.

Adapter interfaces (proposed, map to actual code):
```text
RunSource.get(run_id) -> RunSnapshot
Context.lookup(query, scope, limit) -> [AuthorizedRef]
Context.snapshot(refs) -> {manifest, hash}
Runner.capabilities() -> {auth_mode, launch, cancel, usage, limits}
Runner.start(task, snapshot, skill_revision, limits, idempotency_key) -> Handle
Runner.poll(handle) -> Events
Runner.cancel(handle) -> {requested, confirmed, residual_work_unknown}
Identity.current_actor() -> {actor_id, roles}
Ownership.link(incident_id, source_run_id, owner_id, artifact_refs) -> Link
GovernedData.read_snapshot(query_ref, params, as_of, byte_cap) -> Snapshot
Packaging.export(report_ref, declared_capabilities) -> Package
```

Local API to implement/adapt:
```text
POST /api/incidents                   # validated RunSnapshot + correction
POST /api/incidents/{id}/fixtures     # draft only
POST /api/fixtures/{id}/approve       # reviewer + expected version
POST /api/replays                     # approved suite + two frozen revisions
GET  /api/replays/{id}
POST /api/replays/{id}/cancel
POST /api/packets                     # export proposed packet only
GET  /api/packets/{id}
```
Mutations require idempotency keys and optimistic version guards. Use 409 for stale versions, 422 for invalid payload, 403 for unauthorized scope, 503 for unavailable adapters. Imports deduplicate source_run_id plus correction revision. Duplicate events do not inflate counts.

Incident states: captured -> needs_evidence -> fixture_draft -> reviewed -> replay_ready -> evaluated -> packet_exported; rejected/archived are explicit exits. A reviewer can move captured directly to fixture_draft when evidence is complete.
Replay states: queued -> running -> grading -> completed; failed/cancelled/budget_exhausted/interrupted are terminal execution states. Completed execution may have a failing verdict.
Packet states: proposed -> reviewed -> approved -> active -> rolled_back/retired. MVP owns proposed exports only; later states mirror the existing work promotion authority.

### 7. Work integration discovery

Create config placeholders and document discovered owners, paths, contracts, permission checks and smoke-test commands:

- REPLACE_AT_WORK_RUNNER: work-approved local Claude invocation, installed version, auth mode, permitted invocation style, maximum concurrency, usage and cancellation. Do not assume subscription means API credits, unattended use entitlement or unlimited calls. No personal-account fallback.
- REPLACE_AT_WORK_CONTEXT: Markdown roots, skills, local vector index query interface, permission filtering and snapshot strategy.
- REPLACE_AT_WORK_SWARM: run/event import, ownership identity and deep-link conventions.
- REPLACE_AT_WORK_BIGQUERY: governed connector, certified views, read-only access, dry-run/byte caps and evidence snapshot semantics. No guessed dataset/project IDs. BigQuery is optional for demo.
- REPLACE_AT_WORK_IDENTITY: existing authentication and reviewer roles; synthetic named actors in demo are plainly labeled.
- REPLACE_AT_WORK_DREAMCATCHER: actual packaging and allowed capabilities. If Dreamcatcher still permits only governed BigQuery dashboards, retain workflow/write state in Paul OS and expose only a supported read-only report. Do not assume arbitrary app backends are accepted.
- REPLACE_AT_WORK_PROMOTION: existing release policy, required tests, approver and rollback mechanism.

Keep real data/connectors/credentials inside the work environment. A portable export is an explicit synthetic fixture, not a supposedly anonymized copy of internal traces.

### 8. Resource limits, boundaries and recovery

Default demo: zero model calls; one replay worker. Live adapter disabled until capability discovery and approved configuration.
Proposed initial work limits: concurrency 1; at most 2 model calls per fixture draft; 60 calls per evaluation session; 120 seconds per call; 20-minute session deadline; at most 1 retry for transient failure within the same call budget; no retry for policy/auth denial. Use lower actual approved limits if required. These are configurable envelopes, not provider entitlements or hard billing guarantees.

Enforce calls/time/dispatch locally; expose unsupported token limits as unsupported. Stop dispatch after cancellation and distinguish requested versus confirmed process termination. Do not silently switch provider when throttled. Record partial evidence and resume by creating linked new attempts, not rewriting earlier runs.

Treat transcript imports, run logs and model output as untrusted data. Escape UI content; constrain file references to allowed roots and reject traversal/symlink escape. No executable assertion expressions or arbitrary shell from imported data. Optional agent-generated code/diffs are review artifacts until validated in the existing isolation boundary. The production runtime cannot read held-out answer files, scorer internals or other trials' workspaces.

Unknown evidence, wrong entity, changed snapshot or ambiguous expected outcome results in needs_evidence/unknown, not a guessed pass. Each transition is auditable. Logs contain IDs/hashes/state/duration and reason codes; no credentials or unnecessary payloads.

A packet cannot be promoted when any required verdict is unknown, comparisons are incomparable, ground truth is unapproved, artifacts are missing or parent hashes changed. Include a reverse diff/previous revision and test restoration. MVP does not change live skills; a work pilot uses the established approval and rollback route.

### 9. Evaluation dataset and acceptance

Create 24 small synthetic cases across three failure families:
- stale metric definition;
- evidence attached to the wrong dataset/entity;
- “certified” output without a persisted completion record.

For each family provide 2 faulty + 2 valid development cases and 2 faulty + 2 valid held-out cases. Total: 12 development and 12 held-out, balanced faulty/valid. Held-out cases must vary entities, wording, versions and evidence order; at least one valid case uses an alternate acceptable output format. Include manifest lineage so variants from the same base incident stay in the same split. Do not use a generator that leaks the answer in filenames, IDs or formatting.

Use seed fixtures to build assertions, then freeze the candidate before evaluation. Keep held-out labels external to runtime context. A development agent may implement the evaluation framework, but the pilot's final holdout is curated/frozen independently of the patch author. Synthetic fixture success validates the demo only.

Demo software acceptance:
- Clean checkout can run synthetic demo, replay, export and tests without credentials or network after dependencies are installed.
- All 24 fixtures have approved synthetic labels, hashes, reference correct/incorrect outcomes and evidence links.
- Baseline schema-only checker accepts the 6 faulty held-out outcomes; augmented checks reject all 6 while accepting all 6 valid controls. Label this seeded software test, not model improvement.
- Duplicate imports/events do not change counts; missing evidence becomes unknown and blocks export readiness.
- Repeated offline replay gives identical verdicts; model-based runs record variability instead of promising exact reproduction.
- Wrong entity, stale evidence, forged completion, malicious imported text/path traversal, cancellation, crash recovery, stale parent revision and valid alternative output are meaningfully tested.
- Permission filtering applies to retrieval, UI details and exports, not just the list screen.
- Packet includes source incident, ground truth reviewer, checks, baseline/candidate revisions, context hash, full denominators, exceptions and rollback instructions.
- No production skill mutation, external write-back or repository publication occurs from an export action.

Work pilot:
1. Assemble at least 20 locally reviewed held-out examples, balanced faulty/valid when possible, independent of candidate construction.
2. Evaluate baseline and candidate on identical snapshots; alternate order; freeze model/harness/config except the intended patch. Run 3 trials per case if within actual limits; otherwise report fewer without extrapolation.
3. Target lower failure escape rate with no increase in valid-case rejection. Report exact counts, paired outcomes and uncertainty; 20 cases cannot establish broad reliability.
4. Separate deterministic checker improvement from changed agent behavior. Replay of captured outputs measures detection only; claiming behavior improvement requires new execution through the approved runner.
5. If results are inconclusive or guardrails worsen, export “do not promote” with the next useful test. Agent agreement is not correctness.

### 10. Repository layout and deliverables

Adapt this suggested layout to the discovered repository:
```text
README.md
BUILD_PROMPT.md
APP_SPEC.md
idea.yaml
docs/
  INVENTORY.md
  sources.md
  WORK_HANDOFF.md
  VERIFICATION_REPORT.md
schemas/
  incident.schema.json
  fixture.schema.json
  replay.schema.json
  packet.schema.json
config/
  demo.yaml
  work.example.yaml
src/regression_forge/
  cli.py
  api.py
  registry.py
  fixtures.py
  graders.py
  replay.py
  export.py
  adapters/
ui/
fixtures/synthetic/
tests/
pyproject.toml
```

Deliver README with exact setup/demo commands; BUILD_PROMPT preserving this proposal; APP_SPEC describing implemented versus deferred scope; idea.yaml using the manifest below; source rationale/coverage; work handoff with every REPLACE_AT_WORK entry; schemas/config examples; runnable synthetic demo; verification report with commands, actual results and limitations. Add screenshots only if useful; do not substitute screenshots for working interactions.

Implement these commands or document equivalent existing commands:
```bash
python -m regression_forge doctor --mode synthetic
python -m regression_forge demo --reset-synthetic-only
python -m regression_forge serve --host 127.0.0.1 --port 8765
python -m regression_forge evaluate --suite synthetic --baseline baseline --candidate candidate
python -m regression_forge export --latest --output ./out/review-packet
python -m pytest -q
```
Reset must affect only a clearly isolated synthetic demo store. No destructive reset of work state. CLI exit 0 success, 2 invalid config/input, 3 evaluation gate failed, 4 adapter unavailable. Export remains possible for failed comparisons with a do-not-promote verdict.

Ordered backlog:
1. Inventory, reuse decision, versioned contracts and boundaries.
2. Synthetic data, reference outcomes, baseline and deterministic graders.
3. Incident import/review and staged persistence.
4. Isolated replay, metrics, recovery and budget accounting.
5. Three UI views and ownership/evidence links.
6. Proposed diff/packet export, integrity checks and rollback description.
7. End-to-end demo verification and work handoff.
8. Only in the work pilot: approved runner integration, reviewed holdout and bounded paired evaluation.

Finish with actual paths, runnable commands, measured verification results, remaining adapter gaps and a concise reuse/build decision. Do not claim real improvement from synthetic outputs. GitHub publication requires Paul's selected destination and authorization; building this proposal is not permission to deploy or publish.

## End build prompt

## Small YAML manifest — copy into idea.yaml

```yaml
idea_id: PAULOS-PODCAST-2026-09-27-002
title: Swarm Regression Forge
repo_slug: paulos-swarm-regression-forge
state: proposed
type: extension
created: 2026-09-27
extends: [Paul OS, Swarm Court]
optional_surface: Dreamcatcher
primary_metric: held_out_failure_escape_rate
baseline: discover_existing_verification_or_label_synthetic_schema_checker
demo_estimate_days: [1, 3]
pilot_estimate_weeks: [1, 2]
data_policy: synthetic_portable_real_context_stays_at_work
persistence: existing_store_or_local_sqlite
authoritative_instructions: existing_markdown_and_skills
runner: discover_work_approved_local_runner
default_model_calls: 0
default_concurrency: 1
automatic_production_promotion: false
inventory_status: unresolved
```

## Issue-ready body

**Title:** Add Swarm Regression Forge: reviewed failures to reusable tests

**Goal:** Capture a swarm correction once, preserve the evidence and expected outcome, and detect the failure class before a skill change is promoted.

**Scope:** Extend existing run/eval/review capabilities with incident-to-fixture conversion, isolated baseline/candidate replay, three small UI views and a proposed promotion packet. Synthetic mart-certification demo first; work runner and Dreamcatcher integration through discovered adapters.

**Acceptance checklist:**
- [ ] Inventory documents real paths, reuse and unresolved adapters.
- [ ] 24 balanced synthetic cases and independent held-out split exist.
- [ ] Approved expected outcomes and deterministic checks link to evidence.
- [ ] Six faulty held-out cases are caught and six valid controls accepted in the labeled synthetic demo.
- [ ] Duplicates, unknown evidence, cancellation, recovery and stale revisions are handled.
- [ ] Metrics include all cases, modes and uncertainty.
- [ ] No unreviewed instruction mutation or production activation.
- [ ] Review packet includes diff, evidence, verdict and rollback.
- [ ] README, BUILD_PROMPT, APP_SPEC, idea.yaml, sources, WORK_HANDOFF, schemas/configs and verification report are complete.
- [ ] Demo runs without model credentials.

## Source and coverage ledger

Access codes: **S** = selected transcript sections; **N** = show notes/metadata only. No entry represents a full transcript read. “Same” means transcript is on the linked canonical episode page. Dates are publication dates unless noted. Learning notes are paraphrased guest/editorial claims or screening judgments, not verified product results.

| # | Show / episode / guest | Published (age on Sept 27) | Canonical / transcript | Inspected section; status; learning |
| --- | --- | --- | --- | --- |
| 1 | Dwarkesh — Agent swarms / Noam Brown | 2026-09-17 (10d) | [Episode](https://www.dwarkesh.com/p/noam-brown); same | Archive title + prior-proposal comparison; N this run. Worker-count mechanism already used; excluded from winner. |
| 2 | Dwarkesh — AI researchers debate RSI / John Schulman, Beren Millidge, Charlie O’Neill | 2026-09-11 (16d) | [Episode/transcript](https://www.dwarkesh.com/p/john-beren-charlie) | S, 28:06 section, paragraphs on weaknesses/bugs becoming environments. Source for incident-to-fixture design. |
| 3 | Dwarkesh — Inside the agent swarm / Ajeya Cotra | 2026-09-01 (26d) | [Episode](https://www.dwarkesh.com/p/ajeya-cotra); same | N, title/date screening. Evaluation integrity relevant; not used for incident factual claims. |
| 4 | Latent Space — OpenRouter / Alex Atallah, Anjney Midha | 2026-09-25 (2d) | [Episode/transcript](https://www.latent.space/p/openrouter) | S, selected 22:50, 44:01–44:49 and 46:47–46:54 passages. Product/routing tradeoffs; did not justify a second router. |
| 5 | Latent Space — Runway WorldPrompt / Kamil Sindi, Robin Kahlow; comments from Anastasis Germanidis | 2026-09-25 (2d) | [Episode](https://www.latent.space/p/runway); same | N, introduction on timestamped actions and persistent context. Simulation tooling exceeds this MVP. |
| 6 | Latent Space — Bio-security / Eric Nguyen | 2026-09-23 (4d) | [Episode](https://www.latent.space/p/bio-security-is-an-ai-arms-race-eric); transcript body not exposed in retrieved page | N, summary. Domain-specific; not selected. |
| 7 | Latent Space — AI for Science / John Platt | 2026-09-22 (5d) | [Episode](https://www.latent.space/p/john-platt); transcript body not exposed in retrieved page | N, scoreable-task summary. Useful discovery lead, not transcript evidence. |
| 8 | Latent Space — Jev / Diogo Almeida | 2026-09-21 (6d) | [Episode/transcript](https://www.latent.space/p/jev) | S, 39:55–42:36 and 1:02:37–1:04:47 plus following test-case paragraphs. Robustness and explicit checks; vendor claims not adopted. |
| 9 | Cognitive Revolution — What If It Works Too Well? / Lewis Hammond segment; Nathan Labenz host | 2026-09-27 (0d) | [Episode/transcript](https://www.cognitiverevolution.ai/ai-am-what-if-it-works-too-well-colluding-agents-200m-safety-orgs-virtual-cells-saturate-at-2/) | S, agent-monitoring paragraphs immediately before 19:51 through 20:59. Observing messages alone is not outcome verification. Automatic transcript; incident claims not independently verified or used. |
| 10 | Cognitive Revolution — No Code Is Code / Wade Foster | 2026-09-17 (10d) | [Episode/transcript](https://www.cognitiverevolution.ai/no-code-is-code-zapier-ceo-wade-foster-on-headless-tools-zapier-mcp-automation-bench/) | S, 29:05–29:30 and 57:59–1:00:33. Feedback reasons and source verification. Automatic transcript. |
| 11 | Practical AI 373 — AGENTS.md to Enterprise / Nick Kuhn | 2026-09-24 (3d) | [Episode](https://practicalai.show/373) / [transcript](https://practicalai.show/373/transcript) | S, 24:21–26:35. Scoped tools, identity and observable events; adapter context. |
| 12 | Practical AI 372 — AI search / Liam Dunne, Ben Moore | 2026-09-17 (10d) | [Episode](https://practicalai.show/372); transcript not inspected | N, synopsis. Discovery relevance lower than repeat-failure prevention. |
| 13 | Practical AI 371 — Computer-use agents / Demetrios Brinkmann | 2026-09-10 (17d) | [Episode](https://practicalai.show/371) / [transcript attempted](https://practicalai.show/371/transcript) | N; transcript fetch error. Notes describe harness/integration issues; no transcript claim. |
| 14 | Practical AI 370 — Architecture / Chetan Gupta | 2026-09-03 (24d) | [Episode](https://practicalai.show/370) / [transcript attempted](https://practicalai.show/370/transcript) | N this run; transcript fetch error. Prior proposal used it; not counted as a fresh read. |
| 15 | Practical AI 369 — Agentic AI foundation / Angie Jones | 2026-08-28 (30d) | [Episode](https://practicalai.show/369) / [transcript](https://practicalai.show/369/transcript) | S, 16:23–18:25. Embed tested practices in repositories. |
| 16 | ThursdAI Sept 24 / Alex Volkov and panel | 2026-09-24 (3d) | [Episode/newsletter](https://sub.thursdai.news/p/thursdai-sep-24-opus-55-beats-fable); transcript not inspected | N, official episode listing. Broad model release roundup; headline price claims not used. |
| 17 | ThursdAI Sept 17 / David Pawlan, Alex Volkov | 2026-09-17 (10d) | [Episode/transcript](https://thursdai.news/ep/sep-17-2026) | S, 1:18:02–1:20:42. Memory contradiction tests and model/harness/context confounds. Transcript production method unverified. |
| 18 | TWIML 777 — Voice agents / Alex Smola | 2026-09-16 (11d) | [Episode](https://twimlai.com/podcast/twimlai/voice-agents-ai-avatars); no transcript accessed | N, synopsis. Real-time interaction tradeoffs; weaker fit. |
| 19 | TWIML 776 — Tokenomics / Christopher Potts | 2026-09-09 (18d) | [Episode](https://twimlai.com/podcast/twimlai/do-ai-tokenomics-matter-more-than-model-benchmarks); no transcript accessed | N, About section. Measure value per work outcome; no token-price assumptions adopted. |
| 20 | TWIML 775 — Spatial AI / Justin Johnson | 2026-09-01 (26d) | [Episode](https://twimlai.com/podcast/twimlai/world-models-future-spatial-ai); no transcript accessed | N, listing. Simulation relevance but larger scope. |
| 21 | Lex Fridman 501 — Agentic engineering / DHH | 2026-08-26 (32d; older support) | [Episode](https://lexfridman.com/dhh-2) / [transcript](https://lexfridman.com/dhh-2-transcript) | S, 2:59:00–2:59:56. Test output can be untrusted input. Older episode adds a specific import-isolation consideration; [official archive](https://lexfridman.com/category/ai/) provides date. |
| 22 | No Priors — Diffusion inference / Stefano Ermon | 2026-09-18 (9d) | [Official-linked episode listing](https://podcasts.apple.com/us/podcast/why-diffusion-will-win-ai-inference-with-inception-co/id1668002688?i=1000790491295); no transcript accessed | N, listing and chapter summary. Architecture/latency discussion; not used as mechanism evidence. |

### Roster coverage outside the 22-candidate shortlist

- **The Gradient:** checked [official podcast archive](https://thegradientpub.substack.com/s/podcast/archive). Most recent visible item: “2025 in AI” with Nathan Benaich, January 22, 2026 (248 days old). No transcript inspected; no current-window candidate admitted.
- **MLOps Community:** checked [official site](https://mlops.community/) and [podcast page](https://mlops.community/podcast). Retrieved page emphasized February entries. Search exposed “Walking Tokyo Talking Agent Protocols” with Angie Jones, September 18, through a third-party listing; did not establish a recent accessible official transcript. Excluded from counted shortlist rather than inflate coverage.
- **No Priors:** official [Linktree](https://linktr.ee/nopriors) linked Apple episode listings and a Sarah Guo transcript endpoint; transcript endpoint returned an error. Used notes only.
- **ThursdAI:** checked [official episodes index](https://thursdai.news/episodes). Search and archive snippets conflicted on parts of September 24 title; canonical episode listing used, with no downstream product-release assertions.

## Promotion instruction

Paste this with the downloaded proposal available to the build agent:

> Read `PaulOS-Podcast-App-2026-09-27-swarm-regression-forge.md` and implement its BUILD PROMPT. First inspect AGENTS.md and the existing Paul OS/Swarm Court inventory, reuse existing evaluation and promotion capabilities, and complete the synthetic demo plus required handoff artifacts. Keep real work context local. Report verification and integration gaps. Ask for my selected GitHub destination and publication authorization only when publication is needed; do not deploy automatically.

