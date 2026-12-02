(() => {
 const select=document.getElementById('species-observe'),register=document.getElementById('species-register'),search=document.getElementById('species-search');
 function observe(key){const d=TIDE_CATALOG[key];select.value=key;document.getElementById('species-preview-group').textContent=d.group;document.getElementById('species-preview-feature').textContent=d.feature;document.getElementById('species-preview-habit').textContent=d.habit;document.getElementById('portrait-species-label').textContent=d.name;dispatchEvent(new CustomEvent('tide-observe-species',{detail:{key}}));}
 for(const [key,d] of Object.entries(TIDE_CATALOG)){
  const option=document.createElement('option');option.value=key;option.textContent=d.name;select.append(option);
  const card=document.createElement('article');card.className='species-entry';card.dataset.search=[d.name,d.group,d.feature,d.habit].join(' ').toLowerCase();
  const heading=document.createElement('h3');heading.textContent=d.name;card.append(heading);const group=document.createElement('p');group.className='species-group';group.textContent=d.group;card.append(group);
  const facts=document.createElement('dl');for(const [label,text] of [['分布记录',d.region],['识别特点',d.feature],['自然习性',d.habit],['网页表现',d.animation]]){const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=label;dd.textContent=text;facts.append(dt,dd);}card.append(facts);
  const sources=document.createElement('div');sources.className='species-sources';d.sources.forEach(source=>{const link=document.createElement('a');link.href=source.url;link.textContent=source.label;link.target='_blank';link.rel='noopener noreferrer';sources.append(link);});card.append(sources);
  const actions=document.createElement('div');actions.className='species-actions';const look=document.createElement('button');look.type='button';look.textContent='观察形态';look.addEventListener('click',()=>{observe(key);document.getElementById('plate-frame').scrollIntoView({behavior:window.enudiMotionPaused?'instant':'smooth',block:'start'});select.focus({preventScroll:true});});actions.append(look);
  for(let slot=0;slot<2;slot++){const button=document.createElement('button');button.type='button';button.textContent='设为伙伴 '+(slot+1);button.addEventListener('click',()=>{dispatchEvent(new CustomEvent('tide-select-species',{detail:{key,slot}}));status.textContent=d.name+' 已设为伙伴 '+(slot+1)+'，将从页面边缘进入。';});actions.append(button);}
  const status=document.createElement('p');status.className='species-selection-status';status.setAttribute('role','status');card.append(actions,status);register.append(card);
 }
 select.addEventListener('change',()=>observe(select.value));search.addEventListener('input',()=>{const query=search.value.trim().toLowerCase();let count=0;for(const card of register.children){card.hidden=!card.dataset.search.includes(query);if(!card.hidden)count++;}document.getElementById('species-empty').hidden=count>0;});observe('sheep');
})();
