{const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,$$=s=>[...document.querySelectorAll(s)],bar=document.getElementById('bar');
document.documentElement.classList.add('js');
const seen=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('v');seen.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});$$('.r').forEach(e=>seen.observe(e));
const ps=$$('main>.p'),rail=document.querySelector('ol'),steps=$$('li.s'),num=document.getElementById('num');let q=0;
const go=()=>{q=0;const H=innerHeight,max=document.documentElement.scrollHeight-H;bar.style.transform=`scaleX(${max>0?scrollY/max:0})`;
 if(!calm)ps.forEach((p,i)=>{const n=ps[i+1],x=p.querySelector('.in');if(!n||!x||p.classList.contains('long'))return;const t=Math.min(1,Math.max(0,(H*.75-n.getBoundingClientRect().top)/(H*.75)));x.style.transform=t?`scale(${1-.07*t})`:'';x.style.opacity=t?1-.6*t:''});
 if(rail){const m=H*.62,b=rail.getBoundingClientRect();let k=0;steps.forEach((s,i)=>{const on=s.getBoundingClientRect().top<m;s.classList.toggle('on',on);if(on)k=i});steps.forEach((s,i)=>s.classList.toggle('now',i==k&&s.classList.contains('on')));num.textContent='0'+(k+1);rail.querySelector('i').style.transform=`scaleY(${Math.min(1,Math.max(0,(m-b.top)/(b.height-130)))})`}};
const ask=()=>{if(!q)q=requestAnimationFrame(go)};addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);go();
const menu=document.querySelector('.menu');document.addEventListener('click',e=>{if(!menu.contains(e.target)||e.target.closest('.menu a'))menu.open=false});document.addEventListener('keydown',e=>{if(e.key=='Escape')menu.open=false})}
