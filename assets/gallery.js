(()=>{const t=document.getElementById('track');if(!t)return;
// Hoon 11/12: colour chips filter the gallery (data-c on slides/thumbs; '' = album photo, only in "Tất cả"). #mau=<slug> preselects.
const allS=[...t.children],allT=[...document.querySelectorAll('.th')],chips=[...document.querySelectorAll('.cchip')];
let sl=allS,th=allT,n=sl.length;const cnt=document.getElementById('cnt'),cname=document.getElementById('cname');
const main=t.parentElement,pv=main.querySelector('.prev'),nx=main.querySelector('.next');let i=0;
const go=k=>{k=Math.max(0,Math.min(n-1,k));t.scrollTo({left:k*t.clientWidth,behavior:'smooth'})};
const upd=()=>{i=Math.max(0,Math.min(n-1,Math.round(t.scrollLeft/t.clientWidth)));cnt.textContent=(i+1)+' / '+n;
 th.forEach((b,k)=>b.classList.toggle('on',k==i));const tb=th[i]&&th[i].parentElement;
 if(tb){const b=th[i],l=b.offsetLeft-tb.offsetLeft;if(l<tb.scrollLeft||l+b.offsetWidth>tb.scrollLeft+tb.clientWidth)tb.scrollTo({left:l-8,behavior:'smooth'})}
 if(pv){pv.disabled=i==0;nx.disabled=i==n-1}};
const pick=c=>{const ok=e=>!c||e.dataset.c===c;
 allS.forEach(e=>e.hidden=!ok(e));allT.forEach(e=>e.hidden=!ok(e));
 sl=allS.filter(ok);th=allT.filter(ok);n=sl.length;th.forEach((b,k)=>b.dataset.k=k);
 chips.forEach(b=>{const on=b.dataset.c===c;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
 if(cname){const b=chips.find(b=>b.dataset.c===c);cname.textContent=c&&b?b.textContent.replace(/\s*\(\d+\)$/,''):''}
 t.scrollTo({left:0,behavior:'instant'});setTimeout(upd,30)};
chips.forEach(b=>b.onclick=()=>{pick(b.dataset.c);history.replaceState(null,'',b.dataset.c?'#mau='+b.dataset.c:location.pathname)});
t.addEventListener('scroll',()=>{clearTimeout(t._s);t._s=setTimeout(upd,60)});
if(pv){pv.onclick=()=>go(i-1);nx.onclick=()=>go(i+1)}
allT.forEach(b=>b.onclick=()=>go(+b.dataset.k));
const h=(location.hash.match(/mau=([\w-]+)/)||[])[1];pick(h&&chips.some(b=>b.dataset.c===h)?h:'');
const lb=document.getElementById('lb'),li=document.getElementById('lbimg'),lc=document.getElementById('lbcnt');let j=0;
const show=k=>{j=(k+n)%n;li.classList.remove('z');li.src=sl[j].querySelector('img').src;lc.textContent=(j+1)+' / '+n};
allS.forEach(s=>s.onclick=()=>{show(sl.indexOf(s));lb.hidden=false;document.body.style.overflow='hidden'});
const close=()=>{lb.hidden=true;document.body.style.overflow='';go(j)};
lb.querySelector('.lbx').onclick=close;lb.querySelector('.prev').onclick=e=>{e.stopPropagation();show(j-1)};
lb.querySelector('.next').onclick=e=>{e.stopPropagation();show(j+1)};
li.onclick=e=>{e.stopPropagation();li.classList.toggle('z')};lb.onclick=e=>{if(e.target==lb)close()};
let x0=null;lb.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});
lb.addEventListener('touchend',e=>{if(x0===null||li.classList.contains('z'))return;const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>50)show(j+(dx<0?1:-1));x0=null});
document.addEventListener('keydown',e=>{if(lb.hidden){if(e.key=='ArrowRight')go(i+1);if(e.key=='ArrowLeft')go(i-1);return}
 if(e.key=='Escape')close();if(e.key=='ArrowRight')show(j+1);if(e.key=='ArrowLeft')show(j-1)});
})();