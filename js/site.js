(function(){
 const cfg=window.FO_CONFIG||{};
 const toggle=document.querySelector('.menu-toggle'), nav=document.querySelector('.nav-links');
 if(toggle&&nav){
  const close=()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Open navigation')};
  toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation')});
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){close();toggle.focus()}});
  document.addEventListener('click',e=>{if(nav.classList.contains('open')&&!nav.contains(e.target)&&!toggle.contains(e.target))close()});
  window.addEventListener('resize',()=>{if(window.innerWidth>720)close()});
 }
 document.querySelectorAll('[data-year]').forEach(n=>n.textContent=new Date().getFullYear());
 const page=document.body.dataset.page;document.querySelectorAll('[data-nav]').forEach(a=>{if(a.dataset.nav===page)a.setAttribute('aria-current','page')});
 if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');io.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll('.reveal').forEach(el=>io.observe(el));}else document.querySelectorAll('.reveal').forEach(el=>el.classList.add('is-visible'));
 const form=document.querySelector('#enquiry-form');if(form){const status=form.querySelector('.form-status');form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const d=new FormData(form);const subject=encodeURIComponent('Professional enquiry for Dr. Funmilola Olabisi');const body=encodeURIComponent(`Name: ${d.get('name')}\nEmail: ${d.get('email')}\nOrganisation: ${d.get('organisation')||'Not supplied'}\nEnquiry: ${d.get('message')}`);if(cfg.publicEmail){window.location.href=`mailto:${cfg.publicEmail}?subject=${subject}&body=${body}`;status.textContent='Your email application should open with the enquiry prepared. You must send the message from your email application.';}else{status.textContent='Enquiry delivery is not configured. Your information has not been sent or stored. Please do not submit sensitive or confidential information through this staging form.';}});}
})();
