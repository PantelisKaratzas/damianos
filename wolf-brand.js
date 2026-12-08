(()=>{'use strict';
const LOGO_URL='https://i.ibb.co/JjvTZcfg/Eleven-Labs-Background-removal.png';
const addHeaderLogo=()=>{
 const brand=document.querySelector('.site-head .brand,.site-header .brand');
 if(!brand||brand.querySelector('.kd-wolf-brand-logo'))return;
 const mark=brand.querySelector('.brand-mark');
 const img=document.createElement('img');
 img.className='kd-wolf-brand-logo';
 img.src=LOGO_URL;
 img.alt='Wolves Finest';
 img.decoding='async';
 img.style.cssText='display:block;width:100%;height:100%;max-width:100%;max-height:100%;object-fit:contain;background:transparent;border:0;box-shadow:none;';
 if(mark){
  mark.replaceChildren(img);
  mark.style.setProperty('background','transparent','important');
  mark.style.setProperty('border','0','important');
  mark.style.setProperty('box-shadow','none','important');
  mark.style.setProperty('padding','0','important');
 }else{
  img.style.cssText+='width:42px;height:42px;flex:0 0 42px;';
  brand.prepend(img);
 }
};
const addWolvesSectionLogo=()=>{
 if(!/wolves-finest/i.test(location.pathname))return;
 const headings=[...document.querySelectorAll('h1,h2,h3,h4')];
 const heading=headings.find(el=>/wolves\s*finest/i.test(el.textContent||''));
 if(!heading||heading.parentElement?.querySelector(':scope > .kd-wolves-section-logo'))return;
 const img=document.createElement('img');
 img.className='kd-wolves-section-logo';
 img.src=LOGO_URL;
 img.alt='Wolves Finest';
 img.decoding='async';
 img.style.cssText='display:block;width:clamp(110px,18vw,170px);height:auto;max-height:140px;object-fit:contain;object-position:left center;background:transparent;border:0;box-shadow:none;margin:0 0 18px;';
 heading.parentElement.insertBefore(img,heading);
};
const run=()=>{addHeaderLogo();addWolvesSectionLogo();};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run,{once:true});else run();
const observer=new MutationObserver(run);
observer.observe(document.documentElement,{childList:true,subtree:true});
setTimeout(()=>observer.disconnect(),10000);
})();