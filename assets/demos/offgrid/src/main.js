import * as pages from './pages.js';
import {products,collections,zones,colors,money} from './data.js';
import {brand,svg,link,grid,topography,page,scene,productForm,specs} from './ui.js';
import {bagPage,checkout} from './commerce.js';
import {translate} from './locale.js';
const root=document.querySelector('#root');
function stored(key,fallback){
 try{return JSON.parse(localStorage.getItem('offgrid:'+key))??fallback;}catch{return fallback;}
}
function save(key,value){try{localStorage.setItem('offgrid:'+key,JSON.stringify(value));}catch{}}
const state={
 favs:stored('favs',[]),bag:stored('bag',[]),promo:stored('promo',''),lang:stored('lang','en'),motion:stored('motion','on'),compare:[],chapter:0,trip:0,pack:6,kit:{},filters:{q:'',collection:'',category:'',color:'',max:'',sort:'featured'},menu:false
};
function applyKit(data){
 if(!data||typeof data!=='object')return;
 state.trip=Number.isInteger(data.trip)&&data.trip>=0&&data.trip<5?data.trip:0;
 state.pack=[6,7,8].includes(data.pack)?data.pack:6;
 state.kit=Object.fromEntries(Object.entries(data.kit||{}).filter(([id,n])=>products[id]&&Number.isInteger(n)&&n>0&&n<=99));
}
applyKit(stored('kit',null));
const params=new URLSearchParams(location.search);
try{if(params.has('kit')) applyKit(JSON.parse(params.get('kit')));}catch{}
const motion=()=>state.motion==='on'&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
let dispose=[],generation=0,configuration={},currentKey;
const labDefaults=()=>Object.fromEntries(pages.labControls.map(([k,,,,value])=>[k,value]));
function sceneConfig(path){
 if(path==='/weather-lab')return {...labDefaults(),color:colors[0]};
 if(path==='/expedition'){const i=state.chapter;return {zone:i,wind:[15,40,80,30,20][i],snow:i>2?66:0,sand:i<3?37:0,fog:[48,12,27,65,39][i],light:[53,96,70,79,94][i],temperature:[10,38,8,-15,-22][i],autoplay:motion()};}
 if(path==='/terrain-explorer')return {zone:3,light:75,fog:25};
 if(path==='/equipment-builder')return {color:colors[state.pack-6],explode:0};
 const product=products.find(p=>path==='/product/'+p.slug);
 return {color:colors[product?.colorIds[0]??0],explode:0};
}
const head=()=>`<header class="site-header wrap">${brand()}<nav class="nav" aria-label="Main navigation">${[pages.nav[0],pages.nav[1],pages.nav[2],pages.nav[4],pages.nav[7]].map(([name,url])=>`<a href="/assets/demos/offgrid${url}">${name}</a>`).join('')}</nav><div class="tools"><a class="icon" href="/assets/demos/offgrid/shop?search=1" aria-label="Search">${svg('search')}</a><a class="icon" href="/assets/demos/offgrid/favorites" aria-label="Favorites">${svg('heart')}</a><a class="icon bag" href="/assets/demos/offgrid/bag" aria-label="Shopping bag">${svg('bag')}<small>${state.bag.reduce((n,l)=>n+l.qty,0)}</small></a><select id="language" aria-label="Language"><option value="en" ${state.lang==='en'?'selected':''}>EN</option><option value="ru" ${state.lang==='ru'?'selected':''}>RU</option><option value="az" ${state.lang==='az'?'selected':''}>AZ</option></select><button class="icon menu-button" data-menu aria-label="Toggle menu" aria-expanded="${state.menu}">${svg(state.menu?'close':'menu')}</button></div></header>`;
const footer=()=>`<footer class="footer wrap"><div class="foot-grid"><div>${brand()}<p style="margin-top:12px">Built for the places without names.</p></div><div><b class="micro">Equipment</b><a href="/assets/demos/offgrid/shop">Shop</a><a href="/assets/demos/offgrid/collections">Collections</a><a href="/assets/demos/offgrid/equipment-builder">Equipment Builder</a></div><div><b class="micro">Explore</b><a href="/assets/demos/offgrid/expedition">Expedition</a><a href="/assets/demos/offgrid/terrain-explorer">Terrain Explorer</a><a href="/assets/demos/offgrid/weather-lab">Weather Lab</a><a href="/assets/demos/offgrid/material-technology">Material Technology</a></div><div><b class="micro">Studio</b><a href="/assets/demos/offgrid/field-journal">Field Journal</a><a href="/assets/demos/offgrid/about">About</a><a href="/assets/demos/offgrid/contact">Contact</a></div></div><div class="foot-end"><span class="micro">© ${new Date().getFullYear()} OFFGRID®</span><button class="micro" data-motion>Motion ${state.motion==='on'?'on':'off'}</button></div></footer>`;
const menu=()=>state.menu?`<div class="menu-overlay wrap" id="menu-overlay"><div class="hero-map">${topography()}</div><nav class="menu-links" aria-label="All sections">${pages.nav.map(([t,url],i)=>`<a href="/assets/demos/offgrid${url}" data-menu-cover="${i%4}">${t} ${svg('diagonal')}</a>`).join('')}</nav></div>`:'';
const path=()=>location.pathname.slice(21).replace(/\/index\.html$/,'').replace(/\/$/,'')||'/';
function template(){
 const [key,sub,extra]=path().split('/').filter(Boolean);
 if(extra)return pages.error();
 if(!key)return pages.home();
 if(key==='collections')return pages.collectionRoute(sub,state);
 if(key==='product')return pages.productRoute(products.find(p=>p.slug===sub),state);
 if(key==='field-journal')return pages.journal(sub,state);
 if(sub)return pages.error();
 const map={
  shop:()=>pages.shop(state),expedition:()=>pages.expedition(state),'terrain-explorer':pages.terrain,'weather-lab':pages.lab,
  'equipment-builder':()=>pages.builder(state),'material-technology':pages.technology,about:pages.about,
  favorites:()=>page('OFFGRID® / SAVED GEAR','Favorites')+`<section class="wrap content">${grid(products.filter(p=>state.favs.includes(p.id)),state.favs)}${link('/shop','Browse the shop')}</section>`,
  bag:()=>bagPage(state),checkout:()=>checkout(state),contact:pages.contact
 };
 return Object.hasOwn(map,key)?map[key]():pages.error();
}
async function mountScenes(elements,conf=configuration){
 if(!elements.length)return;
 const epoch=generation;const {mount}=await import('./engine.js');
 if(epoch!==generation)return;
 for(const el of elements)if(el.isConnected&&!el.dataset.mounted){el.dataset.mounted='true';const cleanup=mount(el,conf);if(conf.intro)conf.cleanup=cleanup;else dispose.push(cleanup);}
}
function render(reset=false){
 generation++;dispose.splice(0).forEach(fn=>fn());
 const current=path();
 if(reset||current!==currentKey||current==='/expedition'||current==='/equipment-builder')configuration=sceneConfig(current);
 currentKey=current;
 configuration.reduced=!motion();
 root.innerHTML=head()+menu()+`<main id="main-content">${template()}</main>`+footer()+'<dialog id="dialog"></dialog><div id="announcements" aria-live="polite"></div>';
 document.documentElement.lang=state.lang;document.body.dataset.motion=motion()?'on':'off';
 if(current==='/shop')drawResults();
 mountScenes([...root.querySelectorAll('[data-scene]:not(#model-area *)')]);
 const title=root.querySelector('main h1,main h2')?.textContent?.trim();
 document.title=(current==='/'?'OFFGRID® — Beyond the Known':title+' | OFFGRID®');
 translate(root,state.lang);
 if(state.menu)root.querySelector('.menu-links a')?.focus();
}
function go(url){
 const update=()=>{state.menu=false;state.order=null;state.checkout=null;history.pushState({},'',url);render(true);window.scrollTo(0,0);if(new URLSearchParams(location.search).has('search'))root.querySelector('input[name=q]')?.focus();};
 if(document.startViewTransition&&motion())document.startViewTransition(update);else update();
}
function drawResults(){
 const results=root.querySelector('#results');if(!results)return;
 const f=state.filters, cats=[...new Set(products.map(p=>p.category))], q=f.q.trim().toLowerCase();
 let list=products.filter(p=>(!q||`${p.name} ${p.type} ${p.material} ${p.use}`.toLowerCase().includes(q))&&(f.collection===''||p.collection===+f.collection)&&(f.category===''||p.category===cats[+f.category])&&(f.color===''||p.colorIds.includes(+f.color))&&(!f.max||p.price<=+f.max));
 if(f.sort==='asc')list.sort((a,b)=>a.price-b.price);
 if(f.sort==='desc')list.sort((a,b)=>b.price-a.price);
 if(f.sort==='name')list.sort((a,b)=>(a.name).localeCompare(b.name));
 results.innerHTML=grid(list,state.favs);
 root.querySelector('#results-count').textContent=list.length+' products';
 translate(results,state.lang);
}
function notify(message){
 const container=root.querySelector('#announcements');if(!container)return;
 container.innerHTML='';const el=document.createElement('div');el.className='toast';el.textContent=message;container.append(el);translate(el,state.lang);setTimeout(()=>el.remove(),2200);
}
function changeBag(id,color=products[id].colorIds[0],size=0,qty=1){
 const existing=state.bag.find(l=>l.id===id&&l.color===color&&l.size===size);
 if(existing)existing.qty=Math.min(99,existing.qty+qty);else state.bag.push({id,color,size,qty});
 save('bag',state.bag);
}
function drawer(html){
 const d=root.querySelector('#dialog');d.innerHTML=`<button class="icon" style="float:right" data-close aria-label="Close">${svg('close')}</button>`+html;
 translate(d,state.lang);
 if(!d.open)d.showModal();
}
function compare(){
 drawer(`<h2>Compare.</h2>${state.compare.length?`<div class="two">${state.compare.map(id=>{const p=products[id];return `<div><img src="${p.image}" alt=""><h3>${p.name} · ${money(p.price)}</h3>${specs(p)}<button class="button" data-compare="${id}">Remove</button></div>`;}).join('')}</div>`:'<p>Select up to three items from the catalogue.</p>'}`);
}
function toggleMenu(){
 state.menu=!state.menu;
 if(!state.menu){const e=root.querySelector('#menu-overlay');if(e&&motion()){e.classList.add('closing');setTimeout(()=>{if(!state.menu){render();root.querySelector('.menu-button')?.focus();}},205);return;}}
 render();
}
function kitData(){return {trip:state.trip,pack:state.pack,kit:state.kit};}
function packAnimation(id){
 if(!motion())return;
 const target=root.querySelector('[data-scene="pack"]');
 const item=products[id];
 if(item&&target){
  const payload=new Image();payload.src=item.image;payload.alt='';payload.className='pack-payload';target.append(payload);
  payload.animate([{transform:'translate(-100%,0) scale(1)',opacity:1},{transform:'translate(140%,25%) scale(.3)',opacity:0}],{duration:720,easing:'cubic-bezier(.4,0,.3,1)'}).finished.finally(()=>payload.remove());
 }
 configuration.explode=.65;const config=configuration;
 setTimeout(()=>{config.explode=0;},620);
}
const clickMap={
 menu:toggleMenu,
 motion:()=>{state.motion=state.motion==='on'?'off':'on';save('motion',state.motion);render(true);},
 close:()=>root.querySelector('#dialog').close(),
 favorite:(value)=>{
  const id=+value; state.favs=state.favs.includes(id)?state.favs.filter(n=>n!==id):[...state.favs,id];save('favs',state.favs);
  if(path()==='/favorites')render();else root.querySelectorAll(`[data-favorite="${id}"]`).forEach(b=>{b.classList.toggle('selected',state.favs.includes(id));b.setAttribute('aria-pressed',String(state.favs.includes(id)));});
 },
 quick:(value)=>{const p=products[+value];drawer(`<div class="two"><img src="${p.image}" alt="${p.name}"><div><h3>${p.name}</h3><p>${p.type} · ${money(p.price)}</p>${productForm(p)}<div style="margin-top:10px">${link('/product/'+p.slug,'Full details')}</div></div></div>`);},
 compare:(value)=>{
  const id=+value;
  if(state.compare.includes(id))state.compare=state.compare.filter(n=>n!==id);
  else if(state.compare.length<3)state.compare.push(id);
  else{notify('Compare up to three items.');return;}
  const b=root.querySelector('#compare-button');if(b){b.textContent=`Compare (${state.compare.length})`;translate(b,state.lang);}
  if(root.querySelector('#dialog').open||path().startsWith('/product/'))compare();else notify('Comparison updated.');
 },
 showCompare:compare,
 remove:(index)=>{state.bag.splice(+index,1);save('bag',state.bag);render();},
 tab:(_,button)=>{
  const key=button.dataset.tab,value=+button.dataset.value;
  if(key==='chapter'){state.chapter=value;render();return;}
  if(key==='weatherPreset'){
   const values=[[74,0,27,75,6,67,30],[0,0,89,90,8,83,19],[0,77,39,155,-14,82,48],[75,67,94,285,-17,42,73]][value];
   pages.labControls.forEach(([k],i)=>{const input=root.querySelector(`[data-param="${k}"]`);input.value=values[i];input.dispatchEvent(new Event('input',{bubbles:true}));});
  }else if(key==='materialDemo'){Object.assign(configuration,{rain:value===0?70:0,wind:value===1?65:0,temperature:value===2?38:0});}
  else configuration[key]=value;
  button.parentElement.querySelectorAll('button').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});
 },
 gallery:(mode)=>{
  const photo=root.querySelector('.product-photo'), model=root.querySelector('#model-area');
  photo.hidden=mode==='model';
  photo.style.objectFit=mode==='detail'?'cover':'contain';
  photo.classList.toggle('detail-crop',mode==='detail');
  if(model){model.hidden=mode!=='model';if(mode==='model')mountScenes([...model.querySelectorAll('[data-scene]')]);}
 },
 pan:(v)=>configuration.pan=Math.max(-4,Math.min(4,(configuration.pan||0)+Number(v)*.4)),
 kitAdd:(id)=>{state.kit[id]=Math.min(99,(state.kit[id]||0)+1);render();packAnimation(id);},
 kitRemove:(id)=>{state.kit[id]--;if(state.kit[id]<1)delete state.kit[id];render();},
 kitAction:(a)=>{
  if(a==='add'){clickMap.kitAdd(root.querySelector('#kit-product').value);return;}
  if(a==='save'){save('kit',kitData());notify('Kit saved.');return;}
  if(a==='export'){
   const list=[`1 × ${products[state.pack].name}`,...Object.entries(state.kit).map(([id,n])=>`${n} × ${products[id].name} ${products[id].type}`)];
   const url=URL.createObjectURL(new Blob([list.join('\n')],{type:'text/plain'}));
   const a=document.createElement('a');a.href=url;a.download='offgrid-checklist.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);return;
  }
  if(a==='share'){
   const url=new URL('/assets/demos/offgrid/equipment-builder',location.origin);url.searchParams.set('kit',JSON.stringify(kitData()));
   const input=root.querySelector('#kit-link');input.hidden=false;input.value=url.href;input.select();
   navigator.clipboard?.writeText(url.href).then(()=>notify('Link copied.')).catch(()=>{});return;
  }
  if(a==='bag'){changeBag(state.pack);Object.entries(state.kit).forEach(([id,n])=>changeBag(+id,products[id].colorIds[0],0,n));render();notify('Kit added to bag.');}
 },
 editOrder:()=>{state.draft=state.checkout;state.checkout=null;render();},
 placeOrder:()=>{if(!state.checkout||!state.bag.length)return;state.order='OG-'+Date.now().toString(36).slice(-6).toUpperCase();state.checkout=null;state.draft=null;state.bag=[];state.promo='';save('bag',[]);save('promo','');render();}
};
document.addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(b)for(const [key,fn] of Object.entries(clickMap))if(key in b.dataset){fn(b.dataset[key],b);return;}
 const a=e.target.closest('a[href]');if(!a||e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||a.target||a.hasAttribute('download'))return;
 const url=new URL(a.href);if(url.origin!==location.origin||!url.pathname.startsWith('/assets/demos/offgrid/')||url.hash||!['http:','https:'].includes(url.protocol))return;
 e.preventDefault();go(url.pathname+url.search);
});
document.addEventListener('mouseover',e=>{const a=e.target.closest('[data-menu-cover]');if(a)root.querySelector('#menu-overlay')?.style.setProperty('--menu-img',`url('/assets/demos/offgrid/media/c${a.dataset.menuCover}.webp')`);});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&state.menu)toggleMenu();});
document.addEventListener('input',e=>{
 const el=e.target, p=el.dataset.param;
 if(el.closest('#filters')){state.filters[el.name]=el.value;drawResults();}
 if(!p)return;
 const v=Number(el.value);configuration[p]=v;
 const out=el.parentNode.querySelector('output');if(out)out.value=v;
 if(p==='time'){configuration.light=25+75*Math.max(0,Math.sin((v-4)/16*Math.PI));configuration.temperature=(v-12)*2;}
 if(p==='zone'){const coll=collections[zones[v][1]],a=root.querySelector('#terrain-collection');a.href='/assets/demos/offgrid/collections/'+coll[1];a.innerHTML=coll[0]+svg('arrow');translate(a,state.lang);}
 if(p==='weather')Object.assign(configuration,{snow:v===1?73:0,rain:v===2?75:0,sand:v===3?64:0,wind:v?34:0});
 if(p==='hotspot'){configuration.hotspot=v+1;root.querySelector('#hotspot-text').textContent=['Outer material · exterior layer','Reinforcement · load-bearing details','Inner lining · contact layer'][v];}
});
document.addEventListener('change',e=>{
 const el=e.target;
 if(el.id==='language'){state.lang=el.value;save('lang',state.lang);render();return;}
 if(el.id==='trip'){state.trip=+el.value;render();return;}
 if(el.id==='pack'){state.pack=6+Number(el.value);render();return;}
 if(el.name==='color'&&path().startsWith('/product/'))configuration.color=colors[+el.value];
 for(const [key,field] of [['qty','qty'],['lineColor','color'],['lineSize','size']])if(key in el.dataset){
  const line=state.bag[+el.dataset[key]];
  if(!line)return;
  line[field]=field==='qty'?Math.max(1,Math.min(99,Math.round(Number(el.value)||1))):Number(el.value);
  const same=state.bag.find(other=>other!==line&&other.id===line.id&&other.color===line.color&&other.size===line.size);
  if(same){same.qty=Math.min(99,same.qty+line.qty);state.bag=state.bag.filter(l=>l!==line);}
  save('bag',state.bag);render();return;
 }
});
document.addEventListener('submit',e=>{
 const form=e.target,values=Object.fromEntries(new FormData(form).entries());
 if('add' in form.dataset){
  e.preventDefault();const p=products[+form.dataset.add];changeBag(p.id,+values.color,+values.size);
  const from=form.closest('dialog')?.querySelector('img')||root.querySelector('.product-photo'),to=root.querySelector('.bag');
  if(from&&to&&motion()){
   const a=from.getBoundingClientRect(),b=to.getBoundingClientRect(),ghost=from.cloneNode();Object.assign(ghost.style,{position:'fixed',zIndex:30,left:a.x+'px',top:a.y+'px',width:a.width+'px',height:a.height+'px',pointerEvents:'none',transformOrigin:'top left'});document.body.append(ghost);
   ghost.animate([{opacity:.95,transform:'none'},{opacity:.25,transform:`translate(${b.x-a.x}px,${b.y-a.y}px) scale(.08)`}],{duration:510,easing:'cubic-bezier(.42,0,.2,1)'}).finished.finally(()=>ghost.remove());
  }
  const n=state.bag.reduce((sum,l)=>sum+l.qty,0);root.querySelector('.bag small').textContent=n;
  root.querySelector('#dialog').close();notify('Added to bag.');return;
 }
 if('promo' in form.dataset){e.preventDefault();const valid=values.promo.trim().toUpperCase()==='FIELD10';state.promo=valid?'FIELD10':'';save('promo',state.promo);render();notify(valid?'Promo applied.':'Unknown demo code.');}
 if('checkout' in form.dataset){e.preventDefault();state.checkout=Object.fromEntries(Object.entries(values).map(([k,v])=>[k,v.trim()]));if(Object.values(state.checkout).some(v=>!v)){state.checkout=null;notify('Complete every field.');return;}render();}
 if('contact' in form.dataset){e.preventDefault();save('contact',values);form.reset();form.querySelector('[role=status]').textContent='Demo message saved on this device.';translate(form,state.lang);}
});
addEventListener('popstate',()=>{state.menu=false;state.order=null;state.checkout=null;render(true);});
let pending=false;
addEventListener('scroll',()=>{
 if(pending)return;pending=true;requestAnimationFrame(()=>{pending=false;const hero=root.querySelector('.hero');if(hero&&motion()){const p=Math.min(1,scrollY/hero.clientHeight);hero.style.setProperty('--push',1+p*.21);hero.style.setProperty('--map',Math.max(0,p-.35));
 if(p>.29&&!hero.querySelector('.hero-terrain')){
  const layer=document.createElement('div');
  layer.className='hero-terrain';layer.setAttribute('aria-hidden','true');layer.inert=true;
  layer.innerHTML=scene('terrain');
  hero.insertBefore(layer,hero.querySelector('.hero-map'));
  const conf={zone:4,mode:3,light:67,fog:58,autoplay:true,progress:p};
  layer.configuration=conf;
  mountScenes([layer.querySelector('[data-scene]')],conf);
 }
 const layer=hero.querySelector('.hero-terrain');
 if(layer){layer.style.opacity=Math.min(.87,Math.max(0,(p-.29)*1.73));layer.configuration.progress=p;}
}
 document.body.style.setProperty('--progress',100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+'%');});
},{passive:true});
document.addEventListener('pointermove',e=>{const error=e.target.closest('.error .scene');if(error&&motion()){const digit=error.querySelector('h1');digit.style.setProperty('--scan',Math.round(e.clientX/innerWidth*100)+'%');}const hero=e.target.closest('.hero');if(hero&&motion()){hero.style.setProperty('--dx',(e.clientX/innerWidth-.5)*18+'px');hero.style.setProperty('--dy',(e.clientY/innerHeight-.5)*13+'px');}});
render(true);
if(path()==='/'&&motion()&&!sessionStorage.getItem('offgrid-intro')){
 sessionStorage.setItem('offgrid-intro','1');
 const overlay=document.createElement('div');overlay.className='intro';overlay.innerHTML=scene('terrain')+brand()+'<button class="button">Skip Intro</button>';document.body.append(overlay);translate(overlay,state.lang);
 const conf={intro:true,autoplay:true,zone:4,fog:64,light:76};
 const end=()=>{conf.cleanup?.();overlay.remove();};
 overlay.querySelector('button').onclick=end;mountScenes([...overlay.querySelectorAll('[data-scene]')],conf);setTimeout(end,3650);
}
