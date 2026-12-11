/* Replays two synthetic identities over the same pair of model calls. */
window.createAccessUI = function createAccessUI(onChange) {
  'use strict';
  const $ = id => document.getElementById(id);
  const {question, profiles, statuses} = window.COMPANY_ACCESS;
  const phaseText = {
    ask: 'Call 1 · initial request',
    access: 'Between calls · tool execution',
    answer: 'Call 2 · returned evidence'
  };
  const sourceNames = {
    kb:'Supplier Quality case summary',
    ticket:'Jira ticket',
    result:'BigQuery inspection row'
  };
  const controls = $('a-tools');
  let person = 'member', phase = 'answer';
  function elem(tag, text, className) {
    const el = document.createElement(tag);
    if (text !== undefined) el.textContent = text;
    if (className) el.className = className;
    return el;
  }
  const pretty = value => typeof value === 'string' ? value : JSON.stringify(value,null,2);
  const trace = () => profiles[person];
  const frame = () => trace().calls[phase === 'answer' ? 1 : 0];
  const setText = (id,text) => { $(id).textContent = text; };
  function fact(label, value) {
    const row = elem('div');
    row.append(elem('dt',label),elem('dd',value));
    return row;
  }
  function statusTag(status) {
    const tag = elem('span',status,'a-tag');
    tag.dataset.status = status;
    return tag;
  }
  function displayStatusList() {
    $('a-components').replaceChildren(...statuses.map(component => {
      const li = elem('li');
      li.append(statusTag(component.status),elem('strong',component.label),elem('p',component.detail));
      return li;
    }));
  }
  function displayHost(run) {
    const steps = run.access.steps.filter(step => step.id !== 'delivered');
    $('a-checks').replaceChildren(...steps.map(step => {
      const li = elem('li');
      li.append(elem('strong',step.label+' · '+step.value),elem('p',step.detail));
      return li;
    }));
    setText('a-host-event',pretty(run.hostEvents[0]));
  }
  function displayAnswer(run) {
    const call = run.calls[1];
    const toolResult = call.input.find(block => block.role === 'user_tool_result');
    const record = JSON.parse(toolResult.raw.content);
    const source = call.evidenceSourceIds.map(id => sourceNames[id] || id);
    setText('a-source',source.join(', '));
    setText('a-excerpt',record.summary || [record.lot_id,record.reinspection_id,record.result].join(' · '));
    const refs = call.referencedSourceIds.map(id => sourceNames[id] || id);
    const citations = (call.response.content || []).reduce((count,b) => count + (b.citations?.length || 0),0);
    $('a-facts').replaceChildren(
      fact('Team space',run.access.teamSpace),
      fact('Reference IDs',refs.length ? refs.join(' and ')+' · records unopened' : 'None'),
      fact('Answer citations',citations ? String(citations) : 'None')
    );
    setText('a-answer-text',call.output.text);
  }
  function displaySelected(title,body) {
    setText('a-selected-title',title);
    setText('a-selected-body',body);
    $('a-selected').hidden = false;
    $('a-selected').scrollIntoView({block:'nearest'});
  }
  function inspect(key) {
    const run = trace(), call = frame(), steps = run.access.steps;
    const matched = /^input-(\d+)$/.exec(key);
    if (matched) {
      const block = call.input[Number(matched[1])];
      if(block) displaySelected('Call '+call.call+' · '+block.label,pretty(block.raw));
      return;
    }
    if (key === 'delivered') {
      if (phase !== 'answer') {
        displaySelected('Tool result','The host returns the selected record in the request for call 2.');
        return;
      }
      const result = call.input.find(block => block.role === 'user_tool_result');
      if(result) displaySelected('Call 2 · exact tool result',pretty(result.raw));
      return;
    }
    if (key === 'output') {
      displaySelected('Call '+call.call+' · '+call.output.label,pretty(call.response.content));
      return;
    }
    if (key === 'source') {
      const row = run.hostEvents[0].decisions.warehouseRead;
      displaySelected('Independent warehouse grant',phase === 'ask' ?
        'Both sample callers have an independent grant to the inspection row. Tool execution follows call 1.' :
        row ? 'The nonmember can read this row through a separate BigQuery grant. The tool returns the recorded PASS result.' :
        'The member also has a separate BigQuery grant. This search returned the team summary and left the warehouse row unopened.');
      return;
    }
    if (key === 'filter') {
      displaySelected('Context access filter · Live',phase === 'ask' ?
        'The host applies the access filter when it executes the context search.' :
        'Supplier Quality space · '+run.access.teamSpace+'\nSelected evidence · '+sourceNames[run.access.selected]);
      return;
    }
    const step = steps.find(item => item.id === (key === 'group' ? 'membership' : key));
    if (step) {
      const detail = phase==='ask' && (key==='group' || key==='team') ?
        'The host evaluates group membership and team-space eligibility after Claude requests the tool.' : step.detail;
      displaySelected(step.label+' · '+step.status,detail);
    }
  }
  function render() {
    const run = trace(), call = frame(), between = phase === 'access';
    controls.querySelectorAll('[data-access-profile]').forEach(btn => {
      btn.setAttribute('aria-pressed',String(btn.dataset.accessProfile === person));
    });
    controls.querySelectorAll('[data-access-phase]').forEach(btn => {
      btn.setAttribute('aria-pressed',String(btn.dataset.accessPhase === phase));
    });
    $('a-selected').hidden = true;
    $('a-inspect').dataset.profile = person;
    $('a-inspect').dataset.phase = phase;
    setText('a-call',phaseText[phase]);
    setText('a-question',question);
    setText('a-actor','Simulated caller · '+(person === 'member' ? 'Supplier Quality member' : 'Supplier Quality nonmember'));
    for (const [id,active] of [['a-ask','ask'],['a-check','access'],['a-answer','answer']]) {
      $(id).hidden = phase !== active;
    }
    $('a-api').hidden = between;
    $('a-host').hidden = !between;
    setText('a-exact-label',between ? 'Inspect host event JSON' : 'Inspect call '+call.call+' request and response');
    if (between) {
      displayHost(run);
    } else {
      setText('a-request',pretty(call.request));
      setText('a-response',pretty(call.response));
      if (phase === 'answer') {
        displayAnswer(run);
      } else {
        setText('a-ask-input','System instructions, the context-search tool definition and the question above. Company evidence enters on call 2.');
        const tool = call.response.content.find(block => block.type === 'tool_use');
        setText('a-tool-name',tool.name+'('+Object.values(tool.input).join(', ')+')');
      }
    }
    onChange?.(person,phase);
  }
  function select(nextPerson = person,nextPhase = phase) {
    if(!Object.hasOwn(profiles,nextPerson) || !Object.hasOwn(phaseText,nextPhase))return;
    person = nextPerson;
    phase = nextPhase;
    render();
  }
  controls.querySelectorAll('[data-access-profile]').forEach(btn => {
    btn.addEventListener('click',() => select(btn.dataset.accessProfile,phase));
  });
  controls.querySelectorAll('[data-access-phase]').forEach(btn => {
    btn.addEventListener('click',() => select(person,btn.dataset.accessPhase));
  });
  controls.addEventListener('keydown',event => {
    if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
    const target = event.target.closest('button');
    if(!target)return;
    const buttons = Array.from(target.parentElement.querySelectorAll('button'));
    const at = buttons.indexOf(target);
    const dest = event.key==='Home' ? 0 : event.key==='End' ? buttons.length-1 :
      (at + (event.key === 'ArrowRight' ? 1 : -1) + buttons.length) % buttons.length;
    event.preventDefault();
    buttons[dest].focus();
    buttons[dest].click();
  });
  $('a-close').addEventListener('click',() => { $('a-selected').hidden = true; });
  displayStatusList();
  return {profile:()=>person,phase:()=>phase,select,render,inspect};
};
