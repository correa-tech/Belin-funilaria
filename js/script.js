const nav=document.getElementById('nav'),toggle=document.querySelector('.menu-toggle');
toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');toggle.textContent=open?'✕':'☰'});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.textContent='☰'}));
document.getElementById('year').textContent=new Date().getFullYear();
const reveals=document.querySelectorAll('.reveal');
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const obs=new IntersectionObserver((entries)=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target)}})},{threshold:.08});reveals.forEach(el=>obs.observe(el))}else reveals.forEach(el=>el.classList.add('visible'));
const items=[...document.querySelectorAll('[data-gallery]')],box=document.getElementById('lightbox'),large=document.getElementById('lightbox-image'),caption=document.getElementById('lightbox-caption');let current=0;
function show(i){current=(i+items.length)%items.length;const img=items[current].querySelector('img');large.src=img.src;large.alt=img.alt;caption.textContent=items[current].querySelector('span').textContent+'  /  '+(current+1)+' de '+items.length}
function close(){box.classList.remove('open');box.setAttribute('aria-hidden','true');document.body.classList.remove('locked');items[current].focus()}
items.forEach((item,i)=>item.addEventListener('click',()=>{show(i);box.classList.add('open');box.setAttribute('aria-hidden','false');document.body.classList.add('locked');box.querySelector('.lightbox-close').focus()}));
box.querySelector('.lightbox-close').addEventListener('click',close);box.querySelector('.lightbox-prev').addEventListener('click',()=>show(current-1));box.querySelector('.lightbox-next').addEventListener('click',()=>show(current+1));box.addEventListener('click',e=>{if(e.target===box)close()});
document.addEventListener('keydown',e=>{if(!box.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(current-1);if(e.key==='ArrowRight')show(current+1)});
