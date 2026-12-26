'use strict';
let guideStep=0, lineNo=0, traceN=4, traceAt=0, guideId=-1;
const guidedDrafts={};
const checked=()=>S.checks||{};
const lessonLink = id=>id===27?'recursion':String(id+1);
const linkedId = ()=>{const key=new URLSearchParams(location.search).get('lesson');return key==='recursion'?27:D.lessons.findIndex(l=>String(l.id+1)===key)};
function routeLesson(){
 const url=new URL(location.href);
 if(page==='learn')url.searchParams.set('lesson',lessonLink(lesson));else url.searchParams.delete('lesson');
 if(url.href!==location.href)history.replaceState(null,'',url);
}
function lessonArticle(l){
 if(guideId!==l.id){guideId=l.id;guideStep=0;lineNo=0;traceAt=0;traceN=4}
 return `<div class="row between"><span class="tag">Unit ${l.u} · ${E(unitName(l.u))}</span><span class="small">Lesson ${l.id+1} of 41</span></div>
 <h2 class="lesson-title">${E(l.title)}</h2>
 <div class="modes" aria-label="Lesson view"><button data-mode="simple" aria-pressed="${S.mode!=='notes'}">Explain like I’m 5</button><button data-mode="notes" aria-pressed="${S.mode==='notes'}">Exam notes</button></div>
 ${S.mode==='notes'?examNotes(l):`<div id="guide">${guide(l)}</div>`}
 <div class="callout warning"><b>Watch out</b><p>${E(l.trap)}</p></div>
 <div class="row lesson-actions"><button data-lessonquiz="${l.id}">Practice 2 MCQs</button><button data-unitcode="${l.u}">${l.id===27?'Code a factorial':'Unit coding practice'}</button></div>
 <div class="row between lesson-end"><button data-prevlesson ${!l.id?'disabled':''}>Previous</button><button class="primary" data-done="${l.id}">${S.done[l.id]?'✓ Completed (undo)':'Mark complete'}</button><button data-nextlesson ${l.id===D.lessons.length-1?'disabled':''}>Next lesson</button></div>`
}
function examNotes(l){return `<p>${E(l.explain)}</p><div class="callout"><b>Remember the syntax</b>${block(l.syntax)}</div><h3>Worked example</h3>${block(l.code)}${block(l.output,'Output')}`}
function guide(l){
 const g=guides[l.id];
 return `<p class="simple-meaning">${E(g.meaning)}</p>
 <div class="phases">${['Read the code','Fill the gap','Try it'].map((s,i)=>`<button data-phase="${i}" aria-pressed="${i===guideStep}"><span>${i===1&&checked()[l.id]?'✓':i+1}</span>${s}</button>`).join('')}</div>
 <div id="workarea">${guideStep===0?walk(l,g):guideStep===1?gap(l,g):sandbox(l,g)}</div>`
}
function walk(l,g){
 const lines=g.code.split('\n');
 return `<div class="row between"><b>Line by line</b><span class="small">Select a line to explore it</span></div>
 <div class="code walkthrough">${lines.map((s,i)=>`<button data-line="${i}" aria-pressed="${i===lineNo}"><span class="gutter">${i+1}</span><code>${syntax(s)}</code></button>`).join('')}</div>
 <div class="explain"><p aria-live="polite" id="line-text">${E(g.steps[lineNo])}</p><div class="row between">
 <button id="prevline" ${!lineNo?'disabled':''}>Back</button><span id="line-count" class="small">Line ${lineNo+1} of ${lines.length}</span><button id="nextline">${lineNo===lines.length-1?'Start over':'Next line'}</button></div></div>
 ${l.id===27?`<div class="tracebox"><h3>Watch the calls</h3><p>Change the starting number, then follow each call until the answer comes back.</p><div class="row between"><label for="traceN">Starting number</label><select id="traceN">${[0,1,2,3,4,5,6].map(n=>`<option ${n===traceN?'selected':''}>${n}</option>`).join('')}</select></div><div id="traceBody">${trace()}</div></div>`:''}
 <details><summary>See the output${l.id===4?' for input “Sam”':''}</summary><pre class="code">${E(g.out)}</pre></details>
 <button class="primary forward" data-phase="1">Start the exercise</button>`
}
function recursionFrames(n){
 const steps=[], stack=[];
 let value=1;
 for(let k=n;k>1;k--){
  stack.push(k);
  steps.push({formula:`fact(${k}) = ${k} × fact(${k-1})`,tag:'Calling',desc:`Keep ${k} for later. We need the answer to fact(${k-1}) first.`,waiting:[...stack]});
 }
 steps.push({formula:`fact(${Math.min(n,1)}) = 1`,tag:'Base case',desc:`We know this answer. Return 1 without making another call.`,waiting:[...stack]});
 while(stack.length){
  const k=stack.pop(),v=value;value*=k;
  steps.push({formula:`fact(${k}) = ${k} × ${v} = ${value}`,tag:'Returning',desc:`fact(${k-1}) gave us ${v}. Now multiply by the waiting ${k}.`,waiting:[...stack]});
 }
 steps.push({formula:`print(fact(${n}))  → ${value}`,tag:'Output',desc:`All calls have finished. Python prints ${value}.`,waiting:[]});
 return steps
}
function trace(){
 const steps=recursionFrames(traceN),f=steps[traceAt];
 return `<div class="traceCard" aria-live="polite"><div class="row between"><b>${f.tag}</b><span>Step ${traceAt+1} of ${steps.length}</span></div>
 <div class="equation">${E(f.formula)}</div><p>${E(f.desc)}</p>
 <div class="waiting">Waiting to multiply ${f.waiting.length?f.waiting.map(n=>`<span>${n}</span>`).join(''):'· None'}</div></div>
 <div class="row between"><button data-trace="-1" ${traceAt===0?'disabled':''}>Back a step</button><button class="primary" data-trace="1">${traceAt===steps.length-1?'Replay':'Next step'}</button></div>`
}
function gap(l,g){
 const opts=[g.key,...g.wrong],offset=(l.id*7+2+Math.floor(l.id/3))%3;
 return `<h3>Which piece is missing?</h3><p>${E(g.goal)}</p><pre class="code puzzle">${syntax(g.before)}<mark id="hole"> ___ </mark>${syntax(g.after)}</pre>
 <div class="row answers">${[0,1,2].map(i=>`<button data-piece="${(i+offset)%3}"><code>${E(opts[(i+offset)%3])}</code></button>`).join('')}</div>
 <div id="feedback" role="status">${checked()[l.id]?'<p class="small">Solved before. Try it again from memory.</p>':''}</div>
 <details><summary>Give me a hint</summary><p>${E(g.hint)}</p></details>
 <button data-phase="2" class="primary forward">Try it in Python</button>`
}
function sandbox(l,g){
 const draft=guidedDrafts[l.id]||{};
 return `<div class="callout"><b>Your turn</b><p>${E(g.tryIt)}</p></div>
 <div class="row between"><label for="mini"><b>Python</b></label><button id="restore">Restore example</button></div>
 <textarea id="mini" class="editor" aria-label="Lesson code" rows="${Math.max(4,g.steps.length+1)}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false">${E(draft.code??g.code)}</textarea>
 <details ${l.id===4?'open':''}><summary>Input for input()</summary><textarea class="inputarea" id="miniInput" aria-label="Lesson input" placeholder="One value per line">${E(draft.input??(l.id===4?'Sam':''))}</textarea></details>
 <div class="row forward"><button class="primary" id="miniRun">Run Python</button><button id="miniStop" disabled>Stop</button><span class="small">Internet needed on first run</span></div>
 <div id="miniOut" aria-live="polite"></div>
 <details><summary>Compare with the original output</summary><pre class="code">${E(g.out)}</pre></details>`
}
function helpError(s){
 const hints={IndentationError:'Indent the lines inside a block with four spaces. Check the line after each colon.',RecursionError:'Too many calls. Check that each call gets closer to your stopping case.',NameError:'Check the spelling and capital letters of each name. Define it before using it.',SyntaxError:'Check for a missing colon, quote or closing bracket.',ZeroDivisionError:'Check the number after the division sign. It cannot be zero.',TypeError:'Check the types of your values. For example, input() gives text. Use int() for whole numbers.',ValueError:'A value has the wrong format. For example, int() needs text that looks like a whole number.',IndexError:'Check the position. A list with three items has positions 0, 1 and 2.',KeyError:'This key is missing from the dictionary. Check spelling or use .get().',EOFError:'Add a line in the input box for each input() call.',AttributeError:'Check that the method exists for this type of value and that the name is spelled correctly.'};
 const msg=Object.entries(hints).find(([k])=>s.includes(k))?.[1];
 return msg?`<div class="callout warning"><b>What went wrong?</b><p>${E(msg)}</p></div>`:''
}
async function tryPython(){
 if(runBusy)return;
 const token=++runToken,output=$('miniOut'),src=$('mini').value,inp=$('miniInput').value;
 runBusy=true;$('miniRun').disabled=true;$('miniStop').disabled=false;
 output.innerHTML=`<p class="result">${runtimeReady?'Running…':'Loading Python for the first time…'}</p>`;
 try{
  await makeWorker();if(token!==runToken)return;
  const m=await execute(src,inp);if(token!==runToken)return;
  output.innerHTML=`<div class="eyebrow forward">Output</div><pre class="code">${E(m.out||'(no output)')}</pre>${m.error?helpError(m.error)+`<details><summary>Python error</summary><pre class="code">${E(m.error)}</pre></details>`:''}`
 }catch(e){if(token===runToken)output.innerHTML=`<div class="result wrong">${E(e.message||e)}</div>`}
 finally{if(token===runToken){runBusy=false;$('miniRun').disabled=false;$('miniStop').disabled=true}}
}
function bindGuide(){
 routeLesson();
 if(page!=='learn')return;
 const g=guides[lesson],article=$('lessonarticle');
 article.onclick=e=>{
  const b=e.target.closest('button');if(!b||!article.isConnected)return;
  const d=b.dataset;
  if(d.mode!==undefined||d.phase!==undefined){
   if(runBusy)stopRun(false);
   if(d.mode!==undefined){S.mode=d.mode;save()}
   if(d.phase!==undefined)guideStep=+d.phase;
   const dest=d.mode!==undefined?'.modes':'.phases';
   const was=article.querySelector(dest).getBoundingClientRect().top;
   render();
   if(was<(innerWidth<=720?120:20))$('lessonarticle').querySelector(dest).scrollIntoView({block:'start'});
  }else if(d.line!==undefined||b.id==='prevline'||b.id==='nextline'){
   lineNo=d.line!==undefined?+d.line:(lineNo+(b.id==='prevline'?-1:1)+g.steps.length)%g.steps.length;
   article.querySelectorAll('[data-line]').forEach(el=>el.setAttribute('aria-pressed',+el.dataset.line===lineNo));
   $('line-text').textContent=g.steps[lineNo];$('line-count').textContent=`Line ${lineNo+1} of ${g.steps.length}`;
   $('prevline').disabled=!lineNo;$('nextline').textContent=lineNo===g.steps.length-1?'Start over':'Next line'
  }else if(d.trace){
   traceAt=(traceAt+Number(d.trace))%recursionFrames(traceN).length;$('traceBody').innerHTML=trace();
  }else if(d.piece!==undefined){
   const right=d.piece==='0';
   $('hole').textContent=right?g.key:' ___ ';
   article.querySelectorAll('[data-piece]').forEach(el=>el.classList.remove('good','bad'));
   b.classList.add(right?'good':'bad');
   $('feedback').innerHTML=`<div class="result ${right?'':'wrong'}"><b>${right?'You got it.':'Try again.'}</b> ${E(right?g.steps[g.before.split('\n').length-1]:g.hint)}</div>`;
   if(right){S.checks={...checked(),[lesson]:true};save();article.querySelector('.phases [data-phase="1"] span').textContent='✓'}
  }
 };
 on('traceN',e=>{traceN=+e.target.value;traceAt=0;$('traceBody').innerHTML=trace()},'change');
 const remember=()=>{if(runBusy){stopRun(false);$('miniRun').disabled=false;$('miniStop').disabled=true}guidedDrafts[lesson]={code:$('mini').value,input:$('miniInput').value};$('miniOut').textContent=''};
 on('mini',remember,'input');on('miniInput',remember,'input');
 on('mini',e=>{if(e.key==='Tab'||e.key==='Enter'){e.preventDefault();const el=e.target,a=el.selectionStart,line=el.value.slice(0,a).split('\n').pop();el.setRangeText(e.key==='Tab'?'    ':'\n'+line.match(/^\s*/)[0]+(line.trimEnd().endsWith(':')?'    ':''),a,el.selectionEnd,'end');remember()}},'keydown');
 on('restore',()=>{if(runBusy)stopRun(false);delete guidedDrafts[lesson];render()});
 on('miniRun',tryPython);
 on('miniStop',()=>{stopRun(false);$('miniRun').disabled=false;$('miniStop').disabled=true;$('miniOut').textContent='Stopped. Edit the example and try again.'});
}
