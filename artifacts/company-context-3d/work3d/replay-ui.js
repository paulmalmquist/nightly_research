/* One inference per frame. The caller's observed fields stay separate from display annotations. */
window.createCompanyReplayUI = function(onFrame,onBlock) {
  const $=id=>document.getElementById(id);
  const examples=window.COMPANY_TRACES;
  let runs=examples.slice(), run=runs[0], index=1, block=null;
  const create=(tag,cls,txt)=>{
    const el=document.createElement(tag);if(cls)el.className=cls;if(txt!==undefined)el.textContent=txt;return el;
  };
  const pretty=v=>typeof v==='string'?v:JSON.stringify(v,null,2);
  const names={result:'BigQuery inspection row',ticket:'Jira reinspection ticket',kb:'Supplier quality case file',metric:'Approved pass-rate definition'};
  const sourceName=id=>names[id]||window.TRACE_DETAILS[id]?.title||id;
  const current=()=>run.calls[index];
  function note(label,value) {
    const row=create('div','r-row');row.append(create('dt','',label),create('dd','',value));return row;
  }
  function putStatus() {
    const f=current(),isExample=run.synthetic===true,entries=f.evidenceSourceIds||[],refs=f.referencedSourceIds||[];
    const rows=[];
    if(entries.length)rows.push(note(isExample?'Source content':'Mapped source content',entries.map(sourceName).join(', ')));
    else if(isExample)rows.push(note('Source content','No company record in this request'));
    else rows.push(note('Source mapping','No source association supplied for this call'));
    if(refs.length)rows.push(note('References only',refs.map(sourceName).join(', ')));
    const cites=(f.response?.content||[]);const blocks=Array.isArray(cites)?cites:[];
    const count=blocks.reduce((n,b)=>n+(Array.isArray(b?.citations)?b.citations.length:0),0);
    rows.push(note('Response citations',!f.response?'Output unavailable':count?String(count)+' explicit citation'+(count>1?'s':''):'None in supplied response'));
    $('r-status').replaceChildren(...rows);
  }
  function setBlock(choice,fromScene=false) {
    const f=current(); if(choice==='overflow') {choice=Math.min(5,f.input.length-1);}
    block=choice;
    const result=choice==='output',entry=result?f.output:f.input[choice];
    $('r-item-label').textContent=entry?(result?'Output · ':'Input · ')+entry.label:'Input block';
    $('r-item-text').textContent=entry?.text||'No block captured.';
    $('r-item').hidden=!entry;
    $('r-blocks').querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',String(!result&&i===choice)));
    $('r-output').setAttribute('aria-pressed',String(result));
    onBlock?.(choice);
    if(fromScene && entry && matchMedia('(min-width:731px)').matches)$('r-item').scrollIntoView({block:'nearest'});
  }
  function render() {
    const f=current(), isExample=run.synthetic===true;
    $('r-mode').textContent=isExample?'Illustrative run':'Imported capture';
    $('r-type').textContent=isExample?'Illustrative model call':'Captured request fields';
    $('r-question').textContent=run.question||run.label;
    $('r-number').textContent='Call '+(index+1)+' of '+run.calls.length;
    $('r-prev').disabled=index===0;$('r-next').disabled=index===run.calls.length-1;
    $('r-prompt').textContent=run.question||run.label;
    $('r-call-kind').textContent=f.output.label;
    const opts=run.calls.map((c,i)=>new Option('Call '+(i+1)+' · '+c.output.label,String(i)));
    $('r-call').replaceChildren(...opts);$('r-call').value=String(index);$('r-run').value=run.id;
    const inputs=f.input.map((entry,i)=>{
      const el=create('button','r-chip',entry.label);el.type='button';el.dataset.role=entry.role;
      el.onclick=()=>setBlock(i);return el;
    });
    $('r-blocks').replaceChildren(...inputs);
    $('r-output').textContent=f.output.label==='Tool request'
      ?((f.response?.content||[]).find(b=>b.type==='tool_use')?.name||'Tool request')
      :f.output.text || f.output.label;
    $('r-request').textContent=pretty(f.request);
    $('r-response').textContent=f.response?pretty(f.response):'No response included for this call.';
    const host=(run.hostEvents||[]).find(evt=>evt.afterCall===f.call||evt.beforeCall===f.call);
    $('r-host-event').hidden=!host;
    if(host)$('r-host-json').textContent=pretty(host);
    $('r-capture-note').textContent=isExample?'Synthetic messages for this company knowledge model.':'Shows fields supplied in this local file. Provider-internal inputs are unobserved.';
    putStatus();onFrame(run,f);
    const relevant=f.input.findLastIndex?f.input.findLastIndex(b=>b.role==='user_tool_result'):f.input.map(b=>b.role).lastIndexOf('user_tool_result');
    const user=f.input.findIndex(b=>b.role==='user');
    setBlock(relevant>=0?relevant:user>=0?user:f.input.length?0:'output');
  }
  function populate() {
    $('r-run').replaceChildren(...runs.map(r=>new Option(r.label,r.id)));
  }
  function choose(id,call=0) {
    const dest=runs.find(v=>v.id===id);
    if(!dest)return;run=dest;index=Math.max(0,Math.min(call,run.calls.length-1));render();
  }
  populate();
  $('r-run').onchange=e=>{choose(e.target.value,index);};
  $('r-call').onchange=e=>{index=Number(e.target.value);render();};
  $('r-prev').onclick=()=>{if(index>0){index--;render();}};
  $('r-next').onclick=()=>{if(index+1<run.calls.length){index++;render();}};
  $('r-output').onclick=()=>setBlock('output');
  const trigger=$('r-file');
  $('r-import').onclick=()=>trigger.click();
  $('r-static-import').onclick=()=>trigger.click();
  let pendingFile=0;
  trigger.onchange=async()=>{
    const file=trigger.files[0];if(!file)return;
    const sequence=++pendingFile;
    try{
      const raw=await file.text();
      const data=JSON.parse(raw);
      const captured=window.importCompanyTrace(data);
      if(sequence!==pendingFile)return;
      runs=[...examples,captured];populate();$('r-error').textContent='';$('r-static-error').textContent='';choose(captured.id,0);
    } catch(e){
      if(sequence===pendingFile){
        const reason=e instanceof SyntaxError?'This file is not valid JSON.':e.message;
        $('r-error').textContent=reason;$('r-static-error').textContent=reason;
      }
    }
    trigger.value='';
  };
  $('r-template').onclick=()=>{
    const data=window.makeCompanyCaptureExample();const link=document.createElement('a');
    const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
    link.href=url;link.download='company-call-capture-example.json';document.body.append(link);link.click();link.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1500);
  };
  return {current,run:()=>run,index:()=>index,render,choose,setBlock,block:()=>block};
};
