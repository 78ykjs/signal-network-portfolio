class TideScenery {
 constructor(home){this.home=home;this.canvas=document.createElement('canvas');this.canvas.id='tide-background';this.canvas.setAttribute('aria-hidden','true');document.body.prepend(this.canvas);this.ctx=this.canvas.getContext('2d');this.resize();}
 resize(){const d=Math.min(devicePixelRatio||1,2);this.canvas.width=innerWidth*d;this.canvas.height=innerHeight*d;this.ctx.setTransform(d,0,0,d,0,0);}
 draw(t,dark,front){const c=this.ctx,w=innerWidth,h=innerHeight;c.clearRect(0,0,w,h);c.textAlign='center';c.textBaseline='middle';c.font='12px Consolas,monospace';
  // Ambient life stays near the outer margins, with the reading area left quiet.
  for(let bank=0;bank<2;bank++)for(let stem=0;stem<6;stem++){const x=bank?w-18-stem*10:18+stem*10,len=6+stem%4;for(let j=0;j<len;j++){c.fillStyle=dark?'rgba(105,189,163,.25)':'rgba(70,125,106,.21)';c.fillText(j%2?'Y':')',x+Math.sin(t*.7+stem+j*.4)*j*.8,h-20-j*11);}}
  for(let i=0;i<18;i++){const side=i%2,x=side?w-25-(i*19%65):25+(i*17%65),y=h-((t*(8+i%4)+i*51)%(h+30));c.fillStyle=dark?'rgba(160,205,226,.22)':'rgba(96,146,162,.17)';c.fillText(i%4?'o':'.',x+Math.sin(t*.4+i)*8,y);}
  for(let i=0;i<5;i++){const x=((t*(12+i*2)+i*223)%(w+100))-50,y=(i%2?h*.16:h*.83)+Math.sin(t*.2+i)*15;c.fillStyle=dark?'rgba(131,179,192,.22)':'rgba(73,115,133,.18)';c.fillText(i%2?'<><':'><>',i%2?w-x:x,y);}
  c.fillStyle=dark?'rgba(163,174,184,.2)':'rgba(114,110,111,.17)';for(let i=0;i<w/25;i++)c.fillText(i%3?'·':':',i*25,h-7-(i%4)*3);

 }
}
