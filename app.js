/* Menünün işleyişi: marka geçişi, dil, arama, ürün penceresi. Ürün ve fiyatlar menu.js dosyasındadır. */
const $=s=>document.querySelector(s),D=$('#dlg');
const T={ara:['Üç menüde birden ara','Search all three menus'],hot:['Çok sevilen','Popular'],kapat:['Kapat','Close'],yanina:['Yanına iyi gider','Goes well with'],tem:['Temsilî fotoğraf','Illustrative photo'],onc:['Önceki','Previous'],snr:['Sonraki','Next'],fnot:['“Temsilî” yazan fotoğraflar örnektir, sunum farklı olabilir.','Photos marked illustrative are examples; the dish may look different.'],fzek:['Köfteci Zeki yemek fotoğrafları temsilîdir, sunum farklı olabilir.','Köfteci Zeki food photos are illustrative; the dish may look different.'],yok:['Aramanızla eşleşen ürün yok. Başka bir kelime deneyin.','Nothing matches your search. Try another word.'],alg:['Alerjiniz varsa sipariş vermeden önce personelimize söyleyin.','If you have an allergy, please tell our staff before ordering.']};
let lg=0,B='zburger';
const t=a=>Array.isArray(a)?(a[lg]||a[0]):a,w=k=>T[k][lg];
const tl=x=>x.toLocaleString('tr-TR',{minimumFractionDigits:x%1?2:0,maximumFractionDigits:2})+' TL';
const U={};for(const b in V)for(const k of V[b].kat)for(const u of k.u){u.b=b;U[u.id]=u}
const boys=u=>['c','y','u','t','p','k','o','b','m','4','6','8','yr','bt'].filter(k=>u.s&&k in u.s);
const src=(u,s)=>`img/${u.fb&&u.fb[s]||u.f||u.id}.webp`,pic=(u,s)=>u.yok?'':`<div class="g"><img src="${src(u,s)}" alt="" loading="lazy" decoding="async">${u.tem||u.tb&&u.tb==s?`<small>${w('tem')}</small>`:''}</div>`;
const des=u=>[u.k&&u.k.includes('kofte')?ing(u):'',u.d?t(u.d):''].filter(Boolean).join(' ');
const ing=u=>{const m={};u.k.split(' ').forEach(x=>{const n=L[x][lg];m[n]=(m[n]||0)+1});const s=Object.entries(m).map(([n,c])=>c>1?(lg?`double ${n}`:`${c} dilim ${n}`):n);
 const f=s.findIndex(x=>/smash/i.test(x));if(f>0)s.unshift(s.splice(f,1)[0]);const l=lg?'en':'tr';return s.map((x,i)=>i?x.toLocaleLowerCase(l):x[0].toLocaleUpperCase(l)+x.slice(1)).join(', ')+'.'};
/* Boy fiyatları. Pencerede, boya göre fotoğrafı olan ürünlerde dokununca fotoğraf değişir */
const szs=(u,on)=>`<div class="sz n${boys(u).length}">${boys(u).map(k=>{const h=t(BOY[k])+`<b>${tl(u.s[k]).replace(' TL','')}</b>`;return on&&u.fb?`<button data-s="${k}" aria-pressed="${k==on}" class="${k==on?'on':''}">${h}</button>`:`<div>${h}</div>`}).join('')}</div>`;
const fiyat=(u,on)=>u.s?szs(u,on):`<div class="p">${tl(u.p)}</div>`;
const card=u=>`<article class="it ${u.yok?'yok':''}"><button class="o" data-o="${u.id}" aria-label="${t(u.n)}"></button>${pic(u)}<div class="tx">${u.hot?`<span class="tag">${w('hot')}</span>`:''}<h3>${t(u.n)}</h3><p class="d">${des(u)}</p><div class="b">${fiyat(u)}</div></div></article>`;
const mini=u=>`<div class="m ${u.yok?'yok':''}">${pic(u)}<span>${t(u.n)}<b>${tl(u.p)}</b></span></div>`;
/* Bir kategori: ürünler yana kaydırılan kartlarda, sos ve içecekler küçük ızgarada. Fotoğrafı olmayanlar sona gider */
const sec=(h,k,id)=>`<section ${id}><div class="sh"><h2>${h}</h2>${k.mini?'':`<div class="ar"><button data-nx="-1" aria-label="${w('onc')}">‹</button><button data-nx="1" aria-label="${w('snr')}">›</button></div>`}</div>${k.mini?`<div class="mini">${k.u.map(mini).join('')}</div>`:`<div class="list" tabindex="0">${[...k.u.filter(u=>!u.yok),...k.u.filter(u=>u.yok)].map(card).join('')}</div>`}${k.not?`<p class="note">${t(k.not)}</p>`:''}</section>`;
const nrm=s=>s.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i');
const menu=()=>{
 const q=nrm($('#q').value.trim());let h='';document.body.classList.toggle('ara',!!q);
 if(q)for(const b of [B,...Object.keys(V).filter(x=>x!=B)])for(const k of V[b].kat){const u=k.u.filter(u=>nrm([...u.n,des(u),...k.ad].join(' ')).includes(q));if(u.length)h+=sec(V[b].ad+', '+t(k.ad),{mini:k.mini,u},'')}
 else h=V[B].kat.map((k,i)=>sec(t(k.ad),k,`id="k${i}"`)).join('');
 $('#menu').innerHTML=h||`<p class="none">${w('yok')}</p>`;
 $('#hero').hidden=!!q;$('#tabs .r').style.visibility=q?'hidden':''};
/* Üst kategori işareti: tıklanan kategori, kişi kendisi kaydırana kadar seçili kalır */
let cur=-1,lock=false;
const mark=i=>{if(i==cur)return;cur=i;document.querySelectorAll('#tabs [data-k]').forEach((b,j)=>{b.setAttribute('aria-current',i==j);if(i==j){const r=b.parentElement;r.scrollTo({left:b.offsetLeft-r.offsetLeft-24})}})};
const spy=()=>{if(lock)return;let c=0;const z=document.querySelectorAll('#menu section[id]');z.forEach((s,i)=>{if(s.getBoundingClientRect().top<=120)c=i});if(scrollY>9&&scrollY+innerHeight>=document.documentElement.scrollHeight-4)c=z.length-1;if(z.length)mark(c)};
addEventListener('scroll',spy,{passive:true});
for(const x of['wheel','touchmove','keydown'])addEventListener(x,()=>{lock=false},{passive:true});
addEventListener('pointerdown',e=>{if(!e.target.closest('#tabs'))lock=false});
const page=()=>{const v=V[B];
 document.body.dataset.b=B;document.documentElement.lang=lg?'en':'tr';
 document.querySelectorAll('#sw button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.b==B));
 $('#hn').textContent=v.ad;$('#hs').textContent=t(v.slogan);$('#hf').textContent=t(v.bilgi);$('#pic').src=`img/hero-${B}.webp`;
 $('#lang').textContent=lg?'Türkçe':'English';$('#q').placeholder=w('ara');$('#q').setAttribute('aria-label',w('ara'));
 $('#tabs .r').innerHTML=v.kat.map((k,i)=>`<button data-k="${i}">${t(k.ad)}</button>`).join('');
 $('#adr').textContent=v.adres;$('#alg').textContent=w('alg');$('#fn').textContent=B=='zeki'?w('fzek'):w('fnot');cur=-1;lock=false;menu();spy()};
const go=b=>{if(!V[b])return;B=b;$('#q').value='';$('#sb').hidden=true;$('#find').setAttribute('aria-expanded',false);try{history.replaceState(null,'','#'+b)}catch{}page();scrollTo(0,0)};

/* Ürün penceresi: büyük fotoğraf, içerik, fiyatlar */
let P={};
const sheet=()=>{const u=U[P.id];D.setAttribute('aria-label',t(u.n));
 D.innerHTML=`<div class="ph ${u.yok?'yok':''}"><button class="x" data-x>${w('kapat')}</button>${pic(u,P.s)}</div><div class="bd"><h2>${t(u.n)}</h2><p>${des(u)}</p>${fiyat(u,P.s)}<div class="sub">${w('yanina')}</div>${V[u.b].yan.filter(i=>i!=u.id).map(i=>{const z=U[i],s=z.s?boys(z)[0]:'';return `<div class="ln">${pic(z)||'<i></i>'}<span>${t(z.n)}${s?', '+t(BOY[s]):''}</span><b>${tl(s?z.s[s]:z.p)}</b></div>`}).join('')}</div>`};
const open=id=>{const f=boys(U[id]);P={id,s:f.includes('y')?'y':f[0]};sheet();if(!D.open)D.showModal();D.scrollTop=0;document.documentElement.style.overflow='hidden'};

addEventListener('click',e=>{if(e.target==D){D.close();return}const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(b.closest('#sw'))go(d.b);
 else if(b.id=='find'){const o=$('#sb').hidden;$('#sb').hidden=!o;b.setAttribute('aria-expanded',o);if(o)$('#q').focus();else if($('#q').value){$('#q').value='';menu()}}
 else if(b.id=='lang'){lg=1-lg;try{localStorage.setItem('zmenu-dil',lg)}catch{}page()}
 else if(d.nx){const s=b.closest('section').querySelector('.list');s.scrollBy({left:d.nx*s.clientWidth*.8,behavior:'smooth'})}
 else if(d.k){lock=true;mark(+d.k);$('#k'+d.k).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
 else if('x' in d)D.close();
 else if(d.o)open(d.o);
 else if(d.s){P.s=d.s;const s=D.scrollTop;sheet();D.scrollTop=s}
});
D.addEventListener('close',()=>document.documentElement.style.overflow='');
$('#q').addEventListener('input',()=>{menu();scrollTo(0,0)});
addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(V[h]&&h!=B)go(h)});
const basla=()=>{try{lg=localStorage.getItem('zmenu-dil')=='1'?1:0}catch{}if(V[location.hash.slice(1)])B=location.hash.slice(1);page()};
basla();
