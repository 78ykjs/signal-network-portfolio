/* Shared glyph renderer for the aquarium and the leaf-sheep portrait. */
function createTideRenderer(ctx,getDark){
const mask=document.createElement("canvas");mask.width=mask.height=420;const pen=mask.getContext("2d",{willReadFrequently:true}),ramp=" .,:;itx%XS8#@";
 function path(points){pen.beginPath();points.forEach((p,i)=>i?pen.lineTo(p.x,p.y):pen.moveTo(p.x,p.y));}
 function side(p,k){return{x:p.x+Math.cos(p.theta+Math.PI/2)*p.width*k,y:p.y+Math.sin(p.theta+Math.PI/2)*p.width*k};}
 function render(slug,index){const dark=getDark();if(slug.reveal===0)return;ctx.save();const species=TIDE_SPECIES[slug.species]||TIDE_SPECIES.violet;const all=slug.spine.concat(slug.filaments.flatMap(f=>f.points)),minX=Math.floor((Math.min(...all.map(p=>p.x))-40)/5)*5,minY=Math.floor((Math.min(...all.map(p=>p.y))-40)/7)*7;
  const w=Math.min(420,Math.ceil(Math.max(...all.map(p=>p.x))-minX+45)),h=Math.min(420,Math.ceil(Math.max(...all.map(p=>p.y))-minY+45));pen.setTransform(1,0,0,1,0,0);pen.clearRect(0,0,420,420);pen.translate(-minX,-minY);pen.lineCap='round';
  const body=slug.spine.map(p=>side(p,1)).concat([...slug.spine].reverse().map(p=>side(p,-1)));path(body);pen.closePath();pen.fillStyle=species.base;pen.fill();pen.strokeStyle='#d4c3e4';pen.lineWidth=3*slug.scale;pen.stroke();
  // Smooth dorsal stripes follow the full spine, avoiding a row of shaded circles.
  pen.save();path(body);pen.closePath();pen.clip();
  for(let band=16;band>=0;band--){const f=band/16;path(slug.spine);pen.lineWidth=(3+f*30)*slug.scale;pen.strokeStyle='rgb('+species.light.map((v,i)=>Math.round(v*(1-f)+species.shadow[i]*f)).join(',')+')';pen.stroke();}
  if(species.stripe){for(const offset of [-.55,0,.55]){path(slug.spine.map(p=>side(p,offset)));pen.strokeStyle='#28445b';pen.lineWidth=2.5*slug.scale;pen.stroke();}}
  // Small, stable skin markings are attached to anatomy, not the screen grid.
  for(let i=3;i<slug.spine.length-4;i+=3){const p=slug.spine[i];for(const sign of [-1,1]){const q=side(p,sign*(.38+.12*Math.sin(i*2)));pen.fillStyle=species.spot;pen.beginPath();pen.ellipse(q.x,q.y,1.9*slug.scale,2.6*slug.scale,p.theta,0,Math.PI*2);if(species.rings){pen.strokeStyle=species.spot;pen.lineWidth=2*slug.scale;pen.stroke();}else pen.fill();}}
  if(slug.species==='sheep'){const head=slug.spine[2];pen.fillStyle='#e9eedb';pen.beginPath();pen.ellipse(head.x,head.y,23*slug.scale,16*slug.scale,head.theta,0,Math.PI*2);pen.fill();path(slug.spine.slice(0,5));pen.lineWidth=2*slug.scale;pen.strokeStyle='#535f46';pen.stroke();}
  pen.restore();
  for(let k=0;k<slug.filaments.length;k++){const f=slug.filaments[k],left=[],right=[];for(let j=0;j<f.points.length;j++){const q=f.points[j],r=f.points[Math.max(0,j-1)],angle=j?Math.atan2(q.y-r.y,q.x-r.x):slug.angle+Math.PI/2;const u=j/(f.points.length-1),radius=(.4+species.leaf*Math.pow(Math.sin(Math.PI*u),.8))*slug.scale;left.push({x:q.x+Math.cos(angle+Math.PI/2)*radius,y:q.y+Math.sin(angle+Math.PI/2)*radius});right.push({x:q.x-Math.cos(angle+Math.PI/2)*radius,y:q.y-Math.sin(angle+Math.PI/2)*radius});}
   path(left.concat(right.reverse()));pen.closePath();const root=f.points[0],tip=f.points.at(-1),g=pen.createLinearGradient(root.x,root.y,tip.x,tip.y);g.addColorStop(0,species.gill[0]);g.addColorStop(.45,species.gill[1]);g.addColorStop(.8,species.gill[2]);g.addColorStop(1,species.gill[3]);pen.fillStyle=g;pen.fill();path(f.points);pen.lineWidth=1*slug.scale;pen.strokeStyle=species.gill[2];pen.stroke();}
  for(const sign of [-1,1]){const b=side(slug.spine[0],sign*.7),a=slug.angle+sign*.4;path([b,{x:b.x+Math.cos(a)*27*slug.scale,y:b.y+Math.sin(a)*27*slug.scale}]);pen.lineWidth=5*slug.scale;pen.strokeStyle=species.horn;pen.stroke();if(species.hornTip){path([{x:b.x+Math.cos(a)*21*slug.scale,y:b.y+Math.sin(a)*21*slug.scale},{x:b.x+Math.cos(a)*27*slug.scale,y:b.y+Math.sin(a)*27*slug.scale}]);pen.strokeStyle=species.hornTip;pen.stroke();}}
  const data=pen.getImageData(0,0,w,h).data;ctx.font='600 9px Consolas,"Courier New",monospace';ctx.textAlign='center';ctx.textBaseline='middle';
  for(let y=0;y<h-7;y+=7)for(let x=0;x<w-5;x+=5){let r=0,g=0,b=0,n=0;for(const [ox,oy] of [[1,2],[3,2],[1,5],[3,5]]){const i=((y+oy)*w+x+ox)*4;if(data[i+3]>70){r+=data[i];g+=data[i+1];b+=data[i+2];n++;}}if(!n)continue;r/=n;g/=n;b/=n;const light=(r*.21+g*.72+b*.07)/255,density=Math.max(1,Math.min(ramp.length-1,Math.floor((1-light)*ramp.length*1.4))),gain=dark?1.13:.70;
   // A quiet tinted cell beneath the glyph supplies volume without hiding the text texture.
   ctx.fillStyle=`rgba(${r|0},${g|0},${b|0},${(dark?.27:.16)*n/4})`;ctx.fillRect(minX+x,minY+y,4.7,6.7);
   ctx.fillStyle=`rgba(${Math.min(255,r*gain)|0},${Math.min(255,g*gain)|0},${Math.min(255,b*gain)|0},${.58+n*.095})`;ctx.fillText(n<2?'.':ramp[density],minX+x+2.5,minY+y+3.5);}
  slug.trail??=[];if(!slug.homePhase&&slug.restState!=='rest'&&(!slug.trail.length||slug.time-slug.trail.at(-1).t>.18)){const p=slug.spine.at(-1);slug.trail.push({x:p.x,y:p.y,t:slug.time});}slug.trail=slug.trail.filter(p=>slug.time-p.t<3);slug.trail.forEach((p,i)=>{const age=slug.time-p.t;ctx.fillStyle=`rgba(125,150,173,${.16*(1-age/3)})`;ctx.fillText(i%3?'.':':',p.x+Math.sin(i)*age*3,p.y+Math.cos(i)*age*3);});ctx.restore();
 }

return render;
}
