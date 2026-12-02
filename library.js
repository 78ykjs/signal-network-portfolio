(() => {
  const search=document.getElementById('library-search'),buttons=[...document.querySelectorAll('[data-category]')].filter(e=>e.tagName==='BUTTON'),books=[...document.querySelectorAll('.library-book')];let category='all';
  function filter(){const query=search.value.trim().toLocaleLowerCase();let count=0;books.forEach(book=>{const visible=(category==='all'||book.dataset.category===category)&&(`${book.dataset.search} ${book.textContent}`.toLocaleLowerCase().includes(query));book.hidden=!visible;if(visible)count++;});document.getElementById('library-count').textContent=`${count} 本书`;document.getElementById('library-empty').hidden=count>0;}
  buttons.forEach(b=>b.addEventListener('click',()=>{category=b.dataset.category;buttons.forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b));});filter();}));search.addEventListener('input',filter);
  const folds=[...document.querySelectorAll('.museum-fold')];
  folds.forEach(fold=>fold.addEventListener('toggle',()=>{if(fold.open){fold.querySelectorAll('.reveal-ready').forEach(x=>x.classList.add('is-visible'));requestAnimationFrame(()=>window.dispatchEvent(new Event('resize')));}}));
  document.querySelectorAll('a[href="#cabinet"]').forEach(a=>a.addEventListener('click',()=>{const section=document.querySelector(a.getAttribute('href'));section.querySelector('details').open=true;const target=a.dataset.exhibit==='fft'?document.getElementById('fft-canvas'):null;if(target)setTimeout(()=>target.closest('.exhibit-card').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'}),100);}));
  if(location.hash==='#cabinet')document.querySelector(`${location.hash} details`).open=true;
})();
