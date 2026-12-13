const els=[...document.querySelectorAll('[data-s]')], pill=document.querySelector('.pill'), root=document.body;
const max=Math.max(...els.map(e=>+e.dataset.s)), q=new URLSearchParams(location.search).get('t');
function show(n){
  els.forEach(e=>e.classList.toggle('on',+e.dataset.s<=n));
  document.querySelectorAll('[data-hot]').forEach(e=>e.classList.toggle('hot',+e.dataset.hot<=n));
  const st=n>=max?3:n>=+(pill.dataset.at||5)?2:1; pill.dataset.st=st; pill.querySelector('span').textContent=pill.dataset['l'+st];
  root.classList.toggle('done',st===3);
}
if(q!==null)document.documentElement.classList.add('freeze');
if(q!==null||matchMedia('(prefers-reduced-motion: reduce)').matches) show(q===null?max:+q);
else{let n=0;show(0);const tick=()=>{n++;show(n);setTimeout(n>=max?()=>{n=0;show(0);setTimeout(tick,900)}:tick,n>=max?4200:900)};setTimeout(tick,700)}
(() => {
  const mq = matchMedia('(min-width:1101px)');
  const fit = () => {
    for (const h of document.querySelectorAll('.head')) {
      const p = h.querySelector(':scope > p');
      if (!p) continue;
      h.classList.remove('one');
      if (!mq.matches) continue;
      const lh = parseFloat(getComputedStyle(p).lineHeight);
      h.classList.toggle('one', p.getBoundingClientRect().height < lh * 1.5);
    }
  };
  fit();
  addEventListener('resize', fit);
  if (document.fonts) document.fonts.ready.then(fit);
})();
(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return;
const hs=document.querySelectorAll('#hero-h, .head h2');let i;
const split=n=>[...n.childNodes].forEach(c=>{if(c.nodeType===1){if(c.tagName!=='BR')split(c);return}if(c.nodeType!==3)return;
 const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){f.append(w);return}
  const ww=document.createElement('span');ww.className='ww';ww.setAttribute('aria-hidden','true');
  [...w].forEach(ch=>{const s=document.createElement('span');s.className='wv';s.style.setProperty('--i',i++);s.textContent=ch;ww.append(s)});f.append(ww)});c.replaceWith(f)});
hs.forEach(h=>{i=0;h.setAttribute('aria-label',h.innerText.replace(/\s+/g,' ').trim());split(h);h.classList.add('wv-on')});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('wv-go');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
hs.forEach(h=>io.observe(h))})();
