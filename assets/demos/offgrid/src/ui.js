import {collections,products,money} from './data.js';
export const icons={
 logo:'<path d="M2 18l6-11 4 6 4-9 6 14H2zM5 18l5-5 3 3 4-5 4 7"/>',
 search:'<circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 5 5"/>',
 heart:'<path d="M12 20 4 12C-1 6 7 1 12 7c5-6 13-1 8 5z"/>',
 bag:'<path d="M5 7h14l2 14H3zM8 8V6a4 4 0 0 1 8 0v2"/>',
 menu:'<path d="M3 7h18M3 12h18M3 17h18"/>',
 close:'<path d="m5 5 14 14M19 5 5 19"/>',
 arrow:'<path d="M3 12h17m-6-6 6 6-6 6"/>',
 diagonal:'<path d="M5 19 19 5M8 5h11v11"/>',
 down:'<path d="M12 3v17m-6-6 6 6 6-6"/>',
 mountain:'<path d="m2 19 8-14 4 7 3-4 5 11zM7 10l3 2 2-2"/>',
 temp:'<path d="M9 14V5a3 3 0 0 1 6 0v9a5 5 0 1 1-6 0zM12 8v9"/>',
 wind:'<path d="M2 8h14a2 2 0 1 0-2-2M2 12h18a2 2 0 1 1-2 2M2 16h10a2 2 0 1 1-2 2"/>',
 compass:'<circle cx="12" cy="12" r="9"/><path d="m16 8-2 6-6 2 2-6z"/>',
 globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>'
};
export const svg=(name)=>`<svg viewBox="0 0 24 24" aria-hidden="true">${icons[name]||icons.arrow}</svg>`;
export const brand=()=>`<a class="brand" href="/assets/demos/offgrid/" aria-label="OFFGRID Home">${svg('logo')}OFFGRID<sup>®</sup></a>`;
export const escapeHTML=(s)=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
export const link=(url,label,style='',icon='arrow')=>`<a class="button ${style}" href="/assets/demos/offgrid${url}">${label}${svg(icon)}</a>`;
export const options=(values,current)=>values.map((v,i)=>`<option value="${i}" ${i===current?'selected':''}>${v}</option>`).join('');
export const topography=()=>`<svg class="map-lines" viewBox="0 0 1200 650" preserveAspectRatio="none" aria-hidden="true">${Array.from({length:29},(_,i)=>{const pts=Array.from({length:105},(_,k)=>{const a=k/104*Math.PI*2,r=30+i*23+Math.sin(a*3+i*.039)*22+Math.cos(a*6+i*.09)*11;return `${(705+Math.cos(a)*r*1.25).toFixed(1)},${(295+Math.sin(a)*r*.65).toFixed(1)}`});return `<polyline stroke-opacity=".52" points="${pts.join(' ')}"/>`;}).join('')}</svg>`;
export const tile=(c,i)=>`<a class="tile" href="/assets/demos/offgrid/collections/${c[1]}"><img loading="lazy" src="/assets/demos/offgrid/media/c${i}.webp" alt=""><span class="micro">0${i+1} / FIELD SYSTEM</span><div><small class="micro">${c[3]}</small><h3>${c[0]} ${svg('diagonal')}</h3></div></a>`;
export const scene=(kind,photo=0,extra='')=>`<div class="scene ${extra}" data-scene="${kind}" style="background-image:url('/assets/demos/offgrid/media/c${photo}.webp')"><canvas tabindex="0" aria-label="Interactive 3D scene. Use arrow keys to rotate and plus or minus to zoom."></canvas><span class="micro">Drag to orbit · Scroll to zoom with Shift</span></div>`;
export function card(p,favs){
return `<article class="card"><button class="icon card-top ${favs.includes(p.id)?'selected':''}" data-favorite="${p.id}" aria-label="Toggle favorite" aria-pressed="${favs.includes(p.id)}">${svg('heart')}</button><a href="/assets/demos/offgrid/product/${p.slug}" class="card-image"><img loading="lazy" style="view-transition-name:product-${p.id}" src="${p.image}" alt="${p.name} ${p.type}"></a><div class="card-info"><small class="micro">${collections[p.collection][0]}</small><a href="/assets/demos/offgrid/product/${p.slug}"><h3>${p.name}</h3>${p.type}</a><div class="card-end"><b>${money(p.price)}</b><button data-quick="${p.id}">Quick view</button><button data-compare="${p.id}" aria-label="Compare ${p.name}">±</button></div></div></article>`;
}
export const grid=(items,favs)=>items.length?`<div class="grid">${items.map(p=>card(p,favs)).join('')}</div>`:'<p class="notice">No products found.</p>';
export const page=(tag,title,desc='',photo)=>`<section class="page-head wrap ${photo!=null?'photo':''}" ${photo!=null?`style="--cover:url('/assets/demos/offgrid/media/c${photo}.webp')"`:''}><p class="eyebrow">${tag}</p><h1>${title}</h1>${desc?`<p>${desc}</p>`:''}</section>`;
export const colorOptions=(p,current)=>p.colorIds.map(i=>`<option value="${i}" ${i===current?'selected':''}>${p.colors[i]}</option>`).join('');
export const productOptions=(p)=>`<label class="control">Color<select name="color">${colorOptions(p,p.colorIds[0])}</select></label><label class="control">Size<select name="size">${options(p.sizes,0)}</select></label>`;
export const productForm=(p)=>`<form data-add="${p.id}">${productOptions(p)}<button class="button orange" type="submit">Add to Bag ${svg('bag')}</button></form>`;
export const specs=p=>`<dl class="specs"><div><dt>Concept weight</dt><dd>${p.weight} g</dd></div><div><dt>Materials</dt><dd>${p.material}</dd></div><div><dt>Use</dt><dd>${p.use}</dd></div></dl>`;
export const associated=(p,favs)=>grid(products.filter(q=>q.id!==p.id&&q.collection===p.collection).slice(0,4),favs);
