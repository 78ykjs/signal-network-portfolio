(() => {
 const canvas=document.getElementById('leaf-sheep-portrait');if(!canvas)return;
 const ctx=canvas.getContext('2d'),slug=new TideSlug(800,500);
 slug.scale=1.3;slug.x=175;slug.y=210;slug.angle=Math.PI;slug.homePhase='portrait';slug.reveal=1;setTideSpecies(slug,'sheep');
 const render=createTideRenderer(ctx,()=>document.documentElement.dataset.theme==='abyss');
 let time=0,last=0,raf=0,visible=true;
 addEventListener('tide-observe-species',e=>{if(!TIDE_SPECIES[e.detail.key])return;slug.x=175;slug.y=210;setTideSpecies(slug,e.detail.key);canvas.setAttribute('aria-label',TIDE_SPECIES[slug.species].name+' 的 ASCII 形态示意');draw();});
 function draw(){const r=canvas.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);const w=Math.max(1,Math.round(r.width*d)),h=Math.max(1,Math.round(r.height*d));if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
  ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,w,h);ctx.setTransform(w/600,0,0,h/405,0,0);
  const dark=document.documentElement.dataset.theme==='abyss';ctx.font='12px Consolas,monospace';ctx.textAlign='center';ctx.fillStyle=dark?'#8da98d60':'#59795955';
  for(let row=0;row<9;row++)for(let col=0;col<19;col++){const x=30+col*30,y=68+row*29;if(x>115&&x<490&&y>100&&y<290)continue;ctx.fillText((row+col)%9===0?'+':'.',x,y);}
  for(let i=0;i<7;i++){const x=90+i*72,y=330-((time*8+i*43)%240);ctx.fillText(i%3?'o':':',x+Math.sin(time*.4+i)*6,y);}
  render(slug,0);
 }
 function frame(ts){raf=0;if(document.hidden||window.enudiMotionPaused||!visible)return;const dt=last?Math.min(.04,(ts-last)/1000):0;last=ts;const band=document.querySelector('.rhythm-btn.active')?.dataset.band;time+=dt*({delta:.45,theta:.7,alpha:1,beta:1.45}[band]||1);slug.time=time;slug.phase=time*.8;slug.y=210+Math.sin(time*.7)*4;slug.buildSpine();slug.updateFilaments(dt);draw();raf=requestAnimationFrame(frame);}
 function sync(){cancelAnimationFrame(raf);raf=0;last=0;draw();if(!document.hidden&&!window.enudiMotionPaused&&visible)raf=requestAnimationFrame(frame);}
 new ResizeObserver(draw).observe(canvas);new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['class']});new MutationObserver(draw).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});document.addEventListener('visibilitychange',sync);
 if('IntersectionObserver' in window)new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync();}).observe(canvas);sync();
})();
