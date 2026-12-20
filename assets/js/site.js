(function(){
'use strict';
const h=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const ap=(p,...k)=>{k.forEach(x=>x&&p.appendChild(x));return p};
const lnk=(href,c,x)=>{const e=h('a',c,x);e.href=href;return e};
const $=i=>document.getElementById(i);
const euro=p=>(p===''||p==null||isNaN(p))?'Prix sur demande':Number(p).toLocaleString('fr-FR')+' €';
const https=u=>/^https:\/\//.test(u||'');
const ICON={
 clock:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
 pin:'<svg viewBox="0 0 24 24"><path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
 search:'<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>'};
let D={boutique:{},pieces:[]},B={},P=[],SHOWP=true;
const F={cat:'',av:'',sort:'recent',q:''};

function rich(el,t){String(t).split(/(\*[^*]+\*)/).forEach(s=>{if(/^\*[^*]+\*$/.test(s))el.appendChild(h('em',null,s.slice(1,-1)));else if(s)el.appendChild(document.createTextNode(s))})}

function card(p){
 const a=lnk('#objet-'+p.id,'card'+(p.statut==='vendu'?' gone':''));
 const f=h('div','fig');
 if(p.photos&&p.photos.length){const i=h('img');i.src=p.photos[0];i.alt=p.titre;i.loading='lazy';f.appendChild(i)}else f.textContent='Photo à venir';
 ap(a,f);
 const m=[p.categorie,p.epoque].filter(Boolean).join(' · ');
 if(m)a.appendChild(h('div','cmeta',m));
 ap(a,h('h3',null,p.titre),SHOWP?h('p','price',euro(p.prix)):null);
 return a;
}
function section(eyebrow,title,more,alt){
 const s=h('section','sec'+(alt?' alt':'')),w=h('div','wrap');s.appendChild(w);
 const hd=h('div','sechead'),l=h('div');
 if(eyebrow)l.appendChild(h('p','eyebrow',eyebrow));
 l.appendChild(h('h2',null,title));hd.appendChild(l);
 if(more)hd.appendChild(more);
 w.appendChild(hd);return [s,w];
}

function viewHome(){
 const root=h('div');
 const feat=(()=>{const f=P.filter(p=>p.coeur&&p.statut!=='vendu').slice(0,3);return f.length?f:P.filter(p=>p.statut!=='vendu').slice(0,3)})();
 const hp=feat.find(p=>p.photos&&p.photos.length)||P.find(p=>p.photos&&p.photos.length);
 const hero=h('section','hero'),w=h('div','wrap');hero.appendChild(w);
 const l=h('div');
 l.appendChild(h('p','eyebrow','Vitrine d’objets anciens'));
 const t=h('h1');rich(t,B.titre||'Des objets qui ont *une histoire* à raconter.');l.appendChild(t);
 l.appendChild(h('p','lead',B.texte||'Faïences, porcelaines et objets anciens, dénichés et choisis un à un. Ici, on prend le temps de regarder, et si une pièce vous parle, on en discute.'));
 const bt=h('div','btns');ap(bt,(()=>{const a=lnk('#collection','btn pri','Découvrir la collection →');return a})(),lnk('#contact','btn','Me contacter'));l.appendChild(bt);
 l.appendChild(h('p','stat',P.length+' objet'+(P.length>1?'s':'')+' en vitrine'));
 w.appendChild(l);
 const slides=[],seen={};P.forEach(p=>{const f=p.photos&&p.photos[0];if(f&&!seen[f]){seen[f]=1;slides.push(p)}});
 if(slides.length){
  const fg=h('figure','heroimg'),fr=h('a','frame'),cap=h('figcaption'),dots=h('div','dots');
  const els=slides.map((p,k)=>{const d=h('div','slide'+(k?'':' on'));const b=h('img','bg'),f=h('img','fg');b.src=f.src=p.photos[0];b.alt='';f.alt=p.titre;b.setAttribute('aria-hidden','true');if(k){b.loading=f.loading='lazy'}d.appendChild(b);d.appendChild(f);fr.appendChild(d);return d});
  const dbtn=slides.map((p,k)=>{const x=h('button',k?'':'on');x.type='button';x.setAttribute('aria-label','Voir : '+p.titre);x.addEventListener('click',()=>{show(k);restart()});dots.appendChild(x);return x});
  let cur=0,timer=null,hold=false;
  function show(k){cur=(k+slides.length)%slides.length;els.forEach((e,j)=>e.classList.toggle('on',j===cur));dbtn.forEach((e,j)=>e.classList.toggle('on',j===cur));fr.href='#objet-'+slides[cur].id;cap.textContent=slides[cur].titre}
  function stop(){if(timer){clearInterval(timer);timer=null}}
  function restart(){stop();if(slides.length<2||hold||document.hidden||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches))return;timer=setInterval(()=>{if(!fg.isConnected){stop();return}show(cur+1)},4500)}
  fg.addEventListener('mouseenter',()=>{hold=true;stop()});fg.addEventListener('mouseleave',()=>{hold=false;restart()});
  fg.addEventListener('focusin',()=>{hold=true;stop()});fg.addEventListener('focusout',()=>{hold=false;restart()});
  document.addEventListener('visibilitychange',()=>{if(!fg.isConnected)return;document.hidden?stop():restart()});
  fg.appendChild(fr);fg.appendChild(cap);if(slides.length>1)fg.appendChild(dots);w.appendChild(fg);
  show(0);restart();
 }
 else w.style.gridTemplateColumns='1fr';
 root.appendChild(hero);
 if(feat.length){
  const [s,sw]=section('✦ Coups de cœur','Les pièces du moment',lnk('#collection','more','Tout voir →'));
  const g=h('div','grid three');feat.forEach(p=>g.appendChild(card(p)));sw.appendChild(g);root.appendChild(s);
 }
 const cats=[];P.forEach(p=>{if(p.categorie){let c=cats.find(x=>x.n===p.categorie);if(!c)cats.push(c={n:p.categorie,k:0});c.k++}});
 if(cats.length>1){
  const [s,sw]=section('','Flâner par univers',null,true);
  const g=h('div','univ');
  cats.forEach(c=>{const b=h('button','ucard');b.type='button';ap(b,h('h3',null,c.n),h('span',null,c.k+' objet'+(c.k>1?'s':'')));b.addEventListener('click',()=>{F.cat=c.n;F.av='';location.hash='#collection'});g.appendChild(b)});
  sw.appendChild(g);root.appendChild(s);
 }
 const more=P.filter(p=>p.statut!=='vendu'&&feat.indexOf(p)<0).slice(0,4);
 if(more.length){
  const [s,sw]=section('','À voir en ce moment');
  const g=h('div','grid');more.forEach(p=>g.appendChild(card(p)));sw.appendChild(g);root.appendChild(s);
 }
 const sd=h('section','sec'),sdw=h('div','wrap');sd.appendChild(sdw);
 const d=h('div','dark'),dl=h('div');
 ap(dl,h('h2',null,'Une vitrine à parcourir.'),h('p',null,'Chaque objet a son histoire : prenez le temps de la découvrir, et de la discuter.'));
 const st=h('div','steps');
 [['01','Regardez','Parcourez la collection : chaque fiche détaille l’objet et son état.'],['02','Écrivez','Une question, un coup de cœur ? Envoyez-nous un message depuis la fiche.'],['03','Rencontrons-nous','Les objets se découvrent en vrai, sur rendez-vous'+(B.ville?' à '+B.ville:'')+'.']].forEach(x=>{const c=h('div');const b=h('b');ap(b,h('i',null,x[0]),document.createTextNode(x[1]));ap(c,b,h('p',null,x[2]));st.appendChild(c)});
 ap(d,dl,st);sdw.appendChild(d);root.appendChild(sd);
 return root;
}

function viewCollection(){
 const root=h('div'),pg=h('div','page'),w=h('div','wrap');pg.appendChild(w);root.appendChild(pg);
 ap(w,h('p','eyebrow','La collection'),h('h1',null,'Tous les objets'),h('p','lead','Chaque objet est unique. Cliquez sur une pièce pour découvrir ses dimensions et son état.'));
 const fl=h('div','filters');w.appendChild(fl);
 const cats=[];P.forEach(p=>{if(p.categorie&&cats.indexOf(p.categorie)<0)cats.push(p.categorie)});
 const grid=h('div','grid'),count=h('p','count'),empty=h('p','muted','Aucun objet ne correspond à votre recherche.');empty.hidden=true;
 const chipSets=[];
 function chips(items,key,cls,label){
  const c=h('div','chips '+(cls||''));if(label)c.appendChild(h('span','lab',label));
  const bs=items.map(it=>{const b=h('button','chip',it[1]);b.type='button';b.addEventListener('click',()=>{F[key]=it[0];refresh()});c.appendChild(b);return [b,it[0]]});
  chipSets.push([bs,key]);return c;
 }
 const r1=h('div','frow');
 r1.appendChild(chips([['','Tout']].concat(cats.map(c=>[c,c])),'cat'));
 const sw=h('div'),si=h('input','srch');si.type='search';si.placeholder='Rechercher : vase, assiette, 1930…';si.setAttribute('aria-label','Rechercher');si.value=F.q;si.addEventListener('input',()=>{F.q=si.value;refresh()});sw.appendChild(si);r1.appendChild(sw);
 const r2=h('div','frow');
 const so=h('label','muted');so.style.fontSize='.9rem';so.appendChild(document.createTextNode('Trier : '));
 const sel=h('select','sel');[['recent','Du plus récent au plus ancien'],['ancien','Du plus ancien au plus récent']].concat(SHOWP?[['prixa','Prix croissant'],['prixd','Prix décroissant']]:[]).forEach(o=>{const op=h('option',null,o[1]);op.value=o[0];sel.appendChild(op)});sel.value=F.sort;sel.addEventListener('change',()=>{F.sort=sel.value;refresh()});so.appendChild(sel);r2.appendChild(so);
 ap(fl,r1,r2);ap(w,count,grid,empty);
 function refresh(){
  chipSets.forEach(cs=>cs[0].forEach(b=>b[0].setAttribute('aria-pressed',String(F[cs[1]]===b[1]))));
  const q=F.q.trim().toLowerCase();
  let L=P.filter(p=>(!F.cat||p.categorie===F.cat)&&(!F.av||(p.statut||'disponible')===F.av)&&(!q||[p.titre,p.categorie,p.epoque,p.description,p.etat].join(' ').toLowerCase().indexOf(q)>=0));
  const pv=p=>(p.prix===''||p.prix==null)?Infinity:Number(p.prix);
  if(F.sort==='ancien')L=L.slice().reverse();
  if(F.sort==='prixa')L=L.slice().sort((a,b)=>pv(a)-pv(b));
  if(F.sort==='prixd')L=L.slice().sort((a,b)=>(pv(b)===Infinity?-1:pv(b))-(pv(a)===Infinity?-1:pv(a)));
  grid.textContent='';L.forEach(p=>grid.appendChild(card(p)));
  count.textContent=L.length+' objet'+(L.length>1?'s':'');empty.hidden=L.length>0;
 }
 refresh();return root;
}

function viewObjet(p){
 const root=h('div'),pg=h('div','page'),w=h('div','wrap');pg.appendChild(w);root.appendChild(pg);
 w.appendChild(lnk('#collection','back','← La collection'));
 if(!p){ap(w,h('h1',null,'Cette pièce n’est plus en vitrine.'),h('p','lead','Elle a peut-être trouvé preneur. Découvrez les autres objets de la collection.'));return root}
 document.title=p.titre+' · '+(B.nom||'');
 const o=h('div','obj'),g=h('div'),ph=p.photos||[];let idx=0;
 const st=h('div','stage'),im=h('img'),no=h('span','muted','Photo à venir'),pv=h('button','nv','‹'),nx=h('button','nv r','›'),th=h('div','thumbs');
 pv.type=nx.type='button';pv.setAttribute('aria-label','Photo précédente');nx.setAttribute('aria-label','Photo suivante');
 function draw(){
  im.hidden=!ph.length;no.hidden=!!ph.length;pv.hidden=nx.hidden=ph.length<2;
  if(ph.length){im.src=ph[idx];im.alt=p.titre}
  th.textContent='';
  if(ph.length>1)ph.forEach((s,i)=>{const b=h('button');b.type='button';b.setAttribute('aria-label','Photo '+(i+1));if(i===idx)b.setAttribute('aria-current','true');const t=h('img');t.src=s;t.alt='';b.appendChild(t);b.addEventListener('click',()=>{idx=i;draw()});th.appendChild(b)});
 }
 pv.onclick=()=>{idx=(idx-1+ph.length)%ph.length;draw()};nx.onclick=()=>{idx=(idx+1)%ph.length;draw()};
 ap(st,pv,im,no,nx);ap(g,st,th);draw();
 const i=h('div');
 const m=[p.categorie,p.epoque].filter(Boolean).join(' · ');
 if(m)i.appendChild(h('p','eyebrow',m));
 ap(i,h('h1',null,p.titre),SHOWP?h('p','big',euro(p.prix)):null);
 const dl=h('dl');
 [['Dimensions',p.dimensions],['État',p.etat],['Référence',p.id]].forEach(r=>{if(r[1]){dl.appendChild(h('dt',null,r[0]));dl.appendChild(h('dd',null,r[1]))}});
 i.appendChild(dl);
 if(p.description)i.appendChild(h('p','desc',p.description));
 ap(o,g,i);w.appendChild(o);return root;
}

function viewContact(){
 const root=h('div'),pg=h('div','page'),w=h('div','wrap');pg.appendChild(w);root.appendChild(pg);
 const ct=h('div','contact'),l=h('div');
 ap(l,h('p','eyebrow','Contact'),h('h1',null,'Parlons de vos coups de cœur'),h('p','lead','Une question sur un objet, l’envie de le voir de plus près ou une pièce que vous recherchez ? Laissez-nous un message.'));
 const ul=h('ul','points');
 [['clock','Réponse rapide','Écrivez-nous sur Facebook'+(/@/.test(B.email||'')?' ou par e-mail':'')+', nous répondons dès que possible.'],['pin','Sur rendez-vous','Les objets se découvrent en vrai, lors d’une visite sur rendez-vous'+(B.ville?' à '+B.ville:'')+'.'],['search','Recherche sur mesure','Décrivez l’objet que vous cherchez, nous gardons l’œil ouvert.']].forEach(x=>{const li=h('li');const ic=h('div');ic.innerHTML=ICON[x[0]];const t=h('div');ap(t,h('b',null,x[1]),h('span',null,x[2]));ap(li,ic,t);ul.appendChild(li)});
 l.appendChild(ul);l.appendChild(lnk('#collection','more','← Retourner à la collection'));
 const pn=h('div','panel');ap(pn,h('h2',null,'Écrivez-nous'),h('p',null,'Le plus simple : un message privé. Indiquez la pièce qui vous intéresse et le moment qui vous arrange.'));
 const bt=h('div','btns');
 if(https(B.facebook)){const a=lnk(B.facebook,'btn pri','Écrire sur Facebook');a.target='_blank';a.rel='noopener';bt.appendChild(a)}
 if(/@/.test(B.email||'')){bt.appendChild(lnk('mailto:'+B.email,'btn',B.email))}
 pn.appendChild(bt);
 ap(ct,l,pn);w.appendChild(ct);return root;
}

/* Statistiques d'audience : GoatCounter, sans cookie. Actives seulement si un code est saisi dans « Ma boutique ». */
let GC=null,gcReady=false,gcLast='';
function track(){
 if(!GC||!gcReady||!window.goatcounter||!window.goatcounter.count)return;
 const p='/'+((location.hash||'#accueil').slice(1)||'accueil');
 if(p===gcLast)return;gcLast=p;
 window.goatcounter.count({path:p,title:document.title});
}
function initStats(){
 const c=String(B.goatcounter||'').trim();
 if(!/^[a-z0-9-]{1,40}$/i.test(c))return;
 GC=c;
 const base='https://'+c+'.goatcounter.com';
 const s=document.createElement('script');s.async=true;s.src='https://gc.zgo.at/count.js';
 s.setAttribute('data-goatcounter',base+'/count');s.setAttribute('data-goatcounter-settings','{"no_onload":true}');
 s.onload=()=>{gcReady=true;track()};document.head.appendChild(s);
 const el=$('stats'),note='Mesure d’audience sans cookie ni donnée personnelle.';
 el.textContent=note;el.hidden=false;
 if(B.compteur!==false)fetch(base+'/counter/TOTAL.json').then(r=>r.ok?r.json():Promise.reject()).then(d=>{
  const n=parseInt(String(d&&d.count).replace(/\D/g,''),10);
  if(n>0)el.textContent=n.toLocaleString('fr-FR')+' visite'+(n>1?'s':'')+' · '+note;
 }).catch(()=>{});
}
function setNav(n){document.querySelectorAll('nav a').forEach(a=>{if(a.dataset.n===n)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})}
function route(){
 const r=(location.hash||'#accueil').slice(1);let v,n='accueil';
 document.title=B.nom||'Vitrine';
 if(r==='collection'){v=viewCollection();n='collection'}
 else if(r==='contact'){v=viewContact();n='contact'}
 else if(r.indexOf('objet-')===0){v=viewObjet(P.find(p=>p.id===r.slice(6)));n='collection'}
 else v=viewHome();
 const a=$('app');a.textContent='';a.appendChild(v);setNav(n);window.scrollTo(0,0);track();
}
function start(d){
 D=d;B=d.boutique||{};P=d.pieces||[];SHOWP=B.afficherPrix!==false;
 $('brand').textContent=B.nom||'';$('tag').textContent=B.accroche||'';$('fnom').textContent=B.nom||'';
 $('fdesc').textContent='Des objets chinés un à un, photographiés et décrits. Chaque pièce se découvre, et se raconte de vive voix.';
 $('copy').textContent='© '+new Date().getFullYear()+' '+(B.nom||'');
 window.addEventListener('hashchange',route);route();initStats();
}
if(window.BRIC_DATA)start(window.BRIC_DATA);
else fetch('pieces.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw 0;return r.json()}).then(start).catch(()=>{$('app').appendChild(h('p','wrap muted','Les pièces ne peuvent pas être chargées pour le moment.'))});
})();
