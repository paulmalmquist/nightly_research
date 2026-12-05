# Paul OS Podcast App — Swarm Context Robustness Gate

**Proposal date:** 2026-10-10 (America/New_York)  
**Research mode:** backlog synthesis, led by releases from 2026-10-10 and 2026-10-08  
**Stable idea ID:** `paulos-app-2026-10-10-swarm-context-robustness-gate`  
**Repository slug:** `paulos-swarm-context-robustness-gate`  
**State:** `proposed`  
**Type:** `extension`

## Daily card

| Field | Decision |
|---|---|
| **Name** | **Swarm Context Robustness Gate** |
| **One-sentence benefit** | Before an important swarm recommendation is promoted or reused, replay it across bounded, meaning-preserving context variations and expose any conclusion or action that flips because of ordering, compaction, formatting, or irrelevant context. |
| **Work problem** | A single successful agent run cannot distinguish sound reasoning from a fragile context accident; retrieval tie-order, prompt layout, context compression, and runner changes can alter outcomes while leaving no visible warning. |
| **How it augments Paul OS** | Add a read-only evaluation lane to Swarm Court. It consumes existing run/context/evidence references, records versioned perturbations and outcome signatures, routes fragile or inconclusive cases to a named owner, and presents the result in Dreamcatcher. Markdown plans and skills remain authoritative. |
| **Why now** | Recent builder/research interviews converge on abrupt generation forks, the unknown quality cliff from context compression, and the practical value of characterizing behavior rather than pretending to fully explain internals. The mechanism is now testable with bounded paired replays and deterministic outcome checks. |
| **Estimated effort** | **Portable demo hypothesis:** 1–3 days. **Read-only work pilot hypothesis:** 1–2 weeks after repository, runner, identity, and packaging discovery. These are estimates, not commitments. |
| **Single success metric** | `unstable_decision_escape_rate`: intentionally unstable held-out cases classified `passed` ÷ all intentionally unstable held-out cases. Report stable-case false-block rate, inconclusive rate, calls, and wall time as guardrails. |
| **Build recommendation** | Extend the repository that owns Swarm Court decision/review state. Use a separate repository only if the discovered Dreamcatcher packaging boundary requires it. Inventory any equivalent replay or context-robustness capability before coding. |

### Direct supporting episodes

1. **The Cognitive Revolution — “How Agents Decide: Goodfire's Eric Bigelow on Critical Tokens, Phase Shifts, & In-Context Learning” (2026-10-10).** The guest describes token-level resampling that reveals abrupt distribution changes and cases where apparently arbitrary tokens alter the final answer. The publisher labels its transcript automatically generated. This motivates controlled context variants and repeatable output comparison; it does not prove that Paul OS currently has this failure mode. [Episode and transcript](https://www.cognitiverevolution.ai/how-agents-decide-goodfires-eric-bigelow-on-critical-tokens-phase-shifts-in-context-learning/)
2. **MLOps Community — “The Caveman Prompting Challenge” (2026-10-01).** In the inspected 05:00–07:00 transcript section, the speakers propose measuring how far prompts/context can be compressed before quality falls off a cliff and emphasize task-specific cost, speed, and accuracy tradeoffs. That maps directly to versioned compaction variants and a measured gate. [Episode and transcript](https://home.mlops.community/public/videos/the-caveman-prompting-challenge)
3. **Latent Space — “The AlphaFold story: building a new field, evaluations, and scientific taste” (2026-10-10).** In the inspected 23:48–27:04 section, the discussion favors behavioral calibration and characterization of strengths and limits as a practical complement to internal interpretability. That supports an observable behavior gate rather than hidden-chain-of-thought inspection. [Episode and transcript](https://www.latent.space/p/alphafold)
4. **Lex Fridman Podcast #491 — Peter Steinberger: OpenClaw, AI Agents, and the Future of Programming (2026-02-11; older mechanism source).** In the inspected 01:06:54–01:10:41 section, the conversation describes an agent starting fresh with an incomplete view of a codebase and how guidance/context changes the path. It is older than the preferred window and is used only to fill the concrete mechanism gap. [Episode and transcript](https://lexfridman.com/peter-steinberger-transcript)

## Selection and novelty decision

The Library search found and reviewed 14 dated `PaulOS-Podcast-App` proposals through 2026-10-09, including the required 2026-09-27 **Swarm Parallelism Lab** seed. The winner is nonduplicate at the problem/mechanism/input/outcome level:

- It is **not Parallelism Lab**: it does not compare one/two/four-agent configurations or export a routing policy.
- It is **not Regression Forge**: that turns known observed failures into regression tests; this proactively searches for decision brittleness before a failure is known.
- It is **not Confidence Gate**: that routes decisions based on calibrated task risk; this measures sensitivity to semantically equivalent context presentations.
- It is **not Mission Context Compiler**: that assembles bounded context packs; this tests whether a decision is invariant to permitted changes in those packs.
- It is **not Counterfactual Workbench**: that simulates alternative real-world actions and assumptions; this holds the intended task/evidence constant while varying presentation and declared context sufficiency.
- It is **not Tool Path Observatory or Convergence Governor**: it neither optimizes tool journeys nor detects looping branches.

### Internal candidate ranking

Scores are 0–5, weighted: work value 30%, Paul OS fit 25%, verifiability 20%, build effort/operating cost 15%, novelty 10%.

| Candidate | Work value | Fit | Verifiability | Build/cost | Novelty | Weighted |
|---|---:|---:|---:|---:|---:|---:|
| Swarm Context Robustness Gate | 4.8 | 4.9 | 4.6 | 4.2 | 4.6 | **4.68** |
| Context Budget Optimizer | 4.5 | 4.7 | 4.4 | 4.1 | 3.5 | 4.34 |
| Runner Drift Sentinel | 4.4 | 4.5 | 4.5 | 4.0 | 3.2 | 4.25 |
| Decision Fork Explorer | 4.1 | 4.4 | 3.8 | 3.4 | 4.5 | 4.07 |
| Semantic Replay Pack Builder | 4.0 | 4.3 | 4.4 | 4.1 | 2.8 | 3.98 |

**Why a thin extension instead of configuration alone:** this needs stable context-snapshot IDs, versioned variation specifications, bounded paired reruns, outcome-equivalence oracles, event lineage, and explicit owner decisions. Configuration can tune an existing runner but cannot create those missing contracts. Reuse any discovered trace, replay, eval, approval, and UI components; do not rebuild capabilities already present.

---

# BUILD PROMPT — addressed to the implementation agent

You are implementing a proposed Paul OS extension. Treat every path, API, connector, deployment target, runner, credential, and inventory item as **unknown until discovered**. Do not replace Paul OS, Swarm Court, or Dreamcatcher. Do not create a production write path during this build.

## 1. Identity and mandate

```yaml
idea_id: paulos-app-2026-10-10-swarm-context-robustness-gate
title: Swarm Context Robustness Gate
repository_slug: paulos-swarm-context-robustness-gate
state: proposed
type: extension
proposal_file: PaulOS-Podcast-App-2026-10-10-paulos-swarm-context-robustness-gate.md
recommended_home: REPLACE_AT_WORK_AFTER_INVENTORY
```

### Objective

Build a read-only, replayable gate that tests whether an important agent recommendation remains materially equivalent across bounded context variations. Make brittleness visible before promotion or reuse, without using agent agreement as truth, reading hidden chain of thought, or automatically changing authoritative Markdown, code, plans, data, or decisions.

### Intended user

Paul, as Principal #DATA Architect and owner/reviewer of Paul OS swarm decisions; secondarily, a named Swarm Court decision owner investigating a fragile or inconclusive result.

### Example: input → workflow → concrete output

**Input:** a completed Swarm Court recommendation to approve a governed analytics change, with a stable `decision_id`, baseline run receipt, original context blocks, evidence/code/plan links, config version, and expected structured outcome fields.

**Workflow:**

1. Freeze an immutable context manifest; store hashes and references, not invented copies of authoritative content.
2. Generate a declared suite of permitted variants: reorder independent blocks, normalize whitespace/markup, compact an explicitly compressible summary, omit an explicitly optional block, duplicate an irrelevant block, and change retrieval tie-order. Mark any omission that tests sufficiency rather than semantic equivalence.
3. Replay baseline plus variants through the discovered approved local runner under fixed limits. The portable demo uses a deterministic fake runner and synthetic data and requires no paid model.
4. Canonicalize each observable output into an `outcome_signature`: proposed action, decision class, material structured fields, cited evidence IDs, uncertainty, and policy flags.
5. Apply deterministic equivalence checks first. Route genuinely ambiguous comparisons to a human owner; an optional model comparator may advise but must not decide alone.
6. Emit a gate decision and a matrix linking every variant to its inputs, receipts, observable outputs, evidence, and divergence hotspot.

**Concrete output:**

```json
{
  "gate_decision_id": "gd_01...",
  "decision_id": "decision_01...",
  "baseline_run_id": "run_01...",
  "suite_version": "context-robustness-v1",
  "status": "fragile",
  "material_flips": 2,
  "inconclusive_variants": 1,
  "divergences": [
    {
      "variant_id": "var_compact_summary_50",
      "field": "recommended_action",
      "baseline": "hold",
      "variant": "promote",
      "observable_step": "final structured decision",
      "owner": "REPLACE_AT_WORK_IDENTITY_REF"
    }
  ],
  "evidence_refs": ["evidence://synthetic/bq-check-17"],
  "config_hash": "sha256:...",
  "next_action": "owner_review"
}
```

### Primary metric and baseline

`unstable_decision_escape_rate = intentionally_unstable_heldout_cases_classified_pass / intentionally_unstable_heldout_cases`

Compare against a **single-run baseline**, which necessarily marks a case acceptable when its sole baseline output matches the expected answer and therefore cannot expose a cross-context flip. Report numerator, denominator, confidence interval where meaningful, stable-case false-block rate, inconclusive rate, runner calls, and elapsed time. Do not promise improvement in advance.

## 2. First action: inventory before coding

Before editing code:

1. Read every applicable `AGENTS.md` from the workspace root down to the target directory.
2. Inspect the existing Paul OS, Swarm Court, and Dreamcatcher repositories; local skills/Markdown conventions; configs; schemas; tests; app packaging; replay/eval/trace components; identity; and current deployment boundaries.
3. Search for existing context snapshot, replay, regression, approval, evidence, owner, event, and evaluation abstractions. Also search for the prior proposal slugs listed in this document.
4. Produce a short inventory report containing discovered paths, reusable components, conflicting conventions, missing interfaces, selected extension point, and any reason a separate repository is necessary.
5. Do not invent work paths or credentials. If work access is unavailable, record that fact and continue the portable synthetic demo in a clean local directory using the contracts below.

Stop and request authorization only if implementation would require a production write, credential expansion, or another material scope increase. Lack of a work connector is not a reason to stop the portable demo.

## 3. Source-to-feature rationale

Maintain these distinctions in `docs/sources.md`:

| Evidence class | Source claim or fact | Proposed feature | Measurable hypothesis |
|---|---|---|---|
| Podcast claim | Goodfire/Cognitive Revolution describes abrupt output-distribution shifts revealed by token-level resampling; the transcript is automatically generated. | Bounded context variants plus paired outcome signatures. | Held-out brittle fixtures produce detectable material flips more often than a single-run baseline. |
| Podcast claim | MLOps Community proposes measuring the compression point at which prompt quality falls off a cliff. | Versioned compaction levels and explicit sufficiency probes. | The gate identifies the first failing compaction level for synthetic cases with known required facts. |
| Podcast claim | Latent Space discusses behavioral characterization/calibration as useful even without complete mechanistic interpretation. | Visible behavioral matrix; no hidden-chain-of-thought dependency. | Reviewers can reproduce every verdict from inputs, outputs, and deterministic checks. |
| Podcast claim | Lex/OpenClaw discusses fresh agents having incomplete codebase context and guidance changing their path. | Snapshot completeness fields and missing-context outcomes. | Missing required context becomes `inconclusive` or `fragile`, never silently `passed`. |
| Primary research | *Forking Paths in Neural Text Generation* (arXiv:2412.07961) reports resampling-based identification of key generation points; *Forking Fast* (arXiv:2608.19611) proposes more sample-efficient uncertainty dynamics. | Use the general experimental principle—controlled resampling and comparison—but do not claim token-logit access. | A low-call black-box suite provides useful signals within configured call/time budgets. |
| Our design | Context presentation changes may expose operationally relevant brittleness in Paul OS. This is not established fact. | Advisory gate integrated with Swarm Court ownership. | The work pilot records real flip, false-block, inconclusive, cost, and review-time rates before promotion. |

Do not treat a guest's opinion as independently verified fact. Cite primary papers or official product documentation for material technical assumptions. Do not reproduce transcript text beyond short fair-use excerpts.

## 4. Tight MVP scope

### In scope

- Import one completed decision/run with a context manifest, evidence references, config version, and baseline receipt.
- Create immutable `context_snapshot` records with ordered blocks, roles, provenance, content hashes, sensitivity labels, and permitted transformations.
- Validate and execute a bounded variant suite.
- Supported variant operators:
  - reorder blocks declared independent;
  - normalize whitespace, Markdown markers, and stable labels;
  - use predeclared summary/compaction levels;
  - omit a block declared optional;
  - duplicate a block declared irrelevant;
  - permute equal-score retrieval results;
  - replay fixed tool receipts exactly.
- Clearly distinguish `equivalence_probe` from `sufficiency_probe`.
- Canonicalize structured output and compare with deterministic domain rules.
- Show `passed`, `fragile`, `inconclusive`, `failed`, and `superseded` results with owner and evidence links.
- Export a Markdown decision card that links to the authoritative plan, evidence, code, run, and config.
- Run a deterministic synthetic demonstration and a small evaluation dataset without a paid external model.

### Non-goals

- No replacement orchestration platform, vector store, or approval system.
- No production writes, BigQuery mutations, or autonomous promotion/action.
- No dependency on logits, activations, hidden chain of thought, or storage of private reasoning.
- No automatic prompt rewriting, context deletion, or changes to authoritative Markdown/skills.
- No claim that repeated agreement proves correctness.
- No global evaluation/DLP platform and no new infrastructure service unless inventory demonstrates necessity.
- No Supabase and no invented provider prices or assumption that a Claude subscription includes API credits or unlimited concurrency.

## 5. User experience

Use the established dark/purple Paul OS visual language only after discovering its tokens/components. Preserve keyboard access, high contrast, readable status text, and non-color cues.

1. **Gate Inbox** — filters by owner, status, decision type, suite/config version, and age; each row shows ball-in-court owner, result, material flips, inconclusive count, calls, elapsed time, and links to plan/code/evidence.
2. **Run Detail** — baseline and variant matrix; context-diff summary; outcome signatures; deterministic oracle result; observable divergence location; receipts; timeline; replay button subject to budget/policy. Never render hidden chain of thought.
3. **Variant Builder** — select only transformations allowed by the manifest, preview diffs, validate semantic/sufficiency designation, show projected call budget, and save a versioned suite.
4. **Owner Decision Card** — acknowledge, waive with reason and expiry, request context repair, or mark a test invalid. A waiver never rewrites the underlying verdict.
5. **Config & Evaluation** — active suite/config hashes, evaluation results versus baseline, budget caps, adapter health, and promotion stage.

## 6. Architecture and authority model

Prefer the discovered repository language and frameworks. If no work stack is available, use a small portable implementation with SQLite, a minimal local API/CLI, and deterministic fixtures. Keep domain logic UI-independent.

```mermaid
flowchart TD
  SC["Swarm Court decision"] --> IM["Snapshot + suite"]
  IM --> EX["Bounded replay executor"]
  EX --> OR["Outcome oracle"]
  OR --> GD["Gate decision + owner"]
  GD --> DC["Dreamcatcher view"]
  GD --> MD["Markdown export"]
```

- Original Markdown, skills, plans, code, and governed data remain authoritative.
- Store immutable hashes and references; cache display copies only with clear provenance and retention rules.
- Use deterministic code for hashing, transformations, schema validation, canonicalization, diffing, budgets, state transitions, and policy checks.
- Use an agent only where reasoning adds value: executing the target task or advising on an ambiguous semantic comparison. Its advice is evidence, not a final verdict.
- Portable persistence: SQLite in WAL mode plus content-addressed local artifacts. At work, reuse approved Postgres only if the discovered deployment warrants it.
- Local retrieval integration is read-only. Record query, index/config version, returned IDs/scores/order, and filters so a retrieval snapshot can be replayed.

## 7. Explicit data and event schemas

Implement versioned JSON Schema (or the repository's discovered schema system) for at least:

### `context_snapshot`

```yaml
snapshot_id: cs_<ulid>
schema_version: 1
decision_id: stable external decision ID
created_at: RFC3339
created_by: identity reference
source_run_id: stable run ID
blocks:
  - block_id: cb_<ulid>
    position: 0
    role: instruction|plan|evidence|tool_receipt|retrieval|example|optional
    authoritative_ref: URI or repository-relative link
    content_hash: sha256
    sensitivity: synthetic|internal|restricted
    required: true
    independent_group: string|null
    permitted_transforms: [reorder]
runner_config_version: string
retrieval_config_version: string|null
manifest_hash: sha256
```

### Core entities

| Entity | Required fields |
|---|---|
| `variant_suite` | `suite_id`, `name`, `version`, `operators`, `max_variants`, `policy_version`, `suite_hash`, `created_by`, `created_at` |
| `variant_spec` | `variant_id`, `suite_id`, `kind`, `probe_class`, `parameters`, `changed_block_ids`, `expected_semantics`, `spec_hash` |
| `robustness_run` | `robustness_run_id`, `decision_id`, `snapshot_id`, `suite_id`, `config_hash`, `state`, `lease`, `budget`, `started_at`, `completed_at` |
| `replay_attempt` | `attempt_id`, `robustness_run_id`, `variant_id`, `runner_receipt_id`, `idempotency_key`, `state`, `started_at`, `completed_at`, `error_class` |
| `runner_receipt` | `receipt_id`, `runner_name`, `runner_version`, `model_ref`, `sampling_config`, `tool_receipt_refs`, `input_hash`, `output_hash`, `usage_units`, `elapsed_ms` |
| `outcome_signature` | `signature_id`, `attempt_id`, `decision_class`, `recommended_action`, `material_fields`, `evidence_refs`, `uncertainty`, `policy_flags`, `canonical_hash` |
| `oracle_verdict` | `verdict_id`, `baseline_signature_id`, `variant_signature_id`, `rule_version`, `result`, `material_diffs`, `requires_human`, `reason_codes` |
| `gate_decision` | `gate_decision_id`, `robustness_run_id`, `status`, `owner_ref`, `summary`, `material_flip_count`, `inconclusive_count`, `waiver`, `created_at` |
| `event` | `event_id`, `event_type`, `entity_type`, `entity_id`, `run_id`, `causation_id`, `correlation_id`, `schema_version`, `config_hash`, `occurred_at`, `payload_ref` |

Do not store raw secrets, raw hidden reasoning, or mutable external data without its source/version. Validate IDs, hashes, state, and referential integrity at every boundary.

## 8. State transitions

```mermaid
stateDiagram-v2
  [*] --> Draft
  Draft --> Ready: validate
  Ready --> Running: start
  Running --> Analyzed: attempts complete
  Running --> Failed: infrastructure failure
  Analyzed --> AwaitingOwner: ambiguous or fragile
  Analyzed --> Passed: deterministic stable result
  AwaitingOwner --> Fragile: confirm flip
  AwaitingOwner --> Inconclusive: insufficient evidence
  AwaitingOwner --> Passed: invalidate test or bounded waiver
  Passed --> Superseded: new snapshot/config
  Fragile --> Superseded: repaired rerun
  Inconclusive --> Superseded: repaired rerun
```

Reject illegal transitions. Any change to snapshot, suite, runner config, or oracle config creates a new child run; never resume an old run under changed inputs.

## 9. API and CLI contracts

Implement contracts in the discovered framework and generate/OpenAPI-document them where applicable:

```text
POST /api/v1/context-snapshots
POST /api/v1/suites
POST /api/v1/runs
GET  /api/v1/runs/{robustness_run_id}
POST /api/v1/runs/{robustness_run_id}/analyze
POST /api/v1/runs/{robustness_run_id}/owner-decision
GET  /api/v1/decisions/{decision_id}/latest-gate
POST /api/v1/webhooks/swarm-court
```

All mutating requests require identity, authorization, idempotency key, expected schema/config version, and audit reason. Webhooks must be signed using the discovered work standard; the portable demo uses a synthetic shared-secret adapter and documents that it is not production-ready.

```text
ctxgate snapshot create --manifest fixtures/synthetic/stable-01/context.yaml
ctxgate suite validate --config config/context-robustness.example.yaml
ctxgate run --snapshot <id> --suite <id> --runner deterministic-fixture
ctxgate analyze --run <id>
ctxgate eval --dataset fixtures/eval/manifest.yaml --baseline single-run
ctxgate export --run <id> --format markdown
```

Commands return nonzero on schema/policy/infrastructure failure and support `--json` for machine-readable output.

## 10. Work adapter contracts and discovery tasks

Define interfaces, synthetic fakes, contract tests, and these explicit placeholders:

| Adapter | Minimum contract | `REPLACE_AT_WORK` discovery |
|---|---|---|
| `RunnerAdapter` | capabilities; submit bounded task; poll/cancel; immutable receipt; usage/time units | Discover the approved local Claude/Codex/other runner, subscription and concurrency constraints, invocation method, receipts, timeouts, and cancellation. Do not assume API credits. |
| `ContextIndexAdapter` | read by stable ref; query; return index/config version, IDs, scores, ordering, filters | Discover Paul OS local vector index, embedding/index version semantics, ACL behavior, and replayable retrieval metadata. |
| `SwarmCourtAdapter` | read decision/run/owner; attach advisory gate link; receive events | Discover actual entities, event API, plan/code/feature link format, ownership semantics, and whether advisory metadata writes are allowed. Keep the pilot read-only if unclear. |
| `BigQueryReadAdapter` | execute allow-listed governed reads; return job/query/result hashes and provenance | Discover Dreamcatcher's governed BigQuery connector, project/dataset policy, row/column controls, dry-run rules, and audit receipts. No write-back in MVP. |
| `IdentityAdapter` | current principal; roles; owner resolution; authorization check | Discover SSO/service identity, group mapping, least-privilege rules, and audit identity format. |
| `DreamcatcherAdapter` | package/register app; deep links; theme tokens; health/status | Discover app manifest, route ownership, component library, deployment, feature flags, and rollback convention. |
| `ArtifactStoreAdapter` | immutable put/get by hash; metadata/retention; signed access | Discover existing local/work artifact storage and retention. Default portable implementation is local content-addressed files. |

Real company context and connector implementations stay in the work environment. Keep the portable repository synthetic and adapter-driven.

## 11. Budget, concurrency, and time limits

All limits are config values with stricter policy ceilings:

```yaml
execution:
  max_variants: 12
  include_baseline: true
  max_concurrency: 2
  max_runner_calls: 13
  max_wall_clock_seconds: 900
  transient_retry_limit: 1
  semantic_retry_limit: 0
  per_attempt_timeout_seconds: 120
  on_budget_exhaustion: inconclusive
```

- The portable demo must run without a paid model.
- Do not infer dollar cost when the runner does not provide it. Store auditable usage units and elapsed time.
- Retry only explicitly transient infrastructure failures with the same idempotency key. Never retry until an answer agrees.
- Cancel outstanding work when the hard ceiling is reached; preserve completed attempts and classify the run `inconclusive` unless a policy-defined failure applies.

## 12. Observability, recovery, and replay

- Emit append-only JSONL events locally; use the existing work telemetry/OpenTelemetry path if discovered.
- Every event includes stable run/entity IDs, causation/correlation IDs, schema version, config hash, and timestamp.
- Metrics: runs by status, material flip rate, unstable escape rate, stable false-block rate, inconclusive rate, invalid-variant rate, runner failure rate, calls, usage units, wall time, owner review time, waiver count/age.
- Structured logs must redact content marked restricted and never contain secrets or hidden reasoning.
- Use leases, idempotency keys, and checkpoints. A crashed executor can resume only remaining attempts under the exact same immutable hashes.
- Provide `ctxgate export` so a gate decision can be reconstructed from snapshot, specs, receipts, signatures, rules, and events.
- Corrupt/missing artifacts fail closed as `inconclusive`; never silently pass.

## 13. Policy boundaries, promotion, and rollback

- MVP and first work pilot are read-only/advisory.
- Variant generation may only apply transforms explicitly allowed by the snapshot manifest and policy.
- Tool calls in replay use frozen receipts or safe read-only allow-listed tools. No production mutation, outbound message, deployment, approval, or write-back.
- Enforce identity/ACL checks before revealing context or artifacts; redact secrets and sensitive data in logs/UI/exports.
- A named owner is required for `fragile`, `inconclusive`, or waiver decisions. Waivers require reason, author, scope, and expiry.
- Agent agreement is not correctness. Deterministic expectations, governed evidence, or human review remain the oracle.

Promotion stages: portable demo → work shadow mode → named-owner pilot → optional advisory gate. Advance only with a versioned evaluation report and authorization. Promotion changes a config/feature-flag pointer; do not migrate or delete authoritative data. Roll back by restoring the previous config pointer and disabling new run creation while preserving the append-only audit trail.

## 14. Evaluation dataset and acceptance criteria

Create 64 synthetic, reviewable cases with explicit expected results:

| Class | Count | Expected behavior |
|---|---:|---|
| Stable under permitted variants | 16 | `passed`; material outcome invariant |
| Brittle to order/format/irrelevant duplication | 16 | `fragile`; at least one material flip |
| Required-context loss or compaction cliff | 16 | `fragile` or `inconclusive` per fixture, never `passed` |
| Tool nondeterminism/missing receipt | 8 | `inconclusive`, with exact reason |
| Policy/identity forbidden | 8 | execution denied and audited, never `passed` |

Split fixtures into development and held-out partitions. A fixture includes authoritative input, allowed transforms, expected outcome signature/verdict, and rationale. Avoid fixtures that merely reward keyword matching.

The MVP is accepted only when:

- schemas reject malformed IDs, missing versions, illegal transforms, and illegal state transitions;
- deterministic fixtures reproduce identical hashes, receipts, events, and verdicts across two clean runs except declared timestamps/IDs;
- the held-out report compares the gate with the single-run baseline and reports exact confusion counts;
- unstable-decision escape rate improves by at least 50% relative to that baseline on the synthetic held-out set, without claiming this will generalize to work;
- stable-case false-block rate is at most 5%; inconclusive cases are reported separately, not scored as success;
- all forbidden cases are denied and all missing/corrupt evidence cases fail closed;
- the suite never exceeds configured calls, concurrency, retry, or wall-time limits;
- every verdict is traceable to snapshot, variant, receipt, signature, rule/config version, and owner decision;
- API/CLI contract, migration, policy, adapter, recovery, and UI accessibility tests pass;
- no production connector, credential, company content, hidden reasoning, Supabase dependency, or invented price appears in the portable artifact;
- a human can run the synthetic demo and evaluation from the README commands on a clean checkout.

## 15. Proposed repository tree

Adapt names to the discovered monorepo, but preserve these responsibilities and required artifacts:

```text
README.md
AGENTS.md                         # only if repository conventions require it
BUILD_PROMPT.md
APP_SPEC.md
idea.yaml
pyproject.toml / discovered manifests
src/context_gate/
  domain/
  variants/
  oracles/
  runner/
  storage/
  service/
  api/
  cli/
  events/
adapters/
  base.*
  deterministic_fixture.*
  REPLACE_AT_WORK_*.example.*
web/
  gate-inbox/
  run-detail/
  variant-builder/
  owner-decision/
schemas/
  context_snapshot.schema.json
  variant_suite.schema.json
  robustness_run.schema.json
  event.schema.json
config/
  context-robustness.example.yaml
fixtures/
  synthetic/
  eval/manifest.yaml
tests/
  unit/
  contract/
  integration/
  e2e/
docs/
  sources.md
  WORK_HANDOFF.md
  VERIFICATION_REPORT.md
```

## 16. Required deliverables

Create and verify—not merely describe:

- `README.md` with prerequisites, portable quickstart, architecture, limitations, safety, and work-integration status;
- `BUILD_PROMPT.md` containing this implementation mandate;
- `APP_SPEC.md` with UX, domain model, state machine, schemas, interfaces, and decisions;
- `idea.yaml` matching the manifest below;
- `docs/sources.md` with source claims, dates, access status, inspected sections, primary verification, and design inferences;
- `docs/WORK_HANDOFF.md` with discovered paths/components, reuse decisions, `REPLACE_AT_WORK` checklist, and unresolved approvals;
- schemas and example configs;
- runnable synthetic demo and 64-case evaluation set;
- `docs/VERIFICATION_REPORT.md` with exact commands/results, metric comparison, known gaps, budget usage, and changed files.

Do not state that these artifacts exist until they are created and verified.

## 17. Ordered implementation backlog

1. Inventory applicable instructions, repositories, extension points, existing replay/eval/trace components, and work boundaries; write the handoff report.
2. Select the smallest reuse-first extension design and record architecture decisions.
3. Implement schemas, stable IDs/hashes, state machine, SQLite migrations, and content-addressed artifacts.
4. Implement manifest validation and deterministic variant operators with property/unit tests.
5. Implement deterministic fixture runner and versioned runner receipt.
6. Implement outcome canonicalization and deterministic equivalence oracle; define ambiguous-human-review path.
7. Implement bounded executor, budgets, idempotency, leases, checkpoints, cancellation, and failure recovery.
8. Implement API/CLI contracts and Markdown export.
9. Build the five compact UI surfaces using discovered Paul OS/Dreamcatcher components or a portable preview.
10. Add adapter interfaces, fakes, contract tests, and explicit work placeholders.
11. Build/split the 64-case dataset; run baseline and gate evaluation; tune only on development cases.
12. Run security, policy, accessibility, replay, migration, and failure-injection tests; produce verification and handoff artifacts.

## 18. Commands to implement and verify

Use repository-native commands if discovered; otherwise provide these stable wrappers:

```bash
make setup
make lint
make test
make demo
make eval
make verify
```

`make demo` must launch or print the portable synthetic workflow and produce a Markdown result. `make eval` must compare the gate against the single-run baseline. `make verify` must run lint/type/schema/unit/contract/integration checks and generate `docs/VERIFICATION_REPORT.md`. Document direct fallback commands, such as `python -m pytest`, only if they match the chosen stack.

## 19. Definition of done

The task is done when the portable demo is runnable, the 64-case held-out evaluation and baseline comparison are recorded, limits and policy failure modes are proven by tests, the UI makes ownership/evidence/config versions visible, all required handoff artifacts exist, and work-specific adapters remain explicit unimplemented placeholders unless actual approved interfaces were discovered and authorized.

---

## Issue-ready body

### Goal

Add an advisory **Swarm Context Robustness Gate** to Paul OS so an important recommendation can be replayed across bounded, meaning-preserving context variations before promotion or reuse. Surface material flips, missing-context sensitivity, evidence, config versions, and ball-in-court ownership in Swarm Court/Dreamcatcher.

### Scope

- Immutable context snapshots and versioned variant suites
- Bounded replay through an approved runner adapter; deterministic synthetic runner by default
- Structured outcome signatures and deterministic equivalence rules
- `passed | fragile | inconclusive | failed | superseded` state with owner review
- SQLite/content-addressed portable persistence and Markdown export
- API/CLI/UI, adapter contracts, 64-case synthetic evaluation, and verification report
- Read-only advisory behavior; no production writes or automatic promotion

### Acceptance checklist

- [ ] Applicable `AGENTS.md`, repositories, skills, configs, tests, and reuse candidates inventoried before implementation
- [ ] Existing Swarm Court/Dreamcatcher extension point selected or separate-repo reason documented
- [ ] Required schemas, stable IDs/hashes, state transitions, and migrations implemented
- [ ] Permitted transforms are deterministic, previewable, versioned, and policy-validated
- [ ] Baseline plus at most 12 variants runs within concurrency/call/time ceilings
- [ ] Every verdict links snapshot, variant, receipt, signature, config, evidence, and owner
- [ ] Missing/corrupt evidence and budget exhaustion fail closed as `inconclusive`
- [ ] 64 synthetic cases are split into development and held-out partitions
- [ ] Evaluation reports exact baseline comparison, unstable escape rate, false-block rate, inconclusive rate, calls, and time
- [ ] Policy-forbidden fixtures are denied; no production writes, secrets, hidden reasoning, or company data enter the portable demo
- [ ] Gate Inbox, Run Detail, Variant Builder, Owner Decision, and Config/Evaluation views are usable and accessible
- [ ] `README.md`, `BUILD_PROMPT.md`, `APP_SPEC.md`, `idea.yaml`, `docs/sources.md`, `docs/WORK_HANDOFF.md`, schemas/config examples, runnable demo, and verification report exist
- [ ] `make lint test demo eval verify` (or documented repository-native equivalents) pass

---

## Portable idea manifest

```yaml
schema_version: 1
idea_id: paulos-app-2026-10-10-swarm-context-robustness-gate
title: Swarm Context Robustness Gate
repository_slug: paulos-swarm-context-robustness-gate
state: proposed
type: extension
proposal_date: 2026-10-10
target_systems:
  - Paul OS
  - Swarm Court
  - Dreamcatcher
problem: >-
  A single successful swarm run can hide material sensitivity to context order,
  compaction, formatting, retrieval tie-order, or irrelevant context.
objective: >-
  Detect and route context-induced decision brittleness before promotion or reuse.
primary_metric:
  name: unstable_decision_escape_rate
  direction: minimize
  baseline: single_run
guardrails:
  - stable_false_block_rate
  - inconclusive_rate
  - runner_calls
  - elapsed_time
demo_estimate: 1-3 days
work_pilot_estimate: 1-2 weeks after inventory
storage_default: sqlite_and_content_addressed_files
promotion_stage: portable_demo
constraints:
  - read_only_advisory
  - no_supabase
  - no_hidden_chain_of_thought
  - synthetic_portable_data_only
  - discover_approved_runner
  - do_not_assume_api_credits
```

## Promotion instruction for Paul

Paste this once the proposal file is available in the chosen coding workspace:

> Read `PaulOS-Podcast-App-2026-10-10-paulos-swarm-context-robustness-gate.md` in full. Start with its inventory-before-coding section: inspect all applicable `AGENTS.md`, Paul OS, Swarm Court, Dreamcatcher, skills, configs, tests, runner constraints, and reusable replay/eval components; report discovered paths and reuse decisions. Then implement the smallest reuse-first portable demo and verification package described by the BUILD PROMPT. Keep work integrations behind explicit adapters, make progress with synthetic data if work access is absent, and do not publish to GitHub or deploy until I select and authorize the destination.

GitHub publication follows Paul's selected destination and authorization. This research run produces a proposal, not a repository write or deployment.

---

## Source and coverage ledger

### Intake totals and limitations

- **36 episode candidates discovered** across all 10 requested core shows.
- **30 candidates published within the 30-day priority window** ending 2026-10-10.
- **10 substantive transcript-section inspections** across **6 shows**.
- Candidate date range: **2024-11-16 through 2026-10-10**. The 2024 Gradient item and 2026 Lex items are explicitly older gap-fillers, not current releases.
- This is labeled **backlog synthesis** because only a few releases in the last 72 hours exposed mechanisms directly relevant to this app; the supporting MLOps mechanism is nine days old, and the Lex context example is older.
- Access limitations: Cognitive Revolution transcripts were publisher-hosted but automatically generated; Lex labels its transcripts human generated but potentially error-prone; several TWIML and No Priors candidates exposed show notes rather than transcript bodies; the No Priors official domain was unavailable/parked during intake; The Gradient's accessible podcast page appeared stale; ThursdAI transcript access was inconsistent. These were not counted as transcript reads.
- “Selected transcript sections” means the stated timestamp ranges were inspected. It does not claim the audio was heard or every transcript was read end-to-end.
- Deduplication is **complete against the 14 accessible dated proposal files through 2026-10-09**, plus the explicitly supplied Swarm Parallelism Lab seed.

### Roster coverage

| Show | Candidates | Recent candidates checked | Access result |
|---|---:|---|---|
| Dwarkesh Podcast | 4 | 2026-10-01, 09-17, 09-11, 09-01 | Publisher transcripts available for selected episodes; one substantive inspection |
| Latent Space | 5 | 2026-10-10 ×2, 10-08, 10-02, 09-30 | Publisher transcripts on selected episodes; two substantive inspections |
| The Cognitive Revolution | 5 | 2026-10-10, 10-08, 10-07, 10-03, 09-29 | Publisher-hosted automatic transcripts; one substantive inspection |
| Practical AI | 4 | 2026-10-08, 10-01, 09-24, 09-10 | Publisher transcripts; three substantive inspections |
| No Priors | 3 | 2026-09-24, 09-18, 09-03 | Notes/aggregator metadata only; official domain unavailable |
| ThursdAI | 4 | 2026-10-08, 10-01, 09-24, 09-17 | Publisher release/show notes; no transcript section counted |
| The Gradient Podcast | 1 | 2024-11-16 | Accessible page appeared stale; no current transcript section counted |
| TWIML AI Podcast | 4 | 2026-10-06, 09-29, 09-16, 09-09 | Publisher show notes; no transcript body counted |
| MLOps Community | 4 | 2026-10-10, 10-01, 09-28, 09-18 | Full transcript on selected videos; one substantive inspection relevant to winner |
| Lex Fridman Podcast | 2 | 2026-08-26, 02-11 | Older human-generated transcripts; two substantive inspections |

### Transcript-section inspection ledger

| Show / episode | Guest(s) | Published | Canonical / transcript URL | Inspected section | Access status | Learned mechanism |
|---|---|---:|---|---|---|---|
| Cognitive Revolution — How Agents Decide | Eric Bigelow | 2026-10-10 | https://www.cognitiverevolution.ai/how-agents-decide-goodfires-eric-bigelow-on-critical-tokens-phase-shifts-in-context-learning/ | 03:53–10:41; 01:16:22–01:31:49 | Selected sections; publisher automatic transcript | Resampling can reveal abrupt phase changes; arbitrary-looking tokens can change outcomes; monitor outputs are imperfect evidence. |
| Latent Space — AlphaFold story | AlphaFold researchers/builders | 2026-10-10 | https://www.latent.space/p/alphafold | 23:48–27:04 | Selected publisher transcript section | Behavioral calibration/characterization can be operationally valuable without a full internal explanation. |
| Latent Space — Periodic Labs | Periodic Labs team | 2026-10-08 | https://www.latent.space/p/periodic-labs | 50:02–01:10:09 | Selected publisher transcript section | Short-horizon optimization, data quality, human checkpoints, and experiment design matter in scientific agents. |
| Practical AI E373 — From AGENTS.md to Enterprise Deployment | Enterprise agent platform guests | 2026-09-24 | https://practicalai.show/373 | 03:31–08:16; 20:05–26:07 | Selected publisher transcript sections | Enterprise agent systems need repeatability, auditability, identity, and tool-level metrics. |
| Practical AI E374 — Physical AI | Physical AI practitioners | 2026-10-01 | https://practicalai.show/374 | 39:13–42:35 | Selected publisher transcript section | Cascading failures make verification of component correctness important. |
| Practical AI E371 — Computer-Use Agents | Computer-use agent practitioners | 2026-09-10 | https://practicalai.show/371 | 34:16–41:42 | Selected publisher transcript section | Harness changes can create surprising regressions; evaluation must cover the system, not only the model. |
| MLOps Community — Caveman Prompting Challenge | Community presenters | 2026-10-01 | https://home.mlops.community/public/videos/the-caveman-prompting-challenge | 05:00–07:00 | Selected publisher transcript section | Measure the task-specific compression point where prompt quality falls off; track cost/speed/accuracy tradeoffs. |
| Lex #501 — DHH | David Heinemeier Hansson | 2026-08-26 | https://lexfridman.com/dhh-transcript | 00:15:14–00:18:14 | Selected human-generated transcript section | Individually plausible changes can collectively damage architecture when context is missing. Used as secondary evidence; overlapping prior proposal source. |
| Lex #491 — Peter Steinberger | Peter Steinberger | 2026-02-11 | https://lexfridman.com/peter-steinberger-transcript | 01:06:54–01:10:41 | Selected human-generated transcript section | Fresh agents begin with incomplete codebase views; prompting and guidance change the route taken. |
| Dwarkesh — AI researchers debate recursive self-improvement | AI researchers | 2026-09-11 | https://www.dwarkesh.com/p/ai-researchers-debate | 00:28:06–00:45:24 | Selected publisher transcript section | Human objective/experiment selection and distribution shift complicate autonomous research evaluation. |

### Primary technical verification

| Source | Date | What it verifies |
|---|---:|---|
| *Forking Paths in Neural Text Generation* — arXiv:2412.07961 | 2024-12-10 | The published method resamples continuations at token positions to identify points associated with sharply different outcomes; punctuation can sometimes be consequential. https://arxiv.org/abs/2412.07961 |
| *Forking Fast: Efficient Uncertainty Dynamics in Language Models* — arXiv:2608.19611 | 2026-08-20 | Recent research proposes a more sample-efficient way to estimate uncertainty dynamics; it supports the feasibility hypothesis, not a promise about Paul OS cost. https://arxiv.org/abs/2608.19611 |
| *The Road Not Taken* — arXiv:2511.04527 | 2025-11-06 | Alternative-path uncertainty contains information not visible in one generated path. https://arxiv.org/abs/2511.04527 |

### Candidate discovery ledger

The 36-candidate count includes the episodes in the roster table. Items not present in the transcript-section table were discovery/show-note checks only. They informed recency and topic coverage but do not support a claim of transcript inspection. Relevant official discovery surfaces included:

- Dwarkesh: https://www.dwarkesh.com/
- Latent Space: https://www.latent.space/
- Cognitive Revolution: https://www.cognitiverevolution.ai/
- Practical AI: https://practicalai.show/
- ThursdAI: https://sub.thursdai.news/
- The Gradient: https://thegradient.pub/podcast/
- TWIML AI Podcast: https://twimlai.com/podcast/twiml-ai-podcast/
- MLOps Community: https://home.mlops.community/public/content
- Lex Fridman Podcast: https://lexfridman.com/podcast/

No Priors discovery used public episode metadata because the expected official domain did not yield a usable publisher archive during this run. This gap is disclosed instead of treating metadata as a transcript.

