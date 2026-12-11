"""Generate the profile switch and step-by-step replay for offline HTML previews."""
from pathlib import Path
from html import escape
import argparse
import base64
import json
import subprocess

BASE = Path(__file__).resolve().parent
PROFILES = {'member': 'Team member', 'nonmember': 'Nonmember'}
PHASES = {'ask': 'Ask', 'access': 'Check access', 'answer': 'Claude receives'}
SOURCES = {'kb': 'Supplier Quality case file', 'ticket': 'Jira ticket', 'result': 'BigQuery inspection row'}
STYLE = """
.sa-player{display:none;color:var(--ink,#173e36);line-height:1.45;min-width:0}
#still-access:checked~.sa-player{display:block}
#still-access:checked~.view-options label[for="still-access"]{background:#deebe4;color:#184c43;border-color:#c4d8cd;font-weight:650}
#still-access:focus-visible~.view-options label[for="still-access"]{outline:2px solid #00786d}
.fallback:has(#still-access:checked){overflow-y:auto;overscroll-behavior:contain}
html:not(.webgl-ready) .app:has(#still-access:checked){grid-template-columns:minmax(0,1fr)}
html:not(.webgl-ready) .app:has(#still-access:checked) .inspector,
html:not(.webgl-ready) .app:has(#still-access:checked) .toolbar{display:none}
.sa-heading{margin:5px 0;font-size:clamp(19px,2vw,28px);line-height:1.2;letter-spacing:-.035em}
.sa-controls{display:flex;flex-wrap:wrap;align-items:center;gap:5px;margin:7px 0}
.sa-controls .sa-name,.sa-player .sa-label{color:#51665e;font:600 10px/1.3 var(--mono,monospace);letter-spacing:.06em;text-transform:uppercase}
.sa-controls .sa-name{margin-right:3px}
.sa-controls label{font:500 13px/1.25 var(--sans,sans-serif);color:#3e5750;border:1px solid #c8d4ca;border-radius:5px;background:#fcfcf8;padding:7px 11px;cursor:pointer}
.sa-player .sa-control{position:absolute;width:1px;height:1px;clip-path:inset(50%);overflow:hidden;white-space:nowrap}
.sa-frame{display:none;grid-template-columns:minmax(0,1.18fr) minmax(290px,.82fr);align-items:start;gap:clamp(12px,2.5vw,32px);margin:12px auto 0;width:100%;max-width:1500px}
.sa-scene{margin:0;border:1px solid #d3ded5;border-radius:8px;background:#f7f7f1;overflow:hidden;min-width:0}
.sa-scene img{width:100%;height:auto;max-height:min(63vh,650px);display:block;object-fit:contain}
.sa-scene figcaption{border-top:1px solid #dbe1d9;padding:7px 11px;font-size:12px;line-height:1.4;color:#536960}
.sa-panel{min-width:0}
.sa-panel h3{margin:0 0 6px;font-size:clamp(18px,1.5vw,23px);line-height:1.2;color:#173e36;letter-spacing:-.02em}
.sa-panel h4{margin:12px 0 4px}
.sa-panel p{margin:5px 0;font-size:13px;color:#324d43}
.sa-panel dl{margin:8px 0 12px;display:grid;grid-template-columns:fit-content(45%) minmax(0,1fr);row-gap:4px;column-gap:12px;font-size:12px}
.sa-panel dt{font-weight:600;color:#426056}
.sa-panel dd{margin:0;overflow-wrap:anywhere}
.sa-panel .sa-summary{background:#edf5ed;border-left:3px solid #499371;padding:8px 11px;white-space:pre-wrap;overflow-wrap:anywhere}
.sa-panel .sa-output{background:#fff2df;border-left:3px solid #c18a36;padding:8px 11px;white-space:pre-wrap;overflow-wrap:anywhere}
.sa-panel details,.sa-status{border-top:1px solid #d4dcd4;font-size:12px}
.sa-panel summary,.sa-status summary{padding:8px 0;color:#245f50;cursor:pointer;font-weight:600}
.sa-panel pre{margin:0 0 9px;padding:8px 10px;max-height:300px;overflow:auto;background:#fff;border:1px solid #d7ded7;border-radius:5px;white-space:pre-wrap;overflow-wrap:anywhere;font:11px/1.45 var(--mono,monospace)}
.sa-chips{display:flex;align-items:start;flex-wrap:wrap;gap:4px}
.sa-chips details{padding:0;border:1px solid #d1ded4;border-radius:4px;background:#eff5ef}
.sa-chips summary{padding:3px 7px;font-weight:500}
.sa-chips details[open]{flex-basis:100%}.sa-chips pre{margin:1px 5px 5px}
.sa-status{margin:14px 0 8px}
.sa-status ul{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:6px 17px;padding:0;list-style:none;margin:0 0 7px}
.sa-status li{display:flex;align-items:baseline;gap:6px;font-size:12px}
.sa-badge{display:inline-block;padding:2px 5px;border-radius:4px;background:#f0f2ec;color:#53665a;white-space:nowrap;font:600 10px/1.3 var(--mono,monospace)}
.sa-badge[data-status="live"]{background:#ddeddf;color:#21573d}
.sa-badge[data-status="proposed"]{background:#eee7f6;color:#65468a}
.sa-player .sa-legend{margin:3px 0 7px;color:#51645c;font-size:12px}
.sa-legend .sa-badge{margin-right:4px}
@media(max-width:730px){
html:not(.webgl-ready) .app:has(#still-access:checked){display:block;height:auto}
html:not(.webgl-ready) .stage:has(#still-access:checked){height:auto;min-height:0}
html:not(.webgl-ready) #viewport:has(#still-access:checked){height:auto;overflow:visible;flex:none}
html:not(.webgl-ready) .fallback:has(#still-access:checked){position:relative;inset:auto;overflow:visible;padding-bottom:18px}
.sa-frame{grid-template-columns:1fr;gap:10px}.sa-scene img{max-height:min(92vw,390px)}
.sa-controls label{padding:6px 8px;font-size:12px}.sa-heading{font-size:20px}.sa-panel{padding:0 3px}
}
"""


def esc(value):
    return escape(str(value), quote=True)


def pretty(value):
    return esc(json.dumps(value, ensure_ascii=False, indent=2))


def fixture():
    program = """
const fs=require('fs'), vm=require('vm'), sandbox={window:{}};
for(const path of process.argv.slice(1)) vm.runInNewContext(fs.readFileSync(path,'utf8'),sandbox);
process.stdout.write(JSON.stringify(sandbox.window.COMPANY_ACCESS));
"""
    files = [str(BASE / name) for name in ('replay-data.js', 'access-data.js')]
    return json.loads(subprocess.check_output(['node', '-e', program, *files], text=True))


def picture(profile, phase, draft):
    img = BASE / 'access-frames' / f'{profile}-{phase}.jpg'
    if draft and not img.exists():
        return 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw=='
    return 'data:image/jpeg;base64,' + base64.b64encode(img.read_bytes()).decode('ascii')


def json_detail(title, data, tag):
    return f'<details><summary>{esc(title)}</summary><pre data-payload="{esc(tag)}">{pretty(data)}</pre></details>'


def readouts(rows):
    return '<dl>' + ''.join(f'<dt>{esc(title)}</dt><dd>{esc(value)}</dd>' for title, value in rows) + '</dl>'


def source_names(ids):
    return ', '.join(SOURCES.get(source, source) for source in ids)


def chips(frame):
    return '<div class="sa-chips">' + ''.join(
        f'<details data-role="{esc(item["role"])}"><summary>{esc(item["label"])}</summary>'
        f'<pre>{esc(item["text"])}</pre></details>' for item in frame['input']
    ) + '</div>'


def mode_inputs(prefix, options, default, label):
    inputs, labels, style = [], [], []
    for value, name in options.items():
        id_ = f'sa-{prefix}-{value}'
        selected = ' checked' if value == default else ''
        group = 'sa-profile' if prefix == 'who' else 'sa-phase'
        inputs.append(f'<input class="sa-control" type="radio" id="{id_}" name="{group}" aria-label="{esc(name)}"{selected}>')
        labels.append(f'<label for="{id_}">{esc(name)}</label>')
        style.append(f'#{id_}:checked~.sa-controls label[for="{id_}"]'+'{background:#d8ece0;color:#124d3c;border-color:#99c4ad;font-weight:650}')
        style.append(f'#{id_}:focus-visible~.sa-controls label[for="{id_}"]'+'{outline:2px solid #00786d;outline-offset:2px}')
    legend = f'<div class="sa-controls" role="group" aria-label="{esc(label)}"><span class="sa-name">{esc(label)}</span>{"".join(labels)}</div>'
    return ''.join(inputs), legend, ''.join(style)


def model_panel(trace, frame, phase):
    answering = phase == 'answer'
    title = 'Call 2 · Claude receives evidence' if answering else 'Call 1 · Claude requests a lookup'
    rows = [('Source content', source_names(frame['evidenceSourceIds']) or 'No company record in this request')]
    if answering:
        rows.insert(0, ('Supplier Quality space', trace['access']['teamSpace']))
    refs = source_names(frame['referencedSourceIds'])
    if refs:
        rows.append(('Referenced only', refs))
    rows.append(('Response citations', source_names(frame['citationSourceIds']) or 'None in the example response'))
    output = frame['output']['text']
    if not answering:
        uses = [item['name'] for item in frame['response']['content'] if item.get('type') == 'tool_use']
        output = ', '.join(uses) or output
    returned = ''
    if answering:
        record = next(item for item in frame['input'] if item['role'] == 'user_tool_result')
        returned = '<h4 class="sa-label">Returned tool result</h4><pre data-preview="tool_result">' + pretty(json.loads(record['text'])) + '</pre>'
    return (
        f'<h3>{title}</h3>{readouts(rows)}<h4 class="sa-label">Sent to Claude</h4>{chips(frame)}{returned}'
        f'<h4 class="sa-label">{"Answer" if answering else "Tool requested"}</h4><p class="sa-output">{esc(output)}</p>'
        + json_detail('Exact request JSON', frame['request'], 'request')
        + json_detail('Exact response JSON', frame['response'], 'response')
    )


def host_panel(trace):
    access = trace['access']
    rows = [(step['label'], step['value']) for step in access['steps'] if step['id'] != 'delivered']
    event = trace['hostEvents'][0]
    material = source_names([access['selected']])
    rows.insert(3, ('BigQuery access', 'Independent grant for either person'))
    return (
        '<h3>Between calls · Context MCP checks access</h3><p>The host evaluates membership, scope and source access under the asking identity.</p>'
        + readouts(rows) + f'<h4 class="sa-label">Selected for call 2</h4><p class="sa-summary">{esc(material)}</p>'
        + json_detail('Host event JSON', event, 'host') 
    )


def board(statuses):
    items = []
    for item in statuses:
        title, status = item['label'], item['status']
        items.append(f'<li><span class="sa-badge" data-status="{esc(status.lower())}">{esc(status)}</span><span><b>{esc(title)}</b><br>{esc(item["detail"])}</span></li>')
    return ('<details class="sa-status"><summary>Architecture status and scenario assumptions</summary>'
            '<ul>' + ''.join(items) + '</ul></details>')


def build(draft):
    data = fixture()
    p_inputs, p_labels, p_style = mode_inputs('who', PROFILES, 'member', 'Supplier Quality')
    s_inputs, s_labels, s_style = mode_inputs('phase', PHASES, 'answer', 'Step')
    panels, all_styles = [], [STYLE, p_style, s_style]
    for profile, person in PROFILES.items():
        trace = data['profiles'][profile]
        assert trace['question'] == data['question']
        for phase in PHASES:
            if phase == 'access':
                panel = host_panel(trace)
            else:
                frame = trace['calls'][0 if phase == 'ask' else 1]
                panel = model_panel(trace, frame, phase)
            id_ = f'sa-frame-{profile}-{phase}'
            all_styles.append(f'#sa-who-{profile}:checked~#sa-phase-{phase}:checked~#{id_}'+'{display:grid}')
            name = f'{person} · {PHASES[phase]}'
            panels.append(f'<section class="sa-frame" id="{id_}" data-profile="{profile}" data-phase="{phase}" aria-label="{esc(name)}">'
                          f'<figure class="sa-scene"><img alt="3D access path for {esc(name)}" src="{picture(profile,phase,draft)}">'
                          f'<figcaption>{esc(name)} · Illustrative run</figcaption></figure><div class="sa-panel">{panel}</div></section>')
    key = ('<p class="sa-legend"><span class="sa-badge" data-status="live">Live</span>Entra group and access filter · '
           '<span class="sa-badge" data-status="proposed">Proposed</span>Team space and source check · <span class="sa-badge">Example</span>Both people hold an independent BigQuery grant</p>')
    return ('<style>' + ''.join(all_styles) + '</style><section class="sa-player" aria-label="Compare access">'
            + p_inputs + s_inputs + '<h2 class="sa-heading">' + esc(data['question']) + '</h2>'
            + p_labels + s_labels + key + ''.join(panels) + board(data['statuses']) + '</section>')


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--draft', action='store_true')
    print(build(parser.parse_args().draft))
