class TideHome {
 constructor(slugs){this.slugs=slugs;this.clock=0;slugs.forEach((s,i)=>{s.pendingSpecies=s.species;s.homePhase='waiting';s.homeTimer=i*3;s.reveal=0;s.edgeSide=i%2?1:-1;});}
 request(s,key){if(!TIDE_SPECIES[key])return;s.pendingSpecies=key;if(s.homePhase==='waiting'||s.homePhase==='outgoing')return;if(!s.homePhase&&s.species===key)return;s.homePhase='outgoing';s.reveal=1;s.edgeSide=s.x<s.width/2?-1:1;s.trail=[];}
 spawn(s){setTideSpecies(s,s.pendingSpecies);s.homePhase='incoming';s.reveal=1;s.curl=0;s.restState='swim';s.angle=s.edgeSide===-1?0:Math.PI;s.x=s.edgeSide===-1?-100:s.width+100;const m=TIDE_SPECIES[s.species].motion;s.y=Math.max(90,Math.min(s.height-100,s.height*m.zone));s.chain=null;s.buildSpine();s.filaments.forEach(f=>f.initialized=false);s.updateFilaments(0);}
 step(dt){this.clock+=dt;for(const s of this.slugs){
  if(!s.homePhase){s.step(dt);continue;}
  if(s.homePhase==='waiting'){s.homeTimer-=dt;if(s.homeTimer<=0)this.spawn(s);continue;}
  s.time+=dt;s.phase+=dt;s.curl=0;
  const outgoing=s.homePhase==='outgoing',direction=outgoing?s.edgeSide:-s.edgeSide,desired=direction===1?0:Math.PI;
  const turn=Math.atan2(Math.sin(desired-s.angle),Math.cos(desired-s.angle));s.angle+=Math.max(-dt*1.7,Math.min(dt*1.7,turn));
  // A directed current carries the complete body across the edge; no fading or scaling.
  s.x+=direction*92*dt;s.y+=Math.sin(s.time*.55)*2*dt;s.buildSpine();s.updateFilaments(dt);
  const points=s.spine.concat(s.filaments.flatMap(f=>f.points));
  if(outgoing&&points.every(p=>s.edgeSide===-1?p.x<-65:p.x>s.width+65)){s.reveal=0;this.spawn(s);}
  else if(!outgoing&&points.every(p=>p.x>(s.width<320?8:35)&&p.x<s.width-(s.width<320?8:35))){s.homePhase=null;s.wander=null;s.trail=[];}
 }}
}
if(typeof module!=='undefined')module.exports=TideHome;
