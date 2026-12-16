(() => {
  'use strict';

  function mix(items) {
    const shuffled = [...items];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }

  // Keep the original answer and include doses from the other cup sizes.
  function amounts(ingredient, sizeIndex) {
    const correct = ingredient.amounts[sizeIndex];
    const answerSet = new Set([correct, ...ingredient.amounts]);
    const parsed = /^(\d+(?:[.,]\d+)?) (г|мл|шт|шот|шота|шотов)$/.exec(correct);
    let candidates;
    if (!parsed) {
      // Change only one side of a ratio. Equivalent ratios must never compete.
      if (correct.endsWith('на 1 л воды')) {
        candidates = [40, 45, 50, 55, 65, 70, 75, 80].map(n => n + ' г на 1 л воды');
      } else if (correct.endsWith('на 60 г кофе')) {
        candidates = ['0,5', '0,6', '0,75', '0,8', '0,9', '1,2', '1,5'].map(n => n + ' л на 60 г кофе');
      } else {
        // The source mentions water for matcha without specifying its volume.
        candidates = [10, 15, 20, 25, 30, 40, 50, 60].map(n => n + ' мл');
      }
    } else {
      const number = Number(parsed[1].replace(',', '.'));
      const unit = parsed[2];
      if (unit === 'шт' || unit.startsWith('шот')) {
        const used = ingredient.amounts.map(parseFloat);
        candidates = [1, 2, 3, 4, 5, 6].filter(n => !used.includes(n)).map(n => {
          const suffix = unit === 'шт' ? 'шт' : n === 1 ? 'шот' : n < 5 ? 'шота' : 'шотов';
          return n + ' ' + suffix;
        });
      } else {
        const doses = number <= 1 ? [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.5]
          : /^Чай |^Матча /.test(ingredient.name) ? [2, 3, 4, 5, 6, 7, 8]
          : number <= 3 ? [0.5, 1, 1.5, 2, 2.5, 3, 4, 5]
          : number <= 20 ? [3, 5, 6, 8, 10, 12, 13, 15, 18, 20, 25, 30]
          : number <= 80 ? [10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 90, 100]
          : Array.from({ length: 29 }, (_, i) => 60 + i * 10);
        candidates = doses.sort((a, b) => Math.abs(a - number) - Math.abs(b - number))
          .slice(0, 9).map(n => String(n).replace('.', ',') + ' ' + unit);
      }
    }
    for (const option of mix(candidates)) {
      if (answerSet.size >= 6) break;
      answerSet.add(option);
    }
    return mix(answerSet);
  }

  const groups = [
    /^Молоко|^Сливки$/,
    /^Сироп /,
    /^Чай /,
    /^Пюре /,
    /^Сок /,
    /^(Апельсин|Лимон|Вишня|Облепиха|Манго)$/,
    /^(Кедровые орехи|Лепестки миндаля|Кокосовая стружка|Кокосовые чипсы|Чиа|Воздушный рис)$/,
    /^(Белый шоколад|Шоколад молочный|Какао|Порошок для горячего шоколада)$/,
    /^(Сырная пенка|Жидкое маршмеллоу|Мороженое)$/,
    /^(Крошка печенья|Шоколадная крошка|Шоколадные шарики|Блестки)$/,
    /^(Палочка корицы|Корица|Имбирь молотый|Мускатный орех|Гвоздика)$/,
    /^(Сахар|Сахарная пудра|Сахар ванильный|Мед)$/
  ];
  const group = name => groups.findIndex(pattern => pattern.test(name));
  const pantry = [...new Set(window.RECIPES.flatMap(recipe => recipe.ingredients.map(i => i.name)))];
  // Ambiguous pairs, including ingredients that appear only in the written method.
  const conflicts = [
    ['Сливки', 'Сливки 20%'],
    ['Вода для матчи', 'Горячая вода', 'Вода фильтрованная'],
    ['Матча зеленая', 'Шот матчи'],
    ['Шоколадная крошка', 'Шоколад молочный'],
    ['Корица', 'Палочка корицы'],
    ['Смесь специй', 'Корица', 'Имбирь молотый', 'Мускатный орех', 'Гвоздика'],
    ['Молотый кофе', 'Эспрессо']
  ];
  const extras = {
    'Классика': ['Сироп ванильный', 'Какао', 'Сахар', 'Корица', 'Сироп карамель'],
    'Не кофе': ['Мороженое', 'Сироп ванильный', 'Мед', 'Молоко', 'Сливки', 'Какао', 'Белый шоколад', 'Корица', 'Сырная пенка', 'Сахар', 'Сироп шоколад'],
    'Заготовки': ['Сахар', 'Сахарная пудра', 'Сливки 20%', 'Сироп ванильный', 'Соль', 'Белок яичный', 'Мед', 'Молоко', 'Глюкозный сироп', 'Белый шоколад'],
    'Холодные напитки': ['Сироп ванильный', 'Сироп карамель', 'Сливки', 'Какао', 'Шот матчи'],
    'Бамблы': ['Сок лайма', 'Газированная вода', 'Сироп ванильный', 'Молоко']
  };
  const special = {
    'Вишнево': ['Лимон', 'Сок апельсиновый', 'Сок вишневый', 'Пюре лимонад', 'Сироп карамель', 'Апельсин', 'Мармеладные мишки', 'Пюре апельсин'],
    'Лимонный мишка': ['Блестки', 'Сок апельсиновый', 'Пюре вишня', 'Сироп вишня', 'Апельсин', 'Мед', 'Пюре юдзу', 'Манго'],
    'Глинтвейн': ['Лимон', 'Сок апельсиновый', 'Сироп вишня', 'Сахар', 'Сироп яблоко', 'Вишня', 'Чай каркаде'],
    'Смесь специй': ['Какао', 'Молотый кофе', 'Сахар ванильный', 'Сахарная пудра', 'Соль', 'Сахар'],
    'Матча': ['Сахар', 'Сливки', 'Молоко банановое', 'Мед', 'Сироп ванильный', 'Молоко фундучное']
  };

  function ingredients(recipe) {
    const names = recipe.ingredients.map(i => i.name);
    const blocked = new Set(names);
    for (const set of conflicts) {
      if (set.some(name => names.includes(name))) set.forEach(name => blocked.add(name));
    }
    if (recipe.name === 'Облепиха цитрус') blocked.add('Вишня');
    const families = new Set(names.map(group).filter(k => k >= 0));
    const peers = new Set(window.RECIPES.filter(r => r.category === recipe.category)
      .flatMap(r => r.ingredients.map(i => i.name)));
    const typical = new Set(extras[recipe.category] || []);
    const curated = special[recipe.name] ||
      (['Заготовки', 'Не кофе'].includes(recipe.category) && extras[recipe.category]);
    const eligible = pantry.filter(name => !blocked.has(name) &&
      (curated ? curated.includes(name) : peers.has(name) || typical.has(name) || families.has(group(name))));
    const chosen = [];
    const usedFamilies = new Set();
    // Vary the kinds of distractors, including a plausible swap and a category peer.
    for (const pool of [
      eligible.filter(name => families.has(group(name))),
      eligible.filter(name => peers.has(name) || typical.has(name)),
      eligible
    ]) {
      for (const name of mix(pool)) {
        if (blocked.has(name) || usedFamilies.has(group(name))) continue;
        chosen.push(name);
        blocked.add(name);
        if (group(name) >= 0) usedFamilies.add(group(name));
        break;
      }
      if (chosen.length === 3) break;
    }
    // Small curated sets may need two distinct alternatives from the same family.
    for (const name of mix(eligible)) {
      if (chosen.length >= 3) break;
      if (!blocked.has(name)) chosen.push(name);
    }
    return mix([...names, ...chosen]);
  }

  window.choices = { amounts, ingredients };
})();
