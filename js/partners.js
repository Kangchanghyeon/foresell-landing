(()=>{
if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
const MS={dilly:2376,colly:2988,pallo:3600,casey:3276};
const load=u=>fetch(u).then(r=>r.ok?r.blob():Promise.reject(u));
document.querySelectorAll('.card .slot picture source[srcset*="-idle@500"]').forEach(src=>{
  const name=src.getAttribute('srcset').match(/img\/(\w+)-idle@500/)[1], ms=MS[name]; if(!ms) return;
  Promise.all([load(`img/${name}-idle@500.webp`),load(`img/${name}-habit@500.webp`)]).then(([idle,habit])=>{
    let url=null, t0=0, seen=true;
    const play=b=>{const u=URL.createObjectURL(b); src.srcset=u; if(url) setTimeout(URL.revokeObjectURL,1000,url); url=u; t0=performance.now();};
    new IntersectionObserver(e=>{seen=e[0].isIntersecting}).observe(src.parentElement.parentElement);
    const next=()=>setTimeout(()=>{
      if(!seen||document.hidden) return next();
      const left=ms-((performance.now()-t0)%ms); // 대기 바퀴 끝까지 기다림
      setTimeout(()=>{play(habit); setTimeout(()=>{play(idle); next();},ms);},left);
    },6000+Math.random()*4000);
    play(idle); next();
  }).catch(()=>{}); // 못 읽으면(file:// 등) 원래 대기 반복 그대로
});
})();
