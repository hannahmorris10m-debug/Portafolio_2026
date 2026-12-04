const menuButton=document.getElementById('menu-btn');
const menu=document.getElementById('menu');
menuButton.addEventListener('click',()=>menuButton.setAttribute('aria-expanded',String(menu.classList.toggle('abierto'))));
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.classList.remove('abierto');menuButton.setAttribute('aria-expanded','false')}));
const progress=document.querySelector('.reading-progress');
function updateProgress(){const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?scrollY/max*100:0)+'%'}
addEventListener('scroll',updateProgress,{passive:true});addEventListener('resize',updateProgress);updateProgress();
if('IntersectionObserver' in window){
 const sections=document.querySelectorAll('main section');
 const navObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){menu.querySelectorAll('a').forEach(a=>a.classList.toggle('current',a.hash==='#'+e.target.id))}}),{rootMargin:'-15% 0px -55% 0px'});sections.forEach(s=>navObserver.observe(s));
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll('section:not(#home) > .contenedor').forEach(e=>{e.classList.add('reveal');obs.observe(e)});document.body.classList.add('reveal-ready');}
}
