'use strict';
const defaults=[
  {
    "id": "commandeur",
    "name": "Jérôme Commandeur",
    "category": "Spectacle",
    "url": "https://www.ticketmaster.fr/fr/manifestation/jerome-commandeur-billet/idmanif/680085",
    "note": "",
    "details": "",
    "image": "assets/commandeur.jpg",
    "favorite": false
  },
  {
    "id": "eboue",
    "name": "Fabrice Éboué",
    "category": "Spectacle",
    "url": "https://www.ticketmaster.fr/fr/manifestation/fabrice-eboue-billet/idmanif/673107",
    "note": "",
    "details": "",
    "image": "assets/eboue.jpg",
    "favorite": false
  },
  {
    "id": "bambi",
    "name": "Samuel Bambi",
    "category": "Spectacle",
    "url": "https://www.ticketmaster.fr/fr/manifestation/samuel-bambi-billet/idmanif/671532",
    "note": "",
    "details": "",
    "image": "assets/bambi.jpg",
    "favorite": false
  },
  {
    "id": "la-feve",
    "name": "La Fève",
    "category": "Concert",
    "url": "https://www.ticketmaster.fr/fr/manifestation/la-feve-billet/idmanif/680165",
    "note": "",
    "details": "",
    "image": "assets/la-feve.jpg",
    "favorite": false
  },
  {
    "id": "andre-rieu",
    "name": "André Rieu",
    "category": "Concert",
    "url": "https://www.ticketmaster.fr/fr/manifestation/andre-rieu-billet/idmanif/660418",
    "note": "",
    "details": "",
    "image": "assets/andre-rieu.jpg",
    "favorite": false
  },
  {
    "id": "interstellar-live",
    "name": "Interstellar Live",
    "category": "Concert",
    "url": "https://www.ticketmaster.fr/fr/manifestation/interstellar-live-billet/idmanif/680729",
    "note": "",
    "details": "",
    "image": "assets/interstellar-live.jpg",
    "favorite": false
  },
  {
    "id": "jorja-smith",
    "name": "Jorja Smith",
    "category": "Concert",
    "url": "https://www.ticketmaster.fr/fr/manifestation/jorja-smith-billet/idmanif/670503",
    "note": "",
    "details": "",
    "image": "assets/jorja-smith.jpg",
    "favorite": false
  },
  {
    "id": "anime-symphony",
    "name": "Anime Symphony",
    "category": "Concert",
    "url": "https://www.ticketmaster.fr/fr/manifestation/anime-symphony-billet/idmanif/655424",
    "note": "",
    "details": "",
    "image": "assets/anime-symphony.jpg",
    "favorite": false
  },
  {
    "id": "dj-bens",
    "name": "DJ Bens",
    "category": "Concert",
    "url": "https://www.ticketmaster.fr/fr/manifestation/dj-bens-billet/idmanif/640085",
    "note": "",
    "details": "",
    "image": "assets/dj-bens.jpg",
    "favorite": false
  },
  {
    "id": "af1-white",
    "name": "Nike Air Force 1 '07",
    "category": "Chaussures",
    "url": "https://www.zalando.fr/nike-sportswear-air-force-1-07-baskets-basses-white-ni112n022-a11.html",
    "note": "Blanc",
    "details": "Pointure 41",
    "image": "assets/af1-white.jpg",
    "favorite": false
  },
  {
    "id": "af1-tech-ess",
    "name": "Nike Air Force 1 '07 Tech ESS",
    "category": "Chaussures",
    "url": "https://www.zalando.fr/nike-sportswear-air-force-1-07-tech-ess-baskets-basses-whitegame-royal-ni112p08a-a11.html",
    "note": "White / Game Royal",
    "details": "Pointure 41",
    "image": "assets/af1-tech-ess.jpg",
    "favorite": false
  },
  {
    "id": "af1-lv8-tech",
    "name": "Nike Air Force 1 '07 LV8 Tech",
    "category": "Chaussures",
    "url": "https://www.zalando.fr/nike-sportswear-air-force-1-07-lv8-tech-baskets-basses-whiteblack-ni112p06y-a11.html",
    "note": "White / Black",
    "details": "Pointure 41",
    "image": "assets/af1-lv8-tech.jpg",
    "favorite": false
  },
  {
    "id": "salomon-genesis",
    "name": "Salomon Genesis 2 GTX",
    "category": "Chaussures",
    "url": "https://www.zalando.fr/salomon-genesis-2-gtx-chaussures-de-trail-running-oxford-tanwalnutniagara-sa542a0lv-b11.html?selectedsizes=41,M,S",
    "note": "Oxford Tan / Walnut / Niagara",
    "details": "Pointure 41",
    "image": "assets/salomon-genesis.jpg",
    "favorite": false
  },
  {
    "id": "travis-jaxx",
    "name": "Nike Zoom Field Jaxx × Travis Scott",
    "category": "Chaussures",
    "url": "https://wethenew.com/products/nike-zoom-field-jaxx-travis-scott-light-chocolate?variant=55055436743039",
    "note": "Light Chocolate",
    "details": "Pointure 41",
    "image": "assets/travis-jaxx.jpg",
    "favorite": false
  },
  {
    "id": "bushi-tape-3",
    "name": "Bushi Tape 3",
    "category": "CD & vinyles",
    "url": "https://www.fnac.com/a19926895/Bu-hi-Bushi-Tape-3-CD-album",
    "note": "Bu$hi",
    "details": "CD · Édition standard",
    "image": "assets/bushi-tape-3.jpg",
    "favorite": false
  },
  {
    "id": "la-feve-24",
    "name": "24",
    "category": "CD & vinyles",
    "url": "https://www.cultura.com/p-album-2024-10623313.html",
    "note": "La Fève",
    "details": "Double vinyle · 2 LP (lien Cultura)",
    "image": "assets/la-feve-24.jpg",
    "favorite": false
  },
  {
    "id": "fujifilm-xf18-55",
    "name": "Fujifilm XF 18–55 mm",
    "category": "Photo",
    "url": "https://www.amazon.fr/Fujifilm-Objectif-18-55mm-F2-8-4-OIS/dp/B009CNVSZM",
    "note": "F2.8–4 R LM OIS · Zoom standard stabilisé",
    "details": "Monture Fujifilm X",
    "image": "assets/fujifilm-xf18-55.png",
    "favorite": false
  },
  {
    "id": "sigma-18-50",
    "name": "Sigma 18–50 mm",
    "category": "Photo",
    "url": "https://www.sigma-photo.fr/objectifs-photo/411-18-50mm-f28-dc-dn-contemporary.html",
    "note": "F2.8 DC DN | Contemporary · Zoom standard",
    "details": "Monture Fujifilm X uniquement · réf. Sigma 585975",
    "image": "assets/sigma-18-50.jpg",
    "favorite": false
  },
  {
    "id": "kc-maillot-pro-2026-rouge",
    "name": "Maillot Pro 2026 Rouge",
    "category": "Vêtement",
    "url": "https://www.karminecorp.fr/products/maillot-pro-2026-rouge",
    "note": "Karmine Corp",
    "details": "Taille M",
    "image": "assets/kc-maillot-pro-2026-rouge.jpg",
    "favorite": false
  },
  {
    "id": "kc-maillot-worlds-2026",
    "name": "Maillot Worlds 2026",
    "category": "Vêtement",
    "url": "https://www.karminecorp.fr/products/maillot-worlds-2026",
    "note": "Karmine Corp",
    "details": "Taille M",
    "image": "assets/kc-maillot-worlds-2026.jpg",
    "favorite": false
  },
  {
    "id": "vulkkano-desk",
    "name": "VULKKANO DESK",
    "category": "Objet",
    "url": "https://vulkkano.com/fr/products/vulkkano-desk",
    "note": "VULKKANO",
    "details": "Couleur à préciser : blanc ou noir",
    "image": "assets/vulkkano-desk.jpg",
    "favorite": false
  },
  {
    "id": "playseat-formula-instinct",
    "name": "Playseat Formula Instinct",
    "category": "Objet",
    "url": "https://www.amazon.es/dp/B0D6CQY3CK?smid=A1AT7YVPFBWXBL",
    "note": "F1 Edition · Cockpit de simulation automobile",
    "details": "Amazon Espagne",
    "image": "assets/playseat-formula-instinct.png",
    "favorite": false
  }
];
let ideas=structuredClone(defaults),filter='all',timer;
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function notify(message){$('#toast').textContent=message;$('#toast').classList.add('visible');clearTimeout(timer);timer=setTimeout(()=>$('#toast').classList.remove('visible'),3500)}

const sizes = [
  ['Chaussures', '41'], ['Pantalons', 'S'], ['T-shirts, pulls et maillots', 'M'], ['Manteaux', 'M']
];
const sizeSummary='MES TAILLES\n'+sizes.map(pair=>pair.join(' · ')).join('\n');
$('#sizes dl').innerHTML=sizes.map(([label,size])=>'<dt>'+label+'</dt><dd>'+size+'</dd>').join('');
$('#sizes-open').onclick=()=>$('#sizes').showModal();
$('#sizes-close').onclick=()=>$('#sizes').close();
$('#sizes').onclick=e=>{if(e.target===$('#sizes')) $('#sizes').close()};

const normalize=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('fr').trim();

const selectionKey='sapin-selection-v1:'+location.pathname.replace(/index\.html$/,'');
let picks=[];
try{
  const saved=JSON.parse(localStorage.getItem(selectionKey));
  if(Array.isArray(saved))picks=saved;
}catch{}
for(const item of ideas){
  item.highlight=item.favorite;
  item.favorite=picks.includes(item.id);
}
$('#share').onclick=async()=>{
  if(['localhost','127.0.0.1'].includes(location.hostname)||location.protocol==='file:'){
    notify('Aperçu local · Le lien sera disponible après la mise en ligne.');
    return;
  }
  const url=new URL('./',location.href).href;
  if(navigator.share){
    try{await navigator.share({title:document.title,url});return}
    catch(error){if(error.name==='AbortError')return}
  }
  try{await navigator.clipboard.writeText(url);notify('Lien de la liste copié')}
  catch{
    const input=$('#share-fallback input');
    input.value=url;$('#share-fallback').showModal();input.select();
  }
};
$('#cards').addEventListener('click',event=>{
  const button=event.target.closest('[data-favorite]');
  if(!button)return;
  const item=ideas.find(i=>i.id===button.dataset.favorite);
  item.favorite=!item.favorite;
  try{
    localStorage.setItem(selectionKey,JSON.stringify(ideas.filter(i=>i.favorite).map(i=>i.id)));
    notify(item.favorite?'Ajouté à ta sélection sur cet appareil':'Retiré de ta sélection');
  }catch{notify('Ta sélection est temporaire sur cet appareil.')}
  render();
  (document.querySelector('[data-favorite="'+CSS.escape(item.id)+'"]')||$('[data-filter="favorites"]')).focus();
});
const categories=[
 ['Spectacle','Spectacles'],['Concert','Concerts'],['Festival','Festivals'],
 ['Chaussures','Chaussures'],['Vêtement','Vêtements'],['CD & vinyles','CD & vinyles'],
 ['Photo','Photo'],['Objet','Son & simulation'],['other','Autres cadeaux']
];
const mainCategories=categories.slice(0,-1).map(([key])=>key);
const sectionFor=i=>mainCategories.includes(i.category)?i.category:'other';
function matchesCategory(i){return filter==='all'||(filter==='favorites'?i.favorite:sectionFor(i)===filter)}
$('.filters').innerHTML=[['all','Tout'],...categories].map(([key,title])=>
  '<button class="filter" data-filter="'+esc(key)+'" aria-pressed="'+(key==='all')+'">'+esc(title)+'</button>').join('');
const shops={
 'ticketmaster.fr':'Ticketmaster','zalando.fr':'Zalando','wethenew.com':'Wethenew',
 'fnac.com':'Fnac','cultura.com':'Cultura','amazon.fr':'Amazon','amazon.es':'Amazon.es',
 'sigma-photo.fr':'Sigma','karminecorp.fr':'Karmine Corp','vulkkano.com':'VULKKANO'
};
const icon=id=>'<svg aria-hidden="true" class="icon '+id+'"><use href="#i-'+id+'"/></svg>';
const picker=$('#category-picker');
picker.addEventListener('change',()=>{
  const choice=Array.from(document.querySelectorAll('.filters button')).find(btn=>btn.dataset.filter===picker.value);
  choice?.click();
});
function cardHTML(i){
  const name=esc(i.name),id=esc(i.id);
  const event=['Concert','Festival','Spectacle'].includes(i.category);
  const shop=shops[new URL(i.url).hostname.replace(/^www\./,'')]||(event?'Billetterie':'Voir le cadeau');
  const media=i.image?'<img loading="lazy" decoding="async" src="'+esc(i.image)+'" alt="'+name+'">':'<span class="placeholder">'+esc(i.name.slice(0,2))+'</span>';
  const badge=['Chaussures','Vêtement'].includes(i.category) && /^(Pointure|Taille) \w+$/i.test(i.details||'');
  return '<article class="card '+(event?'event-card':'gift-card')+'">'+
    '<div class="photo-wrap"><a href="'+esc(i.url)+'" target="_blank" rel="noopener noreferrer" aria-label="'+name+' sur '+shop+'">'+media+'</a></div>'+
    '<div class="caption"><h3>'+name+'</h3>'+
    (i.highlight?'<p class="highlight">Un de mes coups de cœur</p>':'')+
    (i.note?'<p>'+esc(i.note)+'</p>':'')+
    (i.details?'<p class="'+(badge?'size':'details')+'">'+esc(i.details)+'</p>':'')+
    '<div class="purchase"><a class="booking" href="'+esc(i.url)+'" target="_blank" rel="noopener noreferrer" aria-label="'+name+' sur '+shop+'">'+shop+icon('arrow')+'</a>'+
    '<div class="actions">'+
    ''+
    '<button class="heart" data-favorite="'+id+'" aria-label="Ma sélection · '+name+'" aria-pressed="'+!!i.favorite+'">'+icon('heart')+'</button></div></div>'+
    '</div></article>';
}
function render(){
  const q=normalize($('#search').value);
  const shown=ideas.filter(i=>matchesCategory(i)&&normalize([i.name,i.category,i.note,i.details,categories.find(c=>c[0]===sectionFor(i))[1]].join(' ')).includes(q));
  $('#total').textContent=ideas.length+(ideas.length===1?' envie':' envies');
  $('#favorite-count').textContent=ideas.filter(i=>i.favorite).length;
  $('#results').textContent=shown.length+(shown.length===1?' envie affichée':' envies affichées');
  for(const tab of document.querySelectorAll('.filters button')){
    const key=tab.dataset.filter;
    tab.hidden=key!=='all' && filter!==key && !ideas.some(i=>sectionFor(i)===key);
  }
  const choices=Array.from(document.querySelectorAll('.filters button:not([hidden])'));
  $('.tools').classList.toggle('many',choices.length>8);
  const mobileChoices=(filter==='favorites'?'<option value="favorites" disabled>'+esc($('.likes-label').textContent)+'</option>':'')+choices.map(tab=>'<option value="'+esc(tab.dataset.filter)+'">'+
    (tab.dataset.filter==='all'?'Toutes les envies':esc(tab.textContent))+'</option>').join('');
  if(picker.innerHTML!==mobileChoices)picker.innerHTML=mobileChoices;
  picker.value=filter;
  $('#empty').hidden=!!shown.length;
  $('#empty-title').textContent=q?'Aucun résultat':filter==='favorites'?'Ta sélection est vide':'Aucune envie ici';
  $('#empty-copy').textContent=q?'Essaie un autre nom ou efface ta recherche.':filter==='favorites'?'Appuie sur le cœur à côté d’une envie pour la retrouver ici.':'Choisis une autre catégorie.';

  $('#cards').innerHTML=categories.map(([key,title],index)=>{
    const entries=shown.filter(i=>sectionFor(i)===key);
    if(!entries.length)return '';
    return '<section class="wish-section" data-group="'+esc(key)+'" aria-labelledby="section-'+index+'"><h2 id="section-'+index+'">'+esc(title)+'<small>'+entries.length+(entries.length===1?' idée':' idées')+'</small></h2>'+
      '<div class="grid">'+entries.map(cardHTML).join('')+'</div></section>';
  }).join('');
}
function toggleSearch(open){
  $('#search-panel').hidden=!open;
  $('#find').setAttribute('aria-expanded',open);
  if(open)$('#search').focus();
  else{$('#search').value='';render();$('#find').focus()}
}
$('#find').onclick=()=>toggleSearch($('#search-panel').hidden);
$('#search').onkeydown=e=>{if(e.key==='Escape')toggleSearch(false)};




document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{
  const next=b.dataset.filter;
  if(next==='favorites' && filter==='favorites')return $('[data-filter="all"]').click();
  filter=next;
  document.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  render();
  if($('#envies').getBoundingClientRect().top<0)$('#envies').scrollIntoView?.();
}));
$('#search').addEventListener('input',()=>{
  render();
  if($('#envies').getBoundingClientRect().top<0)$('#envies').scrollIntoView?.();
});
$('#clear-search').onclick=()=>toggleSearch(false);
$('#reset').onclick=()=>{$('#search').value='';$('[data-filter="all"]').click()};

let theme=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';try{theme=localStorage.getItem('sapin-theme')||theme}catch{}function applyTheme(){document.body.dataset.theme=theme;$('#theme').title=theme==='dark'?'Mode clair':'Mode nuit';$('#theme').setAttribute('aria-label',$('#theme').title)}applyTheme();$('#theme').onclick=()=>{theme=theme==='dark'?'light':'dark';applyTheme();try{localStorage.setItem('sapin-theme',theme)}catch{}};

const now=new Date(),today=Date.UTC(now.getFullYear(),now.getMonth(),now.getDate());let year=now.getFullYear();if(now.getMonth()===11&&now.getDate()>25)year++;const days=Math.round((Date.UTC(year,11,25)-today)/86400000);$('#year').textContent=' '+year;$('#days').textContent=days===0?'C’est Noël !':days+(days===1?' jour':' jours');$('#countdown-copy').textContent=days===0?'Joyeuses fêtes !':'avant Noël';render();

// Keep image failures from leaving a broken icon in a gift card.
$('#cards').addEventListener('error',event=>{const img=event.target;if(img.tagName==='IMG'){const fallback=document.createElement('span');fallback.className='placeholder';fallback.setAttribute('aria-label',img.alt);fallback.textContent=img.alt.split(' ').map(word=>word[0]).slice(0,2).join('');img.replaceWith(fallback)}},true);
