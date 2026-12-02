// ASCII interpretations of species; diagnostic characters are simplified.
const TIDE_SPECIES={
 sakura:{name:'Hypselodoris bullockii',length:215,width:1.3,leaf:7,base:'#c585ab',light:[255,224,237],shadow:[169,96,144],gill:['#a35b96','#df98bc','#f6d8e7','#fff0cc'],spot:'#a34c79',horn:'#dd9ab7',form:'petal'},
 lemon:{name:'Jorunna funebris',length:190,width:1.55,leaf:3.5,base:'#cfbf6c',light:[255,252,216],shadow:[176,168,106],gill:['#b49c43','#e6cf69','#fff5bf','#edb545'],spot:'#8a7544',horn:'#dfbe4e',form:'tuft'},
 peacock:{name:'Chromodoris lochi',length:280,width:.9,leaf:5.5,base:'#367c91',light:[181,235,224],shadow:[38,91,137],gill:['#244b91','#379fbc','#8ce1d2','#cfbcff'],spot:'#283d7b',horn:'#8fc9cf',form:'fan'},
 ember:{name:'Flabellinopsis iodinea',length:235,width:.85,leaf:3.5,base:'#bc6851',light:[255,214,167],shadow:[153,76,71],gill:['#8c4056','#db7851','#f4b875','#fff1bf'],spot:'#753e55',horn:'#f6aa73',form:'flame'},
 violet:{name:'Hypselodoris apolegma',length:255,width:1,leaf:4.3,base:'#8056ac',light:[235,205,238],shadow:[130,100,178],gill:['#633f8f','#b193df','#e1d0f0','#edbf80'],spot:'#593781',horn:'#d5b8e9'},
 bunny:{name:'Jorunna parva',length:175,width:1.65,leaf:2.2,base:'#c5c2b8',light:[249,242,220],shadow:[156,155,153],gill:['#8b8883','#bbb9ad','#dedbd0','#454249'],spot:'#4a464e',horn:'#55505c'},
 dragon:{name:'Glaucus atlanticus',length:265,width:.65,leaf:2.8,base:'#1f639d',light:[192,226,244],shadow:[35,91,165],gill:['#214b88','#357fbd','#a7d9ef','#e9f5fc'],spot:'#173c78',horn:'#c8e8ed'},
 sheep:{name:'Costasiella kuroshimae',length:180,width:1.15,leaf:9.5,base:'#639e4a',light:[226,238,168],shadow:[81,137,61],gill:['#457a3c','#84b55b','#d3e99c','#f2d6c1'],spot:'#3f6338',horn:'#a18b96'}
};
Object.assign(TIDE_SPECIES.sakura,{form:'dorid',leaf:2.2,gill:['#8c598e','#d5a143','#f3c977','#ffe4b4'],horn:'#e2b357',spot:'transparent'});
Object.assign(TIDE_SPECIES.violet,{form:'dorid',leaf:2.5,gill:['#713b98','#d5a143','#f3c977','#ffe4b4'],horn:'#e2b357',spot:'transparent'});
Object.assign(TIDE_SPECIES.peacock,{form:'dorid',base:'#b8dce3',light:[219,240,242],shadow:[100,157,180],stripe:true,leaf:2.2,gill:['#c28d9f','#e3b2bc','#f5d5cd','#ffe7dc'],horn:'#e7bbbc'});
Object.assign(TIDE_SPECIES.lemon,{form:'dorid',base:'#deded5',light:[248,244,229],shadow:[166,176,170],leaf:2.3,gill:['#35363c','#555860','#92928b','#b1b4a9'],horn:'#42424a',spot:'#363640',rings:true});
Object.assign(TIDE_SPECIES.ember,{base:'#824d9e',light:[222,163,228],shadow:[119,58,148],horn:'#cc4e51'});
Object.assign(TIDE_SPECIES.sheep,{horn:'#e4e8d7',hornTip:'#494d40',gill:['#457a3c','#84b55b','#d3e99c','#f3f3db']});
function setTideSpecies(slug,key){slug.species=TIDE_SPECIES[key]?key:'violet';slug.chain=null;slug.buildSpine();slug.filaments.forEach((f,i)=>{const k=i%8;const form=TIDE_SPECIES[slug.species].form;if(form==='dorid'){f.anchor=.76+(k%3)*.025;f.length=16+Math.sin(k/7*Math.PI)*15;}else if(form==='petal'){f.anchor=.2+k*.08;f.length=24+Math.sin(k/7*Math.PI)*28;}else if(form==='tuft'){f.anchor=.7+k*.025;f.length=15+Math.sin(k/7*Math.PI)*16;}else if(form==='fan'){f.anchor=.2+k*.085;f.length=35+Math.sin(k/7*Math.PI)*31;}else if(form==='flame'){f.anchor=.18+k*.085;f.length=22+(k%3)*13;}else if(key==='bunny'){f.anchor=.73+k*.017;f.length=12+Math.sin(k)*3;}else if(key==='dragon'){f.anchor=[.26,.29,.32,.49,.52,.55,.70,.73][k];f.length=[78,66,53,58,47,36,32,25][k];}else if(key==='sheep'){f.anchor=.23+k*.079;f.length=25+Math.sin(k/7*Math.PI)*23;}else{f.anchor=.23+k*.074;f.length=30+Math.sin(k/7*Math.PI)*28;}f.initialized=false;});slug.updateFilaments(0);}
function tideSocial(slugs,time,enabled,forceUntil=0){
 slugs.forEach(s=>{s.socialTarget=null;s.separation={x:0,y:0};});if(slugs.some(s=>s.homePhase))return '伙伴正在穿过页面边缘';if(slugs.length<2)return '独自巡游';const [a,b]=slugs;
 let label=enabled?'自由巡游':'独自巡游';
 if(enabled&&(time%52<20||time<forceUntil)){
   // Parallel tracks keep companions alongside one another instead of circling a shared point.
   const gap=Math.min(270,a.width*.40),cx=a.width*.5,cy=a.height*.5,drift=Math.sin(time*.06)*Math.min(100,a.height*.15);
   a.socialTarget={x:cx-gap/2,y:Math.max(90,Math.min(a.height-100,a.height*(TIDE_SPECIES[a.species]?.motion?.zone||.5)+drift*.3-35))};b.socialTarget={x:cx+gap/2,y:Math.max(90,Math.min(b.height-100,b.height*(TIDE_SPECIES[b.species]?.motion?.zone||.5)+drift*.3+35))};label='宽距结伴';
 }
 let closest=Infinity,pa=null,pb=null;
 for(let i=0;i<a.spine.length;i+=3)for(let j=0;j<b.spine.length;j+=3){const p=a.spine[i],q=b.spine[j],d=Math.hypot(q.x-p.x,q.y-p.y);if(d<closest){closest=d;pa=p;pb=q;}}
 const safe=95*Math.min(a.scale,b.scale);
 if(pa&&closest<safe){let dx=pb.x-pa.x,dy=pb.y-pa.y,d=Math.hypot(dx,dy);if(d<.1){dx=1;dy=0;d=1;}const nx=dx/d,ny=dy/d,force=(1-closest/safe)*22;
   a.separation={x:-nx*force,y:-ny*force};b.separation={x:nx*force,y:ny*force};
   if(enabled){a.socialTarget={x:a.x-nx*160,y:a.y-ny*160};b.socialTarget={x:b.x+nx*160,y:b.y+ny*160};}label='保持一点距离';
 }
 return label;
}
if(typeof module!=='undefined')module.exports={TIDE_SPECIES,setTideSpecies,tideSocial};
