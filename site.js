(function(){const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;const menuBtn=document.querySelector('.nav-toggle');const menu=document.querySelector('.main-nav');if(menuBtn&&menu){menuBtn.addEventListener('click',()=>{const open=menu.classList.toggle('open');menuBtn.setAttribute('aria-expanded',String(open));document.body.classList.toggle('menu-open',open)});menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.classList.remove('open');menuBtn.setAttribute('aria-expanded','false');document.body.classList.remove('menu-open')}));window.addEventListener('keydown',e=>{if(e.key==='Escape'){menu.classList.remove('open');menuBtn.setAttribute('aria-expanded','false');document.body.classList.remove('menu-open')}})}const topButton=document.querySelector('.back-top');if(topButton)topButton.addEventListener('click',()=>window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));if(!reduced&&'IntersectionObserver' in window){document.body.classList.add('motion-on');const io=new IntersectionObserver((entries,observer)=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}})},{threshold:.08,rootMargin:'0px 0px -6% 0px'});document.querySelectorAll('.reveal').forEach(el=>io.observe(el));}
const track=document.querySelector('.timeline-track');const progress=track?.querySelector('.timeline-progress');const rows=track?Array.from(track.querySelectorAll('.timeline-row')):[];if(track&&progress&&rows.length){if(reduced){progress.style.height='100%';rows.forEach(row=>row.classList.add('is-visible'))}else{let queued=false;function update(){const rect=track.getBoundingClientRect();const viewportCursor=window.innerHeight*.73;const drawn=Math.max(0,Math.min(rect.height,viewportCursor-rect.top));progress.style.height=drawn+'px';rows.forEach(row=>{const top=row.offsetTop+35;row.classList.toggle('is-visible',drawn>=top)});queued=false}function request(){if(!queued){queued=true;requestAnimationFrame(update)}}window.addEventListener('scroll',request,{passive:true});window.addEventListener('resize',request);request()}}})();

/* Editorial interactions: progressively enhanced, keyboard friendly. */
(function(){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const root=document.documentElement;
 const bar=document.createElement('div');bar.className='reading-progress';bar.setAttribute('aria-hidden','true');document.body.append(bar);
 const links=[...document.querySelectorAll('.chapter-nav a[href^="#"]')];
 const chapters=links.map(a=>document.getElementById(a.hash.slice(1))).filter(Boolean);
 let pending=false;
 function refresh(){const max=root.scrollHeight-innerHeight;bar.style.transform='scaleX('+Math.max(0,Math.min(1,max>0?scrollY/max:0))+')';let active=null;for(const section of chapters){if(section.getBoundingClientRect().top<=innerHeight*.35)active=section.id;}for(const a of links){if(a.hash.slice(1)===active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');}pending=false;}
 function queue(){if(!pending){pending=true;requestAnimationFrame(refresh);}}
 addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue);queue();
 if('IntersectionObserver' in window&&!reduced.matches){const observer=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){e.target.classList.add('is-visible');observer.unobserve(e.target);}}},{threshold:.08});for(const selector of ['.research-grid','.chapter-cards','.source-overview','.dc-nav-grid','.member-grid']){document.querySelectorAll(selector).forEach(group=>{[...group.children].forEach((item,i)=>{item.style.setProperty('--entrance-delay',Math.min(i,5)*65+'ms');});});}const observeNew=()=>document.querySelectorAll('.source-entry.reveal:not(.is-visible)').forEach(el=>observer.observe(el));const bibliography=document.getElementById('bibliography');if(bibliography){new MutationObserver(observeNew).observe(bibliography,{childList:true});observeNew();}}
 const video=document.querySelector('.hero-video');if(video&&reduced.matches){video.pause();video.removeAttribute('autoplay');}
})();

/* Shared floating back-to-top: preserve the original button and accessible name. */
(function(){
  var button=document.querySelector('.back-top');
  if(!button||button.classList.contains('back-top-enhanced'))return;
  var reduced=matchMedia('(prefers-reduced-motion: reduce)');
  var label=document.createElement('span');
  label.className='back-top-label';
  label.textContent=button.textContent.trim()||'To the Top';
  var note=document.createElement('span');
  note.className='back-top-note';
  note.setAttribute('aria-hidden','true');
  note.hidden=true;
  var svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','0 0 24 24');
  svg.setAttribute('fill','none');
  svg.setAttribute('stroke','currentColor');
  svg.setAttribute('stroke-width','1.9');
  svg.setAttribute('stroke-linecap','round');
  svg.setAttribute('stroke-linejoin','round');
  svg.setAttribute('focusable','false');
  var path=document.createElementNS('http://www.w3.org/2000/svg','path');
  path.setAttribute('d','M9 18V5l12-3v13M9 9l12-3');
  svg.appendChild(path);
  [[6,18],[18,15]].forEach(function(p){
    var ellipse=document.createElementNS('http://www.w3.org/2000/svg','ellipse');
    ellipse.setAttribute('cx',p[0]);ellipse.setAttribute('cy',p[1]);
    ellipse.setAttribute('rx','3');ellipse.setAttribute('ry','2.5');
    ellipse.setAttribute('fill','currentColor');ellipse.setAttribute('stroke','none');
    svg.appendChild(ellipse);
  });
  note.appendChild(svg);
  var originalWidth=button.getBoundingClientRect().width;
  button.replaceChildren(label,note);
  button.setAttribute('aria-label','Scroll to top');
  button.classList.add('back-top-enhanced');
  button.style.setProperty('--bt-label-width',Math.max(96,Math.ceil(originalWidth))+'px');
  var isNote=null,queued=false,floating=false,lastFloatY=0;
  function float(y){
    if(reduced.matches||floating||button.matches(':focus-visible,:hover'))return;
    floating=true;lastFloatY=y;button.classList.add('bt-floating');
  }
  function stopFloat(){
    floating=false;button.classList.remove('bt-floating');
  }
  button.addEventListener('animationend',function(e){if(e.animationName==='bt-hover-in-air')stopFloat();});
  button.addEventListener('animationcancel',function(e){if(e.animationName==='bt-hover-in-air')stopFloat();});
  function update(){
    queued=false;
    var y=Math.max(0,window.scrollY||document.documentElement.scrollTop||0);
    var next=isNote===true?y>64:y>=100;
    if(next!==isNote){
      isNote=next;
      button.classList.toggle('is-note',next);
      stopFloat();float(y);
    }else if(Math.abs(y-lastFloatY)>=120){float(y);}
  }
  function queue(){if(!queued){queued=true;requestAnimationFrame(update);}}
  addEventListener('scroll',queue,{passive:true});
  addEventListener('resize',queue);
  addEventListener('pageshow',queue);
  function onPreference(){if(reduced.matches)stopFloat();else{lastFloatY=-120;queue();}}
  if(reduced.addEventListener)reduced.addEventListener('change',onPreference);
  else if(reduced.addListener)reduced.addListener(onPreference);
  update();
})();
