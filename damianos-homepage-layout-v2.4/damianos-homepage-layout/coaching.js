(()=>{'use strict';
const q=(s,r=document)=>r.querySelector(s), qa=(s,r=document)=>[...r.querySelectorAll(s)];
const fold=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\s+/g,' ').trim();
const en=()=>document.documentElement.lang.toLowerCase().startsWith('en');
const tr=(el,gr,eng)=>{el.dataset.el=gr;el.dataset.en=eng;el.textContent=en()?eng:gr;return el;};
function init(){
 const hero=q('.hero'), actions=hero&&q('.hero-copy .actions,.actions',hero), photo=hero&&q('.hero-photo,.portrait',hero), section=q('#online-coaching'), form=q('#dc-form');
 if(!hero||!actions)return;
 const copy=q('.hero-copy',hero)||actions.parentElement;
 let grid=photo&&photo.parentElement;while(grid&&grid!==hero&&!grid.contains(copy))grid=grid.parentElement;
 if(!grid||!grid.contains(copy))grid=hero;
 const branch=el=>{while(el&&el.parentElement!==grid)el=el.parentElement;return el;};
 const photoBox=photo&&branch(photo),copyBox=branch(copy);
 const existing=qa('a,button',actions); const find=(regex)=>existing.find(x=>regex.test(fold((x.getAttribute('href')||'')+' '+x.textContent)));
 const link=(href,gr,eng,orig)=>{const el=orig&&orig.tagName==='A'?orig:document.createElement('a');el.href=href;el.className='btn kdhl-action';return tr(el,gr,eng);};
 const story=find(/about|story|journey|ιστορι|πορεια/), business=find(/business|επιχειρησ/), charity=find(/philanthrop|impact|κοινωνικ|φιλανθρωπ|προσφορ/);
 const storyTarget=q('#story')?'#story':(story?.getAttribute('href')||'/about/');
 const businessTarget=q('#business')?'#business':q('#businesses')?'#businesses':(business?.getAttribute('href')||'/businesses/');
 const charityTarget=q('#philanthropy')?'#philanthropy':q('#impact')?'#impact':(charity?.getAttribute('href')||'#philanthropy');
 const coach=link('#online-coaching','Online Coaching','Online Coaching');coach.classList.add('kdhl-open');coach.setAttribute('aria-expanded','false');
 actions.classList.add('kdhl-actions');actions.replaceChildren(link(storyTarget,'Η ιστορία μου','My story',story),link(businessTarget,'Επιχειρήσεις','Businesses',business),coach,link(charityTarget,'Κοινωνική προσφορά','Social impact',charity));
 // Retire the generic contact section, keeping any existing coaching form intact.
 qa('section').filter(x=>x!==section&&!x.contains(form)&&(/^(contact|contact-us|epikoinonia)$/.test(x.id)||qa('h2,.eyebrow',x).some(h=>/^(επικοινωνια|contact|get in touch)$/.test(fold(h.textContent))))).forEach(x=>x.remove());
 qa('a[href="#contact"],a[href="#contact-us"]').forEach(x=>{x.href='#online-coaching';x.classList.add('kdhl-open');tr(x,'Online Coaching','Online Coaching');});
 if(!section||!form||!photoBox||!copyBox||photoBox===copyBox)return;
 const anchor=q('#business,#businesses')||q('#philanthropy,#impact')||hero;anchor.after(section);
 const inner=q('.dc-inner',section)||section;
 const sectionCTA=link('#online-coaching','Ζήτησε προσωπική συνεδρία','Request a private session');sectionCTA.classList.add('kdhl-open');(q('.dc-copy',section)||inner).append(sectionCTA);section.classList.add('kdhl-coach-section');
 const panel=document.createElement('div');panel.className='kdhl-panel';panel.id='kdhl-coach-panel';panel.hidden=true;panel.setAttribute('aria-label','Private one-to-one online coaching');
 const close=document.createElement('button');close.type='button';close.className='kdhl-close';tr(close,'← Επιστροφή','← Back');panel.append(close,form);grid.append(panel);
 grid.classList.add('kdhl-grid');photoBox.classList.add('kdhl-photo');copyBox.classList.add('kdhl-copy');coach.setAttribute('aria-controls',panel.id);
 const msg=document.createElement('p');msg.className='kdhl-confirm';msg.setAttribute('role','status');msg.hidden=true;actions.after(msg);
 const status=q('#dc-status',form);let opened=false,submitting=false,last=null;
 const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
 function move(fn){const before=photoBox.getBoundingClientRect();fn();const after=photoBox.getBoundingClientRect();if(!reduced()&&photoBox.animate&&before.width&&after.width){photoBox.getAnimations().forEach(a=>a.cancel());photoBox.animate([{transform:`translate(${before.left-after.left}px,${before.top-after.top}px)`},{transform:'none'}],{duration:480,easing:'cubic-bezier(.2,.75,.2,1)'});}}
 function open(e){if(opened)return;last=e||coach;opened=true;msg.hidden=true;move(()=>{grid.classList.add('kdhl-opened');panel.hidden=false;copyBox.hidden=true;});coach.setAttribute('aria-expanded','true');hero.scrollIntoView({behavior:reduced()?'auto':'smooth',block:'start'});if(!reduced())panel.animate?.([{opacity:0,transform:'translateX(18px)'},{opacity:1,transform:'none'}],{duration:420,easing:'ease-out'});requestAnimationFrame(()=>close.focus({preventScroll:true}));}
 function back(success=false){if(!opened||submitting)return;opened=false;move(()=>{grid.classList.remove('kdhl-opened');panel.hidden=true;copyBox.hidden=false;});coach.setAttribute('aria-expanded','false');if(success){msg.hidden=false;tr(msg,'Το αίτημά σου υποβλήθηκε. Θα επικοινωνήσουμε μαζί σου για την επιβεβαίωση του ραντεβού.','Your request was submitted. We will contact you to confirm your appointment.');}else (last?.isConnected&&last===coach?last:coach).focus({preventScroll:true});}
 document.addEventListener('click',e=>{const a=e.target.closest('.kdhl-open,a[href="#online-coaching"]');if(a){e.preventDefault();open(a);}});close.addEventListener('click',()=>back());document.addEventListener('keydown',e=>{if(e.key==='Escape'&&opened&&!submitting)back();});
 qa('[data-en]',section).concat(qa('[data-en]',panel)).forEach(x=>{if(!x.dataset.el)x.dataset.el=x.textContent;});
 const sync=()=>{qa('[data-el][data-en]',section).concat(qa('[data-el][data-en]',panel),qa('[data-el][data-en]',actions),[msg]).forEach(x=>{const v=x.dataset[en()?'en':'el'];if(v&&x.textContent!==v)x.textContent=v;});};new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});sync();
 form.addEventListener('submit',async e=>{e.preventDefault();if(submitting)return;const b=q('button[type=submit]',form);submitting=true;b.disabled=true;close.disabled=true;status.textContent=en()?'Sending…':'Αποστολή…';let success=false;
 try{if(!window.DamianosCoaching)throw new Error(en()?'Coaching service is not configured.':'Η υπηρεσία coaching δεν έχει ρυθμιστεί.');const d=new FormData(form);d.append('action','damianos_coaching_request');d.append('nonce',DamianosCoaching.nonce);const r=await fetch(DamianosCoaching.url,{method:'POST',body:d,credentials:'same-origin'});const j=await r.json();if(!j.success){const c=j.data?.code;throw new Error(c==='expired'?(en()?'Refresh the page and try again.':'Ανανέωσε τη σελίδα και δοκίμασε ξανά.'):c==='invalid'?(en()?'Check the details and choose a future date and time.':'Έλεγξε τα στοιχεία και επίλεξε μελλοντική ημερομηνία και ώρα.'):c==='rate'?(en()?'Please try again in a minute.':'Δοκίμασε ξανά σε ένα λεπτό.'):(en()?'Unable to send. Please try again.':'Η αποστολή απέτυχε. Δοκίμασε ξανά.'));}success=true;form.reset();status.textContent='';}catch(err){status.textContent=err.message||'Error';}finally{submitting=false;b.disabled=false;close.disabled=false;if(success)back(true);}});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();})();
