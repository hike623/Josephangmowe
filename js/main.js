var CONFIG = window.CONFIG || {};
document.querySelectorAll('[data-cfg]').forEach(function(e){var v=CONFIG[e.dataset.cfg];if(v){e.textContent=v;e.classList.remove('tbd')}});
document.getElementById('y').textContent=new Date().getFullYear();
if(CONFIG.buildPercent!==null){document.getElementById('pg').hidden=false;document.getElementById('pgb').style.width=CONFIG.buildPercent+'%';document.getElementById('pgt').textContent=CONFIG.buildPercent+'% complete'}
var cp=document.getElementById('cp');if(CONFIG.accountNumber){cp.hidden=false;cp.onclick=function(){try{navigator.clipboard.writeText(CONFIG.accountNumber);cp.textContent='Copied'}catch(e){}}}
document.getElementById('pf').addEventListener('submit',function(e){e.preventDefault();
 var msg='Prayer request from '+(document.getElementById('pn').value||'a visitor')+': '+document.getElementById('pr').value,out=document.getElementById('fmsg');
 if(CONFIG.whatsapp){window.open('https://wa.me/'+CONFIG.whatsapp.replace(/\D/g,'')+'?text='+encodeURIComponent(msg),'_blank')}
 else if(CONFIG.email){location.href='mailto:'+CONFIG.email+'?subject='+encodeURIComponent('Prayer request')+'&body='+encodeURIComponent(msg)}
 else{out.textContent='The prayer line is not set up yet. Please check back soon.'}});
document.querySelectorAll('.page-head').forEach(function(x){x.insertAdjacentHTML('beforeend','<svg class="rw" viewBox="0 0 200 200" aria-hidden="true"><use href="#rose"/></svg>')});
var pages=[].slice.call(document.querySelectorAll('.page')),t=document.getElementById('tg'),m=document.getElementById('m');
function route(){
 var id=location.hash.slice(1)||'home';if(!document.getElementById('p-'+id))id='home';
 pages.forEach(function(p){p.hidden=p.id!=='p-'+id});
 document.title=(id==='home'?'':document.getElementById('p-'+id).dataset.t+' | ')+'St. Joseph Anglican Church, Mowe';
 [].forEach.call(m.querySelectorAll('a'),function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+id&&!a.classList.contains('give'))});
 m.classList.remove('open');t.setAttribute('aria-expanded','false');window.scrollTo(0,0)}
t.addEventListener('click',function(){var o=m.classList.toggle('open');t.setAttribute('aria-expanded',o)});
window.addEventListener('hashchange',route);route();

/* Photo lightbox */
(function(){
 var lb=document.getElementById('lb'),im=document.getElementById('lbi'),cap=document.getElementById('lbc'),list=[],i=0,last=null;
 function show(n){i=(n+list.length)%list.length;im.src=list[i].href;im.alt=list[i].dataset.cap||'';cap.textContent=list[i].dataset.cap||''}
 function open(a){var g=a.closest('.gallery');list=[].slice.call(g.querySelectorAll('.g'));last=a;show(list.indexOf(a));lb.hidden=false;document.body.style.overflow='hidden';lb.querySelector('.lb-x').focus()}
 function close(){lb.hidden=true;document.body.style.overflow='';if(last)last.focus()}
 document.addEventListener('click',function(e){var a=e.target.closest('.g');if(a){e.preventDefault();open(a)}});
 lb.querySelector('.lb-x').onclick=close;lb.querySelector('.lb-p').onclick=function(){show(i-1)};lb.querySelector('.lb-n').onclick=function(){show(i+1)};
 lb.addEventListener('click',function(e){if(e.target===lb)close()});
 document.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1)});
})();
