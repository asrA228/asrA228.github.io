/* Демо-каталог TexStudio. 15 груп — реальні (texstudio.com.ua); підкатегорії, товари, ціни й атрибути — заглушки. */
var TS = window.TS = window.TS || {};
(function () {
  const L = TS.lang || 'ua';
  const pickL = v => (Array.isArray(v) ? v[{ ua: 0, ru: 1 }[L]] : v);
  TS.L = pickL;
  TS.colors = [
    ['pudra', ['Пудра', 'Пудра'], '#E9B7AE'], ['tilesnyi', ['Тілесний', 'Телесный'], '#D9A98C'],
    ['moloko', ['Молочний', 'Молочный'], '#F3EADB'], ['bilyi', ['Білий', 'Белый'], '#FBFBF8'],
    ['chornyi', ['Чорний', 'Чёрный'], '#1E1A1D'], ['kava', ['Кава з молоком', 'Кофе с молоком'], '#A88468'],
    ['malyna', ['Малиновий', 'Малиновый'], '#C2185B'], ['bordo', ['Бордо', 'Бордо'], '#6D1B2F'],
    ['blakytnyi', ['Блакитний', 'Голубой'], '#8EC5E6'], ['shavlia', ['Шавлія', 'Шалфей'], '#9DB39A'],
    ['lavanda', ['Лаванда', 'Лаванда'], '#B7A6D6'], ['grafit', ['Графіт', 'Графит'], '#4A4F57'],
    ['neon', ['Неон-рожевий', 'Неон-розовый'], '#FF4F9A'], ['smaragd', ['Смарагд', 'Изумруд'], '#1F7A63']
  ].map(([key, n, hex]) => ({ key, name: pickL(n), hex }));
  const U = { m: ['м', 'м'], pc: ['шт', 'шт'], pack: ['уп', 'уп'], pair: ['пара', 'пара'] };
  const A = { width: ['Ширина', 'Ширина'], size: ['Розмір', 'Размер'], thick: ['Товщина', 'Толщина'], origin: ['Країна', 'Страна'], brand: ['Виробник', 'Производитель'] };
  const C = (key, n, kind, unit, attr, subs, base, note) => ({ key, name: pickL(n), note: note ? pickL(note) : '', kind, unit: pickL(U[unit]), unitKey: unit, attr: attr ? { key: attr[0], label: pickL(A[attr[1]]) } : null, subs: subs.map(([k, nm]) => ({ key: k, name: pickL(nm) })), base });
  TS.categories = [
    C('merezhyvo', ['Мереживо', 'Кружево'], 'lace', 'm', ['origin', 'origin'], [['elastychne', ['Мереживо еластичне', 'Кружево эластичное']], ['neelastychne', ['Мереживо нееластичне', 'Кружево неэластичное']], ['galun', ['Мереживо-галун', 'Кружево-галун']], ['vii', ['Мереживо «вії»', 'Кружево «ресничка»']]], [95, 70, 48, 160]),
    C('gumka', ['Гумка та еластична тасьма', 'Резинка и эластичная тесьма'], 'elastic', 'm', ['width', 'width'], [['bretel', ['Бретель', 'Бретель']], ['obrobna', ['Гумка обробна', 'Резинка отделочная']], ['beika', ['Бейка', 'Бейка']], ['stanova', ['Гумка станова', 'Резинка поясная']]], [15, 14, 12, 22], ['бретель, обробка, бейка', 'бретель, отделка, бейка']),
    C('furnitura', ['Білизняна фурнітура', 'Бельевая фурнитура'], 'hardware', 'pc', ['width', 'size'], [['rehuliatory', ['Регулятор', 'Регулятор']], ['kiltsia', ['Кільце', 'Кольцо']], ['zastibky', ['Застібка-гачок', 'Застёжка-крючок']], ['hachky', ['Гачок для бретелі', 'Крючок для бретели']]], [4, 3, 9, 3]),
    C('zalyshky', ['Залишки зі знижками', 'Остатки со скидками'], 'remnant', 'm', null, [['merezhyvo', ['Залишок мережива', 'Остаток кружева']], ['sitka', ['Залишок сітки', 'Остаток сетки']], ['gumka', ['Залишок бретелі', 'Остаток бретели']]], [60, 70, 9]),
    C('tunelna', ['Тунельна тасьма', 'Тоннельная тесьма'], 'tunnel', 'm', ['width', 'width'], [['spaiana', ['Тасьма спаяна', 'Тесьма спаянная']], ['tkana', ['Тасьма ткана', 'Тесьма тканая']]], [25, 28]),
    C('mikrofibra', ['Мікрофібра і біфлекс', 'Микрофибра и бифлекс'], 'fabric', 'm', ['origin', 'origin'], [['mikrofibra', ['Мікрофібра', 'Микрофибра']], ['bifleks', ['Біфлекс', 'Бифлекс']]], [390, 420]),
    C('trykotazh', ['Трикотаж', 'Трикотаж'], 'fabric', 'm', ['origin', 'origin'], [['bavovna', ['Трикотаж бавовняний', 'Трикотаж хлопковый']], ['viskoza', ['Трикотаж віскоза', 'Трикотаж вискоза']], ['modal', ['Трикотаж модал', 'Трикотаж модал']]], [310, 360, 380]),
    C('sitka', ['Сітка еластична і нееластична', 'Сетка эластичная и неэластичная'], 'mesh', 'm', ['origin', 'origin'], [['elastychna', ['Сітка еластична', 'Сетка эластичная']], ['neelastychna', ['Сітка нееластична', 'Сетка неэластичная']], ['dublieryn', ['Сітка-дублерин', 'Сетка-дублерин']]], [280, 190, 140]),
    C('golky', ['Голки Organ і Schmetz', 'Иглы Organ и Schmetz'], 'needles', 'pack', ['brand', 'brand'], [['stretch', ['Голки стрейч', 'Иглы стрейч']], ['jersey', ['Голки Jersey', 'Иглы Jersey']], ['overlok', ['Голки для оверлока', 'Иглы для оверлока']]], [145, 210, 230]),
    C('porolon', ['Білизняний поролон', 'Бельевой поролон'], 'foam', 'm', ['width', 'thick'], [['speiser', ['Поролон спейсер', 'Поролон спейсер']], ['formovanyi', ['Поролон формований', 'Поролон формованный']]], [260, 310]),
    C('bantyky', ['Бантики пришивні', 'Бантики пришивные'], 'bow', 'pc', null, [['atlasni', ['Бантики атласні', 'Бантики атласные']], ['z-dekorom', ['Бантики з декором', 'Бантики с декором']]], [3, 6]),
    C('nabory', ['Набори для пошиття білизни', 'Наборы для пошива белья'], 'kit', 'pc', null, [['komplekty', ['Набір: комплект білизни', 'Набор: комплект белья']], ['kupalnyky', ['Набір: купальник', 'Набор: купальник']]], [480, 560]),
    C('chashky', ['Поролонові чашки', 'Поролоновые чашки'], 'cups', 'pair', ['size', 'size'], [['push-up', ['Чашки пуш-ап', 'Чашки пуш-ап']], ['tonki', ['Чашки тонкі', 'Чашки тонкие']], ['vkladyshi', ['Чашки-вкладиші', 'Чашки-вкладыши']]], [95, 85, 51], ['пуш-ап і тонкі', 'пуш-ап и тонкие']),
    C('nytky', ['Нитки', 'Нитки'], 'thread', 'pc', null, [['armovani', ['Нитки армовані', 'Нитки армированные']], ['tekstur', ['Нитки текстуровані', 'Нитки текстурированные']]], [55, 65]),
    C('vykriiky', ['Викрійки для білизни', 'Выкройки для белья'], 'pattern', 'pc', ['size', 'size'], [['bralety', ['Викрійка бралета', 'Выкройка бралета']], ['biustgaltery', ['Викрійка бюстгальтера', 'Выкройка бюстгальтера']], ['trusyky', ['Викрійка трусиків', 'Выкройка трусиков']], ['kupalnyky', ['Викрійка купальника', 'Выкройка купальника']]], [100, 100, 50, 50])
  ];
  const colorKeys = TS.colors.map(c => c.key);
  let seed = 11;
  const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  const pick = a => a[Math.floor(rnd() * a.length)];
  const origins = [['Італія', 'Италия'], ['Франція', 'Франция'], ['Тайвань', 'Тайвань'], ['Латвія', 'Латвия'], ['Туреччина', 'Турция'], ['Китай', 'Китай']];
  const mm = 'мм', cm = 'см';
  const attrVals = {
    width: { gumka: [8, 10, 12, 15, 20].map(v => v + ' ' + mm), tunelna: [8, 10, 12].map(v => v + ' ' + mm), furnitura: [8, 10, 12, 15].map(v => v + ' ' + mm), porolon: [2, 3, 5].map(v => v + ' ' + mm) },
    origin: origins, brand: ['Organ', 'Schmetz'],
    size: { chashky: ['70B', '75B', '75C', '80B', '80C', '85C'], vykriiky: ['XS', 'S', 'M', 'L', 'XL'] }
  };
  const D = {
    lace: [18, 15, 22, 4, 12].map(v => v + ' ' + cm), remnant: ['1,2 ' + 'м', '0,9 ' + 'м', '3 ' + 'м'],
    mesh: [['матова', 'матовая'], ['блискуча', 'блестящая'], ['в горошок', 'в горошек']],
    fabric: [['матова', 'матовая'], ['блискуча', 'блестящая'], ['в рубчик', 'в рубчик']],
    elastic: [['матова', 'матовая'], ['з рюшами', 'с рюшами'], ['з пікотом', 'с пико'], ['блискуча', 'блестящая']],
    hardware: [['металевий', 'металлический'], ['пластиковий', 'пластиковый'], ['з покриттям', 'с покрытием']],
    cups: [['круглі', 'круглые'], ['балконет', 'балконет'], ['бандо', 'бандо']],
    pattern: ['', ['класика', 'классика']], thread: ['5000 yd', '2500 yd'], bow: ['1,5 ' + cm, '2 ' + cm], kit: ['', ['базовий', 'базовый']],
    foam: ['', ['щільний', 'плотный']], tunnel: ['', ['м\'яка', 'мягкая']], needles: ['']
  };
  const perSub = { merezhyvo: 4, gumka: 4, furnitura: 3, sitka: 3, chashky: 3, vykriiky: 2, golky: 2 };
  // Відріз фіксованої довжини (м) для метражних груп — демо-значення
  const CUT = { merezhyvo: [1, 3, 5], gumka: [5, 10, 25], zalyshky: [1.2, 0.9, 3], tunelna: [5, 10], mikrofibra: [0.5, 1], trykotazh: [0.5, 1], sitka: [0.5, 1, 3], porolon: [0.5, 1] };
  TS.products = [];
  let n = 0;
  TS.categories.forEach((cat, ci) => {
    cat.subs.forEach((sub, si) => {
      const count = perSub[cat.key] || 2;
      for (let i = 0; i < count; i++) {
        n++;
        let attr = null;
        if (cat.attr) { const v = attrVals[cat.attr.key]; attr = pickL(Array.isArray(v) ? pick(v) : pick(v[cat.key])); }
        const single = ['pattern', 'needles', 'kit'].includes(cat.kind);
        const start = Math.floor(rnd() * colorKeys.length);
        const cc = single ? 1 : 2 + Math.floor(rnd() * 6);
        const colors = Array.from({ length: cc }, (_, k) => colorKeys[(start + k * 3) % colorKeys.length]);
        const base = cat.base[si] || cat.base[0];
        const price = Math.max(2, Math.round(base * (0.85 + rnd() * 0.4)));
        let suffix = '';
        if (cat.attr && cat.attr.key === 'brand') suffix = ' ' + attr + ' №' + pick(['70', '75', '80', '90']);
        else if (cat.attr && cat.attr.key !== 'origin') suffix = ' ' + attr;
        const dl = D[cat.kind] || [''];
        const model = pickL(dl[(i + si) % dl.length]);
        TS.products.push({
          id: 'p' + n, sku: String(3000 + ci * 137 + si * 23 + i * 7).padStart(5, '0'),
          cat: cat.key, sub: sub.key, kind: cat.kind,
          name: `${sub.name}${suffix} ${model}`.replace(/\s+/g, ' ').trim(),
          price, old: cat.key === 'zalyshky' ? Math.round(price * 1.6) : null,
          unit: cat.unit, metric: cat.unitKey === 'm',
          // довжина відрізу (1 шт) у метрах — заглушки; на бекенді це поле товару в адмінці
          len: cat.unitKey === 'm' ? (CUT[cat.key] || [1])[(i + si) % (CUT[cat.key] || [1]).length] : null,
          colors, attr,
          isNew: rnd() > 0.75, top: rnd() > 0.7, stock: rnd() > 0.12, added: n
        });
      }
    });
  });
  TS.catByKey = Object.fromEntries(TS.categories.map(c => [c.key, c]));
  TS.colorByKey = Object.fromEntries(TS.colors.map(c => [c.key, c]));
})();
