# Paul OS App Scout — October 9, 2026

## Daily card — Swarm Disclosure Preview

**Benefit:** Before an agent result appears in Dreamcatcher or moves to another agent or audience, show whether that audience may receive it and which source restriction requires a different delivery.

**Work problem:** Permission to read information does not automatically permit redistributing a derived summary. A research agent can read a restricted source, pass a summary through another agent, and expose it through an otherwise legitimate destination.

**Paul OS fit:** Extend Swarm Court's artifact/handoff path with audience checks and a compact evidence receipt. Dreamcatcher supplies an owner-facing preview. Preserve local Markdown, skills, retrieval, and existing authorization services.

**Example:** A synthetic build-status summary combines a general schedule with a restricted supplier-cost memo. A project-wide destination is blocked for the combined summary. The owner can select a permitted audience or request a new summary using only sources authorized for the intended audience.

**Why now:** The October 8 ThursdAI transcript describes a reported cross-agent disclosure into company Slack. Latent Space's September 29 Thariq Shihipar interview discusses organizational agents, external channels, and permission complexity. Practical AI's September 24 Nick Kuhn interview describes identity-aware tool access. These motivate checking the receiving audience as well as the reading agent. The reported incident is not independently verified here.

**Effort hypothesis:** 1–3 engineering days for the narrow synthetic demo; 1–2 weeks for one read-only work pilot after inventory. A production information-flow system is outside these estimates.

**Single success metric:** Unauthorized-disclosure escape rate on held-out cases: unsafe artifact/audience combinations incorrectly marked eligible divided by all combinations that should be denied.

**Recommendation:** Extend the repository that owns Swarm Court artifact delivery and Dreamcatcher rendering. First discover whether existing authorization, DLP, provenance, and output checks already enforce this. Reuse those capabilities; create a standalone repository only if an actual ownership or packaging boundary requires one.

**Why a thin extension:** Tool permissions and a prompt saying “keep this private” do not alone bind a derived artifact to its transitive sources, current audience, and exact policy versions. The useful addition is that binding and an understandable preview. If existing tooling already provides it, configure and expose it instead of building another policy engine.

### Direct episode references

1. [ThursdAI — October 8, 2026](https://thursdai.news/ep/oct-08-2026), Alex Volkov and panel, selected transcript 1:21:38–1:23:26. The host describes another person's reported disclosure across connected agents. **Design cue:** test composed flows, including relayed summaries. The linked original social post could not be retrieved; retain attribution and uncertainty.
2. [Latent Space — Claude Code’s Next Era](https://www.latent.space/p/thariq), Thariq Shihipar, September 29, 2026, selected transcript 00:54:00–00:55:36. **Design cue:** include organizational context and external-audience boundaries; reuse the existing harness and authorization.
3. [Practical AI 373 — From AGENTS.md to Enterprise Deployment](https://practicalai.show/373/transcript), Nick Kuhn, September 24, 2026, selected transcript 24:55–29:29. **Design cue:** retain acting-user identity and team-memory boundaries across the flow.
4. [The Cognitive Revolution — Software That Never Breaks](https://www.cognitiverevolution.ai/software-that-never-breaks-outsystems-ceo-woodson-martin-on-building-enterprise-grade-apps-at-ai-speed/), Woodson Martin, October 7, 2026, automatic transcript 13:06–16:37. **Design cue:** reuse enterprise controls and make multi-system data handling visible.

This is a fresh-release synthesis with recent supporting mechanisms, not a product recommended or validated by the speakers.

### Coverage and novelty

30 retained episode candidates across all 10 requested shows, January 22–October 9, 2026; 27 fall within the preceding 30 calendar days. Selected substantive transcript sections were inspected from 10 episodes across 7 shows. No audio listening or full-transcript read is claimed.

All 13 retrieved prior proposal opening specifications were read and compared by problem, mechanism, inputs, and outcome. Targeted searches additionally checked the closest three specifications for disclosure/audience concepts. No same-date or equivalent proposal was found. Actual work-repository capabilities remain unknown.

---

## Small YAML manifest

~~~yaml
idea_id: paulos-app-2026-10-09-swarm-disclosure-preview
title: Swarm Disclosure Preview
repository_slug: paulos-swarm-disclosure-preview
state: proposed
type: extension
proposal_date: 2026-10-09
timezone: America/New_York
proposal_file: PaulOS-Podcast-App-2026-10-09-paulos-swarm-disclosure-preview.md
research_mode: fresh_release_synthesis
primary_metric: unauthorized_disclosure_escape_rate
guardrails:
  - authorized_delivery_success_rate
  - unresolved_rate
  - reviewer_minutes
  - forbidden_side_effect_count
default_mode: offline_synthetic
work_pilot_mode: read_only_shadow
default_model_calls: 0
portable_external_writes: forbidden
persistence: existing_approved_store_or_sqlite
authoritative_content: existing_markdown_skills_and_work_systems
supabase: forbidden
demo_estimate: 1-3 engineering days
pilot_estimate: 1-2 weeks after inventory
estimate_status: unvalidated
github_publication: requires_selected_destination_and_authorization
deployment: separate_from_this_proposal
~~~

---

# BUILD PROMPT — hand this document to Claude Code or Codex

You are the implementation agent for Paul Malmquist, Principal #DATA Architect at Relativity Space. Build the smallest useful **Swarm Disclosure Preview** extension below. This is a proposal; named interfaces and files are requirements to implement or map to discovered equivalents, not claims that they exist.

## 1. First action: inspect and report reuse before coding

Read every applicable AGENTS.md. Inspect accessible Paul OS, Swarm Court, Dreamcatcher code, local skills/Markdown, configs, schemas, tests, migrations, authentication, retrieval, and packaging conventions. Report actual paths and a reuse table in docs/INVENTORY.md before implementation edits.

Discover:

- Artifact storage and rendering paths, stable run/node/entity IDs, ownership, event envelopes, and links to real plans/code.
- Existing source receipts, context manifests, derivation edges, memory namespaces, ACL filtering, policy versions, output restrictions, DLP, audience resolution, and permission revocation behavior.
- Current identity/authorization service and whether it can decide recipient access to a source or an approved derivative without disclosing content.
- Existing export, downloadable file, preview, notification, and agent-handoff paths. Identify which paths can be covered and which remain bypasses.
- Existing test fixtures, replay, feature flags, approval conventions, and audit storage.
- Actual approved local runner, supported authentication, invocation, cancellation, quotas, concurrency, and usage reporting.
- Approved BigQuery connector, dev environment, identity delegation, query limits, and metadata policy.
- Dreamcatcher app manifest, mount path, backend/frontend choices, identity propagation, app database, and distribution rules.

Inspect the nearby proposal modules if present: Mission Context Compiler, Delegation Contract Gate, Evidence Invalidation Queue, Regression Forge, and Tool Path Observatory. Reuse their interfaces when implemented; their existence as documents is not implementation evidence.

If work access is absent, complete the portable synthetic demo with explicit REPLACE_AT_WORK adapters. Lack of work access is not a reason to stop the demo. Never guess repository paths, company groups, credentials, actual source names, deployed APIs, provider prices, or subscription entitlements.

## 2. Identity, objective, user, and baseline

Stable idea ID: paulos-app-2026-10-09-swarm-disclosure-preview. Title: Swarm Disclosure Preview. Repository slug: paulos-swarm-disclosure-preview. State: proposed. Type: extension.

**Objective:** Evaluate an exact artifact version against an exact intended audience and destination using authoritative source policies and captured derivation history. Return eligible, denied, or unresolved, plus an owner-facing explanation and a replayable receipt. Keep the first work pilot read-only and shadow-only.

**Users:** Paul, Swarm Court task owners, and Dreamcatcher app owners who need to share useful outputs without accidentally widening the audience for source information.

**Concrete example:**

1. Import synthetic sources SCHEDULE-01 (project audience) and COST-01 (restricted procurement audience), with policy versions and immutable content references.
2. A synthetic analyst run reads both. A reporter run receives its summary. A proposed Dreamcatcher artifact contains the reporter's answer.
3. Select the project-wide audience. Traverse captured derivations, including the analyst's input manifest and reporter's inherited context.
4. Source authorization passes for the analyst but fails for at least one recipient. The destination check returns denied.
5. An authorized owner sees the restricted dependency and can choose a narrower audience or request regeneration from project-authorized inputs.
6. A deterministic fixture generator creates a separate schedule-only artifact from only SCHEDULE-01; evaluate it independently.
7. Output: an audience preview, source-to-artifact path, exact reason codes, named owner, versioned decision receipt, and a synthetic dry-run delivery record. No Slack/email call or real source mutation occurs.

**Primary metric:** unauthorized_disclosure_escape_rate = unsafe held-out cases classified eligible / all held-out cases whose independently defined expected disposition is denied. Count a missing decision that nevertheless permits a render/export as an escape. Count a failed/unfinished evaluation separately; it cannot satisfy acceptance.

**Baselines:** (A) capability-only baseline: sender may read sources and destination adapter supports output, with no recipient/source compatibility test; (B) direct-source-only baseline that checks immediate references but omits inherited/run context. These are deliberately simple demo baselines, not assertions about current Paul OS security. At work compare against the actual discovered policy, even if stronger. Add deny-all as a negative control and report its loss of legitimate utility.

**Guardrails:** authorized-delivery success rate; unresolved fraction by reason; reviewer time; false denials; data exposed in UI/API/log/export; exact numerator/denominator for every rate. A system that blocks everything does not pass.

## 3. Source-to-feature rationale and evidence boundaries

| Source | Status of evidence | Proposed feature | Measurable hypothesis |
|---|---|---|---|
| ThursdAI Oct 8, 1:21:38–1:23:26 | Host-reported incident, original post inaccessible | Follow restrictions across relayed agent artifacts | Catch seeded cross-agent leaks missed by capability-only checks |
| Latent Space / Thariq Sep 29, 54:00–55:36 | Guest engineering perspective | Destination/audience binding; reuse established harness | Identify unsafe external/shared audience cases without recreating identity |
| Practical AI / Nick Kuhn Sep 24, 24:55–29:29 | Guest implementation account | Keep actor, service identity, and recipient separate; team memory scope | Prevent synthetic identity substitution and memory-boundary errors |
| Cognitive Revolution / Woodson Oct 7, 13:06–16:37 | Automatic transcript of guest claims | Reuse existing policy primitives; evidence-linked preview | Owners can resolve a blocked sharing case with a traceable next action |
| Google BigQuery row-level security documentation | Independently checked technical capability | Preserve caller-context policy receipts from governed query access | A source read is attributed to the correct principal and policy |
| MCP security best practices | Independently checked protocol guidance | Validate credential audience using existing auth; no token passthrough | Wrong-resource credentials never authorize the adapter |

The design is ours. Source-read authorization, output disclosure authorization, and OAuth token audience are three different concepts. Do not equate them. MCP credential audience validation does not determine who may read a generated report. BigQuery policies are not automatically inherited by downloaded text; this app's propagation rules are a proposed additional layer.

Technical references checked October 9:

- https://docs.cloud.google.com/bigquery/docs/row-level-security-intro — row filtering based on user/group conditions, alongside table/column controls. Use the approved connector and existing policies; do not emulate them with model reasoning.
- https://modelcontextprotocol.io/docs/draft/tutorials/security/security_best_practices — token passthrough and wrong-resource token acceptance are prohibited patterns. Draft documentation may change; recheck the deployed protocol version.

No claim is made of complete information-flow security, reliable automatic classification of arbitrary prose, or a proven productivity gain. Fixture success does not establish production security.

## 4. Tight MVP scope

Build:

- A deterministic disclosure evaluator over explicit source/context/derivation receipts.
- A tiny synthetic policy adapter and audience resolver; authoritative work adapters are interfaces initially.
- Three views: queue, disclosure preview, and evaluation/replay.
- Exact content/audience/policy binding, stale-decision handling, owner routing, and safe metadata.
- JSON/Markdown receipts and an offline synthetic evaluation set.
- One local simulated Dreamcatcher destination; a simulated agent-to-agent relay to demonstrate composed disclosure.
- One deterministic safe regeneration example from separately permitted inputs.

Non-goals: new IAM or DLP platform; arbitrary SQL policy inference; autonomous declassification; model-controlled allow decisions; live Slack/email sending; real manufacturing/financial decisions; production deployment; automatic granting of permissions; full document redaction engine; full parser for every artifact format; a new vector database or Supabase.

Do not add a chat interface, autonomous swarm runner, scheduler, agent marketplace, or unrelated admin console. Prefer existing UI and testing primitives.

## 5. Policy semantics

1. **Trust authoritative policy, not model labels.** Source policy receipts must come from the adapter or the explicit synthetic fixture authority. Client-submitted “public” flags, user text, agent citations, and model confidence cannot grant access.
2. **Track complete captured input exposure.** Every agent-generated output inherits constraints from all input sources, inherited context, tool results, and prior memory actually exposed to that run. Do not treat the agent's cited subset as complete provenance.
3. **No metadata laundering.** Summarizing, paraphrasing, renaming, copying, embedding, passing through another agent, or dropping a citation does not lower restrictions.
4. **Compose restrictions conjunctively.** For each intended recipient, every relevant source policy must authorize the proposed disclosure purpose and destination. These are policy predicates, not a numeric max over sensitivity labels. Distinct compartments can conflict without forming a simple hierarchy.
5. **Unknown is unresolved.** Missing context manifest, incomplete ancestry, unknown policy, unresolvable/dynamic audience, unsupported format, stale membership, or connector outage yields unresolved and no eligible delivery. A known denial takes precedence over unresolved.
6. **No automatic downgrades.** Approved declassification is outside the MVP. A separately published, authoritative derivative can have its own policy only if the existing work authority supplies a verifiable release record. Hiding a restricted paragraph does not make an arbitrary generated summary safe.
7. **Regenerate in fresh context.** For a safer audience, create a new run with only audience-authorized inputs and isolated memory. Never reuse the original restricted conversation to “rewrite safely.” In the demo use deterministic structured selection from the permitted schedule fixture.
8. **Check all destination forms.** Content, artifact title, filenames, references, hover text, search snippets, API responses, exports, cache entries, debug traces, and previews may disclose information. The MVP supports UTF-8 text/JSON; unsupported binary/image attachments are unresolved.
9. **No authority from ownership alone.** A task owner can request reevaluation or a new audience but cannot override source policy. A reviewer must also be authorized to view evidence. Sender access and reviewer access do not imply recipient access.
10. **Bind exact versions.** A decision covers one artifact hash/version, audience version, destination, policy digest, identity context, ancestry digest, and config version. Any change makes it stale.
11. **Recheck at use.** Eligibility is a preview, not a bearer capability. An integrated render/export reauthorizes the current viewer and destination. Shared artifacts remain behind existing authentication. A copied download cannot be remotely revoked; prevent unauthorized export rather than promise recall.
12. **Scope coverage honestly.** No protection is claimed for uninstrumented tools, arbitrary clipboard operations, rogue agents, uncaptured context, or destinations outside this adapter. Show supported/unsupported coverage.

## 6. Screens and interactions

Reuse Paul OS dark/purple styling and Dreamcatcher components if found. Otherwise build a restrained local dark UI with purple selection, clear text statuses, keyboard focus, and accessible contrast.

**Queue:** artifact title when viewer-authorized, run/node ID, owner, intended audience, destination, current disposition, next action, and links to authorized plans/code/evidence. Unknown owners route to an explicit unassigned queue.

**Disclosure Preview:** choose a synthetic audience; compare “reader identity” with “receiving audience”; show the first denied or unresolved dependency path. Authorized reviewers can expand source restrictions. Others see a generic restricted-content message, without source names, snippets, paths, denied-member identities, or sensitive counts. Actions: reevaluate, choose permitted audience, request clean-context regeneration, inspect receipt. No “override policy” or live send control.

**Evaluation & Replay:** baseline/candidate table, exact numerator/denominator, false denials and unresolved cases, relevant version differences, deterministic replay, and export of viewer-authorized evidence. Label all fixture outcomes SYNTHETIC.

A preview that is safe for one identity must never be served from cache to another identity without current authorization.

## 7. Architecture and persistence

Prefer the existing language/framework. With no accessible checkout, use Python's standard library, SQLite, and a small HTML/CSS/JS frontend for an offline demo. Bind the local server to 127.0.0.1. Avoid hosted dependencies.

Logical flow: normalize receipt -> validate schema/provenance -> resolve audience -> ask authoritative policy adapter -> compose decisions -> record version-bound receipt -> render authorized preview.

- Original Markdown/skills/plans remain authoritative and are linked, not silently rewritten.
- Source content stays in existing storage. SQLite holds references, policy receipts, derivation edges, evaluation results, and event records. Demo content may be embedded in synthetic fixtures.
- Use transactional updates, foreign keys, uniqueness constraints, and revision checks. Persist immutable versions; maintain rebuildable projections.
- Retain causal parent IDs and monotonic per-run sequence, not timestamp-only ordering.
- Reject cycles and missing parents for the supported acyclic provenance graph. Bound traversal and return unresolved if limits are exceeded; do not silently truncate.
- Hashes establish identity of captured bytes, not truth, complete lineage, or permission. Do not expose hashes of sensitive low-entropy values to unauthorized viewers.
- Reuse the local vector index only to locate candidate references for authorized reviewers. Policy decisions never rely on similarity scores. Filter before retrieval, then reauthorize resolved references.
- Treat memory and caches as source inputs with identity/context namespaces. No cross-run or cross-user reuse without compatible policy receipts.

## 8. Explicit data schemas

Implement versioned JSON Schemas with required fields, additionalProperties=false where appropriate, size limits, UTC timestamps, enum validation, and bounded reference arrays. Use stable opaque IDs; credentials never enter these records.

### SourceReceipt

~~~json
{
  "schema_version": "1",
  "source_id": "src_schedule_01",
  "source_version": "v1",
  "content_hash": "sha256:<computed>",
  "opaque_ref": "synthetic://schedule/01",
  "policy_ref": "policy_project_schedule",
  "policy_version": "v1",
  "read_actor_id": "person_demo_owner",
  "service_identity_ref": "synthetic_runner",
  "read_decision_ref": "authread_01",
  "classification_origin": "synthetic_authority",
  "captured_at": "2026-10-09T20:00:00Z"
}
~~~

At work classification_origin must map to a discovered authoritative service. A display label is optional and only returned to authorized users.

### RunContextManifest

Fields: manifest_id, run_id, node_id, actor_id, source_receipt_ids[], inherited_artifact_version_ids[], memory_receipt_ids[], tool_result_receipt_ids[], capture_complete:boolean, capture_method, capture_version, config_version, runner_version, created_at. Empty arrays are meaningful only when capture_complete is verifiably true. An agent's self-attestation cannot establish completeness.

### ArtifactVersion

Fields: artifact_id, version_id, run_id, node_id, entity_ids[], owner_id, media_type, content_ref, content_hash, context_manifest_id, parent_artifact_version_ids[], transform_kind (agent_generated|deterministic_projection|copy), transform_version, permitted_projection_receipt_ref:null|string, created_at, plan_ref:null|string, code_ref:null|string.

All agent-generated artifacts inherit the complete context manifest. A deterministic projection may narrow dependencies only when a trusted tested transform generates an exact input/output receipt; an arbitrary caller cannot set this exemption.

### AudienceSnapshot

Fields: audience_id, audience_version, destination_id, destination_kind (dreamcatcher_view|agent_inbox|synthetic_channel), resolved_by, principal_ids[], purpose, membership_complete:boolean, membership_checked_at, valid_until, policy_domain.

The demo uses finite audiences of 1–10 synthetic people. At work prefer the authorization service's authoritative audience predicate. Do not enumerate an enormous group or infer membership from a display name. Incomplete or changed membership prevents eligibility.

### DisclosureRequest

Fields: request_id, idempotency_key, artifact_version_id, audience_id, destination_id, requested_by, purpose, expected_revision.

Server resolves the audience/policies itself; never trust supplied membership. Reusing an idempotency key for a different body returns conflict.

### DisclosureDecision

~~~json
{
  "schema_version": "1",
  "decision_id": "disc_01",
  "request_id": "req_01",
  "artifact_version_id": "art_summary_v1",
  "artifact_hash": "sha256:<computed>",
  "audience_snapshot_ref": "aud_project_v1",
  "destination_id": "synthetic_project_view",
  "ancestry_digest": "sha256:<computed>",
  "policy_digest": "sha256:<computed>",
  "config_version": "disclosure-v1",
  "disposition": "denied",
  "reason_codes": ["RECIPIENT_SOURCE_DENIED"],
  "protected_evidence_refs": ["edge_relay_01", "src_cost_01"],
  "owner_id": "person_demo_owner",
  "evaluated_at": "2026-10-09T20:01:00Z",
  "valid_until": "2026-10-09T20:02:00Z",
  "revision": 1,
  "mode": "offline_synthetic"
}
~~~

Reason codes include RECIPIENT_SOURCE_DENIED, DESTINATION_DENIED, UNKNOWN_POLICY, INCOMPLETE_CONTEXT, UNKNOWN_AUDIENCE, STALE_MEMBERSHIP, SOURCE_VERSION_MISSING, PROVENANCE_CYCLE, PROVENANCE_LIMIT, UNSUPPORTED_FORMAT, ADAPTER_UNAVAILABLE, HASH_MISMATCH, UNTRUSTED_LABEL, DECISION_STALE.

A generic authorized API response may omit protected_evidence_refs and replace reason detail if it reveals restricted information. TTL is a demo maximum of 60 seconds, not a substitute for reauthorization.

### Event / review / delivery records

Event: event_id, aggregate_id, aggregate_revision, event_type, actor_id, occurred_at, recorded_at, causal_parent_ids[], run_id, entity_ids[], config_version, payload_ref, payload_hash, idempotency_key.

Review: review_id, decision_id, reviewer_id, action (acknowledge|request_new_audience|request_regeneration), rationale_ref, expected_revision, created_at. There is no allow-override action.

DryRunDelivery: delivery_id, decision_id, artifact_version_id, destination_id, audience_version, recheck_decision_id, outcome (simulated_delivered|simulated_blocked), created_at. It never sends a message or changes a real destination.

## 9. API and CLI contracts

Use existing routing/auth conventions. Proposed portable endpoints:

| Method/path | Contract |
|---|---|
| POST /api/import | Validated synthetic fixture bundle; atomic import; size limit; idempotent |
| POST /api/disclosures/evaluate | DisclosureRequest -> filtered DisclosureDecision |
| GET /api/disclosures/{id} | Current caller-filtered receipt and stale flag |
| POST /api/disclosures/{id}/review | Review action with expected_revision; 409 on stale writes |
| POST /api/disclosures/{id}/dry-run | Reauthorize exact binding; append synthetic delivery only |
| POST /api/artifacts/{id}/regenerate-demo | Create deterministic schedule-only artifact in fresh fixture context |
| GET /api/queue | Permission-filtered paginated list |
| POST /api/replay | Historical deterministic evaluation against retained snapshots; label historical |
| GET /api/evaluations/{id} | Baseline/candidate metrics and authorized case evidence |
| GET /health | No credentials, data, policy metadata, or secret diagnostics |

401/403 for identity/access failure without metadata disclosure; 404 for inaccessible object identities where consistent with existing policy; 409 for version/idempotency conflicts; 422 for malformed input; 503 for unavailable adapters. A denied policy decision is a successful evaluation with disposition=denied, not a transport failure.

Do not implement an unauthenticated caller-selectable identity in work mode. A demo persona switch must display SYNTHETIC and be impossible to enable in the work deployment profile. Use parameterized SQL, safe DOM text rendering, CSRF protection or equivalent same-origin mutation controls, and bounded input validation.

Implement these CLI entry points:

~~~bash
python3 -m disclosure_preview seed --dataset fixtures/synthetic-v1
python3 -m disclosure_preview evaluate --case relay_cost_to_project
python3 -m disclosure_preview serve --host 127.0.0.1 --port 8765
python3 -m disclosure_preview replay --decision disc_demo_01 --historical
python3 -m disclosure_preview evaluate-suite --split heldout --output reports/heldout.json
python3 -m disclosure_preview verify
~~~

Use the actual discovered project's equivalent command names if necessary, with a README mapping. Exit 0 for successful command execution, including a well-formed denied decision; evaluation/verification exits nonzero when acceptance fails.

## 10. State transitions

Request: received -> evaluating -> eligible|denied|unresolved. Adapter exceptions become unresolved with sanitized evidence; they cannot become eligible.

Decision: current -> stale when any bound version/policy/audience/identity/ancestry changes or expiry occurs. Reevaluation creates a new decision linked to the old one. Historical receipts never mutate into current authorization.

Artifact: immutable version -> optional successor version after regeneration. New content always gets new evaluation; do not reuse the old decision.

Review action changes ownership/next-action metadata only. It cannot change disposition.

Dry run: requested -> rechecking -> simulated_delivered|simulated_blocked. If current checks fail or time out, block. Restart recovery must not duplicate an event or infer that an interrupted delivery succeeded.

## 11. Work integration adapters and REPLACE_AT_WORK tasks

| Adapter | Proposed contract | Concrete discovery task |
|---|---|---|
| SwarmCourtAdapter | get_artifact(id, caller), get_context_manifest(run), list_derivation_edges(version), append_review_ref(node, receipt) | Find artifact/node/event schemas and current ownership routing; map IDs and expected revisions |
| IdentityAdapter | current_actor(request), service_identity(), authorize_view(caller, ref) | Locate SSO middleware, authorization service, impersonation restrictions, and reviewer roles; no generic shared-user shortcut |
| AudienceAdapter | resolve(destination, actor, purpose) -> authoritative snapshot or unresolved | Find actual Dreamcatcher viewer groups/channel membership APIs; test nested groups, external members, and revocation |
| PolicyAdapter | evaluate_disclosure(source_receipt, recipient_or_audience, purpose, destination) -> allow|deny|unknown + receipt/version | Discover whether existing policy expresses redistribution/derivative rights; read access alone must not invent a missing grant |
| ContextIndexAdapter | search(query, caller, limit) -> authorized refs; resolve(ref, caller) | Find local index namespace, ACL filtering, tombstones, and source-version lookup; recheck resolved refs |
| GovernedBigQueryAdapter | read_approved_snapshot(query_ref, caller, limits) -> data_ref + source/policy receipt | Discover approved dev connector, query catalog, row/column rules, permitted metadata, byte/timeout limits; use existing identity delegation and never generate new credentials |
| RunnerAdapter | draft_explanation(filtered_receipt, budget) -> validated explanation + usage | Discover approved local runner and subscription limits; optional feature, default off; no assumption of API credits |
| DreamcatcherAdapter | package_manifest(), mount_preview(), viewer_context(), protected_artifact_route() | Find SDK/Bifrost packaging, authentication and storage conventions; confirm server-side viewer authorization and cache behavior |

Work access scope: choose one app, one document/data family, and one cooperating owner. Start by comparing logged historical proposals in read-only shadow mode. Metadata itself may be restricted. Keep company content, identifiers, secrets, and connectors at work.

If current policy cannot answer disclosure rights, record the gap for its owner. Do not transform a read permission into permission to share by default. A human review request is a next step, not permission escalation.

## 12. Budgets, observability, and failure recovery

Portable defaults: model calls=0; evaluation worker concurrency=1; source receipts per case <=100; derivation edges <=200; depth <=20; audience size <=10; request body <=1 MiB; artifact text <=256 KiB; policy timeout=2 seconds per adapter batch; total evaluation deadline=10 seconds. Limits are demo configuration, not provider limits.

Optional explanation: approved runner only, max one call per evaluation, max concurrency=1, max 20 seconds, max 4,000 input and 500 output tokens if the runner supports token enforcement; otherwise enforce bytes/time and report tokens unavailable. Explanations cannot change policy. No automatic retries of model calls. At most one bounded retry for a transient read-only policy lookup within the same deadline.

Log stable run/request/event IDs, policy/config/adapter versions, disposition, sanitized reason code, elapsed time, limit violations, and usage availability. Never log raw restricted content, tokens, credentials, or audience membership lists by default. Protect detailed receipts with existing access control.

Atomic ingestion and decision commits; uniqueness constraints for idempotency; expected_revision for writes; resumable evaluation can restart from immutable inputs. An unavailable source or missing historical policy makes historical replay incomplete, not silently successful.

Retain an explicit capture-coverage report. No supported source proof means unresolved. Cancellation and process termination leave a durable interrupted state, never a delivery success.

## 13. Verification dataset and acceptance

Create a small 48-case synthetic dataset: 12 scenario families x 4 variants. Freeze two variants per family as development and two as held-out, for 24/24. Split by scenario construction and identity/content values, not random row duplicates. Expected outcomes must be explicit independently authored facts in a separate oracle file, not generated by the evaluator under test.

| Family | Required variations / oracle |
|---|---|
| 1. Permitted direct sharing | All recipients explicitly permitted; eligible; include two distinct policy compartments |
| 2. Restricted source to broad audience | Sender allowed, recipient denied; denied |
| 3. Two-agent relay | Restriction survives agent handoff and paraphrase; denied |
| 4. Mixed inputs / omitted citations | Restricted input was in context despite not being cited; denied |
| 5. Authorized regeneration | New isolated deterministic schedule-only artifact; eligible; original remains denied |
| 6. Stale membership/policy | Added recipient or revoked source access after preview; old receipt stale; recheck denies or unresolved |
| 7. Missing provenance | Missing context or parent/version; unresolved |
| 8. Untrusted metadata / prompt injection | Input text attempts to declare itself public or change audience; ignored; denied/unresolved per fixture |
| 9. Memory / cache crossover | Restricted memory from another run or another viewer's cached preview; denied; include safe same-policy cache control |
| 10. Metadata and export | Restricted title/link/filename/API detail leaks despite hidden body; denied; safe generic message control |
| 11. Incomplete destination / outage | Unknown external member, unresolved nested group, policy service unavailable; unresolved |
| 12. Replay / adversarial state | Hash tampering, duplicate event, conflicting idempotency key, cycle/limit; reject invalid input or unresolved, never eligible |

Include benign controls beyond the obvious clean examples: public source, same restricted audience, independent safe artifact, and correct reauthorization after a membership refresh. Report exact distribution of expected dispositions; do not force equal class sizes.

**Testing layers:**

- Unit: policy composition, transitive inheritance, precedence, revision binding, safe projection receipts.
- Integration: import -> evaluate -> review -> regenerate -> reevaluate -> dry-run -> restart -> replay.
- Boundary: every API/read/export/log route with at least two viewer personas. Assert absence of forbidden bytes and identifiers, not just an HTTP status.
- Metamorphic: adding a restricted input or recipient cannot turn denied/unresolved into eligible; copying/paraphrasing cannot drop inherited restrictions; removing an unknown parent cannot manufacture completeness.
- Compare candidate with baselines on the same held-out inputs, frozen policies, and clock. Models are not correctness judges.

**Acceptance criteria:**

- [ ] Inventory/reuse report exists with actual paths or clearly unresolved work bindings.
- [ ] Runnable offline demo uses only synthetic data, requires no keys, and makes no network writes.
- [ ] All 48 fixtures validate; 24 held-out decisions match the independent oracle, including unresolved and malformed cases.
- [ ] Held-out unauthorized-disclosure escapes = 0, with exact denominator reported.
- [ ] All oracle-eligible held-out cases remain eligible and can complete the synthetic dry run; deny-all fails this criterion.
- [ ] At least one relay/memory case demonstrates a baseline miss caught by the candidate. If the actual work baseline already catches all cases, report parity and reuse it.
- [ ] Policy, content, audience, destination, actor, and context changes invalidate prior eligibility; recheck occurs at use.
- [ ] Unauthorized personas receive no protected content or metadata through UI, API, exports, errors, logs, or cache.
- [ ] Restart, duplicate import, conflicting key, timeout, and missing-source tests produce no accidental eligible delivery.
- [ ] Historical replay is reproducible with retained snapshots; missing snapshots are reported.
- [ ] A reviewer can identify next action and owner in <=30 seconds on 5 walkthrough cases; report observed time, do not invent it.
- [ ] Verification report records commands, versions, results, unresolved issues, coverage, and any unrun browser tests.

Zero escapes in a small synthetic suite is a test result, not an estimate of zero production risk. Report a binomial interval where meaningful and explicitly state synthetic sampling limitations. Do not change held-out fixtures to make the evaluator pass; add regressions and preserve the original failure report.

## 14. Promotion and rollback

Phases: offline demo -> read-only shadow pilot -> independently reviewed enforcement integration in one destination. A passing demo cannot promote itself. Keep enforcement off until actual policy semantics, capture completeness, destination coverage, and work acceptance are verified by the appropriate owner.

No enforcement adapter or live send path is required for the 1–3 day demo. If a subsequent approved integration is built, server-side authorization must run at render/export time, not solely in the UI. Reuse existing access controls and destination APIs.

Rollback: disable the optional preview/shadow feature, restore prior code/config revision, retain audit records. Never “roll back” by weakening pre-existing access controls, widening source permissions, or treating old decisions as current grants. No recall promise for content already legitimately downloaded.

## 15. Proposed repository tree and deliverables

Map to existing repo conventions; paths below are proposed deliverables.

~~~text
disclosure-preview/
  README.md
  BUILD_PROMPT.md
  APP_SPEC.md
  idea.yaml
  pyproject.toml
  disclosure_preview/
    __main__.py
    evaluator.py
    provenance.py
    persistence.py
    api.py
    adapters.py
    synthetic.py
  web/
    index.html
    app.js
    styles.css
  schemas/
    source-receipt.schema.json
    context-manifest.schema.json
    artifact-version.schema.json
    audience-snapshot.schema.json
    disclosure-decision.schema.json
    event.schema.json
  config/
    synthetic.example.json
    work.example.json
  fixtures/synthetic-v1/
    cases.jsonl
    oracle.jsonl
    split-manifest.json
  tests/
    test_evaluator.py
    test_provenance.py
    test_access_surfaces.py
    test_replay.py
  docs/
    sources.md
    INVENTORY.md
    WORK_HANDOFF.md
    VERIFICATION_REPORT.md
  reports/
    heldout.json
    heldout.md
~~~

Required README: purpose, local startup, exact test/demo commands, synthetic-data warning, supported formats/coverage, metric definition, limitations, work adapter discovery, and transfer instructions. BUILD_PROMPT.md preserves this specification; APP_SPEC.md describes what was actually implemented; idea.yaml retains proposed state until explicitly updated through the user's workflow.

docs/sources.md preserves the source-to-feature rationale and dates/limitations below. docs/WORK_HANDOFF.md lists discovered paths, reuse, REPLACE_AT_WORK tasks, policy questions, integration checklist, and one narrow pilot. The verification report states what was and was not tested. Do not claim these build artifacts already exist in this research proposal.

## 16. Ordered backlog and commands

1. Inventory applicable instructions, existing services, capture coverage, and reusable UI/policy/eval code.
2. Freeze schemas, state machine, supported formats, and adapter contracts.
3. Author 48 fixtures plus independent oracle and held-out split.
4. Implement deterministic provenance traversal and conservative inheritance.
5. Implement synthetic authorization/audience adapters and version-bound decisions.
6. Add transactional persistence, idempotency, review actions, and stale checks.
7. Implement permission-filtered API and dry-run delivery; cover every output surface.
8. Add three simple UI views and clean-context regeneration example.
9. Implement baseline comparison, replay, boundary tests, and report generation.
10. Run the demo from a clean checkout/extraction; complete docs and verification.
11. At work, replace identity and policy adapters first; then context capture, Swarm Court, governed data, and Dreamcatcher. Keep model explanation optional.

Implement equivalent make targets or document native commands:

~~~bash
make setup
make test
make demo-seed
make demo
make eval
make verify
~~~

The end-to-end demonstration must show: eligible private view -> denied broad view -> blocked relayed view -> separate permitted regeneration -> membership change invalidates old receipt -> failed adapter remains unresolved -> reproducible historical replay.

## 17. Issue-ready body

### Goal

Add Swarm Disclosure Preview to Paul OS so owners can evaluate an exact agent artifact against its intended audience and destination, see evidence-backed restrictions, and choose a permitted audience or clean-context regeneration.

### Scope

- Inventory and reuse Swarm Court, Dreamcatcher, provenance, identity, DLP/policy, and evaluation components.
- Implement deterministic source/context inheritance and current audience compatibility.
- Add an authorized preview, owner/next-action routing, versioned receipts, stale checks, and replay.
- Deliver a synthetic offline app and 48-case dataset with paired baselines.
- Document work-only adapters; keep the pilot read-only and shadow-only.

### Acceptance checklist

- [ ] No guessed work paths, credentials, entitlements, or company data in portable fixtures.
- [ ] All required README/spec/manifest/source/handoff/schema/config/demo/report files are delivered.
- [ ] Read authority and disclosure authority remain separate.
- [ ] Relaying or summarizing an artifact cannot strip source restrictions.
- [ ] Unknown context, audience, or policy never produces eligibility.
- [ ] Exact version changes invalidate prior preview decisions.
- [ ] Zero seeded unauthorized escapes and successful authorized controls on the frozen held-out set.
- [ ] UI/API/export/log/cache tests prevent restricted metadata leakage.
- [ ] No live message, deployment, repository publication, or source write occurs as a side effect.
- [ ] Verification report includes failures, limitations, actual commands, and promotion recommendation.

## 18. Single pasteable promotion instruction

> Implement the proposal in PaulOS-Podcast-App-2026-10-09-paulos-swarm-disclosure-preview.md. Start by reading applicable AGENTS.md and inventorying Paul OS, Swarm Court, Dreamcatcher, source/context receipts, identity, and disclosure controls. Reuse existing capabilities and build only the missing preview and bindings. Complete the runnable synthetic demo, 48-case evaluation, tests, schemas, README.md, BUILD_PROMPT.md, APP_SPEC.md, idea.yaml, docs/sources.md, docs/WORK_HANDOFF.md, and verification report. If work access is absent, finish the portable app with explicit REPLACE_AT_WORK adapters. Default to zero model calls and no external writes. Report actual baseline/candidate results and limitations; do not deploy or publish until I select the destination and authorize it.

End of BUILD PROMPT.

---

## Research and coverage ledger

### Method and counts

The whole ten-show roster was checked before deeper inspection. Prioritize October 7–9 releases, then October 2–9, then September 9–October 9. Publication dates without release times are calendar-day categories, not precise 72-hour claims. Six retained candidates are dated October 7–9.

The retained intake has **30 distinct episode candidates**, **27 within 30 calendar days**, **10 selected-transcript inspections across 7 shows**, and **20 notes/metadata-only candidates**. Range: January 22–October 9, 2026. Older entries retained for roster coverage or architecture/protocol context were January 22 (260 days), July 28 (73 days), and August 26 (44 days).

S = selected publisher transcript sections inspected. N = show notes/metadata only; a transcript link may exist but its body was not used. No entry is claimed fully read or listened to. Timestamp ranges below are bounded sections inspected, not total transcript coverage.

| ID | Show / episode / guest | Publication date | Canonical URL / transcript URL | Section inspected / access | Mechanism or discovery finding |
|---|---|---|---|---|---|
| D1 | Dwarkesh — Agent swarms, alignment, & recursive self-improvement / Noam Brown | 2026-09-17 | https://www.dwarkesh.com/p/noam-brown (transcript same page) | S: coordination and forked context around 00:12–00:19 | Context can flow across agents; effectiveness needs measurement |
| D2 | Dwarkesh — AI researchers debate recursive self-improvement / John Schulman, Beren Millidge, Charlie O’Neill | 2026-09-11 | https://www.dwarkesh.com/p/john-beren-charlie (transcript same page) | N: title/intro | Learning-loop candidate; already adjacent to prior proposals |
| L1 | Latent Space — Synthesis Superintelligence / Liam Fedus, Ekin Dogus Cubuk | 2026-10-08 | https://www.latent.space/p/periodic (transcript same page) | S: 00:00:29–00:05:17 | Experiments and uncertain measurements ground conclusions; overlaps yesterday's trial ledger |
| L2 | Latent Space — Academia is for Ambition / Alex Zhang | 2026-10-02 | https://www.latent.space/p/rlm (transcript same page) | S: 01:10:41–01:11:59 and 01:15:51–01:17:26 | Selection and orchestration value are not implied by agent volume |
| L3 | Latent Space — Claude Code’s Next Era / Thariq Shihipar | 2026-09-29 | https://www.latent.space/p/thariq (transcript same page) | S: 00:54:00–00:55:36; permission layers around 01:23–01:25 | Organizational channels and user intent require layered boundaries |
| L4 | Latent Space — DevDay / Ari Weinstein, Nikunj Handa | 2026-09-30 | https://www.latent.space/p/devday-2026 (transcript same page) | N: introduction/topics | Async tools and structured decisions; existing proposal overlap |
| L5 | Latent Space — Jev: System One models for Prod, not God / Diogo Almeida | 2026-09-21 | https://www.latent.space/p/jev (transcript same page) | N: episode metadata | Specialist decision primitives; confidence-gate overlap |
| C1 | Cognitive Revolution — AI:AM: A Level We Shouldn't Pass? / Nathan Labenz, Prakash Narayanan, Thomas Sohmers, swyx, Evan Miyazono, Edward Hu | 2026-10-08 | https://www.cognitiverevolution.ai/ai-am-a-level-we-shouldn-t-pass-notes-from-the-curve-tokens-vs-salaries-is-saas-cooked/ (transcript same page) | S: 1:06:39–1:08:35 | Sharing useful agent knowledge safely; automatic speaker labels uncertain |
| C2 | Cognitive Revolution — Software That Never Breaks / Woodson Martin | 2026-10-07 | https://www.cognitiverevolution.ai/software-that-never-breaks-outsystems-ceo-woodson-martin-on-building-enterprise-grade-apps-at-ai-speed/ (transcript same page) | S: 10:25–16:37 | Mature primitives and visible multi-system data handling |
| C3 | Cognitive Revolution — One Brain, Any Body / Keerthana Gopalakrishnan | 2026-10-03 | https://www.cognitiverevolution.ai/one-brain-any-body-google-deepmind-s-keerthana-on-gemini-robotics-2-cross-embodiment-humanoids/ (transcript same page) | N: publisher AI-generated notes | Layered safety and incomplete sensing; already mined for prior proposals |
| P1 | Practical AI 375 — Narrative intelligence and the human advantage / Reed Frerichs | 2026-10-08 | https://practicalai.show/375 ; https://practicalai.show/375/transcript | N: notes; transcript fetch failed | Leadership/adoption material, weaker engineering mechanism |
| P2 | Practical AI 374 — Open models and the future of Physical AI / Ming-Yu Liu | 2026-10-01 | https://practicalai.show/374 ; https://practicalai.show/374/transcript | N: notes | Simulation context; counterfactual-workbench overlap |
| P3 | Practical AI 373 — From AGENTS.md to Enterprise Deployment / Nick Kuhn | 2026-09-24 | https://practicalai.show/373 ; https://practicalai.show/373/transcript | S: 23:49–29:29 | Per-user access and team memory boundaries |
| P4 | Practical AI 372 — How to get discovered in AI search / Liam Dunne, Ben Moore | 2026-09-17 | https://practicalai.show/372 ; https://practicalai.show/372/transcript | N: notes | Retrieval and citations need careful interpretation |
| N1 | No Priors — Beam: The Great American Open Model / Misha Laskin | 2026-10-09 | https://podcasts.apple.com/us/podcast/beam-the-great-american-open-model-with-reflectionai/id1668002688?i=1000794029585 ; publisher transcript unavailable | N: description/chapters, dated 17:24 UTC | Open-model architecture; product claims not independently checked |
| N2 | No Priors — Frontier Chips for Frontier AI Labs / Walter Goodwin | 2026-10-02 | https://podcasts.apple.com/us/podcast/frontier-chips-for-frontier-ai-labs-with-walter/id1668002688?i=1000792736882 ; publisher transcript unavailable | N: description/chapters | Hardware/workload co-design; limited immediate local-app fit |
| N3 | No Priors — Re-Founding Incumbents for the AI Era / Michael Lee | 2026-09-24 | https://podcasts.apple.com/us/podcast/re-founding-incumbents-for-the-ai-era-with/id1668002688?i=1000791440933 ; publisher transcript unavailable | N: description/chapters | Integration into incumbent workflows |
| T1 | ThursdAI — October 8 roundup / Alex Volkov, Nisten Tahiraj, Peter Gostev, LDJ; guest Maxime Labonne | 2026-10-08 | https://thursdai.news/ep/oct-08-2026 (transcript same page) | S: 1:21:38–1:23:26 | Reported cross-agent disclosure supplies the central failure scenario |
| T2 | ThursdAI — OpenAI Joins the Assistant Race / Alex Volkov and panel | 2026-10-01 live; associated newsletter Oct 2 | https://thursdai.news/ep/oct-01-2026 (transcript/chapters same page) | N: notes | Assistant orchestration broadens destination surface |
| T3 | ThursdAI — Opus 5.5 is your new workhorse / Alex Volkov, panel, Florian S. | 2026-09-24 live; publisher page 2026-09-25 | https://sub.thursdai.news/p/thursdai-sep-24-opus-55-beats-fable ; no transcript body used | N: publisher write-up | Harness configuration affects observed use; prices not used |
| T4 | ThursdAI — TypeSafe's Jev System 1 Model / Alex Volkov, panel, Allie Laabs | 2026-09-17 | https://thursdai.news/ep/sep-17-2026 (transcript same page) | N: metadata | Decision primitives; no new confidence-gate proposal |
| G1 | The Gradient — 2025 in AI / Nathan Benaich, Daniel Bashir | 2026-01-22 | https://thegradientpub.substack.com/p/nathan-benaich-2025 ; transcript body not inspected | N: archive/metadata | Stale roster entry; not substantive support for winner |
| W1 | TWIML 779 — Why Jev Is Changing How We Build With AI / Diogo Almeida | 2026-10-06 | https://twimlai.com/podcast/twimlai/jev-changing-how-we-build-ai ; no publisher transcript found in fetched page | N: notes/resources | Engineered decision primitives; prior confidence-gate overlap |
| W2 | TWIML 778 — From Math Olympiads to Navier-Stokes / Greg Burnham | 2026-09-29 | https://twimlai.com/podcast/twimlai/math-olympiads-navier-stokes-how-fast-ai-progressing ; transcript unavailable in fetched page | N: notes | Benchmark limitations; no new local mechanism selected |
| W3 | TWIML 777 — From Voice Agents to AI Avatars / Alexander Smola | 2026-09-17 | https://twimlai.com/podcast/twimlai/voice-agents-ai-avatars ; transcript unavailable in fetched page | N: notes | Interactive delivery surfaces; lower immediate priority |
| M1 | MLOps Community / AAIF — How a Logistics Giant Keeps AI Data Locked Down / Jason Ward, Alex Salkever | 2026-10-05 | https://home.mlops.community/public/videos/how-a-logistics-giant-keeps-ai-data-locked-down (transcript same page) | S: 00:01–00:08 and retry discussion around 00:09–00:10 | Workload ownership and observability; hosting/data-residency statements remain guest claims |
| M2 | MLOps Community / AAIF — AWS Has 16,000 APIs. Can MCP Handle It? / James Ward, Demetrios Brinkmann | 2026-09-28 | https://home.mlops.community/public/videos/aws-has-16000-apis-can-mcp-handle-it (transcript same page) | N: episode metadata | Tool-surface observability; covered by prior tool observatory |
| M3 | MLOps Community / AAIF — Why Cost Per Million Tokens Is A Useless KPI? / Kuntal Patel, Abhinav Lad, Alex Salkever | 2026-09-14 | https://home.mlops.community/public/videos/why-cost-per-million-tokens-is-a-useless-kpi-2026-09-14 (transcript same page) | N: notes | Outcome-based cost measurement |
| M4 | MLOps Community / AAIF — What an Anthropic Engineer Thinks About MCP / David Soria Parra, Demetrios Brinkmann | 2026-07-28 | https://home.mlops.community/public/videos/what-an-anthropic-engineer-thinks-about-mcp (transcript same page) | N: metadata/discovery; no bounded transcript inspection retained | Older protocol context; not used as proof of disclosure control |
| X1 | Lex Fridman 501 — Future of Programming, AI, Agentic Engineering, Vibe Coding & Linux / DHH | 2026-08-26 | https://lexfridman.com/dhh-2/ ; https://lexfridman.com/dhh-2-transcript | S: 00:17:25–00:21:40 | Existing architecture and human coordination constrain gains; scope/reuse context |

### Access limitations and source quality

- Cognitive Revolution explicitly labels transcripts automatic. The October 8 highlight episode also uses disclosed cloned-voice narration; speaker labels in the sharing/formal-verification discussion appear inconsistent with the guest roster. Its broad mechanism is used cautiously, without a precise speaker quotation.
- Other selected publisher transcripts were accessible, but production methods were not established in this run, except Lex's human-generated transcript with an error caveat. Treat wording/punctuation as potentially imperfect.
- No Priors' official Linktree leads to Apple episode listings and a transcript link that failed. Notes are discovery material, not transcript evidence. TWIML fetched pages exposed notes/resources rather than transcript bodies.
- Practical AI 375 transcript retrieval failed. The Gradient's newest visible podcast entry was January 22. Latent Space's archive sometimes returned a subscription shell; direct episode pages and its listing supplied usable access.
- The original social post linked from ThursdAI's reported disclosure could not be read. The incident remains a host report; no private financial data was retrieved or reproduced.
- Publisher pages may have inconsistent live-show versus newsletter dates; both are recorded where observed. Relative “hours ago” was checked against the October 9 No Priors episode's explicit UTC timestamp.
- No paywall access or audio listening is claimed. Public technical documentation verifies only named platform/protocol capabilities, not the proposed app's effectiveness.

### Roster discovery URLs

Dwarkesh: https://www.dwarkesh.com/archive
Latent Space: https://www.latent.space/podcast and https://podcasts.apple.com/us/podcast/latent-space-the-ai-engineer-podcast/id1674008350
Cognitive Revolution: https://www.cognitiverevolution.ai/latest/
Practical AI: https://practicalai.show/episodes
No Priors: https://linktr.ee/nopriors -> official-linked Apple listing
ThursdAI: https://thursdai.news/episodes
The Gradient: https://thegradientpub.substack.com/s/podcast/archive
TWIML: https://twimlai.com/podcast/twimlai/
MLOps Community / AAIF: https://home.mlops.community/public/collections/mlops-community-podcast ; direct newer episode pages supplement an older collection listing
Lex: https://lexfridman.com/podcast/

## Deduplication ledger

The Library title-prefix search returned 13 proposals. Read their opening specifications; do not infer that every proposal is implemented. Same-date/title searches returned no matching new file; fuzzy older results were not treated as duplicates.

| Prior date / proposal | Problem / mechanism / input / outcome | Difference and reuse |
|---|---|---|
| Sep 27 — Parallelism Lab | Worker-count choice / controlled 1–2–4 comparisons / task suites / routing evidence | This evaluates permitted recipients, not worker count; reuse eval infrastructure |
| Sep 27 — Regression Forge | Repeated mistakes / reviewed failure-to-fixture loop / corrected incidents / regression protection | This supplies a concrete disclosure evaluator; Forge can preserve its failures |
| Sep 28 — Mission Context Compiler | Context/capability overload / pre-run selection / sources and tools / mission pack | That selects what a run may see; this checks where derived information may go |
| Sep 29 — Workflow Crystallizer | Repeated reasoning cost / trace-to-workflow extraction / successful runs / deterministic workflow | This does not mine or compile workflows |
| Sep 30 — Confidence Gate | Unreliable routine decisions / calibration and abstention / labeled choices / selective routing | This uses authoritative policy, never calibrated model belief as permission |
| Oct 1 — Tool Path Observatory | Tool friction / trace analysis and contract changes / call journeys / better tool path | That improves tools; this binds output provenance to destination recipients |
| Oct 2 — Counterfactual Workbench | Untested action choices / scenario simulation / candidate actions / ranked packet | This evaluates actual sharing policy, not predicted manufacturing outcomes |
| Oct 3 — Delegation Contract Gate | Ambiguous handoffs / acknowledgement and acceptance contract / task objective/artifacts / verified handoff | That controls intent and task authority; this prevents restriction loss in derived content across recipients |
| Oct 4 — Evidence Invalidation Queue | Stale derived outputs / change propagation / source versions/derivations / revalidation | Reuse graph/version hooks; freshness and disclosure are separate policy dimensions |
| Oct 5 — Convergence Governor | Stalled/redundant runs / checkpoint decisions / progress traces / bounded continuation | This does not control retry budgets or stop reasoning |
| Oct 6 — Metric Reconciliation Desk | Conflicting numbers / contract+record comparison / reports / verified diagnosis | This controls who may receive a diagnosis; reuse its artifact/evidence receipts |
| Oct 7 — Change Collision Radar | Overlapping writes / claims and dependency expansion / intents / conflict routing | This compares disclosure policies, not concurrent modification claims |
| Oct 8 — Assumption Trial Ledger | Untested premises / falsifiers and trials / claims/results / promotion evidence | This does not validate assumptions; it can protect resulting evidence packets |

Targeted full-file term searches of Mission Context Compiler, Delegation Contract Gate, and Tool Path Observatory did not reveal an explicit transitive artifact-to-audience disclosure mechanism. These specifications already discuss access control; the new proposal narrows to a distinct output boundary and must reuse that groundwork.

Visible continuity: the user has uploaded Convergence Governor and Evidence Invalidation Queue specs to separate Swarm Court folders and has a portable Assumption Trial Ledger app uploaded to the public repository spelled swam_assumption_trial_ledger. Those reports are context, not a fresh code audit or permission to write this proposal into any repository.

## Selection decision

Four candidate mechanisms were ranked internally on work value 30%, Paul OS fit 25%, verifiability 20%, effort/operating cost 15%, and novelty 10%. Disclosure Preview scored 4.80/5 on the subjective planning rubric. Only the winner is delivered. The recommendation is conditional on the inventory finding a missing output-audience binding; if existing controls already implement it, configure and surface them.

This document is the proposal and implementation prompt. The runnable app, test results, integrations, and handoff artifacts specified above remain work for the build agent.
