(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const details = window.TRACE_DETAILS;
  const groups = {
    'Spaces': ['org','team','personal'],
    'Knowledge': ['notes','kb','memory'],
    'Claims': ['lot','claim','inspection'],
    'Documents & chunks': ['thread','ticket','result','procedure'],
    'Sources': ['slack','jira','bigquery','confluence'],
    'Semantic wall': ['mart','model','metric']
  };
  const views = {
    access: {center:[1.7,3,1.8],direction:[9,15,22],width:19,height:13},
    replay: {center:[.5,2.6,2.0],direction:[9,15,22],width:16.4,height:12.2},
    overview: {center:[0,3.35,.55], direction:[14,16,20], width:14.4, height:10.7},
    evidence: {center:[1.2,1.7,1.8], direction:[8,16,19], width:10.15, height:7},
    semantic: {center:[-4.2,3.3,0], direction:[20,4,5], width:7.4, height:7.65},
    context: {center:[0,3.35,.55], direction:[14,16,20], width:14.4, height:10.7}
  };
  const contexts = {
    outcome: {selected:'kb',members:new Set(['kb','lot','claim','inspection','ticket','result']),links:new Set(['Cited evidence','Recorded in'])},
    metric: {selected:'metric',members:new Set(['mart','model','metric']),links:new Set(['Semantic layer'])}
  };
  let question='outcome';
  const tour = [
    {id:'bigquery',name:'Source system'}, {id:'result',name:'Warehouse row'}, {id:'ticket',name:'Corroborating excerpt'},
    {id:'claim',name:'Graph relationship'}, {id:'kb',name:'Knowledge base'}, {id:'team',name:'Team space'}
  ];
  for (const [name,ids] of Object.entries(groups)) {
    const group = document.createElement('optgroup'); group.label = name;
    for (const id of ids) { const option = new Option(details[id].title,id); group.append(option); }
    $('objects').append(group);
  }
  let selected = 'claim', view = 'access', tourAt = -1;
  let replayUI, replayLayer, accessUI, accessLayer, trayFocused=false, pathFocused=false;
  let canvas, renderer, scene, camera, orbit, model, assembly, tween, frame, width, height;
  const viewport = $('viewport'), baseSpan = 8.5;
  let contextLost=false, booted=false;
  const page=document.documentElement;
  const staticViews={access:null,replay:null,overview:'claim',evidence:'result',semantic:'mart',context:'kb'};
  for(const [mode,id] of Object.entries(staticViews)){
    $('still-'+mode).addEventListener('change',event=>{
      if(!event.target.checked)return;
      endTour();changeView(mode,false);
      if(id)applySelect(mode==='context'?contexts[question].selected:id);
    });
  }
  $('fallback').addEventListener('change',event=>{
    if(!event.target.matches('.sa-control') || !accessUI)return;
    const who=$('fallback').querySelector('input[name="sa-profile"]:checked');
    const step=$('fallback').querySelector('input[name="sa-phase"]:checked');
    if(who && step)accessUI.select(who.id.slice('sa-who-'.length),step.id.slice('sa-phase-'.length));
  });
  $('fallback').addEventListener('change',event=>{
    if(!event.target.matches('.rs-control') || !replayUI)return;
    const route=$('fallback').querySelector('input[name="rs-route"]:checked')?.id.replace('rs-','');
    if(!route)return;
    const choice=$('fallback').querySelector('input[name="rs-call-'+route+'"]:checked');
    if(choice)replayUI.choose(route,Number(choice.id.split('-').pop())-1);
  });
  function setQuestion(next){
    if(!contexts[next])return;
    question=next;endTour();
    document.querySelectorAll('[data-question]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.question===next)));
    $('still-q-'+next).checked=true;
    if(view==='context')frameParts('context');
    applySelect(contexts[next].selected);
  }
  Object.keys(contexts).forEach(key=>$('still-q-'+key).addEventListener('change',event=>{if(event.target.checked)setQuestion(key);}));
  document.querySelectorAll('[data-question]').forEach(b=>b.onclick=()=>setQuestion(b.dataset.question));
  function chooseStill(id) {
    if(page.classList.contains('webgl-ready'))return;
    if(Object.hasOwn(staticViews,view)){$('still-'+view).checked=true;return;}
    const mode=groups['Semantic wall'].includes(id)?'semantic':['ticket','result','lot','claim','inspection'].includes(id)?'evidence':'overview';
    $('still-'+mode).checked=true;
  }
  function draw() {
    if (!renderer || !camera || !width || !height || contextLost) return;
    renderer.render(scene,camera);
    positionTiers();
    if(booted && renderer.info.render.triangles>0 && !renderer.getContext().isContextLost()){
      page.classList.add('webgl-ready');
    }
  }
  function applySelect(id) {
    const item = details[id];
    if (!item) return;
    selected = id;
    $('open-comparison').hidden=!['team','kb'].includes(id);
    $('objects').value = id;
    $('kind').textContent = item.kind;
    $('kind').style.color = groups['Semantic wall'].includes(id) ? 'var(--violet)' : '';
    $('title').textContent = item.title;
    $('description').textContent = item.description;
    $('fields').replaceChildren(...item.fields.map(([label,value]) => {
      const wrap = document.createElement('div'), dt = document.createElement('dt'), dd = document.createElement('dd');
      dt.textContent = label; dd.textContent = value; wrap.append(dt,dd); return wrap;
    }));
    $('relations').replaceChildren(...item.links.map(([target,label]) => {
      const button = document.createElement('button'), name = document.createElement('span'), arrow = document.createElement('span');
      button.type = 'button'; button.className = 'linkrow'; name.textContent = label; arrow.textContent = '↗'; arrow.setAttribute('aria-hidden','true');
      button.append(name,arrow); button.onclick = () => inspect(target,true); return button;
    }));
    if(model){ model.select(id); draw(); }
  }
  const semanticParts=new Set(['Semantic layer','mart','model','metric','Matches lot_id','Matching entity key','Mart identity port','Lot identity port','lot']);
  const evidenceContext=new Set(['notes','kb','memory','org','team','personal','Recorded in','In team space']);
  function belongsTo(mode,part){
    if(mode==='semantic')return semanticParts.has(part.name);
    if(mode==='evidence')return (!semanticParts.has(part.name)||part.name==='lot') && !evidenceContext.has(part.name);
    if(mode==='object')return part.userData.id===selected;
    return true;
  }
  const originalMaterials=new WeakMap(), marks=new Map(), extent=new Map();
  let ghost;
  function prepareScene(){
    assembly.updateWorldMatrix(true,true);
    ghost=new THREE.MeshBasicMaterial({color:0xc8d2c9,transparent:true,opacity:.25,depthWrite:false});
    const gold=new THREE.MeshBasicMaterial({color:0xb57726});
    const v=new THREE.Vector3();
    for(const part of assembly.children){
      const corners=[],localBounds=new THREE.Box3();
      const inverse=part.matrixWorld.clone().invert();
      part.traverse(m=>{
        if(!m.isMesh)return;
        originalMaterials.set(m,m.material);
        if(!m.geometry.boundingBox)m.geometry.computeBoundingBox();
        const box=m.geometry.boundingBox;
        for(const x of [box.min.x,box.max.x])for(const y of [box.min.y,box.max.y])for(const z of [box.min.z,box.max.z]){
          const w=v.set(x,y,z).applyMatrix4(m.matrixWorld).clone();corners.push(w);
          localBounds.expandByPoint(v.copy(w).applyMatrix4(inverse));
        }
      });
      extent.set(part,corners);
      const id=part.userData.id;
      if(!id || !Object.values(contexts).some(c=>c.members.has(id)) || localBounds.isEmpty())continue;
      const marker=new THREE.Group();marker.name='Question selection';
      // Each corner follows the object's own face, including the vertical wall.
      const z=localBounds.max.z+.028;
      for(const sx of [-1,1])for(const sy of [-1,1]){
        const x=(sx===1?localBounds.max.x:localBounds.min.x)+sx*.065;
        const y=(sy===1?localBounds.max.y:localBounds.min.y)+sy*.065;
        const arm=Math.min(.25,(localBounds.max.y-localBounds.min.y)*.28);
        for(const horizontal of [true,false]){
          const m=new THREE.Mesh(new THREE.BoxGeometry(horizontal?arm:.028,horizontal?.028:arm,.022),gold);
          m.position.set(x-(horizontal?sx*arm*.5:0),y-(horizontal?0:sy*arm*.5),z);marker.add(m);
        }
      }
      marker.visible=false;part.add(marker);marks.set(part,marker);
    }
    fitViews();
  }
  function fitViews(){
    const right=new THREE.Vector3(), up=new THREE.Vector3(), worldUp=new THREE.Vector3(0,1,0);
    for(const [mode,cfg] of Object.entries(views)){
      const d=new THREE.Vector3(...cfg.direction).normalize();
      right.crossVectors(worldUp,d).normalize();up.crossVectors(d,right).normalize();
      let lx=Infinity,hx=-Infinity,ly=Infinity,hy=-Infinity;
      for(const [part,corners] of extent){
        if(!belongsTo(mode,part))continue;
        for(const pt of corners){
          const x=pt.dot(right),y=pt.dot(up);lx=Math.min(lx,x);hx=Math.max(hx,x);ly=Math.min(ly,y);hy=Math.max(hy,y);
        }
      }
      if(mode==='replay' && replayLayer){
        const box=new THREE.Box3().setFromObject(replayLayer.group);
        for(const x of [box.min.x,box.max.x])for(const y of [box.min.y,box.max.y])for(const z of [box.min.z,box.max.z]){
          const pt=new THREE.Vector3(x,y,z),px=pt.dot(right),py=pt.dot(up);
          lx=Math.min(lx,px);hx=Math.max(hx,px);ly=Math.min(ly,py);hy=Math.max(hy,py);
        }
      }
      if(mode==='access' && accessLayer){
        for(const point of accessLayer.fitPoints){
          const x=point.dot(right),y=point.dot(up);
          lx=Math.min(lx,x);hx=Math.max(hx,x);ly=Math.min(ly,y);hy=Math.max(hy,y);
        }
      }
      const extra=mode==='access' && replayLayer ? [replayLayer.group] : [];
      for(const group of extra){
        group.updateWorldMatrix(true,true);
        group.traverse(node=>{
          if(!node.isMesh)return;
          if(!node.geometry.boundingBox)node.geometry.computeBoundingBox();
          const box=node.geometry.boundingBox;
          for(const x of [box.min.x,box.max.x])for(const y of [box.min.y,box.max.y])for(const z of [box.min.z,box.max.z]){
            const pt=new THREE.Vector3(x,y,z).applyMatrix4(node.matrixWorld),px=pt.dot(right),py=pt.dot(up);
            lx=Math.min(lx,px);hx=Math.max(hx,px);ly=Math.min(ly,py);hy=Math.max(hy,py);
          }
        });
      }
      if(!Number.isFinite(lx))continue;
      const center=new THREE.Vector3(...cfg.center);
      center.addScaledVector(right,(lx+hx)/2-center.dot(right));
      center.addScaledVector(up,(ly+hy)/2-center.dot(up));
      cfg.center=center.toArray();cfg.width=(hx-lx)*1.083;cfg.height=(hy-ly)*1.09;
    }
  }
  function accessFrame(){
    const run=window.COMPANY_ACCESS.profiles[accessUI.profile()];
    return run.calls[accessUI.phase()==='answer'?1:0];
  }
  function displayAccess(){
    if(!replayLayer || !accessLayer)return;
    const phase=accessUI.phase(), f=accessFrame();
    model.select(null);
    replayLayer.show(f);
    replayLayer.group.visible=phase!=='access';
    replayLayer.physical.select(phase==='answer'?f.input.findIndex(b=>b.role==='user_tool_result'):null);
    accessLayer.show(accessUI.profile(),phase);
  }
  function frameParts(mode) {
    document.querySelector('.stage').dataset.mode=mode;
    const playing=mode==='replay',comparing=mode==='access';
    document.querySelector('.app').classList.toggle('is-replay',playing);
    document.querySelector('.app').classList.toggle('is-access',comparing);
    for(const id of ['a-tools','a-camera','a-inspect'])$(id).hidden=!comparing;
    for(const id of ['r-tools','r-nav','r-inspect'])$(id).hidden=!playing;
    $('old-guide').hidden=playing||comparing;
    $('r-mode').textContent=comparing?'Illustrative comparison':playing && replayUI?.run()?.imported?'Imported capture':playing?'Illustrative run':'Illustrative map';
    if(accessLayer)accessLayer.hide();
    if(replayLayer)replayLayer.restore();
    $('questions').hidden=mode!=='context';$('context-key').hidden=mode!=='context';
    if(!assembly)return;
    const ctx=contexts[question];
    for(const part of assembly.children) {
      part.visible=belongsTo(mode,part);
      const member=ctx.members.has(part.userData.id);
      const muted=mode==='context'&&!member&&!ctx.links.has(part.name);
      part.traverse(m=>{if(originalMaterials.has(m))m.material=muted?ghost:originalMaterials.get(m);});
      if(marks.has(part))marks.get(part).visible=mode==='context'&&member;
    }
    if(comparing)displayAccess();
    if(playing && replayLayer){model.select(null);replayLayer.show(replayUI.current());replayLayer.physical.select(replayUI.block());}
    draw();
  }
  function partVisible(id){
    return !assembly || assembly.children.some(p=>p.userData.id===id && p.visible);
  }
  function insideFrame(id) {
    if (!model || !model.anchors[id] || !partVisible(id)) return false;
    const p = model.anchors[id].clone().project(camera);
    return Math.abs(p.x)<.8 && Math.abs(p.y)<.77 && Math.abs(p.z)<1;
  }
  function inspect(id,fromMenu=false) {
    endTour(); applySelect(id); chooseStill(id);
    if(fromMenu && model && !insideFrame(id)) {
      if(groups['Semantic wall'].includes(id)) changeView('semantic');
      else changeView('overview');
    }
  }
  function thumbnailZoom(cfg) {
    const fitWidth=cfg.width;
    return baseSpan / Math.max(cfg.height, fitWidth / Math.max(.1,width/height));
  }
  function stopMove() {
    cancelAnimationFrame(frame); tween=null;
  }
  function moveCamera(center,direction,zoom,animate) {
    if(!orbit) return;
    stopMove();
    const endCenter = new THREE.Vector3(...center);
    const endPosition = new THREE.Vector3(...direction).normalize().multiplyScalar(20).add(endCenter);
    if(!animate || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      orbit.target.copy(endCenter); camera.position.copy(endPosition); camera.zoom=zoom;
      camera.updateProjectionMatrix(); orbit.update(); draw(); return;
    }
    const fromCenter = orbit.target.clone(), fromPosition = camera.position.clone(), fromZoom = camera.zoom;
    const started = performance.now();
    tween = true;
    const tick = now => {
      if (!tween) return;
      const t = Math.min(1,(now-started)/390), blend = t*t*(3-2*t);
      orbit.target.lerpVectors(fromCenter,endCenter,blend); camera.position.lerpVectors(fromPosition,endPosition,blend);
      camera.zoom = fromZoom + (zoom-fromZoom)*blend; camera.updateProjectionMatrix(); orbit.update(); draw();
      if(t<1) frame=requestAnimationFrame(tick); else tween=null;
    };
    frame=requestAnimationFrame(tick);
  }
  function changeView(which,animate=true) {
    view=which;trayFocused=false;pathFocused=false;$('r-focus').textContent='Focus tray';$('a-focus').textContent='Focus access path';frameParts(which);
    if(Object.hasOwn(staticViews,which))$('still-'+which).checked=true;
    document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===which)));
    const cfg=views[which]; if (orbit) moveCamera(cfg.center,cfg.direction,thumbnailZoom(cfg),animate);
  }
  $('focus').onclick=()=>{
    if(!model||!orbit)return;
    endTour();
    const semantic=groups['Semantic wall'].includes(selected);
    view='object';frameParts('object');document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed','false'));
    const center=model.anchors[selected];const direction=semantic?[20,2,3]:[2,22,9];
    const cfg=semantic?{width:5.7,height:4.1}:{width:5.45,height:3.7};
    moveCamera(center.toArray(),direction,thumbnailZoom(cfg),true);
  };
  function zoom(factor) {
    if(!orbit)return; stopMove();camera.zoom=THREE.MathUtils.clamp(camera.zoom*factor,orbit.minZoom,orbit.maxZoom);
    camera.updateProjectionMatrix();orbit.update();draw();
  }
  function showStep(i) {
    if (i>=tour.length) {endTour(); return;}
    tourAt=i;
    $('startGuide').hidden=true;
    for (const id of ['prev','count','stepName','next','end']) $(id).hidden=false;
    $('prev').disabled=i===0; $('count').textContent=(i+1)+' / '+tour.length;
    $('stepName').textContent=tour[i].name;
    $('next').textContent=i===tour.length-1?'✓':'→';
    $('next').setAttribute('aria-label',i===tour.length-1?'Finish trace':'Next trace step');
    applySelect(tour[i].id); chooseStill(tour[i].id);
    const which=i<4?'evidence':'overview'; if(view!==which || !insideFrame(tour[i].id)) changeView(which);
  }
  function endTour() {
    tourAt=-1; $('startGuide').hidden=false;
    for (const id of ['prev','count','stepName','next','end']) $(id).hidden=true;
  }
  $('objects').addEventListener('change',e=>inspect(e.target.value,true));
  document.querySelectorAll('[data-view]').forEach(button=>button.onclick=()=>{
    endTour(); const which=button.dataset.view; changeView(which);
    if (which==='semantic' && !groups['Semantic wall'].includes(selected)) applySelect('mart');
    if (which==='evidence') applySelect('claim');
    if (which==='context') setQuestion(question);
  });
  $('reset').onclick=()=>{endTour(); changeView(['access','replay'].includes(view)?view:'overview');};
  $('open-comparison').onclick=()=>{endTour();changeView('access');};
  $('a-focus').onclick=()=>{
    if(!accessLayer || !orbit)return;
    if(pathFocused){changeView('access');return;}
    const corners=accessLayer.fitPoints;
    const center=new THREE.Vector3();
    for(const corner of corners)center.add(corner);
    center.multiplyScalar(1/corners.length);
    const direction=new THREE.Vector3(...views.access.direction).normalize();
    const right=new THREE.Vector3().crossVectors(new THREE.Vector3(0,1,0),direction).normalize();
    const up=new THREE.Vector3().crossVectors(direction,right);
    const span=axis=>2*Math.max(...corners.map(p=>Math.abs(p.clone().sub(center).dot(axis))));
    pathFocused=true;$('a-focus').textContent='Fit whole model';
    moveCamera(center.toArray(),views.access.direction,thumbnailZoom({width:Math.max(4,span(right))*1.2,height:Math.max(4,span(up))*1.16}),true);
  };
  $('r-focus').onclick=()=>{
    if(!replayLayer)return;
    if(trayFocused){changeView('replay');return;}
    trayFocused=true;$('r-focus').textContent='Fit whole map';
    const target=replayLayer.group.getWorldPosition(new THREE.Vector3()).toArray();
    moveCamera(target,[3,17,12],thumbnailZoom({width:12,height:5.4}),true);
  };
  $('out').onclick=()=>zoom(1/1.23); $('in').onclick=()=>zoom(1.23);
  $('startGuide').onclick=()=>showStep(0); $('prev').onclick=()=>showStep(Math.max(0,tourAt-1));
  $('next').onclick=()=>showStep(tourAt+1); $('end').onclick=endTour;
  const tiers=Object.entries(groups).slice(0,5).map(([name,ids])=>{
    const el=document.createElement('span');el.textContent=name.startsWith('Documents')?'Documents':name;
    $('tiers').append(el);return {el,ids};
  });
  function positionTiers() {
    if(!orbit)return;
    const dir=camera.position.clone().sub(orbit.target).normalize();
    const hero=new THREE.Vector3(...views.overview.direction).normalize();
    const visible=view==='overview' && width>820 && dir.dot(hero)>.97;
    $('tiers').hidden=!visible;
    if(!visible)return;
    let previous=-Infinity;
    const pos=new THREE.Vector3();
    for(const tier of tiers){
      let right=-Infinity, min=Infinity, max=-Infinity;
      for(const [part,points] of extent){
        if(!tier.ids.includes(part.userData.id))continue;
        for(const p of points){pos.copy(p).project(camera);right=Math.max(right,pos.x);min=Math.min(min,pos.y);max=Math.max(max,pos.y);}
      }
      const x=(right+1)*width/2+7, y=(1-(min+max)/2)*height/2;
      tier.el.style.left=x+'px';tier.el.style.top=y+'px';
      tier.el.hidden=x<0 || x+68>width || y<7 || y>height-7 || y<previous+16;
      if(!tier.el.hidden)previous=y;
    }
  }
  function resize(initial=false) {
    if(!renderer || contextLost)return;
    const oldW=width,oldH=height;
    width=viewport.clientWidth;height=viewport.clientHeight;
    if(!width||!height)return;
    const ratio=width/height,aspectHeight=baseSpan/2;
    camera.left=-aspectHeight*ratio;camera.right=aspectHeight*ratio;camera.top=aspectHeight;camera.bottom=-aspectHeight;
    if(initial||!oldW) camera.zoom=thumbnailZoom(views[view]);
    else if(oldW!==width||oldH!==height){
      const cfg=views[view] || {width:5.6,height:3.9};
      const oldFit=baseSpan/Math.max(cfg.height,cfg.width/(oldW/oldH));
      camera.zoom=THREE.MathUtils.clamp(camera.zoom*thumbnailZoom(cfg)/oldFit,orbit.minZoom,orbit.maxZoom);
    }
    renderer.setSize(width,height,false);camera.updateProjectionMatrix();orbit.update();draw();
  }
  function initialize() {
    renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power',preserveDrawingBuffer:true});
    renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.setClearColor(0xffffff,0);
    renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFSoftShadowMap;
    renderer.outputColorSpace=THREE.SRGBColorSpace;
    canvas=renderer.domElement;canvas.tabIndex=0;canvas.setAttribute('aria-label','3D model of claim evidence and semantic definitions');
    canvas.setAttribute('aria-describedby','keyboard');viewport.prepend(canvas);
    canvas.addEventListener('webglcontextlost',event=>{
      event.preventDefault();contextLost=true;stopMove();page.classList.remove('webgl-ready');
      chooseStill(selected);
    });
    canvas.addEventListener('webglcontextrestored',()=>{
      contextLost=false;
      requestAnimationFrame(()=>{try{draw();resize();}catch(error){fallback(error);}});
    });
    scene=new THREE.Scene();
    camera=new THREE.OrthographicCamera(-7,7,4.25,-4.25,.5,100);
    const ambient=new THREE.HemisphereLight(0xf9fff8,0xd2cbbf,1.85);scene.add(ambient);
    const sun=new THREE.DirectionalLight(0xfff7ea,2.1);sun.position.set(-5,23,7);sun.target.position.set(0,3,0);
    sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
    Object.assign(sun.shadow.camera,{left:-11,right:11,top:11,bottom:-11,far:47});
    sun.shadow.bias=-.00035;sun.shadow.normalBias=.018;scene.add(sun,sun.target);
    const fill=new THREE.DirectionalLight(0xc7e7ef,.75);fill.position.set(6,3,-6);scene.add(fill);
    const ground=new THREE.Mesh(new THREE.PlaneGeometry(150,150),new THREE.ShadowMaterial({opacity:.045}));
    ground.rotation.x=-Math.PI/2;ground.position.y=-.24;ground.receiveShadow=true;scene.add(ground);
    // A soft contact shadow grounds the model without drawing another horizontal tier.
    const shadowCanvas=document.createElement('canvas');shadowCanvas.width=256;shadowCanvas.height=128;
    const ctx=shadowCanvas.getContext('2d');ctx.scale(2,1);
    const halo=ctx.createRadialGradient(64,64,5,64,64,63);
    halo.addColorStop(0,'rgba(62,82,64,.38)');halo.addColorStop(.57,'rgba(76,92,70,.23)');halo.addColorStop(1,'rgba(90,99,84,0)');
    ctx.fillStyle=halo;ctx.fillRect(0,0,128,128);
    const shadowTexture=new THREE.CanvasTexture(shadowCanvas);
    const smat=new THREE.MeshBasicMaterial({map:shadowTexture,transparent:true,opacity:.47,depthWrite:false});
    [[1.55,.51,11.6,2.9],[-4.56,-.27,4.8,2.4]].forEach(([x,z,w,d])=>{
      const contact=new THREE.Mesh(new THREE.PlaneGeometry(w,d),smat);contact.rotation.x=-Math.PI/2;
      contact.position.set(x,-.227,z);scene.add(contact);
    });
    assembly=new THREE.Group();scene.add(assembly);
    model=window.buildTraceScene(THREE,assembly);
    prepareScene();
    replayLayer=window.attachCompanyReplay(THREE,scene,assembly,model.anchors);
    accessLayer=window.attachAccessScene(THREE,scene,assembly,model.anchors);
    replayLayer.show(replayUI.current());
    accessLayer.show('member','answer');fitViews();accessLayer.hide();replayLayer.restore();
    orbit=new window.OrbitControls(camera,canvas);
    orbit.enableDamping=false;orbit.minZoom=.16;orbit.maxZoom=7.5;orbit.minPolarAngle=.12;orbit.maxPolarAngle=Math.PI*.74;orbit.rotateSpeed=.7;orbit.zoomSpeed=1.0;
    orbit.addEventListener('change',draw);orbit.addEventListener('start',stopMove);
    resize(true);changeView('access',false);
    new ResizeObserver(()=>resize()).observe(viewport);
    const ray=new THREE.Raycaster();
    const hit=(event)=>{
      const rect=canvas.getBoundingClientRect();
      const pt=new THREE.Vector2(((event.clientX-rect.left)/rect.width)*2-1,1-((event.clientY-rect.top)/rect.height)*2);
      ray.setFromCamera(pt,camera);
      if(view==='access'){
        const overlayHit=accessLayer.pick(ray);if(overlayHit)return overlayHit;
        if(accessUI.phase()!=='access'){
          const block=replayLayer.pick(ray);
          if(block)return {accessNode:block.output?'output':'input-'+block.index};
        }
        const id=window.COMPANY_ACCESS.profiles[accessUI.profile()].evidenceId;
        if(accessUI.phase()==='answer' && ray.intersectObjects(model.pickables,false).some(h=>h.object.userData.id===id))
          return {accessNode:'delivered'};
        return null;
      }
      if(view==='replay'){
        const picked=replayLayer.pick(ray);if(picked)return picked;
        const hit=ray.intersectObjects(model.pickables,false).find(h=>replayUI.current().evidenceSourceIds.includes(h.object.userData.id));
        if(hit)return {index:replayUI.current().input.findIndex(b=>b.sourceIds.includes(hit.object.userData.id))};
        return null;
      }
      const matches=ray.intersectObjects(model.pickables,false);
      const visible=matches.find(entry=>partVisible(entry.object.userData.id));return visible?visible.object.userData.id:null;
    };
    const activePointers=new Set(); let start=null;
    canvas.addEventListener('pointerdown',event=>{
      activePointers.add(event.pointerId);if(activePointers.size===1 && event.button===0){start={x:event.clientX,y:event.clientY,id:event.pointerId,valid:true};} else start=null;
      canvas.classList.add('grabbing');
    });
    canvas.addEventListener('pointermove',event=>{
      if(start && Math.hypot(event.clientX-start.x,event.clientY-start.y)>6)start.valid=false;
      if(!activePointers.size && event.pointerType==='mouse')canvas.style.cursor=hit(event)?'pointer':'grab';
    });
    canvas.addEventListener('pointerup',event=>{
      activePointers.delete(event.pointerId);if(!activePointers.size) canvas.classList.remove('grabbing');
      if(start && start.valid && start.id===event.pointerId && Math.hypot(event.clientX-start.x,event.clientY-start.y)<7) {
        const id=hit(event);
        if(typeof id==='string')inspect(id);
        else if(id?.accessNode){
          accessUI.inspect(id.accessNode);
          if(id.accessNode.startsWith('input-'))replayLayer.physical.select(Number(id.accessNode.slice(6)));
          if(id.accessNode==='output')replayLayer.physical.select('output');
          draw();
        }else if(id)replayUI.setBlock(id.output?'output':id.overflow?'overflow':id.index,true);
      } start=null;
    });
    canvas.addEventListener('pointercancel',event=>{activePointers.delete(event.pointerId);start=null;canvas.classList.remove('grabbing');});
    canvas.addEventListener('keydown',event=>{
      if(event.key==='Home'){event.preventDefault();changeView(['access','replay'].includes(view)?view:'overview');return;}
      if(['+','=','-'].includes(event.key)){event.preventDefault();zoom(event.key==='-'?1/1.2:1.2);return;}
      if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(event.key))return;
      event.preventDefault();stopMove();
      const spherical=new THREE.Spherical().setFromVector3(camera.position.clone().sub(orbit.target));
      if(event.key==='ArrowRight')spherical.theta+=.11;if(event.key==='ArrowLeft')spherical.theta-=.11;
      if(event.key==='ArrowUp')spherical.phi-=.09;if(event.key==='ArrowDown')spherical.phi+=.09;
      spherical.phi=THREE.MathUtils.clamp(spherical.phi,orbit.minPolarAngle,orbit.maxPolarAngle);
      camera.position.copy(orbit.target).add(new THREE.Vector3().setFromSpherical(spherical));orbit.update();draw();
    });
    booted=true;draw();
    // The script-free preview can be taller than the interactive stage on a phone.
    // Fit against the live layout after the first successful WebGL draw.
    if(page.classList.contains('webgl-ready')){resize(true);changeView('access',false);}
    if(matchMedia('(pointer:coarse)').matches)$('gesture').textContent='Drag to orbit · Pinch to zoom';
  }
  function fallback(error) {
    console.warn('3D viewer unavailable',error);booted=false;model=null;orbit=null;
    stopMove();page.classList.remove('webgl-ready');
    if(canvas)canvas.hidden=true;
  }
  replayUI=window.createCompanyReplayUI((run,f)=>{
    const nativeRoute=$('rs-'+run.id),nativeCall=$('rs-'+run.id+'-'+f.call);
    if(nativeRoute && nativeCall){nativeRoute.checked=true;nativeCall.checked=true;}
    page.classList.toggle('capture-text',!!run.imported);
    if(!page.classList.contains('webgl-ready') && run.imported){
      view='replay';$('still-replay').checked=true;
      document.querySelector('.app').classList.add('is-replay');
      for(const id of ['r-tools','r-inspect'])$(id).hidden=false;
    }
    if(view!=='replay')return;
    if(replayLayer){replayLayer.show(f);draw();}
    $('r-mode').textContent=run.synthetic?'Illustrative run':'Imported capture';
  },choice=>{
    if(view==='replay' && replayLayer){replayLayer.physical.select(choice);draw();}
  });
  accessUI=window.createAccessUI((profile,phase)=>{
    const person=$('sa-who-'+profile),step=$('sa-phase-'+phase);
    if(person && step){person.checked=true;step.checked=true;}
    if(view==='access'){displayAccess();draw();}
  });
  applySelect('claim');replayUI.render();accessUI.render();
  try { initialize(); } catch(error){fallback(error);}
  page.classList.add('controls-ready');
})();
