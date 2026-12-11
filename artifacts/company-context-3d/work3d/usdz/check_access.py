"""Validate the members' two synthetic native scene exports independently of the renderer."""
import json, struct
from pathlib import Path
from pxr import Usd, UsdGeom
import numpy as np

root=Path(__file__).resolve().parents[2]/'deliverables/access'
routes={}
for profile,stem,expected in [('member','claim-trace','kb'),('nonmember','company-context-nonmember','result')]:
    glb=(root/(stem+'.glb')).read_bytes()
    doc=json.loads(glb[20:20+struct.unpack_from('<I',glb,12)[0]])
    nodes=doc['nodes']
    names=[n.get('name','') for n in nodes]
    assert names.count('Call 2 – model input and output')==1
    assert names.count('Model output')==1
    assert [n for n in names if n.startswith('Payload supplied from ')]==['Payload supplied from '+expected]
    original=next(n['extras']['syntheticReplay'] for n in nodes if 'syntheticReplay' in n.get('extras',{}))
    access=next(n['extras']['accessDecisions'] for n in nodes if 'accessDecisions' in n.get('extras',{}))
    assert original['branch']=='access-'+profile and original['profile']==access['profile']==profile
    assert original['call']==2 and access['decision']['selected']==expected
    assert original['evidenceSourceIds']==[expected]
    expected_refs=['ticket','result'] if profile=='member' else []
    assert original['referencedSourceIds']==expected_refs
    assert access['source']=='synthetic example' and len(access['hostEvents'])==1
    observed=access['hostEvents'][0]
    assert observed['synthetic'] and observed['sourceIds']==[expected]
    assert observed['decisions']['warehouseRead']==(profile=='nonmember')
    assert observed['decisions']['teamSpace']==('Eligible' if profile=='member' else 'Excluded')
    statuses={s['id']:s['status'] for s in access['architectureStatus']}
    assert all(statuses[k]=='Live' for k in ('group','filter','mcp'))
    assert all(statuses[k]=='Proposed' for k in ('team','source-check'))
    assert statuses['warehouse']=='Example'
    blocks=original['request']['messages']
    tool=blocks[-1]['content'][-1]
    assert tool['tool_use_id']==observed['toolUseId'] and tool['type']=='tool_result'
    returned=json.loads(tool['content'])
    assert returned==observed['result']
    if profile=='nonmember':
        assert returned=={'lot_id':'A17','reinspection_id':'R42','result':'PASS'}
    else:
        assert returned['case_id']=='CASE-A17-R42' and len(returned['reference_ids'])==2
        assert 'result' not in returned
    reply=original['response']['content']
    assert reply==[{'type':'text','text':'Lot A17 passed reinspection R42.'}]
    routes[profile]=(blocks[:-1],original['request']['tools'],reply)
    input_indices=sorted(n['extras']['blockIndex'] for n in nodes if n.get('children') and isinstance(n.get('extras',{}).get('blockIndex'),int))
    assert input_indices==list(range(5))
    assert len(doc['cameras'])==1
    stage=Usd.Stage.Open(str(root/(stem+'.usdz')))
    assert stage.GetDefaultPrim().GetDisplayName()==doc['scenes'][doc['scene']]['name']
    prims=list(stage.Traverse())
    assert sum(p.GetDisplayName()=='Model output' for p in prims)==1
    assert sum(p.GetDisplayName()=='Payload supplied from '+expected for p in prims)==1
    for key,meta in [('syntheticReplay',original),('accessDecisions',access)]:
        assert [json.loads(p.GetCustomDataByKey(key)) for p in prims if p.HasCustomDataKey(key)]==[meta]
    transforms={}
    def visit(idx,parent):
        item=nodes[idx];local=np.array(item.get('matrix',np.eye(4).flatten())).reshape((4,4))
        world=local@parent
        if item.get('extras',{}).get('title'): transforms[item['extras']['id']]=world
        if 'camera' in item:transforms['camera']=world
        for child in item.get('children',[]):visit(child,world)
    for i in doc['scenes'][doc['scene']]['nodes']:visit(i,np.eye(4))
    for p in prims:
        key='camera' if p.IsA(UsdGeom.Camera) else p.GetCustomDataByKey('traceId') if p.IsA(UsdGeom.Xform) else None
        if key and key in transforms and p.IsA(UsdGeom.Xformable):
            actual=np.array(UsdGeom.Xformable(p).ComputeLocalToWorldTransform(Usd.TimeCode.Default()))
            assert np.allclose(transforms[key],actual)
    wall=transforms['mart'][2,:3];paper=transforms['ticket'][2,:3];case=transforms['kb'][2,:3]
    assert np.abs(wall@paper)<1e-5 and np.abs(wall@case)<1e-5
    print(profile,'5 input blocks, 1 received source, 1 separate output, exact role and status metadata; matching native transforms, perpendicular wall;',len(doc['images']),'embedded labels.',flush=True)
assert routes['member']==routes['nonmember']
print('Same question, lookup arguments, tool definitions and final answer in both routes.')
