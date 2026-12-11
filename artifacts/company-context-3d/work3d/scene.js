/* Tactile cross-section. All scene labels are textures on pickable solids. */
window.buildTraceScene = function buildTraceScene(T, root) {
  const V = (x,y,z) => new T.Vector3(x,y,z);
  const jade = 0x0e7868;
  const violet = 0x8062af, silver = 0xb7bebb;
  const anchors = {}, pickables = [], objects = {}, highlights = {}, tex = {};
  const mats = new Map();
  const rough = color => {
    if (!mats.has(color)) mats.set(color, new T.MeshStandardMaterial({
      color, roughness:0.64, metalness:0.035
    }));
    return mats.get(color);
  };
  function addMesh(parent, geometry, material, name) {
    const mesh = new T.Mesh(geometry,material);
    mesh.name = name || 'Detail';
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }
  function part(id, pos, rotX=0, rotY=0, rotZ=0) {
    const g = new T.Group();
    g.name = id; g.userData.id = id;
    g.position.copy(pos); g.rotation.set(rotX,rotY,rotZ,'YXZ');
    root.add(g); objects[id] = g;
    return g;
  }
  function round(w,h,r) {
    const s = new T.Shape(), x=w/2, y=h/2;
    s.moveTo(-x+r,-y); s.lineTo(x-r,-y); s.quadraticCurveTo(x,-y,x,-y+r);
    s.lineTo(x,y-r); s.quadraticCurveTo(x,y,x-r,y); s.lineTo(-x+r,y);
    s.quadraticCurveTo(-x,y,-x,y-r); s.lineTo(-x,-y+r); s.quadraticCurveTo(-x,-y,-x+r,-y);
    s.closePath(); return s;
  }
  function extrude(parent,shape,depth,color,bevel=0.025,z=0,name) {
    const g = new T.ExtrudeGeometry(shape,{depth,bevelEnabled:bevel>0,bevelSegments:2,
      steps:1,bevelSize:bevel,bevelThickness:bevel,curveSegments:12});
    const m=addMesh(parent,g,rough(color),name||'Body');
    m.position.z=z;
    return m;
  }
  function face(parent, shape, w,h,z, texture, name) {
    const geometry = new T.ShapeGeometry(shape,20);
    const p=geometry.getAttribute('position'),uv=geometry.getAttribute('uv');
    for(let i=0; i<p.count; i++) uv.setXY(i,p.getX(i)/w+0.5,p.getY(i)/h+0.5);
    const m=addMesh(parent,geometry,new T.MeshBasicMaterial({map:texture,side:T.FrontSide,toneMapped:false}),name||'Printed face');
    m.position.z=z+.014; m.castShadow=false; m.receiveShadow=false;
    return m;
  }
  function textured(id) {
    if (!tex[id]) tex[id] = window.traceFaceTexture(T,id);
    return tex[id];
  }
  function mark(g,id,s,w,h,z=0) {
    // A fine outline on the selected part, offset from its body.
    const points=s.getPoints(22).map(p=>V(p.x,p.y,z));
    const material=new T.LineBasicMaterial({color:0xe19b29,toneMapped:false});
    const border=new T.LineLoop(new T.BufferGeometry().setFromPoints(points),material);
    border.scale.set(1.024,1.034,1);
    border.name='Selection outline';
    border.visible=false; g.add(border); highlights[id]=border;
  }
  function solidFace(g,id,s,w,h,d,color,b=0.025) {
    extrude(g,s,d,color,b);
    face(g,s,w,h,d+b+.002,textured(id),id+' lettering');
    mark(g,id,s,w,h,d+b+.009);
  }
  function cylinder(a,b,r,mat,parent=root,name='Link') {
    const delta=b.clone().sub(a), len=delta.length();
    if(len<0.001) return;
    const m=addMesh(parent,new T.CylinderGeometry(r,r,len,12),mat,name);
    m.position.copy(a).addScaledVector(delta,.5);
    m.quaternion.setFromUnitVectors(V(0,1,0),delta.normalize());
    return m;
  }
  function sphere(g,p,r,col,name='Stud') {
    const m=addMesh(g,new T.SphereGeometry(r,20,12),rough(col),name);
    m.position.copy(p); return m;
  }
  function route(a,b,c,d,rad,color,name) {
    const curve=new T.CubicBezierCurve3(a,b,c,d);
    const geo=new T.TubeGeometry(curve,40,rad,9,false);
    return addMesh(root,geo,rough(color),name);
  }
  function dotted(a,b,c,d,color,name) {
    const curve=new T.CubicBezierCurve3(a,b,c,d), length=curve.getLength(), n=Math.floor(length/.145);
    const geo=new T.SphereGeometry(.029,8,6), m=rough(color);
    const g=new T.Group(); g.name=name; root.add(g);
    for(let i=0;i<=n;i++) {
      const dot=addMesh(g,geo,m,'Stitch');
      dot.position.copy(curve.getPointAt(i/n));
    }
  }
  function world(g,x=0,y=0,z=0) {return g.localToWorld(V(x,y,z));}
  function badgeTexture(text, background, foreground) {
    const c=document.createElement('canvas');c.width=1024;c.height=160;
    const ctx=c.getContext('2d');ctx.fillStyle=background;ctx.fillRect(0,0,1024,160);
    ctx.fillStyle=foreground;ctx.font='650 76px Arial, sans-serif';
    ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,512,88,944);
    const t=new T.CanvasTexture(c);
    if('colorSpace' in t && T.SRGBColorSpace) t.colorSpace=T.SRGBColorSpace;
    else if(T.sRGBEncoding) t.encoding=T.sRGBEncoding;
    return t;
  }

  // Matching Bézier seams create physically interlocking neighbouring pieces.
  const sourceIds=['slack','jira','bigquery','confluence'];
  const docIds=['thread','ticket','result','procedure'];
  const sourceColors=[0xcfaf79,0x5caa9b,0x77a4bc,0xada3c8];
  const W=2.26, H=1.72;
  function seam(s,x,h,dir,up,mid) {
    const p=(dx,dy)=>[x+dx*dir,mid+dy*(up?1:-1)];
    s.lineTo(...p(0,-.20));
    s.bezierCurveTo(...p(0,-.13),...p(.11,-.09),...p(.16,-.13));
    s.bezierCurveTo(...p(.40,-.29),...p(.47,.28),...p(.16,.14));
    s.bezierCurveTo(...p(.085,.095),...p(0,.105),...p(0,.20));
    s.lineTo(x,(up?1:-1)*h/2);
  }
  // Leftward traversal uses the exact same control points as the rightward seam.
  function reverseSeam(s,x,h,d,m) {
    s.lineTo(x,m+.20);
    s.bezierCurveTo(x,m+.105,x+.085*d,m+.095,x+.16*d,m+.14);
    s.bezierCurveTo(x+.47*d,m+.28,x+.40*d,m-.29,x+.16*d,m-.13);
    s.bezierCurveTo(x+.11*d,m-.09,x,m-.13,x,m-.20);
    s.lineTo(x,-h/2);
  }
  const joins=[1,-1,1], shifts=[-.08,.075,-.06];
  function puzzle(i) {
    const s=new T.Shape(),l=-W/2,r=W/2,b=-H/2,t=H/2;
    s.moveTo(l+(i===0?.15:0),b);
    s.bezierCurveTo(l+.46,b-.13+(i%2)*.10,r-.45,b+.10-(i%2)*.14,r-(i===3?.17:0),b);
    if(i<3) seam(s,r,H,joins[i],true,shifts[i]);
    else {
      s.quadraticCurveTo(r+.10,b,r+.12,b+.24);
      s.bezierCurveTo(r+.13,b+.49,r+.21,t-.29,r+.03,t-.11);
      s.quadraticCurveTo(r-.10,t+.02,r-.25,t);
    }
    s.bezierCurveTo(r-.51,t+.12-(i%2)*.12,l+.55,t-.11+(i%2)*.17,l+(i===0?.17:0),t);
    if(i>0) reverseSeam(s,l,H,joins[i-1],shifts[i-1]);
    else {
      s.quadraticCurveTo(l-.04,t,l-.08,t-.22);
      s.bezierCurveTo(l-.16,t-.48,l-.25,b+.35,l-.02,b+.12);
      s.quadraticCurveTo(l+.05,b,l+.15,b);
    }
    s.closePath();return s;
  }
  function paper(w,h,fold) {
    const s=new T.Shape(), r=.045,l=-w/2,x=w/2,b=-h/2,t=h/2;
    s.moveTo(l+r,b);s.lineTo(x-r,b);s.quadraticCurveTo(x,b,x,b+r);
    s.lineTo(x,t-fold);s.lineTo(x-fold,t);s.lineTo(l+r,t);
    s.quadraticCurveTo(l,t,l,t-r);s.lineTo(l,b+r);s.quadraticCurveTo(l,b,l+r,b);
    s.closePath();return s;
  }
  const flat=-Math.PI/2, yaw=.26, c=Math.cos(yaw), sn=Math.sin(yaw);
  // A right-handed floor plan: u follows the long edge of the assembly; v
  // measures depth toward the viewer. Every primary top face has a +Y normal.
  function floor(x,y,z,u=0,v=0){return V(x+c*u+sn*v,y,z-sn*u+c*v);}
  const sourceCenter=[1.58,.26,3.00], docCenter=[1.37,1.91,1.69];
  const claimCenter=[1.02,3.37,.39], knowledgeCenter=[1.06,5.11,-1.06], spaceCenter=[.96,6.81,-2.60];
  function floorPart(id,center,u,v,twist=0) {return part(id,floor(...center,u,v),flat,yaw+twist);}
  function layer(parent,s,d,mat,z,name,dx=0,dy=0,bevel=.012){
    const p=extrude(parent,s,d,mat,bevel,z,name);p.position.x=dx;p.position.y=dy;return p;
  }
  function print(parent,shape,w,h,depth,id,base,bevel=.02) {
    extrude(parent,shape,depth,base,bevel);
    face(parent,shape,w,h,depth+bevel+.001,textured(id),id+' face');
  }
  const slots=sourceIds.map((_,i)=>(i-1.5)*W);
  sourceIds.forEach((id,i)=>{
    const g=floorPart(id,sourceCenter,slots[i],0);
    solidFace(g,id,puzzle(i),W,H,.18,sourceColors[i],.018);
    const did=docIds[i], w=1.98,h=1.68,f=.27;
    const d=floorPart(did,docCenter,slots[i]+[0,.07,-.05,.06][i],[.18,-.11,.12,-.02][i],[-.065,.03,-.035,.065][i]);
    const p=paper(w,h,f);
    // Another sheet shows depth at the two active documentary sources.
    if(i===1 || i===2) {
      const second=layer(d,p,.023,0xe4decf,-.048,'Record backing',-.045,-.037);
      second.rotation.z=.018;
    }
    solidFace(d,did,p,w,h,.045,i===1||i===2?0x63a490:0xbfb69e,.016);
    const corner=new T.BufferGeometry();
    corner.setAttribute('position',new T.Float32BufferAttribute([
      w/2-f,h/2,.074, w/2-f+.025,h/2-f+.024,.19, w/2,h/2-f,.074
    ],3));
    corner.setIndex([0,1,2]);corner.computeVertexNormals();
    addMesh(d,corner,new T.MeshStandardMaterial({color:0xe3d7bd,side:T.DoubleSide,roughness:.87}),'Folded corner');

    if(i===1 || i===2) {
      const excerpt=new T.Group();excerpt.name='Selected evidence excerpt';
      excerpt.position.set(.027,-.51,.082);d.add(excerpt);
      const tab=round(1.82,.38,.046);
      print(excerpt,tab,1.82,.38,.05,did+'-chunk',0x58ab92,.015);
    }
    const a=world(g,0,.58,.16),b=world(d,-.04,-h*.38,.00);
    const color=(i===1||i===2)?jade:silver;
    route(a,a.clone().add(V(0,.63,0)),b.clone().add(V(0,-.6,0)),b,.028,color,id+' contains '+did);
    sphere(g,V(0,.58,.19),.052,color,'Source port');
  });

  // Flat directed assertion: the edge physically meets both entities.
  const lot=floorPart('lot',claimCenter,-2.21,0), inspection=floorPart('inspection',claimCenter,2.40,0);
  solidFace(lot,'lot',round(1.88,1.00,.22),1.88,1.00,.145,0x7baf9e,.035);
  solidFace(inspection,'inspection',round(2.38,1.00,.22),2.38,1.00,.145,0x7baf9e,.035);
  const claim=floorPart('claim',claimCenter,0,0);
  const shaft=new T.Shape();
  shaft.moveTo(-1.36,-.27);shaft.lineTo(.86,-.27);shaft.lineTo(.86,-.46);
  shaft.quadraticCurveTo(.86,-.53,.93,-.48);shaft.lineTo(1.32,-.05);
  shaft.quadraticCurveTo(1.37,0,1.31,.06);shaft.lineTo(.93,.48);
  shaft.quadraticCurveTo(.86,.53,.86,.47);shaft.lineTo(.86,.27);shaft.lineTo(-1.36,.27);
  shaft.quadraticCurveTo(-1.40,.27,-1.40,.20);shaft.lineTo(-1.40,-.20);
  shaft.quadraticCurveTo(-1.40,-.27,-1.36,-.27);shaft.closePath();
  extrude(claim,shaft,.11,jade,.033);
  const verbs=round(1.34,.55,.12);
  extrude(claim,verbs,.022,0x196c5f,.011,.114);
  face(claim,verbs,1.34,.55,.147,textured('claim'),'Predicate label');
  mark(claim,'claim',shaft,2.75,1.0,.17);
  [objects.ticket,objects.result].forEach((d,i)=>{
    const origin=world(d,i===0?-.90:.92,-.50,.148),dest=world(claim,i===0?-.37:.30,-.18,.069);
    route(origin,origin.clone().add(V(i===0?-.68:.57,.67,-.18)),dest.clone().add(V(0,-.62,.21)),dest,.042,jade,'Cited evidence');
    sphere(d,V(i===0?-.90:.92,-.50,.155),.044,0x2e8c73,'Citation pin');
  });

  // At knowledge elevation, three forms have different information structures.
  // The curated KB is an open casefile; the note is a single physical sheet.
  const note=floorPart('notes',knowledgeCenter,-2.50,.14,-.07);
  const noteW=1.59,noteH=1.32;
  solidFace(note,'notes',paper(noteW,noteH,.16),noteW,noteH,.025,0xc9bfa1,.012);
  const clip=addMesh(note,new T.TorusGeometry(.081,.014,8,22),rough(0x7d8d83),'Note clip');
  clip.scale.set(.55,1.3,1);clip.position.set(-.59,.54,.079);

  const kb=floorPart('kb',knowledgeCenter,.07,0);
  const cw=3.04,ch=1.62;
  const cover=round(cw,ch,.078);
  layer(kb,cover,.075,0x216b5d,-.085,'Dossier cover');
  const left=new T.Group(),right=new T.Group();kb.add(left,right);
  left.name='Title leaf';right.name='Claim index leaf';
  left.position.set(-.75,0,-.005);right.position.set(.75,0,-.005);
  left.rotation.y=-.032;right.rotation.y=.032;
  const pw=1.43,ph=1.51,leaf=round(pw,ph,.043);
  for(const [j,side] of [left,right].entries()){
    layer(side,leaf,.045,0xe3d9bc,.012,'Page block');
    layer(side,leaf,.023,0xf2ead6,.068,'Cream leaf',j===0?-.013:.013,-.014);
    layer(side,leaf,.020,0xe3dcc8,.099,'Indexed leaf',0,.013);
    const page=layer(side,leaf,.023,0xf9efd7,.128,'Printed leaf');
    face(side,leaf,pw,ph,.167,textured(j===0?'kb-left':'kb-right'),'Casefile content');
  }
  const bind=new T.Group();kb.add(bind);bind.name='Center binding';
  cylinder(V(0,-.71,.10),V(0,.72,.10),.050,rough(0x407c6e),bind,'Stitched spine');
  [-.44,.44].forEach(y=>sphere(bind,V(0,y,.142),.028,0x9b916f,'Binding stud'));
  [.44,.0,-.44].forEach((y,i)=>{
    const tab=layer(kb,round(.18,.30,.035),.034,[0xb88a47,0x65a890,0xa4adc1][i],.070+i*.008,'Index tab',1.48,y);
    tab.rotation.z=-.025;
  });
  mark(kb,'kb',cover,cw,ch,.13);
  const mem=floorPart('memory',knowledgeCenter,2.68,-.12,.025);
  const stones=[V(-.80,.18,.07),V(-.38,.31,.09),V(.02,.14,.10),V(.41,.29,.13),V(.78,.19,.17)];
  for(let i=1;i<stones.length;i++) cylinder(stones[i-1],stones[i],.025,rough(0x8fa6a0),mem,'Earlier to later');
  stones.forEach((p,i)=>sphere(mem,p,.059+i*.009,[0xb8c1b7,0xa2b1a6,0x85aa98,0x5e9983,0x307e6c][i],'Context event'));
  const mp=round(1.58,.54,.11);
  const mt=new T.Group();mem.add(mt);mt.position.set(.0,-.18,.012);
  print(mt,mp,1.58,.54,.05,'memory',0xafbeb0,.016);mark(mt,'memory',mp,1.58,.54,.084);

  let from=world(claim,.01,.21,.095),to=world(kb,.78,-.53,.07);
  route(from,from.clone().add(V(0,.46,-.28)),to.clone().add(V(0,-.48,.05)),to,.041,jade,'Recorded in');

  function folder(w,h) {
    const x=w/2,y=h/2,s=new T.Shape();
    s.moveTo(-x+.09,-y);s.lineTo(x-.10,-y);s.quadraticCurveTo(x,-y,x,-y+.12);
    s.lineTo(x,y-.21);s.quadraticCurveTo(x,y-.08,x-.14,y-.08);s.lineTo(-.07,y-.08);
    s.quadraticCurveTo(-.12,y-.08,-.15,y-.02);s.lineTo(-.22,y+.08);s.quadraticCurveTo(-.26,y+.13,-.33,y+.13);
    s.lineTo(-x+.15,y+.13);s.quadraticCurveTo(-x,y+.13,-x,y-.02);s.lineTo(-x,-y+.1);
    s.quadraticCurveTo(-x,-y,-x+.09,-y);s.closePath();return s;
  }
  ['org','team','personal'].forEach((id,i)=>{
    const g=floorPart(id,spaceCenter,[-2.46,0,2.43][i],[.18,-.06,.12][i],[.035,0,-.030][i]);
    const w=2.15,h=1.19,s=folder(w,h);
    const back=layer(g,s,.045,i===1?0x428d78:0xb8c1b6,-.082,'Workspace backing',-.024,.055);
    solidFace(g,id,s,w,h,.12,i===1?0x1b6a55:0xa6b5a6,.033);
  });
  from=world(kb,-.14,.66,.12); to=world(objects.team,-.13,-.44,.01);
  route(from,from.clone().add(V(0,.49,0)),to.clone().add(V(0,-.41,.08)),to,.047,jade,'In team space');

  // The semantic side is a true vertical wall in YZ. Its sections face +X,
  // making a ninety-degree dihedral with the data-bearing horizontal planes.
  const wallAngle=Math.PI/2, wallX=-5.70,wallZ=1.22;
  const wall = new T.Group();wall.name='Semantic layer';root.add(wall);
  wall.position.set(wallX,0,wallZ);wall.rotation.y=wallAngle;
  function wallDetail(x,y,z,w,h,d,color,name) {
    const s=round(w,h,Math.min(w,h,.18)*.46);return layer(wall,s,d,color,z,name,x,y,.018);
  }
  wallDetail(-1.98,3.27,-.21,.11,6.29,.115,0x837293,'Front frame');
  wallDetail(1.98,3.27,-.21,.10,6.29,.105,0xb1a6ba,'Rear frame');
  function wallShape(w,h) {
    const x=w/2,y=h/2,s=new T.Shape();
    s.moveTo(-x+.13,-y);s.lineTo(x-.36,-y);s.quadraticCurveTo(x-.29,-y,x-.25,-y+.05);
    s.lineTo(x-.12,-y+.15);s.quadraticCurveTo(x,-y+.17,x,-y+.28);s.lineTo(x,y-.11);
    s.quadraticCurveTo(x,y,x-.13,y);s.lineTo(-x+.46,y);s.quadraticCurveTo(-x+.42,y,-x+.39,y+.04);
    s.lineTo(-x+.31,y+.102);s.lineTo(-x+.13,y+.102);s.quadraticCurveTo(-x,y+.102,-x,y-.02);
    s.lineTo(-x,-y+.13);s.quadraticCurveTo(-x,-y,-x+.13,-y);s.closePath();return s;
  }
  const wallW=4.47,wallH=1.76;
  [['mart',1.07,0xb2a4c3],['model',3.31,0xa190b4],['metric',5.55,0x9180a6]].forEach(([id,y,color],i)=>{
    const g=part(id,V(wallX,y,wallZ),0,wallAngle);
    const s=wallShape(wallW,wallH);
    layer(g,s,.07,0xb8adbf,-.15,'Laminated backing',-.043,-.043,.034);
    solidFace(g,id,s,wallW,wallH,.17,color,.029);
    if(i<2) wallDetail(-1.98,y+1.05,-.075,.19,.24,.11,0x8c779d,'Spine joint');
  });
  const wt=badgeTexture('SEMANTIC LAYER','#e2dced','#403550');
  const holder=new T.Group();holder.position.set(-.04,6.93,-.04);wall.add(holder);
  const titleShape=round(3.73,.45,.08);
  extrude(holder,titleShape,.08,0xa69ab6,.023);
  face(holder,titleShape,3.73,.45,.105,wt,'Semantic layer heading');
  // Give recorded grain and approval their own slight tactile relief.
  const rowHolder=new T.Group(); objects.mart.add(rowHolder);rowHolder.position.set(.0,-.255,.215);
  const row=round(4.06,.35,.043);
  extrude(rowHolder,row,.027,0xb6a9c2,.009);
  face(rowHolder,row,4.06,.35,.041,badgeTexture('A17     R42     PASS','#f4f1f4','#584667'),'Mart record');
  const seal=round(.27,.27,.132);const sealHolder=new T.Group();objects.metric.add(sealHolder);
  sealHolder.position.set(-1.873,-.36,.212);extrude(sealHolder,seal,.045,0x448574,.013);
  const checks=[V(-.065,-.005,.068),V(-.018,-.055,.068),V(.078,.059,.068)];
  cylinder(checks[0],checks[1],.016,rough(0xfff9e9),sealHolder,'Approved');
  cylinder(checks[1],checks[2],.016,rough(0xfff9e9),sealHolder,'Approved');
  const semStart=world(objects.mart,wallW/2-.08,-.255,.225);
  const semEnd=world(lot,-.89,.22,.14);
  const c1=semStart.clone().add(V(.63,.85,-.45)), c2=semEnd.clone().add(V(-1.11,-.39,-.06));
  dotted(semStart,c1,c2,semEnd,violet,'Matches lot_id');
  const labelPath=new T.CubicBezierCurve3(semStart,c1,c2,semEnd);
  const joinLabel=new T.Group();joinLabel.name='Matching entity key';root.add(joinLabel);
  joinLabel.position.copy(labelPath.getPointAt(.55));joinLabel.position.y+=.09;
  joinLabel.rotation.set(flat,yaw+.16,0,'YXZ');
  const joinShape=round(1.38,.39,.07);
  extrude(joinLabel,joinShape,.027,0xa394b6,.012);
  face(joinLabel,joinShape,1.38,.39,.043,badgeTexture('Same lot ID','#ece7f2','#57446d'),'Identity link label');
  sphere(root,semStart,.052,violet,'Mart identity port');sphere(root,semEnd,.055,violet,'Lot identity port');

  root.updateWorldMatrix(true,true);
  Object.entries(objects).forEach(([id,g])=>{
    anchors[id]=g.localToWorld(V(0,0,.14));
    g.traverse(n=>{
      if(n.isMesh) {n.userData.id=id;pickables.push(n);}
    });
  });
  let active=null;
  function select(id) {
    if(active && highlights[active]) highlights[active].visible=false;
    active=id;
    if(id && highlights[id]) highlights[id].visible=true;
  }
  return {anchors,pickables,select};
};
