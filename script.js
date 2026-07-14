const qs=(s,el=document)=>el.querySelector(s), qsa=(s,el=document)=>[...el.querySelectorAll(s)];
const progress=qs('#progress');
window.addEventListener('scroll',()=>{const h=document.documentElement.scrollHeight-innerHeight;progress.style.width=`${(scrollY/h)*100}%`});
const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.13});qsa('.reveal').forEach(el=>io.observe(el));
const menuBtn=qs('#menuBtn'),nav=qs('#nav');menuBtn.addEventListener('click',()=>{nav.classList.toggle('open');menuBtn.setAttribute('aria-expanded',nav.classList.contains('open'))});qsa('.nav a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
function openModal(id){const m=qs(id);m.classList.add('open');m.setAttribute('aria-hidden','false');document.body.style.overflow='hidden'}
function closeModal(m){m.classList.remove('open');m.setAttribute('aria-hidden','true');document.body.style.overflow=''}
qs('#openBook').addEventListener('click',()=>openModal('#bookModal'));qs('#bookStage').addEventListener('click',()=>openModal('#bookModal'));
qsa('[data-close]').forEach(b=>b.addEventListener('click',()=>closeModal(b.closest('.modal'))));qsa('.modal').forEach(m=>m.addEventListener('click',e=>{if(e.target===m)closeModal(m)}));
const pages=qsa('.book-page'),count=qs('#pageCount');let page=0;function showPage(n){page=(n+pages.length)%pages.length;pages.forEach((p,i)=>p.classList.toggle('active',i===page));count.textContent=`${page+1} / ${pages.length}`};qs('#prevPage').addEventListener('click',()=>showPage(page-1));qs('#nextPage').addEventListener('click',()=>showPage(page+1));
window.addEventListener('keydown',e=>{if(e.key==='Escape')qsa('.modal.open').forEach(closeModal);if(qs('#bookModal').classList.contains('open')){if(e.key==='ArrowRight')showPage(page+1);if(e.key==='ArrowLeft')showPage(page-1)}});
