# Company context and semantic layer in 3D

[Download the interactive explorer](../artifacts/company-context-3d/deliverables/access/claim-trace-3d.html?raw=1) and open it in a browser. It runs offline. Choose **Compare access** and switch between **Team member** and **Nonmember**. The question and the selected step stay fixed when the caller changes.

![Two access paths for the same supplier quality question](../artifacts/company-context-3d/deliverables/access/claim-trace-overview.jpg)

## Follow the question

Both callers ask “Did lot A17 pass reinspection R42?” The first request to Claude is identical. Select **Check access** to inspect the host’s membership and source decisions between calls. Select **Claude receives** for the second request, the exact tool result and the answer.

| Caller | Access path | Company evidence in Claude’s second request |
| --- | --- | --- |
| Supplier Quality member | The proposed team space is eligible. The search selects its case file. | A stored summary and two reference IDs. The Jira ticket and BigQuery row remain unopened. |
| Nonmember | The team space is excluded. An independent warehouse grant permits the row read. | The BigQuery result with lot A17, reinspection R42 and disposition PASS. |

Both replies say the lot passed. Both callers have the same independent warehouse grant in this example. Only the nonmember’s route reads the row. The labels **Live** and **Proposed** reproduce the supplied architecture diagram. The directory group and access filter are marked live, and the team space and original-source access check are marked proposed. The identities, grants, company records and model calls are illustrative.

**Knowledge map** connects source systems, documents, claims, knowledge bases and spaces. **Semantic wall** relates the BigQuery mart grain, dbt calculation and cataloged metric definition. **Model call replay** includes a metric-definition example and a local JSON capture importer with a downloadable sample format.

## Native snapshots

Each file captures the final call for one profile. Use the HTML explorer to switch profiles or step through a run.

| Profile | iPhone or iPad | Other 3D viewers |
| --- | --- | --- |
| Team member | [USDZ](../artifacts/company-context-3d/deliverables/access/claim-trace.usdz?raw=1) | [GLB](../artifacts/company-context-3d/deliverables/access/claim-trace.glb?raw=1) |
| Nonmember | [USDZ](../artifacts/company-context-3d/deliverables/access/company-context-nonmember.usdz?raw=1) | [GLB](../artifacts/company-context-3d/deliverables/access/company-context-nonmember.glb?raw=1) |

## Rebuild

Run these commands from the repository root. The HTML build uses Python 3, Node.js and the bundled assets.

```sh
cd artifacts/company-context-3d
python3 work3d/package.py
```

The output is `deliverables/access/claim-trace-3d.html`. Edit the [profile fixtures](../artifacts/company-context-3d/work3d/access-data.js) to change what each caller may access and what enters the example model requests.

To export and validate both native models, continue from the same directory in a Python environment with pip.

```sh
npm ci --prefix work3d/export
python3 -m pip install playwright numpy Pillow usd-core
python3 -m playwright install chromium
python3 work3d/export/access-export.py
build_dir=$(mktemp -d)
for profile in claim-trace company-context-nonmember; do
  python3 work3d/usdz/access_usdz.py "deliverables/access/$profile.glb" "$build_dir/$profile"
  node work3d/export/validate.cjs "deliverables/access/$profile.glb"
done
python3 work3d/usdz/check_access.py
```
