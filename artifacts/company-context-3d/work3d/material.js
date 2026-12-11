/* Texture artwork is drawn locally so labels and source marks stay crisp offline. */
(function () {
  "use strict";
  const ink = "#172d32", softInk = "#52666a", jade = "#12675d", pale = "#fffdf5";
  const lavender = "#e5dff1", purple = "#514368";
  const brands = {
    slack: ["Slack", "#f7e7c8"],
    jira: ["Jira", "#cce9e1"],
    bigquery: ["BigQuery", "#d4e9f1"],
    confluence: ["Confluence", "#dedff1"]
  };
  const papers = {
    thread: ["slack", "Quality thread", "Reinspection update"],
    ticket: ["jira", "Reinspection ticket", "R42  ·  Accepted"],
    result: ["bigquery", "Inspection results", "A17  ·  R42  ·  PASS"],
    procedure: ["confluence", "Receiving procedure", "Inspection checklist"]
  };
  const namespaces = {
    org: "Org", team: "Team", personal: "Personal",
    kb: "Supplier quality KB", notes: "Notes", memory: "Memory",
    claim: "passed", lot: "Lot A17", inspection: "Reinspection R42"
  };
  const wall = {
    mart: ["bigquery", "BigQuery", "Marts"],
    model: ["dbt", "dbt", "Semantic models"],
    metric: ["openmetadata", "OpenMetadata", "Approved metrics"]
  };
  const mono = '"Courier New",monospace';
  const sans = 'Arial,"Helvetica Neue",sans-serif';

  function rect(ctx,x,y,w,h,color,r=0) {
    ctx.fillStyle=color;
    if(!r){ctx.fillRect(x,y,w,h);return;}
    const t=Math.min(r,w/2,h/2);
    ctx.beginPath();
    ctx.moveTo(x+t,y);ctx.arcTo(x+w,y,x+w,y+h,t);ctx.arcTo(x+w,y+h,x,y+h,t);
    ctx.arcTo(x,y+h,x,y,t);ctx.arcTo(x,y,x+w,y,t);ctx.closePath();ctx.fill();
  }
  function stroke(ctx,pts,color,width=3) {
    ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);
    pts.slice(1).forEach(p=>ctx.lineTo(p[0],p[1]));
    ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineCap="round";ctx.lineJoin="round";ctx.stroke();
  }
  function poly(ctx,pts,color) {
    ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);pts.slice(1).forEach(p=>ctx.lineTo(p[0],p[1]));ctx.closePath();ctx.fillStyle=color;ctx.fill();
  }
  function dot(ctx,x,y,r,color) { ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=color;ctx.fill();}
  function text(ctx,s,x,y,size,opts={}) {
    const w=opts.weight||650, family=opts.mono?mono:sans;
    let px=size;
    ctx.font=w+" "+px+"px "+family;
    while(opts.max && ctx.measureText(s).width>opts.max && px>10){px--;ctx.font=w+" "+px+"px "+family;}
    ctx.textBaseline="middle";ctx.textAlign=opts.align||"left";ctx.fillStyle=opts.color||ink;ctx.fillText(s,x,y);
  }
  function mark(ctx,kind,x,y,size) {
    ctx.save();ctx.translate(x,y);ctx.scale(size/100,size/100);
    if(kind==="slack"){
      [["#36c5f0",0],["#2eb67d",1],["#ecb22e",2],["#e01e5a",3]].forEach(([color,k])=>{
        ctx.save();ctx.translate(50,50);ctx.rotate(k*Math.PI/2);ctx.translate(-50,-50);
        rect(ctx,7,33,44,15,color,7);rect(ctx,30,10,17,17,color,7);ctx.restore();
      });
    } else if(kind==="bigquery"){
      poly(ctx,[[26,7],[75,7],[99,50],[75,92],[26,92],[1,50]],"#3779d2");
      ctx.beginPath();ctx.arc(48,46,19,0,Math.PI*2);ctx.strokeStyle="#fff";ctx.lineWidth=5;ctx.stroke();
      stroke(ctx,[[62,61],[74,73]],"#fff",6);
      rect(ctx,38,46,4,8,"#fff");rect(ctx,46,36,4,18,"#fff");rect(ctx,54,40,4,14,"#fff");
    } else if(kind==="jira"){
      poly(ctx,[[50,2],[98,50],[50,98],[2,50]],"#1674d9");
      poly(ctx,[[50,2],[98,50],[73,50],[49,26],[26,50],[2,50]],"#1a88fb");
      poly(ctx,[[50,27],[73,50],[50,73],[27,50]],"#f7fbff");
    } else if(kind==="confluence"){
      ctx.fillStyle="#1867c6";ctx.beginPath();ctx.moveTo(15,26);ctx.quadraticCurveTo(32,18,50,34);ctx.quadraticCurveTo(69,47,86,11);ctx.lineTo(98,31);ctx.quadraticCurveTo(80,78,51,59);ctx.quadraticCurveTo(35,47,27,51);ctx.closePath();ctx.fill();
      ctx.save();ctx.translate(100,100);ctx.rotate(Math.PI);ctx.fillStyle="#1259b8";ctx.beginPath();ctx.moveTo(15,26);ctx.quadraticCurveTo(32,18,50,34);ctx.quadraticCurveTo(69,47,86,11);ctx.lineTo(98,31);ctx.quadraticCurveTo(80,78,51,59);ctx.quadraticCurveTo(35,47,27,51);ctx.closePath();ctx.fill();ctx.restore();
    } else if(kind==="dbt"){
      stroke(ctx,[[13,14],[82,82]],"#e4744c",22);stroke(ctx,[[85,15],[17,86]],"#e4744c",22);
      dot(ctx,50,49,10,"#fff9f5");
    } else if(kind==="openmetadata"){
      poly(ctx,[[50,1],[94,23],[50,46],[7,23]],"#8755bd");
      poly(ctx,[[7,30],[46,51],[46,97],[7,75]],"#7250a7");
      poly(ctx,[[55,51],[94,30],[94,75],[55,97]],"#533584");
      poly(ctx,[[51,12],[72,23],[51,34],[30,23]],"#e8dfef");
    }
    ctx.restore();
  }
  function source(ctx,id,w,h){
    const [label,bg]=brands[id];rect(ctx,0,0,w,h,bg);
    const compact=id==="confluence";
    const fs=compact?67:label.length<6?94:79;ctx.font="750 "+fs+"px "+sans;
    const icon=compact?76:92,gap=16,sum=ctx.measureText(label).width+icon+gap;
    const start=Math.max(compact?108:8,(w-sum)/2);
    mark(ctx,id,start,h/2-icon/2,icon);
    text(ctx,label,start+icon+gap,h/2+3,fs,{weight:740,max:w-start-icon-gap-8});
  }
  function doc(ctx,id,w,h){
    const [brand,title,detail]=papers[id];
    const live=id==="ticket"||id==="result";
    rect(ctx,0,0,w,h,pale);
    mark(ctx,brand,29,24,58);
    text(ctx,brands[brand][0],108,54,35,{color:softInk,weight:550,max:330});
    const titles={ticket:["Reinspection","ticket"],result:["Inspection","results"],thread:["Quality","thread"],procedure:["Receiving","procedure"]};
    titles[id].forEach((v,i)=>text(ctx,v,27,122+i*64,64,{weight:750,max:w-64}));
    rect(ctx,28,233,w-57,2,"#c8cec7");
    if(id==="thread"){
      dot(ctx,44,270,13,"#b6bdc2");rect(ctx,71,258,237,8,"#98a7a9",4);rect(ctx,71,276,319,7,"#c6cdcb",3);
      dot(ctx,44,317,13,"#d3bab1");rect(ctx,71,307,255,8,"#a5afb0",4);rect(ctx,71,325,149,7,"#c6cdcb",3);
      text(ctx,detail,28,h-52,34,{color:softInk,max:w-55});
    } else if(id==="procedure"){
      for(let i=0;i<3;i++){rect(ctx,30,258+i*36,15,15,"#c9cfbd",3);stroke(ctx,[[32,265+i*36],[36,269+i*36],[43,261+i*36]],"#647c6e",2);rect(ctx,62,261+i*36,[342,290,319][i],8,"#adb9b5",4);}
      text(ctx,detail,28,h-52,34,{color:softInk,max:w-55});
    } else {
      text(ctx,id==="result"?"Inspection record":"Resolution",28,277,35,{color:softInk,weight:540});
      rect(ctx,28,318,w-57,2,"#d8dcd2");
    }
  }
  function glyph(ctx,id,x,y,size,color){
    ctx.save();ctx.translate(x,y);ctx.scale(size/100,size/100);
    if(id==="team"||id==="personal"){
      dot(ctx,50,29,16,color);ctx.fillStyle=color;ctx.beginPath();ctx.arc(50,81,34,Math.PI,0);ctx.fill();
      if(id==="team"){dot(ctx,16,37,10,color);dot(ctx,84,37,10,color);rect(ctx,4,55,17,10,color,4);rect(ctx,79,55,17,10,color,4);}
    }else if(id==="org"){
      stroke(ctx,[[13,88],[13,32],[50,11],[87,32],[87,88],[13,88]],color,7);
      for(const xx of [29,49,69])for(const yy of [39,57])rect(ctx,xx-4,yy,8,9,color,1);
      rect(ctx,44,71,12,16,color);
    }else if(id==="notes"){
      stroke(ctx,[[14,12],[85,12],[85,84],[74,96],[14,96],[14,12]],color,6);
      for(let i=0;i<3;i++)stroke(ctx,[[28,36+i*17],[i===2?57:71,36+i*17]],color,5);
    }else if(id==="kb"){
      stroke(ctx,[[5,18],[26,15],[50,24],[73,15],[95,18],[95,79],[72,76],[50,87],[27,76],[5,79],[5,18]],color,6);stroke(ctx,[[50,25],[50,86]],color,6);
    }else if(id==="memory"){
      const ns=[[16,65],[47,24],[84,51],[59,85]];
      stroke(ctx,[ns[0],ns[1],ns[2],ns[3],ns[0]],color,5);stroke(ctx,[ns[1],ns[3]],color,4);
      ns.forEach(p=>dot(ctx,p[0],p[1],8,color));
    }
    ctx.restore();
  }
  function nameplate(ctx,id,w,h){
    const selected=["team","kb","claim"].includes(id);
    const bg=selected?jade:(id==="lot"||id==="inspection")?"#edf5ed":"#e9eae2",fg=selected?"#fffdf4":ink;
    rect(ctx,0,0,w,h,bg);
    if(id==="inspection"){
      text(ctx,"Reinspection",w/2,h*.35,83,{weight:750,color:fg,max:w-28,align:"center"});
      text(ctx,"R42",w/2,h*.73,101,{weight:800,color:fg,max:w-28,align:"center"});
      return;
    }
    const hasIcon=["org","team","personal","kb"].includes(id);
    if(hasIcon) {
      const label=namespaces[id],fs=id==="kb"?64:104,s=70,g=15;
      ctx.font="780 "+fs+"px "+sans;const start=Math.max(9,(w-ctx.measureText(label).width-s-g)/2);
      glyph(ctx,id,start,h/2-s/2,s,selected?"#c3e8d9":"#54726d");
      text(ctx,label,start+s+g,h/2+3,fs,{weight:780,color:fg,max:w-start-s-g-8});
    } else text(ctx,namespaces[id],w/2,h/2+2,116,{weight:800,color:fg,max:w-22,align:"center"});
  }
  function atlasPage(ctx,id,w,h){
    const left=id==="kb-left",near=left?w:0,far=left?w-66:66;
    rect(ctx,0,0,w,h,"#fbf4dd");
    const gutter=ctx.createLinearGradient(near,0,far,0);
    gutter.addColorStop(0,"rgba(107,87,51,.22)");
    gutter.addColorStop(1,"rgba(107,87,51,0)");
    ctx.fillStyle=gutter;ctx.fillRect(Math.min(near,far),0,66,h);
    const x=left?30:49;
    if(left){
      text(ctx,"KNOWLEDGE BASE",x,50,34,{color:"#37584c",weight:750,max:w-80});
      rect(ctx,x,89,w-100,3,"#568071");
      text(ctx,"Supplier",x,175,116,{color:"#163f36",weight:760,max:w-83});
      text(ctx,"quality",x,289,116,{color:"#163f36",weight:760,max:w-83});
      rect(ctx,x,h-68,w*.48,5,"#708e73",2);rect(ctx,x,h-50,w*.32,4,"#adba9a",2);
    }else{
      text(ctx,"Claim index",x,68,76,{color:"#233d35",weight:740,max:w-90});
      rect(ctx,x,126,w-82,3,"#91a08a");
      text(ctx,"A17 / R42",x,206,88,{color:"#155e4e",weight:730,mono:true,max:w-92});
      rect(ctx,x,265,w-82,2,"#bbc5b0");
      mark(ctx,"jira",x,306,56);text(ctx,"Jira",x+68,337,45,{color:"#3e5a50",weight:650});
      mark(ctx,"bigquery",x,375,56);text(ctx,"BigQuery",x+68,406,45,{color:"#3e5a50",weight:650});
    }
  }
  function looseNote(ctx,w,h){
    rect(ctx,0,0,w,h,"#fff8dd");
    rect(ctx,40,27,53,9,"#d5ba70",4);
    text(ctx,"Notes",36,h*.34,120,{weight:740,color:"#443f2b",max:w-60});
    [[.76,.66],[.62,.79],[.39,.9]].forEach(([length,dy])=>{
      stroke(ctx,[[42,h*dy],[w*length*.47,h*dy-2],[w*length,h*dy+1]],"#9c987b",4);
    });
  }
  function memoryStrip(ctx,w,h){
    rect(ctx,0,0,w,h,"#e0ece4");
    text(ctx,"Memory",w/2,h/2,111,{weight:770,color:"#2f524a",max:w-32,align:"center"});
  }
  function excerpt(ctx,id,w,h){
    rect(ctx,0,0,w,h,"#c8f2df");rect(ctx,0,0,12,h,"#188874");
    const s=id==="ticket-chunk"?"R42 · Accepted":"A17 · R42 · PASS";
    text(ctx,s,w/2+6,h/2+2,75,{weight:780,color:"#105847",max:w-40,align:"center"});
  }
  function semantic(ctx,id,w,h){
    const [brand,title,role]=wall[id];rect(ctx,0,0,w,h,lavender);
    mark(ctx,brand,24,17,49);
    text(ctx,title,89,44,47,{weight:750,max:w-110,color:"#302945"});
    text(ctx,role,26,98,34,{weight:550,color:"#605572",max:w-50});
    rect(ctx,24,127,w-48,2,"#b7aec6");
    if(id==="mart"){
      rect(ctx,23,143,w-46,57,"#f5f3f6",6);rect(ctx,23,143,6,57,"#81729c",3);
      text(ctx,"A17   R42   PASS",42,172,40,{weight:680,mono:true,color:purple,max:w-75});
      text(ctx,"One row per reinspection",25,232,34,{color:purple,weight:540,max:w-50});
    }else if(id==="model"){
      const cy=165;rect(ctx,26,cy-11,35,21,"#b5a7c9",4);rect(ctx,26,cy+24,35,21,"#b5a7c9",4);
      stroke(ctx,[[61,cy],[89,cy],[102,cy+15],[115,cy+15]],"#837297",3);stroke(ctx,[[61,cy+34],[89,cy+34],[102,cy+15]],"#837297",3);
      rect(ctx,116,cy-1,51,32,"#75628e",7);text(ctx,"÷",141,cy+16,31,{weight:650,color:"#ffffff",align:"center"});
      text(ctx,"Passed ÷ completed",188,cy+18,43,{color:purple,weight:660,max:w-210});
    }else{
      dot(ctx,49,188,22,"#297763");stroke(ctx,[[39,188],[46,195],[60,180]],"#fffdf4",4.5);
      text(ctx,"Reinspection pass rate",88,188,41,{color:purple,weight:660,max:w-108});
    }
  }
  window.traceFaceTexture=function(THREE,id){
    const isPaper=Object.prototype.hasOwnProperty.call(papers,id);
    const isWall=Object.prototype.hasOwnProperty.call(wall,id);
    const isBrand=Object.prototype.hasOwnProperty.call(brands,id);
    const isAtlas=id==="kb-left"||id==="kb-right",isChunk=id==="ticket-chunk"||id==="result-chunk";
    const width=600,height=isChunk||id==="memory"?150:isAtlas?461:id==="notes"?385:isPaper?444:isWall?267:isBrand?261:249,scale=2;
    const canvas=document.createElement("canvas");canvas.width=width*scale;canvas.height=height*scale;
    const ctx=canvas.getContext("2d");ctx.scale(scale,scale);
    if(isAtlas)atlasPage(ctx,id,width,height);
    else if(isChunk)excerpt(ctx,id,width,height);
    else if(id==="notes")looseNote(ctx,width,height);
    else if(id==="memory")memoryStrip(ctx,width,height);
    else if(isPaper)doc(ctx,id,width,height);
    else if(isWall)semantic(ctx,id,width,height);
    else if(isBrand)source(ctx,id,width,height);
    else nameplate(ctx,id,width,height);
    const tex=new THREE.CanvasTexture(canvas);
    if(THREE.SRGBColorSpace!==undefined)tex.colorSpace=THREE.SRGBColorSpace;
    else if(THREE.sRGBEncoding!==undefined)tex.encoding=THREE.sRGBEncoding;
    tex.anisotropy=4;
    return tex;
  };
})();
