# December 23, 2026 · Nightly research for Paul Malmquist

Pick one recurring search that returns nothing and find out whether the answer is missing, named differently, or outside the searcher’s permitted collection. That distinction decides where an hour of work will help.

## 1. Follow one empty search to its cause — Knowledge retrieval / workflow improvement

Microsoft’s July 14, 2025 SharePoint guidance distinguishes searches that return zero results from searches that return results nobody selects. GOV.UK’s publishing guidance recommends using the words readers search for in titles and headings. Together they suggest a small diagnostic for an internal catalog, regardless of the search product.

Take one repeated zero-result phrase from approved aggregate logs, or ask a user to reproduce it. Have the content owner locate the expected item and confirm the searcher should see it. If the item is missing, name its owner. If it exists under another name, try the user’s wording in its title or alias. If the collection excludes it by design, preserve that boundary. **Estimate:** 30 minutes, $0. **Success:** the original user reaches the intended item with the same phrase, or learns where to take a genuinely unanswered question. [Microsoft](https://learn.microsoft.com/en-us/troubleshoot/sharepoint/search/classic-site-collection-search-usage-reports) · [GOV.UK](https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/find-tools-resources/find-out-terms-users-searching/)

## 2. Price one defect beyond the scrap line — Manufacturing quality / cost analysis

A scrapped part has a visible material cost. The extra inspection, rework and retest can sit in different records. ASQ’s quality-cost framework distinguishes routine appraisal and prevention from the costs of failures found internally or after delivery. Its May 1999 conference publication explains why a quality-cost study extends beyond the nonconformity itself.

With quality and finance, reconstruct one closed internal defect. Record incremental material and labor, checking whether the scrap valuation already includes labor. Keep routine inspection separate and mark unknown costs explicitly. **Estimate:** 45–60 minutes, $0 if the records exist. **Success:** finance can reproduce a lower-bound cost and identify the largest missing component. One case is enough to decide whether tracing a second is worthwhile. [ASQ framework](https://asq.org/quality-resources/cost-of-quality) · [ASQ, May 1999](https://asq.org/quality-resources/articles/principles-of-quality-costs-principles-implementation-and-use?id=c6586e52d01946d2b5b56d36555f3d6c)

## 3. Preserve step order through a warehouse transformation — Data engineering / quick correctness check

BigQuery’s array guide, updated December 17, documents established behavior: flattening an array with `UNNEST` loses its guaranteed ordering. `WITH OFFSET` captures each element’s original position. This matters when two identical steps occupy different places in a procedure.

Use a synthetic sequence such as *inspect, clean, inspect*. Flatten it with the procedure ID and offset, then regroup by ID using `ARRAY_AGG(step ORDER BY offset)`. **Estimate:** 15 minutes in an approved SQL sandbox, with negligible metered compute if billed. **Success:** both inspections survive at their original positions and the reconstructed array equals the input. Apply it only where the source defines sequence as meaningful. [Google Cloud array guide](https://docs.cloud.google.com/bigquery/docs/arrays)

## 4. Trace one slow click before changing the database — Engineering productivity / worked-case investigation

Datasette’s December 22 demonstration traced a slow query in a dashboard over seven million flight records and addressed it with two indexes. The transferable part is how the team connected a specific click to the SQL it invoked. The indexes were particular to that case.

For one slow read-only action in an internal product, use an existing approved request trace if available. Identify the query on the request’s critical path and compare its elapsed time with the whole request. **Estimate:** 30–45 minutes, $0 incremental with existing traces. **Success:** the owner can point to the operation worth investigating, or show that the wait happens elsewhere. If the trace lacks query spans, record that gap before proposing an index. [Datasette project demo summary, Dec 22](https://simonwillison.net/2026/Dec/22/)

## 5. Test whether an apparent pilot benefit predates the pilot — Applied statistics / exploratory analysis

A team using a new review tool might close work faster because it receives simpler jobs. A May 2010 methods paper describes negative controls: look for an association with something the intervention could not have caused but which shares a plausible source of bias.

For a voluntary review-tool pilot, compare **time spent in intake before tool assignment** across eventual users and nonusers, alongside the downstream review time. First confirm the tool and enrollment process could not influence intake and that case difficulty plausibly affects both intervals. **Estimate:** 60–90 minutes, $0 with approved timestamps and an analyst. **Success:** distinguish a speedup worth testing prospectively from an apparent advantage already visible upstream. A clean control alone cannot establish causation. [Lipsitch et al., May 2010](https://pmc.ncbi.nlm.nih.gov/articles/PMC3053408/)

## 6. Try the visor without holding a button — Creative technology / playtest

Microsoft’s Xbox Accessibility Guideline 107, updated November 13, recommends toggle or automatic alternatives for sustained inputs. A scanning visor is a good candidate: holding a button, steering and looking around compete for the same pair of hands.

In a practice scene or controller mock-up, try the same short search with hold-to-scan and with tap-to-enter, tap-to-exit. Keep the target and route fixed. **Estimate:** 20 minutes, $0 with a tester and an existing scene or paper mock-up. **Success:** the player can move, find the target and exit scan mode unaided, and can tell at a glance whether the visor is still active. [Microsoft XAG 107](https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/107)

**Diversity and limits.** Checked all 30 dated briefs from November 23 through December 22, plus 17 legacy Scout proposals. Yesterday led with departmental handoffs. Today spans retrieval, quality cost, warehouse correctness, performance diagnosis, causal analysis and game accessibility. The December 22 trace demonstration is fresh; the other five apply established methods. No company data, game build or podcast transcript was inspected.

## Source ledger

Public references accessed December 23, 2026. Examples, estimates and proposed outcomes are hypotheses for local trials.

| Key | Source date and URL | Material inspected |
| --- | --- | --- |
| A | Microsoft, updated 2025-07-14. https://learn.microsoft.com/en-us/troubleshoot/sharepoint/search/classic-site-collection-search-usage-reports | Report categories and revision date. |
| B | GOV.UK, undated guidance. https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/find-tools-resources/find-out-terms-users-searching/ | Publisher search excerpt on terms, headings and titles. |
| C | ASQ, undated. https://asq.org/quality-resources/cost-of-quality | Definitions of four cost categories. |
| D | ASQ, May 1999. https://asq.org/quality-resources/articles/principles-of-quality-costs-principles-implementation-and-use?id=c6586e52d01946d2b5b56d36555f3d6c | Conference abstract and publication metadata. |
| E | Google Cloud, updated 2026-12-17. https://docs.cloud.google.com/bigquery/docs/arrays | Flattening, offsets and ordering. Documentation update only. |
| F | Simon Willison and Datasette project, 2026-12-22. https://simonwillison.net/2026/Dec/22/ and https://datasette.io/ | Publisher’s written day-22 summary inspected. Video not watched or timed independently. |
| G | Lipsitch, Tchetgen Tchetgen and Cohen, May 2010. https://pmc.ncbi.nlm.nih.gov/articles/PMC3053408/ | Paper’s methodological discussion and examples. Transfer to tool adoption is proposed. |
| H | Microsoft, updated 2026-11-13. https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/107 | Sustained inputs, toggles and automatic holds. |

## Selection notes

Checked late-December sources first (Dec 20–23, then Dec 16–23 and Nov 23–Dec 23). Screened 13 candidates by intended user, problem, inputs, mechanism, feasibility and expected result. Seven alternatives were set aside: Git bisect repeated Oct 26; quantity breaks overlapped the earlier batch-size economics and lacked a quote; permutation importance repeated Nov 15; deploying the Dec 16 NIST traceability implementation lacked a live exchange need and was close to Dec 11; browser file cleanup overlapped Dec 20–21 local file experiments; a separate BigQuery pipeline inventory duplicated existing navigation work; a chart-template suggestion belongs to the dedicated dashboard series. Selected six require no new app.

## Selected records

| Stable ID | Domain / type | User and problem | Mechanism and inputs | Intended outcome | Sources | Relation to existing work |
| --- | --- | --- | --- | --- | --- | --- |
| NRS-20261223-MISS | Retrieval / workflow | Catalog user gets no answer | Reproduce zero-result phrase, locate expected item, check intended audience and vocabulary | Repair one findability problem or establish a true content gap | A,B | Dec 16 tested term proximity; Dec 20 anchored a known passage. This starts with an observed miss and distinguishes causes. |
| NRS-20261223-FAILCOST | Manufacturing quality / analysis | Finance sees only scrap expense | Reconstruct incremental material, rework and retest for one closed defect using valuation basis | Reproducible lower-bound internal failure cost | C,D | Nov 8 ranked defect categories by hours. Here the question is which costs one defect actually incurred. |
| NRS-20261223-OFFSET | Data engineering / correctness check | Engineer may reorder repeated procedure steps | Preserve parent ID and array offset across flatten/regroup on synthetic input | Exact sequence round trip | E | Nov 22 preserved parents with empty arrays. The issue here is order within a nonempty array. |
| NRS-20261223-SPAN | Engineering productivity / investigation | Product owner cannot attribute click latency | Existing request trace with SQL spans, inspect critical path | Identify consequential operation | F | Oct 25 profiled report visuals; Dec 20 compared demand models. This links a backend request to a particular SQL call. |
| NRS-20261223-NEGCONTROL | Applied statistics / analysis | Pilot sponsor may attribute easier work to a new tool | Compare pre-assignment intake on eventual adoption groups sharing job-selection factors | Detect evidence against simple causal interpretation | G | Oct 24 used artificial intervention dates; here an unaffected upstream outcome diagnoses participant or case selection. |
| NRS-20261223-VISOR | Creative technology / playtest | Player cannot comfortably scan while steering | Compare hold and toggle with a fixed controller task | Identify a usable and legible scan interaction | H | Dec 18 adjusted camera dead zone; the new issue is sustained input and mode visibility. |
