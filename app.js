'use strict';

const $ = selector => document.querySelector(selector);
const app = $('#app'), sheet = $('#sheet');
const recipes = window.RECIPES;
const T=window.Trainer, byId=T.byId;
const categories = ['Классика','Рафы','Авторские латте','Не кофе','Авторский чай','Лимонады','Холодные напитки','Бамблы','Заготовки'];
const lineIcons = {
  sound:'<path d="M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14"/>',
  mute:'<path d="M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6"/>',
  moon:'<path d="M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  stats:'<path d="M4 20v-6m8 6V4m8 16V9" stroke-width="3.3"/>',
  clock:'<circle cx="12" cy="13" r="8.5"/><path d="M12 13l3-4M10 1.5h4M19 6l1.5-1.5"/>',
  layers:'<path d="m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5"/>',
  pause:'<path d="M8 5v14M16 5v14" stroke-width="4"/>',
  target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  download:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>',
  upload:'<path d="M12 15V3m-5 5 5-5 5 5M4 15v5h16v-5"/>',
  
  grid:'<rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/>',
  list:'<path d="M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1"/>',
  search:'<circle cx="10.5" cy="10.5" r="7.3"/><path d="m16 16 5 5"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>',
  arrow:'<path d="M4 12h16m-7-7 7 7-7 7"/>',
  back:'<path d="M20 12H4m7-7-7 7 7 7"/>',
  next:'<path d="m9 5 7 7-7 7"/>',
  down:'<path d="m6 9 6 6 6-6"/>',
  play:'<path stroke-width="1.5" fill="currentColor" d="M6 5c0-1.5 1.3-2.2 2.7-1.4l11 7c1.1.7 1.1 2.1 0 2.8l-11 7C7.3 21.2 6 20.5 6 19z"/>',
  check:'<path stroke-width="2.4" d="m4 12 5 5 11-11"/>',
  plus:'<path d="M5 12h14M12 5v14"/>',
  mark:'<path d="M5 5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16l-7-4.6L5 21z"/>',
  star:'<path d="M12 3l2.8 5.8 6.5 1-4.7 4.5 1.1 6.4-5.7-3-5.7 3 1.1-6.4-4.7-4.5 6.5-1z"/>',
  heart:'<path d="M20.8 5.6a5.4 5.4 0 0 0-7.6 0L12 6.8l-1.2-1.2a5.4 5.4 0 0 0-7.6 7.6L12 21l8.8-7.8a5.4 5.4 0 0 0 0-7.6Z"/>',
  retry:'<path d="M3 4v6h6M3.6 10A8.5 8.5 0 1 1 5 17"/>',
  book:'<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/>',
  filter:'<path d="M3 7h4m5 0h9M3 17h9m5 0h4"/><circle cx="9.5" cy="7" r="2.5"/><circle cx="14.5" cy="17" r="2.5"/>',
  shuffle:'<path d="M3 6h2c5 0 8 12 13 12h3m-3-3 3 3-3 3M3 18h2c2 0 3.6-1.9 5-4m4-5c1.4-2 2.2-3 4-3h3m-3-3 3 3-3 3"/>',
  infinity:'<path d="M12 12c-2-2.7-3.7-5-6-5-5.5 0-5.5 10 0 10 2.3 0 4-2.3 6-5s3.7-5 6-5c5.5 0 5.5 10 0 10-2.3 0-4-2.3-6-5Z" stroke-width="2.1"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.4"/>',
  bulb:'<path d="M9 17h6c0-4 3.5-4.5 3.5-9a6.5 6.5 0 1 0-13 0C5.5 12.5 9 13 9 17ZM10 21h4"/>',
  cup:'<path d="M3 9h14v4a7 7 0 0 1-14 0V9Zm14 1h2a3 3 0 0 1 0 6h-2M6 3v2m4-3v3m4-2v2"/>',
  raf:'<path d="M5 10h14l-2 11H7L5 10Zm1-1c-1.2-3 1.5-4.8 3-4.5 2-4.6 8-2.1 7.3 1C19 5 20 8 18 10M8 14h8"/>',
  latte:'<path d="M5 4h14l-2 17H7L5 4Zm1 5q3-2 6 0t6 0M7 15h10"/>',
  leaf:'<path d="M20 3C17 6 6 3 4 11c-2 8 6 11 11 8s6-10 5-16ZM3 21l12-12"/>',
  tea:'<path d="M6 9h12c1 2 2 7-2 11H8c-4-4-3-9-2-11ZM6 12 2 9l2 7 3 1m12-6c5-2 4 6-1 6M8 6Q12 3 16 6M12 4V2"/>',
  lemon:'<path d="M4 6C7 3 16 5 19 8c2 2 1 4 3 7-3 4-5 6-12 4-4-1-5-5-8-8zM6 9l2-1m3 1v.2"/>',
  cold:'<path d="M5 7h14l-2 14H7L5 7Zm2 5q3-1 5 0t5 0M13 10l2-7 4-1M9 15l2 1m3 1 .5-1"/>',
  orange:'<path d="M3 12h18a9 9 0 0 1-18 0ZM12 12v9m0-9-6 6m6-6 6 6M12 9Q6 9 6 3q6 0 6 6Zm0 0q0-6 6-6-1 5-6 6Z"/>',
  jar:'<path d="M6 7h12v2l1 2v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-8l1-2zM5 3h14v4H5zM5 12h14M5 17h14"/>',
  award:'<circle cx="12" cy="9" r="6.5"/><path d="m8 14-2 8 6-3 6 3-2-8M9.6 9l1.6 1.7 3.3-3.3"/>'
};
const catIcons = ['cup','raf','latte','leaf','tea','lemon','cold','orange','jar'];
function icon(name,size=20) {
  return `<svg class="ico" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${lineIcons[name]}</svg>`;
}
const esc = s => String(s).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function photo(r) {
  const n=Number(r.id.slice(1));
  return `<span class="photo sheet${Math.floor(n/12)}" aria-hidden="true"><span style="--col:${n%3};--row:${Math.floor(n%12/3)}"></span></span>`;
}
const art = name => `<span class="art" aria-hidden="true">${window.ingredientArt(name)}</span>`;
const normalize = s => s.toLowerCase().replaceAll('ё','е').replace(/[^а-яa-z0-9]+/g,' ').trim();
const itemForms = ['рецепт','рецепта','рецептов'];
function counted(n,forms=itemForms) {
  return n+' '+forms[n%100>=11&&n%100<=14?2:n%10===1?0:n%10>=2&&n%10<=4?1:2];
}

const orders=n=>counted(n,['заказ','заказа','заказов']);
const mistakes=n=>counted(n,['ошибка','ошибки','ошибок']);
const tips=n=>counted(n,['подсказка','подсказки','подсказок']);
const formatTime=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
const storageKey='barista:local:2';
const variants=T.variants(recipes);
const catalogIndex=new Map(recipes.map(r=>[r.id,normalize([r.name,r.category,...r.ingredients.map(i=>i.name)].join(' '))]));
let messageTimer,mutedStorage=false;
function notify(message){
  $('#notice').textContent=message;
  clearTimeout(messageTimer);
  messageTimer=setTimeout(()=>$('#notice').textContent='',2800);
}
function loadPrefs(){
  try{return JSON.parse(localStorage.getItem(storageKey))||{};}catch{return {};}
}
const prefs=loadPrefs();
const selected=new Set(Array.isArray(prefs.categories)?prefs.categories.filter(c=>categories.includes(c)):[]);
const favourites=new Set(Array.isArray(prefs.saved)?prefs.saved.filter(byId):[]);
const sizes=Object.fromEntries(recipes.map(r=>[r.id,Number.isInteger(prefs.sizes?.[r.id])&&r.sizes[prefs.sizes[r.id]]?prefs.sizes[r.id]:0]));
let scope=['saved','review'].includes(prefs.scope)?prefs.scope:'any',view=prefs.view==='list'?'list':'grid',query='';
let progress=prefs.progress&&typeof prefs.progress==='object'&&!Array.isArray(prefs.progress)?prefs.progress:{};
let historyLog=T.restoreHistory(prefs.history,progress).slice(-500);
let config=T.config(prefs.config),sound=!!prefs.sound,dark=prefs.dark===true;
let session=T.restoreSession(prefs.session);
let game=null,modal=null,menuScroll=0,stripScroll=0,activeTab='menu',lastFocus=null;
let timerHandle,startedAt,voice,randomDeck=[],randomKey='',lastPick='';
function persist(){
  try{
    localStorage.setItem(storageKey,JSON.stringify({progress,saved:[...favourites],categories:[...selected],
      sizes,scope,view,history:historyLog,config,sound,dark,session}));
  }catch{
    if(!mutedStorage)notify('Браузер не сохраняет прогресс. Не закрывай вкладку.');
    mutedStorage=true;
  }
}
function appearance(){
  document.documentElement.dataset.theme=dark?'dark':'light';
  $('meta[name=theme-color]').setAttribute('content',dark?'#151e1a':'#faf9f5');
}
function enableAudio(){
  if(!sound)return;
  try{voice??=new (window.AudioContext||window.webkitAudioContext)();if(voice.state==='suspended')voice.resume().catch(()=>{});}catch{}
}
function beep(kind='yes'){
  if(!sound||!voice)return;
  try{
    const tones=kind==='no'?[270,190]:kind==='finish'?[520,660,785]:[640,830];
    tones.forEach((hz,i)=>{
      const t=voice.currentTime+i*.085,o=voice.createOscillator(),v=voice.createGain();
      o.type='sine';o.frequency.value=hz;
      v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(.065,t+.012);
      v.gain.exponentialRampToValueAtTime(.0001,t+.19);o.connect(v);v.connect(voice.destination);
      o.start(t);o.stop(t+.21);
    });
  }catch{}
}
const entry=(r,i)=>progress[r.id+':'+i];
const needsWork=r=>r.sizes.some((_,i)=>entry(r,i)?.review);
const mastered=r=>r.sizes.every((_,i)=>T.trained(entry(r,i)));
const reviewSize=r=>r.sizes.findIndex((_,i)=>entry(r,i)?.review);
function sizeOf(r){
  if(scope==='review'&&needsWork(r)&&!entry(r,sizes[r.id])?.review)return reviewSize(r);
  return sizes[r.id]||0;
}
function pool(cats=selected,s=scope){
  const words=normalize(query).split(' ');
  return recipes.filter(r=>(s==='saved'?favourites.has(r.id):s==='review'?needsWork(r):true)&&
    (!cats.size||cats.has(r.category))&&words.every(w=>catalogIndex.get(r.id).includes(w)));
}
function resetFilters(){selected.clear();scope='any';query='';stripScroll=0;}
function toggleCat(set,c){
  if(c==='all')set.clear();
  else if(set.has(c))set.delete(c);
  else set.add(c);
  if(set.size===categories.length)set.clear();
}
function roundButton(id,name,title,on){
  return `<button class="tool" id="${id}" title="${title}" aria-label="${title}" ${on!==undefined?'aria-pressed="'+on+'"':''}>${icon(name,20)}</button>`;
}
function toolbarTools(){
  return roundButton('sound',sound?'sound':'mute',sound?'Выключить звук':'Включить звук',sound)+
    roundButton('theme',dark?'sun':'moon',dark?'Светлая тема':'Тёмная тема',dark);
}
function header(){
  const tab=activeTab==='stats'?'stats':scope;
  const tabs=[['any','book','Рецепты'],['saved','heart','Избранное'],['review','retry','Повторить'],['stats','stats','Прогресс']];
  return `<a class="skip" href="#content">К содержанию</a>
  <header class="top"><div class="wrap header-in">
    <button class="brand" data-reset aria-label="Бариста, все рецепты"><img alt="" width="43" height="43" src="assets/mark.svg">Бариста</button>
    <nav class="main-nav" aria-label="Разделы">${tabs.map(([id,ic,label])=>
      `<button data-tab="${id}" ${id===tab?'aria-current="page"':''}>${icon(ic,20)}${label}${id==='review'&&recipes.some(needsWork)?'<i class="dot"></i>':''}</button>`).join('')}</nav>
    <div class="tools">${toolbarTools()}</div></div></header>`;
}
function categoriesMarkup(set=selected,compact=true){
  const make=(key,label,mark,n,on)=>`<button class="category" data-cat="${key}" aria-pressed="${on}">${mark?icon(mark,compact?17:20):''}<span>${label}</span>${compact?'':`<small>${on?icon('check',16):n}</small>`}</button>`;
  return make('all',compact?'Все':'Все категории',compact?'':'grid',recipes.length,!set.size)+
    categories.map((c,i)=>make(c,c,catIcons[i],recipes.filter(r=>r.category===c).length,set.has(c))).join('');
}
const formatLimit=(cfg,items)=>cfg.limit?orders(Math.min(cfg.limit,items.length)):'Без лимита';
const orderSet=(cfg,list=pool())=>T.variants(list,progress,scope==='review',cfg.volume);
function planTitle(cfg){
  if(cfg.mode==='exam')return 'Экзамен';
  if(cfg.mode==='dose')return 'Дозировки';
  return cfg.limit?'Быстрая смена':'Свободная смена';
}
function canResume(r,size){
  return session?.current?.id===r.id && session.current.size===size;
}
function banner(list){
  const items=orderSet(config,list);
  const pending=session?.current;
  const title=pending?(session.mode==='exam'?'Экзамен на паузе':session.kind==='single'?'Заказ на паузе':'Смена на паузе'):planTitle(config);
  const position=pending&&session.total>1?`${session.done+1} из ${session.total} · `:'';
  const sub=pending?`${position}${byId(pending.id).name} · ${byId(pending.id).sizes[pending.size]} · ${T.stages[pending.stage]}`:
    !list.length?'Попробуй другой запрос или сбрось фильтры.':
    !items.length?'Измени объём или сбрось фильтры.':
    config.mode==='dose'?formatLimit(config,items)+' · Введи дозировки по памяти':
    config.mode==='exam'?formatLimit(config,items)+' · Без подсказок и вторых попыток':
    config.limit?`Собери ${orders(Math.min(config.limit,items.length))} и разбери ошибки в конце.`:'Готовь в своём темпе и закончи смену, когда захочешь.';
  return `<div class="hero-content">
    <h2>${title}</h2><p>${esc(sub)}</p>
    <div class="modes"><button class="btn butter" id="begin" ${!pending&&!items.length?'disabled':''}>${icon('play',17)}${pending?'Продолжить':config.mode==='exam'?'Начать экзамен':config.mode==='dose'?'Начать':'Начать смену'}</button>
      <button id="setup" class="btn glass" aria-label="${pending?'Управление сменой':'Настроить смену'}">${icon('filter',19)}<span>${pending?'Сменить режим':'Настроить'}</span></button>
    </div></div>`;
}
function stopClock(){
  if(startedAt!==undefined&&session)session.elapsed+=Math.max(0,Date.now()-startedAt);
  startedAt=undefined;clearInterval(timerHandle);
}
function home(restore=false){
  stopClock();game=null;activeTab='menu';
  document.body.classList.remove('playing');
  app.innerHTML=header()+`<section class="wrap collection" id="content">
    <section class="hero" id="hero" aria-label="Тренировка"></section>
    <div class="titlebar">
      <div class="titlegroup"><h1 id="list-title"></h1><span id="count" aria-live="polite"></span></div>
      <div class="finder">
        <div class="search-box">${icon('search',20)}<input type="search" id="search" autocomplete="off" spellcheck="false" value="${esc(query)}" aria-label="Поиск по названию или ингредиенту" placeholder="Название или ингредиент"><kbd id="keyhint">/</kbd><button id="erase" aria-label="Очистить поиск">${icon('close',18)}</button></div>
        <button class="icon-button mobile" id="filter" aria-label="Выбрать категории">${icon('filter',21)}<span></span></button>
      </div>
      <div class="views">
        <button class="btn secondary" id="random" title="Случайный рецепт" aria-label="Случайный рецепт">${icon('shuffle',19)}<span>Случайный</span></button>
        <div class="switch"><button data-view="grid" title="Плитка" aria-label="Плитка">${icon('grid',18)}</button><button data-view="list" title="Список" aria-label="Список">${icon('list',21)}</button></div>
      </div>
    </div>
    <div class="strip-wrap">
      <nav class="strip" id="strip" aria-label="Категории"></nav>
      <button class="edge prev" data-scroll="-1" aria-label="Предыдущие категории" hidden>${icon('next',17)}</button>
      <button class="edge" data-scroll="1" aria-label="Другие категории" hidden>${icon('next',17)}</button>
    </div>
    <div id="cards"></div></section>`;
  $('#strip').addEventListener('scroll',updateEdges,{passive:true});
  updateMenu();
  window.scrollTo(0,restore?menuScroll:0);
  if(restore&&lastFocus)$(lastFocus)?.focus({preventScroll:true});
}
function updateEdges(){
  const el=$('#strip');
  if(!el)return;
  stripScroll=el.scrollLeft;
  $('[data-scroll="-1"]').hidden=el.scrollLeft<3;
  $('[data-scroll="1"]').hidden=el.scrollLeft+el.clientWidth>=el.scrollWidth-3;
}
window.addEventListener('resize',updateEdges);
document.fonts?.ready.then(updateEdges);
function updateMenu(){
  $('#strip').innerHTML=categoriesMarkup();
  $('#strip').scrollLeft=stripScroll;updateEdges();
  $('#filter').classList.toggle('filtered',!!selected.size);
  updateCards();
}
function updateCards(){
  const list=pool();
  $('#erase').hidden=!query;$('#keyhint').hidden=!!query;
  $('#random').disabled=!list.length;
  $('#hero').hidden=!session&&((scope==='saved'&&!favourites.size)||(scope==='review'&&!recipes.some(needsWork)));
  $('#hero').innerHTML=banner(list);
  const title=scope==='saved'?'Избранное':scope==='review'?'Повторить':
    selected.size===1?[...selected][0]:selected.size?'Подборка':'Все рецепты';
  $('#list-title').textContent=query.trim()?'Результаты':title;
  $('#count').textContent=list.length;
  document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===view));
  $('#cards').className=view;
  $('#cards').innerHTML=list.length?list.map(card).join(''):emptyView();
}
function emptyView(){
  const plain=!query&&!selected.size;
  let msg='Ничего не найдено',hint='Попробуй другое название или сбрось фильтры.';
  if(plain&&scope==='saved'){msg='В избранном пока пусто';hint='Нажми на сердечко у нужного рецепта.';}
  if(plain&&scope==='review'){msg='Повторять пока нечего';hint='Здесь появятся объёмы, где были ошибки или подсказки.';}
  return `<div class="empty">${icon(scope==='saved'?'heart':scope==='review'?'retry':'search',32)}<h2>${msg}</h2><p>${hint}</p>
    <button class="btn pale" data-reset>Все рецепты</button></div>`;
}
function card(r){
  const saved=favourites.has(r.id),size=sizeOf(r),done=r.sizes.filter((_,i)=>T.trained(entry(r,i))).length;
  const paused=canResume(r,size);
  const status=paused?'На паузе':needsWork(r)?'Повторить':mastered(r)?'Освоено':done?done+' из '+r.sizes.length:'';
  const action=paused?'Продолжить':'Готовить';
  const buttons=r.sizes.map((v,i)=>{
    if(scope==='review'&&!entry(r,i)?.review)return '';
    const flag=canResume(r,i)?'На паузе':entry(r,i)?.review?'На повтор':T.trained(entry(r,i))?'Освоено':'';
    return `<button data-size="${r.id}" data-index="${i}" aria-pressed="${size===i}" title="${v}${flag?' · '+flag:''}" aria-label="${r.name}, ${v}${flag?', '+flag:''}">${v}${flag?`<i class="dot ${entry(r,i)?.review?'again':''}"></i>`:''}</button>`;
  }).join('');
  return `<article class="recipe" data-id="${r.id}">
    <button class="photo-link" data-info="${r.id}" aria-label="Техкарта — ${r.name}">${photo(r)}</button>
    <button class="favorite" aria-label="${saved?'Убрать из избранного':'В избранное'} — ${r.name}" data-fav="${r.id}" aria-pressed="${saved}">${icon('heart',19)}</button>
    ${status?`<span class="stamp ${paused?'paused':needsWork(r)?'again':''}">${icon(paused?'pause':needsWork(r)?'retry':'check',13)}${status}</span>`:''}
    <div class="description">
      <button class="read" data-info="${r.id}" title="Техкарта" aria-label="Посмотреть рецепт — ${r.name}"><strong>${r.name}</strong>${icon('book',17)}</button>
      <div class="meta">${counted(r.ingredients.length,['ингредиент','ингредиента','ингредиентов'])}</div>
    </div>
    <div class="card-actions"><div class="portions ${r.sizes.length>2?'triple':''}">${buttons}</div>
      <button class="start${paused?' paused':''}" data-start="${r.id}" title="${action}" aria-label="${action} — ${r.name}, ${r.sizes[size]}">${icon('play',16)}</button>
    </div>
  </article>`;
}

// Reading a card is free in the catalogue. In a workout the hint counts for this exact size.
function sheetHead(title){
  return `<div class="sheet-head"><h2 id="sheet-title">${title}</h2><button class="icon-button" data-close aria-label="Закрыть">${icon('close')}</button></div>`;
}
// Measure the unconstrained recipe, never the height of the scroll area.
function sizeRecipeSheet(){
  if(!sheet.open||modal?.type!=='recipe')return;
  const view=window.visualViewport;
  const natural=['.sheet-head','.recipe-content','.sheet-actions']
    .reduce((sum,selector)=>sum+sheet.querySelector(selector).getBoundingClientRect().height,0);
  sheet.style.setProperty('--recipe-height',Math.ceil(natural)+'px');
  sheet.style.setProperty('--visible-height',(view?.height||window.innerHeight)+'px');
  sheet.style.setProperty('--visible-top',(view?.offsetTop||0)+'px');
}
const recipeSizeObserver=typeof ResizeObserver==='function'?new ResizeObserver(sizeRecipeSheet):null;
function openSheet(){
  const recipe=modal.type==='recipe';
  sheet.classList.toggle('recipe-sheet',recipe);
  if(!sheet.open)sheet.showModal();
  else sheet.querySelector('[data-close]')?.focus();
  document.body.classList.add('locked');
  if(recipe){
    sizeRecipeSheet();
    recipeSizeObserver?.observe(sheet.querySelector('.recipe-content'));
    window.addEventListener('resize',sizeRecipeSheet);
    window.visualViewport?.addEventListener('resize',sizeRecipeSheet);
    window.visualViewport?.addEventListener('scroll',sizeRecipeSheet);
  }
}
function showFilters(){
  modal={type:'filters',categories:new Set(selected)};
  sheet.innerHTML=sheetHead('Категории')+`<div class="sheet-scroll"><div class="side-filters"></div></div>
    <div class="sheet-actions"><button class="btn secondary" data-clear>Сбросить</button><button class="btn primary" id="apply"></button></div>`;
  refreshFilters();openSheet();
}
function refreshFilters(){
  $('.side-filters').innerHTML=categoriesMarkup(modal.categories,false);
  $('#apply').textContent='Показать '+counted(pool(modal.categories).length);
}
function showRecipe(r,inGame=false){
  const i=inGame?game.size:sizeOf(r);
  if(inGame&&!game.done){
    game.hints++;recordReview();
  }
  modal={type:'recipe',r,size:i,inGame,compare:false};
  sheet.innerHTML=sheetHead(inGame&&!game.done?'Подсказка':'Техкарта')+`
    <div class="sheet-scroll"><div class="recipe-content">
      <div class="sheet-id">${photo(r)}<div><small>${r.category}</small><h2>${r.name}</h2></div></div>
      <div id="sheet-body"></div>
    </div></div>
    <div class="sheet-actions"><button class="btn primary" ${inGame?'data-close':'id="from-recipe"'}></button></div>`;
  updateRecipe();openSheet();
}
function updateRecipe(){
  const {r,size:i,inGame,compare}=modal;
  const table=`<table class="compare"><thead><tr><th>Состав</th>${r.sizes.map((s,k)=>`<th class="${k===i?'current':''}">${s}</th>`).join('')}</tr></thead>
    <tbody>${r.ingredients.map(x=>`<tr><th>${esc(x.name)}</th>${x.amounts.map((a,k)=>`<td class="${k===i?'current':''}">${esc(a)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  $('#sheet-body').innerHTML=`
    ${inGame||r.sizes.length===1?`<span class="portion">${r.sizes[i]}</span>`:`<div class="size-tabs">${r.sizes.map((v,j)=>`<button data-portion="${j}" aria-pressed="${i===j}">${v}</button>`).join('')}</div>`}
    <div class="subheading"><h3>Состав</h3>${!inGame&&r.sizes.length>1?`<button id="compare" aria-pressed="${compare}">${icon('layers',16)}${compare?'Один объём':'Сравнить объёмы'}</button>`:''}</div>
    ${compare?table:r.ingredients.map(item=>`<div class="hint-row">${art(item.name)}<span>${esc(item.name)}</span><b>${esc(item.amounts[i])}</b></div>`).join('')}
    ${r.note?`<div class="note">${icon('info',18)}<span>${esc(r.note)}</span></div>`:''}
  `;
  const action=canResume(r,i)?'Продолжить':'Готовить';
  sheet.querySelector('.sheet-actions button').innerHTML=inGame?(game.done?'К результату':'Вернуться к заданию'):icon('play',16)+action+(r.sizes[i]==='Партия'?'':' · '+r.sizes[i]);
}
function showSetup(){
  modal={type:'setup',cfg:{...config}};
  sheet.innerHTML=sheetHead('Настроить смену')+`<div class="sheet-scroll setup">
    <h3>Режим</h3><div class="options">
      ${Object.keys(T.modes).map((m,i)=>`<button data-mode="${m}">${icon(['cup','award','target'][i],23)}<span><b>${T.modes[m]}</b><small>${[
        'С подсказками и возможностью исправить ответ.',
        'Одна попытка. Все ошибки увидишь в конце.',
        'Вводи числа по памяти без вариантов ответа.'
      ][i]}</small></span><i>${icon('check',14)}</i></button>`).join('')}
    </div><h3>Заказов за смену</h3><div class="size-tabs">${T.limits.map(n=>`<button data-limit="${n}" aria-label="${n?orders(n):'Без лимита'}">${n||icon('infinity',22)}</button>`).join('')}</div>
    <h3>Объём</h3><div class="volumes">${['any',...T.volumes].map(v=>`<button data-volume="${v}">${v==='any'?'Любой':v}</button>`).join('')}</div>
    <p id="coverage" class="muted" aria-live="polite"></p>
    ${session?'<div class="note">Новая смена заменит незавершённую. Результаты готовых заказов сохранятся.</div>':''}
    </div><div class="sheet-actions"><button class="btn secondary" id="keep-plan">Сохранить</button><button class="btn primary" id="launch"></button></div>`;
  refreshSetup();openSheet();
}
function refreshSetup(){
  const cfg=modal.cfg,items=orderSet(cfg),n=items.length;
  for(const k of ['mode','limit','volume'])sheet.querySelectorAll('[data-'+k+']').forEach(b=>b.setAttribute('aria-pressed',String(cfg[k])===b.dataset[k]));
  const source=scope==='saved'?'Избранное':scope==='review'?'На повтор':'Меню';
  $('#coverage').textContent=n?[source,...selected,counted(n,['вариант','варианта','вариантов'])].join(' · ')+
    (cfg.limit>n?' — без повторов.':'.')+' Сначала пойдут ошибки и новые объёмы.':
    'В подборке нет такого объёма. Выбери другой.';
  $('#launch').disabled=$('#keep-plan').disabled=!n;
  $('#launch').innerHTML=icon('play',16)+(n?(cfg.limit?'Начать · '+Math.min(cfg.limit,n):'Начать смену'):'Нет заказов');
}
function showPause(){
  if(!session||game?.done)return;
  stopClock();persist();modal={type:'pause'};
  const n=session.done;
  sheet.innerHTML=sheetHead('Смена на паузе')+`<div class="sheet-scroll pause-body">
    <h3>${byId(game.id).name} · ${byId(game.id).sizes[game.size]}</h3>
    <p>${T.stages[game.stage]} · ${formatTime(Math.floor(session.elapsed/1000))}</p>
    <p>${n?'Готово '+orders(n)+'. ':''}Если уйдёшь в меню, продолжишь с того же вопроса.</p>
    <button id="finish" class="text-action">${n?'Завершить и посмотреть итог':'Отменить тренировку'}</button></div>
    <div class="sheet-actions"><button id="leave" class="btn secondary">В меню</button><button class="btn primary" data-close>${icon('play',16)}Продолжить</button></div>`;
  openSheet();
}
function confirmNew(fn){
  if(!session||!session.current||game)return fn();
  modal={type:'replace',fn};
  sheet.innerHTML=sheetHead('Начать заново?')+`<div class="sheet-scroll pause-body"><p>На паузе «${byId(session.current.id).name}», ${byId(session.current.id).sizes[session.current.size]}. Если начать новую тренировку, этот заказ придётся собрать заново.</p></div>
    <div class="sheet-actions"><button class="btn secondary" data-close>Отмена</button><button class="btn primary" id="replace">Начать заново</button></div>`;
  openSheet();
}
function closeSheet(){
  recipeSizeObserver?.disconnect();
  window.removeEventListener('resize',sizeRecipeSheet);
  window.visualViewport?.removeEventListener('resize',sizeRecipeSheet);
  window.visualViewport?.removeEventListener('scroll',sizeRecipeSheet);
  if(sheet.open)sheet.close();
  document.body.classList.remove('locked');
  modal=null;
}
sheet.addEventListener('cancel',e=>{e.preventDefault();dismiss();});
function dismiss(){
  const paused=modal?.type==='pause';closeSheet();if(paused)startClock();
}
sheet.addEventListener('click',e=>{
  const b=e.target.closest('button');
  if(!b){
    if(e.target===sheet){
      const rect=sheet.getBoundingClientRect();
      if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)dismiss();
    }
    return;
  }
  if(b.disabled||!modal)return;
  const d=b.dataset;
  if('close' in d)return dismiss();
  if(b.id==='replace'){const fn=modal.fn;closeSheet();return fn();}
  if(modal.type==='filters'){
    if('cat' in d)toggleCat(modal.categories,d.cat);
    if('clear' in d)modal.categories.clear();
    if(b.id==='apply'){
      selected.clear();modal.categories.forEach(c=>selected.add(c));
      persist();closeSheet();updateMenu();
      $('#strip [aria-pressed="true"]')?.scrollIntoView({block:'nearest',inline:'nearest'});
      return;
    }
    refreshFilters();
  }else if(modal.type==='recipe'){
    if('portion' in d||b.id==='compare'){
      const selector=b.id===''?'[data-portion="'+d.portion+'"]':'#compare';
      if(b.id==='compare')modal.compare=!modal.compare;else modal.size=Number(d.portion);
      updateRecipe();sizeRecipeSheet();sheet.querySelector(selector)?.focus({preventScroll:true});
    }
    if(b.id==='from-recipe'){
      const {r,size}=modal;closeSheet();
      openOrder(r,size);
    }
  }else if(modal.type==='setup'){
    if(b.id==='launch'||b.id==='keep-plan'){
      config={...modal.cfg};closeSheet();persist();
      if(b.id==='launch')beginShift();else updateCards();
      return;
    }
    for(const k of ['mode','limit','volume'])if(k in d)modal.cfg[k]=k==='limit'?Number(d[k]):d[k];
    refreshSetup();
  }else if(modal.type==='pause'){
    if(b.id==='leave'){closeSheet();exitTest();}
    if(b.id==='finish'){closeSheet();if(session.done)finishShift();else{session=null;home(true);persist();}}
  }else if(b.id==='import-now'){
    const data=modal.data;closeSheet();restoreData(data);
  }
});

function rememberMenu(){
  if(!game&&activeTab==='menu'){menuScroll=window.scrollY;stripScroll=$('#strip').scrollLeft;}
}
function nowElapsed(){
  return Math.floor(((session?.elapsed||0)+(startedAt===undefined?0:Math.max(0,Date.now()-startedAt)))/1000);
}
function startClock(){
  if(!session||!game||game.done||document.hidden||modal?.type==='pause')return;
  if(startedAt===undefined)startedAt=Date.now();
  const draw=()=>{const node=$('#elapsed');if(node)node.textContent=formatTime(nowElapsed());};
  clearInterval(timerHandle);timerHandle=setInterval(draw,1000);draw();
}
function checkpoint(){
  if(!session||!game||game.done)return;
  pendingDose?.();
  if(session)sizes[session.current.id]=session.current.size;
  stopClock();persist();
}
document.addEventListener('visibilitychange',()=>document.hidden?checkpoint():startClock());
window.addEventListener('pagehide',checkpoint);
window.addEventListener('pageshow',()=>{if(game&&!game.done)startClock();});
let lastSession=null,pendingDose=null;
function launch(items,mode,limit,kind='shift',review=false){
  if(!items.length)return notify('В подборке нет заказов');
  rememberMenu();stopClock();enableAudio();
  publishResults(session);
  const queue=T.queue(items,progress,limit);
  session={version:2,kind,mode,items,queue,review,total:limit?queue.length:0,done:0,
    clean:0,errors:0,hints:0,round:1,elapsed:0,results:[],retry:[]};
  lastSession=null;nextDrink();
}
function beginShift(){
  const list=pool(),items=orderSet(config,list);
  if(!items.length)return showSetup();
  launch(items,config.mode,config.limit,'shift',scope==='review');
}
function startManual(r,size){launch([{id:r.id,size}],'learn',1,'single');}
function openOrder(r,size){
  if(canResume(r,size))return resume();
  confirmNew(()=>{sizes[r.id]=size;startManual(r,size);});
}
function randomDrink(){
  const list=pool();
  if(!list.length)return home(true);
  const key=scope+':'+list.map(r=>r.id).join('-');
  if(key!==randomKey){randomKey=key;randomDeck=[];}
  if(!randomDeck.length){
    randomDeck=T.shuffle(list);
    if(randomDeck.length>1&&randomDeck.at(-1).id===lastPick)randomDeck.unshift(randomDeck.pop());
  }
  const r=randomDeck.pop();lastPick=r.id;
  const pick=T.queue(T.variants([r],progress,scope==='review'),progress,1)[0];
  startManual(r,pick.size);
}
function resume(){
  rememberMenu();enableAudio();game=session.current;
  if(game.stage===1&&game.cursor===game.sequence.length)return complete();
  startClock();renderGame();
}
function nextDrink(){
  const item=session.queue.shift();
  game=T.createOrder(item,session.mode);
  session.current=game;
  persist();startClock();renderGame();
}
function recordReview(){
  const key=T.key(game),old=progress[key]||{};
  progress[key]={...old,review:true,reviewType:game.mode==='dose'&&(!old.review||old.reviewType==='dose')?'dose':'full'};
  persist();
}
// Keep exam results with the paused attempt until the user finishes or replaces it.
function publishResults(s){
  if(!s?.deferred)return;
  Object.assign(progress,s.deferred.records);
  historyLog=historyLog.concat(s.results.slice(-s.deferred.count)).slice(-500);
  delete s.deferred;
}
function complete(){
  const s=session,g=game,key=T.key(g),record=T.toResult(g);
  s.done++;if(record.clean)s.clean++;
  s.errors+=g.misses.length;s.hints+=g.hints;
  if(s.mode==='exam'){
    const batch=s.deferred??={records:{},count:0};
    batch.records[key]=T.updateRecord(batch.records[key]??progress[key],g,record.at);
    batch.count++;
  }else{
    progress[key]=T.updateRecord(progress[key],g,record.at);
    historyLog.push(record);if(historyLog.length>500)historyLog.shift();
  }
  s.results.push(record);if(s.results.length>(s.mode==='exam'?500:100))s.results.shift();
  s.retry=s.retry.filter(item=>T.key(item)!==key);
  if(!record.clean)s.retry.push({id:g.id,size:g.size});
  if(!s.total&&!s.queue.length){
    const current=s.deferred?{...progress,...s.deferred.records}:progress;
    const pool=s.items.filter(item=>!s.review||current[T.key(item)]?.review);
    if(pool.length){
      s.round++;
      s.queue=T.queue(pool,current,0,g);
    }
  }
  if(!s.queue.length)return finishShift();
  if(s.mode!=='exam'){
    beep(record.clean?'finish':'yes');
    notify(byId(g.id).name+(record.clean?' · Без ошибок':' · На повтор'));
  }
  nextDrink();
}
function finishShift(){
  stopClock();publishResults(session);lastSession=session;session=null;
  game={...game,done:true};
  if(scope==='review'&&!recipes.some(needsWork))resetFilters();
  persist();beep('finish');
  if(lastSession.kind==='single')renderGame();
  else renderSummary();
}
function startDoses(){
  game.stage=1;game.cursor=0;game.bad=[];game.feedback='';
  persist();renderGame();
}
function advanceQuestion(){
  const g=game;
  g.cursor++;g.bad=[];g.feedback='';g.value='';g.waiting=false;
  if(g.cursor===g.sequence.length)return complete();
  persist();renderExercise();
  const q=$('.question');
  if(q.getBoundingClientRect().top<65)window.scrollTo(0,0);
}
function renderGame(){
  const g=game,r=byId(g.id),s=session||lastSession,exam=g.mode==='exam';
  const stages=g.mode==='dose'?[1]:[0,1];
  const count=s.total?'Заказ '+(s.done+1)+' из '+s.total:'Круг '+s.round+' · Заказ '+(s.done+1);
  const label=s.kind==='single'?'Рецепт':count;
  activeTab='play';document.body.classList.add('playing');
  app.innerHTML=`<section class="session">
    <div class="game-nav">
      <button id="back" class="secondary" title="Выйти в меню">${icon('back',19)}Назад</button>
      ${g.done?'':`<span>${label}<i></i>${icon('clock',16)}<time id="elapsed">${formatTime(nowElapsed())}</time></span>`}
      <div class="test-tools">
        ${exam&&!g.done?'<b class="exam-label">Экзамен</b>':`<button id="hint" aria-label="${g.done?'Техкарта':'Подсказка'}">${icon(g.done?'book':'bulb',19)}<span>${g.done?'Техкарта':'Подсказка'}</span></button>`}
        ${g.done?'':roundButton('pause','pause','Пауза')}
      </div>
    </div>
    <div class="desk">
      <section class="drink">
        ${photo(r)}
        <div class="identity"><small>${r.category}</small><h1>${r.name}</h1>
          <div class="portion">${r.sizes[g.size]}</div>
        </div>
        ${s.kind==='single'?'':`<div class="series-line">${icon(!s.total?'infinity':'layers',20)}<span>Готово <b>${s.done}${s.total?' / '+s.total:''}</b></span>${exam?'':`<span>Без подсказок и ошибок <b>${s.clean}</b></span>`}</div>`}
      </section>
      <div class="work">
        ${g.done?resultView():`
          <ol class="stages">${stages.map((i,k)=>`<li class="${g.stage===i?'now':g.stage>i?'passed':''}" ${g.stage===i?'aria-current="step"':''}><span>${g.stage>i?icon('check',13):k+1}</span>${T.stages[i]}</li>`).join('')}</ol>
          <div id="exercise"></div>`}
      </div>
    </div>
  </section>`;
  if(!g.done)renderExercise();else $('#back').focus({preventScroll:true});
  window.scrollTo(0,0);
}
function renderExercise(){
  const g=game;
  $('#exercise').innerHTML=g.stage===0?ingredientStage():doseStage();
  const h=$('.question h2');
  h.tabIndex=-1;h.focus({preventScroll:true});
}
function ingredientStage(){
  const g=game,r=byId(g.id),n=r.ingredients.length;
  return `<div class="question"><h2>Что входит в рецепт?</h2><b id="selected-count" aria-live="polite">${g.selected.length} / ${n}</b></div>
    <div class="tiles ${g.ingredients.length===10?'ten':''}">${g.ingredients.map((name,i)=>`
      <button class="ingredient ${g.bad.includes(name)?'wrong':''}" data-ingredient="${i}" aria-pressed="${g.selected.includes(name)}">
        ${art(name)}<span class="label">${esc(name)}</span><span class="indicator">${icon(g.bad.includes(name)?'close':'check',13)}</span>
      </button>`).join('')}</div>
    <div class="confirm">
      <div class="feedback" role="status">${esc(g.feedback)}</div>
      <button class="btn primary" id="check" ${g.selected.length!==n||g.bad.length?'disabled':''}>${g.mode==='exam'?'Ответить':'Проверить'} ${icon('arrow',18)}</button>
    </div>`;
}
function stageTrack(count,i){
  return `<div class="track" aria-hidden="true">${Array.from({length:count},(_,k)=>`<i class="${k<i?'complete':k===i?'current':''}"></i>`).join('')}</div>`;
}
function doseStage(){
  const g=game,i=g.cursor,r=byId(g.id),k=g.sequence[i],item=r.ingredients[k],n=g.sequence.length;
  const number=g.mode==='dose'?T.numeric(item.amounts[g.size]):null;
  const manual=number?`<form id="amount-form" class="manual" novalidate>
    <label><input id="amount" maxlength="10" type="text" inputmode="decimal" autocomplete="off" placeholder="0" value="${esc(g.value)}" aria-label="Количество, ${number.unit}" ${g.waiting?'readonly':''}><span>${number.unit}</span></label>
    <button class="btn primary" type="submit">${g.waiting?'Дальше':'Проверить'} ${icon('arrow',17)}</button></form>`:'';
  return `<div class="question"><h2>Сколько добавить?</h2><b>${i+1} / ${n}</b></div>
    ${stageTrack(n,i)}
    <div class="dosing">${art(item.name)}<h3>${esc(item.name)}</h3></div>
    ${manual||`<div class="answers ${g.amounts[k].some(v=>v.length>10)?'long':''}">${g.amounts[k].map((a,j)=>`<button class="answer ${g.bad.includes(j)?'wrong':''}" data-dose="${j}" ${g.bad.includes(j)?'disabled':''}>${esc(a)}</button>`).join('')}</div>`}
    <div class="feedback ${g.waiting&&g.feedback==='Верно'?'positive':''}" role="status">${esc(g.feedback)}</div>
    ${i&&g.mode!=='exam'?`<div class="answered">${g.answered.map((a,j)=>`<span>${icon('check',14)}${esc(r.ingredients[g.sequence[j]].name)} <b>${esc(a)}</b></span>`).join('')}</div>`:''}`;
}
function chooseItem(b,k){
  const g=game,name=g.ingredients[k],n=byId(g.id).ingredients.length;
  if(g.selected.includes(name))g.selected=g.selected.filter(x=>x!==name);
  else if(g.selected.length===n){
    $('.feedback').textContent='Сначала убери один ингредиент.';return;
  }else g.selected.push(name);
  g.bad=g.bad.filter(x=>x!==name);
  b.classList.remove('wrong');
  b.querySelector('.indicator').innerHTML=icon('check',13);
  b.setAttribute('aria-pressed',g.selected.includes(name));
  $('#selected-count').textContent=g.selected.length+' / '+n;
  $('#check').disabled=g.selected.length!==n||!!g.bad.length;
  g.feedback='';$('.feedback').textContent='';
  persist();
}
function checkIngredients(){
  const g=game;
  if(g.selected.length!==byId(g.id).ingredients.length)return;
  const right=T.composition(g);
  if(g.mode==='exam')return startDoses();
  beep(right?'yes':'no');
  if(right)return startDoses();
  recordReview();$('#check').disabled=true;$('.feedback').textContent=g.feedback;
  document.querySelectorAll('[data-ingredient]').forEach(el=>{
    if(g.bad.includes(g.ingredients[+el.dataset.ingredient])){
      el.classList.add('wrong');
      el.querySelector('.indicator').innerHTML=icon('close',14);
    }
  });
}
function answer(b){
  const g=game,index=Number(b.dataset.dose);
  const value=g.amounts[g.sequence[g.cursor]][index];
  const right=T.dose(g,value);
  if(g.mode==='exam')return advanceQuestion();
  beep(right?'yes':'no');
  if(!right){
    b.disabled=true;b.classList.add('wrong');g.bad.push(index);
    recordReview();$('.feedback').textContent=g.feedback;return;
  }
  b.classList.add('right');
  $('.feedback').textContent='';
  // A quick exit during the success animation must still save the answer.
  function commit(){
    if(pendingDose!==commit)return;
    pendingDose=null;
    g.answered.push(value);
    advanceQuestion();
  }
  pendingDose=commit;
  setTimeout(commit,235);
}
function manualAnswer(){
  const g=game;
  if(g.waiting){
    g.answered.push(byId(g.id).ingredients[g.sequence[g.cursor]].amounts[g.size]);
    advanceQuestion();
    $('#amount')?.focus();
    return;
  }
  const value=$('#amount').value.trim();
  if(!/^(?:\d+(?:[.,]\d+)?|[.,]\d+)$/.test(value)){
    $('.feedback').textContent='Введи число, например 0,5';$('#amount').focus();return;
  }
  const right=T.dose(g,value);g.waiting=true;g.value=value;
  if(right)g.feedback='Верно';else recordReview();
  beep(right?'yes':'no');persist();renderExercise();
  $('#amount-form button').focus({preventScroll:true});
}
function exitTest(){
  pendingDose?.();
  if(session)sizes[session.current.id]=session.current.size;
  home(true);
  persist();
}
function gameClick(b){
  if(b.id==='back'||b.id==='go-menu')return exitTest();
  if(pendingDose)return;
  if(b.id==='pause')return showPause();
  if(b.id==='hint'&&game.mode!=='exam')return showRecipe(byId(game.id),true);
  if(b.id==='repeat')return startManual(byId(game.id),game.size);
  if(b.id==='next')return randomDrink();
  if(b.id==='again-shift')return launch(lastSession.items,lastSession.mode,lastSession.total,lastSession.kind,lastSession.review);
  if(b.id==='fix')return launch(lastSession.retry,'learn',lastSession.retry.length,'retry',true);
  if(game.done)return;
  if('ingredient' in b.dataset)return chooseItem(b,Number(b.dataset.ingredient));
  if(b.id==='check')return checkIngredients();
  if('dose' in b.dataset)return answer(b);
}
function breakdown(record){
  return `<div class="breakdown">${record.misses.map(m=>`<div><b>${esc(m.label)}</b>
    <p class="miss">${icon('close',15)}${esc(m.actual)}</p>
    <p class="correct">${icon('check',15)}${esc(m.expected)}</p></div>`).join('')}
    ${record.hints?`<div>${tips(record.hints)} · Повтори без техкарты.</div>`:''}</div>`;
}
function resultView(){
  const g=game,r=byId(g.id),clean=T.isClean(g),more=pool().length>0;
  return `<div class="result">
    <div class="seal">${icon(clean?'award':'check',36)}</div>
    <h2>${clean?'Без ошибок':'Заказ готов'}</h2>
    <p>${mistakes(g.misses.length)} · ${tips(g.hints)} · ${formatTime(Math.floor(lastSession.elapsed/1000))}</p>
    ${clean?`<p>${mastered(r)?'Все объёмы освоены.':'Освоенный объём — '+r.sizes[g.size]+'.'}</p>`:`<p>Этот объём добавлен в «Повторить».</p>${breakdown(g)}`}
    <div class="result-btns">
      <button class="btn ${clean?'primary':'secondary'}" id="${more?'next':'go-menu'}">${more?icon('shuffle',19)+'Случайный рецепт':'К рецептам'}</button>
      <button class="btn ${clean?'secondary':'primary'}" id="repeat">${icon('retry',18)}Ещё раз</button>
    </div>
  </div>`;
}
function historyRow(record,expand=false){
  const r=byId(record.id);
  return `<details class="history" ${expand?'open':''}><summary>
    ${photo(r)}<span><b>${r.name}</b><small>${r.sizes[record.size]} · ${T.modes[record.mode]}</small></span>
    <strong class="${record.clean?'correct':'miss'}">${record.clean?icon('check',18):record.misses.length?mistakes(record.misses.length):tips(record.hints)}</strong>${icon('down',17)}</summary>
    ${record.clean?'<p class="muted">Без ошибок и подсказок.</p>':breakdown(record)}
    <button class="text-action" data-practice="${record.id}" data-size-index="${record.size}">${icon('play',14)}Пройти этот заказ</button>
  </details>`;
}
function renderSummary(){
  activeTab='summary';
  const s=lastSession;
  const sorted=s.results.slice(-100).reverse().sort((a,b)=>Number(a.clean)-Number(b.clean));
  app.innerHTML=`<section class="wrap summary" id="content">
    <button class="backlink" id="go-menu">${icon('back',18)}Назад</button>
    <div class="summary-box">
      <div class="seal">${icon('award',36)}</div>
      <h1>${s.mode==='exam'?'Итоги экзамена':'Смена завершена'}</h1>
      <p>Без ошибок и подсказок — ${s.clean} из ${s.done}</p>
      <div class="score"><b>${mistakes(s.errors)}</b><b>${tips(s.hints)}</b><b>${icon('clock',17)}${formatTime(Math.floor(s.elapsed/1000))}</b></div>
      <div class="result-btns">
        ${s.retry.length?`<button class="btn primary" id="fix">${icon('retry',18)}Разобрать ошибки · ${s.retry.length}</button>`:''}
        <button class="btn ${s.retry.length?'secondary':'primary'}" id="again-shift">${icon('shuffle',18)}Ещё смена</button>
      </div>
    </div>
    <h2>${s.done>100?'Последние 100 заказов':'Разбор заказов'}</h2>
    ${sorted.map((x,i)=>historyRow(x,!x.clean&&i===0)).join('')}
  </section>`;
  window.scrollTo(0,0);
}
function progressView(){
  activeTab='stats';
  const done=variants.filter(item=>T.trained(progress[T.key(item)])).length;
  const reviews=T.variants(recipes,progress,true);
  const pct=Math.round(done/variants.length*100);
  const clean=historyLog.filter(x=>x.clean).length;
  const accuracy=historyLog.length?Math.round(clean/historyLog.length*100)+'%':'—';
  const errors=T.stages.map((stage,k)=>({stage,n:historyLog.reduce((n,h)=>n+h.misses.filter(x=>x.stage===k).length,0)}));
  const last=historyLog.at(-1);
  app.innerHTML=header()+`<section class="wrap stats collection" id="content">
    <h1>Мой прогресс</h1>
    ${session?.mode==='exam'?`<aside class="exam-notice">${icon('pause',17)}
      <span>Экзамен на паузе. Результаты появятся после завершения.</span>
      <button class="text-action" id="resume-exam">Продолжить ${icon('arrow',17)}</button>
    </aside>`:''}
    <div class="stats-layout"><div class="stats-left">
      <section class="overall"><div class="ring" style="--value:${pct}%"><b>${pct}%</b></div>
        <div><h2>${done} из ${variants.length} вариантов</h2><p>Полностью освоено ${recipes.filter(mastered).length} из ${recipes.length} рецептов</p></div>
        <button class="btn butter" id="review-all" ${!reviews.length?'disabled':''}>${icon('retry',17)}Повторить · ${reviews.length}</button></section>
      <p class="muted">Каждый объём засчитывается отдельно после полного заказа без ошибок и подсказок. Режим «Дозировки» проверяет только числа.</p>
      <h2>Категории</h2>
      <div class="category-stats">${categories.map((c,i)=>{
        const items=T.variants(recipes.filter(r=>r.category===c)),n=items.filter(item=>T.trained(progress[T.key(item)])).length;
        return `<button data-study="${c}">${icon(catIcons[i])}<span>${c}</span><progress value="${n}" max="${items.length}" aria-label="${c}"></progress><b>${n} / ${items.length}</b>${icon('next',15)}</button>`;
      }).join('')}</div></div>
      <div class="stats-right">
        <section class="metrics"><h2>Точность</h2><strong>${accuracy}</strong>
          <p class="muted">${historyLog.length?'Без ошибок и подсказок — '+clean+' из '+historyLog.length+'.':'Пройди первый заказ, чтобы увидеть результат.'}</p>
          ${errors.map(({stage,n})=>`<div><span>${stage}</span><b>${mistakes(n)}</b></div>`).join('')}
          ${historyLog.length>=500?'<small>По последним 500 заказам.</small>':''}
        </section>
        <h2>Последние заказы</h2>
        ${last?historyLog.slice(-8).reverse().map(x=>historyRow(x)).join(''):`<div class="no-history">${icon('cup',32)}<p>Здесь появятся заказы и разбор ошибок.</p><button class="btn pale" data-reset>К рецептам</button></div>`}
      </div></div>
    <div class="backup"><div><h3>Перенос прогресса</h3><p class="muted">Прогресс хранится в этом браузере. Скачай копию для другого устройства.</p></div>
      <button class="btn secondary" id="backup">${icon('download',18)}Скачать</button>
      <button class="btn secondary" id="upload">${icon('upload',18)}Загрузить</button>
      <input id="restore" type="file" accept="application/json,.json" hidden></div>
    </section>`;
  window.scrollTo(0,0);
}

function backup(){
  const data={kind:'barista-progress',version:1,progress,history:historyLog,saved:[...favourites]};
  const a=document.createElement('a');
  const url=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}));
  a.href=url;a.download='barista-progress.json';document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),6000);
}
function validateBackup(data){
  if(data?.kind!=='barista-progress'||data.version!==1||!data.progress||typeof data.progress!=='object'||
    !Array.isArray(data.history)||Array.isArray(data.progress)||!Array.isArray(data.saved)||
    !data.saved.every(id=>byId(id))||data.history.length>500)throw Error();
  const count=n=>Number.isSafeInteger(n)&&n>=0;
  const text=s=>typeof s==='string'&&s.length<=600;
  for(const [k,p] of Object.entries(data.progress)){
    if(!variants.some(item=>T.key(item)===k)||!p||typeof p.review!=='boolean'||
      typeof (p.clean??false)!=='boolean'||![p.drills,p.attempts,p.last].every(n=>n===undefined||count(n)))throw Error();
  }
  for(const h of data.history){
    if(!T.valid(h)||!Object.hasOwn(T.modes,h.mode)||typeof h.clean!=='boolean'||!count(h.hints)||
       !count(h.at)||!Array.isArray(h.misses)||!h.misses.every(m=>[0,1,2].includes(m.stage)&&[m.label,m.actual,m.expected].every(text)))throw Error();
  }
  return data;
}
async function importFile(file){
  if(!file)return;
  try{
    if(file.size>5000000)throw Error();
    const data=validateBackup(JSON.parse(await file.text()));
    modal={type:'import',data};
    sheet.innerHTML=sheetHead('Загрузить прогресс?')+`<div class="sheet-scroll pause-body">
      <p>В копии ${orders(data.history.length)} и ${counted(data.saved.length)} в избранном. Копия заменит текущие результаты и избранное. Незавершённая смена сбросится.</p></div>
      <div class="sheet-actions"><button class="btn secondary" data-close>Отмена</button><button class="btn primary" id="import-now">Загрузить</button></div>`;
    openSheet();
  }catch{notify('Не удалось прочитать файл. Выбери копию прогресса в формате JSON.');}
}
function restoreData(data){
  session=null;progress=data.progress;historyLog=T.restoreHistory(data.history,progress);
  favourites.clear();data.saved.forEach(id=>favourites.add(id));
  resetFilters();persist();progressView();if(!mutedStorage)notify('Прогресс загружен');
}
function setTab(tab){
  rememberMenu();resetFilters();
  if(tab==='stats')return progressView();
  scope=tab;persist();home();
}
app.addEventListener('input',e=>{
  if(e.target.id==='search'){query=e.target.value;updateCards();}
  if(e.target.id==='amount'){game.value=e.target.value;persist();}
});
app.addEventListener('change',e=>{
  if(e.target.id==='restore'){const file=e.target.files[0];e.target.value='';importFile(file);}
});
app.addEventListener('submit',e=>{
  if(e.target.id==='amount-form'){e.preventDefault();if(!pendingDose)manualAnswer();}
});
app.addEventListener('click',e=>{
  const b=e.target.closest('button');
  if(!b||b.disabled)return;
  const d=b.dataset;
  enableAudio();
  if('practice' in d)return openOrder(byId(d.practice),+d.sizeIndex);
  if(game)return gameClick(b);
  if(b.id==='theme'||b.id==='sound'){
    if(b.id==='theme'){dark=!dark;appearance();}
    else{sound=!sound;enableAudio();beep();}
    $('.tools').innerHTML=toolbarTools();persist();
    $('#'+b.id)?.focus({preventScroll:true});return;
  }
  if('reset' in d)return setTab('any');
  if('tab' in d)return setTab(d.tab);
  if('study' in d){resetFilters();selected.add(d.study);persist();return home();}
  if(b.id==='backup')return backup();
  if(b.id==='upload')return $('#restore').click();
  if(b.id==='resume-exam')return resume();
  if(b.id==='review-all'){
    return confirmNew(()=>{
      const items=T.variants(recipes,progress,true);
      resetFilters();scope='review';menuScroll=0;
      launch(items,'learn',items.length,'retry',true);
    });
  }
  if('scroll' in d){const s=$('#strip');s.scrollBy({left:Number(d.scroll)*s.clientWidth*.7,behavior:'smooth'});return;}
  if('cat' in d){
    toggleCat(selected,d.cat);stripScroll=$('#strip').scrollLeft;
    persist();updateMenu();
    const current=$('#strip [data-cat="'+d.cat+'"]');
    current?.focus({preventScroll:true});current?.scrollIntoView({inline:'nearest',block:'nearest'});return;
  }
  if('view' in d){view=d.view;persist();return updateCards();}
  if('fav' in d){
    const id=d.fav;
    if(favourites.has(id))favourites.delete(id);else favourites.add(id);
    persist();updateCards();$('[data-fav="'+id+'"]')?.focus({preventScroll:true});return;
  }
  if('size' in d){
    const r=byId(d.size);sizes[d.size]=+d.index;persist();
    b.closest('.recipe').outerHTML=card(r);
    $('[data-size="'+r.id+'"][data-index="'+d.index+'"]')?.focus({preventScroll:true});return;
  }
  if(b.id==='filter')return showFilters();
  if(b.id==='erase'){query='';$('#search').value='';updateCards();$('#search').focus();return;}
  if('info' in d){lastFocus='[data-info="'+d.info+'"]';return showRecipe(byId(d.info));}
  if('start' in d){
    const r=byId(d.start);lastFocus='[data-start="'+d.start+'"]';
    return openOrder(r,sizeOf(r));
  }
  if(b.id==='random'){lastFocus='#random';return confirmNew(randomDrink);}
  if(b.id==='setup'){lastFocus='#setup';return showSetup();}
  if(b.id==='begin'){lastFocus='#begin';return session?resume():beginShift();}
});
document.addEventListener('keydown',e=>{
  if(sheet.open||e.metaKey||e.ctrlKey||e.altKey||e.repeat)return;
  const editing=e.target.matches('input,textarea');
  if(e.key==='Escape'&&game){
    e.preventDefault();exitTest();
  }else if(e.key==='/'&&!editing&&$('#search')){
    e.preventDefault();$('#search').focus();
  }else if(game&&!game.done&&!editing&&!pendingDose){
    if(e.key==='Enter'&&e.target.tagName!=='BUTTON'){
      e.preventDefault();$('#check, #amount-form button')?.click();
    }else if(/^[0-9]$/.test(e.key)){
      const nodes=document.querySelectorAll('[data-ingredient],[data-dose]');
      const option=nodes[(Number(e.key)||10)-1];if(option){e.preventDefault();option.click();}
    }
  }
});
appearance();
home();
