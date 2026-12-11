"""Render the same camera for each offline comparison frame from the staged live model."""
from pathlib import Path
from io import BytesIO
import argparse
import base64
import hashlib
import os

import numpy as np
from PIL import Image
from playwright.sync_api import sync_playwright

DIR = Path(__file__).resolve().parent
PROFILES = ['member', 'nonmember']
PHASES = ['ask', 'access', 'answer']


def render(staged, chrome):
    frames = {}
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=str(chrome) if chrome else None, args=[
            '--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'
        ])
        page = browser.new_page(viewport={'width': 1500, 'height': 1000}, device_scale_factor=1.7,
                                offline=True, reduced_motion='reduce')
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.goto(staged.resolve().as_uri())
        page.wait_for_selector('.webgl-ready')
        page.click('button[data-view="access"]')
        # Leave the live inspector and controls intact, sizing only the canvas to a common viewport.
        page.add_style_tag(content='#viewport{position:fixed;inset:0;width:100vw;height:100vh;z-index:99999;pointer-events:none} #viewport canvas{width:100%;height:100%}')
        page.wait_for_timeout(350)
        for profile in PROFILES:
            page.locator(f'button[data-access-profile="{profile}"]').evaluate('button=>button.click()')
            for phase in PHASES:
                page.locator(f'button[data-access-phase="{phase}"]').evaluate('button=>button.click()')
                page.wait_for_timeout(550)
                data = page.locator('canvas:visible').evaluate("canvas=>canvas.toDataURL('image/png')")
                pixels = base64.b64decode(data.split(',', 1)[1])
                frames[profile, phase] = Image.open(BytesIO(pixels)).convert('RGBA')
        assert not errors, errors
        browser.close()
    return frames


def write(frames, out):
    out.mkdir(exist_ok=True, parents=True)
    boxes = [img.getchannel('A').point(lambda a: 255 if a > 115 else 0).getbbox() for img in frames.values()]
    if not all(boxes):
        raise RuntimeError('One or more 3D frames are empty.')
    width, height = next(iter(frames.values())).size
    l, t = min(b[0] for b in boxes), min(b[1] for b in boxes)
    r, b = max(b[2] for b in boxes), max(b[3] for b in boxes)
    collision = l <= 1 or t <= 1 or r >= width - 1 or b >= height - 1
    if collision:
        print('Opaque geometry reaches source frame boundary; inspect crop and camera.', flush=True)
    pad = round(max(r-l, b-t)*.027)
    crop = max(l-pad, 0), max(t-pad, 0), min(r+pad, width), min(b+pad, height)
    print('Source size', (width, height), 'occupied bounds', (l,t,r,b), 'output crop', crop, flush=True)
    digests = {}
    for (profile, phase), scene in frames.items():
        cropped = scene.crop(crop)
        flat = Image.new('RGB', cropped.size, '#f7f7f1')
        flat.paste(cropped, mask=cropped.getchannel('A'))
        flat.thumbnail((1600, 1280), Image.Resampling.LANCZOS)
        data = np.array(flat, dtype=np.int16)
        colored = int(((data.max(-1)-data.min(-1)>35) & (data.mean(-1)<200)).sum())
        if colored < 400:
            raise RuntimeError(f'No visible colored geometry in {profile} {phase}')
        path = out / f'{profile}-{phase}.jpg'
        flat.save(path, quality=91, subsampling=0, optimize=True)
        digests[profile,phase] = hashlib.sha256(flat.tobytes()).hexdigest()[:12]
        print(path.name, flat.size, path.stat().st_size, digests[profile,phase], flush=True)
    if digests['member','access'] == digests['nonmember','access'] or digests['member','answer'] == digests['nonmember','answer']:
        raise RuntimeError('The two access pathways render identically.')


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('staged', type=Path)
    parser.add_argument('--out', type=Path, default=DIR/'access-frames')
    parser.add_argument('--chrome', type=Path, default=os.environ.get('CHROMIUM_PATH'))
    args = parser.parse_args()
    write(render(args.staged, args.chrome), args.out)
