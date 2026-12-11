/* Registered source membership is per model input block. A reference alone never lights a source. */
window.attachCompanyReplay = function attachCompanyReplay(T, scene, map, anchors) {
  const lane = new T.Group(); lane.name='Company model call';lane.position.set(3.15,.20,7.50);scene.add(lane);
  const physical=window.buildReplayScene(T,lane);
  const links=new T.Group();links.name='Returned content provenance';scene.add(links);
  const materials=new WeakMap(),faded=new Map();
  map.traverse(node=>{if(node.isMesh)materials.set(node,node.material);});
  const style=m=>{
    if(faded.has(m))return faded.get(m);
    const c=new T.MeshBasicMaterial({
      color:m.map?0xffffff:0xcbd9d2,map:m.map||null,side:m.side,transparent:true,
      opacity:m.map?.28:.23,depthWrite:false,toneMapped:false
    });
    c.name='Related company knowledge';faded.set(m,c);return c;
  };
  function clearLinks(){
    for(const obj of links.children.slice()){links.remove(obj);obj.geometry?.dispose();obj.material?.dispose();}
  }
  function restore(){
    clearLinks();lane.visible=false;links.visible=false;
    map.traverse(n=>{if(materials.has(n))n.material=materials.get(n);});
  }
  function show(frame){
    lane.visible=true;links.visible=true;physical.setFrame(frame);lane.updateWorldMatrix(true,true);clearLinks();
    const delivered=new Set(frame.evidenceSourceIds||frame.input.flatMap(block=>block.sourceIds||[]));
    map.children.forEach(part=>{
      const dim=!delivered.has(part.userData.id);
      part.traverse(mesh=>{
        if(!materials.has(mesh))return;
        const original=materials.get(mesh);
        mesh.material=dim?(Array.isArray(original)?original.map(style):style(original)):original;
      });
    });
    frame.input.forEach((block,index)=>{
      if(!(block.sourceIds||[]).length)return;
      const anchor=physical.inputAnchor?.(index) || physical.getInputAnchor?.(index);
      if(!anchor)return;
      for(const id of block.sourceIds){
        const start=anchors[id];if(!start)continue;
        const end=anchor.clone();end.y+=.07;
        const mid1=start.clone().add(new T.Vector3(.10,.36,1));
        const mid2=end.clone().add(new T.Vector3(0,.95,-.85));
        const curve=new T.CubicBezierCurve3(start,mid1,mid2,end);
        const tube=new T.Mesh(new T.TubeGeometry(curve,38,.028,8,false),new T.MeshBasicMaterial({color:0x048375}));
        tube.name='Payload supplied from '+id;links.add(tube);
      }
    });
  }
  function pick(ray){
    const matches=ray.intersectObject(physical.group||lane,true);
    for(const m of matches){
      let n=m.object;
      while(n && n!==lane){
        if(Number.isInteger(n.userData.blockIndex))return {index:n.userData.blockIndex};
        if(n.userData.outputBlock)return {output:true};
        if(n.userData.overflowBlock)return {overflow:true};
        n=n.parent;
      }
    }
    return null;
  }
  restore();return {group:lane,show,restore,pick,physical};
};
