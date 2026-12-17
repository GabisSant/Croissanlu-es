(function(){
  'use strict';
  const qs=(s,r=document)=>r.querySelector(s),qsa=(s,r=document)=>[...r.querySelectorAll(s)];
  const base='assets/imobiliaria/';
  const labels={terreno:'Terreno · vista frontal','terreno-angle':'Terreno · vista oblíqua ilustrativa','terreno-lateral':'Terreno · outro estudo fictício',fachada:'Modernização de fachada',interior:'Decoração de interior',reforma:'Reforma e lazer'};
  const dialog=qs('#image-dialog'),dialogCompare=qs('#dialog-compare'),photo=qs('#dialog-photo');
  let current='terreno',trigger=null;
  function setSplit(el,value){const v=Math.max(0,Math.min(100,Number(value)));el.style.setProperty('--split',v+'%');qs('input',el).value=String(v);}
  function bindCompare(el){const range=qs('input',el);range.addEventListener('input',()=>setSplit(el,range.value));setSplit(el,50);}
  qsa('.compare').forEach(bindCompare);
  function setImage(el,key){
    if(!Object.hasOwn(labels,key))return;
    el.dataset.compare=key;
    for(const [kind,cls] of [['antes','before'],['depois','after']]){
      const img=qs('.'+cls,el);img.src=base+key+'-'+kind+'.webp';img.alt=labels[key]+' — '+(kind==='antes'?'antes, cena fictícia':'simulação ilustrativa com IA');
    }
    const range=qs('input',el);range.setAttribute('aria-label','Comparar antes e depois: '+labels[key]);setSplit(el,50);
  }
  qsa('[data-angle]').forEach(btn=>btn.addEventListener('click',()=>{
    const card=btn.closest('.project'),key=btn.dataset.angle;
    setImage(qs('.compare',card),key);qs('[data-enlarge]',card).dataset.enlarge=key;
    qsa('[data-angle]',card).forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
  }));
  qsa('[data-filter]').forEach(btn=>btn.addEventListener('click',()=>{
    let count=0;
    qsa('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
    qsa('.project').forEach(card=>{card.hidden=btn.dataset.filter!=='todos'&&card.dataset.category!==btn.dataset.filter;if(!card.hidden)count++});
    qs('#gallery-status').textContent=count+' '+(count===1?'exemplo demonstrativo.':'exemplos demonstrativos.');
  }));
  function setView(view){
    dialogCompare.hidden=view!=='compare';photo.hidden=view==='compare';
    if(view!=='compare'){photo.src=base+current+'-'+view+'.webp';photo.alt=labels[current]+' — '+(view==='antes'?'antes, cena fictícia':'simulação ilustrativa com IA');}
    qsa('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===view)));
  }
  qsa('[data-enlarge]').forEach(btn=>btn.addEventListener('click',()=>{
    current=btn.dataset.enlarge;trigger=btn;qs('#dialog-title').textContent=labels[current];setImage(dialogCompare,current);setView('compare');dialog.showModal();document.body.style.overflow='hidden';qs('#dialog-close').focus();
  }));
  qsa('[data-view]').forEach(btn=>btn.addEventListener('click',()=>setView(btn.dataset.view)));
  qs('#dialog-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
  dialog.addEventListener('close',()=>{document.body.style.overflow='';if(trigger)trigger.focus();});
})();
