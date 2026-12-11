"""Compile the native, script-independent replay view from the same trace fixture as the 3D player."""
from pathlib import Path
import argparse
import base64
from html import escape
import json
import subprocess

BASE = Path(__file__).resolve().parent
FRAMES = BASE / 'replay-static-frames'
SOURCE_NAMES = {
    'result': 'BigQuery result row',
    'kb': 'Knowledge-base summary',
    'metric': 'OpenMetadata metric definition',
    'ticket': 'Jira ticket',
}

STYLES = """
#still-replay:checked~.view-options label[for="still-replay"]{background:#deebe4;color:#184c43;border-color:#c4d8cd;font-weight:650}
#still-replay:focus-visible~.view-options label[for="still-replay"]{outline:2px solid #00786d}
.rs-player{display:none;min-width:0;line-height:1.4;color:#203a3a}
#still-replay:checked~.rs-player{display:block}
.fallback:has(#still-replay:checked){overflow-y:auto;overscroll-behavior:contain}
html:not(.webgl-ready) .app:has(#still-replay:checked){grid-template-columns:minmax(0,1fr)}
html:not(.webgl-ready) .app:has(#still-replay:checked) .inspector,
html:not(.webgl-ready) .app:has(#still-replay:checked) .toolbar{display:none}
.rs-player .rs-control{position:absolute;width:1px;height:1px;clip-path:inset(50%);overflow:hidden;white-space:nowrap}
.rs-controls{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:5px 0}
.rs-control-label,.rs-frame h4{font:600 10px/1.3 var(--mono,monospace);color:#536863;letter-spacing:.07em;text-transform:uppercase;margin:0 5px 0 0}
.rs-controls label{background:#fcfcf8;color:#425953;border:1px solid #cbd7ce;border-radius:5px;padding:6px 11px;font:500 13px/1.25 var(--sans,sans-serif);cursor:pointer}
.rs-route,.rs-frame{display:none}
.rs-question{font-size:clamp(18px,2.1vw,29px);line-height:1.2;letter-spacing:-.035em;margin:12px 0 9px;color:#183e37}
.rs-frame{margin:14px auto 0;width:100%;max-width:1450px;grid-template-columns:minmax(0,1.23fr) minmax(295px,.77fr);align-items:start;gap:clamp(12px,2.6vw,32px)}
.rs-scene{margin:0;min-width:0;border:1px solid #d4dcd4;border-radius:10px;overflow:hidden;background:#f7f7f1}
.rs-scene img{width:100%;height:auto;max-height:min(62vh,580px);object-fit:contain;display:block}
.rs-scene figcaption{padding:8px 12px;border-top:1px solid #dbe1d9;font:12px/1.45 var(--sans,sans-serif);color:#536661}
.rs-readout{min-width:0}
.rs-frame h3{font-size:clamp(18px,1.5vw,24px);line-height:1.2;margin:0 0 10px;font-weight:640;color:#173e37;letter-spacing:-.025em}
.rs-frame h4{margin:13px 0 6px}
.rs-chips{display:flex;flex-wrap:wrap;gap:4px}
.rs-chip{padding:0;border:1px solid #cfdbd2;background:#eff4ee;color:#35544b;border-radius:5px;font-size:12px}
.rs-chip[data-role="user_tool_result"]{border-color:#9ac7b7;background:#e3f3e8;color:#144f3f}
.rs-output{font-size:13px;line-height:1.4;background:#fcfcf9;border-left:3px solid #477f6c;padding:8px 10px;overflow-wrap:anywhere;white-space:pre-wrap;margin:0}
.rs-readout .rs-chips .rs-chip{border:1px solid #cfdbd2}
.rs-readout .rs-chips .rs-chip summary{padding:4px 8px;font:500 12px/1.45 var(--sans,sans-serif)}
.rs-readout .rs-chips .rs-chip[open]{flex-basis:100%}
.rs-readout .rs-chips .rs-chip pre{margin:1px 7px 6px;max-height:224px;overflow:auto}
.rs-refs{display:grid;grid-template-columns:max-content minmax(0,1fr);column-gap:8px;row-gap:5px;margin:12px 0;color:#3e544d;font-size:12px}
.rs-refs dt{font-weight:600}.rs-refs dd{margin:0}
.rs-readout details{border-top:1px solid #d4dcd4;font-size:13px}
.rs-readout summary{cursor:pointer;padding:9px 0;color:#175749;font-weight:600}
.rs-readout pre{margin:0 0 12px;padding:10px;border:1px solid #d6ded7;border-radius:5px;background:#fff;font:11px/1.55 var(--mono,monospace);white-space:pre-wrap;overflow-wrap:anywhere}
@media(max-width:730px){
html:not(.webgl-ready) .app:has(#still-replay:checked){display:block;height:auto}
html:not(.webgl-ready) .stage:has(#still-replay:checked){height:auto;min-height:0}
html:not(.webgl-ready) #viewport:has(#still-replay:checked){height:auto;overflow:visible;flex:none}
html:not(.webgl-ready) .fallback:has(#still-replay:checked){position:relative;inset:auto;overflow:visible;padding-bottom:20px}
.rs-frame{grid-template-columns:1fr;gap:10px;margin-top:10px}
.rs-scene img{max-height:min(88vw,370px)}
.rs-controls label{font-size:12px;padding:6px 8px}
.rs-question{font-size:20px;margin:10px 0 6px}.rs-readout{padding:0 3px}
}
"""


def html(value):
    return escape(str(value), quote=True)


def pretty(value):
    return html(json.dumps(value, ensure_ascii=False, indent=2))


def load_traces():
    program = """
const fs = require('fs'), vm = require('vm');
const ctx = {window:{}};
vm.runInNewContext(fs.readFileSync(process.argv[1], 'utf8'), ctx);
process.stdout.write(JSON.stringify(ctx.window.COMPANY_TRACES));
"""
    return json.loads(subprocess.check_output(['node', '-e', program, str(BASE / 'replay-data.js')], text=True))


def photo(route_id, number, draft):
    f = FRAMES / f'{route_id}-{number}.jpg'
    if f.exists():
        return 'data:image/jpeg;base64,' + base64.b64encode(f.read_bytes()).decode('ascii')
    if draft:
        # A silent bootstrap pixel allows the WebGL staging bundle to render the real views.
        return 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw=='
    raise FileNotFoundError(f)


def names(ids):
    return ', '.join(SOURCE_NAMES.get(i, i) for i in ids)


def frame(route, call, draft):
    rid = route['id']
    n = call['call']
    inputs = ''.join(
        f'<details class="rs-chip" data-role="{html(m["role"])}"><summary>{html(m["label"])}</summary><pre>{html(m["text"])}</pre></details>'
        for m in call['input']
    )
    direct = names(call.get('evidenceSourceIds', []))
    referenced = names(call.get('referencedSourceIds', []))
    cited = names(call.get('citationSourceIds', []))
    refs = f'<dt>In this request</dt><dd>{html(direct) if direct else "No retrieved evidence"}</dd>'
    if referenced:
        refs += f'<dt>Referenced only</dt><dd>{html(referenced)}</dd>'
    refs += '<dt>Response citations</dt><dd>' + (html(cited) if cited else 'None in supplied response') + '</dd>'
    event = next((e for e in route.get('hostEvents', []) if e['afterCall'] == n), None)
    host = (f'<details><summary>Host retrieval between calls</summary><pre>{html(event["name"])}\n{pretty(event["result"])}</pre></details>' if event else '')
    output = call['output']
    caption = f'{route["label"]} · Call {n} of {len(route["calls"])}'
    return f"""
<section class="rs-frame" id="rs-frame-{rid}-{n}" data-route="{rid}" data-call="{n}" aria-label="{html(caption)}">
 <figure class="rs-scene"><img loading="eager" alt="3D replay of {html(route['label'])}, call {n}" src="{photo(rid,n,draft)}"><figcaption>{html(caption)}</figcaption></figure>
 <div class="rs-readout"><h3>{html(call.get('kind') or output['label'])}</h3>
 <h4>Sent to the model</h4><div class="rs-chips">{inputs}</div><dl class="rs-refs">{refs}</dl>
 <h4>Returned by the model</h4><p class="rs-output">{html(output['text'])}</p>
 <details><summary>Exact request JSON</summary><pre data-payload="request">{pretty(call['request'])}</pre></details>
 <details><summary>Exact response JSON</summary><pre data-payload="response">{pretty(call['response'])}</pre></details>{host}
 </div>
</section>"""


def controls(options, name, label, default_index=0):
    html_inputs, html_labels, css = [], [], []
    for i,(id_, text, panel) in enumerate(options):
        checked = ' checked' if i == default_index else ''
        html_inputs.append(f'<input class="rs-control" type="radio" id="{id_}" name="{name}" aria-label="{html(text)}"{checked}>')
        html_labels.append(f'<label for="{id_}">{html(text)}</label>')
        css.append(f'#{id_}:checked~#{panel}{{display:{"grid" if "frame" in panel else "block"}}}')
        css.append(f'#{id_}:checked~.rs-controls label[for="{id_}"]{{background:#d8ece0;color:#124d3c;border-color:#9bc8af;font-weight:650}}')
        css.append(f'#{id_}:focus-visible~.rs-controls label[for="{id_}"]{{outline:2px solid #00786d;outline-offset:2px}}')
    return ''.join(html_inputs) + f'<div class="rs-controls" role="group" aria-label="{html(label)}"><span class="rs-control-label">{html(label)}</span>' + ''.join(html_labels) + '</div>', ''.join(css)


def build(draft):
    routes = load_traces()
    assert [r['id'] for r in routes] == ['row','summary','metric']
    sections, rules = [], []
    route_controls, css = controls([(f'rs-{r["id"]}', r['label'], f'rs-route-{r["id"]}') for r in routes], 'rs-route', 'Synthetic example')
    rules.append(css)
    for route in routes:
        rid = route['id']
        assert [call['call'] for call in route['calls']] == [1,2]
        call_controls, css = controls([(f'rs-{rid}-{c["call"]}', f'Call {c["call"]}', f'rs-frame-{rid}-{c["call"]}') for c in route['calls']], f'rs-call-{rid}', 'Model call', default_index=1)
        rules.append(css)
        frames = ''.join(frame(route,c,draft) for c in route['calls'])
        sections.append(f'<section class="rs-route" id="rs-route-{rid}"><h3 class="rs-question">{html(route["question"])}</h3>{call_controls}{frames}</section>')
    return '<style>'+STYLES+''.join(rules)+'</style><section class="rs-player" aria-label="Language model call replay">'+route_controls+''.join(sections)+'</section>'


if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('--draft',action='store_true')
    args=parser.parse_args()
    print(build(args.draft))
