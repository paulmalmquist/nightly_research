/* Request inspection model. Coordinates are local to the supplied container. */
window.buildReplayScene = function buildReplayScene(T, container) {
  const group = new T.Group();
  group.name = "Model call replay";
  container.add(group);

  const geometryPool = new Map(), materialPool = new Map();
  const dynamicResources = new Set(), pickables = [], selectionRims = [];
  const ports = [];
  const vector = (x,y,z) => new T.Vector3(x,y,z);
  const trayWidth = 6.92, trayMinX = -5.26, backZ = -1.75;
  const trayMiddleX = trayMinX + trayWidth/2, blockWidth=2.15, blockDepth=1.03;
  const outputX=4.04, outputZ=-.14;
  let active, disposalComplete=false, requestState=null;
  let outputPort, overflowPort;
  const root2D = (x,y,z) => {
    const g = new T.Group();
    g.position.set(x,y,z);
    g.rotation.x=-Math.PI/2;
    return g;
  };
  const colors = {
    trayEdge:0x92a098, trayBase:0xe4e8dc, rim:0x81978b,
    action:0x629585, retrieval:0x579b87, metric:0x9484a8,
    output:0xb17128, outputBase:0xb99b66, arrow:0xb78c4d
  };
  function material(color) {
    if(!materialPool.has(color)) materialPool.set(color,new T.MeshStandardMaterial({color,roughness:.75,metalness:.035}));
    return materialPool.get(color);
  }
  function geometry(name,create) {
    if(!geometryPool.has(name)) geometryPool.set(name,create());
    return geometryPool.get(name);
  }
  function rounded(w,h,r=.08,cut=0) {
    const s=new T.Shape(), x=w/2, y=h/2;
    s.moveTo(-x+r,-y);s.lineTo(x-r,-y);s.quadraticCurveTo(x,-y,x,-y+r);
    if(cut) {s.lineTo(x,y-cut);s.lineTo(x-cut,y);}
    else {s.lineTo(x,y-r);s.quadraticCurveTo(x,y,x-r,y);}
    s.lineTo(-x+r,y);s.quadraticCurveTo(-x,y,-x,y-r);
    s.lineTo(-x,-y+r);s.quadraticCurveTo(-x,-y,-x+r,-y);s.closePath();return s;
  }
  function mesh(parent,geo,mat,name,pick) {
    const m=new T.Mesh(geo,mat);m.name=name;
    if(pick!==undefined) {
      if(pick==="output")m.userData.outputBlock=true;
      else if(pick==="overflow") m.userData.overflowBlock=true;
      else m.userData.blockIndex=pick;
      pickables.push(m);
    }
    m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;
  }
  function body(parent,key,shape,deep,bevel,color,name,z=0,pick) {
    const geo=geometry(key,()=>new T.ExtrudeGeometry(shape,{
      depth:deep,steps:1,bevelEnabled:bevel>0,bevelSize:bevel,
      bevelThickness:bevel,bevelSegments:2,curveSegments:12
    }));
    const m=mesh(parent,geo,material(color),name,pick);m.position.z=z;return m;
  }
  function textured(parent,key,shape,w,h,z,texture,name,pick) {
    const geo=geometry("face:"+key,()=>{
      const geo=new T.ShapeGeometry(shape,14), pos=geo.attributes.position,uv=geo.attributes.uv;
      for(let i=0;i<pos.count;i++)uv.setXY(i,pos.getX(i)/w+.5,pos.getY(i)/h+.5);
      return geo;
    });
    const mat=new T.MeshBasicMaterial({map:texture,toneMapped:false});
    dynamicResources.add(mat);dynamicResources.add(texture);
    const m=mesh(parent,geo,mat,name,pick);m.position.z=z;m.castShadow=false;m.receiveShadow=false;
    return m;
  }
  function selection(g,shape,w,h,z,which) {
    const points=shape.getPoints(18).map(p=>vector(p.x,p.y,z));
    const key='rim:'+which+':'+w+'x'+h;
    const geo=geometry(key,()=>new T.BufferGeometry().setFromPoints(points));
    let mat=materialPool.get('selection');
    if(!mat){mat=new T.LineBasicMaterial({color:0xbf782a,toneMapped:false});materialPool.set('selection',mat);}
    const rim=new T.LineLoop(geo,mat);rim.name="Selected request block";
    rim.scale.set(1.018,1.045,1);rim.visible=false;g.add(rim);
    selectionRims.push({which,rim});
  }
  function canvasTexture(width,height,draw) {
    const c=document.createElement('canvas');c.width=width;c.height=height;
    draw(c.getContext('2d'),width,height);
    const texture=new T.CanvasTexture(c);
    if(T.SRGBColorSpace!==undefined)texture.colorSpace=T.SRGBColorSpace;
    else if(T.sRGBEncoding!==undefined)texture.encoding=T.sRGBEncoding;
    texture.anisotropy=4;return texture;
  }
  function type(ctx,txt,x,y,size,weight,color,align='left',mono=false) {
    ctx.font=weight+' '+size+'px '+(mono?'Consolas, "Courier New", monospace':'Arial, Helvetica, sans-serif');
    ctx.textAlign=align;ctx.textBaseline='middle';ctx.fillStyle=color;ctx.fillText(txt,x,y);
  }
  function labelLines(ctx,label,maxWidth,startSize,maxLines) {
    const incoming=String(label||'').trim().replace(/\s+/g,' ');
    const raw=incoming.length>90?incoming.slice(0,87)+'…':incoming;
    // Prefer two balanced lines for a long name. Long unbroken tool names
    // progressively shrink and retain the full tool identifier.
    let chosen;
    for(let size=startSize;size>=18;size-=2) {
      ctx.font='700 '+size+'px Arial, Helvetica, sans-serif';
      if(ctx.measureText(raw).width<=maxWidth)return {size,lines:[raw]};
      let words=raw.split(' '),best=null;
      if(maxLines>1)for(let i=1;i<words.length;i++) {
        const a=words.slice(0,i).join(' '),b=words.slice(i).join(' ');
        const wa=ctx.measureText(a).width,wb=ctx.measureText(b).width;
        if(Math.max(wa,wb)<=maxWidth && (!best || Math.abs(wa-wb)<best.delta))
          best={delta:Math.abs(wa-wb),lines:[a,b]};
      }
      if(best)return {size,lines:best.lines};
      chosen={size,lines:[raw]};
    }
    return chosen;
  }
  function multiline(ctx,label,x,center,area,startSize,color,maxLines=2) {
    const {size,lines}=labelLines(ctx,label,area,startSize,maxLines);
    const leading=size*1.08;
    lines.forEach((line,i)=>{
      ctx.font='700 '+size+'px Arial, Helvetica, sans-serif';ctx.textAlign='left';ctx.textBaseline='middle';
      ctx.fillStyle=color;ctx.fillText(line,x,center+(i-(lines.length-1)/2)*leading,area);
    });
  }
  function caption(block) {
    if(block.overflow)return {label:block.label,detail:"See the input list"};
    const role=block.role,ids=Array.isArray(block.sourceIds)?block.sourceIds:[];
    if(role==="system")return {label:"Instructions"};
    if(role==="user")return {label:/^User message$/i.test(block.label)?"User prompt":block.label};
    if(role==="tool_schema")return {label:/^get_(reinspection_row|case_file|metric_definition)$/.test(block.raw?.name||"")?"Lookup tool":"Tool schema"};
    if(role==="assistant_tool_use")return {label:"Prior tool request"};
    if(role==="user_tool_result"){
      let data=null;
      if(typeof block.raw?.content==="string" && block.raw.content.length<32768){
        try{data=JSON.parse(block.raw.content);}catch{}
      }
      if(ids.includes("metric"))return {label:"Metric definition",detail:typeof data?.numerator==="string" && typeof data?.denominator==="string" ? data.numerator+" ÷ "+data.denominator : typeof data?.name==="string"?data.name:""};
      if(ids.includes("result"))return {label:"Result row",detail:[data?.lot_id,data?.reinspection_id,data?.result].filter(v=>typeof v==="string").join(" · ")};
      if(ids.includes("kb"))return {label:"KB summary",detail:typeof data?.summary==="string"?data.summary:""};
      return {label:"Tool result"};
    }
    return {label:block.label||"Input block"};
  }
  function palette(block,frame) {
    const label=(String(block.label||'')+' '+String(block.role||'')).toLowerCase();
    if(block.overflow)return {bg:"#e7e8de",ink:"#4b584c",stamp:"#738074",edge:0x9da29a};
    if(block.role==="user_tool_result" || /metric definition|result row|summary|retrieved|tool result|tool output|lookup result|warehouse row|catalog entry|kb note/.test(label)){
      return (block.sourceIds||[]).includes("metric") || frame.kind==='metric'?
        {bg:"#e5deef",ink:"#392b50",stamp:"#65527e",edge:colors.metric}:
        {bg:"#d9eee1",ink:"#153e35",stamp:"#376f58",edge:colors.retrieval};
    }
    if(/tool request|assistant.*tool|lookup tool|tool schema|tool definition/.test(label))
      return {bg:"#e7eee4",ink:"#234436",stamp:"#577360",edge:colors.action};
    return {bg:"#faf7ec",ink:"#293b36",stamp:"#747c69",edge:0xabb5a2};
  }
  function tileTexture(text,order,pal) {
    return canvasTexture(768,368,(ctx,w,h)=>{
      ctx.fillStyle=pal.bg;ctx.fillRect(0,0,w,h);
      ctx.fillStyle=pal.stamp;ctx.fillRect(0,0,15,h);
      type(ctx,order===null?"…":String(order+1).padStart(2,'0'),44,65,53,650,pal.stamp,'left',true);
      ctx.fillStyle=pal.stamp;ctx.globalAlpha=.27;ctx.fillRect(45,107,71,4);ctx.globalAlpha=1;
      multiline(ctx,text.label,43,text.detail?189:222,w-86,76,pal.ink);
      if(text.detail)multiline(ctx,text.detail,45,295,w-90,37,pal.stamp,2);
    });
  }
  function headerTexture(n) {
    return canvasTexture(1490,148,(ctx,w,h)=>{
      ctx.fillStyle='#e3e7dc';ctx.fillRect(0,0,w,h);
      type(ctx,'Model input',25,75,83,700,'#233f35');
      type(ctx,'CALL '+n,w-24,77,52,650,'#576d5e','right',true);
    });
  }
  function outputExcerpt(block) {
    const raw=block?.raw;
    if(typeof raw==="string")return raw;
    const parts=Array.isArray(raw)?raw:(raw&&typeof raw==="object"?[raw]:[]);
    const tool=parts.find(p=>p?.type==="tool_use" && typeof p.name==="string");
    if(tool)return tool.name;
    const text=parts.find(p=>p?.type==="text" && typeof p.text==="string");
    return text?text.text:"";
  }
  function outTexture(label,excerpt) {
    return canvasTexture(815,536,(ctx,w,h)=>{
      ctx.fillStyle='#f6dfae';ctx.fillRect(0,0,w,h);
      ctx.fillStyle='#a56728';ctx.fillRect(0,0,18,h);
      type(ctx,'MODEL OUTPUT',48,84,40,650,'#774719','left',true);
      ctx.fillStyle='#c99d5e';ctx.fillRect(48,142,w-110,3);
      multiline(ctx,label,48,excerpt?239:315,w-104,76,'#4a311b');
      if(excerpt)multiline(ctx,excerpt,48,394,w-102,43,'#664524');
    });
  }
  function arrowShape() {
    const s=new T.Shape();s.moveTo(-.36,-.07);s.lineTo(.11,-.07);s.lineTo(.11,-.17);
    s.lineTo(.36,0);s.lineTo(.11,.17);s.lineTo(.11,.07);s.lineTo(-.36,.07);s.closePath();return s;
  }
  function disposeFrame() {
    if(requestState)group.remove(requestState);
    requestState=null;pickables.length=0;ports.length=0;selectionRims.length=0;outputPort=null;overflowPort=null;
    dynamicResources.forEach(resource=>resource.dispose());dynamicResources.clear();
  }
  function setFrame(frame) {
    if(disposalComplete) return;
    disposeFrame();
    if(!frame || !Array.isArray(frame.input)){group.visible=false;return;}
    group.visible=true;requestState=new T.Group();requestState.name='Call '+frame.call;
    group.add(requestState);
    const overflow=frame.input.length>6;
    const blocks=frame.input.slice(0,overflow?5:6).map(b=>typeof b==='string'?{label:b}:b||{});
    if(overflow)blocks.push({overflow:true,label:(frame.input.length-5)+" more inputs"});
    const rows=2,trayDepth=3.25;
    const trayCenterZ=backZ+trayDepth/2;
    const tray=root2D(trayMiddleX,-.07,trayCenterZ);requestState.add(tray);
    const deck=rounded(trayWidth,trayDepth,.15);
    body(tray,'tray:base:'+rows,deck,.095,.045,colors.trayEdge,'Request tray base');
    const deckTop=rounded(trayWidth-.11,trayDepth-.12,.115);
    body(tray,'tray:surface:'+rows,deckTop,.034,.018,colors.trayBase,'Request tray surface',.107);
    const backRail=rounded(trayWidth-.10,.105,.045);
    const rail=body(tray,'tray:rail',backRail,.196,.022,colors.rim,'Rear lip',.127);
    rail.position.y=trayDepth/2-.077;
    for(let i=-1;i<=1;i+=2) {
      const side=body(tray,'tray:side:'+rows,rounded(.075,trayDepth-.25,.03),.115,.015,colors.rim,'Side lip',.128);
      side.position.set(i*(trayWidth/2-.068),.0,.128);
    }
    const header=root2D(trayMiddleX,.121,backZ+.40);requestState.add(header);
    const hs=rounded(trayWidth-.37,.49,.045);
    textured(header,'header',hs,trayWidth-.37,.49,.005,headerTexture(frame.call||1),'Call header');
    blocks.forEach((block,i)=>{
      const col=i%3, row=Math.floor(i/3), x=trayMiddleX+(col-1)*2.227, z=backZ+1.30+row*1.16;
      const text=caption(block),g=root2D(x,.15,z),pick=block.overflow?"overflow":i;
      g.name=String(text.label||('Input '+(i+1)));
      if(block.overflow){g.userData.overflowBlock=true;g.userData.hiddenCount=frame.input.length-5;}
      else g.userData.blockIndex=i;
      requestState.add(g);
      const s=rounded(blockWidth,blockDepth,.077),pal=palette(block,frame);
      body(g,'tile',s,.08,.023,pal.edge,block.overflow?'Additional inputs':'Input card',0,pick);
      textured(g,'tile',s,blockWidth,blockDepth,.116,tileTexture(text,block.overflow?null:i,pal),'Input content',pick);
      selection(g,s,blockWidth,blockDepth,.137,pick);
      const port=new T.Object3D();port.name='Input origin';port.position.set(0,.39,.135);g.add(port);
      if(block.overflow)overflowPort=port;else ports[i]=port;
    });
    // This response object is separate from the tray and never enters the
    // ordered input collection for the same call.
    const output=root2D(outputX,.155,outputZ);requestState.add(output);
    output.name="Model output";output.userData.outputBlock=true;
    const ow=2.50,oh=1.64,shape=rounded(ow,oh,.09,.25);
    const pad=body(output,'out:back',shape,.050,.028,colors.outputBase,'Response backing',-.083,"output");
    pad.position.x=.045;pad.position.y=-.047;
    body(output,'out:body',shape,.138,.035,colors.output,'Output card',0,"output");
    const label=frame.output && frame.output.label ? String(frame.output.label):(Number(frame.call)===1?'Tool request':'Final answer');
    textured(output,'output',shape,ow,oh,.187,outTexture(label,outputExcerpt(frame.output)),'Output content',"output");
    selection(output,shape,ow,oh,.206,"output");
    outputPort=new T.Object3D();outputPort.name='Output origin';outputPort.position.set(ow/2-.18,0,.19);output.add(outputPort);
    const flow=root2D(2.208,.13,outputZ);requestState.add(flow);
    body(flow,'output:arrow',arrowShape(),.035,.015,colors.arrow,'Returned output');
    select(active);group.updateWorldMatrix(true,true);
  }
  function select(which) {
    active=which;selectionRims.forEach(({rim,which:id})=>{rim.visible=which===id;});
  }
  function inputAnchor(index,target) {
    return ports[index] ? ports[index].getWorldPosition(target||new T.Vector3()) : null;
  }
  function outputAnchor(target) {
    return outputPort ? outputPort.getWorldPosition(target||new T.Vector3()) : null;
  }
  function overflowAnchor(target) {
    return overflowPort ? overflowPort.getWorldPosition(target||new T.Vector3()) : null;
  }
  function dispose() {
    if(disposalComplete)return;
    disposeFrame();geometryPool.forEach(g=>g.dispose());materialPool.forEach(m=>m.dispose());
    geometryPool.clear();materialPool.clear();container.remove(group);disposalComplete=true;
  }
  group.visible=false;
  return {group,setFrame,pickables,select,inputAnchor,outputAnchor,overflowAnchor,dispose};
};
