/* Standalone, dependency-free ingredient drawings. Geometry in a 96-unit square. */
(function () {
  'use strict';
  const cream = '#fff7e6', dark = '#513727', line = '#61412f88', jade = '#38715c';
  const ink = '#4024162a', light = '#ffffff80';
  const shape = (fill, stroke, sw) => 'fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + sw + '"';
  const p = (d, color, stroke = 'none', width = 1.6) => `<path d="${d}" ${shape(color, stroke, width)}/>`;
  const pen = (d, stroke = dark, width = 2) => p(d, 'none', stroke, width);
  const oval = (x,y,rx,ry,color,stroke='none',w=1.6) =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${shape(color, stroke, w)}/>`;
  const dot = (x,y,r,col,s,w) => oval(x,y,r,r,col,s,w);
  const box = (x,y,w,h,r,col,stroke='none',sw=1.6) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" ${shape(col,stroke,sw)}/>`;
  const group = (x,y,angle,scale,art) => `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})">${art}</g>`;
  const leaf = (x,y,a=0,size=1,color='#619457') => group(x,y,a,size,
    p('M0 0 Q-2 -20 23 -16 Q21 3 0 0Z',color,line) + pen('M0 0L15 -11','#34563890',1.6));
  const shine = (x,y,angle=35,rx=3,ry=5) => group(x,y,angle,1,oval(0,0,rx,ry,light));
  const star = (x,y,s,c) => group(x,y,0,s,p('M0 -13 Q2 -2 10 0 Q2 2 0 13 Q-2 2 -10 0 Q-2 -2 0 -13Z',c));
  function milk(color, emblem) {
    return p('M21 25L31 11L62 8L74 23V75L58 85L21 80Z',cream,line) +
      p('M21 25L31 11L62 8L74 23L58 30Z',color,line) +
      p('M58 30L74 23V75L58 85Z','#c9d9d1',line) +
      p('M58 30L62 8L74 23Z',ink,line) + box(30,6,33,6,2,color,line) +
      p('M21 47Q35 38 58 46V71L21 66Z',color) +
      p('M58 46L74 37V62L58 71Z',color) + p('M58 46L74 37V62L58 71Z',ink) +
      group(39,55,6,.93,emblem) + pen('M26 30V42M27 71V75','#ffffff',3) +
      pen('M62 77L70 72M62 73L70 68',line,1);
  }
  function creamBottle(cap) {
    return p('M36 17V27 C36 35 25 35 25 47V76 Q25 87 48 87 Q71 87 71 76V47 C71 35 60 35 60 27V17Z',cream,line) +
      p('M54 19H60V27C60 35 71 35 71 47V76Q71 87 47 86Q61 85 61 77V47C61 35 54 37 54 25Z',ink) +
      box(33,9,30,10,3,cap,line) + pen('M37 13H58',light,2) +
      p('M25 48Q48 55 71 48V72Q48 79 25 72Z',cap) +
      pen('M31 43L38 34M30 48V69',light,4) +
      p('M48 55C50 58 60 68 48 70C36 68 46 58 48 55',cream) +
      pen('M28 76Q48 82 68 76','#d4c3a5');
  }
  function cup(liquid,crema,body) {
    return oval(46,76,39,9,body,line) + oval(45,74,30,6,ink) +
      pen('M68 40C96 31 90 63 66 61',line,10) + pen('M68 40C96 31 90 63 66 61',body,6.5) +
      p('M14 33 Q15 76 40 76H46 Q71 76 72 33Z',body,line) +
      p('M65 40Q57 72 37 74 Q69 79 72 34Z',ink) + oval(43,33,29,12,body,line) +
      oval(43,34,25,9,crema) + oval(44,35,21,7,liquid) + pen('M27 35Q29 31 40 31',light,2.2) +
      pen('M21 46Q22 57 29 62',light,4) + dot(62,36,1.4,crema) + dot(58,32,1,crema);
  }
  const pip = p('M0 -9C3 -4 11 6 0 9C-11 6 -3 -4 0 -9Z',cream);
  const vanilla = [0,72,144,216,288].map(a=>group(0,0,a,1,oval(0,-5,3.5,6,'#fff'))) .join('') + dot(0,0,3,'#dd9231');
  const banana = p('M-9 -8Q-9 6 10 2Q1 11 -9 4Q-13 -1 -9 -8Z',cream);
  const nut = p('M0 -10Q14 -1 5 7Q0 11 -5 7Q-14 0 0 -10Z',cream) + pen('M1 -4Q4 1 1 6',line,1.3);
  const caramel = p('M-9 -3L3 -8L10 -3L10 4L-3 9L-9 4Z',cream) + pen('M-9 -3L-3 1L10 -3M-3 1V9',line,1.5);
  const pine = p('M0 -12L-7 -2H-4L-10 5H-2V10H2V5H10L4 -2H7Z',cream);
  const fruit = leaf(0,-4,-2,.36,cream) + dot(0,3,7,cream);
  function syrup(color,emblem,cap=jade) {
    return p('M40 14V32Q40 36 34 38Q25 41 25 50V78Q25 86 48 86Q71 86 71 78V50Q71 41 62 38Q56 36 56 32V14Z',color,line) +
      p('M51 17H56V32Q56 36 62 38Q71 41 71 50V78Q71 86 48 86Q62 85 62 78V49Q62 45 56 41Q51 37 51 32Z',ink) +
      pen('M48 14V7H68L72 10',dark,4) + pen('M39 7H51',dark,5) +
      box(36,13,24,8,2,cap,line) + pen('M39 16H52',light,1.8) +
      p('M25 49Q48 54 71 49V74Q48 79 25 74Z',cream,line,1) +
      dot(48,63,10.5,color) + group(48,63,0,.75,emblem) +
      pen('M45 25V32 Q45 39 37 41L33 45M31 49V76',light,3.5) + pen('M36 81Q46 83 59 81',ink,3);
  }
  function jar(jam,lid,emblem) {
    return box(18,30,60,53,11,jam,line) + p('M63 31H68Q78 31 78 43V72Q78 83 66 83H57Q68 81 68 71V42Z',ink) +
      p('M20 31H76V39Q48 45 20 39Z',ink) + box(17,21,62,13,4,lid,line) + oval(48,22,30,4,lid,line,1.2) +
      pen('M23 28H73',light,2) + box(29,43,38,29,9,cream,line,1) + dot(48,57.5,12,jam) + group(48,57.5,0,.8,emblem) +
      pen('M25 42Q23 51 24 66M25 71L26 75',light,3.8) + pen('M34 79H65',ink,2.4);
  }
  const bowl = (contents,top='#e4c9a4',body='#96b3a9') =>
    oval(48,52,38,12,cream,line) + oval(48,52,34,9,top) + contents +
    p('M10 52Q48 70 86 52Q80 83 53 83H43Q16 83 10 52Z',body,line) +
    p('M72 57L86 52Q80 83 53 83H43Q64 80 72 57Z',ink) +
    pen('M17 57Q48 70 79 57',light,2.2) + pen('M21 63L29 72',light,3.8);
  function powder(c,b='#d7c1a2') {
    return bowl(p('M15 53Q24 49 29 40L39 34Q47 24 54 32L67 43Q72 49 81 53Q48 62 15 53Z',c,line,1.2) +
      p('M50 30Q58 40 61 44L54 46L67 55L81 53L67 43L54 32Z',ink) +
      pen('M31 46Q36 39 45 36',light,3.1) + dot(44,49,1.6,ink) + dot(52,43,1.9,ink) + dot(36,52,1.2,ink), c,b);
  }
  const sprinkle = (a,b,rx,ry,n=17) => Array.from({length:n},(_,i)=>{
    const row = i<3?0:i<8?1:2, k=i-[0,3,8][row],count=[3,5,n-8][row];
    const x=48+(k-(count-1)/2)*[12,10,60/(count-1)][row];
    const y=(ry<5?43+row*5:33+row*10)+Math.sin(i*2)*3;
    return group(x,y,i*73,1,oval(0,0,rx,ry,i%2?a:b,line,.8)+oval(-rx*.22,-ry*.45,rx*.46,ry*.2,light));
  }).join('');
  function tuft(c) {
    return p('M17 51Q11 40 29 36Q25 28 39 24Q53 20 51 10Q67 17 62 27Q76 31 72 41Q86 45 78 53Q48 64 17 51Z',c,line) +
      p('M22 52Q56 54 72 41Q55 57 22 52M30 36Q47 36 62 27Q53 38 30 36',ink) +
      pen('M26 44L40 41M38 30L48 26',light,4);
  }
  function juice(c,top) {
    return p('M20 18H76L70 78Q69 86 48 86Q27 86 26 78Z','#e6f3f0',line) +
      oval(48,18,28,8,'#fbfcf6',line) + p('M24 29H72L67 75Q48 84 29 75Z',c) +
      p('M62 29H72L67 75L56 78Z',ink) + oval(48,29,24,7,top) +
      pen('M29 25L33 65M34 70V73',light,4) +
      pen('M30 80Q48 86 66 80','#fff',2) + dot(56,41,1.5,light) + dot(61,46,2,light);
  }
  function water(type) {
    const color = type === 1 ? '#74b9ae' : '#7cc6df';
    const steam = pen('M33 27C24 17 40 15 34 6M48 22C40 11 55 11 51 4M63 28C55 19 69 16 65 9','#8b8071ad',3);
    const bubbles = [[41,65,3],[56,61,4],[44,49,2],[57,36,2.5],[51,25,4],[62,11,3]].map(([x,y,r])=>dot(x,y,r,'#ffffffe6','#5b9cba',1)).join('');
    return (type===2?steam:'') + p('M21 35Q20 25 35 27L69 22L65 36L73 73Q75 85 47 85Q21 85 24 73L30 37Z','#e1f3f5bc',line) +
      pen('M27 41Q1 37 14 63L23 70','#97bfc3',6) + p('M32 48Q43 53 64 46L70 75Q47 85 27 75Z',color) +
      p('M56 49L64 46L70 75L60 78Z',ink) + pen('M37 39L32 68M33 73H34',light,3.5) +
      pen('M27 31Q51 37 67 26','#7fadb2',2) + (type===3?bubbles:'') + (type===1?leaf(49,67,0,.6,jade):'');
  }
  function chocolate(base,top) {
    const pieces = [];
    for(const x of [-23,1]) for(const y of [-35,-11,13]) pieces.push(
      group(x,y,0,1,box(0,0,22,22,2,top,line,1) + p('M0 0L4 4H18L22 0Z',light) +
      p('M22 0L18 4V18H4L0 22H22Z',ink) + box(4,4,14,14,1,top,line,.9)));
    return group(49,48,21,1,box(-26,-35,52,75,3,base,line)+box(-25,-37,50,74,2,base,line)+pieces.join(''));
  }
  function tea(c,accent,kind) {
    const mark = kind===1?group(42,52,0,1,vanilla):kind===2?group(41,52,0,1,vanilla):leaf(32,59,0,.78,cream);
    return group(5,3,-4,.9,p('M18 25L27 13H54L65 25V84H18Z','#f1ddbb',line)+
      p('M18 25L28 12H54L65 25Z',accent,line) + pen('M24 31H59','#fff',2.4) +
      box(18,36,47,33,1,c,line,1)+mark+pen('M23 78H59',line,1.3) +
      pen('M41 20C62 4 83 11 73 44',dark,1.7)+
      group(73,42,-10,.9,p('M0 0L11 7V25H-11V7Z',accent,line)+dot(0,6,2,cream))) +
      leaf(46,74,17,1,jade) + leaf(51,76,44,1.0,'#689954');
  }
  function citrus(rind,pulp,squash=1) {
    const lines=Array.from({length:8},(_,i)=>group(0,0,45*i,1,pen('M0 0V23',cream,2.2))).join('');
    return leaf(51,25,6,1.1) + group(47,52,-19,1,
      `<g transform="scale(${squash} 1)">` + dot(0,0,32,rind,line) + dot(0,0,27,cream) + dot(0,0,24,pulp) + lines + dot(0,0,4,cream) +
      shine(-8,-14,44,2,5) + shine(14,7,-68,1.8,4) + '</g>');
  }
  const berry = (x,y,s,c) => group(x,y,0,s, dot(0,0,17,c,line) + p('M-12 11Q10 15 13 -11Q22 3 10 13Q-2 22 -12 11',ink) + shine(-7,-7));
  function cherries() {
    return pen('M27 54Q40 40 46 14Q48 36 65 60','#4d6631',3) + leaf(46,15,46,1.2) +
      berry(28,59,1.16,'#a4233d') + berry(63,64,1.14,'#d9384d');
  }
  function cube(x,y,s,ang,a,b,c) {
    return group(x,y,ang,s,p('M-19 -11L0 -20L19 -11V11L0 20L-19 11Z',b,line)+
      p('M0 -2L19 -11V11L0 20Z',c,line,.9) + p('M-19 -11L0 -20L19 -11L0 -2Z',a,line,1) +
      pen('M-14 -6V5M-8 -11L1 -15',light,3));
  }
  const ice = (x,y,s,a)=>cube(x,y,s,a,'#ebffff','#aadeef','#70b9d1');
  const sugar = (x,y,s,a)=>cube(x,y,s,a,'#fffef3','#fff6de','#e0c8a8');
  const stick = (x,y,a)=>group(x,y,a,1,box(-7,-62,14,64,5,'#ac6333',line)+
    pen('M-3 -56V-4','#da9457',2.8)+pen('M4 -57V-5','#723720')+oval(0,0,7,4,'#7b3b22',line)+oval(-1,-1,3,1.5,'#e7a46d'));
  const bear = (x,y,c,a)=>group(x,y,a,.93,
    dot(-9,-18,6,c,line)+dot(9,-18,6,c,line)+dot(0,-10,13,c,line) + box(-11,0,22,24,10,c,line) +
    oval(-12,7,5,7,c,line)+oval(12,7,5,7,c,line)+dot(-8,22,7,c,line)+dot(8,22,7,c,line)+
    dot(-5,-13,1.7,dark)+dot(5,-13,1.7,dark)+oval(0,-7,4,3,light)+dot(0,-9,1.5,dark)+shine(-4,10,22));
  const cookie = (x,y,a,s) => group(x,y,a,s,
    oval(0,10,29,20,'#412619',dark)+oval(0,5,27,20,cream,line)+oval(0,0,29,20,'#4b3024',dark)+
    oval(0,0,24,16,'none','#805848',2)+oval(0,0,12,7,'#674132',dark)+
    [0,45,90,135,180,225,270,315].map(i=>dot(18*Math.cos(i*Math.PI/180),11*Math.sin(i*Math.PI/180),2.5,'#77513e')).join(''));
  const clove = (x,y,a,s=1) => group(x,y,a,s,
    p('M-3 1H4L2 44H-1Z','#86482a',dark)+ p('M-10 -5L0 0L11 -5L7 5L0 9L-7 5Z','#a8663d',dark) +
    dot(0,-7,7,'#724528',dark) + shine(-2,-10,20,2,3));
  const icons = {
    'молоко': milk('#568db4',pip),
    'молоко банановое': milk('#eab12d',banana),
    'молоко карамельное': milk('#bb6930',caramel),
    'молоко фундучное': milk('#8c4d3b',nut),
    'сливки': creamBottle('#498473'),
    'сливки 20%': creamBottle('#b07185'),
    'эспрессо': cup('#411e11','#bd6b21','#fff8e7'),
    'шот матчи': cup('#5d7f31','#aec069','#dde8bb'),
    'матча зеленая': powder('#88a343','#b5c5ae'),
    'порошок для горячего шоколада': powder('#57301e','#d1a693'),
    'молотый кофе': powder('#4a2917','#a7bfc0') +
      group(76,75,35,1,oval(0,0,9,12,'#733d24',dark)+pen('M0 -10C-7 1 7 0 0 10',dark,2.2)),
    'какао': powder('#8e4f2b','#e6ceaa'),
    'корица': powder('#bd6a30','#ecd7b1'),
    'имбирь молотый': powder('#deb164','#acbeb7'),
    'сахарная пудра': powder('#fffdf2','#ae9eba'),
    'сырная пенка': bowl(tuft('#fff4d8'),'#f3dfb1','#a3c4cd'),
    'жидкое маршмеллоу': bowl(tuft('#fffafa'),'#f6e3de','#dda693'),
    'мороженое': bowl(dot(35,43,19,'#f5d9aa',line)+dot(64,44,17,'#ffeaba',line)+dot(48,30,19,'#fff7df',line)+pen('M35 29Q38 20 48 18M21 45L25 38',light,4),'#ffeecc','#a5c2d5'),
    'творожный сыр': bowl(p('M14 53Q19 35 32 37Q36 20 54 24Q69 25 71 39Q80 40 82 53Z','#fff5df',line)+
      pen('M30 41Q49 48 65 36Q56 31 47 33','#e0c5a0',3),cream,'#9fbb9b'),
    'сироп яблоко': syrup('#73964a',fruit),
    'сироп ванильный': syrup('#e9ae49',vanilla),
    'сироп вишня': syrup('#ac2142',fruit),
    'сироп еловый': syrup('#345f4b',pine),
    'сироп имбирный пряник': syrup('#aa5c2b',star(0,0,.9,cream)),
    'сироп карамель': syrup('#c57127',caramel),
    'сироп "сол.карамель"': syrup('#aa5525',caramel,'#7997b8'),
    'сироп кокос': syrup('#a9c8c0',pip),
    'сироп макадамия': syrup('#cda371',dot(0,0,8,cream)),
    'сироп миндаль': syrup('#d39666',nut,'#a66357'),
    'сироп фундук': syrup('#874a22',nut),
    'сироп шоколад': syrup('#5f3222',caramel),
    'глюкозный сироп': syrup('#ccba8a',pip,'#9c6431'),
    'ром б/а': p('M36 16H56V33L73 46V78Q71 85 48 85Q24 85 22 78V46L36 33Z','#974621',line) +
      box(34,7,24,12,2,dark) + box(38,23,17,6,1,'#d9a856') + box(22,49,51,25,2,'#2c4f45',line) +
      diamondMark() + pen('M30 46L38 39M28 52V72',light,3),
    'варенье из шишек': jar('#77371d','#4e7350',pine),
    'мед': jar('#f3ad20','#ce8c21',pip),
    'паста "сол. карамель"': jar('#c2722f','#7292ad',caramel),
    'паста арахисовая хрустящая': jar('#be8342','#ac4438',nut),
    'пюре апельсин': jar('#ea7b19','#c55a19',fruit),
    'пюре вишня': jar('#b82448','#84303a',fruit),
    'пюре лимонад': jar('#e3be22','#929936',pip),
    'пюре манго': jar('#f7a323','#658151',leaf(-8,5,0,.8,cream)),
    'пюре облепиха': jar('#de6821','#59724d',dot(-5,-2,4,cream)+dot(4,3,5,cream)+dot(5,-6,3,cream)),
    'пюре юдзу': jar('#dfb417','#e2a334',fruit),
    'сок апельсиновый': juice('#f59920','#ffbe48'),
    'сок вишневый': juice('#9f213e','#cb4361'),
    'сок лайма': juice('#9ec34b','#c9db70'),
    'вода фильтрованная': water(0),
    'вода для матчи': water(1),
    'горячая вода': water(2),
    'газированная вода': water(3),
    'чай ассам': tea('#783c27','#bf7956',0),
    'чай жасминовый': tea('#6a9855','#e6c27a',1),
    'чай каркаде': tea('#a13149','#d7767a',2),
    'чай эрл грей': tea('#566c8b','#9f9cbd',0),
    'лед': ice(60,34,1.1,14)+ice(30,54,1.15,-14)+ice(60,66,1,6),
    'сахар': sugar(51,36,1.05,-12)+sugar(30,63,1,6)+sugar(67,62,1,1),
    'сахар ванильный': sugar(52,35,1,-10)+sugar(30,63,.96,6)+sugar(66,62,1,1)+
       group(49,66,-12,1.6,dot(0,0,11,'#cba764')+vanilla),
    'соль': p('M29 30L23 79Q48 88 73 79L67 30Z','#f3f5ec',line) +
       p('M29 30Q27 13 48 13Q69 13 67 30Z','#89a6ae',line) + dot(47,17,1.7,dark) +
       dot(40,21,1.6,dark)+dot(54,21,1.6,dark) + p('M26 48Q48 39 70 48L73 79Q48 88 23 79Z',cream,line,1.2) +
       p('M58 32H67L72 79L62 81Z',ink)+pen('M35 40L31 72','#fff',4),
    'блестки': jar('#ecb844','#c88837',star(0,0,1,cream)) + star(76,24,1.15,'#eea837') + star(24,10,.64,'#db8524'),
    'белый шоколад': chocolate('#d2af7c','#fff0bf'),
    'шоколад молочный': chocolate('#653621','#a96341'),
    'шоколадная крошка': bowl(sprinkle('#4e2a1b','#955335',3.5,7,22),'#6a3d28'),
    'шоколадные шарики': bowl(sprinkle('#75432b','#4a2b21',7,7,16),'#6a3d28','#e1bd9f'),
    'воздушный рис': bowl(sprinkle('#f4dba1','#fff4d4',5,8,18),'#f4e3b7','#95bac4'),
    'кедровые орехи': bowl(sprinkle('#eec172','#ffdd9f',4,9),'#c19045'),
    'лепестки миндаля': bowl(sprinkle('#f8dc98','#fbeac4',6,10,15),'#dbb470','#dbc1ab'),
    'кокосовая стружка': bowl(sprinkle('#fff9df','#fff',1.6,7,27),'#fff7dc','#997658'),
    'кокосовые чипсы': bowl(sprinkle('#fffbe4','#fff',5.5,12,17),'#f2deb9','#997658'),
    'чиа': bowl(sprinkle('#493930','#705958',2.3,3.6,34),'#544036','#c9ab9d'),
    'крошка печенья': bowl(sprinkle('#dc9a5d','#ac6e3a',4.3,4.7,22),'#c38645','#a6b3c9'),
    'мускатный орех': group(40,49,19,1,oval(0,0,23,32,'#9a5e36',line)+
      pen('M-10 -24Q-24 -5 -8 22M0 -26Q-11 -7 3 24M8 -14L16 12',line,2.5)) +
      group(64,61,25,1,oval(0,0,19,24,'#825132',line)+oval(0,0,15,20,'#cf9d66')+
      pen('M-5 -17L2 -10L11 -14L4 1L12 10L-1 6L-5 15L-12 3L-5 -6L-11 -10','#8e562f',2.4)),
    'гвоздика': clove(42,33,30,1.2)+clove(28,33,-54,1.1)+clove(74,30,39,1.2),
    'смесь специй': powder('#bf7036')+clove(73,58,71,1)+
      group(66,69,0,.68,Array.from({length:8},(_,i)=>group(0,0,i*45,1,p('M0 0Q-12 -11 0 -24Q12 -11 0 0Z','#824222',dark))).join('')),
    'белок яичный': p('M14 51L10 34L24 40L31 29L42 40L55 36Q51 67 28 67Z','#dfad77',line)+
      p('M51 40Q57 10 71 14Q86 16 87 41L75 34L69 44L61 36Z','#f1cc92',line)+
      group(2,18,0,.83,bowl(oval(48,51,28,6,'#f2e5b3')+shine(35,50,-70,2,6),'#e9d799','#a7cad0')),
    'палочка корицы': stick(18,65,37)+stick(28,76,41)+stick(45,78,38),
    'мармеладные мишки': bear(28,40,'#d75e4f',-20)+bear(65,41,'#83ab58',14)+bear(47,62,'#f1ac2c',-8),
    'орео': cookie(55,36,24,.94)+cookie(39,52,-18,1),
    'апельсин': citrus('#ee8e23','#ffac27'),
    'лимон': citrus('#edc11d','#fada59',1.1),
    'манго': group(47,48,25,1,p('M-19 -23C-4 -49 28 -32 28 -9Q30 27 -14 37Q-32 40 -26 18Q-22 10 -22 2Z','#f4a330',line)+
      p('M17 -30Q39 18 -20 36Q-7 46 21 16Q37 -14 17 -30Z','#d86232')+shine(-14,-10,0,4,11)) + leaf(57,20,36,1.25),
    'вишня': cherries(),
    'облепиха': pen('M18 82L65 17','#935e31',4) + leaf(54,29,19,1.25)+leaf(48,42,-47,1.1)+
      leaf(58,33,66,1.2)+[ [37,39],[56,43],[28,54],[47,60],[63,63],[32,73] ].map(([x,y],i)=>berry(x,y,.62,i%2?'#f19822':'#e96d16')).join('')
  };
  function diamondMark() {return p('M47 51L61 61L47 72L33 61Z','#f1c876') + star(47,61,.64,jade);}
  const normalize = value => value.toLowerCase().replaceAll('ё','е').trim();
  window.ingredientArt = name => {
    const icon = icons[normalize(name)] || jar('#90a581',jade,leaf(-8,5,0,.8,cream));
    return `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" viewBox="0 0 96 96" stroke-linejoin="round" stroke-linecap="round">${oval(49,82,34,5,'#57321718')}${icon}</svg>`;
  };
})();
