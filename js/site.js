
(() => {
 const cfg = window.FO_CONFIG || {};
 const toggle = document.querySelector('.menu-toggle');
 const nav = document.querySelector('.nav-links');
 if(toggle && nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation')})}
 document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
 const reveal = document.querySelectorAll('.reveal');
 if('IntersectionObserver' in window){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.12});reveal.forEach(el=>io.observe(el))}else reveal.forEach(el=>el.classList.add('visible'));
 const wa = document.querySelector('.whatsapp-float');
 if(wa){wa.addEventListener('click',e=>{const n=(cfg.whatsappNumber||'').replace(/\D/g,'');if(n.length>=10){wa.href=`https://wa.me/${n}?text=${encodeURIComponent('Hello Dr. Funmilola Olabisi. I would like to make a professional enquiry.')}`}else{e.preventDefault();window.location.href='contact.html?channel=whatsapp'}});if((cfg.whatsappNumber||'').replace(/\D/g,'').length>=10)wa.href=`https://wa.me/${cfg.whatsappNumber.replace(/\D/g,'')}?text=${encodeURIComponent('Hello Dr. Funmilola Olabisi. I would like to make a professional enquiry.')}`;}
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
