(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = reduced.matches;
  const control = document.createElement('button');
  control.className = 'motion-control'; control.type = 'button';
  document.body.append(control);
  function syncMotion() {document.body.classList.toggle('motion-paused',paused);control.textContent=paused?'开启动效':'暂停动效';control.setAttribute('aria-pressed',String(paused));window.enudiMotionPaused=paused;}
  control.addEventListener('click',()=>{paused=!paused;syncMotion();});
  reduced.addEventListener('change',e=>{paused=e.matches;syncMotion();});syncMotion();
  const progress=document.createElement('div');progress.className='reading-progress';document.body.append(progress);
  function reading(){const total=document.documentElement.scrollHeight-innerHeight;progress.style.transform=`scaleX(${total>0?scrollY/total:0})`;}
  addEventListener('scroll',reading,{passive:true});addEventListener('resize',reading);reading();
  if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');observer.unobserve(e.target);}}),{threshold:.08});document.querySelectorAll('.section-header,.exhibit-card,.work-intro').forEach(el=>{el.classList.add('reveal-ready');observer.observe(el);});}
  const plate=document.querySelector('.plate-frame');
  plate.addEventListener('pointermove',e=>{if(paused||e.pointerType!=='mouse')return;const r=plate.getBoundingClientRect();plate.style.transform=`perspective(1100px) rotateX(${-(e.clientY-r.top-r.height/2)/r.height*5}deg) rotateY(${(e.clientX-r.left-r.width/2)/r.width*6}deg)`;});
  plate.addEventListener('pointerleave',()=>plate.style.transform='');
  document.querySelectorAll('.specimen-pin,.rhythm-btn').forEach(b=>b.addEventListener('click',()=>{if(!paused)document.querySelector('.plate-callout').animate([{opacity:.4,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],{duration:280});}));

})();
