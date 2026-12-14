import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

// DOM behaviour for the whole page. Runs once, after React has rendered.
export default function initSite() {
Object.assign(window, { gsap, ScrollTrigger, Lenis });

const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
$$('[data-i]').forEach((p,n)=>{const im=new Image(),u=w=>`https://images.unsplash.com/photo-${p.dataset.i}?auto=format&fit=crop&q=75&w=${w} ${w}w`;im.sizes=p.closest('.full')?'100vw':'(max-width:800px) 100vw,60vw';im.srcset=[600,1200,2000].map(u).join();im.alt=p.dataset.a;if(!p.closest('.full'))im.loading='lazy';im.onerror=()=>im.remove();p.append(im)});
const hd=$('#hd'),mg=$('#mega'),cb=$('#cb'),mm=$('#mm'),mb=$('#mb'),dg=$('#dg');let timer;
const paint=()=>hd.classList.toggle('solid',document.body.classList.contains('paged')||scrollY>30||mg.classList.contains('open'));
const mega=o=>{clearTimeout(timer);mg.classList.toggle('open',o);cb.setAttribute('aria-expanded',o);paint()};
const tog=o=>{mm.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'Close menu':'Open menu');document.documentElement.style.overflow=o?'hidden':'';$('main').inert=$('footer').inert=o;hd.style.background=o?'transparent':'';hd.style.color=o?'#F4F0E8':''};
addEventListener('scroll',paint,{passive:true});paint();
cb.onclick=()=>mega(!mg.classList.contains('open'));
if(matchMedia('(hover:hover)').matches){cb.onpointerenter=()=>{timer=setTimeout(()=>mega(true),120)};cb.onclick=()=>mega(true);hd.onpointerleave=()=>{timer=setTimeout(()=>mega(false),200)};mg.onpointerenter=()=>clearTimeout(timer);$$('.dn a,.tools button').forEach(e=>e.onpointerenter=()=>mega(false))}
hd.addEventListener('focusout',e=>{if(e.relatedTarget&&e.relatedTarget!==cb&&!mg.contains(e.relatedTarget))mega(false)});
mg.addEventListener('click',e=>{if(e.target.closest('a'))mega(false)});mb.onclick=()=>tog(!mm.classList.contains('open'));
mm.onclick=e=>{if(e.target.closest('a'))tog(false)};$('.logo').onclick=()=>{tog(false);mega(false)};
addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(mg.classList.contains('open')){mega(false);cb.focus()}if(mm.classList.contains('open')){tog(false);mb.focus()}});
addEventListener('resize',()=>{mega(false)});
const pages=[['Collections','#collections'],['New arrivals','#pieces'],['Our story','#story'],['Craftsmanship','#craft'],['Journal','#journal']],q=$('#q');
const find=()=>{const r=pages.filter(x=>x[0].toLowerCase().includes(q.value.toLowerCase()));$('#res').innerHTML=r.length?r.map(x=>`<a href="${x[1]}">${x[0]}</a>`).join(''):'<p>No section matches that search.</p>'};q.oninput=find;
$$('[data-p]').forEach(b=>b.onclick=()=>{mega(false);tog(false);const s=b.dataset.p==='Search';dg.querySelector('h3').textContent=b.dataset.p;dg.querySelector('p').textContent=b.dataset.m;q.hidden=$('#res').hidden=!s;if(s){q.value='';find()}dg.showModal()});
dg.onclick=e=>{if(e.target===dg||e.target.closest('a,[data-x]'))dg.close()};
$$('.art').forEach(a=>{const f=()=>{a.classList.toggle('open');window.ScrollTrigger&&ScrollTrigger.refresh()};a.onclick=f;a.onkeydown=e=>{if(e.key==='Enter')f()}});
$('form').onsubmit=e=>{e.preventDefault();$('#msg').textContent='Sign-up is not open yet, so your address was not saved.'};
if(window.gsap&&window.ScrollTrigger&&!calm){gsap.registerPlugin(ScrollTrigger);
if(window.Lenis&&!matchMedia('(pointer:coarse)').matches){const l=new Lenis({lerp:.09,anchors:true});l.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>l.raf(t*1000));gsap.ticker.lagSmoothing(0)}
gsap.from('.hero h1 span',{y:90,opacity:0,stagger:.15,duration:1.4,delay:1,ease:'power4.out'});gsap.from('.hero img',{scale:1.18,duration:2.4,delay:.7,ease:'power3.out'});
gsap.matchMedia().add('(min-width:801px)',()=>{const t=$('.track');gsap.to(t,{x:()=>innerWidth-t.scrollWidth,ease:'none',scrollTrigger:{trigger:'.hz',pin:true,scrub:1,end:()=>'+='+(t.scrollWidth-innerWidth),invalidateOnRefresh:true}})});
const on=(el,a,b,o)=>gsap.fromTo(el,a,{...b,scrollTrigger:{trigger:el,start:'top 88%',...o}});
$$('h2:not(.camp h2)').forEach(h=>on(h,{y:80,clipPath:'inset(0 0 100% 0)'},{y:0,clipPath:'inset(-10% 0 -20% 0)',duration:1.3,ease:'power4.out'}));
$$('figure .ph,.art .ph').forEach(p=>on(p,{clipPath:'inset(100% 0 0 0)'},{clipPath:'inset(0% 0 0 0)',duration:1.5,ease:'power3.inOut'}));
$$('.full:not(.hero):not(.camp)').forEach(f=>gsap.to(f.querySelector('.ph'),{yPercent:14,ease:'none',scrollTrigger:{trigger:f,start:'top top',end:'bottom top',scrub:true}}))}


const PR=[["1598915850252-fb07ad1e6768", "The Plaid Jacket", 640, "Grey check", "A softly patterned jacket that works as tailoring or over a knit."], ["1598808503746-f34c53b9323e", "The Evening Jacket", 720, "Black", "A clean black jacket with a quiet surface and a long line."], ["1480429370139-e0132c086e2a", "The Pinstripe Jacket", 690, "Pinstripe", "A fine stripe that lengthens the silhouette without raising its voice."], ["1594938298603-c8148c4dae35", "The Blue Jacket", 660, "Blue", "A considered alternative to navy, easy to wear by day."]],src=(i,w)=>`https://images.unsplash.com/photo-${i}?auto=format&fit=crop&q=75&w=${w}`,pg=$('#page'),wipe=$('#wipe');
let bag=[];try{bag=JSON.parse(localStorage.getItem('bag'))||[]}catch(e){}
const bb=$('[data-p="Shopping bag"]'),save=()=>{try{localStorage.setItem('bag',JSON.stringify(bag))}catch(e){}bb.dataset.n=bag.length||'';bb.setAttribute('aria-label',`Shopping bag, ${bag.length} items`)};save();
const showBag=()=>{dg.querySelector('h3').textContent='Shopping bag';dg.querySelector('p').textContent=bag.length?`Total €${bag.reduce((s,x)=>s+PR[x[0]][2],0)}. Checkout is not open yet.`:'Your bag is empty.';q.hidden=true;$('#res').hidden=false;$('#res').innerHTML=bag.map((x,n)=>`<div class="row"><span>${PR[x[0]][1]}, size ${x[1]}</span><button data-rm="${n}">Remove</button></div>`).join('');if(!dg.open)dg.showModal()};
bb.onclick=()=>{mega(false);tog(false);showBag()};
$('#res').addEventListener('click',e=>{const n=e.target.dataset.rm;if(n!==undefined){e.stopPropagation();bag.splice(+n,1);save();showBag()}});
const product=n=>{const[i,t,c,col,txt]=PR[n];pg.innerHTML=`<div class="pd"><div class="gal">${['','50% 20%','50% 75%'].map((o,k)=>`<div><img src="${src(i,1400)}" alt="${t}${k?', detail':''}" style="${o?`transform:scale(1.9);transform-origin:${o}`:''}"></div>`).join('')}</div><div class="info"><a href="#pieces">← The pieces</a><h1>${t}</h1><p>€${c}</p><p>${txt}</p><p>Colour: ${col}</p><div class="sz" role="group" aria-label="Size">${[46,48,50,52,54].map(s=>`<button aria-pressed="false">${s}</button>`).join('')}</div><button class="btn" id="add">Add to bag</button><p id="st" aria-live="polite"></p><details><summary>Material and craftsmanship</summary><p>Fibre composition and making details will be confirmed before sale.</p></details><h3>Also consider</h3><div class="rel">${PR.map((x,k)=>k==n?'':`<a href="#p-${k}"><img src="${src(x[0],500)}" alt="${x[1]}">${x[1]}</a>`).join('')}</div></div></div>`;
let size;$$('.sz button').forEach(b=>b.onclick=()=>{size=b.textContent;$$('.sz button').forEach(x=>x.setAttribute('aria-pressed',x===b))});
$('#add').onclick=()=>{if(!size){$('#st').textContent='Choose a size first.';return}bag.push([n,size]);save();$('#st').textContent=`Added to your bag in size ${size}.`}};
const LOOK=[['1618886614638-80e3c103d31a','City Stone','Black tailoring against raw concrete.'],['1778594802738-afd08c515d0e','Quiet Hours','Suiting for the pause before the evening.'],['1782372159696-1c12a8d71ed2','Open Ground','Layers carried out into the weather.'],['1623880840102-7df0a9f3545b','In Transit','A dark jacket and one good leather bag.']];let li=0;
const look=()=>{const[i,t,x]=LOOK[li];pg.innerHTML=`<div class="lb v${li}"><img class="m" src="${src(i,2000)}" alt="${t}">${li%2?`<img class="s" src="${src(i,900)}" alt="">`:''}<div><small>Look ${li+1} of ${LOOK.length}</small><h2 aria-label="${t}">${[...t].map((c,k)=>`<i aria-hidden="true" style="animation-delay:${.3+k*.04}s">${c===' '?'&nbsp;':c}</i>`).join('')}</h2><p>${x}</p><button aria-label="Previous look">←</button><button aria-label="Next look">→</button></div></div>`;const[a,b]=pg.querySelectorAll('button');a.onclick=()=>step(-1);b.onclick=()=>step(1)};
const step=k=>{li=(li+k+LOOK.length)%LOOK.length;look();pg.querySelectorAll('button')[k<0?0:1].focus()};
let x0;pg.ontouchstart=e=>x0=e.touches[0].clientX;pg.ontouchend=e=>{const k=e.changedTouches[0].clientX-x0;if(pg.querySelector('.lb')&&Math.abs(k)>50)step(k<0?1:-1)};
addEventListener('keydown',e=>{if(!pg.hidden&&pg.querySelector('.lb')){if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)}});
let turn=0,view=location.hash;const route=()=>{const h=view,m=h.match(/^#p-([0-3])$/),on=m||h==='#lookbook',was=!pg.hidden,me=++turn;tog(false);if(dg.open)dg.close();
const swap=()=>{pg.hidden=!on;pg.scrollTop=0;document.body.classList.toggle('paged',!!on);$('main').inert=$('footer').inert=!!on;document.documentElement.style.overflow=on?'hidden':'';if(m)product(+m[1]);else if(on)look();paint();if(!on&&h.length>1)document.getElementById(h.slice(1))?.scrollIntoView()};
if(calm||(!on&&!was))return swap();const i=m?PR[m[1]][0]:LOOK[0][0];wipe.style.backgroundImage=`url(${src(i,1600)})`;wipe.className='in';setTimeout(()=>{if(me!==turn)return;swap();wipe.className='out';setTimeout(()=>{if(me===turn){wipe.style.transition='none';wipe.className='';wipe.offsetWidth;wipe.style.transition=''}},600)},600)};
const sync=()=>{if(view!==location.hash){view=location.hash;route()}};addEventListener('hashchange',sync);addEventListener('popstate',sync);
addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;e.preventDefault();e.stopPropagation();view=a.getAttribute('href');try{history.pushState(null,'',view)}catch(err){}mega(false);route()},true);route();
const bar=$('#bar');addEventListener('scroll',()=>bar.style.transform=`scaleX(${scrollY/(document.documentElement.scrollHeight-innerHeight)||0})`,{passive:true});
if(matchMedia('(hover:hover) and (pointer:fine)').matches){const c=$('#cur'),root=document.documentElement,hit='a,button,summary,.art,input[type=submit]';let x=0,y=0,cx=0,cy=0,on=false;
addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;x=e.clientX;y=e.clientY;if(!on){cx=x;cy=y;on=true}root.classList.add('dot');const t=e.target;c.classList.toggle('big-dot',!!t.closest(hit));c.style.opacity=t.closest('input,dialog')?0:1});
addEventListener('pointerdown',()=>c.classList.add('press'));addEventListener('pointerup',()=>c.classList.remove('press'));
root.addEventListener('mouseleave',()=>{c.style.opacity=0;on=false});
(function f(){requestAnimationFrame(f);const k=calm?1:.28;cx+=(x-cx)*k;cy+=(y-cy)*k;c.style.translate=`${cx}px ${cy}px`})()}

if(window.gsap&&window.ScrollTrigger&&!calm){document.documentElement.classList.add('x');
$$('.words').forEach(p=>{p.innerHTML=p.textContent.split(' ').map(w=>`<i>${w}</i>`).join(' ');gsap.fromTo(p.children,{opacity:.14},{opacity:1,stagger:.1,ease:'none',scrollTrigger:{trigger:p,start:'top 85%',end:'top 40%',scrub:true}})});
const run=el=>gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:el,start:'top top',end:'bottom bottom',scrub:.6}});
run('.hero').fromTo('.hero .ph',{clipPath:'inset(14% 20% 18% 20%)'},{clipPath:'inset(0% 0% 0% 0%)'},0).to('.big.a',{xPercent:-35},0).to('.big.c',{xPercent:35},0);
run('.camp').fromTo('.camp .ph',{scale:.45},{scale:1,duration:1},0).from('.camp .ct',{opacity:0,y:90,duration:.6},.35);
$$('.ghost').forEach(g=>gsap.fromTo(g,{xPercent:12},{xPercent:-12,ease:'none',scrollTrigger:{trigger:g.closest('section'),start:'top bottom',end:'bottom top',scrub:true}}));
gsap.from('.craft figure',{clipPath:'inset(0 100% 0 0)',duration:1.4,stagger:.2,ease:'power3.inOut',scrollTrigger:{trigger:'.craft figure',start:'top 80%'}});
gsap.to('.vert',{y:200,ease:'none',scrollTrigger:{trigger:'.craft',start:'top bottom',end:'bottom top',scrub:true}});
ScrollTrigger.sort();ScrollTrigger.refresh()}

const MP=['1768809248422-b5a82fef6b15','1618886614638-80e3c103d31a','1594938298603-c8148c4dae35','1778594802738-afd08c515d0e','1606203230902-89be7eb9fbe6','1453396450673-3fe83d2db2c4'],links=$$('#mm .ml'),mp=$('#mp');
mp.innerHTML=MP.map(i=>`<img src="${src(i,900)}" alt="" loading="lazy">`).join('');
const show=n=>[...mp.children].forEach((m,k)=>m.classList.toggle('on',k===n));
links.forEach((l,n)=>l.onpointerenter=l.onfocus=()=>show(n));
const spots=[['#collections',0],['#lookbook',1],['#pieces',2],['#story',3],['#craft',4],['#journal',5]];
const current=()=>{let a=-1;if(view==='#lookbook'&&!pg.hidden)a=1;else spots.forEach(([s,n])=>{const el=$(s);if(el&&el.getBoundingClientRect().top<innerHeight*.5&&el.getBoundingClientRect().bottom>innerHeight*.3)a=n});links.forEach((l,k)=>k===a?l.setAttribute('aria-current','true'):l.removeAttribute('aria-current'));show(Math.max(a,0))};
mb.addEventListener('click',current);
mm.onclick=e=>{const a=e.target.closest('a');if(!a)return;e.stopPropagation();const id=a.getAttribute('href'),el=id!=='#lookbook'&&pg.hidden&&$(id);if(el){e.preventDefault();history.pushState(null,'',id);el.scrollIntoView({behavior:'instant'})}tog(false)};
if(window.gsap&&!calm)gsap.fromTo('.weave',{clipPath:'inset(18% 38% 18% 38%)'},{clipPath:'inset(0% 0% 0% 0%)',ease:'none',scrollTrigger:{trigger:'.fab',start:'top 75%',end:'center center',scrub:.6}}),gsap.fromTo('.weave img',{scale:1.35},{scale:1,ease:'none',scrollTrigger:{trigger:'.fab',start:'top bottom',end:'bottom top',scrub:.6}});

}
