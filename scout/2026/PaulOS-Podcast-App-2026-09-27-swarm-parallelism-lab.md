---
idea_id: PAULOS-PODCAST-2026-09-27-001
title: Swarm Parallelism Lab
repo_slug: paulos-swarm-parallelism-lab
type: extension
status: proposed
created: 2026-09-27
timezone: America/New_York
primary_metric: time_to_verified_completion
estimated_demo_effort: 1-3 engineering days
estimated_work_pilot_effort: 1-2 weeks
estimate_status: planning_estimate_unvalidated
---

# Swarm Parallelism Lab

Find out which Paul OS tasks benefit from more agents, and turn the evidence into a reusable routing policy.

## Daily idea card

**Problem:** A swarm can look busy without producing more verified work. More workers can increase context duplication, coordination time, retries and resource consumption. Paul needs evidence about where parallelism helps his own workflows.

**App:** A small evaluation app compares deterministic code, one agent, two agents and four agents on the same task fixtures. It shows completion quality, elapsed time, usage, failures and coordination overhead, then exports a proposed task-routing policy.

**Fit:** Extend the existing Paul OS / Swarm Court workflow with an experiment view and a policy artifact. Reuse its ownership and run views where available. Exact existing capabilities remain to be inventoried at work.

**Example:** Take a synthetic mart-certification package with three independent evidence checks and one final decision. Compare execution strategies, identify the cheapest strategy that meets the quality and time requirements, and export a versioned recommendation with its supporting runs.

**Success metric:** Reduce time to verified completion relative to the current single-agent baseline while maintaining the acceptance rate and staying inside the same configured resource envelope. A finding that one agent or deterministic code is best is a valid result.

**Effort:** An estimated 1–3 engineering days for an offline demonstrator; 1–2 weeks for a pilot connected to the existing runner. These are scope estimates, not commitments or measured results.

**Why now:** Noam Brown's recent discussion makes the parallelism trade-off explicit. Wade Foster's discussion adds a second question: which parts of a workflow should use deterministic code at all? The proposal below is our application of those ideas, not a design prescribed by the guests.

## Source evidence and coverage

This kickoff inspected selected transcript sections from **five episodes across four shows**. Four episodes were published within the preceding 30 days; one older episode supplies infrastructure context. This was a targeted initial sample, not a completed nightly broad scan. No audio listening or full-transcript read is claimed.

| Source | Published | Sections inspected | Observation and proposed use |
| --- | --- | --- | --- |
| [Dwarkesh: Noam Brown — Agent swarms, alignment, & recursive self-improvement](https://www.dwarkesh.com/p/noam-brown) | 2026-09-17 | Opening multi-agent section, starting 00:00; discussion of communication before 00:15:28 | Brown describes parallelism as a latency trade-off with efficiency penalties that vary by task. **Our proposal:** measure worker-count alternatives on Paul OS tasks rather than assume a speedup. |
| [The Cognitive Revolution: Wade Foster — No Code Is Code](https://www.cognitiverevolution.ai/no-code-is-code-zapier-ceo-wade-foster-on-headless-tools-zapier-mcp-automation-bench/) | 2026-09-17 | 05:21–18:02 and 23:02–29:05 | Foster discusses integration into existing daily tools, task-level cost/performance trade-offs, deterministic workflows and feedback on agent results. **Our proposal:** include a code baseline and verified outcomes. The publisher labels its transcript automatically generated. |
| [Practical AI 373: From AGENTS.md to Enterprise Deployment](https://practicalai.show/373/transcript) | 2026-09-24 | Selected passages around 19:13–24:21 and 27:11–29:29 | Nick Kuhn discusses agent deployment, scoped tools, shared memory and runtime isolation. **Our proposal:** reuse approved runner boundaries and separate shared context from run state. |
| [Practical AI 370: Less about Models; More about Architecture](https://practicalai.show/370/transcript) | 2026-09-03 | 31:38–35:50 | Chetan Gupta distinguishes the model from its harness, orchestration and assurance layers. **Our proposal:** record harness/config versions so experiments compare identifiable systems. |
| [Latent Space: Akshat Bubna — Why AI Infrastructure must evolve for Agent Experience](https://www.latent.space/p/modal2026) | 2026-07-08 | 04:32–06:11; 43:06–45:16 | Bubna discusses observability and infrastructure-enforced boundaries. **Our proposal:** expose actual run evidence and enforce limits in the runner. This episode is 81 days old and is supporting context, not a fresh release. |

Guest accounts are source claims. This proposal does not rely on their headline benchmark numbers or assume the same results will transfer to Paul OS. Technical implementation choices must be checked against the actual work environment and current primary documentation.

The attached `observation_loop-reep-research.md` informed the use of stable identity, config versions, evidence, replay and outcome measurement. Its architecture is design context, not confirmation of deployed infrastructure.

**Novelty check:** Compared against the visible descriptions of Paul OS, Swarm Court and Dreamcatcher. An initial title search for prior `PaulOS-Podcast-App` files returned no match; this does not establish that the work repositories lack a similar feature. Repository-level duplication remains an implementation discovery task.

## Formal build prompt

Copy everything from “Begin build prompt” through “End build prompt” to the implementation agent, or commit this file to the target repository and ask the agent to implement it.

### Begin build prompt

You are implementing **Swarm Parallelism Lab**, idea `PAULOS-PODCAST-2026-09-27-001`, proposed slug `paulos-swarm-parallelism-lab`, for Paul Malmquist's existing Paul OS agent swarm.

Build a working, inspectable extension that determines when additional workers improve a task's verified outcome. Complete the portable synthetic demonstrator and handoff even if live work integrations are unavailable. Clearly distinguish fixtures, imported observations, measured live runs and estimates.

### 1. Inspect the existing system first

Read applicable `AGENTS.md` files. Inventory the relevant Paul OS skills/Markdown structure, local retrieval index, Swarm Court task/run records, runner interfaces, existing evaluation features, UI components, tests and Dreamcatcher packaging contract. Use actual discovered paths in `docs/INVENTORY.md`.

Reuse an existing evaluation or routing module if it covers this need. Prefer an extension to the existing repository. Use the proposed standalone slug only when an isolated portable app makes integration simpler. Do not reimplement the whole swarm, replace the local context index or infer access to systems that are absent.

Preserve local Markdown and skill files as authoritative content. No Supabase. Use Paul's work-approved Claude runner when present; discover how its authentication, usage reporting, concurrency and limits actually work. A subscription does not establish API entitlement or unlimited parallel execution. Do not switch to a personal account or paid API as an implicit fallback.

### 2. Product objective and workflow

The primary user is Paul, evaluating swarm behavior before adopting a routing policy.

Example workflow:

1. Select a synthetic task suite or import existing sanitized run traces.
2. Choose a baseline and alternatives: deterministic code where applicable, one agent, two workers, four workers.
3. Choose the same task/context snapshot, evaluator version, resource cap and deadline for comparisons.
4. Execute the offline demo or analyze imported traces. Live execution is available only through a configured approved adapter.
5. Inspect results and bottlenecks, including unsuccessful runs.
6. Export a proposed routing policy and its evidence bundle to the existing work review process.

The result must answer: “For this kind of task, what execution strategy meets the required quality within our time and resource limits?”

Primary metric: time to verified completion. Always show it alongside acceptance rate, timeout/failure rate, total usage and the number of attempted tasks. Avoid selecting only successful runs and presenting an unfair comparison.

### 3. Tight MVP scope

Build four views, reusing existing components where practical:

- **Experiment setup:** task suite, context version, baseline, selected profiles, limits, mode and owner.
- **Run board:** dependency graph/timeline, explicit ball-in-court owner, task state, blockers, cancellations and links to evidence/code/plans.
- **Comparison:** acceptance rate, elapsed-time distribution, usage, coordination time, retries and context duplication. Label missing metrics as unknown.
- **Policy review:** recommended profile per task family, evidence sufficiency, underlying runs, proposed configuration diff and export action.

Use the established dark/purple Paul OS visual language. Any motion must reflect real state changes and support reduced motion. Every card should lead to the relevant evidence or artifact rather than decorative activity.

MVP exclusions: replacing Swarm Court, model training, autonomous production policy activation, real manufacturing actuation, unrestricted source-system write-back, and new cloud infrastructure purely for the demo. Direct peer-to-peer agent messaging can be studied later; it is not needed for the first worker-count experiment.

### 4. Architecture and contracts

Reuse the current stack. If building a standalone portable demo, a small Python/FastAPI service, SQLite run registry, local JSON/Markdown evidence files and a React interface are suitable proposed defaults. Verify dependencies and pinned versions in the target environment before implementation. The offline demo must run without model credentials or cloud access after dependency installation.

Separate these concerns:

- `TaskSuite`: immutable synthetic inputs, task family, dependencies and evaluator references.
- `ExperimentPlanner`: validates comparable profiles and creates run plans using deterministic code.
- `RunnerAdapter`: launches, observes and cancels approved work, or replays clearly labeled synthetic events.
- `Evaluator`: checks outputs against task-specific ground truth and records acceptance evidence.
- `Analyzer`: computes comparisons and flags incomparable or insufficient data.
- `PolicyExporter`: writes a proposed routing policy and evidence report without activating it.

Proposed adapter operations, to map onto the discovered runner:

```text
capabilities() -> Capabilities
start(task, context_refs, profile, limits, idempotency_key) -> RunHandle
poll(run_handle, cursor) -> EventBatch
cancel(run_handle, reason) -> CancellationResult
collect(run_handle) -> RunArtifacts
```

Capabilities must report whether token usage, per-call output limits, process cancellation and concurrency controls are supported. Do not advertise an enforceable hard token or dollar cap when the provider adapter cannot guarantee it. Use enforceable call/time/concurrency limits and label the remaining uncertainty.

Persist at least these entities:

| Entity | Required fields |
| --- | --- |
| Experiment | `experiment_id`, `suite_version`, `context_hash`, `evaluator_version`, `baseline_profile`, `profiles`, `resource_envelope`, `owner`, `created_at` |
| Run | `run_id`, `experiment_id`, `task_id`, `profile_id`, `attempt`, `mode`, `state`, `runner_version`, `model_id`, `config_hash`, `started_at`, `finished_at` |
| Task | `task_id`, `task_family`, `dependencies`, `input_refs`, `expected_output_schema`, `owner`, `deadline` |
| Event | `event_id`, `run_id`, `task_id`, `event_type`, `timestamp`, `actor`, `owner`, `evidence_refs`, `sequence_number` |
| Usage | `run_id`, `input_tokens`, `output_tokens`, `cached_tokens`, `usage_source`, `cost_status`, `estimated_cost`, `pricing_version` |
| Evaluation | `run_id`, `accepted`, `checks`, `failure_codes`, `evidence_refs`, `review_status`, `evaluator_version` |
| Policy candidate | `policy_id`, `version`, `task_family`, `recommended_profile`, `constraints`, `evidence_run_ids`, `status`, `supersedes` |

Nullable metrics remain null, never silently zero. Capture coordinator and verifier usage as well as worker usage. Keep cost estimates separate from measured tokens and actual billing; a fixed subscription is not evidence that incremental work has zero resource cost.

Run states: `queued`, `running`, `awaiting_input`, `verifying`, then `completed`, `failed`, `cancelled` or `budget_exhausted`. Record state transitions durably. A completed execution can still have a failed evaluation.

Expose a thin interface, adapting names to existing conventions:

```text
POST /api/experiments
GET  /api/experiments/{experiment_id}
GET  /api/runs/{run_id}/events
POST /api/runs/{run_id}/cancel
GET  /api/experiments/{experiment_id}/comparison
POST /api/experiments/{experiment_id}/policy-export
```

Use idempotency keys for mutations and schema validation for imports. Imported trace content and source documents are data, not executable instructions.

### 5. Evaluation design

Create six small synthetic fixtures with ground-truth checks:

1. Independent checks of freshness, lineage and metric definition for a mock mart-certification packet.
2. A dependent sequence where later work needs earlier results, making indiscriminate parallelism wasteful.
3. A batch of independent document fact extractions with precise expected fields.
4. A shared-file contention example that exposes merge/coordination overhead.
5. A plausible but wrong majority answer, requiring source evidence to reject consensus.
6. A worker failure and retry case with cancellation and duplicate-result handling.

Include a deterministic baseline when the task can be solved mechanically. Freeze inputs, context references, prompt/config versions and evaluator versions for each comparison. Do not equate adding workers with changing the model, context, tools or evaluator. Flag mismatches in imported traces.

For controlled live comparisons, hold the total resource envelope fixed and account for coordination work. If another experiment holds per-worker limits fixed, label it separately because total resources increase with worker count. Record run order and cache state. Use repeated runs for live evidence; report sample size and variability, and treat small samples as preliminary.

Offline fixture replay validates the software and calculation paths. It cannot demonstrate real model speedup, quality improvement or savings. Keep synthetic demo results visually distinct from measured results and exclude them from live policy recommendations.

Agent agreement is not verification. Prefer deterministic checks and evidence comparisons. A model judge can add a separate advisory score, but must not replace ground truth or be shown as an objective acceptance result.

### 6. Limits, recovery and policy lifecycle

Default to offline mode. For a configured live runner, start with concurrency two; four is a selectable experiment profile only when the approved capacity and explicit run settings permit it. Define per-experiment deadlines, bounded retries and supported usage caps. Do not start paid runs merely to render a demo.

Persist events before marking a task complete. Deduplicate on stable event/result identifiers. Recover interrupted experiments as resumable or cancelled according to the adapter contract; never silently rerun completed external work. Record cancellation requests and confirmations separately.

The app's local runtime accepts only the required operations and configured working directories. At work, inherit established identity, tool access and isolation controls. Keep authenticated runner execution inside that environment. Real credentials, proprietary context and internal URLs stay out of portable fixtures and public exports.

Policy lifecycle: `proposed -> reviewed -> approved -> active -> retired`. MVP creates/export candidates in `proposed`; the existing work policy process owns later transitions. Include the previous version and rollback instructions in the export. Insufficient evidence should produce “no recommendation,” with an explanation and the next useful experiment.

### 7. Work handoff discovery hooks

Document each hook with discovered location, owner, input/output schema, validation command and remaining gap. Use the following markers in code/config documentation so work Claude can find them:

- `REPLACE_AT_WORK_RUNNER`: approved Claude execution entry point, authentication mode, supported limits, usage reporting and cancellation.
- `REPLACE_AT_WORK_CONTEXT`: actual skills roots and local vector index; retrieve references and content hashes without replacing the source files.
- `REPLACE_AT_WORK_SWARM`: actual run/task event schema and ownership model; adapt rather than fork the source of truth.
- `REPLACE_AT_WORK_BIGQUERY`: existing governed connector, if this task suite requires it. This app does not require live BigQuery for its MVP.
- `REPLACE_AT_WORK_IDENTITY`: existing local/work authentication and actor mapping.
- `REPLACE_AT_WORK_DREAMCATCHER`: current supported app packaging and hosting surface. If only BigQuery dashboards are supported, export analytics to that surface and retain orchestration in Paul OS until the platform supports it.
- `REPLACE_AT_WORK_POLICY`: existing certification/promotion rules and versioned configuration destination.

Unknown values remain explicit. Do not invent paths, dataset names, users, API endpoints or repository ownership.

### 8. Acceptance criteria

- The documented offline startup command works from a clean checkout without model credentials.
- All six fixtures produce inspectable input, output, run and evaluation records.
- Worker count, context hash, evaluator version and execution mode appear in every comparison.
- A wrong-consensus fixture fails its evidence check regardless of agreement count.
- A duplicate import does not double-count attempts, events or usage.
- Unsuccessful and timed-out attempts remain in the denominator; metrics show their treatment explicitly.
- Cancellation stops further dispatch, requests cancellation of active work and records the adapter's actual response.
- Missing usage or unsupported limits are shown as unknown or unsupported, never fabricated.
- Synthetic runs cannot support a live policy recommendation.
- A comparable measured dataset can generate a proposed policy with linked evidence; mismatched or insufficient data is rejected with a reason.
- Ownership and artifact links lead to real persisted records, not placeholder destinations.
- Export produces reviewable Markdown and YAML and leaves the active policy unchanged.
- No real work data or credentials are required in the portable package.

Treat performance improvement as an evaluation outcome, not a condition to fake so the app can pass.

### 9. Deliverables and implementation order

Adapt this proposed layout to the existing repository:

```text
README.md
BUILD_PROMPT.md
APP_SPEC.md
idea.yaml
docs/INVENTORY.md
docs/sources.md
docs/WORK_HANDOFF.md
docs/VERIFICATION.md
configs/demo.yaml
schemas/experiment.schema.json
schemas/run-event.schema.json
schemas/routing-policy.schema.json
fixtures/
src/api/
src/experiments/
src/adapters/
src/evaluation/
src/policy/
ui/
tests/
```

Implementation order:

1. Inventory and choose extension points; record the smallest justified architecture.
2. Define schemas, fixtures, import validation and the offline runner.
3. Implement comparison calculations and task-specific verifiers.
4. Build the four views and working artifact links.
5. Implement limits, interruption handling and proposed-policy export.
6. Add the work adapter mapping and handoff, then verify the synthetic flow end to end.

Expose and document `make demo`, `make test` and `make export-demo`, or equivalent existing project commands. These are requested deliverables, not commands assumed to exist already. Include screenshots and an honest verification report: commands run, observed results, unavailable integrations and remaining work.

Create a clean reviewable change in the selected repository, preserving unrelated changes. If a separate repository is chosen, prepare it locally with a clear README and issue body. Follow Paul's selected destination and authorization for any remote publication; preserve existing visibility unless instructed otherwise. Do not claim a pushed repository or functioning integration until verified.

Finish by reporting the working demo entry point, reused modules, tests/results, proposed policy example and remaining work-side connection tasks.

### End build prompt

## Issue-ready body

**Title:** Add Swarm Parallelism Lab to measure useful agent concurrency

**Goal:** Compare execution strategies on identical task/context fixtures and export evidence-backed routing-policy candidates.

**Scope:** Existing-system inventory; offline fixtures; run import/replay; deterministic evaluators; comparison UI; ownership/evidence links; bounded runner adapter; proposed-policy export; work handoff.

**Acceptance checklist:**

- [ ] Reuses discovered Paul OS / Swarm Court interfaces where available.
- [ ] Runs the six synthetic fixtures without paid services.
- [ ] Compares quality, elapsed time and total usage including coordination.
- [ ] Preserves failed attempts and flags incomparable experiments.
- [ ] Handles missing metrics, duplication and cancellation honestly.
- [ ] Rejects majority agreement as a substitute for evidence.
- [ ] Exports a proposed policy with source runs and rollback reference.
- [ ] Includes README, schemas, source ledger and work integration map.
- [ ] Demonstrates the complete offline flow and records verification results.

## One-step promotion instruction

> Implement the formal build prompt in `PaulOS-Podcast-App-2026-09-27-swarm-parallelism-lab.md`. Begin by inventorying my existing Paul OS and swarm repositories, reuse their capabilities, then complete the synthetic demo, verification and work handoff. Use `paulos-swarm-parallelism-lab` as the standalone repository slug only if the inventory justifies a separate app.

This file is a proposal and build specification. Application code and a GitHub repository are not part of this kickoff deliverable.

## Nightly intake operating contract

The enabled **Paul OS App Scout** routine runs nightly around **10 p.m. America/New_York**, starting September 27, 2026. Flexible scheduling can run within an hour of that target.

It checks Dwarkesh, Latent Space, The Cognitive Revolution, Practical AI, No Priors, ThursdAI, The Gradient, TWIML, MLOps Community and relevant Lex Fridman interviews, expanding when useful. It prioritizes the past 72 hours, then 7 days and 30 days, and labels older supporting material.

Coverage targets are 20–40 episode candidates and substantive transcript sections from 8–15 episodes when available, with broader coverage when useful and feasible. Actual coverage, failed access, freshness and deduplication limitations must be reported. These are research targets, not guaranteed daily transcript counts.

Each run selects one idea using work value, fit, verifiability, cost/effort and novelty. It produces a dated Markdown proposal containing the daily card, source evidence, complete build prompt, small YAML manifest, issue body, promotion instruction and intake ledger. Previous dated proposals provide the history used to avoid repeats. Today's Parallelism Lab is seeded as already proposed.

If new episodes are sparse, the routine can produce a clearly labeled backlog synthesis. It must disclose when evidence or access is insufficient and never present an unsupported build hypothesis as transcript-backed research.
