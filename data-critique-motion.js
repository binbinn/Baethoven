/* Data Critique only: progressive, one-shot archive motion. */
(function(){
 const root=document.querySelector('.dc-redesign');
 if(!root||!('IntersectionObserver' in window)||!window.matchMedia)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 if(reduced.matches)return;
 const targets=[...root.querySelectorAll('.dc-page-title,.dc-nav-card,.dc-section-photo,.dc-chapter-heading,.dc-chapter-content h3,.dc-transition .dc-wrap,.dc-outro .dc-wrap')];
 const observer=new IntersectionObserver(entries=>{
   for(const entry of entries){if(entry.isIntersecting){entry.target.classList.add('dc-play');observer.unobserve(entry.target);}}
 },{threshold:0,rootMargin:'0px 0px -5% 0px'});
 const play=el=>{el.classList.add('dc-play');observer.unobserve(el);};
 targets.forEach(el=>{el.classList.remove('reveal');el.classList.add('dc-motion-target');observer.observe(el);});
 root.classList.add('dc-motion-ready');
 root.addEventListener('focusin',event=>{const el=event.target.closest('.dc-motion-target');if(el)play(el);});
 function showAll(){observer.disconnect();targets.forEach(play);root.classList.remove('dc-motion-ready');}
 if(reduced.addEventListener)reduced.addEventListener('change',e=>{if(e.matches)showAll();});
 window.addEventListener('pageshow',e=>{if(e.persisted)showAll();});
 // Reveal linked sections immediately when navigating by keyboard or hash.
 function revealHash(){const id=location.hash.slice(1);if(!id)return;const chapter=document.getElementById(id);if(chapter&&root.contains(chapter))chapter.querySelectorAll('.dc-motion-target').forEach(play);}
 window.addEventListener('hashchange',revealHash);revealHash();
})();