/* All training decisions live here. One order is always one exact recipe and size. */
window.Trainer = (() => {
  'use strict';
  const all = window.RECIPES;
  const lookup = new Map(all.map(r => [r.id,r]));
  const byId = id => lookup.get(id);
  const key = ({id,size}) => id + ':' + size;
  const modes = {learn:'Тренировка', exam:'Экзамен', dose:'Дозировки'};
  const stages = ['Состав','Дозировки'];
  const limits = [5,10,15,0];
  const volumes = [...new Set(all.flatMap(r=>r.sizes))].sort((a,b)=>(parseInt(a)||999)-(parseInt(b)||999));
  const defaults = {mode:'learn',limit:5,volume:'any'};
  function config(value) {
    return {
      mode:Object.hasOwn(modes,value?.mode) ? value.mode : defaults.mode,
      limit:limits.includes(value?.limit) ? value.limit : defaults.limit,
      volume:volumes.includes(value?.volume) ? value.volume : defaults.volume
    };
  }
  function shuffle(items) {
    const a=[...items];
    for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]];}
    return a;
  }
  function variants(recipes,progress={},review=false,volume='any'){
    return recipes.flatMap(r=>r.sizes.map((v,size)=>({id:r.id,size})).filter(item=>
      (volume==='any'||r.sizes[item.size]===volume)&&(!review||progress[key(item)]?.review)));
  }
  const trained = record => !!record?.clean && !record.review;
  function queue(items,progress,limit=0,previous=null){
    // Shuffle ties, then favour missed portions and unseen sizes. Space out repeats.
    const rank = item => {
      const p=progress[key(item)];
      return p?.review?0:trained(p)?2:1;
    };
    const bag=shuffle(items).sort((a,b)=>rank(a)-rank(b)||
      (progress[key(a)]?.last||0)-(progress[key(b)]?.last||0));
    const result=[], seen=new Set();
    while(bag.length&&(!limit||result.length<limit)){
      const last=result.at(-1)||previous;
      let i=bag.findIndex(item=>!seen.has(item.id)&&item.id!==last?.id);
      if(i<0){seen.clear();i=bag.findIndex(item=>item.id!==last?.id);}
      if(i<0)i=bag.findIndex(item=>item.size!==last?.size);
      const [pick]=bag.splice(Math.max(i,0),1);
      seen.add(pick.id);result.push(pick);
    }
    return result;
  }
  function numeric(amount){
    const m=/^(\d+(?:[.,]\d+)?) (.*)$/.exec(amount);
    if(!m)return null;
    return {number:Number(m[1].replace(',','.')),unit:m[2].startsWith('шот')?'шот(а)':m[2]};
  }
  function createOrder(item,mode){
    const {id,size}=item,r=byId(id);
    const drills=mode==='dose';
    const sequence=r.ingredients.map((_,i)=>i).filter(i=>!drills||numeric(r.ingredients[i].amounts[size]));
    return {
      id,size,mode,stage:drills?1:0,cursor:0,ingredients:window.choices.ingredients(r),
      amounts:r.ingredients.map(ingredient=>window.choices.amounts(ingredient,size)),
      sequence:drills?shuffle(sequence):sequence,selected:[],answered:[],
      bad:[],misses:[],hints:0,feedback:'',value:'',done:false
    };
  }
  const isClean=g=>!g.misses.length&&!g.hints;
  function miss(g,label,actual,expected){
    g.misses.push({stage:g.stage,label,actual,expected});
  }
  function composition(g){
    const names=byId(g.id).ingredients.map(item=>item.name);
    const missing=names.filter(n=>!g.selected.includes(n));
    const extra=g.selected.filter(n=>!names.includes(n));
    if(missing.length||extra.length){
      miss(g,'Состав',extra.length?'Лишнее — '+extra.join(', '):'Неполный состав',
        missing.length?'Добавь '+missing.join(', '):'Убери '+extra.join(', '));
      g.bad=extra;
      g.feedback=[extra.length?'Убери лишнее':'',missing.length?'Не хватает '+missing.length:''].filter(Boolean).join(' · ');
      return false;
    }
    return true;
  }
  function dose(g,value){
    const item=byId(g.id).ingredients[g.sequence[g.cursor]];
    const right=item.amounts[g.size],free=g.mode==='dose';
    const expected=free?numeric(right):null;
    if(free?Number(value.replace(',','.'))===expected.number:value===right)return true;
    miss(g,item.name,free?value+' '+expected.unit:value,right);
    g.feedback=free?'По карте нужно '+right+'.':'Другая дозировка. Попробуй ещё раз.';
    return false;
  }
  function updateRecord(old={},g,now=Date.now()){
    const clean=isClean(g),full=g.mode!=='dose';
    // A drill alone cannot certify the whole recipe, nor erase a missed full order.
    return {
      ...old,clean:(full&&clean)||!!old.clean,
      review:full?!clean:(!clean||!!old.review&&old.reviewType!=='dose'),
      reviewType:full?'full':old.reviewType==='full'&&old.review?'full':'dose',
      attempts:(old.attempts||0)+(full?1:0),drills:(old.drills||0)+(full?0:1),last:now
    };
  }
  function toResult(g){
    return {id:g.id,size:g.size,mode:g.mode,clean:isClean(g),hints:g.hints,
      misses:g.misses.map(m=>({...m})),at:Date.now()};
  }
  function valid(item){
    return !!byId(item?.id)&&Number.isInteger(item.size)&&!!byId(item.id).sizes[item.size];
  }
  function restoreHistory(rows,progress){
    if(!Array.isArray(rows))return [];
    return rows.filter(h=>valid(h)&&Array.isArray(h.misses)).map(h=>{
      const misses=h.misses.filter(m=>m.stage===0||m.stage===1);
      if(misses.length===h.misses.length)return h;
      const clean=!misses.length&&!h.hints;
      const old=progress[key(h)];
      if(clean&&old?.last===h.at)progress[key(h)]={...old,review:false,clean:true};
      return {...h,misses,clean};
    });
  }
  function restoreSession(s){
    if(!s||![1,2].includes(s.version)||!Array.isArray(s.items)||!s.items.length||!s.items.every(valid)||
       !Array.isArray(s.queue)||!s.queue.every(valid)||!Array.isArray(s.results)||
       !Array.isArray(s.retry)||!s.retry.every(valid)||!Object.hasOwn(modes,s.mode))return null;
    const g=s.current;
    if(!valid(g)||g.mode!==s.mode||g.done||
      !['ingredients','amounts','sequence','selected','answered','bad','misses'].every(k=>Array.isArray(g[k])))return null;
    const r=byId(g.id);
    if(!g.sequence.length||g.amounts.length!==r.ingredients.length||!g.sequence.every(i=>r.ingredients[i]))return null;
    if(s.version===1){
      // Legacy saves past the final dose can go straight to completion on resume.
      if(g.stage===2){
        g.stage=1;g.cursor=g.sequence.length;g.bad=[];g.feedback='';
      }
      delete g.steps;delete g.ordered;
      g.misses=g.misses.filter(m=>m.stage===0||m.stage===1);
      const revised=restoreHistory(s.results,{});
      for(const [i,result] of revised.entries()){
        const old=s.results[i];
        s.errors-=old.misses.length-result.misses.length;
        if(!old.clean&&result.clean)s.clean++;
      }
      s.results=revised;
      s.retry=s.retry.filter(item=>!revised.findLast(h=>key(h)===key(item))?.clean);
      s.version=2;
    }
    if(![0,1].includes(g.stage)||!Number.isInteger(g.cursor)||g.cursor<0||g.cursor>g.sequence.length)return null;
    return s;
  }
  return {key,byId,config,modes,stages,limits,volumes,shuffle,variants,trained,queue,
    numeric,createOrder,isClean,composition,dose,updateRecord,toResult,valid,restoreSession,restoreHistory};
})();
