# December 28, 2026 · Nightly research suggestions

Paul, the best use of an hour is to plot one recurring inspection finding on a part outline and see whether its location tells the quality engineer where to look next.

## 1. Put the inspection marks back on the part — Manufacturing quality / workflow trial

A list of twelve scratches makes every scratch look alike. Twelve marks on a part outline can reveal that ten sit along the same edge. ASQ’s problem concentration diagram, drawn from a 2010 guide, connects observations to physical locations. Its original example concerns healthcare. The proposed use here is to recover a clue that a defect-code tally can discard. [ASQ method](https://asq.org/quality-resources/problem-concentration-diagram) · [Source book, 2010](https://asq.org/quality-press/display-item?item=E1379)

**Try it.** With an inspector, take one part revision, one defect type and 10–20 approved records. Mark each locatable finding on the same oriented outline. Count records with unknown locations separately and ask which surfaces actually received inspection. **Estimate:** 45–60 minutes, $0 with a drawing and existing records. Success is one targeted observation for the next inspection, or identifying the missing location field. A cluster alone cannot establish the cause.

## 2. Give a manufacturing index its respondents back — Industrial analytics / public-data exercise

Today’s Dallas Fed release puts the Texas production index at **20.2**, up from 4.4. The underlying responses are more informative: 32.3% reported higher production, 55.6% reported no change and 12.1% reported a decrease. Subtracting 12.1 from 32.3 gives the index. Most respondents reported steady output even as the index climbed 15.8 points. The survey collected 62 responses from 114 manufacturers contacted. [December 28 release and methodology](https://www.dallasfed.org/research/surveys/tmos/2026/2612) · [Results table](https://www.dallasfed.org/research/surveys/tmos/2026/2612/2612summ)

**Try it.** In a planning note, write one sentence on how widespread the increase was and one on what the survey leaves unknown: units produced and the status of a particular supplier. **Estimate:** 15–20 minutes, $0 using the public table. Success is a reader who can reconstruct 20.2 and explain why it cannot be used as a percentage increase in output.

## 3. Find what a slow command loads before it does any work — Engineering productivity / existing-tool diagnostic

A Python tool’s help screen can be a cheap place to investigate a startup delay. Python’s built-in import timer separates a module’s own loading time from time spent loading its dependencies. Python 3.14, released October 7, 2025, also offers `-X importtime=2` to identify modules already loaded. This makes it possible to find out whether a rarely used feature adds a delay to every invocation. [Python command-line reference](https://docs.python.org/3.14/using/cmdline.html) · [3.14 release](https://www.python.org/downloads/release/python-3140/)

**Try it.** Choose one noticeably slow internal CLI with a harmless help path. In its existing environment, run `python -X importtime -m <module> --help`. Follow one expensive import to the feature that needs it. **Estimate:** 30 minutes, $0. If the dependency can be deferred, compare five fresh, uninstrumented launches in a scratch copy and exercise that feature once. Keep the change only if the time saved exceeds run-to-run variation.

## 4. Read one key out of a saved stream-processing job — Data engineering / exploratory release trial

Apache Flink 2.4.0, released December 22, introduces a read-only State Catalog. It can expose supported state from a checkpoint or savepoint as SQL tables. For an engineer investigating a surprising aggregate, that offers a direct question: what count did the job actually retain for this key? The catalog needs the optional State Processor JAR, and automatic schema discovery depends on the serializer. [Apache Flink release and example](https://flink.apache.org/2026/12/22/apache-flink-2.4.0-release-announcement/)

**Try it if a Flink user has a suitable sandbox.** Replay three events for key A and one for B in a toy counter, take a savepoint, then read the two counts through the catalog. **Estimate:** 1–2 hours with Flink 2.4 and supported keyed state, $0 incremental on an existing local setup. Success is finding A = 3 and B = 1 from the saved state. Without a relevant workload, leave this as a release note.

## 5. Set the characters’ size before choosing the finale camera — Creative technology / visual study

For the shot of Morrow with wings extended and Oscar in the foreground, a close foreground camera can make Oscar appear enormous even when the models have the intended proportions. Blender’s 4.5 LTS manual explains the difference between perspective and orthographic projection: the latter removes distance-dependent size changes. That makes it a useful reference frame before choosing a dramatic lens. [Blender 4.5 camera reference](https://docs.blender.org/manual/en/4.5/render/cameras.html) · [4.5 LTS announcement, July 2025](https://www.blender.org/press/blender-4-5-lts-release/)

**Try it.** Use two simple silhouettes. Frame them side by side in an orthographic view, then put Oscar in the foreground and test two perspective camera positions while holding Morrow’s wingspan constant in the frame. **Estimate:** 30–45 minutes, $0 with an existing 3D editor. Show the thumbnails without labels. Keep the composition in which a viewer can recognize Oscar, see both wingtips and correctly identify the larger character.

**Diversity and limits.** Reviewed the November 28–December 27 nightly briefs and all 17 legacy Scouts. The five selections span manufacturing quality, industrial analytics, engineering productivity, data engineering and creative technology. The Dallas Fed data are new today and the Flink feature is new this week. The other three apply established methods. The trials are proposals. No company records, running jobs, game assets or podcasts were inspected.

---

## Source ledger

All sources accessed December 28, 2026.

| Key | Source, date and access |
|---|---|
| S1 | [ASQ problem concentration diagram](https://asq.org/quality-resources/problem-concentration-diagram), undated web excerpt from [2010 source book](https://asq.org/quality-press/display-item?item=E1379). Method and original domain inspected. |
| S2 | [Dallas Fed December survey](https://www.dallasfed.org/research/surveys/tmos/2026/2612) and [response table](https://www.dallasfed.org/research/surveys/tmos/2026/2612/2612summ), December 28, 2026. Respondent count, survey dates, method and production row inspected. |
| S3 | [Python import timing](https://docs.python.org/3.14/using/cmdline.html) and [3.14.0 release](https://www.python.org/downloads/release/python-3140/), October 7, 2025. Original flag introduced in 3.7. Cached-import tracing added in 3.14. No internal CLI profiled. |
| S4 | [Flink 2.4.0 release announcement](https://flink.apache.org/2026/12/22/apache-flink-2.4.0-release-announcement/), December 22, 2026. State Catalog discovery, JAR, serializer support and SQL example inspected. No runtime tested. |
| S5 | [Blender camera manual](https://docs.blender.org/manual/en/4.5/render/cameras.html) and [release announcement](https://www.blender.org/press/blender-4-5-lts-release/), 4.5 LTS, July 2025. Publisher-indexed manual excerpts on projection and camera movement inspected. Direct manual page unavailable in research tool. |

## Selection and history notes

Search windows covered December 25–28, December 21–28 and November 28–December 28, followed by targeted primary-source lookups. Library searches located 68 prior nightly briefs and 17 Scouts. Their filenames and byte sizes matched the version-28 archive. Read recommendation text for the preceding 30 dates, Scout descriptions and older close matches. The prior lead addressed time-coordinate loss. No same-date suggestions brief surfaced in Library or on main.

Twelve candidates compared by problem, user, inputs, mechanism, feasibility and outcome. Five selected. Seven set aside: Git blame through formatting repeated November 23; blocking a material-batch experiment repeated October 31; dual date roles repeated November 17; BigQuery MERGE pruning was close to November 16 and safe use depends on a verified partition-key invariant; combining stem exports with return effects overlaps the separate music-production workflow and depends on the actual routing; an aerospace handbook checklist overlapped December 20 and 22 handoff work; defects-per-unit control limits require reliable exposure counts, whereas the immediate inspection question can begin with an outline and the inspected surfaces. The Flink release trial is conditional on existing interest. No new platform is proposed.

## Selected suggestion records

| Stable ID | Category / type | Problem and intended user | Inputs and mechanism | Intended result | Sources and relation to prior work |
|---|---|---|---|---|---|
| NRS-20261228-DEFECT-LOCATION | Quality / workflow trial | Inspector cannot see spatial patterns in a tally | Same-revision drawing, one defect class, oriented marks and inspection coverage | Choose one physical location to observe or identify missing data | S1. Dec 19 addressed label agreement and Dec 23 defect cost. |
| NRS-20261228-DIFFUSION | Industrial analytics / public-data exercise | Planner could misread survey index as output volume | Dallas Fed response shares, reconstruct diffusion index | Correct breadth statement and explicit limit on supplier inference | S2. Dec 25 decomposed dollar changes by sector. This is a balance of directional survey responses. |
| NRS-20261228-IMPORT-TIME | Engineering productivity / existing-tool diagnostic | CLI user waits for dependencies before a simple command | Help path, import timings, uninstrumented launch comparisons | Identify a removable delay or rule out import cost | S3. Dec 23 traced backend query latency during a click. Here the process has barely started. |
| NRS-20261228-FLINK-STATE | Data engineering / release trial | Stream engineer needs to inspect retained aggregate | Synthetic keyed counter, saved snapshot and read-only SQL catalog | Find known values inside saved state | S4. Dec 9 queried changing dimensions in a live join. This inspects a checkpoint independently of output. |
| NRS-20261228-FINALE-SCALE | Creative technology / visual study | Art reviewer needs readable relative scale in a finale shot | Two silhouettes, orthographic reference and two perspective positions | Recognizable foreground figure and readable wingspan | S5. Dec 18 changed follow-camera behavior and Dec 26 identified clip origin. |
