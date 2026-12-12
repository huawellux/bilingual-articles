(() => {
  'use strict';
  if (!document.querySelector('.main-col')) return;
  const modal = document.createElement('dialog');
  modal.id = 'br-notes';
  modal.setAttribute('aria-label', '段落笔记');
  modal.innerHTML = `<header><b>段落笔记</b><button type="button" id="br-done">完成</button></header>
    <select aria-label="当前难度的笔记"></select><blockquote lang="en"></blockquote>
    <textarea rows="3" placeholder="写下句意、搭配或想法…" aria-label="文字笔记"></textarea>
    <div class="br-pens"><button data-color="#184874">蓝笔</button><button data-color="#ae471f">红笔</button>
    <button id="br-undo">撤销</button><button id="br-clear">清除手写</button></div>
    <canvas width="1400" height="482" aria-label="手写笔记"></canvas>
    <footer><span role="status"></span><button id="br-go">定位原文</button></footer>`;
  document.body.append(modal);
  const $ = sel => modal.querySelector(sel);
  const canvas=$('canvas'), ctx=canvas.getContext('2d'), picker=$('select'), text=$('textarea');
  let doc, key, selected, strokes, drawing = null, dirty=false, color;
  const getKey = i => key + i;
  const read = i => window.BilingualShared.readJson(getKey(i), {text:'',strokes:[]});
  function save() {
    if (!dirty) return true;
    try {
      if (text.value.trim() || strokes.length) localStorage.setItem(getKey(selected), JSON.stringify({text:text.value,strokes}));
      else localStorage.removeItem(getKey(selected));
      dirty=false;
      $('[role=status]').textContent='已存于本机 · 不随同步码传输';
      return true;
    } catch {
      $('[role=status]').textContent='保存失败，存储空间不足。请先复制文字。'; return false;
    }
  }
  function line(stroke,from=0) {
    const [ink,points]=stroke;
    ctx.strokeStyle=ink;ctx.lineWidth=5;ctx.lineCap='round';ctx.lineJoin='round';
    ctx.beginPath();ctx.moveTo(...points[from]);
    if (points.length===1) ctx.lineTo(points[0][0]+0.5,points[0][1]);
    for(let i=from+1;i<points.length;i++)ctx.lineTo(...points[i]);
    ctx.stroke();
  }
  function draw() {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    strokes.forEach(s=>line(s));
    $('#br-undo').disabled=$('#br-clear').disabled=!strokes.length;
  }
  function load(i) {
    selected=i;
    const item=read(i);
    text.value=item.text || '';
    strokes=item.strokes || [];
    picker.replaceChildren();
    for (let j=0;j<doc.rows.length;j++) {
      if (j!==i && !localStorage.getItem(getKey(j))) continue;
      const option=new Option((j===i?'当前段 · ':'笔记 · ')+doc.rows[j][1].slice(0,54), j, false, j===i);
      picker.add(option);
    }
    $('blockquote').textContent=doc.rows[i][1];
    $('[role=status]').textContent='本机保存 · 支持触控笔和手指';
    draw();
  }
  window.openBilingoNotes=()=>{
    doc=window.brNoteContext();
    key=['br-pad-note1',doc.profile,doc.file,doc.tier,''].join(':');
    const focus=document.querySelector('.study-selected') ||
      [...document.querySelectorAll('.row[data-row-idx]')].find(r=>r.getBoundingClientRect().bottom>125);
    const i=focus?Number(focus.dataset.rowIdx):doc.rows.findIndex(r=>r[0]!=='img');
    load(i);modal.showModal();
  };
  function setInk(c){
    color=c;
    for(const pen of modal.querySelectorAll('[data-color]'))pen.setAttribute('aria-pressed',String(color===pen.dataset.color));
  }
  for(const pen of modal.querySelectorAll('[data-color]'))pen.onclick=()=>setInk(pen.dataset.color);
  setInk('#184874');
  picker.onchange=()=>{if(save())load(Number(picker.value));else picker.value=selected;};
  text.oninput=()=>{dirty=true;save();};
  function point(e){
    const r=canvas.getBoundingClientRect();
    return [Math.round((e.clientX-r.left)*canvas.width/r.width),Math.round((e.clientY-r.top)*canvas.height/r.height)];
  }
  canvas.onpointerdown=e=>{
    if(drawing!==null || e.button!==0)return;
    drawing=e.pointerId;canvas.setPointerCapture(drawing);
    strokes.push([color,[point(e)]]);dirty=true;line(strokes.at(-1));
  };
  canvas.onpointermove=e=>{
    if(e.pointerId!==drawing)return;
    const s=strokes.at(-1), n=s[1].length;
    for(const x of e.getCoalescedEvents?.() || [e])s[1].push(point(x));
    if(s[1].length===n)s[1].push(point(e));
    line(s,n-1);
  };
  canvas.onlostpointercapture=e=>{if(e.pointerId===drawing){drawing=null;draw();save();}};
  $('#br-undo').onclick=()=>{strokes.pop();dirty=true;draw();save();};
  $('#br-clear').onclick=()=>{if(confirm('清除本段全部手写笔记？文字会保留。')){strokes=[];dirty=true;draw();save();}};
  $('#br-go').onclick=()=>{if(save()){modal.close();document.getElementById('row-wrap-'+selected)?.scrollIntoView({block:'center'});}};
  $('#br-done').onclick=()=>{if(save())modal.close();};
  modal.oncancel=e=>{if(!save())e.preventDefault();};
  window.addEventListener('pagehide',save);
})();
