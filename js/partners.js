(()=>{
if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
const MS={dilly:2376,colly:3024,pallo:3600,casey:3312};
const load=u=>fetch(u).then(r=>r.ok?r.blob():Promise.reject(u));
const sec=document.querySelector('#partners'); if(!sec) return;
new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting) return; o.disconnect();
document.querySelectorAll('.ans .slot picture source[srcset*="-idle@375"]').forEach(src=>{
  const ss=src.getAttribute('srcset'), base=ss.replace(/[^/]*$/,''), name=ss.match(/img\/(\w+)-idle@375/)[1], ms=MS[name]; if(!ms) return;
  Promise.all([load(`${base}${name}-idle@375.webp`),load(`${base}${name}-habit@375.webp`)]).then(([idle,habit])=>{
    let url=null, t0=0, seen=true;
    const play=b=>{const u=URL.createObjectURL(b); src.srcset=u; if(url) setTimeout(URL.revokeObjectURL,1000,url); url=u; t0=performance.now();};
    new IntersectionObserver(e=>{seen=e[0].isIntersecting}).observe(src.parentElement.parentElement);
    const next=()=>setTimeout(()=>{
      if(!seen||document.hidden) return next();
      const left=ms-((performance.now()-t0)%ms);
      setTimeout(()=>{play(habit); setTimeout(()=>{play(idle); next();},ms);},left);
    },6000+Math.random()*4000);
    play(idle); next();
  }).catch(()=>{});
});
},{rootMargin:'600px 0px'}).observe(sec);
})();
