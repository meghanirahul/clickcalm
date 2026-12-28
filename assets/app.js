const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s);
const store={get(k){try{return localStorage[k]}catch(e){}},set(k,v){try{localStorage[k]=v}catch(e){}}};
all('[data-brand]').forEach(e=>e.textContent=BRAND);
const url=g=>`play.html?g=${g.id}`,label=g=>g.pace==='calm'?'Relaxing':'Fast challenge';
const current=new URLSearchParams(location.search).get('g');
let recent=[];try{const r=JSON.parse(store.get('recent'));if(Array.isArray(r))recent=r}catch(e){}

const root=document.documentElement.dataset,theme=$('#theme');
const themeText=()=>theme.textContent=root.theme==='dark'?'Light mode':'Dark mode';
theme.onclick=()=>{root.theme=root.theme==='dark'?'light':'dark';store.set('theme',root.theme);themeText()};themeText();
const menu=$('#menu'),nav=$('header nav'),openMenu=on=>{nav.classList.toggle('open',on);menu.setAttribute('aria-expanded',on)};
menu.onclick=()=>openMenu(!nav.classList.contains('open'));
nav.onclick=()=>openMenu(false);
all('[data-random]').forEach(b=>b.onclick=()=>{
  let p=GAMES.filter(g=>g.id!==(current||recent[0]));if(!p.length)p=GAMES;
  if(p.length)location.href=url(p[Math.random()*p.length|0]);
});

const badge=g=>`<span class="badge ${g.pace}">${label(g)}</span>`;
const card=g=>`<a class="card" href="${url(g)}"><figure><img src="${g.thumb}" alt="" loading="lazy">${badge(g)}</figure><div><h3>${g.title}</h3><p>${g.description}</p><footnote><small>Mouse friendly<br>${g.controls}</small><span class="btn">Play now</span></footnote></div></a>`;
if($('#grid')){
  let cat='All games';
  const match=(g,c)=>c==='All games'||label(g)===c||g.category.includes(c);
  const draw=()=>{const q=$('#search').value.trim().toLowerCase(),list=GAMES.filter(g=>match(g,cat)&&[g.title,g.description,g.controls,label(g),...g.category].join(' ').toLowerCase().includes(q));
    $('#grid').innerHTML=list.map(card).join('');$('#empty').hidden=!!list.length;
    $('#count').textContent=`${list.length} game${list.length===1?'':'s'}`;
    all('#filters button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===cat))};
  [...new Set(['All games',...GAMES.map(label),...GAMES.flatMap(g=>g.category)])].forEach(c=>{const b=document.createElement('button');b.dataset.c=c;
    b.innerHTML=`${c} <i>${GAMES.filter(g=>match(g,c)).length}</i>`;b.onclick=()=>{cat=c;draw()};$('#filters').append(b)});
  $('#search').oninput=draw;$('#reset').onclick=()=>{cat='All games';$('#search').value='';draw()};draw();
  $('#heroArt').innerHTML=GAMES.slice(0,3).map(g=>`<a href="${url(g)}"><img src="${g.thumb}" alt=""><span>${g.title}</span></a>`).join('');
  $('#featured').innerHTML=GAMES.filter(g=>g.featured).map(g=>`<a class="spot" style="--c:${g.color||'#3b3658'}" href="${url(g)}"><img src="${g.thumb}" alt="" loading="lazy"><div><h3>${g.title}</h3><p>${g.description}</p><span class="btn">Play ${g.title}</span></div></a>`).join('');
  const r=recent.map(id=>GAMES.find(g=>g.id===id)).filter(Boolean);
  $('#recentBox').hidden=!r.length;$('#recent').innerHTML=r.map(g=>`<a class="chip" href="${url(g)}"><img src="${g.thumb}" alt="">${g.title}</a>`).join('');
}
if($('#frame')){
  const g=GAMES.find(g=>g.id===current),f=$('#frame'),stage=$('#stage'),full=$('#full');
  if(!g)location.replace('index.html#games');else{
    document.title=`${g.title} | ${BRAND}`;$('#name').textContent=g.title;$('#about').textContent=`${label(g)}. ${g.description}`;
    f.title=g.title;f.onload=()=>f.focus();f.src=g.file;
    store.set('recent',JSON.stringify([g.id,...recent.filter(i=>i!==g.id)].slice(0,3)));
    // .max covers the window even where the Fullscreen API is missing (iPhone)
    const max=on=>{stage.classList.toggle('max',on);full.textContent=on?'Exit full screen':'Full screen';f.focus()};
    full.onclick=()=>{const on=!stage.classList.contains('max');max(on);
      if(on)stage.requestFullscreen?.()?.catch(()=>{});else if(document.fullscreenElement)document.exitFullscreen()};
    document.onfullscreenchange=()=>{if(!document.fullscreenElement)max(false)};
  }
}
addEventListener('keydown',e=>{if(e.key==='Escape')openMenu(false)});
const page=$('main').dataset.page;
if(page)for(const[h,v]of Object.entries(SITE[page]).filter(e=>e[1])){
  const a=document.createElement('h2'),b=document.createElement(h==='Email'?'a':'p');
  a.textContent=h;b.textContent=v;if(h==='Email')b.href='mailto:'+v;$('main').append(a,b);
  all('[data-empty]').forEach(e=>e.remove());
}
