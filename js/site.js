
(() => {
 const cfg = window.FO_CONFIG || {};

 // Cookie preferences: essential storage only by default; optional analytics is consent-gated.
 const cookieBanner=document.querySelector('[data-cookie-banner]');
 const cookieBackdrop=document.querySelector('[data-cookie-backdrop]');
 const cookiePrefs=document.querySelector('[data-cookie-preferences]');
 const analyticsToggle=document.querySelector('[data-cookie-analytics]');
 const consentKey='fo-cookie-consent-v1';
 const readConsent=()=>{try{return JSON.parse(localStorage.getItem(consentKey)||'null')}catch(_){return null}};
 const showCookieBanner=()=>{if(!cookieBanner)return;cookieBanner.hidden=false;if(cookieBackdrop)cookieBackdrop.hidden=false;document.body.classList.add('cookie-open')};
 const hideCookieBanner=()=>{if(cookieBanner)cookieBanner.hidden=true;if(cookieBackdrop)cookieBackdrop.hidden=true;document.body.classList.remove('cookie-open')};
 const saveConsent=(analytics)=>{const value={essential:true,analytics:!!analytics,updatedAt:new Date().toISOString()};localStorage.setItem(consentKey,JSON.stringify(value));hideCookieBanner();};
 const savedConsent=readConsent();
 if(!savedConsent)showCookieBanner();
 if(analyticsToggle)analyticsToggle.checked=!!(savedConsent&&savedConsent.analytics);
 document.querySelector('[data-cookie-accept]')?.addEventListener('click',()=>saveConsent(true));
 document.querySelector('[data-cookie-reject]')?.addEventListener('click',()=>saveConsent(false));
 document.querySelector('[data-cookie-manage]')?.addEventListener('click',()=>{if(cookiePrefs)cookiePrefs.hidden=false;const actions=document.querySelector('[data-cookie-actions]');if(actions)actions.hidden=true;if(analyticsToggle)analyticsToggle.checked=!!(readConsent()&&readConsent().analytics)});
 document.querySelector('[data-cookie-save]')?.addEventListener('click',()=>saveConsent(!!analyticsToggle?.checked));
 document.querySelector('[data-cookie-back]')?.addEventListener('click',()=>{if(cookiePrefs)cookiePrefs.hidden=true;const actions=document.querySelector('[data-cookie-actions]');if(actions)actions.hidden=false});
 document.querySelectorAll('[data-cookie-open]').forEach(b=>b.addEventListener('click',()=>{if(cookiePrefs)cookiePrefs.hidden=true;const actions=document.querySelector('[data-cookie-actions]');if(actions)actions.hidden=false;const c=readConsent();if(analyticsToggle)analyticsToggle.checked=!!(c&&c.analytics);showCookieBanner()}));
 // No analytics provider is configured in this release. A stored opt-in alone never loads tracking.
 if(cfg.analyticsEnabled && cfg.analyticsProvider && cfg.analyticsId && savedConsent?.analytics){
   // Provider-specific analytics integration must be added and reviewed before enabling this flag.
 }

 const root=document.documentElement;
 if(localStorage.getItem('fo-theme')==='dark')root.dataset.theme='dark';
 document.querySelectorAll('[data-theme-toggle]').forEach(b=>b.addEventListener('click',()=>{const dark=root.dataset.theme!=='dark';root.dataset.theme=dark?'dark':'light';localStorage.setItem('fo-theme',dark?'dark':'light');b.setAttribute('aria-pressed',String(dark));}));
 const fr={'Home':'Accueil','About':'À propos','Expertise':'Domaines d’expertise','Experience':'Expérience','Speaking':'Conférences','Insights':'Perspectives','Contact':'Contact','Enquire ↗':'Prendre contact ↗','Skip to content':'Aller au contenu'};
 document.querySelectorAll('[data-language-toggle]').forEach(b=>b.addEventListener('click',()=>{const french=root.lang!=='fr';root.lang=french?'fr':'en';b.textContent=french?'EN':'FR';document.querySelectorAll('.nav-links a').forEach(a=>{if(!a.dataset.enLabel)a.dataset.enLabel=a.textContent.trim();a.textContent=french?(fr[a.dataset.enLabel]||a.dataset.enLabel):a.dataset.enLabel});document.querySelectorAll('.nav-cta').forEach(a=>{if(!a.dataset.enLabel)a.dataset.enLabel=a.textContent.trim();a.textContent=french?'Prendre contact ↗':a.dataset.enLabel});document.querySelectorAll('.skip').forEach(a=>a.textContent=french?'Aller au contenu':'Skip to content');}));
 // Register relative to this script so root and subdirectory deployments resolve correctly.
 const siteScriptURL=document.currentScript?.src;
 if('serviceWorker' in navigator && location.protocol.startsWith('http') && siteScriptURL){
   const workerURL=new URL('../sw.js',siteScriptURL);
   const workerScope=new URL('../',siteScriptURL).pathname;
   navigator.serviceWorker.register(workerURL,{scope:workerScope}).then(reg=>{
     let updateNoticeShown=false;
     const showUpdateNotice=worker=>{
       if(updateNoticeShown||!worker)return;
       updateNoticeShown=true;
       const b=document.createElement('button');
       b.className='update-notice';b.type='button';
       b.textContent='A website update is ready — reload';
       b.setAttribute('aria-label','Activate the latest website update and reload this page');
       b.addEventListener('click',()=>worker.postMessage({type:'SKIP_WAITING'}));
       document.body.append(b);
     };
     if(reg.waiting)showUpdateNotice(reg.waiting);
     reg.addEventListener('updatefound',()=>{
       const worker=reg.installing;
       if(worker)worker.addEventListener('statechange',()=>{
         if(worker.state==='installed'&&navigator.serviceWorker.controller)showUpdateNotice(worker);
       });
     });
     let reloadingForController=false;
     navigator.serviceWorker.addEventListener('controllerchange',()=>{
       if(reloadingForController)return;
       reloadingForController=true;
       location.reload();
     });
   }).catch(()=>{});
 }

 const searchToggle=document.querySelector('[data-search-toggle]');
 const searchForm=document.querySelector('[data-site-search]');
 const searchInput=document.querySelector('#site-search-input');
 if(searchToggle && searchForm){
   searchToggle.addEventListener('click',()=>{const opening=searchForm.hidden;searchForm.hidden=!opening;if(opening)searchInput?.focus();});
   searchForm.addEventListener('submit',e=>{e.preventDefault();const q=searchInput?.value.trim();if(q)location.href=`search.html?q=${encodeURIComponent(q)}`;});
 }

 // Homepage institutional systems lens: a keyboard-operable, no-dependency content explorer.
 const lensData={
  records:{index:'01 / 04',heading:'Records that preserve institutional memory',copy:'Reliable records support continuity, accountability and informed administration. The central questions concern accuracy, access, consistency, security and the responsible use of information.',question:'Are records dependable, retrievable and governed by clear responsibilities?'},
  governance:{index:'02 / 04',heading:'Governance that turns policy into practice',copy:'Policies and governance arrangements matter when responsibilities, decision paths and compliance expectations are understood. The focus is on clarity, accountability and consistent application.',question:'Are decision rights, policies and accountability mechanisms clear in day-to-day practice?'},
  processes:{index:'03 / 04',heading:'Academic processes that work together',copy:'Admissions, registration, examinations, results, academic calendars and committee processes form a connected administrative environment. Coherence between them helps reduce avoidable friction.',question:'Do connected academic processes support dependable service and institutional continuity?'},
  people:{index:'04 / 04',heading:'People equipped to serve and lead well',copy:'Institutional systems are carried by people. Mentorship, professional development, communication and intercultural understanding contribute to a capable and purposeful working environment.',question:'Are people supported with the clarity, skills and development needed to fulfil their responsibilities?'}
 };
 const lens=document.querySelector('[data-lens-explorer]');
 if(lens){const buttons=[...lens.querySelectorAll('[data-lens]')];const index=lens.querySelector('[data-lens-index]');const heading=lens.querySelector('[data-lens-heading]');const copy=lens.querySelector('[data-lens-copy]');const question=lens.querySelector('[data-lens-question]');const activate=key=>{const item=lensData[key];if(!item)return;buttons.forEach(b=>{const active=b.dataset.lens===key;b.classList.toggle('is-active',active);b.setAttribute('aria-pressed',String(active))});if(index)index.textContent=item.index;if(heading)heading.textContent=item.heading;if(copy)copy.textContent=item.copy;if(question)question.textContent=item.question};buttons.forEach((b,i)=>{b.addEventListener('click',()=>activate(b.dataset.lens));b.addEventListener('keydown',e=>{if(!['ArrowDown','ArrowUp','Home','End'].includes(e.key))return;e.preventDefault();let n=i;if(e.key==='ArrowDown')n=(i+1)%buttons.length;if(e.key==='ArrowUp')n=(i-1+buttons.length)%buttons.length;if(e.key==='Home')n=0;if(e.key==='End')n=buttons.length-1;buttons[n].focus()})})}
 // Insights taxonomy filter
 const insightFilter=document.querySelector('#insight-filter');
 if(insightFilter){const cards=[...document.querySelectorAll('.editorial-card[data-topic]')];const count=document.querySelector('#filter-count');const update=()=>{let visible=0;cards.forEach(card=>{const show=insightFilter.value==='all'||card.dataset.topic===insightFilter.value;card.hidden=!show;if(show)visible++});if(count)count.textContent=`Showing ${visible} ${visible===1?'perspective':'perspectives'}`};insightFilter.addEventListener('change',update);update();}
 // Accessible article reading controls
 const article=document.querySelector('.article');
 if(article){let scale=1;document.querySelectorAll('[data-font]').forEach(btn=>btn.addEventListener('click',()=>{scale=Math.max(.9,Math.min(1.25,scale+(btn.dataset.font==='up'?.05:-.05)));article.style.setProperty('--reading-scale',scale);article.querySelectorAll('p').forEach(el=>el.style.fontSize=`${1.04*scale}rem`)}));document.querySelector('[data-print]')?.addEventListener('click',()=>window.print());document.querySelector('[data-share]')?.addEventListener('click',async()=>{const data={title:document.title,url:location.href};try{if(navigator.share)await navigator.share(data);else if(navigator.clipboard){await navigator.clipboard.writeText(location.href);const b=document.querySelector('[data-share]');b.textContent='Link copied';setTimeout(()=>b.textContent='Share',1800)}}catch(_){}});const bar=document.querySelector('[data-reading-progress]');const updateProgress=()=>{const rect=article.getBoundingClientRect();const total=article.offsetHeight-innerHeight;const passed=Math.max(0,Math.min(total,-rect.top));if(bar)bar.style.width=`${total>0?passed/total*100:0}%`};window.addEventListener('scroll',updateProgress,{passive:true});updateProgress();}
 // Global interface effects: scroll progress, back-to-top and accessible search shortcut.
 const progressFill=document.querySelector('[data-scroll-progress]');
 const topButton=document.querySelector('[data-back-to-top]');
 const updateScrollUI=()=>{const doc=document.documentElement;const max=doc.scrollHeight-innerHeight;const pct=max>0?doc.scrollTop/max*100:0;if(progressFill)progressFill.style.width=`${pct}%`;if(topButton)topButton.classList.toggle('is-visible',doc.scrollTop>480)};
 window.addEventListener('scroll',updateScrollUI,{passive:true});updateScrollUI();
 topButton?.addEventListener('click',()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));
 document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(searchForm){searchForm.hidden=false;searchInput?.focus()}}if(e.key==='Escape'&&searchForm&&!searchForm.hidden){searchForm.hidden=true;searchToggle?.focus()}});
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
