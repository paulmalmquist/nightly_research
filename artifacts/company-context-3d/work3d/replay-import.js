/* Local conversion of captured Anthropic Messages JSON into replay frames. */
(() => {
  'use strict';

  const isObject = value => value !== null && typeof value === 'object' && !Array.isArray(value);
  const owns = (obj,key) => Object.prototype.hasOwnProperty.call(obj,key);
  const hiddenTypes = new Set(['thinking','redacted_thinking','reasoning','reasoning_content','reasoning_text','reasoning_summary']);
  function invalid(at,message) {
    throw new Error(at + ' ' + message);
  }
  function checkList(value,at) {
    if (!Array.isArray(value)) invalid(at,'must be an array.');
  }
  function rejectPrivateBlocks(root) {
    const pending=[root], seen=new WeakSet();
    while(pending.length) {
      const node=pending.pop();
      if (!node || typeof node!=='object' || seen.has(node)) continue;
      seen.add(node);
      if (hiddenTypes.has(node.type) || typeof node.thinking==='string' || owns(node,'reasoning_content') || owns(node,'redacted_thinking')) {
        throw new Error('This file includes private reasoning blocks. Export text and tool blocks only, then import the file again.');
      }
      for (const child of Object.values(node)) if (child && typeof child==='object') pending.push(child);
    }
  }
  function checkBlocks(value,at) {
    checkList(value,at);
    value.forEach((b,i)=>{
      const label=at+'['+i+']';
      if (!isObject(b)||typeof b.type!=='string'||!b.type.trim()) invalid(label,'needs a content block with a type.');
      if (b.type==='text' && typeof b.text!=='string') invalid(label+'.text','must be a string.');
      if (b.type==='tool_use' && (typeof b.id!=='string' || !b.id.trim() || typeof b.name!=='string' || !b.name.trim() || !isObject(b.input))) {
        invalid(label,'needs a tool_use id, name, and input object.');
      }
      if (b.type==='tool_result'){
        if(typeof b.tool_use_id!=='string' || !b.tool_use_id.trim()) invalid(label+'.tool_use_id','must identify the matching tool request.');
        if(owns(b,'content') && typeof b.content!=='string') checkBlocks(b.content,label+'.content');
      }
    });
  }
  function checkRequest(request,at) {
    if (!isObject(request)) invalid(at,'must be an Anthropic Messages request object.');
    checkList(request.messages,at+'.messages');
    if(!request.messages.length) invalid(at+'.messages','must contain at least one observed message.');
    request.messages.forEach((message,i)=>{
      const label=at+'.messages['+i+']';
      if (!isObject(message) || !['user','assistant'].includes(message.role)) invalid(label+'.role','must be user or assistant.');
      if (typeof message.content!=='string') checkBlocks(message.content,label+'.content');
    });
    if (owns(request,'system')&&typeof request.system!=='string') checkBlocks(request.system,at+'.system');
    if (owns(request,'tools')){
      checkList(request.tools,at+'.tools');
      request.tools.forEach((tool,i)=>{
        if(!isObject(tool) || typeof tool.name!=='string'||!tool.name.trim()) invalid(at+'.tools['+i+']','needs an observed tool definition with a name.');
      });
    }
  }
  function hasContent(result) {
    if(typeof result.content==='string') return result.content.trim().length>0;
    return Array.isArray(result.content) && result.content.some(block=>block.type==='text' ? block.text.trim().length>0 : Object.keys(block).some(k=>k!=='type'));
  }
  function mappings(request,refs,at) {
    const byId=Object.create(null);
    if(refs===undefined) return byId;
    checkList(refs,at);
    const occurrences=new Map();
    for(const message of request.messages){
      if(!Array.isArray(message.content))continue;
      for(const b of message.content){
        if(b.type==='tool_result') occurrences.set(b.tool_use_id,(occurrences.get(b.tool_use_id)||0)+1);
      }
    }
    refs.forEach((ref,i)=>{
      const label=at+'['+i+']';
      if (!isObject(ref) || !Number.isInteger(ref.messageIndex) || ref.messageIndex<0 ||
          !Number.isInteger(ref.blockIndex) || ref.blockIndex<0) invalid(label,'needs zero-based messageIndex and blockIndex fields.');
      const message=request.messages[ref.messageIndex];
      const block=message && Array.isArray(message.content) && message.content[ref.blockIndex];
      if (!block || message.role!=='user' || block.type!=='tool_result' || block.is_error || !hasContent(block)) {
        invalid(label,'must point to a delivered, nonempty, successful user tool_result in this call.');
      }
      if (typeof ref.toolUseId!=='string'||ref.toolUseId!==block.tool_use_id) invalid(label+'.toolUseId','must match the delivered result at that location.');
      if(occurrences.get(ref.toolUseId)!==1) invalid(label+'.toolUseId','appears on multiple results in this request and cannot be mapped unambiguously.');
      checkList(ref.nodeIds,label+'.nodeIds');
      if (!ref.nodeIds.length) invalid(label+'.nodeIds','must contain at least one explicit map node ID.');
      for (const id of ref.nodeIds) {
        if (typeof id!=='string'||!owns(window.TRACE_DETAILS||{},id)) invalid(label+'.nodeIds','contains a node ID outside this model.');
      }
      byId[ref.toolUseId]=Array.from(new Set([...(byId[ref.toolUseId]||[]),...ref.nodeIds]));
    });
    return byId;
  }
  function textContent(content){
    if(typeof content==='string')return content;
    if(Array.isArray(content))return content.filter(b=>b.type==='text').map(b=>b.text).join('\n');
    return '';
  }
  window.importCompanyTrace = function importCompanyTrace(inputObject) {
    if (!isObject(inputObject)) invalid('Capture','must be an object containing a calls array.');
    rejectPrivateBlocks(inputObject);
    checkList(inputObject.calls,'calls');
    if (!inputObject.calls.length) invalid('calls','must contain at least one observed model call.');
    if(owns(inputObject,'name') && typeof inputObject.name!=='string') invalid('name','must be a string.');
    const frames=inputObject.calls.map((entry,index)=>{
      const path='calls['+index+']';
      if (!isObject(entry)) invalid(path,'must contain a request.');
      checkRequest(entry.request,path+'.request');
      const response=entry.response===undefined?null:entry.response;
      if (response!==null){
        if(!isObject(response)) invalid(path+'.response','must be a response object, or omitted when its output was not captured.');
        if(typeof response.content!=='string') checkBlocks(response.content,path+'.response.content');
      }
      const byId=mappings(entry.request,entry.sourceRefs,path+'.sourceRefs');
      const frame=window.companyReplayFrame(index+1,entry.request,response,{sourceIdsByToolUse:byId});
      frame.sourceMode=frame.evidenceSourceIds.length?'mapped':'unmapped';
      return frame;
    });
    const last=frames[frames.length-1];
    const questionMessage=frames[0].request.messages.slice().reverse().find(m=>m.role==='user' && textContent(m.content).trim());
    const label=(inputObject.name||'').trim() || 'Imported capture';
    return {
      id:'imported',label,captureName:label,kind:'Imported capture',imported:true,
      question:questionMessage?textContent(questionMessage.content):'User prompt not captured',
      answer:last.kind==='Final answer'?textContent(last.response.content):'',
      evidenceId:last.evidenceSourceIds[0] || null,
      calls:frames,hostEvents:[],
      sourceMode:frames.some(f=>f.sourceMode==='mapped')?'mapped':'unmapped'
    };
  };

  window.makeCompanyCaptureExample = () => ({
    name:'Illustrative capture · reinspection R42',
    calls:[{
      request:{
        messages:[
          {role:'user',content:'What was the result of reinspection R42?'},
          {role:'assistant',content:[{type:'tool_use',id:'example_lookup',name:'inspection_lookup',input:{reinspection_id:'R42'}}]},
          {role:'user',content:[{type:'tool_result',tool_use_id:'example_lookup',content:'Lot A17 · Reinspection R42 · PASS'}]}
        ],
        tools:[{name:'inspection_lookup',description:'Retrieve the inspection result.',input_schema:{type:'object',properties:{reinspection_id:{type:'string'}},required:['reinspection_id']}}]
      },
      response:{role:'assistant',content:[{type:'text',text:'Lot A17 passed reinspection R42.'}],stop_reason:'end_turn'},
      sourceRefs:[{messageIndex:2,blockIndex:0,toolUseId:'example_lookup',nodeIds:['result']}]
    }]
  });
})();
