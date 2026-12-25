
(() => {
 const cfg = window.FO_CONFIG || {};
 const root=document.documentElement;
 if(localStorage.getItem('fo-theme')==='dark')root.dataset.theme='dark';
 document.querySelectorAll('[data-theme-toggle]').forEach(b=>b.addEventListener('click',()=>{const dark=root.dataset.theme!=='dark';root.dataset.theme=dark?'dark':'light';localStorage.setItem('fo-theme',dark?'dark':'light');b.setAttribute('aria-pressed',String(dark));}));
 const fr={'Home':'Accueil','About':'À propos','Expertise':'Domaines d’expertise','Experience':'Expérience','Speaking':'Conférences','Insights':'Perspectives','Contact':'Contact','Enquire ↗':'Prendre contact ↗','Skip to content':'Aller au contenu'};
 document.querySelectorAll('[data-language-toggle]').forEach(b=>b.addEventListener('click',()=>{const french=root.lang!=='fr';root.lang=french?'fr':'en';b.textContent=french?'EN':'FR';document.querySelectorAll('.nav-links a').forEach(a=>{const k=a.textContent.trim();if(fr[k])a.textContent=fr[k]});document.querySelectorAll('.nav-cta').forEach(a=>a.textContent=french?'Prendre contact ↗':'Enquire ↗');document.querySelectorAll('.skip').forEach(a=>a.textContent=french?'Aller au contenu':'Skip to content');}));
 if('serviceWorker' in navigator && location.protocol.startsWith('http'))navigator.serviceWorker.register('/sw.js').catch(()=>{});
 const toggle = document.querySelector('.menu-toggle');
 const nav = document.querySelector('.nav-links');
 if(toggle && nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation')})}
 document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
 const reveal = document.querySelectorAll('.reveal');
 if('IntersectionObserver' in window){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.12});reveal.forEach(el=>io.observe(el))}else reveal.forEach(el=>el.classList.add('visible'));
 const wa=document.querySelector('.whatsapp-float'); if(wa){const n=(cfg.whatsappNumber||'2349038497566').replace(/\D/g,'');wa.href=`https://wa.me/${n}?text=${encodeURIComponent('Hello Dr. Funmilola Olabisi. I would like to make a professional enquiry.')}`;wa.target='_blank';wa.rel='noopener noreferrer';}
 const params = new URLSearchParams(location.search);
 const ch = params.get('channel');
 const requestedInterest = params.get('interest');
 const interest = document.querySelector('[name="interest"]');
 if(requestedInterest && interest){const allowed=['Speaking engagement','Teaching / academic engagement','Mentorship / professional development','Academic administration / institutional discussion','Research / knowledge exchange','Other professional enquiry'];if(allowed.includes(requestedInterest))interest.value=requestedInterest;}
 if(ch==='whatsapp' && interest){interest.value='Other professional enquiry';const msg=document.querySelector('[name="message"]');if(msg)msg.value='I would like to connect via WhatsApp. Please contact me using the details I provide below.'}
 document.querySelectorAll('form[data-netlify="true"]').forEach(form=>{
   form.addEventListener('submit',()=>{const s=form.querySelector('.form-status');if(s)s.textContent='Submitting…'});
 });
})();
