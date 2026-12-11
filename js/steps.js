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
