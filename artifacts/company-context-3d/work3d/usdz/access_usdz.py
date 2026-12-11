from pathlib import Path
import json
import os
import struct
import zipfile
import hashlib
from collections import Counter
from io import BytesIO
from PIL import Image
import numpy as np
from pxr import Usd, UsdGeom, UsdShade, UsdUtils, UsdValidation, Sdf, Gf, Vt, Tf

folder = Path(__file__).resolve().parent
import argparse
parser=argparse.ArgumentParser()
parser.add_argument('glb',type=Path)
parser.add_argument('build',type=Path)
args=parser.parse_args()
build=args.build.resolve()
(build/'textures').mkdir(parents=True,exist_ok=True)
out=args.glb.resolve().with_suffix('.usdz')
file=args.glb.read_bytes()
u32 = lambda loc: int.from_bytes(file[loc:loc+4],'little')
json_end = 20 + u32(12)
doc = json.loads(file[20:json_end])
bin_start = json_end + 8

def rawview(idx):
    view = doc['bufferViews'][idx]
    start = bin_start + view.get('byteOffset',0)
    return file[start:start+view['byteLength']]

def array(idx):
    a = doc['accessors'][idx]
    v = doc['bufferViews'][a['bufferView']]
    fmt = {5126:'<f4',5123:'<u2',5125:'<u4'}[a['componentType']]
    components = {'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}[a['type']]
    assert v.get('byteStride',np.dtype(fmt).itemsize*components)==np.dtype(fmt).itemsize*components
    return np.frombuffer(rawview(a['bufferView']),dtype=fmt,count=a['count']*components,offset=a.get('byteOffset',0)).reshape(-1,components)

# Keep the exact embedded label images, including their full original resolution.
image_paths=[]
for i,image in enumerate(doc['images']):
    assert image['mimeType']=='image/png'
    png=rawview(image['bufferView'])
    f=build/'textures'/f'label_{i:02d}.png'
    f.write_bytes(png)
    im=Image.open(BytesIO(png))
    im.verify()
    image_paths.append(f.relative_to(build).as_posix())

stage = Usd.Stage.CreateNew(str(build/'scene.usdc'))
root = UsdGeom.Xform.Define(stage,'/ClaimTrace')
root.GetPrim().SetKind('component')
root.GetPrim().SetDisplayName(doc['scenes'][doc['scene']]['name'])
root.GetPrim().SetDocumentation('Illustrative company context and semantic layer access comparison. This snapshot shows the evidence sent in call 2 and the separate model response.')
stage.SetDefaultPrim(root.GetPrim())
UsdGeom.SetStageUpAxis(stage, UsdGeom.Tokens.y)
UsdGeom.SetStageMetersPerUnit(stage, 0.05)
UsdGeom.Scope.Define(stage, '/ClaimTrace/Materials')

materials = []
for i, mat in enumerate(doc['materials']):
    p = mat['pbrMetallicRoughness']
    base = f'/ClaimTrace/Materials/Material_{i:02d}'
    material=UsdShade.Material.Define(stage,base)
    surface=UsdShade.Shader.Define(stage,base+'/PBR')
    surface.CreateIdAttr('UsdPreviewSurface')
    surface.CreateInput('roughness',Sdf.ValueTypeNames.Float).Set(p.get('roughnessFactor',1.))
    surface.CreateInput('metallic',Sdf.ValueTypeNames.Float).Set(p.get('metallicFactor',1.))
    surf_output=surface.CreateOutput('surface',Sdf.ValueTypeNames.Token)
    material.CreateSurfaceOutput().ConnectToSource(surf_output)
    diffuse=surface.CreateInput('diffuseColor',Sdf.ValueTypeNames.Color3f)
    color=p.get('baseColorFactor',[1,1,1,1])
    diffuse.Set(Gf.Vec3f(*color[:3]))
    if mat.get('emissiveFactor') and any(mat['emissiveFactor']):
        surface.CreateInput('emissiveColor',Sdf.ValueTypeNames.Color3f).Set(Gf.Vec3f(*mat['emissiveFactor']))
    opacity = None
    if mat.get('alphaMode','OPAQUE') != 'OPAQUE':
        opacity=surface.CreateInput('opacity',Sdf.ValueTypeNames.Float)
        opacity.Set(float(color[3]))
        if mat['alphaMode']=='MASK':
            surface.CreateInput('opacityThreshold',Sdf.ValueTypeNames.Float).Set(float(mat.get('alphaCutoff',.5)))
    if 'baseColorTexture' in p:
        image=doc['textures'][p['baseColorTexture']['index']]['source']
        st=UsdShade.Shader.Define(stage,base+'/UV')
        st.CreateIdAttr('UsdPrimvarReader_float2')
        st.CreateInput('varname',Sdf.ValueTypeNames.String).Set('st')
        uv=st.CreateOutput('result',Sdf.ValueTypeNames.Float2)
        sampler=UsdShade.Shader.Define(stage,base+'/Label')
        sampler.CreateIdAttr('UsdUVTexture')
        sampler.CreateInput('file',Sdf.ValueTypeNames.Asset).Set(Sdf.AssetPath(image_paths[image]))
        sampler.CreateInput('sourceColorSpace',Sdf.ValueTypeNames.Token).Set('sRGB')
        sampler.CreateInput('st',Sdf.ValueTypeNames.Float2).ConnectToSource(uv)
        if opacity is not None or list(color[:3])!=[1,1,1]:
            sampler.CreateInput('scale',Sdf.ValueTypeNames.Float4).Set(Gf.Vec4f(*color))
        sampler.CreateInput('wrapS',Sdf.ValueTypeNames.Token).Set('clamp')
        sampler.CreateInput('wrapT',Sdf.ValueTypeNames.Token).Set('clamp')
        rgb=sampler.CreateOutput('rgb',Sdf.ValueTypeNames.Float3)
        # Quick Look reads the standard surface diffuse connection for printed faces.
        diffuse.ConnectToSource(rgb)
        if opacity is not None:
            opacity.ConnectToSource(sampler.CreateOutput('a',Sdf.ValueTypeNames.Float))
    materials.append(material)

names_by_parent={}
def add_node(idx,parent):
    n=doc['nodes'][idx]
    name=n.get('name',f'Group_{idx:03d}')
    safe = Tf.MakeValidIdentifier(name)
    used=names_by_parent.setdefault(parent,set())
    nick=safe if safe not in used else safe+'_'+str(idx)
    used.add(nick)
    path=parent+'/'+nick
    mesh_data=doc['meshes'][n['mesh']] if 'mesh' in n else None
    if mesh_data:
        assert len(mesh_data['primitives'])==1
        p=mesh_data['primitives'][0]
        assert p['mode']==4
        geom=UsdGeom.Mesh.Define(stage,path)
        attrs=p['attributes']
        pos=array(attrs['POSITION'])
        indices=array(p['indices']).reshape(-1) if 'indices' in p else np.arange(len(pos))
        assert len(indices)%3==0
        geom.CreatePointsAttr(Vt.Vec3fArray.FromNumpy(np.ascontiguousarray(pos)))
        geom.CreateFaceVertexIndicesAttr(Vt.IntArray.FromNumpy(indices.astype('int32')))
        geom.CreateFaceVertexCountsAttr(Vt.IntArray.FromNumpy(np.full(len(indices)//3,3,dtype='int32')))
        geom.CreateExtentAttr([Gf.Vec3f(*map(float,pos.min(axis=0))),Gf.Vec3f(*map(float,pos.max(axis=0)))])
        geom.CreateSubdivisionSchemeAttr('none')
        geom.CreateDoubleSidedAttr(doc['materials'][p['material']].get('doubleSided',False))
        if 'NORMAL' in attrs:
            norm=array(attrs['NORMAL'])
            geom.CreateNormalsAttr(Vt.Vec3fArray.FromNumpy(np.ascontiguousarray(norm)))
            geom.SetNormalsInterpolation(UsdGeom.Tokens.vertex)
        if 'TEXCOORD_0' in attrs:
            uv=array(attrs['TEXCOORD_0']).copy()
            uv[:,1]=1.-uv[:,1] # USD and glTF image origins are opposite.
            UsdGeom.PrimvarsAPI(geom).CreatePrimvar('st',Sdf.ValueTypeNames.TexCoord2fArray,UsdGeom.Tokens.vertex).Set(Vt.Vec2fArray.FromNumpy(uv))
        UsdShade.MaterialBindingAPI.Apply(geom.GetPrim()).Bind(materials[p['material']])
        obj=geom
    elif 'camera' in n:
        obj=UsdGeom.Camera.Define(stage,path)
        cam=doc['cameras'][n['camera']]
        desc=cam[cam['type']]
        obj.CreateProjectionAttr(cam['type'])
        if cam['type']=='orthographic':
            # USD aperture is measured in tenths of a scene unit.
            obj.CreateHorizontalApertureAttr(20*desc['xmag'])
            obj.CreateVerticalApertureAttr(20*desc['ymag'])
        else:
            obj.CreateHorizontalApertureAttr(36)
            obj.CreateVerticalApertureAttr(36/desc['aspectRatio'])
            obj.CreateFocalLengthAttr(float(36/desc['aspectRatio']/(2*np.tan(desc['yfov']/2))))
        obj.CreateClippingRangeAttr(Gf.Vec2f(desc['znear'],desc['zfar']))
    else:
        obj=UsdGeom.Xform.Define(stage,path)
    prim=obj.GetPrim()
    prim.SetDisplayName(name)
    extras=n.get('extras',{})
    if extras.get('id'):
        prim.SetCustomDataByKey('traceId',extras['id'])
    for k in ('accessNode','status','observation'):
        if k in extras:
            prim.SetCustomDataByKey(k,str(extras[k]))
    for k in ('syntheticReplay','accessDecisions'):
        if k in extras:
            prim.SetCustomDataByKey(k,json.dumps(extras[k],ensure_ascii=False))
    if extras.get('description'):
        prim.SetDocumentation(extras['description'])
    if 'matrix' in n:
        obj.AddTransformOp().Set(Gf.Matrix4d(*n['matrix']))
    for child in n.get('children',[]):
        add_node(child,path)

for idx in doc['scenes'][doc['scene']]['nodes']:
    add_node(idx,'/ClaimTrace')
stage.GetRootLayer().Save()
assert UsdUtils.CreateNewARKitUsdzPackage(Sdf.AssetPath(str(build/'scene.usdc')),str(out))
print('Packed',out.stat().st_size, str(out))
check=Usd.Stage.Open(str(out))
assert check and check.GetDefaultPrim().GetName()=='ClaimTrace'
prims=list(check.Traverse())
meshprims=[p for p in prims if p.IsA(UsdGeom.Mesh)]
mesh_count=sum('mesh' in n for n in doc['nodes'])
assert len(meshprims)==mesh_count
faces=sum(len(UsdGeom.Mesh(p).GetFaceVertexCountsAttr().Get()) for p in meshprims)
expected=sum((doc['accessors'][m['indices']]['count'] if 'indices' in m else doc['accessors'][m['attributes']['POSITION']]['count'])//3 for n in doc['nodes'] if 'mesh' in n for m in doc['meshes'][n['mesh']]['primitives'])
assert faces==expected
assert {p.GetCustomDataByKey('traceId') for p in prims if p.HasCustomDataKey('traceId')}=={n['extras']['id'] for n in doc['nodes'] if 'id' in n.get('extras',{})}
assets=[a.Get() for p in prims for a in p.GetAttributes() if a.GetTypeName()==Sdf.ValueTypeNames.Asset and a.HasAuthoredValue()]
assert len({t.resolvedPath for t in assets})==len(image_paths) and all(t.resolvedPath for t in assets)
with out.open('rb') as stream, zipfile.ZipFile(out) as z:
    assert z.infolist()[0].filename.endswith('.usdc') and z.testzip() is None
    assert len(z.infolist())==len(image_paths)+1
    assert all(i.compress_type==zipfile.ZIP_STORED for i in z.infolist())
    for item in z.infolist():
        stream.seek(item.header_offset+26)
        name_len,extra_len=struct.unpack('<HH',stream.read(4))
        assert (item.header_offset+30+name_len+extra_len)%64==0
    zipped={hashlib.sha256(z.read(i)).digest() for i in z.namelist() if i.endswith('.png')}
    assert zipped=={hashlib.sha256((build/im).read_bytes()).digest() for im in image_paths}
valid=UsdValidation.ValidationContext(UsdValidation.ValidationRegistry().GetOrLoadAllValidators()).Validate(check)
for issue in valid:
    print('VALIDATION',issue.GetErrorAsString())
errs=[issue for issue in valid if issue.GetType()==UsdValidation.ValidationErrorType.Error]
assert not errs
print('Validated',len(meshprims),'meshes,',faces,'triangles,',len(assets),'original embedded label textures,',len(valid),'stage validation issues.')
