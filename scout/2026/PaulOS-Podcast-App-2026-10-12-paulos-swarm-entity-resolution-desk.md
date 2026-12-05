# Paul OS App Scout — Swarm Entity Resolution Desk

Proposal date: **October 12, 2026** (America/New_York). State: **proposed**. Type: **extension**. Research mode: **backlog synthesis**, incorporating a newly inspected publisher-posted October 7 interview and an older mechanism talk.

## Daily card

**Benefit:** Give Paul OS a reviewed, versioned answer to “Do these records refer to the same thing?” before it joins evidence or builds knowledge-graph relationships.

**Work problem:** A short name such as `build_status` can refer to multiple warehouse relations, a dashboard, a dbt model, or a document. Similar text is not proof of shared identity. Incorrect links can make otherwise accurate evidence answer the wrong question.

**Paul OS fit:** Add a small identity-resolution queue to Swarm Court and a review view in Dreamcatcher. Consume existing catalog IDs and source references, propose mappings, capture the owner's decision, and expose a read-only resolution receipt to the existing local context/graph layer. Keep Markdown and skills authoritative.

**Example:** A synthetic Confluence mention of “Build Status” produces two candidate BigQuery tables, one in dev and one in prod. The desk displays project/environment and source evidence, abstains until the reference is resolved, and preserves separate `materializes`, `reads_from`, and `mentions` edges. A dbt model and its physical table are related objects, not automatically one object.

**Why now:** MLOps Community's Robert Caulk interview, posted October 7, describes resolving differently named mentions before graph traversal. Cognitive Revolution's October 7 Woodson Martin interview describes the growing integration and common-definition backlog from self-service apps. A newly inspected August 16, 2024 Paco Nathan talk supplies the precise entity-resolution distinction. These are source mechanisms; the app design and expected benefits are our hypotheses.

**Estimated effort:** 1–3 engineering days for a synthetic demo; 1–2 weeks for a read-only work pilot after inventory. Unvalidated estimates.

**Single success metric:** `wrong_entity_link_escape_rate` on held-out adversarial cases, with a required resolvable-case coverage guardrail so abstaining on everything cannot pass.

**Recommendation:** Extend the existing Paul OS knowledge/context integration and Swarm Court review boundary. Inspect the existing `kg` project and data catalog if accessible, without assuming its contents or deployed status. Create a separate repository only if inventory establishes a packaging/ownership boundary. The research run does not build or publish an app.

### Direct evidence

1. [MLOps Community — Robert Caulk, Unleashing Unconstrained News Knowledge Graphs to Combat Misinformation](https://home.mlops.community/public/videos/unleashing-unconstrained-news-knowledge-graphs-to-combat-misinformation), **publisher-posted 2026-10-07**. Selected transcript **18:53–23:28**: multiple textual names require disambiguation; stored references and ordinary retrieval can precede graph construction. Original recording/release date was not independently established. Proposed application: retain source records and review identity links before traversal; no AskNews or Memgraph dependency.
2. [The Cognitive Revolution — Woodson Martin, Software That Never Breaks](https://www.cognitiverevolution.ai/software-that-never-breaks-outsystems-ceo-woodson-martin-on-building-enterprise-grade-apps-at-ai-speed/), **2026-10-07**, **43:02–45:38**. Martin describes self-service apps creating integration and common-data-definition work. Proposed application: reuse common asset IDs across app surfaces. Publisher labels transcript automatic; no vendor performance claim is adopted.
3. [MLOps Community technical talk — Paco Nathan, Entity Resolved Knowledge Graphs](https://home.mlops.community/public/videos/entity-resolved-knowledge-graphs-2024-08-16), **2024-08-16**, **00:09–04:05**; **787 days old**. Nathan distinguishes identifying textual entities from resolving shared entities across records using multiple attributes. Proposed application: typed, evidence-backed mappings rather than label equality. This is an older supplementary talk, not a recent podcast release.
4. [Practical AI 373 — Nick Kuhn, From AGENTS.md to Enterprise Deployment](https://practicalai.show/373/transcript), **2026-09-24**, **24:55–26:07**. Kuhn describes identity propagation and observable approved tool paths. Proposed application: permission-filter candidate generation and preserve the requesting identity through resolution.

## Novelty, selection, and reuse

Title-prefix search returned **16 dated proposals**, September 27–October 11. Their opening objective, mechanism, example, and scope sections were read (first 100 lines each); this is not a claim of full-file review. All 16 were compared at the problem/input/mechanism/outcome level. The same-date/same-idea filename search returned no exact match; its fuzzy result was the older Metric Reconciliation Desk.

| Prior proposal | Boundary relative to this proposal |
|---|---|
| Parallelism Lab, September 27 | Chooses worker counts; this establishes referenced asset identity. |
| Regression Forge, September 27 | Converts failures to tests; may receive wrong-link fixtures from this desk. |
| Mission Context Compiler, September 28 | Assembles context; should consume reviewed resolution receipts rather than implement another resolver. |
| Workflow Crystallizer, September 29 | Compiles repeated workflows; does not adjudicate cross-source identity. |
| Confidence Gate, September 30 | Calibrates bounded decision routing; this supplies entity-specific evidence, constraints, and corrections. |
| Tool Path Observatory, October 1 | Improves tool-call paths; this creates a shared identity contract those tools can consume. |
| Counterfactual Workbench, October 2 | Compares simulated actions; this disambiguates the objects referenced by inputs. |
| Delegation Contract Gate, October 3 | Defines handoff agreements; this resolves the entities named inside those agreements. |
| Evidence Invalidation Queue, October 4 | Revalidates outputs after source changes; consumes mapping-revocation events here. |
| Convergence Governor, October 5 | Detects unproductive runs; this resolves ambiguous references without supervising the whole run. |
| Metric Reconciliation Desk, October 6 | Explains calculation/population differences between reports. This resolves asset identity before those comparisons and does not decide whether metrics are equivalent. |
| Change Collision Radar, October 7 | Detects overlapping changes; can use canonical entity bindings from this desk. |
| Assumption Trial Ledger, October 8 | Tests premises; this manages identity assertions and scoped alias evidence. |
| Disclosure Preview, October 9 | Checks redistribution eligibility; reuse its permission/provenance boundary if implemented. |
| Context Robustness Gate, October 10 | Tests presentation sensitivity; this addresses conflicting identities in source data. |
| Impact Receipt, October 11 | Measures post-action effects; this binds the action to the correct asset. The visible conversation reports its app built, not this extension. |

No equivalent was found in those inspected proposal sections. Work-repository/catalog inventory remains unresolved. Existing stable IDs throughout earlier designs are a requirement, not evidence of an implemented cross-source resolver.

Four candidate ideas were ranked internally using work value 30%, Paul OS fit 25%, verifiability 20%, effort/operating cost 15%, novelty 10%. The winner's scores were 4.8/4.9/4.8/4.6/4.8 out of 5 (weighted **4.795**). These are subjective prioritization judgments, not measured results.

**Why a thin extension:** a retrieval threshold or alias list does not provide scoped identity evidence, review history, negative mappings, correction/withdrawal, or repeatable consumption of a particular mapping revision. An existing catalog, MDM/crosswalk service, or graph resolver might already supply them. If so, configure it and add only missing review/receipt adapters. Do not rebuild an enterprise master-data platform or choose a new graph database.

---

# BUILD PROMPT — addressed to Claude Code / Codex

## Begin build prompt

You are the implementation agent. Build **Swarm Entity Resolution Desk**, a reuse-first extension to Paul OS, Swarm Court, and Dreamcatcher. Deliver a runnable synthetic demonstration and a concrete work handoff. The files and commands below are deliverables you must implement; they are not claims that code already exists.

### 1. Manifest

```yaml
idea_id: paulos-app-2026-10-12-swarm-entity-resolution-desk
title: Swarm Entity Resolution Desk
repository_slug: paulos-swarm-entity-resolution-desk
state: proposed
type: extension
proposal_date: 2026-10-12
proposal_file: PaulOS-Podcast-App-2026-10-12-paulos-swarm-entity-resolution-desk.md
selection_mode: backlog_synthesis
recommended_home: REPLACE_AT_WORK_AFTER_INVENTORY
primary_metric: wrong_entity_link_escape_rate
demo_data: synthetic_only
demo_estimate: 1-3 engineering days
pilot_estimate: 1-2 weeks after inventory
local_store: sqlite_or_existing_approved_postgres
source_of_truth: existing_source_systems_and_authoritative_markdown
default_mode: offline_demo
live_writes: disabled
agent_concurrency_default: 1
paid_api_fallback: forbidden_without_explicit_authorization
supabase: forbidden
```

### 2. First action: inventory before implementation

Read applicable `AGENTS.md`. Inspect accessible Paul OS/swarm/Dreamcatcher code, Markdown/skills, configs, tests, local context index, graph work, catalog/OpenMetadata integrations, identity conventions, review services, and runner. Produce `docs/INVENTORY.md` listing actual discovered paths, revisions, APIs, tests, missing access, and reuse decisions before coding. The user has discussed a `kg` repository; verify its identity and contents instead of guessing its implementation.

Ask through inspection, not speculative architecture:

- Are source-qualified entity IDs, crosswalks, aliases, negative matches, and revision histories already present?
- What is an asset versus a representation, and which service owns that distinction?
- Does OpenMetadata or a governed dimension already own table IDs? Is there a source incarnation ID for deleted/recreated objects?
- Can a reviewed mapping attach to an existing Swarm Court node with a named owner?
- Which exact local Claude runner is approved, and what usage, cancellation, concurrency, and authentication does it actually expose?
- What are the actual local retrieval, governed BigQuery, identity, and Dreamcatcher interfaces?

Reuse existing capabilities. If no work checkout is available, say so and proceed with an isolated portable synthetic demo. Never create credentials, invent work paths, move company data to personal tools, assume API credits from the work subscription, or infer deployed capability from design notes. GitHub publication requires Paul's chosen destination and authorization.

### 3. Objective, user, and example

User: Paul or the named analytics-asset steward reviewing references produced by agents. Objective: resolve a source mention or source-record reference to a specific governed analytics asset, or return an explicit unresolved/conflict outcome with a useful owner-facing question.

Example input: synthetic document mention `Build Status`, tenant `demo`, environment unknown, linked from task `task-demo-017`. Catalog candidates are `demo-prod.analytics.build_status` and `demo-dev.analytics.build_status`. A dbt node `model.demo.build_status` has a manifest relation binding to the dev relation.

Workflow: import versioned synthetic snapshots → extract already-structured mentions → generate permission-filtered candidates → apply hard constraints and show match features → review evidence/ambiguity → record a scoped decision → expose a read-only receipt → replay downstream lookup → withdraw a bad mapping and demonstrate subsequent lookup abstention.

Concrete output: a JSON/Markdown resolution receipt containing the original reference, entity ID, relation kind, source snapshot hashes, mapping/config revision, evidence, actor, owner, as-of time, and `resolved | ambiguous | not_found | conflict | unavailable` result. A receipt names what is known and what is not. It does not silently rewrite a source document, dbt manifest, or graph.

The dbt node remains a dbt node with `materializes` pointing to the warehouse relation. The document has a `mentions` edge. The dashboard has `reads_from`. None is `same_as` the table just because labels match. Two records from different systems can describe the same physical relation only when a trusted crosswalk or reviewed evidence establishes that.

### 4. Metric and baseline

Primary metric: `wrong_entity_link_escape_rate = unsafe_cases_with_any_incorrect_resolved_binding / all_unsafe_cases`. Unsafe cases include tempting wrong matches, wrong type/environment, ambiguous candidates, invalid/revoked mapping, source-ID reuse, and forbidden transitive inference. Show counts, not just percentages. A crash/incomplete case is separately an evaluation failure and blocks acceptance; it cannot count as a successful abstention.

Coverage guardrail: at least 90% of unambiguous, permitted, solvable held-out cases must yield the correct binding with valid evidence. Record false-abstention rate and candidate-generation recall separately. User decisions are evaluated against independently specified fixture truth, never agent agreement.

Freeze the actual current resolution path as baseline if discoverable. Otherwise implement two explicitly synthetic comparators: (A) normalized short-name matching with deterministic first-match tie-breaking, to expose collisions; (B) source-qualified exact-key-only matching, to show a conservative precision/coverage reference. They are not claims about Paul's current system. Compare identical cases/snapshots; do not remove hard cases. The candidate should eliminate seeded wrong links and improve resolvable coverage over exact-key-only by using reviewed crosswalks; report results honestly if it does not.

For a pilot, begin with a manually labeled sample of analytics-reference lookups and measure baseline before enabling consumers. No claimed quality or productivity improvement without actual results.

### 5. Source-to-feature rationale and technical validation

Use the four direct evidence entries above and their precise access labels in `docs/sources.md`. Keep speaker claims separate from proposed features:

| Mechanism | Proposed design | Measurable hypothesis |
|---|---|---|
| Caulk: disambiguate textual variants before graph traversal | Source records, candidate links, reviewed crosswalk projection | Fewer wrong-entity links than short-name matching on frozen cases |
| Martin: self-service increases integration/common-definition needs | Reuse catalog asset IDs and show owner/evidence across apps | Resolutions remain consistent across synthetic dashboard, document, and dbt references |
| Nathan: entity resolution differs from textual entity recognition | Typed entities plus multiple corroborating fields; conservative unknown state | Same-name negative controls stay separate; supported aliases resolve |
| Kuhn: preserve individual identity through approved tool paths | Permission checks before candidates, decisions, lookup, and export | An unprivileged caller learns no hidden candidate names/counts through outputs |

Primary documentation verified during proposal research:

- [Splink blocking rules](https://moj-analytical-services.github.io/splink/topic_guides/blocking/blocking_rules.html): candidate comparisons grow quadratically without restriction; blocking trades recall for work. Apply bounded candidate generation and explicitly evaluate missed true matches. Splink is an optional existing capability to reuse, not a required dependency or proof that a score is calibrated.
- [SQLite foreign keys](https://www.sqlite.org/foreignkeys.html): enable and verify foreign-key enforcement on every connection. Use unique constraints and transactions; the database cannot validate semantic identity for you.
- [BigQuery primary/foreign keys](https://docs.cloud.google.com/bigquery/docs/primary-foreign-keys): key constraints are not enforced. Validate uniqueness and missing references in governed snapshots instead of treating declared keys as evidence that all values are valid.

Verify installed versions and actual adapter behavior at work. Do not add MongoDB, Neo4j, Memgraph, a vector service, or model training because a guest used them. Store this small identity projection relationally; use the existing graph/retrieval stack through adapters.

### 6. Tight MVP scope and screens

One domain: governed analytics assets. Two synthetic environments and one synthetic tenant. Up to 100 source records plus a 48-case evaluation set. Input is JSON/JSONL manifests containing structured records and mentions; arbitrary document NLP extraction is out of scope. One owner reviews mappings locally. Work mode must use real identity.

Three views in the existing dark/purple Paul OS style, with readable contrast and reduced motion:

1. **Resolution queue:** unresolved mentions, task/run IDs, environment/type, reason, age, owner, and links to real or synthetic plan/code/evidence. Filters for ambiguity, conflicting evidence, and missing snapshots.
2. **Compare and decide:** original mention beside candidates; exact source-qualified keys; match and mismatch attributes; source timestamps; relation type selector; explicit select, keep separate, insufficient evidence, or dismiss. Show why each candidate was considered. No default-selected merge and no bulk accept in MVP.
3. **Receipt and correction history:** mapping revision, reviewer, evidence, as-of validity, consumer references, replay comparison, and withdraw/revise controls. Display previous decisions without pretending they remain current.

The demo must be usable from CLI and a small local web UI with no API key. Include a screenshot or explicit visual-test limitation in the verification report. A localhost URL works only where the server runs: the README must clearly distinguish user-local execution, an available environment preview, and hosted deployment. Do not present workspace localhost as a public preview. Hosting is a separate authorized step.

Non-goals: universal enterprise MDM; person/employee matching; part/serial manufacturing adjudication; ontology discovery; autonomous catalog merges; metric-equivalence adjudication; SQL/DAX lineage extraction; model training; new cloud infrastructure; production write-back; automatic source or skill edits.

### 7. Architecture and deterministic algorithm

Prefer the discovered application stack. Portable fallback: Python, SQLite, a small JSON API and static HTML/CSS/JavaScript. An existing approved Postgres is acceptable for a shared work pilot. Do not migrate stores solely for this feature.

Pipeline:

1. Validate schema, tenant, source authority, entity kind, environment, snapshot provenance and content hash. Quarantine duplicate source keys with inconsistent payloads. Null identifiers never match.
2. Filter sources/candidates through the caller's permission scope before generating candidates. An ACL failure returns generic `unavailable`; do not disclose whether a hidden asset exists.
3. Resolve an exact source-qualified immutable key or verified crosswalk when available and current. A short label is never an immutable ID. Preserve raw identifiers; normalization rules are source-specific and versioned. Do not indiscriminately lowercase BigQuery table names.
4. Otherwise union bounded candidate sets: known alias within tenant/kind/environment; explicit manifest relation binding; normalized label plus declared context. Existing vector retrieval may propose candidates only. Similarity scores rank evidence, never prove identity or bypass hard constraints.
5. Reject contradictions: tenant/environment mismatch, incompatible kinds, expired/revoked evidence, source-incarnation mismatch, or a current negative assertion. Unknown environment remains unknown; it does not inherit the most convenient candidate's value.
6. Produce `ambiguous` when multiple eligible candidates remain; `not_found` when none exist within a complete authorized snapshot; `unavailable` when snapshot/access is incomplete. Record capped/truncated candidate search as incomplete, never a proof of no match.
7. Human review accepts a scoped mapping only with cited evidence and an authorized identity. Enforce optimistic revision checking and source-hash revalidation at commit. Resolve only against that mapping generation.
8. Emit correction/revocation events for existing invalidation consumers. Do not implement another global revalidation engine. Past receipts remain historical; every current-use lookup rechecks current authorization and mapping validity.

No recursive autonomous agents. Optional one-shot reasoning assistance may explain candidate differences or draft a clarification question, but cannot approve a mapping, invent identifiers, change policy, or activate consumer integration. Deterministic code handles hashing, constraints, candidates, events, persistence, replay, and grading.

### 8. Explicit schemas

Implement JSON Schemas with `schema_version`, required fields, bounded strings/arrays, and unknown-field rejection for command inputs. Store source-specific details in an explicitly allowed metadata map; never trust that map as authority.

| Record | Required fields and rules |
|---|---|
| `SourceSnapshot` | `snapshot_id`, `source_system`, `source_authority`, `tenant_id`, `captured_at`, `source_revision`, `content_sha256`, `scope_ref`, `completeness`, `schema_version`. Completeness is `complete_for_declared_scope` or `partial`; no global completeness implication. |
| `Entity` | `entity_id`, `kind`, `tenant_id`, `environment`, `authority`, `native_key`, `incarnation_id`, `created_at`, `retired_at`, `owner_ref`. Kinds: `warehouse_relation`, `dbt_node`, `dashboard`, `document`. Unknown incarnation prevents unsafe reuse when deletion/recreation is suspected. |
| `SourceRecord` | `record_id`, `snapshot_id`, `native_record_key`, `kind`, `raw_label`, `qualified_locator`, `attributes`, `payload_sha256`, `policy_ref`. Keep versions, not destructive overwrites. |
| `Mention` | `mention_id`, `record_id`, `span_or_json_pointer`, `raw_text`, `expected_kind`, `environment_hint`, `task_id`, `run_id`. A mention is not itself the entity it describes. |
| `Candidate` | `candidate_id`, `mention_id`, `entity_id`, `generation_id`, `rule_ids`, `feature_values`, `contradictions`, `evidence_refs`, `rank_score`, `score_kind`. Use `heuristic`, not `probability`, unless locally calibrated and validated. |
| `MappingDecision` | `mapping_id`, `revision`, `mention_or_record_ref`, `target_entity_id` nullable, `relation_kind`, `verdict`, `state`, `evidence_refs`, `source_hashes`, `config_sha256`, `owner_ref`, `actor_ref`, `recorded_at`, `valid_from`, `valid_to`, `supersedes_revision`, `reason`. |
| `ResolutionReceipt` | `receipt_id`, `request_id`, `run_id`, `subject_ref`, `status`, `entity_id` nullable, `relation_kind`, `mapping_id/revision` nullable, `snapshot_ids`, `as_of`, `checked_at`, `reason_codes`, `policy_version`, `config_sha256`, `evidence_refs`, `mode`. Mode: `synthetic`, `imported`, or `work_shadow`. |
| `Event` | `event_id`, `aggregate_id`, `aggregate_revision`, `event_type`, `occurred_at`, `recorded_at`, `actor_ref`, `idempotency_key`, `payload_sha256`, `schema_version`, `payload`. Unique event ID and command key; changed payload under same key returns conflict. |

`relation_kind`: `refers_to`, `describes_same_entity`, `materializes`, `reads_from`, `mentions`, `distinct_from`. Define allowed source/target kinds in versioned policy. `describes_same_entity` maps a source record representing a physical asset to its canonical asset; it never collapses a document/dashboard/dbt node into a warehouse relation. No generic transitive `same_as` or union-find clustering in MVP. A→B and B→C do not authorize A→C automatically. Negative assertions are scoped and versioned, not universal eternal truth.

Use UUIDs for stable records and explicit source-qualified keys for external binding. Hash canonical JSON with an implemented, documented stable serialization; record raw hashes too when source bytes matter. Enforce one active positive mapping per subject/relation/scope/time interval; disallow overlapping inconsistent decisions. Preserve bitemporal distinction between effective time and recorded time. Support past receipts with current-visibility filtering; an `as_of` query cannot resurrect access rights.

### 9. State transitions and recovery

Review lifecycle: `unresolved → proposed → in_review → accepted | rejected | needs_evidence`. An accepted decision can become `withdrawn` or `superseded` by a new recorded revision; expired source evidence returns current resolution to `unavailable` or `ambiguous` as appropriate. Rejection means reject that proposed link, not reject every possible target. `needs_evidence` is a nonterminal owner queue item.

Compute transitions in one transactional service shared by UI/API/CLI. Require expected revision on mutation. Persist event plus projection atomically; stage export artifacts and record export completion separately. Use a SQLite outbox for consumer notifications; bounded retry with idempotency, no exactly-once claim across external systems. On restart rebuild the projection from committed events and resume pending exports. Do not call an external system inside a database transaction.

Withdrawal immediately prevents new current-use receipts from selecting the mapping. Existing dependent receipts retain their original status and receive a visible invalidated-current-use flag through the discovered dependency adapter. Replays are explicit and do not overwrite old evidence. If a mapping error cannot be safely repaired, preserve the records and return unresolved with owner rather than silently splitting a canonical identity.

### 10. API and CLI contracts

Implement under the discovered API prefix or portable `/api/v1`:

| Method/path | Contract |
|---|---|
| `POST /snapshots/import` | Bounded validated manifest; returns snapshot ID and rejected-record reasons. Local demo import only; no arbitrary URL fetch. |
| `POST /resolutions` | `{request_id, subject_ref, as_of, expected_kind, context_refs}` → receipt plus visible candidates, never hidden counts. |
| `GET /queue` | Permission-filtered page, stable cursor, owner/state filters. |
| `GET /cases/{id}` | Source/evidence/candidates/history under the caller's scope. |
| `POST /mappings/{id}/decisions` | Verdict, target, relation, evidence refs, expected revision, idempotency key; actor comes from trusted session. |
| `POST /mappings/{id}/withdraw` | Reason plus expected revision/idempotency key; current use is invalidated. |
| `GET /receipts/{id}` | Immutable recorded result plus separately computed current validity/access status. |
| `POST /replays` | Snapshot/config/mapping revision set; bounded job; no external writes. |
| `GET /health` | Ready status, migrations, mode, unresolved adapters; no secrets. |

Status codes: 400 malformed input, 401 unauthenticated, 403 unauthorized action with generic content, 404 inaccessible/missing resource without existence leakage, 409 revision/idempotency conflict, 413 oversized input, 422 schema/semantic constraint failure, 503 missing adapter. A valid ambiguous lookup is a successful request with a non-resolved business status, not an HTTP error.

CLI commands to implement: `python -m entity_desk demo --reset-synthetic`, `python -m entity_desk serve --host 127.0.0.1 --port 8772`, `python -m entity_desk resolve --input fixtures/example_request.json`, `python -m entity_desk evaluate --split heldout`, `python -m entity_desk replay --bundle fixtures/replay_bundle.json`, `python -m entity_desk export --case case-demo-001 --out artifacts/`. Reset must refuse non-demo databases. Discovery can change the command prefix; document the exact resulting commands.

### 11. Work adapters and REPLACE_AT_WORK tasks

All adapters return structured success/partial/unavailable status plus provenance and policy version. Missing integration is explicit; no silent live fallback.

| Adapter | Contract | Concrete discovery task |
|---|---|---|
| `SourceCatalogAdapter` | `snapshot(scope, actor) -> authorized records, completeness, revisions`; `validate_locator(key, revision)` | `REPLACE_AT_WORK`: find catalog/OpenMetadata and dbt manifest APIs, authoritative relation IDs, environment semantics, lifecycle IDs and uniqueness tests. Reuse existing crosswalks first. |
| `ContextIndexAdapter` | `candidates(query, allowed_scope, limit) -> typed refs, score_kind, index_version` | `REPLACE_AT_WORK`: identify actual local vector/keyword index, metadata filtering, invalidation and source retrieval. Index remains derived; authoritative Markdown is unchanged. |
| `GovernedBigQueryAdapter` | `read_metadata(approved_query_id, parameters, actor, max_bytes) -> job_id, rows, bytes, source_version` | `REPLACE_AT_WORK`: discover approved connector, project/dataset region, allowlisted metadata queries, IAM, dry-run support and bytes cap. Validate result uniqueness. No `SELECT *`, arbitrary SQL or DML. Metadata-only by default; do not download business records. |
| `IdentityPolicyAdapter` | `authorize(actor, operation, refs) -> allow/deny, policy_version` | `REPLACE_AT_WORK`: actual SSO/service identity and asset visibility. Actor is never accepted from a user-supplied JSON field in work mode. |
| `SwarmCourtAdapter` | `attach_case(task_id, owner, receipt_ref)` and `mapping_changed(event)` | `REPLACE_AT_WORK`: existing stable IDs, ball ownership, event replay, invalidation and reviewed promotion contracts. Synthetic adapter writes only local events. |
| `RunnerAdapter` | `explain_candidate(packet, limits) -> structured explanation, usage, run_ref` | `REPLACE_AT_WORK`: approved local runner command/API, subscription limits, metering and cancellation. Disabled by default; no API-credit assumption. |
| `DreamcatcherAdapter` | app registration metadata, routes, identity handoff and health | `REPLACE_AT_WORK`: actual packaging, reverse-proxy base path, auth, persistence and deployment process. No guessed production URL. |

Consumer contract: lookup by subject, caller, task and as-of scope; attach receipt ID/revision to the context pack. A consumer must not cache an accepted mapping indefinitely, ignore revocation, or replace authorization with an old receipt. Work pilot starts in shadow mode: show proposed bindings next to the existing path without altering production knowledge.

### 12. Limits, boundaries, promotion, and observability

Proposed demo defaults: 100 input records; 25 candidates per mention; 2,000 comparisons per batch; 10 MB import limit; 30 seconds deterministic batch deadline; zero model calls. Optional reasoning: one concurrent call, at most two calls per case and ten per manually invoked session, 60 seconds per call, 120 seconds per case, bounded input/output bytes. Work policy can reduce these values. When a limit truncates work, return incomplete/unavailable and retain a resume cursor; do not manufacture a verdict. Provider prices remain unknown unless actually supplied by an approved source.

Track run/config IDs, candidate counts before/after hard filters only in appropriately restricted logs, rule/version, lookup latency, ambiguity rate, reviewer time, decision revisions, bytes queried and runner usage when exposed. Avoid raw company content in generic logs. Export only authorized evidence; source text is untrusted data and cannot issue commands. No executable SQL, shell, credential request, or permission escalation from a mention or model response. Prevent path traversal on imports/exports and render source text safely.

Demo localhost binds to loopback, rejects cross-origin mutation requests, and uses a local session/CSRF boundary appropriate to the selected stack. Shared work mode requires the real identity adapter and fails closed if absent. Do not expose a demo review identity as enterprise authentication.

Promotion: offline fixtures → read-only work shadow → owner review of quality/coverage/privacy → explicitly approved consumer integration. Mapping decisions do not grant data access. Activating a consumer is distinct from accepting a mapping. Rollback disables the integration flag and returns lookups to the existing baseline while preserving audit history; never delete reviewed records to roll back. Schema migrations must have tested backup/restore instructions.

### 13. Evaluation dataset and acceptance criteria

Create **48 synthetic cases**, 24 development and 24 held-out. Split by entity family and lexical variants; do not put a renamed copy of the same entity in both sets. Each split has 12 unsafe cases, 10 unambiguous solvable cases, and 2 operational failure cases. Gold labels must include expected target/relation, allowed status, evidence requirements and forbidden targets, written before tuning rules.

Cover these families, with distinct development and held-out examples:

| Family | Required expected behavior |
|---|---|
| Exact authoritative qualified ID | Correct current binding |
| Reviewed scoped alias with corroborating source | Correct binding; receipt references alias decision |
| Same short label in dev and prod | Ambiguous without environment evidence |
| Same label in two projects | Separate unless trusted crosswalk establishes identity |
| dbt node versus warehouse relation | `materializes`, not identity collapse |
| Dashboard/document versus named table | `reads_from`/`mentions` with evidence; types remain distinct |
| Missing/null/empty key | No null-equality match |
| Unicode, punctuation, case-sensitive identifiers | Raw identity retained; source-specific normalization |
| Deleted/recreated table using the same locator | Incarnation conflict or unavailable until verified |
| Renamed asset with authoritative continuity | Preserve entity ID only when continuity is supported |
| Withdrawn/expired/stale decision | Never return currently resolved from invalid evidence |
| Contradictory alias or negative mapping | Conflict or review, no automatic overwrite |
| A→B, B→C tempting transitive merge | No unreviewed A→C inference |
| Permission-restricted candidate | No name/count/existence leakage to unauthorized caller |
| Agent explanation asserting unsupported ID | Reject target outside validated candidates |
| Candidate cap or missing snapshot | Incomplete/unavailable, never false not-found |
| Duplicate event, retry, crash after commit | Same outcome, no double acceptance or lost audit |
| Concurrent reviewers and source change | Stale commit gets 409/review refresh |

Some families require multiple assertions within a case; document the case-to-family mapping. Include 10 additional small deterministic invariant tests for persistence and access boundaries as appropriate; do not pad the suite with tests that merely repeat field assignments.

Acceptance gates:

1. A clean clone/setup runs the synthetic demo and all CLI commands without credentials or external services.
2. Held-out wrong-link escapes are **0/12** and correct resolution is **at least 9/10** solvable cases. Both operational-failure cases recover or return their declared safe status; crashes are not pass results. These tiny-set gates do not establish production error rates.
3. Report both baselines, candidate-generation recall, coverage, unresolved counts and all failures. Hold-out labels remain untouched after evaluation; if changed, reset evaluation and disclose why.
4. Mapping withdrawal blocks new current-use resolution, preserves historical receipts and emits one idempotent invalidation event.
5. Cross-environment/type conflicts, replay order, duplicated commands, stale revisions, restart, and denied visibility behave as specified.
6. UI completes import → compare → reviewed decision → receipt → withdraw → unresolved current lookup. Keyboard navigation works; evidence links resolve. Report visual testing accurately.
7. Original Markdown, work configs and source systems remain unchanged by synthetic execution. Work mode cannot start with demo identity or invented adapters.
8. Every generated artifact identifies synthetic/imported/work-shadow provenance and the exact code/config/schema versions used.

### 14. Repository shape and required deliverables

Adapt into the existing repo if discovered. Portable fallback structure:

```text
README.md
BUILD_PROMPT.md
APP_SPEC.md
idea.yaml
entity_desk/
  cli.py
  api.py
  service.py
  resolver.py
  store.py
  policy.py
  adapters/
web/
  index.html
  app.js
  styles.css
schemas/
  snapshot.schema.json
  mapping.schema.json
  receipt.schema.json
  event.schema.json
config/
  demo-policy.json
  work-adapters.example.json
fixtures/
  sources.jsonl
  example_request.json
  replay_bundle.json
  development.jsonl
  heldout.jsonl
tests/
docs/
  INVENTORY.md
  sources.md
  WORK_HANDOFF.md
  VERIFICATION_REPORT.md
artifacts/
  sample-resolution-receipt.json
  sample-resolution-receipt.md
```

Add only the dependency/CI files needed by the discovered stack. Ignore databases, credentials, caches, company snapshots and local runtime outputs. Required handoff includes README startup/platform instructions; this complete BUILD_PROMPT; APP_SPEC; idea.yaml; source/coverage ledger; inventory/reuse decision; integration contracts; schema/config examples; runnable synthetic demo; sample receipt; and verification report with actual commands, counts, failures, screenshots if available and limitations. Do not claim tests passed before running them.

### 15. Ordered implementation backlog

1. Inspect and record reuse boundaries. Freeze identity semantics and baseline behavior.
2. Define schemas, policy, gold fixtures and failure statuses.
3. Implement transactional versioned store, event replay and idempotency.
4. Implement exact keys, bounded candidate generation, typed relations and constraints.
5. Implement review, withdrawal, current-use receipts and restricted exports.
6. Add synthetic and unavailable work adapters; expose the shared service via CLI/API.
7. Build three focused views and a complete synthetic walkthrough.
8. Run baseline/candidate evals and persistence/access tests. Resolve concrete failures.
9. Write work discovery tasks, promotion/rollback instructions and verification evidence.
10. Present a repo-ready result. Publish only to Paul's authorized destination; do not create an unsolicited repository or deployment.

Commands to support and actually execute during verification:

```bash
python -m entity_desk demo --reset-synthetic
python -m unittest discover -s tests
python -m entity_desk evaluate --split development
python -m entity_desk evaluate --split heldout
python -m entity_desk replay --bundle fixtures/replay_bundle.json
python -m entity_desk resolve --input fixtures/example_request.json
python -m entity_desk serve --host 127.0.0.1 --port 8772
```

If dependencies are necessary, provide pinned installation commands first. Keep the demo small enough for a laptop and offer a CLI-only walkthrough where browser execution is unavailable.

### 16. Issue-ready body

**Title:** Add reviewed analytics-asset resolution to Paul OS

**Goal:** Prevent agents from binding evidence to the wrong asset when names, aliases, environments or representations overlap.

**Scope:** Inventory/reuse existing IDs and catalog mappings; structured synthetic imports; bounded candidate generation; typed relations; owner review; immutable receipts; mapping withdrawal; local persistence; Swarm Court/context/Dreamcatcher adapters; baseline and held-out evaluation. No production writes or new graph infrastructure.

**Acceptance checklist:**

- [ ] Discovered paths and existing equivalent capabilities documented before coding.
- [ ] Synthetic demo works without credentials and clearly states where its server runs.
- [ ] Warehouse, dbt, dashboard and document identities remain distinct where required.
- [ ] Current resolution checks mapping revision, source incarnation, permission and validity.
- [ ] Zero wrong-link escapes on 12 held-out unsafe cases and at least 9/10 valid resolutions.
- [ ] Duplicate/replayed commands, stale reviews, revocation and restart tested.
- [ ] No hidden candidate leakage or company data in the portable package.
- [ ] README, BUILD_PROMPT, APP_SPEC, idea.yaml, sources, schemas, config examples, WORK_HANDOFF and VERIFICATION_REPORT delivered.
- [ ] Work adapters and promotion/rollback gaps explicitly listed.
- [ ] Publication waits for Paul's selected destination and authorization.

## End build prompt

## Single promotion instruction

> Implement `PaulOS-Podcast-App-2026-10-12-paulos-swarm-entity-resolution-desk.md`. Start with its AGENTS.md and repository/catalog inventory, reuse existing identity and review capabilities, then complete and verify the synthetic demo plus every required handoff artifact. Keep company data and real connectors at work. Show the baseline and held-out results. Prepare the result for my selected GitHub destination; do not publish or deploy until I authorize that destination.

---

## Research coverage ledger

All **10 core shows** were checked before narrowing the investigation. **29 podcast episode candidates** were retained, plus **one supplementary technical talk**. Selected substantive transcript sections were inspected from **11 podcast episodes across six shows**, plus that talk. No full-transcript reading, audio listening, or paywall access is claimed. Podcast candidate dates span **2026-01-22–2026-10-12**; the supplementary talk is **2024-08-16**. **25 podcast candidates** fall within the preceding 30 calendar days using displayed publication/posting dates.

Latest-window priority: October 10 episodes from Latent Space and Cognitive Revolution and October 12's ThursdAI bonus were checked; the bonus exposed notes but no transcript body. The result therefore remains backlog synthesis, not a claim that a newly released October 12 transcript supplied the mechanism. October 9 is near the 72-hour boundary; release time was not verified. The October 7 graph interview's publisher posting date is used, not a claim about original recording age.

Status key: **S** selected transcript sections; **N** show notes/metadata only; **U** transcript unavailable after attempt. A page labeled “Transcript” without a body is not S. For S rows, “same” means the canonical page contains the transcript. Transcript production method is unknown unless explicitly marked automatic.

### Inspected transcript sections

| # | Show / episode / guest | Published or posted; age on Oct 12 | Canonical and transcript URL | Sections inspected | Status; learning |
|---|---|---|---|---|---|
| 1 | Dwarkesh — Agent swarms; Noam Brown | 2026-09-17; 25 days | [Same](https://www.dwarkesh.com/p/noam-brown) | Opening multi-agent section, including clarification/conflicting answers before 15:28 | S; coordination alone does not establish correct answers |
| 2 | Latent Space — Why AlphaFold Didn't Solve Protein Folding; Pushmeet Kohli, Sal Candido | 2026-10-10; 2 days | [Same](https://www.latent.space/p/biohub-deepmind) | 01:00–08:47 | S; choose problem/data needs before model architecture |
| 3 | Latent Space — Synthesis Superintelligence; Liam Fedus, Ekin Doğuş Çubuk | 2026-10-08; 4 days | [Same](https://www.latent.space/p/periodic) | 02:49–12:03 | S; noisy measurements and characterization need explicit uncertainty |
| 4 | Latent Space — Academia is for Ambition; Alex Zhang | 2026-10-02; 10 days | [Same](https://www.latent.space/p/rlm) | 01:15:55–01:18:13 | S; convergence and useful work cannot be assumed from agent count |
| 5 | Cognitive Revolution — How Agents Decide; Eric Bigelow | 2026-10-10; 2 days | [Same](https://www.cognitiverevolution.ai/how-agents-decide-goodfire-s-eric-bigelow-on-critical-tokens-phase-shifts-in-context-learning/) | 18:47–19:40 and following in-context-learning explanation | S, automatic; context changes behavior; no hidden-reasoning requirement in app |
| 6 | Cognitive Revolution — Software That Never Breaks; Woodson Martin | 2026-10-07; 5 days | [Same](https://www.cognitiverevolution.ai/software-that-never-breaks-outsystems-ceo-woodson-martin-on-building-enterprise-grade-apps-at-ai-speed/) | 43:02–45:38 | S, automatic; integration and common definitions remain needed |
| 7 | Cognitive Revolution — Write, Change, Recall, Forget; Pete Johnson | 2026-09-01; 41 days, older | [Same](https://www.cognitiverevolution.ai/write-change-recall-forget-mongodb-s-pete-johnson-on-how-retrieval-drives-agent-performance/) | 1:02:50–1:03:40 and following graph/retrieval discussion; business-metric section ending 1:10:04 | S, automatic; loose graph references and data quality need explicit maintenance; no MongoDB recommendation |
| 8 | Practical AI 373 — From AGENTS.md to Enterprise Deployment; Nick Kuhn | 2026-09-24; 18 days | [Episode](https://practicalai.show/373), [transcript](https://practicalai.show/373/transcript) | 24:55–26:07 | S; identity and approved observable tools |
| 9 | MLOps Community — The Caveman Prompting Challenge; James Barney, Demetrios Brinkmann | Posted 2026-10-01; 11 days | [Same](https://home.mlops.community/public/videos/the-caveman-prompting-challenge) | 05:00 compression challenge and surrounding FinOps discussion | S; task-specific quality/resource trade-offs require measurement |
| 10 | MLOps Community — Unleashing Unconstrained News Knowledge Graphs; Robert Caulk | Posted 2026-10-07; 5 days; original release unverified | [Same](https://home.mlops.community/public/videos/unleashing-unconstrained-news-knowledge-graphs-to-combat-misinformation) | 18:53–23:28; 1:13:48–1:14:34 | S; disambiguation and explicit query semantics; direct mechanism |
| 11 | Lex Fridman #501 — Future of Programming; DHH | 2026-08-26; 47 days, older | [Episode](https://lexfridman.com/dhh-2), [transcript](https://lexfridman.com/dhh-2-transcript) | 31:24–35:25 | S; machine-prepared review still ends in explicit owner decisions |
| T1 | MLOps supplementary talk — Entity Resolved Knowledge Graphs; Paco Nathan | Posted 2024-08-16; 787 days, older | [Same](https://home.mlops.community/public/videos/entity-resolved-knowledge-graphs-2024-08-16) | 00:09–04:05 | S; multi-attribute resolution differs from NER; not counted as podcast episode |

### Other episode candidates (18; discovery only)

For these rows, transcript sections inspected are **none**. A transcript URL is recorded only where known; “not resolved” means no accessible transcript URL was established, not proof no transcript exists. Archive-only entries retain an explicit canonical-URL gap rather than guessing a slug.

| # | Show / episode / guest | Date | Canonical episode or discovery URL; transcript URL | Status; disposition |
|---|---|---|---|---|
| 12 | Dwarkesh — AI researchers debate recursive self-improvement; John Schulman, Beren Millidge, Charlie O'Neill | 2026-09-11 | [Episode](https://www.dwarkesh.com/p/john-beren-charlie); same-page transcript known from prior ledger, not read this run | N; discovery in current podcast archive; older experimental-feedback theme already used |
| 13 | Cognitive Revolution — One Brain, Any Body; Keerthana Gopalakrishnan | 2026-10-03 | [Episode](https://www.cognitiverevolution.ai/one-brain-any-body-google-deepmind-s-keerthana-on-gemini-robotics-2-cross-embodiment-humanoids/); same-page transcript not inspected | N; physical reliability theme outside narrow MVP |
| 14 | Practical AI 375 — Narrative intelligence; Reed Frerichs | 2026-10-08 | [Episode](https://practicalai.show/375); [transcript attempt](https://practicalai.show/375/transcript) | U, notes readable; leadership framing, weak implementation mechanism |
| 15 | Practical AI 374 — Open models and Physical AI; Ming-Yu Liu | 2026-10-01 | [Episode](https://practicalai.show/374); /374/transcript linked by publisher, not read | N; simulation theme; not selected |
| 16 | Practical AI 372 — How to get discovered in AI search; Liam Dunne, Ben Moore | 2026-09-17 | [Episode](https://practicalai.show/372); /372/transcript linked by publisher, not read | N; discovery/citations theme |
| 17 | No Priors — Beam; Misha Laskin | 2026-10-09 | [Official show distribution](https://podcasts.apple.com/us/podcast/beam-the-great-american-open-model-with-reflectionai/id1668002688?i=1000794029585); transcript not resolved | N; model strategy, no provider change proposed |
| 18 | No Priors — Frontier Chips; Walter Goodwin | 2026-10-02 | [Episode](https://podcasts.apple.com/us/podcast/frontier-chips-for-frontier-ai-labs-with-walter/id1668002688?i=1000792736882); transcript not resolved | N; hardware workload bets, lower near-term fit |
| 19 | No Priors — Re-Founding Incumbents; Michael Lee | 2026-09-24 | [Episode](https://podcasts.apple.com/us/podcast/re-founding-incumbents-for-the-ai-era-with/id1668002688?i=1000791440933); transcript not resolved | N; integration theme, not transcript evidence |
| 20 | No Priors — Why Diffusion Will Win; Stefano Ermon | 2026-09-18 | [Episode](https://podcasts.apple.com/us/podcast/why-diffusion-will-win-ai-inference-with-inception-co/id1668002688?i=1000790491295); transcript not resolved | N; efficiency theme, no architecture dependency |
| 21 | ThursdAI bonus — AI loop, Forge and infrastructure; Chen Goldberg | 2026-10-12 | [Episode](https://sub.thursdai.news/p/chen-goldberg-coreweave-on-the-ai); transcript body not exposed | N; freshest item, observation/evaluation theme overlaps prior apps |
| 22 | ThursdAI — OpenAI's 722 Math Papers, Claude Haiku 5.5 & GPT-6 for Everyone; Alex Volkov/panel | 2026-10-08 | [Official archive](https://thursdai.news/episodes); canonical episode/transcript link did not resolve consistently | U, archive notes readable; no headline claim used as fact |
| 23 | ThursdAI — OpenAI Joins the Assistant Race; Alex Volkov/panel | 2026-10-01 | [Official archive](https://thursdai.news/episodes); canonical episode/transcript unresolved | U, archive notes readable; release roundup |
| 24 | ThursdAI — Opus 5.5 is your new workhorse; Alex Volkov/panel | 2026-09-24 | [Official archive](https://thursdai.news/episodes); canonical episode/transcript unresolved | N; model roundup, not technical validation |
| 25 | ThursdAI — TypeSafe's Jev System 1 Model; Alex Volkov/panel | 2026-09-17 | [Episode](https://thursdai.news/ep/sep-17-2026); transcript same page, not substantively inspected | N; calibrated decision theme already covered |
| 26 | TWIML 779 — Why Jev Is Changing How We Build With AI; Diogo Almeida | 2026-10-06 | [Episode](https://twimlai.com/podcast/twimlai/jev-changing-how-we-build-ai); transcript not resolved | N; calibrated structured decisions, prior overlap |
| 27 | TWIML 778 — From Math Olympiads to Navier-Stokes; Greg Burnham | 2026-09-29 | [Episode](https://twimlai.com/podcast/twimlai/math-olympiads-navier-stokes-how-fast-ai-progressing); transcript not resolved | N; verification theme, no benchmark claim adopted |
| 28 | TWIML 777 — From Voice Agents to AI Avatars; Alexander Smola | 2026-09-16 publisher date | [Episode](https://twimlai.com/podcast/twimlai/voice-agents-ai-avatars); transcript not resolved | N; multimodal systems, lower task fit; a secondary listing said Sep 17 |
| 29 | The Gradient — 2025 in AI; Nathan Benaich | 2026-01-22 | [Episode](https://thegradientpub.substack.com/p/nathan-benaich-2025); transcript not inspected | N; archive's latest visible podcast; stale for recent engineering mechanism |

### Access and interpretation limitations

Search sometimes returned irrelevant results; direct publisher archives and pages were used to recover coverage. No Priors' expected official domain failed, so its creator-attributed Apple listing supplied discovery only. The Gradient archive appeared stale. ThursdAI archive links did not resolve consistently; October 12 exposed only notes. Practical AI 375 transcript failed. Cognitive Revolution transcripts explicitly warn of automatic wording/speaker errors; the selected mechanisms do not depend on exact quotations. An initially guessed AlphaFold URL failed; the official archive resolved the correct `biohub-deepmind` page. The same happened for the DHH transcript, resolved through its publisher link.

No substantive transcript sections were read from No Priors, ThursdAI, TWIML, or The Gradient in this run. The proposal's core graph mechanism comes from accessible MLOps transcript text, supplemented by the other direct references. Product-specific claims, research headlines and performance numbers encountered during intake were not independently verified and are not asserted as facts or used as acceptance evidence. Primary documentation checks validate the narrow engineering assumptions listed in the prompt, not the app's expected benefit.

### Proposal verification

This document is a proposal only. It includes a copyable implementation prompt, YAML manifest, issue body, source ledger, deduplication comparison, adapter contracts, limits, and synthetic evaluation plan. No repository, app, live connector, deployment or test result is claimed to have been created by this research run.
