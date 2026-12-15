// apk_compare answers (Dec 15, §237): Same / Different / Note on every card; kept in this browser (localStorage, all psalm pages together);
// "Copy answers" gives one text for the chat. A tap moves to the next card. Debug: the steps and what is stored.
(function(){
const K=window.APK_KEY||'apk-ans', T0=Date.now(), LOG=[];
const $=s=>document.querySelector(s);
const log=t=>{LOG.push('+'+((Date.now()-T0)/1000).toFixed(1)+'s '+t);const d=$('#dbg');if(d&&d.style.display==='block')d.textContent=LOG.join('\n')};
let A={};try{A=JSON.parse(localStorage.getItem(K)||'{}')}catch(e){log('read failed '+e)}
log('page '+location.pathname+' · '+navigator.userAgent+' · window '+innerWidth+'x'+innerHeight+' · stored '+Object.keys(A).length);
const keep=()=>{try{localStorage.setItem(K,JSON.stringify(A))}catch(e){log('save failed '+e);alert('Could not save in this browser: '+e)}};
const cards=[...document.querySelectorAll('.card[data-id]')];
const paint=c=>{const x=A[c.dataset.id]||{};c.classList.remove('same','diff');if(x.a)c.classList.add(x.a);
  const t=c.querySelector('textarea');if(x.n&&!t)addNote(c);if(t&&t.value!==(x.n||''))t.value=x.n||''};
function addNote(c){if(c.querySelector('textarea'))return c.querySelector('textarea');const t=document.createElement('textarea');t.placeholder='Note';t.rows=2;
  t.value=(A[c.dataset.id]||{}).n||'';c.querySelector('.b').after(t);
  t.addEventListener('input',()=>{const x=A[c.dataset.id]||meta(c);x.n=t.value;x.at=new Date().toISOString();A[c.dataset.id]=x;keep();count()});return t}
const meta=c=>({v:c.dataset.v,w:c.dataset.w,what:c.dataset.what||''});
function count(){const all=Object.values(A);const s=all.filter(x=>x.a==='same').length,d=all.filter(x=>x.a==='diff').length,n=all.filter(x=>x.n&&x.n.trim()).length;
  const here=cards.filter(c=>A[c.dataset.id]&&A[c.dataset.id].a).length;
  const e=$('#cnt');if(e)e.textContent=(cards.length?'This page: '+here+' of '+cards.length+' answered · ':'')+'All pages: '+s+' same · '+d+' different · '+n+' notes'}
cards.forEach(c=>{
  const b=document.createElement('div');b.className='b';
  b.innerHTML='<button type="button" data-a="same">Same</button><button type="button" data-a="diff">Different</button><button type="button" data-a="note">Note</button>';
  c.appendChild(b);paint(c);
  b.addEventListener('click',e=>{const bt=e.target.closest('button');if(!bt)return;const id=c.dataset.id,x=A[id]||meta(c);
    if(bt.dataset.a==='note'){addNote(c).focus();return}
    x.a=(x.a===bt.dataset.a)?'':bt.dataset.a;x.at=new Date().toISOString();A[id]=x;keep();paint(c);count();log('answer '+id+' '+x.a);
    if(x.a){const i=cards.indexOf(c),nx=cards.slice(i+1).find(k=>!(A[k.dataset.id]&&A[k.dataset.id].a));if(nx)setTimeout(()=>nx.scrollIntoView({behavior:'smooth',block:'start'}),150)}});
});
function text(){const ids=Object.keys(A).filter(k=>A[k].a||(A[k].n&&A[k].n.trim())).sort((a,b)=>a.localeCompare(b,'en',{numeric:true}));
  return 'OYY app answers ('+ids.length+')\n'+ids.map(k=>{const x=A[k];return [k,x.v||'',x.w||'',x.a==='same'?'same':x.a==='diff'?'different':'',(x.n||'').replace(/\s+/g,' ')].join('\t')}).join('\n')}
window.apkCopy=async()=>{const t=text();try{await navigator.clipboard.writeText(t);$('#st').textContent='Copied: paste it in the chat'}
  catch(e){const a=$('#out');a.style.display='block';a.value=t;a.select();$('#st').textContent='Select all in the box, copy, paste in the chat';log('clipboard failed '+e)}};
window.apkDebug=()=>{const d=$('#dbg');d.style.display=d.style.display==='block'?'none':'block';d.textContent=LOG.join('\n')+'\n\nstored answers: '+Object.keys(A).length};
window.addEventListener('storage',e=>{if(e.key===K){try{A=JSON.parse(e.newValue||'{}')}catch(_){}cards.forEach(paint);count()}});
count();
})();
