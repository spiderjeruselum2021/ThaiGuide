// Thailand pocket guide: app logic. Developed by Sharad.
{
const RATE0=2.9;
const store={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const hsh=t=>{let h=5381;for(const c of t)h=(h*33+c.charCodeAt(0))>>>0;return h};
const LOCK=hsh('sis');let unlocked=false;
let bmode='items';
let rate=store.get('tg_rate',RATE0), saved=store.get('tg_saved',{}), city='All', sub={buy:'All',eat:'All',places:'All'}, shop='', fs=store.get('tg_fs',1), hc=store.get('tg_hc',false), day=null;
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rnd=v=>v<100?Math.round(v/5)*5:v<1000?Math.round(v/10)*10:Math.round(v/50)*50;
const n=x=>x.toLocaleString('en-IN');
const money=(lo,hi,u)=>lo==null?'':`<div class="price"><b>฿${n(lo)}${hi&&hi!==lo?'–'+n(hi):''}</b><span>≈ ₹${n(rnd(lo*rate))}${hi&&hi!==lo?'–'+n(rnd(hi*rate)):''}</span>${u?`<span class="k" style="color:var(--mute);font-weight:400">${esc(u)}</span>`:''}</div>`;
const mapUrl=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q);
const PIN='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6-7-11a7 7 0 0114 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>';
const mapA=(q,t='Map')=>`<a class="map" href="${mapUrl(q)}" target="_blank" rel="noopener" aria-label="Open ${esc(t)} in Google Maps">${PIN}${esc(t)}</a>`;
const thBtn=(th,en)=>th?`<button class="showth" data-big="${esc(th)}" data-en="${esc(en)}" aria-label="Show ${esc(en)} in Thai, in large text">ภาษาไทย</button>`:'';
const storesOf=b=>STORES.filter(x=>x.re.test(b.where));
const pic=o=>o.img?`<div class="ph"><img src="img/${o.img}.jpg" alt="${esc(o.name)}" loading="lazy"></div>`:o.ill?`<div class="ph" role="img" aria-label="Drawing of ${esc(o.name)}">${ILL[o.ill]}</div>`:'';
const isSaved=id=>!!saved[id];
const btn=(id,name)=>`<button class="save" data-s="${id}" aria-pressed="${isSaved(id)}" aria-label="${isSaved(id)?'Remove '+esc(name)+' from':'Add '+esc(name)+' to'} my list">${isSaved(id)?'Saved ✓':'+ My list'}</button>`;
const cityOk=c=>city==='All'||c==='Both'||c===city;
const q=()=>$('q').value.trim().toLowerCase();
const match=o=>!q()||JSON.stringify(o).toLowerCase().includes(q());
const subBar=(tab,opts)=>`<div class="sub" role="group" aria-label="Filter">${['All',...opts].map(o=>`<button data-sub="${tab}" data-v="${esc(o)}" aria-pressed="${sub[tab]===o}">${esc(o)}</button>`).join('')}</div>`;
const today=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const mins=t=>{const m=t.match(/(\d+):(\d+)\s*(am|pm)/i);if(!m)return 0;let h=+m[1]%12;if(m[3].toLowerCase()==='pm')h+=12;return h*60+ +m[2]};
const dayTag=d=>d?`<button class="tag" data-day="${d}" style="border:0;cursor:pointer;font-family:inherit" aria-label="Open Day ${d} of your plan">Your plan: Day ${d}</button>`:'';


const TCHK=[['here','Here now'],['pp','Passport'],['tdac','TDAC form'],['bp','Boarding pass'],['cash','Cash/card']];
let trav=store.get('tg_trav',null)||Array.from({length:14},()=>({n:'',c:{}}));
const saveTrav=()=>store.set('tg_trav',trav);
function travHTML(){const tot=trav.length,cnt=k=>trav.filter(t=>t.c[k]).length,h=cnt('here');
 return `<details class="info trav" id="trav" ${store.get('tg_travopen',true)?'open':''}><summary><span class="th3">Travellers</span><span class="tsum ${h===tot&&tot?'ok':''}" aria-live="polite">${h===tot&&tot?'✓ All '+tot+' here':h+' of '+tot+' here'}</span></summary>
 <p class="tnote">Type each name once. Tick <b>Here now</b> at every pick-up point, then clear it for the next one. The document ticks stay until you clear them.</p>
 <div class="tcount">${TCHK.map(([k,l])=>`<span class="${cnt(k)===tot&&tot?'ok':''}">${l} <b>${cnt(k)}/${tot}</b></span>`).join('')}</div>
 <ul class="tlist">${trav.map((t,i)=>`<li><div class="trh"><input class="tname" data-tn="${i}" value="${esc(t.n)}" placeholder="Traveller ${i+1}" aria-label="Name of traveller ${i+1}" autocomplete="off"><button class="tdel" data-tdel="${i}" aria-label="Remove ${esc(t.n||'traveller '+(i+1))}">Remove</button></div><div class="tchk">${TCHK.map(([k,l])=>`<label class="${k==='here'?'hn':''}"><input type="checkbox" data-tc="${i}:${k}" ${t.c[k]?'checked':''}><span>${l}</span></label>`).join('')}</div></li>`).join('')}</ul>
 <div class="tbtn"><button class="save" data-tadd="1">+ Add traveller</button><button class="save" data-treset="here">Clear "Here now"</button><button class="save" data-treset="all">Clear all ticks</button></div>
 <p class="tnote"><b>Before you fly:</b> each traveller, kids included, fills the free Thailand Digital Arrival Card (TDAC) at <a href="https://tdac.immigration.go.th/arrival-card/" target="_blank" rel="noopener">tdac.immigration.go.th</a> within 72 hours before landing, so from about 1 Jan. Indians get 30 days visa-free; carry the return ticket and hotel booking, and enough cash or card funds, as immigration can ask (the Indian advisory says about ฿20,000 a person).</p></details>`}
function updTrav(focusSel){saveTrav();const el=$('trav');if(!el)return;el.outerHTML=travHTML();if(focusSel)document.querySelector(focusSel)?.focus();}
const V={
 trip(){if(!unlocked)return `<section class="lock"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg><h2>Trip plan is locked</h2><p class="lead">Enter the password to see the day-by-day plan and flights.</p><form id="lockf"><label for="pw">Password</label><input id="pw" type="password" autocomplete="off" autocapitalize="none" required><button class="go" type="submit">Unlock</button><p id="pwerr" class="pwerr" role="alert"></p></form></section>`;
  const td=today();if(day==null){const i=DAYS.findIndex(x=>x.d===td);day=i<0?-1:i;}
  const now=new Date(),nm=now.getHours()*60+now.getMinutes();
  const tl=(D,n)=>{const isToday=D.d===td,nextIdx=isToday?D.stops.findIndex(s=>mins(s[0])>=nm-30):-1;
   const L=D.stops.filter(s=>!q()||JSON.stringify(s).toLowerCase().includes(q()));
   if(day<0&&!L.length)return '';
   return `<div class="dayhead" id="d${n+1}"><h2>${esc(D.t)}</h2><p>${esc(D.s)} · ${esc(D.city)}${isToday?' · Today':''}</p></div>
  <ol class="tl">${L.map(s=>{const o=s[3]||{},i=D.stops.indexOf(s);return `<li class="st ${i===nextIdx?'next':''} ${nextIdx>=0&&i<nextIdx?'past':''}"><div class="t">${esc(s[0])}</div><div class="c">${o.img?`<img src="img/${o.img}.jpg" alt="${esc(s[1])}" loading="lazy">`:''}<div class="cb"><h3>${esc(s[1])}</h3>${o.kid?'<div class="tags"><span class="tag v">Kids</span></div>':''}${s[2]?(o.warn?`<div class="warn">${esc(s[2])}</div>`:`<div class="row">${esc(s[2])}</div>`):''}${o.mq||o.th?`<div class="acts">${o.mq?mapA(o.mq,'Google Maps'):''}${thBtn(o.th,s[1])}</div>`:''}</div></div></li>`}).join('')||'<p class="empty">Nothing matches your search on this day.</p>'}</ol>`};
  const body=day<0?(DAYS.map(tl).join('')||'<p class="empty">Nothing matches your search.</p>'):tl(DAYS[day],day);
  return `<div class="days" role="group" aria-label="Choose a day"><button data-day="0" aria-pressed="${day<0}" aria-label="All days, the whole trip"><b>All</b>3–8 Jan</button>${DAYS.map((x,i)=>`<button data-day="${i+1}" aria-pressed="${i===day}" class="${x.d===td?'today':''}" aria-label="Day ${i+1}, ${x.lab} January${x.d===td?', today':''}"><b>Day ${i+1}</b>${x.lab}</button>`).join('')}</div>
  ${day<0?'<div class="dayhead"><h2>Whole trip · 3–8 January</h2><p>Sun 3: FD 125 leaves Guwahati 11:40 pm · Phuket 4–5 Jan · Bangkok 5–8 Jan · home Fri 8 at 10 pm</p></div>':''}
  ${travHTML()}
  ${body}
  <section class="info"><h3>Flights (all non-stop)</h3>${FLIGHTS.map(f=>`<div class="trow"><b>${esc(f[1])}</b><span>${esc(f[0])}</span><small>${esc(f[2])} · ${esc(f[3])}</small></div>`).join('')}</section>
  <section class="info"><h3>Travel-time check</h3>${TT.map(t=>`<div class="trow"><span>${esc(t[0])}</span><b>${esc(t[1])}</b><small${/Tightest/.test(t[2])?' style="color:var(--red2);font-weight:600"':''}>${esc(t[2])}</small></div>`).join('')}</section>
  <button class="save" data-relock="1" style="margin-top:6px">Lock trip plan</button><p class="credit2">Trip photos: Wikimedia Commons (Creative Commons licences) and Unsplash. Opening hours checked Dec 2026; re-check the Grand Palace the day before.</p>`},
 mich(){const grps=['Fits your plan','Indian fine dining','Phuket splurges'];const L=MICH.filter(m=>cityOk(m.city)&&match(m));
  const badge=l=>l?`<span class="mlev ${l==="b"?"bib":l}">${l==='b'?'<b aria-hidden="true">BIB</b>':'<b aria-hidden="true">'+'★'.repeat(+l[1])+'</b>'}${MLEV[l][0]}</span>`:'';
  const card=m=>`<article class="mcard ${m.lev||'none'}"><div class="mtop">${badge(m.lev)}${m.price?`<span class="mprice">${esc(m.price)}</span>`:''}</div>
   <h3>${esc(m.name)}</h3>${m.cui?`<p class="mcui">${esc(m.cui)}</p>`:''}
   <p class="row">${esc(m.order)}</p>
   ${m.area?`<p class="mi"><span>Where</span>${esc(m.area)}</p>`:''}${m.hours?`<p class="mi"><span>Open</span>${esc(m.hours)}</p>`:''}
   ${m.fit?`<p class="mfit ${m.day&&m.lev!=="s1"?"":"no"}">${esc(m.fit)}</p>`:''}
   ${m.tips.length?`<div class="tags">${m.tips.map(t=>`<span class="tag">${esc(t)}</span>`).join('')}</div>`:''}
   ${m.mq?`<div class="acts">${mapA(m.mq,'Google Maps')}${thBtn(m.th,m.name)}${m.day?dayTag(m.day):''}</div>`:''}</article>`;
  return `<h2>MICHELIN picks</h2><p class="lead">From the new MICHELIN Guide Thailand 2027, chosen for where you will be each day. Opening hours change, so check Google Maps on the day.</p>
  <div class="mkey">${['b','s1','s2','s3'].map(k=>`<div>${badge(k)}<small>${MLEV[k][1]}</small></div>`).join('')}</div>
  ${grps.map(g=>{const A=L.filter(m=>m.grp===g);return A.length?`<h3 class="sec">${g}</h3>${g==='Indian fine dining'?'<p class="note" style="margin-top:0">Three of Bangkok’s starred restaurants are Indian. All are dinner tasting menus, so they need a swapped evening and a booking.</p>':''}<div class="mlist">${A.map(card).join('')}</div>`:''}).join('')||'<p class="empty">Nothing matches your search.</p>'}
  <p class="credit2">Source: MICHELIN Guide Thailand 2027 (guide.michelin.com). ฿ = budget, ฿฿ = moderate, ฿฿฿ = special occasion, ฿฿฿฿ = top-end.</p>`},
 top(){const cities=Object.keys(TOPR).filter(c=>cityOk(c));
  const stars=r=>r?`<span class="trate" aria-label="${r} out of 5">${'●'.repeat(Math.round(r))}${'○'.repeat(5-Math.round(r))} <b>${r.toFixed(1)}</b></span>`:'';
  return `<h2>Top rated places</h2><p class="lead">Tripadvisor’s own ranking of each area’s top attractions (2026), based on traveller reviews. Green means it is already in your plan.</p>
  ${cities.map(c=>{const L=TOPR[c].list.filter(match);return L.length?`<h3 class="sec">${c}</h3><ol class="tlist2">${L.map(x=>`<li class="${x.plan?'inplan':''}"><span class="rk">#${x.k}</span><div class="tb"><div class="tn">${esc(x.name)}</div><div class="tm">${stars(x.r)}${x.n?`<small>${x.n} reviews</small>`:''}<span class="tag">${esc(x.cat)}</span></div>${x.note?`<p>${esc(x.note)}</p>`:''}<div class="acts">${mapA(x.name+' '+c,'Map')}${x.plan?dayTag(x.plan):''}</div></div></li>`).join('')}</ol><a class="more" href="${TOPR[c].url}" target="_blank" rel="noopener">See the full list on Tripadvisor ↗</a>`:''}).join('')||'<p class="empty">Nothing matches your search.</p>'}`},
 stay(){const grps=[...new Set(STAY.map(s=>s.grp))];const L=STAY.filter(s=>cityOk(s.city)&&match(s));
  const air=s=>{const D=STAYDATES[s.d];return `https://www.airbnb.co.in/rooms/${s.id}?adults=14&check_in=${D[0]}&check_out=${D[1]}`};
  const bk=s=>{const D=STAYDATES[s.d];return `https://www.booking.com/searchresults.html?ss=${encodeURIComponent(s.name+' '+s.city)}&checkin=${D[0]}&checkout=${D[1]}&group_adults=14&no_rooms=5`};
  const card=s=>{const D=STAYDATES[s.d];const pp=s.inr?Math.round(s.inr/D[2]/14/10)*10:0;return `<article class="scard ${s.type}"><div class="mtop"><span class="stype">${s.type==='air'?'Airbnb · whole home':'Hotel'}</span>${s.badge?`<span class="mprice">${esc(s.badge)}</span>`:''}</div>
   <h3>${esc(s.name)}</h3><p class="mcui">${esc(s.area)}</p><p class="mi"><span>Size</span>${esc(s.size)}</p>
   ${s.type==='air'?`<p class="mi"><span>Rating</span>${s.r?`★ ${s.r} (${s.n} reviews)`:'No reviews yet'}</p><div class="sprice"><b>₹${n(s.inr)}</b> for ${D[2]} night${D[2]>1?'s':''}, all fees<small>≈ ₹${n(pp)} a person a night · ≈ ฿${n(Math.round(s.inr/rate/100)*100)}</small></div>`:`${s.rate?`<p class="mi"><span>Rating</span>${esc(s.rate)}</p>`:''}`}
   <p class="row">${esc(s.why)}</p>
   <div class="acts">${s.type==='air'?`<a class="map" href="${air(s)}" target="_blank" rel="noopener">Open on Airbnb ↗</a>`:`<a class="map" href="${bk(s)}" target="_blank" rel="noopener">Prices for your dates ↗</a>${mapA(s.name+' '+s.city,'Map')}`}</div></article>`};
  return `<h2>Where to stay</h2><p class="lead">For a group of 14. <b>Phuket:</b> 1 night, 4–5 Jan – you land at 10 am, so ask for early check-in. <b>Bangkok:</b> 3 nights from Tue 5 Jan – you arrive near midnight, so book from the 5th and confirm late check-in. No room needed on Fri 8: check out and keep the luggage in the van.</p>
  <div class="note">Airbnb prices were checked on 23 Dec for exactly these dates and 14 guests; homes get booked fast at New Year. Ask each host to confirm a bed for all 14.</div>
  <div class="sall"><a href="https://www.airbnb.co.in/s/Patong--Phuket--Thailand/homes?checkin=2027-01-04&checkout=2027-01-05&adults=14" target="_blank" rel="noopener">All Phuket homes for 14 ↗</a><a href="https://www.airbnb.co.in/s/Bangkok--Thailand/homes?checkin=2027-01-05&checkout=2027-01-08&adults=14" target="_blank" rel="noopener">All Bangkok homes for 14 ↗</a></div>
  ${grps.map(g=>{const A=L.filter(s=>s.grp===g);return A.length?`<h3 class="sec">${g}</h3>${/Phuket \(/.test(g)?'<p class="note" style="margin-top:0">Only a few Phuket homes take 14 for one night. Five or six hotel rooms are often easier for a single night.</p>':''}<div class="mlist">${A.map(card).join('')}</div>`:''}).join('')||'<p class="empty">Nothing matches your search.</p>'}
  <p class="credit2">Ratings: Airbnb, Accor, Expedia, Agoda, Booking.com, Oyster and Tripadvisor, as shown on each card. Prices and availability change daily.</p>`},
 buy(){const cats=[...new Set(BUY.map(b=>b.cat))];const Sx=STORES.find(x=>x.k===shop);
  const L=BUY.filter(b=>cityOk(b.city)&&(sub.buy==='All'||b.cat===sub.buy)&&(!Sx||Sx.re.test(b.where))&&match(b));
  const counts=STORES.map(x=>[x,BUY.filter(b=>cityOk(b.city)&&x.re.test(b.where)).length]).filter(c=>c[1]>1).sort((a,b)=>b[1]-a[1]);
  const sbar=`<div class="stores" role="group" aria-label="Filter by shop"><span>Shop at</span>${counts.map(([x,c])=>`<button data-store="${x.k}" aria-pressed="${shop===x.k}" aria-label="${esc(x.n)}, ${c} items">${esc(x.n)} <b>${c}</b></button>`).join('')}</div>`;
  const ban=Sx?`<div class="banner"><div><h3>${esc(Sx.n)}</h3><div class="k">${L.length} item${L.length===1?'':'s'} you can buy here${sub.buy!=='All'?' in '+esc(sub.buy):''}</div></div><div class="acts">${mapA(Sx.q,'Google Maps')}<button class="go" data-store="">Clear</button></div></div>`:'';
  const mt=`<div class="mode" role="group" aria-label="View"><button data-bmode="items" aria-pressed="${bmode==='items'}">Items</button><button data-bmode="brands" aria-pressed="${bmode==='brands'}">Brand guide: food &amp; cosmetics</button></div>`;
  if(bmode==='brands'){const BL=BRANDS.filter(match);return `<h2>What to buy</h2>${mt}<p class="lead">The Thai brands worth looking for, and exactly what to pick up from each. ★ = most popular gift. Tap ภาษาไทย to show the brand name to a shop assistant.</p>${['Food & snacks','Beauty & spa'].map(c=>`<h3 class="sec">${c==='Beauty & spa'?'Cosmetics, skincare &amp; spa':'Food &amp; snacks'}</h3><div class="bgrid">${BL.filter(x=>x.cat===c).map(x=>`<article class="bcard"><div class="bh"><h3>${x.top?'<span class="star" aria-label="Top pick">★</span> ':''}${esc(x.b)}</h3><button class="showth" data-big="${esc(x.th)}" data-en="${esc(x.b)}" aria-label="Show ${esc(x.b)} in Thai">ภาษาไทย</button></div><div class="row"><em>What to buy</em>${esc(x.buy)}</div>${money(x.lo,x.hi)}<div class="row"><em>Where</em>${esc(x.where)}</div></article>`).join('')}</div>`).join('')}<p class="note">Prices are tentative (Dec 2026); brand names in Thai are for showing in shops.</p>`;}
  return `<h2>What to buy</h2>${mt}<p class="lead">Thai-made items and brands worth carrying home. Prices are tentative (Dec 2026). Pick a shop to see everything you can buy there.</p>${sbar}${subBar('buy',cats)}${ban}${q()?`<p class="found">${L.length} found</p>`:''}<div class="grid">${L.map(b=>`<article class="card">${pic(b)}<div class="b"><div class="tags"><span class="tag">${esc(b.cat)}</span>${b.hot?'<span class="tag h">Top pick</span>':''}</div><h3>${esc(b.name)}</h3>${b.br&&!/^(Unbranded|Mixed brands|Artisan stalls|Craft (shops|workshops)|Local brands)$/.test(b.br)?`<div class="brands"><span class="bl">Brands to buy</span>${b.br.split(/,\s*/).map(x=>`<span class="bchip">${esc(x)}</span>`).join('')}</div>`:`<div class="k">${esc(b.br)}</div>`}${money(b.lo,b.hi,b.u)}<div class="row"><em>Where to buy</em>${esc(b.where)}</div><div class="row">${esc(b.tip)}</div><div class="acts">${btn(b.id,b.name)}${storesOf(b).slice(0,2).map(x=>mapA(x.q,x.n)).join('')}</div></div></article>`).join('')||'<p class="empty">Nothing matches.</p>'}</div>
  <p class="note">Product photos from the shops' own pictures and Unsplash (free to use); generic photos show the kind of product, not the exact brand.</p>`},
 eat(){const opts=['Fruits','Drinks','Ice cream & desserts','Veg-friendly','Kid-friendly','Not spicy'];const L=EAT.filter(e=>cityOk(e.city)&&match(e)&&(sub.eat==='All'||(sub.eat==='Veg-friendly'&&e.veg)||(sub.eat==='Kid-friendly'&&e.kid)||(sub.eat==='Not spicy'&&/Mild|None/.test(e.spice||'None'))||e.cat===sub.eat));
  return `<h2>What to eat</h2><p class="lead">Dishes, fruits, drinks and desserts. Tap the Thai name to show it full-screen to the vendor. Say "mai phet" for not spicy.</p>${subBar('eat',opts)}${q()?`<p class="found">${L.length} found</p>`:''}<div class="grid">${L.map(e=>`<article class="card"><div class="ph" style="background:${e.col};aspect-ratio:16/7"><button class="th" lang="th" data-big="${esc(e.th)}" data-en="${esc(e.name)}" aria-label="${esc(e.name)} in Thai, show large">${e.th}</button></div><div class="b"><div class="tags"><span class="tag">${esc(e.city==='Both'?'Bangkok & Phuket':e.city)}</span>${e.cat?`<span class="tag">${esc(e.cat)}</span>`:''}${e.season?`<span class="tag ${e.season==='Rare'?'h':'v'}">${e.season==='Yes'?'In season in January':e.season==='Some'?'Some in January':'Rare in January'}</span>`:''}${e.spice&&e.spice!=='None'?`<span class="tag ${/hot/i.test(e.spice)?'h':''}">Spice: ${esc(e.spice)}</span>`:''}${e.veg?'<span class="tag v">Veg option</span>':''}${e.kid?'<span class="tag v">Kids</span>':''}</div><h3>${esc(e.name)}</h3><div class="row">${esc(e.what)}</div>${money(e.lo,e.hi,e.u||(e.cat==='Drinks'?'per glass':e.cat?'each':'per plate'))}<div class="row"><em>${e.cat==='Fruits'?'Where to buy':'Where to eat'}</em>${esc(e.where)}</div><div class="acts">${btn(e.id,e.name)}${e.mq?mapA(e.mq):''}</div></div></article>`).join('')||'<p class="empty">Nothing matches.</p>'}</div>`},
 places(){const types=[...new Set(PLACES.map(p=>p.type))];const L=PLACES.filter(p=>cityOk(p.city)&&(sub.places==='All'||p.type===sub.places)&&match(p)).map((p,i)=>[p,i]).sort((x,y)=>((x[0].day||9)-(y[0].day||9))||x[1]-y[1]).map(x=>x[0]);
  return `<h2>Places &amp; shops</h2><p class="lead">In the order of your trip. Fees are for foreigners. "ภาษาไทย" shows the name in Thai for drivers.</p>${subBar('places',types)}${q()?`<p class="found">${L.length} found</p>`:''}<div class="grid">${L.map(p=>`<article class="card">${pic(p)}<div class="b"><div class="tags"><span class="tag">${esc(p.city)}</span><span class="tag">${esc(p.type)}</span>${p.kid?'<span class="tag v">Kids</span>':''}${dayTag(p.day)}</div><h3>${esc(p.name)}</h3>${p.fee?money(p.fee,p.fee,p.feeu||'entry'):''}${p.opt?`<div class="tags"><span class="tag v">Optional: ${esc(p.opt)}</span></div>`:''}<div class="row"><em>When</em>${esc(p.info)}</div><div class="row">${esc(p.tip)}</div><div class="acts">${btn(p.id,p.name)}${mapA(p.mq,'Google Maps')}${thBtn(p.th,p.name)}${p.st?`<button class="go" data-store="${p.st}" data-goto="buy">What to buy here</button>`:''}</div></div></article>`).join('')||'<p class="empty">Nothing matches.</p>'}</div>`},
 family(){const KF=KIDFOOD.filter(match),kidPlaces=PLACES.filter(p=>p.kid&&p.day).sort((a,b)=>a.day-b.day);
  return `<h2>Kids &amp; travel</h2><p class="lead">Food the kids will eat, things they'll enjoy, and how to get around with a group of 8.</p>
  <div class="sub" role="group" aria-label="Jump to"><a class="jump" href="#family" data-jump="kf">Kids' food</a><a class="jump" href="#family" data-jump="ka">Kids' fun</a><a class="jump" href="#family" data-jump="tr">Getting around</a><a class="jump" href="#places" data-safari="1">Safaris</a></div>
  <h3 class="sec" id="kf">Kids' food (not spicy)</h3><div class="grid">${KF.map(k=>`<article class="card">${k.th?`<div class="ph" style="background:#a5761a;aspect-ratio:16/6"><button class="th" lang="th" style="font-size:34px" data-big="${esc(k.th)}" data-en="${esc(k.name)} – not spicy, please" aria-label="${esc(k.name)} in Thai, show large">${k.th}</button></div>`:''}<div class="b"><div class="tags"><span class="tag v">Not spicy</span>${k.veg?'<span class="tag v">Veg option</span>':''}</div><h3>${esc(k.name)}</h3><div class="row">${esc(k.what)}</div>${money(k.lo,k.hi,'per plate')}<div class="row"><em>Where</em>${esc(k.where)}</div></div></article>`).join('')||'<p class="empty">Nothing matches.</p>'}</div>
  <section class="info"><h3>Eating with kids: tips</h3><ul class="tips">${KIDTIPS.map(t=>`<li>${esc(t)}</li>`).join('')}</ul><button class="go" data-big="ไม่เผ็ด สำหรับเด็ก" data-en="Not spicy – for children">Show "not spicy, for kids" in Thai</button></section>
  <h3 class="sec" id="ka">Kids' fun on your trip</h3><div class="klist">${kidPlaces.map(p=>`<div class="krow">${p.img?`<img src="img/${p.img}.jpg" alt="">`:''}<div><b>${esc(p.name)}</b><div class="k">Day ${p.day} · ${esc(p.city)}</div></div>${mapA(p.mq,'Map')}</div>`).join('')}</div>
  <h3 class="sec">Safaris &amp; wildlife (optional add-ons)</h3><div class="klist">${PLACES.filter(p=>p.type==='Safaris & wildlife'&&!p.day).map(p=>`<div class="krow" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${esc(p.name)}</b><div class="k">${esc(p.opt)} · ${p.fee?'฿'+n(p.fee)+' '+esc(p.feeu):'see tip'}</div><div class="k">${esc(p.tip)}</div></div>${mapA(p.mq,'Map')}</div>`).join('')}</div>
  <h3 class="sec" id="tr">Getting around</h3>${TRAVEL.map(g=>`<section class="info"><h3>${esc(g.grp)}</h3>${g.items.filter(match).map(i=>`<div class="trow tv"><b>${esc(i.t)}</b><span class="pp">${esc(i.p)}</span><small>${esc(i.d)}${i.how?` <i>· ${esc(i.how)}</i>`:''}</small></div>`).join('')}</section>`).join('')}
  <p class="note">Transport prices are rough guides (Dec 2026); agree fares before you ride.</p>`},
 tools(){return `<h2>Trip tools</h2>
  <section class="tool"><h3>Baht ⇄ Rupee</h3><div class="conv"><div><label for="thb">Thai baht ฿</label><input id="thb" type="number" inputmode="decimal" value="100"></div><div><label for="inr">Indian rupees ₹</label><input id="inr" type="number" inputmode="decimal"></div></div>
  <div class="quick">${[20,100,500,1000,2000,5000].map(v=>`<button data-amt="${v}">฿${n(v)}</button>`).join('')}</div>
  <div class="rate"><label for="rate">Rate: ฿1 = ₹</label><input id="rate" type="number" step="0.01" inputmode="decimal" value="${rate}"><span>Change it to your forex card rate; every price in the app follows it.</span></div></section>
  <section class="tool"><h3>Show the driver</h3><p class="note" style="margin-top:0">Tap a place to show its Thai name full-screen.</p><div class="quick">${DEST.map(d=>`<button data-big="${esc(d[1])}" data-en="${esc(d[0])}">${esc(d[0])}</button>`).join('')}</div></section>
  <section class="tool"><h3>Emergency numbers</h3><div class="em">${EMER.map(e=>`<a href="tel:${e[0].replace(/\s/g,'')}"><b>${e[0]}</b>${esc(e[1])}<div class="note">${esc(e[2])}</div></a>`).join('')}</div></section>
  <section class="tool" id="xl"><h3>Translate with your camera and voice</h3>${XLATE.map(x=>`<div class="xl"><b>${esc(x.name)}</b><p>${esc(x.what)}</p><p class="note" style="margin:2px 0 6px">${esc(x.tip)}</p><div class="acts"><a class="map" href="https://play.google.com/store/apps/details?id=${x.play}" target="_blank" rel="noopener">Get on Android ↗</a><a class="map" href="${x.web}" target="_blank" rel="noopener">Website ↗</a></div></div>`).join('')}<p class="note">Samsung Galaxy phones with Galaxy AI also have a built-in Interpreter for two-way speech; iPhones have Apple Translate.</p></section>
  <section class="tool"><h3>Useful Thai phrases</h3><p class="note" style="margin-top:0">Tap a phrase to show it large – then tap "Hear it" to play it aloud in Google Translate. Men end with <b>khrap</b>, women with <b>kha</b>.</p>${PHRG.map((g,gi)=>{const L=g[1].filter(p=>!q()||JSON.stringify(p).toLowerCase().includes(q()));return L.length?`<details class="pg" ${gi===0||q()?'open':''}><summary>${esc(g[0])} <small>${L.length}</small></summary><div class="phr">${L.map(p=>`<button data-big="${esc(p[1])}" data-en="${esc(p[0])}"><span class="en">${esc(p[0])}</span><span class="thai" lang="th">${p[1]}</span><span class="say">${esc(p[2])}</span></button>`).join('')}</div></details>`:''}).join('')}</section>
  <section class="tool"><h3>Tips</h3><ul class="tips">${TIPS.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></section>
  <section class="tool set"><h3>Display</h3><label>Text size</label><div class="seg" role="group" aria-label="Text size">${[[1,'Normal'],[1.15,'Large'],[1.3,'Extra large']].map(([v,l])=>`<button data-fs="${v}" aria-pressed="${fs===v}">${l}</button>`).join('')}</div><label>Contrast</label><div class="seg" role="group" aria-label="Contrast">${[[false,'Standard'],[true,'High contrast']].map(([v,l])=>`<button data-hc="${v}" aria-pressed="${hc===v}">${l}</button>`).join('')}</div><p class="note">Dark mode follows your phone's setting. The app works offline; your list and settings stay on this phone.</p></section>`},
 list(){const all=[...BUY,...EAT,...PLACES].filter(o=>saved[o.id]);
  const b=all.filter(o=>o.id[0]==='b'),left=b.filter(o=>!saved[o.id].done),qy=o=>saved[o.id].q||1;
  const lo=left.reduce((s,o)=>s+o.lo*qy(o),0),hi=left.reduce((s,o)=>s+o.hi*qy(o),0);
  const row=o=>{const isB=o.id[0]==='b';return `<div class="li ${saved[o.id].done?'done':''}"><input type="checkbox" data-done="${o.id}" ${saved[o.id].done?'checked':''} aria-label="Done: ${esc(o.name)}"><div><div class="tt">${esc(o.name)}</div><div class="k">${esc(o.where||o.info||'')}</div></div><div class="r">${isB?`<div class="qty"><button data-qty="${o.id}" data-d="-1" aria-label="One less ${esc(o.name)}">−</button><span>${qy(o)}</span><button data-qty="${o.id}" data-d="1" aria-label="One more ${esc(o.name)}">+</button></div>`:''}${o.mq?`<a class="map" href="${mapUrl(o.mq)}" target="_blank" rel="noopener" aria-label="Map of ${esc(o.name)}">${PIN}</a>`:''}<button class="x" data-s="${o.id}" aria-label="Remove ${esc(o.name)}">×</button></div></div>`};
  const grp=(t,arr)=>arr.length?`<h3 style="margin:14px 0 8px">${t}</h3>`+arr.map(row).join(''):'';
  return `<h2>My list</h2><p class="lead">Tick things off as you go. Use − / + to set how many of each gift you need.</p>
  ${b.length?`<div class="sum"><div>Still to buy (${left.reduce((s,o)=>s+qy(o),0)} pieces)<b>฿${n(lo)}–${n(hi)}</b></div><div style="text-align:end;font-size:18px">≈ ₹${n(rnd(lo*rate))}–${n(rnd(hi*rate))}</div></div>`:''}
  ${all.length?grp('To buy',b)+grp('To eat',all.filter(o=>o.id[0]==='e'))+grp('To visit',all.filter(o=>o.id[0]==='p')):'<p class="empty">Nothing saved yet. Tap “+ My list” on any card.</p>'}`}
};

const TABS=['buy','eat','mich','places','top','stay','family','tools','list','trip'];
const tab=()=>{const h=location.hash.slice(1);return TABS.includes(h)?h:'buy'};
function applyDisplay(){$('view').style.zoom=fs;document.documentElement.toggleAttribute('data-hc',!!hc);}
function header(){const td=today(),now=new Date(),dd=Math.round((new Date(2027,0,4)-new Date(now.getFullYear(),now.getMonth(),now.getDate()))/864e5),i=DAYS.findIndex(x=>x.d===td);
 $('countdown').textContent=i>=0?`Day ${i+1} of ${DAYS.length}${unlocked?' · '+DAYS[i].t.split('· ')[1]:''}`:dd>0?`Phuket & Bangkok · 3–8 Jan 2027 · ${dd} day${dd===1?'':'s'} to go`:'Phuket & Bangkok pocket guide';}
function render(){const t=tab();$('view').innerHTML=V[t]();
 document.querySelectorAll('#nav a').forEach(a=>a.getAttribute('href')==='#'+t?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 {const nv=$('nav'),ac=nv.querySelector('[aria-current]');if(ac&&nv.scrollWidth>nv.clientWidth)nv.scrollTo({left:ac.offsetLeft-nv.clientWidth/2+ac.offsetWidth/2});}
 $('cities').style.display=['trip','tools','list','family'].includes(t)?'none':'';
 const c=Object.keys(saved).length,el=$('cnt');el.hidden=!c;el.textContent=c;
 if(t==='tools')conv('thb');}
function conv(from){const T=$('thb'),I=$('inr');if(!T)return;
 if(from==='thb')I.value=T.value===''?'':Math.round(+T.value*rate*100)/100;else T.value=I.value===''?'':Math.round(+I.value/rate*100)/100;}
let lastFocus=null;
function big(th,en){lastFocus=document.activeElement;$('bigT').textContent=th;$('bigE').textContent=en;$('bigTr').href='https://translate.google.com/?sl=th&tl=en&op=translate&text='+encodeURIComponent(th.split(' / ')[0]);$('big').classList.add('on');$('bigX').focus();}
function closeBig(){$('big').classList.remove('on');lastFocus?.focus?.();}

$('cities').innerHTML=['All','Phuket','Bangkok'].map(c=>`<button class="chip" data-city="${c}" aria-pressed="${c===city}">${c}</button>`).join('');
document.addEventListener('click',e=>{const sf=e.target.closest('[data-safari]');if(sf){sub.places='Safaris & wildlife';}const j=e.target.closest('[data-jump]');if(j){e.preventDefault();const el=document.getElementById(j.dataset.jump);if(el)scrollTo({top:el.getBoundingClientRect().top+scrollY-10,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});return;}const t=e.target.closest('button');if(!t)return;const d=t.dataset;
 if(t.id==='bigX')return closeBig();
 if(d.big)return big(d.big,d.en||'');
 if(d.tadd){trav.push({n:'',c:{}});updTrav(`[data-tn="${trav.length-1}"]`);return;}
 if(d.tdel){const i=+d.tdel;if(t.dataset.armed){trav.splice(i,1);updTrav();}else{t.dataset.armed=1;t.textContent='Tap again';setTimeout(()=>{if(t.isConnected){delete t.dataset.armed;t.textContent='Remove';}},3000);}return;}
 if(d.treset){if(d.treset==='all'&&!t.dataset.armed){t.dataset.armed=1;t.textContent='Tap again to clear';setTimeout(()=>{if(t.isConnected){delete t.dataset.armed;t.textContent='Clear all ticks';}},3000);return;}trav.forEach(x=>{if(d.treset==='all')x.c={};else delete x.c.here;});updTrav();return;}
 if(d.relock){unlocked=false;header();render();scrollTo(0,0);return;}
 if(d.city){city=d.city;document.querySelectorAll('[data-city]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.city===city));render();}
 else if(d.day){day=+d.day-1;if(tab()!=='trip')location.hash='trip';else render();scrollTo(0,0);}
 else if('store' in d){shop=d.store;if(d.goto){sub.buy='All';location.hash='buy';}render();scrollTo(0,0);}
 else if(d.bmode){bmode=d.bmode;render();}
 else if(d.sub){sub[d.sub]=d.v;render();}
 else if(d.qty){const s=saved[d.qty];if(s){s.q=Math.max(1,(s.q||1)+ +d.d);store.set('tg_saved',saved);render();}}
 else if(d.s){const id=d.s;if(saved[id])delete saved[id];else saved[id]={done:false,at:Date.now(),q:1};store.set('tg_saved',saved);render();}
 else if(d.amt){$('thb').value=d.amt;conv('thb');}
 else if(d.fs){fs=+d.fs;store.set('tg_fs',fs);applyDisplay();render();}
 else if(d.hc){hc=d.hc==='true';store.set('tg_hc',hc);applyDisplay();render();}
});
document.addEventListener('submit',e=>{if(e.target.id!=='lockf')return;e.preventDefault();const p=$('pw');if(hsh(p.value.trim().toLowerCase())===LOCK){unlocked=true;header();render();}else{p.value='';$('pwerr').textContent='Wrong password. Try again.';p.focus();}});
document.addEventListener('toggle',e=>{if(e.target.id==='trav')store.set('tg_travopen',e.target.open);},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('big').classList.contains('on'))closeBig();});
document.addEventListener('change',e=>{const tc=e.target.dataset.tc;if(tc){const[i,k]=tc.split(':');trav[+i].c[k]=e.target.checked;updTrav(`[data-tc="${tc}"]`);return;}const d=e.target.dataset.done;if(d&&saved[d]){saved[d].done=e.target.checked;store.set('tg_saved',saved);render();}});
document.addEventListener('input',e=>{const id=e.target.id;if(e.target.dataset.tn!=null){trav[+e.target.dataset.tn].n=e.target.value;saveTrav();return;}
 if(id==='q')render();
 else if(id==='thb'||id==='inr')conv(id);
 else if(id==='rate'){const v=+e.target.value;if(v>0){rate=v;store.set('tg_rate',rate);conv('thb');}}});
addEventListener('hashchange',()=>{render();scrollTo(0,0)});
window.tgBack=()=>{if($('big').classList.contains('on')){closeBig();return true}return false};
addEventListener('claude:export',e=>e.detail?.setRows?.('#view',[...(unlocked?DAYS:[]).flatMap((D,i)=>D.stops.map(s=>({Section:'Trip Day '+(i+1),Time:s[0],Item:s[1],Note:s[2]}))),...BUY.map(b=>({Section:'Buy',Item:b.name,Brands:b.br,Where:b.where,Price:`฿${b.lo}–${b.hi}`})),...EAT.map(x=>({Section:'Eat',Item:x.name,Thai:x.th,Where:x.where,Price:`฿${x.lo}–${x.hi}`})),...PLACES.map(p=>({Section:'Places',Item:p.name,City:p.city,When:p.info,Tip:p.tip}))]));
applyDisplay();header();render();
setInterval(()=>{header();if(tab()==='trip'&&!document.activeElement?.matches?.('input'))render();},60000);
}
