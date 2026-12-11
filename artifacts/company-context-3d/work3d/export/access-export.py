"""Generate and reload both synthetic access scenes with all geometry, labels and trace evidence embedded."""
from pathlib import Path
import base64
import functools
import threading
import json
import struct
import os
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from playwright.sync_api import sync_playwright

here=Path(__file__).resolve().parent
root=here.parents[1]
dest=root/'deliverables/access'
dest.mkdir(parents=True, exist_ok=True)

class Handler(SimpleHTTPRequestHandler):
    def log_message(self,*args):
        pass

server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Handler,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start()
url='http://127.0.0.1:'+str(server.server_address[1])
try:
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),
                                   args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        for profile,filename in [('member','claim-trace'),('nonmember','company-context-nonmember')]:
            page=browser.new_page(viewport={'width':1024,'height':660})
            errors=[]
            page.on('pageerror',lambda error:errors.append(str(error)))
            page.goto(url+'/work3d/export/access-runner.html')
            page.wait_for_function('typeof window.exportModel === "function"')
            page.evaluate('v => window.exportView = v', json.loads((here/'replay-hero.json').read_text()))
            result=page.evaluate('id => window.exportModel(id)',profile)
            data=base64.b64decode(result)
            assert struct.unpack('<4sII',data[:12])==(b'glTF',2,len(data))
            gltf=json.loads(data[20:20+struct.unpack_from('<I',data,12)[0]])
            assert all('bufferView' in img for img in gltf['images'])
            assert all('uri' not in buf for buf in gltf['buffers'])
            target=dest/(filename+'.glb')
            target.write_bytes(data)
            info=page.evaluate('url=>window.previewExport(url)','/'+target.relative_to(root).as_posix())
            assert info['cameras']==1
            preview_dir=os.environ.get('NATIVE_PREVIEW_DIR')
            if preview_dir:
                preview_path=Path(preview_dir)
                preview_path.mkdir(parents=True,exist_ok=True)
                page.screenshot(path=str(preview_path/('access-preview-'+profile+'.png')))
            assert not errors,errors
            print(profile,filename,len(data),{k:len(gltf[k]) for k in ('nodes','meshes','images','cameras')},info,flush=True)
            page.close()
        browser.close()
finally:
    server.shutdown()
