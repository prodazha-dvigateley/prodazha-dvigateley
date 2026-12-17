/* ============================================================
   DVIZHOK — логика сайта
   Тема, роутер разделов, каталог с фильтрами, слайд-шоу,
   корзина, заявки, личный кабинет, модалка, тосты
   ============================================================ */

/* ---------- Каталог двигателей ---------- */
const PRODUCTS = [
  {
    id: 'man-v8', name: 'MAN V8 дизель', type: 'Дизельный', cat: 'truck',
    filter: 'diesel', badge: { text: 'Хит продаж', cls: 'badge--hit' },
    specs: 'V8, 680 л.с., 3000 Н·м, common rail', price: 1250000,
    img: 'https://avatars.mds.yandex.net/i?id=68ea2cd6d0086eb585a419ce77eb67c4_l-5386437-images-thumbs&n=13',
    alt: 'V8 дизельный двигатель MAN TGX в разрезе'
  },
  {
    id: 'cummins-isb', name: 'Cummins ISB 6.7', type: 'Дизельный', cat: 'truck',
    filter: 'diesel', badge: null,
    specs: 'Р6, 6.7 л, 224 кВт, Euro 5', price: 890000,
    img: 'https://avatars.mds.yandex.net/i?id=3a9013ca8b1d295e3ca4bd519045c7e3_l-5220954-images-thumbs&n=13',
    alt: 'Рядный шестицилиндровый дизель Cummins ISB'
  },
  {
    id: 'cummins-isx', name: 'Cummins ISX 600', type: 'Дизельный', cat: 'truck',
    filter: 'diesel', badge: null,
    specs: 'Р6, 15 л, 600 л.с., магистральный тягач', price: 1980000,
    img: 'https://avatars.mds.yandex.net/i?id=37d2742b042bbb5a73a6b9e94ca47ac6_l-4546420-images-thumbs&n=13',
    alt: 'Дизель Cummins ISX 600'
  },
  {
    id: 'cummins-qsk', name: 'Cummins QSK38', type: 'Дизельный', cat: 'industrial',
    filter: 'diesel', badge: { text: 'Новинка', cls: 'badge--new' },
    specs: 'V12, 38 л, промышленная серия', price: 4350000,
    img: 'https://avatars.mds.yandex.net/i?id=a061f2da76b2440b8d5508f8048b69b6_l-10986596-images-thumbs&n=13',
    alt: 'Промышленный дизель Cummins QSK38'
  },
  {
    id: 'yamz-652', name: 'ЯМЗ-652', type: 'Дизельный', cat: 'truck',
    filter: 'diesel', badge: null,
    specs: 'Р6, 12.4 л, до 420 л.с., Евро-4/5', price: 1150000,
    img: 'https://avatars.mds.yandex.net/i?id=ee252f69a77482c8c49fa064ede3db964ef0880a-7174559-images-thumbs&ref=rim&n=33&w=300&h=200',
    alt: 'Дизельный двигатель ЯМЗ-652'
  },
  {
    id: 'yamz-5347', name: 'ЯМЗ-5347-10', type: 'Дизельный', cat: 'industrial',
    filter: 'diesel', badge: { text: 'Хит продаж', cls: 'badge--hit' },
    specs: 'Р4, 4.4 л, 240 л.с., лёгкая спецтехника', price: 720000,
    img: 'https://avatars.mds.yandex.net/i?id=a5866d49008dee46919302b7da8c9517_l-8497136-images-thumbs&n=13',
    alt: 'Дизельный двигатель ЯМЗ-5347-10'
  },
  {
    id: 'mahindra', name: 'Mahindra Enforcer DC', type: 'Дизельный', cat: 'truck',
    filter: 'diesel', badge: null,
    specs: 'Р4, 2.2 л, пикапы Mahindra', price: 340000,
    img: 'IMG_MAHINDRA',
    alt: 'Дизельный двигатель Mahindra Enforcer'
  },
  {
    id: 'italy-v8', name: 'Итальянский V8 7.7 (промышленный)', type: 'Дизельный', cat: 'industrial',
    filter: 'diesel', badge: null,
    specs: 'V8, 7.7 л, для промышленных установок', price: 860000,
    img: 'https://avatars.mds.yandex.net/i?id=b96fa3a553121d9956b5f4e14bd01e05_l-5213980-images-thumbs&n=13',
    alt: 'Итальянский V8 двигатель для промышленных работ'
  },
  {
    id: 'mustang-50', name: 'Ford 5.0 V8 Coyote Supercharged', type: 'Бензиновый', cat: 'auto',
    filter: 'petrol', badge: { text: 'Хит продаж', cls: 'badge--hit' },
    specs: 'V8, 5.0 л, 460+ л.с., twin-turbo проект', price: 760000,
    img: 'https://avatars.mds.yandex.net/i?id=fa514ee3f9945c08dd6b1c57201e4e8b_l-4034294-images-thumbs&n=13',
    alt: 'V8 Ford Mustang 5.0 с двумя турбинами'
  },
  {
    id: 'bmw-m43', name: 'BMW M43 (E36 316)', type: 'Бензиновый', cat: 'auto',
    filter: 'petrol', badge: null,
    specs: 'Р4, 1.6 л, 102 л.с., моторный отсек E36', price: 145000,
    img: 'https://avatars.mds.yandex.net/i?id=e6a46b883b01cdb78377c1746077fef6_l-5220865-images-thumbs&n=13',
    alt: 'Моторный отсек BMW E36 316'
  },
  {
    id: 'hilux-2jz', name: 'Toyota Supra', type: 'Бензиновый', cat: 'auto',
    filter: 'petrol', badge: { text: 'Новинка', cls: 'badge--new' },
    specs: 'Р6, 3.0 л, атмосферный, контрактный', price: 420000,
    img: 'https://avatars.mds.yandex.net/i?id=324c0e64775533627f2a85b3f715be39_l-8497035-images-thumbs&n=13',
    alt: 'Двигатель Toyota 2JZ, установленный в Hilux'
  },
  {
    id: 'cresta-1g', name: 'Toyota 1G (Cresta GX71)', type: 'Бензиновый', cat: 'auto',
    filter: 'petrol', badge: null,
    specs: 'Р6, 2.0 л, EFI, контракт из Японии', price: 235000,
    img: 'IMG_CRESTA',
    alt: 'Двигатель Toyota Cresta GX71'
  },
  {
    id: 'zil-130', name: 'ЗИЛ-130 V8', type: 'Бензиновый', cat: 'truck',
    filter: 'retro', badge: null,
    specs: 'V8, 6.0 л, 150 л.с., легенда грузовиков', price: 285000,
    img: 'IMG_VINTAGE',
    alt: 'Классический автомобильный двигатель'
  },
  {
    id: 'zmz-53', name: 'ЗМЗ-53 (ГАЗ-53)', type: 'Бензиновый', cat: 'truck',
    filter: 'retro', badge: null,
    specs: 'V8, 4.25 л, 115 л.с., алюминиевый блок', price: 165000,
    img: 'IMG_GAZ53',
    alt: 'Двигатель ГАЗ-53 (ЗМЗ-53)'
  },
  {
    id: 'rover-v8', name: 'Rover 3.5 V8 (P4)', type: 'Бензиновый', cat: 'auto',
    filter: 'retro', badge: null,
    specs: 'V8, 3.5 л, алюминиевый блок, классика', price: 390000,
    img: 'IMG_ROVER',
    alt: 'Двигатель Rover P4'
  },
  {
    id: 'vauxhall-2300', name: 'Vauxhall 2.3 HS (Chevette)', type: 'Бензиновый', cat: 'auto',
    filter: 'retro', badge: null,
    specs: 'Р4, 2.3 л, раллийная версия HS', price: 260000,
    img: 'IMG_VAUXHALL',
    alt: 'Двигатель Vauxhall Chevette 2300 HS'
  },
  {
    id: 'mgb-v8', name: 'MG B GT V8', type: 'Бензиновый', cat: 'auto',
    filter: 'retro', badge: { text: 'Новинка', cls: 'badge--new' },
    specs: 'V8, 3.5 л, родстер 1970-х', price: 540000,
    img: 'IMG_MGB',
    alt: 'Двигатель MG B GT V8'
  },
  {
    id: 'morris-a', name: 'Morris Minor A-Series', type: 'Бензиновый', cat: 'auto',
    filter: 'retro', badge: null,
    specs: 'Р4, 948 см³, классика UK', price: 98000,
    img: 'IMG_MORRIS',
    alt: 'Двигатель Morris Minor'
  },
  {
    id: 'bmw-boxer', name: 'BMW Boxer (R-серия)', type: 'Бензиновый',
    cat: 'moto', filter: 'petrol', badge: null,
    specs: 'Оппозитный 2, воздушное охлаждение, R-мотоциклы', price: 210000,
    img: 'https://avatars.mds.yandex.net/i?id=7056a649ef2f1d8ca9c52573911a2302_l-5267897-images-thumbs&n=13',
    alt: 'Оппозитный двигатель BMW Boxer'
  },
  {
    id: 'harley-twin-cam', name: 'Harley-Davidson Twin Cam 88', type: 'Бензиновый',
    cat: 'moto', filter: 'petrol', badge: { text: 'Хит продаж', cls: 'badge--hit' },
    specs: 'V2, 1450 см³, Big Twin, круизеры', price: 380000,
    img: 'https://avatars.mds.yandex.net/i?id=b8bc6874c1f69d5044cc133b76d9960c_l-5239620-images-thumbs&n=13',
    alt: 'V-twin двигатель Harley-Davidson Twin Cam'
  },
  {
    id: 'harley-shovelhead', name: 'Harley-Davidson Shovelhead 1340', type: 'Бензиновый',
    cat: 'moto', filter: 'retro', badge: { text: 'Новинка', cls: 'badge--new' },
    specs: 'V2, 1340 см³, 1979 г., классика', price: 460000,
    img: 'https://avatars.mds.yandex.net/i?id=0a8dc426a82145826db66196266b5fdd_l-5499480-images-thumbs&n=13',
    alt: 'Двигатель Harley-Davidson Shovelhead 1340'
  }
];

/* Ссылки на фото (Wikimedia Commons, свободные лицензии) */
const IMG = {
  IMG_MAN:        'https://commons.wikimedia.org/wiki/Special:FilePath/Cutaway%20of%20a%20MAN%20V8%20Diesel%20engine.jpg?width=640',
  IMG_CUMMINS_LKW:'https://commons.wikimedia.org/wiki/Special:FilePath/Cummins%20Engine%20%28LKW%29.jpg?width=640',
  IMG_ISX:        'https://commons.wikimedia.org/wiki/Special:FilePath/Cummins%20ISX%20600%20engine.jpg?width=640',
  IMG_QSK:        'https://commons.wikimedia.org/wiki/Special:FilePath/Cummins%20diesel%20engine%20QSK38%20IMO%20III.JPG?width=640',
  IMG_YAMZ652:    'https://commons.wikimedia.org/wiki/Special:FilePath/YaMZ-652%20engine.jpg?width=640',
  IMG_YAMZ534:    'https://commons.wikimedia.org/wiki/Special:FilePath/YaMZ-5347-10%20-%20TVM2012ch2p3photo074.jpg?width=640',
  IMG_MAHINDRA:   'https://commons.wikimedia.org/wiki/Special:FilePath/Mahindra%20Enforcer%20DC%20Engine.jpg?width=640',
  IMG_ITALY8:     'https://commons.wikimedia.org/wiki/Special:FilePath/13%20-%20ITALY%20-%20V8%20italian%20engine%207700%20cc%20for%20industrial%20works%20-%20Made%20in%20Italy.jpg?width=640',
  IMG_MUSTANG_S:  'https://commons.wikimedia.org/wiki/Special:FilePath/Motor%20de%20Mustang%205.0%20customizado%20con%20Twin%20Turbo.jpg?width=500',
  IMG_BMW:        'https://commons.wikimedia.org/wiki/Special:FilePath/Bmw%20316%20e36%20engine%20bay-2.jpg?width=640',
  IMG_HILUX:      'https://commons.wikimedia.org/wiki/Special:FilePath/2WD%20Hilux%202JZ.jpg?width=640',
  IMG_CRESTA:     'https://commons.wikimedia.org/wiki/Special:FilePath/Toyota%20E-GX71%20Cresta%20Super%20Lucent%202000%20EFI%20%2824042109153%29.jpg?width=640',
  IMG_VINTAGE:    'https://commons.wikimedia.org/wiki/Special:FilePath/Vintage%20Car%20Engine%20%282537131655%29.jpg?width=640',
  IMG_GAZ53:      'https://commons.wikimedia.org/wiki/Special:FilePath/%D0%94%D0%B2%D0%B8%D0%B3%D0%B0%D1%82%D0%B5%D0%BB%D1%8C%20%D0%93%D0%90%D0%97-53%20%D1%841.jpg?width=640',
  IMG_ROVER:      'https://commons.wikimedia.org/wiki/Special:FilePath/Rover%20P4%20%28555%20NTO%29%20engine%20-%203%20May%202026.jpg?width=640',
  IMG_VAUXHALL:   'https://commons.wikimedia.org/wiki/Special:FilePath/Vauxhall%20Chevette%202300%20HS%20%28UTS%20288S%29%20engine%20-%2022%20March%202026.jpg?width=640',
  IMG_MGB:        'https://commons.wikimedia.org/wiki/Special:FilePath/MG%20B%20GT%20V8%20%28JMX%20380N%29%20engine%20-%2022%20March%202026.jpg?width=640',
  IMG_MORRIS:     'https://commons.wikimedia.org/wiki/Special:FilePath/Morris%20Minor%20%2831%20UYC%29%20-%20engine%20-%207%20June%202026.jpg?width=640',
  IMG_BMW_BOXER:  'https://commons.wikimedia.org/wiki/Special:FilePath/BMW%20Boxer%20Motorcycle%20in%20Madrid%2C%20photograph%20of%20the%20Boxer%20Engine%20in%20color.JPG?width=640',
  IMG_HD_TWINCAM: 'https://commons.wikimedia.org/wiki/Special:FilePath/Harley-Davidson%20Twin%20Cam-engine.jpg?width=640',
  IMG_SHOVELHEAD: 'https://commons.wikimedia.org/wiki/Special:FilePath/Moteur%20shovelhead%201340%20cm3%20de%201979.jpg?width=640'
};

/* ---------- Характеристики и описания товаров ----------
   Поля desc / power (л.с.) / vol (л) / year (год) используются
   фильтрами каталога и описанием в карточке. Числа примерные —
   поправьте под свои позиции. Фото и цены не трогаем. */
const EXTRAS = {
  'man-v8':            { power: 680, vol: 16.2, year: 2016, desc: 'Тяговитый V8 для магистральных тягачей: 3000 Н·м момента, common rail. Проверен компрессией, готов к установке.' },
  'cummins-isb':       { power: 305, vol: 6.7,  year: 2018, desc: 'Рабочая лошадка для среднетоннажников и спецтехники. Euro 5, стабильная компрессия по всем цилиндрам.' },
  'cummins-isx':       { power: 600, vol: 15.0, year: 2015, desc: 'Флагманский дизель для магистральных тягачей. Большой ресурс, видеоотчёт о работе прилагается.' },
  'cummins-qsk':       { power: 1450, vol: 38.0, year: 2019, desc: 'Промышленный V12 для судов, буровых и генераторов. Тяжёлый режим работы — не для шоссе.' },
  'yamz-652':          { power: 420, vol: 12.4, year: 2014, desc: 'Классический ЯМЗ для грузовиков и самосвалов. Запчасти есть в любом городе, ремонт предсказуем.' },
  'yamz-5347':         { power: 240, vol: 4.4,  year: 2017, desc: 'Современный Р4 для лёгкой спецтехники и среднетоннажников. Евро-4/5, расход умеренный.' },
  'mahindra':          { power: 140, vol: 2.2,  year: 2019, desc: 'Экономичный дизель для пикапов Mahindra Enforcer. Компактный и простой в обслуживании.' },
  'italy-v8':          { power: 330, vol: 7.7,  year: 2012, desc: 'Итальянский промышленный V8 — для насосных станций, генераторов и компрессоров.' },
  'mustang-50':        { power: 460, vol: 5.0,  year: 2018, desc: 'Coyote V8 с наддувом — для свап-проектов и хот-родов. Звук и тяга, о которых мечтают.' },
  'bmw-m43':           { power: 102, vol: 1.6,  year: 1996, desc: 'Простой и неубиваемый Р4 для BMW E36. Идеален для восстановления или донорства.' },
  'hilux-2jz':         { power: 220, vol: 3.0,  year: 2001, desc: 'Легендарный 2JZ — контрактный, без пробега по РФ. Для свапа в Hilux и не только.' },
  'cresta-1g':         { power: 135, vol: 2.0,  year: 1990, desc: 'Классическая рядная шестёрка Toyota с EFI. Контракт из Японии, состояние отличное.' },
  'zil-130':           { power: 150, vol: 6.0,  year: 1978, desc: 'Легенда советских грузовиков. Отреставрирован, компрессия в норме, документы в порядке.' },
  'zmz-53':            { power: 115, vol: 4.25, year: 1985, desc: 'Алюминиевый блок ЗМЗ-53 для ГАЗ-53. Небольшой вес, простое устройство, вечный ремонт.' },
  'rover-v8':          { power: 155, vol: 3.5,  year: 1975, desc: 'Лёгкий алюминиевый V8 — для классики Rover P4 и ранних Land Rover. Редкий экземпляр.' },
  'vauxhall-2300':     { power: 115, vol: 2.3,  year: 1979, desc: 'Раллийная версия HS двигателя Chevette. Для реставрации и исторического спорта.' },
  'mgb-v8':            { power: 137, vol: 3.5,  year: 1973, desc: 'V8 в родстере MG B GT — британская классика 1970-х с правильным звуком.' },
  'morris-a':          { power: 37,  vol: 0.95, year: 1962, desc: 'Крошечный A-Series для Morris Minor. Для аккуратной реставрации и спокойных поездок.' },
  'bmw-boxer':         { power: 90,  vol: 1.2,  year: 2005, desc: 'Оппозитный BMW Boxer с воздушным охлаждением — тот самый характер мотоциклов R-серии.' },
  'harley-twin-cam':   { power: 78,  vol: 1.45, year: 2003, desc: 'Big Twin 88 куб. дюймов — круизерная классика Harley-Davidson. Низовой момент, характерный бас.' },
  'harley-shovelhead': { power: 66,  vol: 1.34, year: 1979, desc: 'Shovelhead 1340 1979 года — культовый мотор для кастом-проектов и бобберов.' }
};
PRODUCTS.forEach(p => { const e = EXTRAS[p.id]; if (e) Object.assign(p, e); });

/* ---------- Тема ---------- */
const themeToggle = document.getElementById('themeToggle');
function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  try { localStorage.setItem('dvizhok-theme', theme); } catch (e) {}
}
themeToggle.addEventListener('click', () => {
  const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  setTheme(next);
});

/* ---------- Прелоадер ---------- */
window.addEventListener('load', () => {
  setTimeout(() => {
    const pre = document.getElementById('preloader');
    if (pre) pre.classList.add('is-hidden');
  }, 1400);
});

/* ---------- Роутер разделов ---------- */
const PAGES = ['home', 'catalog', 'request', 'account', 'product', 'delivery'];
const TITLES = {
  home: 'DVIZHOK — двигатели любых типов: бензиновые, дизельные, ретро',
  catalog: 'Каталог двигателей — DVIZHOK',
  request: 'Заявка на подбор — DVIZHOK',
  delivery: 'Доставка — DVIZHOK',
  account: 'Личный кабинет — DVIZHOK',
  product: 'Двигатель — DVIZHOK'
};

function parseHash() {
  let h = location.hash.replace(/^#/, '');
  if (!h) h = 'home';
  const [path, query] = h.split('?');
  const page = PAGES.includes(path) ? path : 'home';
  const params = {};
  if (query) {
    query.split('&').forEach(pair => {
      const [k, v] = pair.split('=');
      if (k) params[decodeURIComponent(k)] = decodeURIComponent(v || '');
    });
  }
  return { page, params };
}

function navigate() {
  const { page, params } = parseHash();
  document.querySelectorAll('.page').forEach(s => s.classList.toggle('is-active', s.id === 'page-' + page));
  document.querySelectorAll('.nav__link[data-route]').forEach(a => a.classList.toggle('is-active', a.dataset.route === page));
  document.title = TITLES[page] || TITLES.home;
  closeMobileNav();
  window.scrollTo(0, 0);
  if (page === 'catalog') applyParamsToFilters(params);
  if (page === 'account') renderAccount();
  if (page === 'product') renderProductPage(params.id);
}

window.addEventListener('hashchange', navigate);

/* ---------- Мобильное меню ---------- */
const burger = document.getElementById('burger');
const navEl = document.getElementById('nav');
function closeMobileNav() {
  if (burger) burger.classList.remove('is-open');
  if (navEl) navEl.classList.remove('is-open');
}
if (burger) {
  burger.addEventListener('click', () => {
    burger.classList.toggle('is-open');
    navEl.classList.toggle('is-open');
  });
  navEl.addEventListener('click', (e) => {
    if (e.target.closest('.nav__link')) closeMobileNav();
  });
}

/* ---------- Каталог с фильтрами ---------- */
const grid = document.getElementById('grid');
const catalogEmpty = document.getElementById('catalogEmpty');
const catCount = document.getElementById('catCount');
const FILTER_NAMES = { all: 'Все', petrol: 'Бензиновый', diesel: 'Дизельный', retro: 'Ретро' };
const CAT_NAMES = { auto: 'Автомобили', moto: 'Мотоциклы', truck: 'Грузовые', industrial: 'Спецтехника' };

const F = {
  q: '', cat: 'all', type: 'all',
  priceMin: null, priceMax: null,
  powerMin: null, powerMax: null,
  volMin: null, volMax: null,
  yearMin: null, yearMax: null,
  sort: 'name-asc'
};

function money(n) {
  return n.toLocaleString('ru-RU') + ' ₽';
}

function num(id) {
  const el = document.getElementById(id);
  if (!el) return null;
  const v = el.value.trim().replace(',', '.');
  return v === '' ? null : parseFloat(v);
}

function filteredProducts() {
  let list = PRODUCTS.filter(p => {
    if (F.cat !== 'all' && p.cat !== F.cat) return false;
    if (F.type !== 'all' && p.filter !== F.type) return false;
    if (F.q && !(p.name + ' ' + p.specs + ' ' + (p.desc || '')).toLowerCase().includes(F.q)) return false;
    if (F.priceMin !== null && p.price < F.priceMin) return false;
    if (F.priceMax !== null && p.price > F.priceMax) return false;
    if (F.powerMin !== null && p.power < F.powerMin) return false;
    if (F.powerMax !== null && p.power > F.powerMax) return false;
    if (F.volMin !== null && p.vol < F.volMin) return false;
    if (F.volMax !== null && p.vol > F.volMax) return false;
    if (F.yearMin !== null && p.year < F.yearMin) return false;
    if (F.yearMax !== null && p.year > F.yearMax) return false;
    return true;
  });
  const [key, dir] = F.sort.split('-');
  list.sort((a, b) => dir === 'desc' ? b[key] - a[key] : a[key] - b[key]);
  if (key === 'name') list.sort((a, b) => dir === 'desc' ? b.name.localeCompare(a.name) : a.name.localeCompare(b.name));
  return list;
}

function renderProducts() {
  const list = filteredProducts();
  catalogEmpty.hidden = list.length > 0;
  catCount.textContent = 'Найдено: ' + list.length;
  grid.innerHTML = list.map(p => `
    <article class="product-card" data-id="${p.id}">
      <div class="product-card__photo">
        <div class="product-card__badges">
          ${p.badge ? `<span class="badge ${p.badge.cls}">${p.badge.text}</span>` : ''}
          <span class="badge">${FILTER_NAMES[p.filter]}</span>
          <span class="badge badge--info">${CAT_NAMES[p.cat]}</span>
        </div>
        <img src="${IMG[p.img] || p.img}" alt="${p.alt}" loading="lazy">
      </div>
      <div class="product-card__body">
        <span class="product-card__type">${p.type} · ${CAT_NAMES[p.cat]}</span>
        <h3 class="product-card__name">${p.name}</h3>
        <span class="product-card__specs">${p.specs}</span>
        <p class="product-card__desc">${p.desc || ''}</p>
        <div class="product-card__meta">
          <span><b>${p.power}</b> л.с.</span>
          <span><b>${p.vol}</b> л</span>
          <span><b>${p.year}</b> г.</span>
        </div>
        <div class="product-card__price"><b>${money(p.price)}</b></div>
        <button type="button" class="btn btn--primary btn-add" data-id="${p.id}">В корзину</button>
      </div>
    </article>
  `).join('');
}

function bindFilters() {
  const onInput = () => {
    F.q = document.getElementById('fq').value.trim().toLowerCase();
    F.cat = document.getElementById('fCat').value;
    F.type = document.getElementById('fType').value;
    F.priceMin = num('fPriceMin'); F.priceMax = num('fPriceMax');
    F.powerMin = num('fPowerMin'); F.powerMax = num('fPowerMax');
    F.volMin = num('fVolMin');     F.volMax = num('fVolMax');
    F.yearMin = num('fYearMin');   F.yearMax = num('fYearMax');
    F.sort = document.getElementById('fSort').value;
    renderProducts();
  };
  document.querySelectorAll('.filters-panel input, .filters-panel select').forEach(el => {
    el.addEventListener('input', onInput);
  });
  document.getElementById('fReset').addEventListener('click', () => {
    document.querySelectorAll('.filters-panel input').forEach(el => { el.value = ''; });
    document.getElementById('fCat').value = 'all';
    document.getElementById('fType').value = 'all';
    document.getElementById('fSort').value = 'name-asc';
    onInput();
    showToast('Фильтры сброшены');
  });
}

function applyParamsToFilters(params) {
  const catEl = document.getElementById('fCat');
  const typeEl = document.getElementById('fType');
  if (params.cat && CAT_NAMES[params.cat] && catEl) catEl.value = params.cat;
  if (params.filter && FILTER_NAMES[params.filter] && typeEl) typeEl.value = params.filter;
  if (params.cat || params.filter) renderProducts();
}

bindFilters();
renderProducts();

/* ---------- Слайд-шоу товаров ---------- */
const SLIDER_IDS = ['man-v8', 'mustang-50', 'harley-twin-cam', 'hilux-2jz', 'cummins-qsk', 'harley-shovelhead'];
const slider = document.getElementById('slider');

if (slider) {
  const sliderTrack = document.getElementById('sliderTrack');
  const sliderDots = document.getElementById('sliderDots');
  const slides = SLIDER_IDS.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean);

  const slideEls = [];
  sliderTrack.innerHTML = slides.map(p => `
    <div class="slider__slide" data-id="${p.id}">
      <img src="${IMG[p.img] || p.img}" alt="${p.alt}" loading="lazy">
      <div class="slider__caption">
        ${p.badge ? `<span class="badge ${p.badge.cls}">${p.badge.text}</span>` : ''}
        <h3>${p.name}</h3>
        <p>${p.specs}</p>
        <div class="slider__bottom">
          <b>${money(p.price)}</b>
          <button type="button" class="btn btn--primary btn--sm btn-add" data-id="${p.id}">В корзину</button>
        </div>
      </div>
    </div>
  `).join('');
  sliderTrack.querySelectorAll('.slider__slide').forEach(el => slideEls.push(el));
  sliderDots.innerHTML = slides.map((_, i) => `<button type="button" class="slider__dot" data-i="${i}" aria-label="Слайд ${i + 1}"></button>`).join('');

  let slideIndex = 0;
  let slideTimer = null;

  function goToSlide(i) {
    slideIndex = (i + slides.length) % slides.length;
    sliderTrack.style.transform = `translateX(-${slideIndex * 100}%)`;
    slideEls.forEach((el, n) => el.classList.toggle('is-active', n === slideIndex));
    sliderDots.querySelectorAll('.slider__dot').forEach((d, n) => d.classList.toggle('is-active', n === slideIndex));
  }
  function startAuto() {
    stopAuto();
    slideTimer = setInterval(() => goToSlide(slideIndex + 1), 5000);
  }
  function stopAuto() {
    if (slideTimer) { clearInterval(slideTimer); slideTimer = null; }
  }

  document.getElementById('sliderPrev').addEventListener('click', () => { goToSlide(slideIndex - 1); startAuto(); });
  document.getElementById('sliderNext').addEventListener('click', () => { goToSlide(slideIndex + 1); startAuto(); });
  sliderDots.addEventListener('click', (e) => {
    const dot = e.target.closest('.slider__dot');
    if (dot) { goToSlide(+dot.dataset.i); startAuto(); }
  });

  slider.addEventListener('mouseenter', stopAuto);
  slider.addEventListener('mouseleave', startAuto);

  let touchX = null;
  slider.addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; stopAuto(); }, { passive: true });
  slider.addEventListener('touchend', (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 40) goToSlide(slideIndex + (dx < 0 ? 1 : -1));
    touchX = null;
    startAuto();
  });

  goToSlide(0);
  startAuto();
}

/* ---------- Заявки (общее хранилище) ---------- */
const REQUESTS_KEY = 'dvizhok-requests';

function loadRequests() {
  try { return JSON.parse(localStorage.getItem(REQUESTS_KEY)) || []; } catch (e) { return []; }
}
function saveRequest(req) {
  const all = loadRequests();
  all.unshift(req);
  try { localStorage.setItem(REQUESTS_KEY, JSON.stringify(all)); } catch (e) {}
}
function reqNumber() {
  return 'DVZ-' + Math.floor(1000 + Math.random() * 9000);
}

/* ---------- Корзина ---------- */
const CART_KEY = 'dvizhok-cart';
let cart = [];
try { cart = JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch (e) { cart = []; }

const cartEl = document.getElementById('cart');
const cartOverlay = document.getElementById('cartOverlay');
const cartCount = document.getElementById('cartCount');
const cartItems = document.getElementById('cartItems');
const cartEmpty = document.getElementById('cartEmpty');
const cartTotal = document.getElementById('cartTotal');
const cartCheckout = document.getElementById('cartCheckout');
const cartHint = document.getElementById('cartHint');

function saveCart() {
  try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {}
}

function findProduct(id) { return PRODUCTS.find(p => p.id === id); }

function updateCartUI() {
  const count = cart.reduce((s, i) => s + i.qty, 0);
  cartCount.textContent = count;
  cartEmpty.hidden = cart.length > 0;
  cartItems.innerHTML = cart.map(item => {
    const p = findProduct(item.id);
    if (!p) return '';
    return `
      <div class="cart-item" data-id="${item.id}">
        <img class="cart-item__img" src="${IMG[p.img] || p.img}" alt="${p.alt}">
        <div>
          <div class="cart-item__name">${p.name}</div>
          <div class="cart-item__price">${money(p.price)} × ${item.qty} = ${money(p.price * item.qty)}</div>
        </div>
        <div class="cart-item__controls">
          <button type="button" class="stepper" data-act="minus">−</button>
          <span class="cart-item__qty">${item.qty}</span>
          <button type="button" class="stepper" data-act="plus">+</button>
          <button type="button" class="cart-item__del" data-act="del" aria-label="Удалить">✕</button>
        </div>
      </div>`;
  }).join('');
  const total = cart.reduce((s, i) => {
    const p = findProduct(i.id);
    return p ? s + p.price * i.qty : s;
  }, 0);
  cartTotal.textContent = money(total);
  const ready = cart.length > 0;
  cartCheckout.disabled = !ready;
  cartHint.textContent = ready ? 'Заявка отправляется менеджеру отдела продаж' : 'Добавьте двигатели, чтобы оформить заявку';
}

function addToCart(id, qty) {
  qty = Math.max(1, parseInt(qty, 10) || 1);
  const item = cart.find(i => i.id === id);
  if (item) item.qty += qty; else cart.push({ id, qty });
  saveCart();
  updateCartUI();
  cartCount.classList.remove('bump');
  void cartCount.offsetWidth;
  cartCount.classList.add('bump');
  const p = findProduct(id);
  showToast(qty > 1 ? `«${p.name}» × ${qty} — добавлено в корзину` : `«${p.name}» добавлен в корзину`);
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  updateCartUI();
  const p = findProduct(id);
  showToast(`«${p.name}» удалён из корзины`, 'error');
}

document.addEventListener('click', (e) => {
  const addBtn = e.target.closest('.btn-add');
  if (addBtn) {
    addToCart(addBtn.dataset.id);
    addBtn.textContent = '✓ Добавлен';
    setTimeout(() => { addBtn.textContent = 'В корзину'; }, 1200);
    return;
  }
  const stepper = e.target.closest('.stepper, .cart-item__del');
  if (stepper) {
    const row = stepper.closest('.cart-item');
    const item = cart.find(i => i.id === row.dataset.id);
    if (!item) return;
    if (stepper.dataset.act === 'plus') item.qty += 1;
    if (stepper.dataset.act === 'minus') item.qty -= 1;
    if (stepper.dataset.act === 'del' || item.qty <= 0) { removeFromCart(row.dataset.id); return; }
    saveCart();
    updateCartUI();
  }
});

function openCart() {
  cartEl.classList.add('is-open');
  cartOverlay.hidden = false;
  requestAnimationFrame(() => cartOverlay.classList.add('is-visible'));
  document.body.classList.add('cart-open');
}
function closeCart() {
  cartEl.classList.remove('is-open');
  cartOverlay.classList.remove('is-visible');
  setTimeout(() => { cartOverlay.hidden = true; }, 300);
  document.body.classList.remove('cart-open');
}
document.getElementById('cartBtn').addEventListener('click', openCart);
document.getElementById('cartClose').addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

/* Оформление заявки из корзины */
document.getElementById('cartCheckout').addEventListener('click', () => {
  const nameField = document.getElementById('cartName').closest('.field');
  const phoneField = document.getElementById('cartPhone').closest('.field');
  const name = document.getElementById('cartName').value.trim();
  const phone = document.getElementById('cartPhone').value.trim();
  let ok = true;
  nameField.classList.toggle('is-error', !name); if (!name) ok = false;
  phoneField.classList.toggle('is-error', phone.replace(/\D/g, '').length < 10); if (phone.replace(/\D/g, '').length < 10) ok = false;
  if (!ok) return;

  const total = cart.reduce((s, i) => s + findProduct(i.id).price * i.qty, 0);
  const num = reqNumber();
  const summary = cart.map(i => {
    const p = findProduct(i.id);
    return p ? `${p.name} × ${i.qty}` : '';
  }).filter(Boolean).join('; ');
  saveRequest({ num, date: new Date().toLocaleString('ru-RU'), name, phone, type: 'Заявка из корзины', text: summary, total });
  openModal('Заявка ' + num + ' принята!',
    `Спасибо, ${name}! Менеджер перезвонит по номеру ${phone}. Сумма заявки: ${money(total)}.`);
  cart = [];
  saveCart();
  updateCartUI();
  document.getElementById('cartName').value = '';
  document.getElementById('cartPhone').value = '';
  [nameField, phoneField].forEach(f => f.classList.remove('is-error'));
  closeCart();
});

/* ---------- Форма заявки на подбор ---------- */
const requestForm = document.getElementById('requestForm');
if (requestForm) {
  requestForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('rfName');
    const phone = document.getElementById('rfPhone');
    const car = document.getElementById('rfCar');
    let ok = true;
    const checks = [
      [name, name.value.trim().length > 0],
      [phone, phone.value.replace(/\D/g, '').length >= 10],
      [car, car.value.trim().length > 0]
    ];
    checks.forEach(([input, valid]) => {
      input.closest('.field').classList.toggle('is-error', !valid);
      if (!valid) ok = false;
    });
    if (!ok) { showToast('Проверьте поля, выделенные красным', 'error'); return; }
    const num = reqNumber();
    const type = document.getElementById('rfType').value;
    const engine = document.getElementById('rfEngine').value;
    const comment = document.getElementById('rfComment').value.trim();
    const text = `Тип техники: ${type}. Двигатель: ${engine}. ${car.value.trim()}${comment ? '. ' + comment : ''}`;
    saveRequest({ num, date: new Date().toLocaleString('ru-RU'), name: name.value.trim(), phone: phone.value.trim(), type: 'Заявка на подбор', text, total: null });
    openModal('Заявка ' + num + ' принята!', 'Мы свяжемся с вами в течение рабочего дня и пришлём КП на подбор двигателя.');
    e.target.reset();
    checks.forEach(([input]) => input.closest('.field').classList.remove('is-error'));
  });
}

/* ---------- Калькулятор доставки ---------- */
const DLV_TARIFFS = {
  tyumen: { term: [0, 0, 0, 0],        door: [0, 0, 0, 0],        days: 'сегодня — завтра' },
  ural:   { term: [3000, 4800, 8500, 15000],  door: [4500, 6300, 10000, 16500],  days: '1–3 дня' },
  europe: { term: [5000, 8000, 14000, 24000], door: [6500, 9500, 15500, 25500],  days: '3–5 дней' },
  dv:     { term: [9000, 14000, 26000, 45000], door: [10500, 15500, 27500, 46500], days: '5–7 дней' }
};

const dlvCalc = document.getElementById('dlvCalc');
if (dlvCalc) {
  const dcZone = document.getElementById('dcZone');
  const dcWeight = document.getElementById('dcWeight');
  const dcMode = document.getElementById('dcMode');
  const dcPrice = document.getElementById('dcPrice');
  const dcDays = document.getElementById('dcDays');
  const dcCartBtn = document.getElementById('dcCartBtn');

  function calcDelivery() {
    const wMap = { w1: 0, w2: 1, w3: 2, w4: 3 };
    const t = DLV_TARIFFS[dcZone.value];
    const w = wMap[dcWeight.value] || 0;
    let price;
    if (dcMode.value === 'self') {
      price = 0;
    } else {
      price = (dcMode.value === 'door' ? t.door : t.term)[w];
    }
    dcPrice.textContent = price === 0 ? 'Бесплатно' : money(price);
    dcDays.textContent = dcMode.value === 'self' ? 'со склада в Тюмени' : t.days;

    if (cart.length) {
      dcCartBtn.textContent = 'Перейти в корзину';
      dcCartBtn.dataset.action = 'cart';
    } else {
      dcCartBtn.textContent = 'Выбрать двигатель';
      dcCartBtn.dataset.action = 'catalog';
    }
  }

  [dcZone, dcWeight, dcMode].forEach(sel => sel.addEventListener('change', calcDelivery));

  dcCartBtn.addEventListener('click', () => {
    if (dcCartBtn.dataset.action === 'cart') {
      openCart();
    } else {
      location.hash = '#catalog';
    }
  });

  calcDelivery();
}

/* ---------- Модалка ---------- */
const modalOverlay = document.getElementById('modalOverlay');
function openModal(title, text) {
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalText').textContent = text;
  modalOverlay.hidden = false;
  document.body.classList.add('modal-open');
}
function closeModal() {
  modalOverlay.hidden = true;
  document.body.classList.remove('modal-open');
}
document.getElementById('modalClose').addEventListener('click', closeModal);
document.getElementById('modalOk').addEventListener('click', closeModal);
modalOverlay.addEventListener('click', (e) => { if (e.target === modalOverlay) closeModal(); });

/* ---------- Страница товара ---------- */
function productSku(p) {
  return 'DVZ-' + p.id.toUpperCase().replace(/[^A-Z0-9]+/g, '-');
}

function renderProductPage(id) {
  const crumbs = document.getElementById('pdCrumbs');
  const box = document.getElementById('pdContent');
  const p = findProduct(id);
  if (!p) {
    crumbs.innerHTML = '<a href="#catalog">Каталог</a><span>/</span><span>Товар не найден</span>';
    box.innerHTML = `
      <div class="pd-empty">
        <h2>Такого двигателя нет в каталоге</h2>
        <p class="muted">Возможно, позицию продали или ссылка устарела.</p>
        <a href="#catalog" class="btn btn--primary">Вернуться в каталог</a>
      </div>`;
    document.title = 'Товар не найден — DVIZHOK';
    return;
  }

  document.title = p.name + ' — DVIZHOK';
  crumbs.innerHTML = `
    <a href="#catalog">Каталог</a><span>/</span>
    <a href="#catalog?cat=${p.cat}">${CAT_NAMES[p.cat]}</a><span>/</span>
    <span>${p.name}</span>`;

  const similar = PRODUCTS.filter(x => x.cat === p.cat && x.id !== p.id).slice(0, 4);

  box.innerHTML = `
    <div class="pd">
      <div class="pd__photo">
        <span class="pd__stock">В наличии</span>
        <div class="pd__badges">
          ${p.badge ? `<span class="badge ${p.badge.cls}">${p.badge.text}</span>` : ''}
          <span class="badge">${FILTER_NAMES[p.filter]}</span>
        </div>
        <img src="${IMG[p.img] || p.img}" alt="${p.alt}">
      </div>
      <div class="pd__info">
        <span class="pd__sku">SKU: ${productSku(p)}</span>
        <h1 class="pd__name">${p.name}</h1>
        <div class="pd__price">${money(p.price)}</div>
        <p class="pd__desc">${p.desc || p.specs}</p>
        <div class="pd__buy">
          <div class="pd__qty">
            <button type="button" id="pdMinus" aria-label="Уменьшить">−</button>
            <span id="pdQty">1</span>
            <button type="button" id="pdPlus" aria-label="Увеличить">+</button>
          </div>
          <button type="button" class="btn btn--primary" id="pdAdd">В корзину</button>
        </div>
        <a href="#request" class="btn btn--secondary">Запросить КП на этот двигатель</a>
      </div>
    </div>

    <div class="pd-table-wrap">
      <table class="pd-table">
        <tbody>
          <tr><th>Совместимость</th><td>${p.specs}. ${CAT_NAMES[p.cat]}, ${FILTER_NAMES[p.filter].toLowerCase()} двигатель, ${p.year} г.</td></tr>
          <tr><th>OEM-номер</th><td>${productSku(p)} · артикул склада</td></tr>
          <tr><th>Мощность / объём</th><td>${p.power} л.с. · ${p.vol} л</td></tr>
          <tr><th>Состояние</th><td>${p.filter === 'retro' ? 'Восстановленный, капремонт на нашем стенде' : 'Контрактный, снят на собственной разборке'}</td></tr>
          <tr><th>Проверка</th><td>Замер компрессии по цилиндрам, видеоотчёт прилагается</td></tr>
          <tr><th>Гарантия</th><td>${p.filter === 'retro' ? '12 месяцев' : 'До 24 месяцев, обмен без споров при браке'}</td></tr>
          <tr><th>Доставка</th><td>По РФ — 2–7 дней в жёсткой обрешётке. По Тюмени — до гаража бесплатно</td></tr>
          <tr><th>Оплата</th><td>Карта, наличные, безнал с НДС для СТО и автопарков</td></tr>
        </tbody>
      </table>
    </div>

    ${similar.length ? `
    <div class="pd-similar">
      <div class="section-head">
        <h2>Похожие двигатели</h2>
        <a href="#catalog?cat=${p.cat}" class="btn btn--ghost btn--sm">Весь раздел</a>
      </div>
      <div class="grid">
        ${similar.map(simCard).join('')}
      </div>
    </div>` : ''}
  `;

  // Счётчик количества
  let qty = 1;
  const qtyEl = document.getElementById('pdQty');
  document.getElementById('pdMinus').addEventListener('click', () => {
    qty = Math.max(1, qty - 1); qtyEl.textContent = qty;
  });
  document.getElementById('pdPlus').addEventListener('click', () => {
    qty = Math.min(99, qty + 1); qtyEl.textContent = qty;
  });
  document.getElementById('pdAdd').addEventListener('click', () => {
    addToCart(p.id, qty);
  });
}

function simCard(p) {
  return `
    <article class="product-card" data-id="${p.id}">
      <div class="product-card__photo">
        <div class="product-card__badges">
          ${p.badge ? `<span class="badge ${p.badge.cls}">${p.badge.text}</span>` : ''}
          <span class="badge">${FILTER_NAMES[p.filter]}</span>
        </div>
        <img src="${IMG[p.img] || p.img}" alt="${p.alt}" loading="lazy">
      </div>
      <div class="product-card__body">
        <span class="product-card__type">${p.type} · ${CAT_NAMES[p.cat]}</span>
        <h3 class="product-card__name">${p.name}</h3>
        <span class="product-card__specs">${p.specs}</span>
        <div class="product-card__price"><b>${money(p.price)}</b></div>
        <button type="button" class="btn btn--primary btn-add" data-id="${p.id}">В корзину</button>
      </div>
    </article>`;
}

/* Клик по карточке в каталоге и в «Похожих» открывает страницу товара */
document.addEventListener('click', (e) => {
  if (e.target.closest('.btn-add') || e.target.closest('button')) return;
  const card = e.target.closest('.product-card, .slider__slide');
  if (card && card.dataset.id) {
    location.hash = '#product?id=' + encodeURIComponent(card.dataset.id);
  }
});

/* ---------- Тосты ---------- */
function showToast(message, kind) {
  const toast = document.createElement('div');
  toast.className = 'toast' + (kind === 'error' ? ' toast--error' : '');
  toast.textContent = message;
  document.getElementById('toasts').appendChild(toast);
  setTimeout(() => {
    toast.classList.add('is-out');
    setTimeout(() => toast.remove(), 300);
  }, 2800);
}

/* ---------- Личный кабинет ---------- */
const USERS_KEY = 'dvizhok-users';
const USER_KEY = 'dvizhok-user';

function loadUsers() {
  try { return JSON.parse(localStorage.getItem(USERS_KEY)) || {}; } catch (e) { return {}; }
}
function saveUsers(users) {
  try { localStorage.setItem(USERS_KEY, JSON.stringify(users)); } catch (e) {}
}
function currentUser() {
  try {
    const phone = localStorage.getItem(USER_KEY);
    if (!phone) return null;
    const digits = phone.replace(/\D/g, '');
    if (!digits) return null;
    const users = loadUsers();
    return users[digits] || users['+' + digits] || null; // поддерживаем старые и новые ключи
  } catch (e) { return null; }
}

const authPanel = document.getElementById('authPanel');
const profilePanel = document.getElementById('profilePanel');

function renderAccount() {
  const user = currentUser();
  if (!user) {
    authPanel.hidden = false;
    profilePanel.hidden = true;
    return;
  }
  authPanel.hidden = true;
  profilePanel.hidden = false;

  document.getElementById('accAvatar').textContent = user.name.trim().charAt(0).toUpperCase() || 'Д';
  document.getElementById('accName').textContent = user.name;
  document.getElementById('accPhone').textContent = user.phone;

  document.getElementById('efName').value = user.name;
  document.getElementById('efPhone').value = user.phone;

  const reqs = loadRequests().filter(r => r.phone.replace(/\D/g, '') === user.phone.replace(/\D/g, ''));
  const totalSum = reqs.reduce((s, r) => s + (r.total || 0), 0);
  document.getElementById('accStats').innerHTML = `
    <div class="stat-card"><b>${reqs.length}</b><span>заявок отправлено</span></div>
    <div class="stat-card"><b>${reqs.filter(r => r.type === 'Заявка на подбор').length}</b><span>на подбор по VIN</span></div>
    <div class="stat-card"><b>${reqs.filter(r => r.type === 'Заявка из корзины').length}</b><span>из корзины</span></div>`;

  const list = document.getElementById('accRequests');
  if (!reqs.length) {
    list.innerHTML = '<p class="muted">Заявок пока нет. Оформите заявку из каталога или формы подбора — она появится здесь.</p>';
  } else {
    list.innerHTML = reqs.map(r => `
      <div class="req-item">
        <div class="req-item__head">
          <b>${r.num}</b>
          <span class="req-item__date">${r.date}</span>
        </div>
        <div class="req-item__type">${r.type}</div>
        <p class="req-item__text">${r.text}</p>
        ${r.total ? `<div class="req-item__total">Сумма: <b>${money(r.total)}</b></div>` : ''}
      </div>`).join('');
  }
}

document.getElementById('authForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('afName').value.trim();
  const phone = document.getElementById('afPhone').value.replace(/\D/g, '');
  const pass = document.getElementById('afPass').value;
  const err = document.getElementById('authError');
  if (name.length < 2 || phone.length < 10 || pass.length < 4) {
    err.textContent = 'Заполните все поля: имя, телефон от 10 цифр, пароль от 4 символов.';
    err.hidden = false;
    return;
  }
  const users = loadUsers();
  const existing = users[phone] || users['+' + phone];
  if (existing) {
    if (existing.pass !== pass) {
      err.textContent = 'Пользователь с таким телефоном уже есть — пароль не совпадает.';
      err.hidden = false;
      return;
    }
  } else {
    users[phone] = { name, phone, pass };
    saveUsers(users);
  }
  try { localStorage.setItem(USER_KEY, phone); } catch (e2) {}
  err.hidden = true;
  e.target.reset();
  renderAccount();
  showToast('Добро пожаловать, ' + name + '!');
});

document.getElementById('profileSave').addEventListener('click', () => {
  const user = currentUser();
  if (!user) return;
  const newName = document.getElementById('efName').value.trim();
  const newPhone = document.getElementById('efPhone').value.replace(/\D/g, '');
  if (newName.length < 2 || newPhone.length < 10) { showToast('Проверьте имя и телефон', 'error'); return; }
  const users = loadUsers();
  delete users[user.phone];
  delete users['+' + newPhone];
  delete users[newPhone];
  const updated = { name: newName, phone: '+' + newPhone, pass: user.pass };
  users[newPhone] = updated;
  saveUsers(users);
  try { localStorage.setItem(USER_KEY, newPhone); } catch (e2) {}
  renderAccount();
  showToast('Профиль сохранён');
});

document.getElementById('logoutBtn').addEventListener('click', () => {
  try { localStorage.removeItem(USER_KEY); } catch (e) {}
  renderAccount();
  showToast('Вы вышли из кабинета');
});

/* Подстановка контактов из профиля в формы */
function prefillForms() {
  const user = currentUser();
  if (!user) return;
  const n = document.getElementById('cartName');
  const p = document.getElementById('cartPhone');
  const rn = document.getElementById('rfName');
  const rp = document.getElementById('rfPhone');
  if (n && !n.value) n.value = user.name;
  if (p && !p.value) p.value = user.phone;
  if (rn && !rn.value) rn.value = user.name;
  if (rp && !rp.value) rp.value = user.phone;
}

/* ---------- Появление секций при прокрутке ---------- */
const io = new IntersectionObserver((entries) => {
  entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.service-card, .about__inner, .section-head').forEach(el => {
  el.classList.add('reveal');
  io.observe(el);
});

/* ---------- Esc закрывает корзину и модалку ---------- */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { closeCart(); closeModal(); }
});

/* Старт */
updateCartUI();
prefillForms();
navigate();
