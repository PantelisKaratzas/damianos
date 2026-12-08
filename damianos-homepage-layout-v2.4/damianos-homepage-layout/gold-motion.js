(()=>{'use strict';
 const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
 if(reduce.matches||!('IntersectionObserver'in window)||!Element.prototype.animate)return;
 const play=(el,delay=0,kind='scroll')=>{
  if(reduce.matches||!el.getClientRects().length)return;
  // Individual translate avoids overriding transforms used by hover or coaching.
  const frames=kind==='hero'?[{opacity:.65,translate:'0 10px'},{opacity:1,translate:'0 0'}]:[{opacity:.68,translate:'0 14px'},{opacity:1,translate:'0 0'}];
  el.animate(frames,{duration:480,delay,easing:'cubic-bezier(.2,.7,.25,1)',fill:'none'});
 };
 function init(){
  const hero=document.querySelector('.hero');
  if(hero&&!hero.querySelector('.kdhl-opened')&&!hero.classList.contains('kdhl-opened')){
   [...hero.querySelectorAll('.kdhl-actions .kdhl-action')].forEach((el,i)=>play(el,i*65,'hero'));
  }
  const observer=new IntersectionObserver(entries=>{
   for(const entry of entries){if(!entry.isIntersecting)continue;observer.unobserve(entry.target);play(entry.target,Number(entry.target.dataset.kdhlMotionDelay)||0);}
  },{threshold:.12});
  // Do not animate the photo, form, entire sections or their layout containers.
  const nodes=[...document.querySelectorAll('section:not(.hero) h2, section:not(.hero) .eyebrow, .kdcs-card')].filter(el=>!el.closest('.hero,.kdhl-panel,form,[hidden],.kdcs-card h2'));
  nodes.forEach(el=>{if(el.matches('.kdcs-card')){el.dataset.kdhlMotionDelay=String((Array.from(el.parentElement.children).indexOf(el)%3)*60);}observer.observe(el);});
  const stop=()=>{if(reduce.matches)observer.disconnect();};
  if(reduce.addEventListener)reduce.addEventListener('change',stop);
 }
 // The existing coaching code builds the four buttons during DOMContentLoaded.
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>requestAnimationFrame(init),{once:true});else requestAnimationFrame(init);
})();
