// Shared file viewer used by index.html and explore.html
document.body.insertAdjacentHTML('beforeend',`<dialog id="dlg"><h2></h2><ul></ul><form method="dialog"><button>Close file</button></form></dialog>
<dialog id="book" aria-label="Case files"><div id="pages"></div>
<div id="ctrl"><button id="prev">&larr; Back</button><span id="count" aria-live="polite"></span><button id="shut">Close</button><button id="next">Turn &rarr;</button></div></dialog>`);
const $=s=>document.querySelector(s), dlg=$('#dlg');
let seen=new Set(); try{seen=new Set(JSON.parse(localStorage.getItem('seen')||'[]'))}catch(e){}
function markSeen(i){seen.add(FILES[i].key);try{localStorage.setItem('seen',JSON.stringify([...seen]))}catch(e){} dispatchEvent(new Event('seen'))}
function openFile(i){
  const f=FILES[i]; rustle(); markSeen(i); if(f.projects) return openBook(); dlg.querySelector('h2').textContent=f.title;
  dlg.querySelector('ul').replaceChildren(...f.items.filter(x=>x.url||!x.hideIfNoUrl).map((x,k)=>{
    const li=document.createElement('li'), n=document.createElement(x.url?'a':'strong');
    n.textContent=x.name; if(x.url){n.href=x.url;n.target='_blank';n.rel='noopener noreferrer'} li.style.setProperty('--n',k);
    if(x.stamp){const t=document.createElement('span');t.className='stamp';t.textContent='VERIFIABLE';li.append(t)}
    li.append(n);
    if(x.note){const q=document.createElement('p');q.textContent=x.note;li.append(q)} return li;}));
  dlg.showModal();
}

const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e};
const shot=p=>{const f=el('figure'),i=el('img');i.src=p.shot;i.alt=p.name+' screenshot';i.loading='lazy';f.append(i,el('figcaption',p.caption));return f};
const link=(text,url)=>{const a=el('a',text);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a};
let page=0, sheets=[], audio;
function rustle(){ // short filtered noise burst, sounds like paper
  try{audio=audio||new AudioContext();audio.resume();
    const n=audio.sampleRate*.35, buf=audio.createBuffer(1,n,audio.sampleRate), a=buf.getChannelData(0);
    for(let i=0;i<n;i++) a[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/n)**2*.18;
    const src=audio.createBufferSource(), fl=audio.createBiquadFilter(); fl.type='bandpass'; fl.frequency.value=2500;
    src.buffer=buf; src.connect(fl).connect(audio.destination); src.start();
  }catch(e){}
}
function go(n,quiet){
  n=Math.max(0,Math.min(sheets.length-1,n)); if(n!==page&&!quiet) rustle(); page=n;
  sheets.forEach((s,i)=>{s.classList.toggle('turned',i<n);s.inert=i!==n});
  $('#count').textContent=`Page ${n+1} / ${sheets.length}`;
  $('#prev').disabled=n===0; $('#next').disabled=n===sheets.length-1;
}
function buildBook(){
  const cover=el('section','','page toc'); cover.append(el('h2','Case Files'));
  PROJECTS.forEach((p,i)=>{const b=el('button',`${String(i+1).padStart(2,'0')}  ${p.name}`);b.onclick=()=>go(i+1);cover.append(b)});
  const rest=PROJECTS.map((p,i)=>{const s=el('section','','page'), ul=el('ul');
    p.points.forEach(t=>ul.append(el('li',t)));
    s.append(el('p',`CASE No. ${String(i+1).padStart(2,'0')}`,'tag'),el('h2',p.name),el('p',p.tag,'tag'),el('p',p.about),ul,el('p','Stack: '+p.stack),...(p.shot?[shot(p)]:[]),link('View the code on GitHub',p.repo));
    return s});
  const end=el('section','','page'); end.append(el('h2','Case closed?'),el('p','All of my public work is on GitHub.'),link('github.com/Bot-Manav',GITHUB));
  sheets=[cover,...rest,end];
  sheets.forEach((s,i)=>s.style.zIndex=sheets.length-i);
  $('#pages').append(...sheets);
}
buildBook();
function openBook(){go(0,true);$('#book').showModal()}
$('#prev').onclick=()=>go(page-1); $('#next').onclick=()=>go(page+1); $('#shut').onclick=()=>$('#book').close();
addEventListener('keydown',e=>{if(!$('#book').open)return; if(e.key==='ArrowRight')go(page+1); if(e.key==='ArrowLeft')go(page-1)});
let sx=null;
$('#pages').addEventListener('pointerdown',e=>sx=e.clientX);
$('#pages').addEventListener('pointerup',e=>{if(sx!==null&&Math.abs(e.clientX-sx)>60)go(page+(e.clientX<sx?1:-1));sx=null});
$('#pages').style.touchAction='pan-y';
