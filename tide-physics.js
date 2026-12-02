/* Canvas companion: analytic sine spine + damped spring-mass filaments.
   All positions are CSS pixels; simulations run at a fixed 1/120 s step. */
class TideSlug {
  constructor(width,height){
    this.restState='swim';this.time=0;this.phase=0;this.angle=-Math.PI;this.curl=0;this.defendUntil=0;this.mode='patrol';this.pointer=null;this.lastTap=-10;this.tapCount=0;this.segmentCount=38;this.spine=[];this.filaments=[];
    this.resize(width,height);this.x=this.width-110*this.scale;this.y=this.height-92;this.routeIndex=0;this.buildSpine();
    for(let i=0;i<16;i++)this.filaments.push({anchor:.23+(i%8)*.074,side:i<8?-1:1,length:30+Math.sin((i%8)/7*Math.PI)*28,points:Array.from({length:6},()=>({x:this.x,y:this.y,vx:0,vy:0})),initialized:false});
    this.updateFilaments(0);
  }
  resize(w,h){this.width=Math.max(240,w);this.height=Math.max(240,h);this.scale=Math.min(1,Math.max(.68,w/800));this.margin=48*this.scale;this.x=Math.min(this.width-this.margin,Math.max(this.margin,this.x||this.width-110));this.y=Math.min(this.height-72,Math.max(this.margin,this.y||this.height-92));this.route=[{x:this.margin,y:this.height-80},{x:this.margin,y:90},{x:this.width-this.margin,y:90},{x:this.width-this.margin,y:this.height-90}];}
  buildSpine(){this.spine=[];const len=(typeof TIDE_SPECIES!=='undefined'&&TIDE_SPECIES[this.species]?TIDE_SPECIES[this.species].length:255)*this.scale,step=len/(this.segmentCount-1);
    if(!this.chain || this.chain.length!==this.segmentCount)this.chain=Array.from({length:this.segmentCount},(_,i)=>({x:this.x-Math.cos(this.angle)*step*i,y:this.y-Math.sin(this.angle)*step*i}));
    this.chain[0]={x:this.x,y:this.y};
    for(let i=1;i<this.chain.length;i++){const prev=this.chain[i-1],cur=this.chain[i],dx=cur.x-prev.x,dy=cur.y-prev.y,a=Math.atan2(dy,dx);cur.x=prev.x+Math.cos(a)*step;cur.y=prev.y+Math.sin(a)*step;}
    for(let i=0;i<this.segmentCount;i++){const u=i/(this.segmentCount-1),p=this.chain[i],q=this.chain[Math.max(0,i-1)],theta=i?Math.atan2(p.y-q.y,p.x-q.x):this.angle+Math.PI;
      const wave=Math.sin(u*9-this.phase)*(5*(typeof TIDE_SPECIES!=='undefined'?TIDE_SPECIES[this.species]?.motion?.wave||1:1))*this.scale*Math.sin(Math.PI*u),x=p.x+Math.cos(theta+Math.PI/2)*wave,y=p.y+Math.sin(theta+Math.PI/2)*wave;
      const width=(2+25*Math.pow(Math.sin(Math.PI*(.14+u*.86)),.9))*(1-u*.65)*this.scale;
      this.spine.push({x,y,theta,width:width*(typeof TIDE_SPECIES!=='undefined'&&TIDE_SPECIES[this.species]?TIDE_SPECIES[this.species].width:1)});}
    if(this.homePhase)return;
    const pad=28*this.scale,xs=this.spine.map(p=>p.x),ys=this.spine.map(p=>p.y);
    const dx=Math.max(0,pad-Math.min(...xs))+Math.min(0,this.width-pad-Math.max(...xs));
    const dy=Math.max(0,pad-Math.min(...ys))+Math.min(0,this.height-60-Math.max(...ys));
    this.x+=dx;this.y+=dy;if(this.chain)this.chain.forEach(p=>{p.x+=dx;p.y+=dy;});this.spine.forEach(p=>{p.x+=dx;p.y+=dy;});
  }
  updateFilaments(dt){for(let k=0;k<this.filaments.length;k++){const f=this.filaments[k],base=this.spine[Math.floor(f.anchor*(this.spine.length-1))],normal=base.theta+Math.PI/2*f.side;
    const root={x:base.x+Math.cos(normal)*base.width*.35,y:base.y+Math.sin(normal)*base.width*.35};f.points[0].x=root.x;f.points[0].y=root.y;
    const reach=f.length*this.scale*(1-.85*this.curl);
    for(let j=1;j<f.points.length;j++){const u=j/(f.points.length-1),p=f.points[j];const bend=normal+(base.theta-normal)*u*.3;
      const sway=Math.sin(this.time*1.3+k*.85-u*2)*3.8*u*u*(1-this.curl)*this.scale;
      const tx=root.x+Math.cos(bend)*reach*u+Math.cos(base.theta)*sway,ty=root.y+Math.sin(bend)*reach*u+Math.sin(base.theta)*sway;
      if(!f.initialized){p.x=tx;p.y=ty;p.vx=0;p.vy=0;}else if(dt){const prev=f.points[j-1],rest=reach/5,dx=p.x-prev.x,dy=p.y-prev.y,dist=Math.hypot(dx,dy)||1;
        const ax=(tx-p.x)*85-p.vx*15-dx/dist*(dist-rest)*30,ay=(ty-p.y)*85-p.vy*15-dy/dist*(dist-rest)*30;p.vx+=ax*dt;p.vy+=ay*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;}
    }f.initialized=true;
  }}
  step(dt){
    dt=Math.min(dt,1/60);this.time+=dt;this.restState='swim';this.curl=0;
    const habit=TIDE_SPECIES[this.species]?.motion||{speed:22,turn:.65,zone:.55,range:.32,wave:1};
    this.phase+=dt*habit.wave;
    if(!this.wander||this.time>this.nextWander||Math.hypot(this.wander.x-this.x,this.wander.y-this.y)<45){
      const edge=80*this.scale;this.wander={x:edge+Math.random()*(this.width-edge*2),y:Math.max(85,Math.min(this.height-100,this.height*(habit.zone+(Math.random()-.5)*habit.range)))};this.nextWander=this.time+12+Math.random()*8;
    }
    const target=this.socialTarget||this.wander,desired=Math.atan2(target.y-this.y,target.x-this.x),turn=Math.atan2(Math.sin(desired-this.angle),Math.cos(desired-this.angle));
    this.angle+=Math.max(-dt*habit.turn,Math.min(dt*habit.turn,turn));
    const surge=habit.surge?1+.45*Math.sin(this.time*1.4):1,speed=habit.speed*this.scale*surge*Math.max(.35,1-Math.abs(turn)/Math.PI);
    this.x+=Math.cos(this.angle)*speed*dt;this.y+=Math.sin(this.angle)*speed*dt;
    if(this.separation){const dx=this.separation.x*dt,dy=this.separation.y*dt;this.x+=dx;this.y+=dy;this.chain?.forEach(p=>{p.x+=dx;p.y+=dy;});}
    this.x=Math.max(this.margin,Math.min(this.width-this.margin,this.x));this.y=Math.max(this.margin,Math.min(this.height-76,this.y));this.buildSpine();this.updateFilaments(dt);
  }
}
if(typeof module!=='undefined')module.exports=TideSlug;
