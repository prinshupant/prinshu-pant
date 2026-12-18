/* ===== Interactive demos for each page (each block runs only if its elements exist) ===== */
const $=id=>document.getElementById(id);

// --- Full stack: Frontend -> Backend -> Database simulation ---
if($('fsSend')){
  const database=[];                       // pretend database table
  const log=m=>{$('fsLog').innerHTML+=`<br>${m}`};
  function handleRequest(body){            // pretend backend
    log('[server] request received, validating...');
    if(!body.name.trim()||!body.text.trim()) return {status:400,error:'Name and message are required'};
    const row={id:database.length+1,...body}; database.push(row); log('[db] INSERT row id='+row.id);
    return {status:201,data:row};
  }
  function render(){ $('fsRows').innerHTML=database.length?database.map(r=>`<tr><td>${r.id}</td><td>${esc(r.name)}</td><td>${esc(r.text)}</td></tr>`).join(''):'<tr><td colspan="3" class="muted">No rows yet</td></tr>' }
  const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  $('fsSend').onclick=()=>{ $('fsLog').innerHTML='[browser] POST /api/messages';
    const res=handleRequest({name:$('fsName').value,text:$('fsMsg').value});
    log(`[server] responded ${res.status} ${res.error||'Created'}`); log('[browser] updating the page'); render(); if(res.status==201){$('fsMsg').value=''} };
  $('fsClear').onclick=()=>{database.length=0;$('fsLog').textContent='Database cleared.';render()};
}
// --- HTML: live editor ---
if($('htmlIn')){const u=()=>{$('htmlOut').srcdoc=$('htmlIn').value;};$('htmlIn').oninput=u;u();}
// --- CSS: playground ---
if($('cssStage')){
  const boxes=document.querySelectorAll('.cbox');
  const up=()=>{const r=$('cR').value,s=$('cS').value,h=$('cH').value,j=$('cJ').value;
    $('vR').textContent=r;$('vS').textContent=s;$('vH').textContent=h;
    boxes.forEach(b=>{b.style.cssText=`width:70px;height:70px;border-radius:${r}px;background:hsl(${h} 80% 65%);box-shadow:0 8px ${s}px hsl(${h} 80% 55%)`});
    $('cssStage').style.justifyContent=j;
    const c=$('cssCode');c.textContent=`.box {\n  border-radius: ${r}px;\n  background: hsl(${h} 80% 65%);\n  box-shadow: 0 8px ${s}px hsl(${h} 80% 55%);\n}\n.container {\n  display: flex;\n  justify-content: ${j};\n}`;
    c.removeAttribute('data-highlighted');if(window.hljs)hljs.highlightElement(c)};
  document.querySelectorAll('#cR,#cS,#cH,#cJ').forEach(e=>e.oninput=up);up();
}
// --- Bootstrap: grid switcher ---
if($('gridDemo')){
  const set=n=>{const cls=`col-12 col-md-${12/n}`;
    $('gridDemo').innerHTML=Array.from({length:4},(_,i)=>`<div class="${cls}"><div class="p-3 rounded text-center" style="background:var(--violet);color:#111">Box ${i+1}</div></div>`).join('');
    const c=$('gridCode');c.textContent=`<div class="row">\n  <div class="${cls}">Box 1</div>\n  <div class="${cls}">Box 2</div>\n  ...\n</div>`;
    c.removeAttribute('data-highlighted');if(window.hljs)hljs.highlightElement(c)};
  document.querySelectorAll('#gridBtns button').forEach(b=>b.onclick=()=>set(+b.dataset.n));set(3);
}
// --- JavaScript page demos ---
if($('count')){
  let n=0;const show=()=>$('count').textContent=n;
  $('inc').onclick=()=>{n++;show()};$('dec').onclick=()=>{n--;show()};$('rst').onclick=()=>{n=0;show()};
  const addTodo=()=>{const t=$('todoIn').value.trim();if(!t)return;
    const li=document.createElement('li');li.className='list-group-item bg-dark text-white d-flex justify-content-between';li.style.cursor='pointer';
    const sp=document.createElement('span');sp.textContent=t;sp.onclick=()=>sp.classList.toggle('text-decoration-line-through');
    const x=document.createElement('button');x.className='btn btn-sm btn-outline-danger';x.textContent='Delete';x.onclick=()=>li.remove();
    li.append(sp,x);$('todoList').appendChild(li);$('todoIn').value=''};
  $('todoAdd').onclick=addTodo;$('todoIn').onkeydown=e=>{if(e.key==='Enter')addTodo()};
  function analyse(n){const kind=n%2===0?'even':'odd';let prime=n>1;for(let i=2;i<=Math.sqrt(n);i++)if(n%i===0)prime=false;
    return `${n} is ${kind}${prime?' and prime':''}. Square: ${n*n}.`}
  $('numIn').oninput=()=>$('numOut').textContent=analyse(+$('numIn').value);$('numIn').oninput();
  const cols=['#ff7a9c','#8b7cff','#5ce1e6','#ffd166','#7bed9f'];
  $('themeBtn').onclick=()=>{$('themeBox').style.background=cols[Math.floor(Math.random()*cols.length)]};
}
