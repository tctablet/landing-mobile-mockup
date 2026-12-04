(()=>{'use strict';
 const panel=document.querySelector('.p2-flight');if(!panel)return;
 const rail=panel.querySelector('.fc-track'),slides=[...rail.querySelectorAll('.fc-card')],buttons=[...panel.querySelectorAll('[data-fc-go]')];
 const prev=panel.querySelector('[data-fc-prev]'),next=panel.querySelector('[data-fc-next]');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');let current=0,frame;
 const positions=()=>slides.map(s=>s.offsetLeft-slides[0].offsetLeft);
 function nearest(){const points=positions();return points.reduce((best,p,i)=>Math.abs(p-rail.scrollLeft)<Math.abs(points[best]-rail.scrollLeft)?i:best,0)}
 function reflect(){current=nearest();buttons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===current)));prev.disabled=current===0;next.disabled=current===slides.length-1;}
 function go(i){const index=Math.max(0,Math.min(slides.length-1,i));rail.scrollTo({left:positions()[index],behavior:reduced.matches?'instant':'smooth'});}
 prev.addEventListener('click',()=>go(nearest()-1));next.addEventListener('click',()=>go(nearest()+1));buttons.forEach((button,i)=>button.addEventListener('click',()=>go(i)));
 rail.addEventListener('scroll',()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(reflect)},{passive:true});
 rail.addEventListener('keydown',e=>{const targets={ArrowRight:current+1,ArrowLeft:current-1,Home:0,End:slides.length-1};if(e.key in targets){e.preventDefault();go(targets[e.key])}});
 let previousWidth=0;
 new ResizeObserver(()=>{if(rail.clientWidth!==previousWidth){previousWidth=rail.clientWidth;rail.scrollTo({left:positions()[current],behavior:'instant'});reflect()}}).observe(rail);
 reflect();
})();
