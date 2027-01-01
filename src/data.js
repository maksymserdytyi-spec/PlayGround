/* ------------------------------------------------------------------ */
/*  Game content: heroes, cars, extras, rivals                         */
/* ------------------------------------------------------------------ */

export const HEROES = [
  {
    id: 'ron',
    name: 'Рон',
    role: 'Майстер води',
    tagline: 'Товстий. Синій. Абсолютний майстер.',
    description: 'Великий синій риб’ячий майстер із червоною пов’язкою та чорним поясом. Важкий, наче скеля, і спокійний, наче глибина. Його стихія — впевнені повороти без заносів.',
    perk: 'Залізна хватка: +10% зчеплення з трасою',
    color: '#3b9cf0',
    accent: '#62e6ff',
    stats: [
      { label: 'Харизма', value: 8.8, display: '8.8' },
      { label: 'Майстерність', value: 9.6, display: '9.6' },
      { label: 'Вага', value: 9.9, display: '9.9' }
    ],
    turn: 0.97,
    grip: 1.1,
    mass: 1.12
  },
  {
    id: 'ira',
    name: 'Іра',
    role: 'Блондинка в короні',
    tagline: 'Зелена рубашка, джинси й золота корона.',
    description: 'Легка, стрімка й завжди на стилі: блондинка з сяючою короною, у смарагдовій рубашці та джинсах. Швидко реагує на кермо й обожнює круті віражі.',
    perk: 'Легка рука: +8% швидкості повороту керма',
    color: '#f6c95a',
    accent: '#9dff7a',
    stats: [
      { label: 'Стиль', value: 9.8, display: '9.8' },
      { label: 'Швидкість', value: 9.0, display: '9.0' },
      { label: 'Драйв', value: 8.7, display: '8.7' }
    ],
    turn: 1.08,
    grip: 1.0,
    mass: 1.0
  }
];

export const CARS = [
  {
    id: 'red',
    name: 'Ред',
    model: 'R-73 «Скелет»',
    price: 0,
    speedKmh: 73,
    tagline: 'Маленька, сіро-червона, зі скелетами на бампері й капоті.',
    description: 'Компактний сіро-червоний бешкетник. На капоті та передньому бампері причепилися два справжнісінькі скелети, а під капотом — 73 км/год чистої зухвалості. Малий, тому всюди пролізе.',
    perk: 'Компактний: +8% зчеплення й жваві повороти',
    color: '#c8ced2',
    accent: '#e23434',
    speed: 20.3,       // m/s == 73 km/h
    accel: 8.2,
    turn: 1.14,
    grip: 1.08,
    stats: [
      { label: 'Макс. швидкість', value: 0.68, display: '73 км/год' },
      { label: 'Розгін', value: 0.8, display: '8.2' },
      { label: 'Керованість', value: 0.92, display: '9.2' }
    ]
  },
  {
    id: 'lili',
    name: 'Лі-Лі',
    model: 'Violet Roadster',
    price: 500,
    speedKmh: 90,
    tagline: 'Фіолетовий кабріолет, усипаний фіалками.',
    description: 'Елегантний фіолетовий кабріолет із кремовим салоном, хромом і цілим садом фіалок на кузові. Швидша за «Реда» — 90 км/год — і точно привертає всі погляди.',
    perk: 'Квітковий талісман: +8% до швидкості на трасі',
    color: '#8b3dd6',
    accent: '#d7a6ff',
    speed: 25.0,       // 90 km/h
    accel: 8.8,
    turn: 1.04,
    grip: 1.0,
    stats: [
      { label: 'Макс. швидкість', value: 0.9, display: '90 км/год' },
      { label: 'Розгін', value: 0.86, display: '8.8' },
      { label: 'Керованість', value: 0.84, display: '8.4' }
    ]
  }
];

export const EXTRAS = [
  {
    id: 'nitro',
    name: 'Нітро-балон',
    model: 'Потрійний форсаж',
    tagline: 'Три заряди полум’яного прискорення.',
    description: 'Три балони стисненого азоту за сидінням. Натискай «НІТРО» (або ПРОБІЛ), щоб на 2.2 секунди вирватися вперед. Ідеально для обгону на прямій.',
    perk: '3 заряди • +22% швидкості на 2.2 с',
    color: '#ff8a3d',
    accent: '#ffd166',
    stats: [
      { label: 'Заряди', value: 0.9, display: '×3' },
      { label: 'Прискорення', value: 0.85, display: '+22%' },
      { label: 'Тривалість', value: 0.72, display: '2.2 с' }
    ]
  },
  {
    id: 'tires',
    name: 'Турбо-шини',
    model: 'Grip Master 4×4',
    tagline: 'Більше зчеплення — менше заносів.',
    description: 'Широкі ґрунтозачіпні шини з м’якою гумовою сумішшю. Машина впевненіше тримається на багнюці, швидше повертає в поворотах і менше ковзає на узбіччі.',
    perk: '+14% зчеплення • +8% керованості',
    color: '#59d68a',
    accent: '#c8ff6a',
    stats: [
      { label: 'Зчеплення', value: 0.9, display: '+14%' },
      { label: 'Керованість', value: 0.8, display: '+8%' },
      { label: 'Комфорт', value: 0.76, display: 'Ґрунт' }
    ]
  },
  {
    id: 'frame',
    name: 'Легка рама',
    model: 'Carbon Jungle Edition',
    tagline: 'Менше ваги — більше швидкості.',
    description: 'Полегшена рама з вуглецевого волокна. Двигун дихає вільніше: максимальна швидкість зростає на 8%, а розгін — на 5%. Кожна пряма стає твоєю.',
    perk: '+8% макс. швидкості • +5% розгону',
    color: '#5ac8ff',
    accent: '#a7e9ff',
    stats: [
      { label: 'Швидкість', value: 0.88, display: '+8%' },
      { label: 'Розгін', value: 0.76, display: '+5%' },
      { label: 'Баланс', value: 0.85, display: 'Ідеал' }
    ]
  }
];

/* 5 суперників + ти = 6 гонщиків на старті */
export const RIVALS = [
  {
    id: 'bars', name: 'Барс', hero: 'ron', carModel: 'red', skill: 0.965, lane: -2.1, aggr: 0.4,
    paint: { body: 0x2e8a7d, accent: 0xffb23e, rim: 0xd8d8d8, seat: 0x2b2b2b }, plate: 'BARS'
  },
  {
    id: 'lavanda', name: 'Лаванда', hero: 'ira', carModel: 'lili', skill: 0.985, lane: 2.2, aggr: 0.55,
    paint: { body: 0xe56fa4, accent: 0xffe1ef, rim: 0xf2e5f7, seat: 0xf4e4cf }, plate: 'LAVNDA', hair: 0x2b1d3a
  },
  {
    id: 'tsyklon', name: 'Циклон', hero: 'ron', carModel: 'red', skill: 0.95, lane: 1.7, aggr: 0.7,
    paint: { body: 0xf08a24, accent: 0x202327, rim: 0x222222, seat: 0x2b2b2b }, plate: 'CYCLON'
  },
  {
    id: 'tin', name: 'Тінь', hero: 'ira', carModel: 'lili', skill: 0.975, lane: -1.5, aggr: 0.5,
    paint: { body: 0x243c35, accent: 0x9ed36a, rim: 0x2d2d2d, seat: 0x2f2f2f }, plate: 'TIN', hair: 0xd9d9e2
  },
  {
    id: 'iskra', name: 'Іскра', hero: 'ira', carModel: 'red', skill: 0.94, lane: 0.4, aggr: 0.35,
    paint: { body: 0xf2c536, accent: 0x1f1f1f, rim: 0xf4f4f4, seat: 0x262626 }, plate: 'ISKRA'
  }
];

/* Нагорода за раунд: від $10 до $55 залежно від місця */
export const REWARDS = [55, 45, 35, 25, 18, 10];

export const RACE = {
  laps: 2,
  totalRacers: 6,
  gridSpacing: 6.2,
  firstGridOffset: 11,
  laneHalf: 2.35,
  botNames: ['Барс', 'Лаванда', 'Циклон', 'Тінь', 'Іскра']
};

export const STARTING_WALLET = 500;

export function getHero(id) { return HEROES.find(h => h.id === id) || HEROES[0]; }
export function getCar(id) { return CARS.find(c => c.id === id) || CARS[0]; }
export function getExtra(id) { return EXTRAS.find(e => e.id === id) || EXTRAS[0]; }

export function formatMoney(n) {
  return '$' + Math.max(0, Math.round(n)).toLocaleString('en-US');
}
