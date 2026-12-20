const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const DB={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d()}catch(e){return d()}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const NOTE='هذه البرامج للعرض فقط، لذلك لا توجد فيها كلمات مرور، ويمكن برمجة أي موقع إن شاء الله حسب طلب الجمعية';
const ROOT=new URL('./',document.currentScript.src).href;
document.documentElement.dataset.t=DB.get('theme',()=>matchMedia('(prefers-color-scheme:dark)').matches?'d':'l');
function theme(){const t=document.documentElement.dataset.t=='d'?'l':'d';document.documentElement.dataset.t=t;DB.set('theme',t)}
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register(ROOT+'sw.js').catch(()=>{}));
function toast(m){const t=document.createElement('div');t.className='toast';t.textContent=m;document.body.append(t);setTimeout(()=>t.remove(),2200)}
function ov(h){const o=document.createElement('div');o.className='ov';o.innerHTML=h;document.body.append(o);return o}
function info(t,h){const o=ov(`<div class="card md"><h3>${t}</h3><div>${h}</div><div class=acts><button class=btn>إغلاق</button></div></div>`);$('button',o).onclick=()=>o.remove()}
function form(title,fs,v,cb){v=v||{};const o=ov(`<form class="card md"><h3>${title}</h3>${fs.map(f=>`<label>${f.l}${f.o?`<select name=${f.n}>${f.o.map(x=>`<option${x==v[f.n]?' selected':''}>${esc(x)}</option>`).join('')}</select>`:`<input name=${f.n} type=${f.t||'text'} value="${esc(v[f.n]??'')}" required>`}</label>`).join('')}<div class=acts><button class=btn>حفظ</button><button type=button class="btn o" id=x>إلغاء</button></div></form>`);
$('#x',o).onclick=()=>o.remove();$('form',o).onsubmit=e=>{e.preventDefault();const r={};fs.forEach(f=>{const x=e.target[f.n].value;r[f.n]=f.t=='number'?+x:x});o.remove();cb(r)}}
let _ev;addEventListener('beforeinstallprompt',e=>{e.preventDefault();_ev=e;const b=$('#ib');if(b)b.hidden=false});
function installCard(el){if(matchMedia('(display-mode:standalone)').matches||DB.get('noinst',()=>0))return;
el.innerHTML=`<div class=card><b>📲 ثبّت التطبيق على شاشتك الرئيسية</b><p class=sm><b>آيفون (سفاري):</b> اضغط زر المشاركة ⬆ ثم «إضافة إلى الشاشة الرئيسية».<br><b>أندرويد (كروم):</b> اضغط ⋮ ثم «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».</p><div class=acts><button id=ib class="btn s" hidden>تثبيت الآن</button><button class="btn o s" id=ix>إخفاء</button></div></div>`;
$('#ib').hidden=!_ev;$('#ib').onclick=()=>_ev&&_ev.prompt();$('#ix').onclick=()=>{DB.set('noinst',1);el.innerHTML=''}}
function pageManifest(name,url){const m={name,short_name:name,start_url:url,scope:ROOT,display:'standalone',dir:'rtl',lang:'ar',background_color:'#f6f1e7',theme_color:'#14503a',icons:[{src:ROOT+'icon.svg',sizes:'any',type:'image/svg+xml',purpose:'any maskable'}]};
let l=$('link[rel=manifest]')||document.head.appendChild(Object.assign(document.createElement('link'),{rel:'manifest'}));l.href=URL.createObjectURL(new Blob([JSON.stringify(m)],{type:'application/manifest+json'}))}
function dl(name,txt){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+txt],{type:'text/csv'}));a.download=name;a.click()}
function shell(c){document.title=c.title+' | نماذج الأعمال';
const nav=c.tabs.map(t=>`<button data-id=${t.id}><i>${t.i}</i><span>${t.l}</span></button>`).join('');
const run=()=>{if(!sessionStorage.in&&!c.open){document.body.innerHTML=`<main style="text-align:center;padding-top:15vh"><h1>${c.title}</h1><p class=sm>برنامج تجريبي — بيانات تجريبية</p><br><button class=btn id=lg>تسجيل دخول</button><div class=note style="margin-top:24px">⚠ ${NOTE}</div></main>`;$('#lg').onclick=()=>{sessionStorage.in=1;run()};return}
document.body.innerHTML=`<div class=app><aside class=side><b class=brand>${c.title}</b>${nav}</aside><main><header class=top><a class=home href=../index.html>⌂ نماذج الأعمال</a><button class=ic onclick=theme() aria-label="الوضع الليلي">◐</button></header><div class=note>⚠ ${NOTE}. <b>(بيانات تجريبية)</b></div><div id=install></div><section id=v></section></main><nav class=bot>${nav}</nav></div>`;
installCard($('#install'));let cur=c.tabs[0].id;
window.refresh=()=>{$$('[data-id]').forEach(b=>b.classList.toggle('on',b.dataset.id==cur));c.tabs.find(t=>t.id==cur).r($('#v'))};
$$('[data-id]').forEach(b=>b.onclick=()=>{cur=b.dataset.id;refresh();scrollTo(0,0)});refresh()};run()}
