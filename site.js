document.addEventListener('DOMContentLoaded',()=>{
 const toggler=document.querySelector('.navtoggle'), nav=document.querySelector('.nav');
 if(toggler&&nav){toggler.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggler.setAttribute('aria-expanded',String(open));});nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('open');toggler.setAttribute('aria-expanded','false');}});}
 document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{
  const type=btn.dataset.filter;
  document.querySelectorAll('.filter').forEach(el=>el.setAttribute('aria-pressed',String(el===btn)));
  document.querySelectorAll('.group[data-category]').forEach(el=>{el.hidden=type!=='all'&&el.dataset.category!==type;});
  const count=document.querySelectorAll('.group[data-category]:not([hidden]) .project-card').length;
  const status=document.querySelector('#filter-status');if(status)status.textContent=count+' matching projects';
 }));
});
