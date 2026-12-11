from pathlib import Path
import subprocess
import sys
import argparse
import base64
import re

base = Path(__file__).resolve().parent
root = base.parent
parser = argparse.ArgumentParser()
parser.add_argument('--draft', type=Path, help='Temporary viewer for rendering new posters')
args = parser.parse_args()
html = (base / 'template.html').read_text()
for view in ('overview', 'evidence', 'semantic', 'context-outcome', 'context-metric'):
    image_path = base / 'posters' / (view + '.jpg')
    if args.draft and not image_path.exists():
        image_path = base / 'posters' / 'overview.jpg'
    image_bytes = image_path.read_bytes()
    html = html.replace('@@' + view.upper() + '@@',
                        'data:image/jpeg;base64,' + base64.b64encode(image_bytes).decode())
for token, generator in (('REPLAY_STATIC','replay-static.py'),('ACCESS_STATIC','access-static.py')):
    cmd = [sys.executable, str(base/generator)]
    if args.draft:
        cmd.append('--draft')
    html = html.replace('@@'+token+'@@',subprocess.check_output(cmd,text=True))
for token, path in {'ACCESS_CSS':'access-ui.css','ACCESS_CONTROLS':'access-controls.html','ACCESS_INSPECTOR':'access-ui.html'}.items():
    html=html.replace('@@'+token+'@@',(base/path).read_text())
for key,name in {'ACCESS_DATA':'access-data.js','ACCESS_SCENE':'access-scene.js','ACCESS_UI':'access-ui.js','REPLAY_DATA':'replay-data.js','REPLAY_IMPORT':'replay-import.js','REPLAY_SCENE':'replay-scene.js','REPLAY_LAYER':'replay-layer.js','REPLAY_UI':'replay-ui.js','THREE':'vendor/three.min.js','ORBIT':'vendor/OrbitControls.js','MATERIAL':'material.js','SCENE':'scene.js','DETAIL':'details.js','APP':'app.js'}.items():
    raw = (base / name).read_text()
    if key=='THREE':
        raw = '/*\n' + (base/'vendor/THREE-LICENSE.txt').read_text() + '\n*/\n' + raw
    html=html.replace('@@'+key+'@@',re.sub(r'</script',r'<\\/script',raw,flags=re.I))
assert '@@' not in html
out=args.draft or root/'deliverables'/'access'/'claim-trace-3d.html'
out.parent.mkdir(exist_ok=True,parents=True)
out.write_text(html)
print(out, out.stat().st_size)
