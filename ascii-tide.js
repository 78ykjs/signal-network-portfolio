/* Independent ASCII nudibranch renderer. Inspired by the character-density
   approach documented by stackedlol/ascii-sharks and ascii-kanji-sharks. */
(() => {
 const canvas=document.createElement('canvas');canvas.id='tide-layer';canvas.setAttribute('aria-hidden','true');document.body.append(canvas);
 const ctx=canvas.getContext('2d');
 const slugs=[new TideSlug(innerWidth,innerHeight)];{const s=new TideSlug(innerWidth,innerHeight);s.x=innerWidth*.3;s.y=innerHeight*.35;s.angle=.8;s.buildSpine();slugs.push(s);}
 let raf=0,last=0,acc=0,lastDraw=0,dark=false;const ramp=" .,:;itx%XS8#@";

 let socialEnabled=true,forceUntil=0,socialLabel='自由巡游',statusEl=null;
 let preferences={};try{preferences=JSON.parse(localStorage.getItem('enudi-species-v1')||'{}')||{};}catch{}
 socialEnabled=preferences.social!==false;
 setTideSpecies(slugs[0],preferences.first||'bunny');setTideSpecies(slugs[1],preferences.second||'sheep');
 const home=new TideHome(slugs),scenery=new TideScenery(home);
 const panel=document.createElement('div');panel.className='tide-controls tide-controls-inline';panel.innerHTML='<h3>正在巡游</h3><div class="tide-settings"><label>第一只<select id="tide-first" aria-label="第一只蛞蝓种类"></select></label><label>第二只<select id="tide-second" aria-label="第二只蛞蝓种类"></select></label><label>伙伴互动<input type="checkbox" id="tide-social"></label><button type="button" id="tide-meet">隔一点距离一起游</button><output id="tide-status"></output><p>按学名选择伙伴。切换时先游出页面，再从边缘进入。不同物种使用不同的巡游节律；行为是依据生态特点设计的动画。</p></div>';document.getElementById('tide-controls-mount').append(panel);statusEl=panel.querySelector('output');
 function savePrefs(){try{localStorage.setItem('enudi-species-v1',JSON.stringify({first:slugs[0].pendingSpecies||slugs[0].species,second:slugs[1].pendingSpecies||slugs[1].species,social:socialEnabled}));}catch{}}
 ['first','second'].forEach((key,i)=>{const select=panel.querySelector('#tide-'+key);Object.entries(TIDE_SPECIES).forEach(([id,sp])=>{const o=document.createElement('option');o.value=id;o.textContent=sp.name;select.append(o);});select.value=slugs[i].species;select.addEventListener('change',()=>{home.request(slugs[i],select.value);savePrefs();draw();});});
 const toggle=panel.querySelector('#tide-social');toggle.checked=socialEnabled;toggle.addEventListener('change',()=>{socialEnabled=toggle.checked;socialLabel=tideSocial(slugs,slugs[0].time,socialEnabled,forceUntil);savePrefs();draw();});panel.querySelector('#tide-meet').addEventListener('click',()=>{socialEnabled=true;toggle.checked=true;forceUntil=slugs[0].time+18;savePrefs();});
 const render=createTideRenderer(ctx,()=>dark);
 addEventListener('tide-select-species',e=>{const i=e.detail.slot===1?1:0,key=e.detail.key;if(!TIDE_SPECIES[key])return;home.request(slugs[i],key);panel.querySelector(i?'#tide-second':'#tide-first').value=key;savePrefs();draw();});
 function draw(){if(statusEl)statusEl.textContent=window.enudiMotionPaused?'动效已暂停':slugs.some(s=>s.homePhase)?'伙伴正在穿过页面边缘…':socialLabel;ctx.clearRect(0,0,innerWidth,innerHeight);scenery.draw(home.clock,dark,ctx);slugs.forEach(render);}
 function resize(){scenery.resize();const dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(innerWidth*dpr);canvas.height=Math.round(innerHeight*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);slugs.forEach(s=>{s.resize(innerWidth,innerHeight);s.wander=null;s.buildSpine();s.filaments.forEach(f=>f.initialized=false);s.updateFilaments(0);});draw();}
 function halted(){return document.hidden||window.enudiMotionPaused;}
 function frame(ts){raf=0;if(halted())return;acc+=last?Math.min(.05,(ts-last)/1000):0;last=ts;while(acc>=1/120){socialLabel=tideSocial(slugs,slugs[0].time,socialEnabled,forceUntil);home.step(1/120);acc-=1/120;}if(ts-lastDraw>=1000/30){draw();lastDraw=ts;}raf=requestAnimationFrame(frame);}
 function sync(){if(halted()){cancelAnimationFrame(raf);raf=0;last=0;acc=0;}else if(!raf){last=0;raf=requestAnimationFrame(frame);}draw();}
 function palette(){dark=document.documentElement.dataset.theme==='abyss';draw();}
 addEventListener('resize',resize);document.addEventListener('visibilitychange',sync);new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['class']});new MutationObserver(palette).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});resize();palette();sync();
})();
