/* The host's access decisions sit alongside the company map. Payload provenance stays in the call tray. */
window.attachAccessScene = function attachAccessScene(T, scene, assembly, anchors) {
  const group = new T.Group();
  group.name = 'Host identity and access decisions';
  scene.add(group);
  const v = (x, y, z) => new T.Vector3(x, y, z);
  const forward = v(9, 0, 22).normalize();
  const right = v(forward.z, 0, -forward.x);
  const depth = v(9, 15, 22).normalize();
  const up = depth.clone().cross(right).normalize();
  const yaw = Math.atan2(forward.x, forward.z);
  const faceAngle = -Math.PI / 2 + .41;
  const width = 3.65, height = 1.28;
  const colors = {
    ink: '#24344b', slate: '#5a6575', route: 0x687ba1,
    live: '#196448', proposed: '#735693', example: '#4a5e79',
    darkLine: '#3e5272', denied: '#8b4c40', approved: '#334f84'
  };
  function at(r, u, h) {
    const distance = (up.y * h - u) / depth.y;
    return right.clone().multiplyScalar(r).addScaledVector(forward, distance).add(v(0,h,0));
  }
  const railRight = 7.44;
  const stations = {
    identity: at(railRight,6.69,6.24),
    group: at(railRight,5.24,5.11),
    filter: at(railRight,3.79,3.98),
    team: at(railRight,2.34,2.88),
    source: at(railRight,.89,1.82)
  };
  const fitPoints = [at(5.38,7.35,6.50), at(10.02,7.35,6.50),
    at(5.38,.16,1.40),at(10.02,.16,1.40)];
  const storedTextures = new Map(), storedMaterials = new Map(), storedBodies = new Map();
  function material(color) {
    if (!storedMaterials.has(color)) {
      storedMaterials.set(color,new T.MeshStandardMaterial({color,roughness:.85,metalness:.015}));
    }
    return storedMaterials.get(color);
  }
  function rounded(w,h,r) {
    const s=new T.Shape(), x=w/2, y=h/2;
    s.moveTo(-x+r,-y); s.lineTo(x-r,-y); s.quadraticCurveTo(x,-y,x,-y+r);
    s.lineTo(x,y-r); s.quadraticCurveTo(x,y,x-r,y); s.lineTo(-x+r,y);
    s.quadraticCurveTo(-x,y,-x,y-r); s.lineTo(-x,-y+r);
    s.quadraticCurveTo(-x,-y,-x+r,-y); s.closePath();
    return s;
  }
  function bodyGeometry(w,h,thickness) {
    const key=[w,h,thickness].join('/');
    if (!storedBodies.has(key)) {
      const shape=rounded(w,h,.115);
      const geo=new T.ExtrudeGeometry(shape,{depth:thickness,bevelEnabled:true,bevelSize:.019,
        bevelThickness:.015,bevelSegments:2,curveSegments:8});
      storedBodies.set(key,geo);
    }
    return storedBodies.get(key);
  }
  const faceShape=rounded(width-.055,height-.055,.10);
  const faceGeometry=new T.ShapeGeometry(faceShape,10);
  const positions=faceGeometry.getAttribute('position'),uv=faceGeometry.getAttribute('uv');
  for(let i=0; i<positions.count; i++) {
    uv.setXY(i,positions.getX(i)/(width-.055)+.5,positions.getY(i)/(height-.055)+.5);
  }
  function drawIcon(ctx,id,x,y) {
    ctx.save();ctx.translate(x,y);ctx.lineWidth=5;ctx.lineCap='round';ctx.lineJoin='round';
    ctx.beginPath();
    if(id==='identity'){
      ctx.arc(0,-8,8.5,0,Math.PI*2);ctx.moveTo(-16,17);ctx.bezierCurveTo(-16,0,16,0,16,17);
    } else if(id==='group'){
      ctx.arc(-5,-6,7,0,Math.PI*2);ctx.moveTo(-18,15);ctx.bezierCurveTo(-18,1,6,1,6,15);
      ctx.moveTo(7,-13);ctx.bezierCurveTo(19,-13,20,-1,9,0);
      ctx.moveTo(12,5);ctx.quadraticCurveTo(20,7,20,16);
    } else if(id==='filter'){
      ctx.moveTo(-17,-12);ctx.lineTo(17,-12);ctx.lineTo(4,2);ctx.lineTo(4,12);
      ctx.lineTo(-3,17);ctx.lineTo(-3,2);ctx.closePath();
    } else if(id==='team'){
      ctx.moveTo(-18,-10);ctx.lineTo(-4,-10);ctx.lineTo(0,-5);ctx.lineTo(18,-5);
      ctx.lineTo(18,14);ctx.lineTo(-18,14);ctx.closePath();
    } else {
      ctx.ellipse(0,-9,15,6,0,0,Math.PI*2);ctx.moveTo(-15,-9);
      ctx.lineTo(-15,11);ctx.bezierCurveTo(-15,21,15,21,15,11);ctx.lineTo(15,-9);
    }
    ctx.stroke();ctx.restore();
  }
  function printed(node, spec) {
    const key=[node,...spec].join('|');
    if(storedTextures.has(key)) return storedTextures.get(key);
    const [label,title,detail,status,tone] = spec;
    const c=document.createElement('canvas'); c.width=900; c.height=315;
    const ctx=c.getContext('2d'),primary=colors[tone]||colors.slate;
    ctx.fillStyle=status==='PROPOSED'?'#f5f0fa':tone==='denied'?'#f8eeea':'#f2f4f8';
    ctx.fillRect(0,0,c.width,c.height);
    ctx.fillStyle=primary;ctx.fillRect(0,0,13,315);
    ctx.strokeStyle=primary;drawIcon(ctx,node,66,65);
    ctx.fillStyle=colors.slate;ctx.textBaseline='middle';ctx.textAlign='left';
    ctx.font='bold 33px Arial, sans-serif';ctx.fillText(label,106,68,490);
    ctx.font='bold 33px Arial, sans-serif';
    const badge=ctx.measureText(status).width+34,bx=854-badge;
    ctx.strokeStyle=colors[status==='LIVE'?'live':status==='PROPOSED'?'proposed':'example'];
    ctx.lineWidth=3.5;ctx.setLineDash(status==='PROPOSED'?[12,6]:[]);
    ctx.strokeRect(bx,40,badge,50);ctx.setLineDash([]);
    ctx.fillStyle=ctx.strokeStyle;ctx.fillText(status,bx+17,68);
    ctx.fillStyle=colors.ink;ctx.font='bold 83px Arial, sans-serif';ctx.fillText(title,43,155,809);
    ctx.fillStyle=primary;ctx.font='47px Arial, sans-serif';ctx.fillText(detail,45,245,805);
    const texture=new T.CanvasTexture(c);texture.colorSpace=T.SRGBColorSpace;
    texture.anisotropy=4;texture.name='Access '+node+' lettering';
    const paint=new T.MeshBasicMaterial({map:texture,toneMapped:false});
    storedTextures.set(key,paint);
    return paint;
  }
  function renderStation(node,spec) {
    const g=new T.Group();
    g.name=spec[1]+' – '+spec[2];g.userData.accessNode=node;
    g.userData.status=spec[3];g.userData.observation='Illustrative';
    g.position.copy(stations[node]);g.rotation.set(faceAngle,yaw,0,'YXZ');
    const color=node==='team'?0xb0a3c3:spec[4]==='denied'?0xbaa298:0x899bb5;
    const body=new T.Mesh(bodyGeometry(width,height,.094),material(color));
    body.name='Decision tablet';g.add(body);
    const face=new T.Mesh(faceGeometry,printed(node,spec));face.position.z=.113;face.name=spec[1];g.add(face);
    group.add(g);g.updateWorldMatrix(true,true);
    return g;
  }
  const pathGeometries = [];
  function curveSegment(name,curve,radius,color,start=0,end=1) {
    const path=new T.Curve();
    path.getPoint=(t,out)=>curve.getPoint(start+t*(end-start),out);
    const geometry=new T.TubeGeometry(path,start===0&&end===1?32:6,radius,8,false);
    pathGeometries.push(geometry);
    const mesh=new T.Mesh(geometry,material(color));mesh.name=name;group.add(mesh);
  }
  function path(name,a,b,c,d,color=colors.route,dashed=false) {
    const curve=new T.CubicBezierCurve3(a,b,c,d);
    if(!dashed){curveSegment(name,curve,.032,color);return;}
    const pieces=Math.max(3,Math.floor(curve.getLength()/.23));
    for(let i=0;i<pieces;i++)curveSegment(name,curve,.031,color,i/pieces,(i+.55)/pieces);
  }
  function edge(node,where) {
    const points={left:[-width/2,0,.06],right:[width/2,0,.06],top:[0,height/2,.06],bottom:[0,-height/2,.06]};
    return node.localToWorld(v(...points[where]));
  }
  function rail(x,y,label,color=colors.route) {
    const a=edge(x,'bottom'),d=edge(y,'top'),delta=d.clone().sub(a);
    path(label,a,a.clone().addScaledVector(delta,.35),a.clone().addScaledVector(delta,.65),d,color);
  }
  function toMap(card,id,label,dashed) {
    const a=edge(card,'left'), target=anchors[id];
    if(!target)return;
    const d=target.clone();
    // Arrive at the outside edge of the selected document, clear of its title and the payload connector.
    d.addScaledVector(right,id==='kb'?1.24:.80);d.y+=.14;
    const b=a.clone().addScaledVector(right,-1), c=d.clone().addScaledVector(right,1.08);
    path(label,a,b,c,d,0x6b76a1,dashed);
  }
  function clear() {
    group.clear();
    for(const geo of pathGeometries)geo.dispose();
    pathGeometries.length=0;
  }
  let active=null;
  function show(profile,phase) {
    if(!['member','nonmember'].includes(profile)||!['ask','access','answer'].includes(phase)){hide();return;}
    const key=profile+'/'+phase;
    if(active===key){group.visible=true;return;}
    clear();active=key;group.visible=true;
    const member=profile==='member';
    const sender=renderStation('identity',['ASKER',member?'Team member':'Nonmember','Supplier Quality','EXAMPLE','example']);
    if(phase==='ask')return;
    const groupCheck=renderStation('group',['ENTRA GROUP','Supplier Quality',member?'Membership confirmed':'Membership absent','LIVE',member?'approved':'denied']);
    const filter=renderStation('filter',['CONTEXT MCP','Access filter','Check readable content','LIVE','approved']);
    const team=renderStation('team',['TEAM NOTES','Group X space',member?'Case file eligible':'Team route excluded','PROPOSED',member?'proposed':'denied']);
    rail(sender,groupCheck,'Resolve the asker’s group');
    rail(groupCheck,filter,'Apply membership at the access filter');
    rail(filter,team,'Evaluate proposed team space',member?0x917da9:0xb28779);
    if(member) {
      toMap(team,'kb','Proposed team read scope',true);
    } else {
      const source=renderStation('source',['WAREHOUSE','BigQuery grant','Independent row access','EXAMPLE','approved']);
      const a=edge(filter,'right'),d=edge(source,'right');
      const b=a.clone().addScaledVector(right,.70), c=d.clone().addScaledVector(right,.70);
      path('Evaluate independent warehouse permission',a,b,c,d);
      toMap(source,'result','Row read permitted by independent grant',false);
    }
  }
  function hide(){group.visible=false;}
  function pick(ray) {
    if(!group.visible)return null;
    const hits=ray.intersectObject(group,true);
    for(const hit of hits) {
      let n=hit.object;
      while(n&&n!==group){
        if(n.userData.accessNode)return {accessNode:n.userData.accessNode};
        n=n.parent;
      }
    }
    return null;
  }
  function dispose(){
    clear();faceGeometry.dispose();
    for(const geometry of storedBodies.values())geometry.dispose();
    for(const mat of storedMaterials.values())mat.dispose();
    for(const mat of storedTextures.values()){mat.map.dispose();mat.dispose();}
    group.removeFromParent();
  }
  hide();
  return {group,show,hide,pick,dispose,fitPoints};
};
