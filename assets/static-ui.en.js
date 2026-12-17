(function(){
var L={"small":"Smaller text","reset":"Default text","large":"Larger text","tocShow":"Show contents","tocHide":"Hide contents","top":"Back to top","photo":"Photo viewer","close":"Close","prev":"Previous","next":"Next","copied":"Copied"};
var doc=document.documentElement;
try{var fs=localStorage.getItem('tvcn.fontscale');if(fs==='sm'||fs==='lg')doc.dataset.fontscale=fs;}catch(e){}
var bars=document.querySelectorAll('[data-font-size]');
bars.forEach(function(b){var v=b.getAttribute('data-font-size');b.setAttribute('aria-pressed',(doc.dataset.fontscale||'')===(v==='md'?'':v)?'true':'false');b.addEventListener('click',function(){var val=v==='md'?'':v;if(val)doc.dataset.fontscale=val;else delete doc.dataset.fontscale;try{if(val)localStorage.setItem('tvcn.fontscale',val);else localStorage.removeItem('tvcn.fontscale')}catch(e){}bars.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')})})});
var toc=document.querySelector('.article-toc');
if(toc){
  var tg=toc.querySelector('[data-toc-toggle]');
  if(tg){tg.addEventListener('click',function(){var c=toc.getAttribute('data-collapsed')==='true';toc.setAttribute('data-collapsed',c?'false':'true');tg.setAttribute('aria-expanded',c?'true':'false');tg.textContent=c?L.tocHide:L.tocShow})}
  var links=Array.prototype.slice.call(toc.querySelectorAll('a[href^="#"]'));
  var targets=links.map(function(a){return document.getElementById(a.getAttribute('href').slice(1))}).filter(Boolean);
  if(targets.length&&'IntersectionObserver'in window){
    var visible={};
    var obs=new IntersectionObserver(function(entries){entries.forEach(function(en){visible[en.target.id]=en.isIntersecting});var current=null;targets.forEach(function(t){if(visible[t.id])current=t.id});if(!current)return;links.forEach(function(a){var on=a.getAttribute('href')==='#'+current;a.classList.toggle('is-active',on);if(on)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})},{rootMargin:'-90px 0px -65% 0px',threshold:0});
    targets.forEach(function(t){obs.observe(t)});
  }
}
function normStore(o){if(!o||typeof o!=='object')o={};o.schema=3;if(!o.visited||typeof o.visited!=='object'||Array.isArray(o.visited))o.visited={};if(!o.checks||typeof o.checks!=='object'||Array.isArray(o.checks))o.checks={};if(!Array.isArray(o.favorites))o.favorites=[];if(!o.progress||typeof o.progress!=='object'||Array.isArray(o.progress))o.progress={};['paths','sites','scroll'].forEach(function(k){if(!o.progress[k]||typeof o.progress[k]!=='object'||Array.isArray(o.progress[k]))o.progress[k]={}});return o}
function readStore(){try{return normStore(JSON.parse(localStorage.getItem('tvcn.v3.reading')||'{}'))}catch(e){return normStore({})}}
var store=readStore();
function persistStore(){try{localStorage.setItem('tvcn.v3.reading',JSON.stringify(store))}catch(e){}}
store.visited[location.pathname]={title:document.title,at:Date.now()};
var vkeys=Object.keys(store.visited).sort(function(a,b){return store.visited[b].at-store.visited[a].at});
vkeys.slice(30).forEach(function(k){delete store.visited[k]});
persistStore();
window.TVCNReading={export:function(){try{return JSON.stringify(readStore())}catch(e){return '{}'}},import:function(json){var o=JSON.parse(json);store=normStore(o);persistStore();location.reload()}};
var prog=document.querySelector('.reading-progress > span');
// Reading progress belongs to article pages only; skip the initial scrollHeight
// read on homepages/index pages so it does not force an early synchronous layout.
if(prog&&document.querySelector('.article-body')&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  var ticking=false;var scrollTouched=false;var saveTimer=null;
  var saveScroll=function(p){store.progress.scroll[location.pathname]=Math.round(p*1000)/1000;if(saveTimer)clearTimeout(saveTimer);saveTimer=setTimeout(function(){persistStore();saveTimer=null},400)};
  var update=function(){var h=doc.scrollHeight-window.innerHeight;var p=h>0?Math.min(1,Math.max(0,window.scrollY/h)):0;prog.style.width=(p*100).toFixed(2)+'%';if(scrollTouched)saveScroll(p);ticking=false};
  window.addEventListener('scroll',function(){scrollTouched=true;if(!ticking){ticking=true;requestAnimationFrame(update)}},{passive:true});
  update();
}
var topBtn=document.querySelector('[data-back-to-top]');
if(topBtn){
  var toggleTop=function(){topBtn.classList.toggle('is-visible',window.scrollY>700)};
  window.addEventListener('scroll',toggleTop,{passive:true});toggleTop();
  topBtn.addEventListener('click',function(){window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})});
}
var searchBtn=document.querySelector('.search-btn');
document.addEventListener('keydown',function(e){
  var tag=(e.target&&e.target.tagName)||'';var typing=/^(INPUT|TEXTAREA|SELECT)$/.test(tag)||(e.target&&e.target.isContentEditable);
  if((e.key==='k'||e.key==='K')&&(e.metaKey||e.ctrlKey)){if(searchBtn){e.preventDefault();location.href=searchBtn.getAttribute('href')}return}
  if(e.key==='/'&&!typing&&!e.metaKey&&!e.ctrlKey&&!e.altKey){if(searchBtn){e.preventDefault();location.href=searchBtn.getAttribute('href')}}
});
var checks=Array.prototype.slice.call(document.querySelectorAll('.article-body input[data-check]'));
if(checks.length){
  var ck=location.pathname;
  if(!store.checks[ck]){try{var legacy=JSON.parse(localStorage.getItem('tvcn.checks:'+location.pathname)||'{}')||{};if(Object.keys(legacy).length){store.checks[ck]=legacy;persistStore()}}catch(e){}}
  var saved=store.checks[ck]||{};
  checks.forEach(function(c,i){if(saved[i])c.checked=true;c.addEventListener('change',function(){saved[i]=c.checked;store.checks[ck]=saved;persistStore()})});
}
document.querySelectorAll('[data-copy-cite]').forEach(function(b){b.addEventListener('click',function(){var t='"'+document.title.replace(/ · TVCN$/,'')+'" — TVCN '+location.href;var done=function(){var old=b.textContent;b.textContent=L.copied||'✓';setTimeout(function(){b.textContent=old},1600)};if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(done)}else{var i=document.createElement('textarea');i.value=t;document.body.appendChild(i);i.select();try{document.execCommand('copy');done()}catch(e){}i.remove()}})});
if('serviceWorker'in navigator&&/^https?:$/.test(location.protocol)){window.addEventListener('load',function(){try{navigator.serviceWorker.register('/sw.js').catch(function(){})}catch(e){}})}
var figures=Array.prototype.slice.call(document.querySelectorAll('.article-body figure img'));
if(figures.length&&typeof HTMLDialogElement==='function'){
  var dlg=document.createElement('dialog');dlg.className='lightbox-dialog';dlg.setAttribute('aria-label',L.photo||'Photo viewer');
  dlg.innerHTML='<button type="button" class="lightbox-close" aria-label="'+(L.close||'Close')+'">×</button><button type="button" class="lightbox-prev" aria-label="'+(L.prev||'Previous')+'">‹</button><button type="button" class="lightbox-next" aria-label="'+(L.next||'Next')+'">›</button><figure><img alt=""><figcaption></figcaption></figure>';
  document.body.appendChild(dlg);
  var lbImg=dlg.querySelector('img'),lbCap=dlg.querySelector('figcaption'),cur=0,lastFocus=null;
  var show=function(i){cur=(i+figures.length)%figures.length;var f=figures[cur].closest('figure');var im=figures[cur];lbImg.src=im.currentSrc||im.src;lbImg.alt=im.alt||'';var cap=f&&f.querySelector('figcaption');lbCap.textContent=cap?cap.textContent:'';};
  var open=function(i){lastFocus=document.activeElement;show(i);if(dlg.showModal)dlg.showModal();else dlg.setAttribute('open','');dlg.querySelector('.lightbox-close').focus();};
  var close=function(){if(dlg.close)dlg.close();else dlg.removeAttribute('open');if(lastFocus&&lastFocus.focus)lastFocus.focus();};
  figures.forEach(function(im,i){im.setAttribute('tabindex','0');im.setAttribute('role','button');im.addEventListener('click',function(){open(i)});im.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open(i)}})});
  dlg.querySelector('.lightbox-close').addEventListener('click',close);
  dlg.querySelector('.lightbox-prev').addEventListener('click',function(){show(cur-1)});
  dlg.querySelector('.lightbox-next').addEventListener('click',function(){show(cur+1)});
  dlg.addEventListener('click',function(e){if(e.target===dlg)close()});
  dlg.addEventListener('keydown',function(e){if(e.key==='Escape'){e.preventDefault();close()}else if(e.key==='ArrowLeft'){show(cur-1)}else if(e.key==='ArrowRight'){show(cur+1)}});
  dlg.addEventListener('cancel',function(e){e.preventDefault();close()});
}
document.querySelectorAll('[data-copy-template]').forEach(function(b){b.addEventListener('click',function(){var href=b.getAttribute('data-copy-template');if(!href)return;var old=b.textContent;b.textContent=L.copied||'✓';fetch(href).then(function(r){return r.text()}).then(function(t){if(navigator.clipboard&&navigator.clipboard.writeText)return navigator.clipboard.writeText(t);var ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove()}).then(function(){setTimeout(function(){b.textContent=old},1600)}).catch(function(){b.textContent=old})})});
document.querySelectorAll('[data-theme-toggle]').forEach(function(b){b.addEventListener('click',function(){var cur=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=cur;document.documentElement.dataset.themePref=cur;try{localStorage.setItem('tvcn.theme',cur)}catch(e){}})});
document.querySelectorAll('[data-copy-link]').forEach(function(b){b.addEventListener('click',function(){var t=location.href;var done=function(){var old=b.textContent;b.textContent='✓';setTimeout(function(){b.textContent=old},1600)};if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(done)}else{var i=document.createElement('textarea');i.value=t;document.body.appendChild(i);i.select();try{document.execCommand('copy');done()}catch(e){}i.remove()}})});
})();