// ============================================================
//  ГЛАВНЫЙ КОНФИГУРАЦИОННЫЙ ФАЙЛ САЙТА «ПУТЬ ГЕРОИНИ»
//  Ссылки, изображения, подписи кнопок и юридические документы.
//  Весь контент страницы собирается здесь и вставляется в #root.
// ============================================================

const BASE = './';
const asset = (path) => (!path ? '' : /^(https?:|data:|\/\/)/.test(path) ? path : BASE + path.replace(/^\//, ''));

const siteConfig = {
  brand: 'Путь героини',

  // ---------- Ссылки ----------
  links: {
    telegram: 'http://t.me/powerpusybot', // служба заботы
    enroll: 'https://t.me/m/KS0v44tkMWVi', // запись на форматы
    email: 'PusyPower1@yandex.ru',
  },

  // ---------- Подписи кнопок ----------
  labels: {
    chooseFormat: 'ВЫБРАТЬ ФОРМАТ',
    enroll: 'ЗАПИСАТЬСЯ',
    buy: 'КУПИТЬ',
    about: 'ОБО МНЕ',
    care: 'СЛУЖБА ЗАБОТЫ',
  },

  // ---------- Первый экран: текст поверх баннера ----------
  hero: {
    title: 'ПУТЬ ГЕРОИНИ',
    subtitle:
      'ЖЕНСКИЙ МАРШРУТ К ВНУТРЕННЕЙ СИЛЕ, СВОБОДЕ ОТ ОГРАНИЧЕНИЙ И ЖИЗНИ ПО СВОИМ ПРАВИЛАМ',
    image: 'images/hero/hero-desktop.jpg.PNG',
    imageMobile: 'images/hero/hero-mobile.jpg.PNG',
    imageAlt:
      'Женщина в бордовом платье с закрытыми глазами у моря на закате, рядом две другие женщины, над ними лунные фазы',
    buttonTarget: '#interaction',
  },

  // ---------- Блок «3000+» ----------
  social: {
    number: 3000,
    from: 1500,
    suffix: '+',
    text: 'ЖЕНЩИН УЖЕ НАШЛИ СВОЙ ПУТЬ БЛАГОДАРЯ ПРОЕКТАМ',
  },

  // ---------- Блок «Обо мне» ----------
  about: {
    title: 'ОБО МНЕ',
    lead: 'Я Вета, автор канала Путь Героини  и создатель трансформационных проектов. Более 10 лет исследую темы женской самоценности, отношений с собой, мужчинами и миром, свободы выбора, денег и реализации.',
    photo: '',
    paragraphs: [
      'Помогаю женщинам разбираться с повторяющимися сценариями и находить способы действовать по-своему. Вдохновляю влиять на свою жизнь, иметь больше денег и выбирать лучшее.',
    ],
  },

  // ---------- Служба заботы ----------
  care: {
    title: 'Служба заботы',
    text: '',
  },

  // ---------- Юридические документы ----------
  legal: [
    { id: 'offer', label: 'Публичная оферта', url: 'documents/Publichnaya_oferta_Put_Geroini-v2 2.docx' },
    { id: 'privacy', label: 'Политика обработки персональных данных', url: 'documents/Politika_obrabotki_PD_Put_Geroini-v2.docx' },
    { id: 'consent', label: 'Согласие на обработку персональных данных', url: 'documents/Soglasie_na_obrabotku_PD_Put_Geroini-v2 3.docx' },
  ],
};

const formatPrice = (value) =>
  typeof value === 'number' && value > 0 ? new Intl.NumberFormat('ru-RU').format(value) + ' ₽' : '';

// ---------- Тексты блока «Личное взаимодействие» ----------
const directions = [
  {
    id: 'self', icon: 'lotus', frame: 'wine', title: 'Самоценность, уверенность и отношения с собой',
    description: 'Для женщин, которые хотят лучше понимать себя, перестать обесценивать собственные желания и перестроить привычные модели поведения.',
    points: ['неуверенность в себе и зависимость от чужой оценки', 'страх отказа, осуждения и неодобрения', 'чувство вины и стыда за свои желания', 'сложности с личными границами', 'привычка подстраиваться, терпеть и ставить себя на последнее место', 'внутренние противоречия и повторяющиеся жизненные сценарии', 'желание проявляться свободнее, смелее заявлять о себе и выбирать то, что действительно подходит.'],
    conclusion: 'В работе разбираем конкретные ситуации, внутренние установки и привычные реакции, ищем новые способы выражать желания, отстаивать границы и принимать решения.',
  },
  {
    id: 'relations', icon: 'heart', frame: 'plum', title: 'Отношения, флирт и коммуникация',
    description: 'Для женщин, которые хотят свободнее чувствовать себя в общении с мужчинами и увереннее выражать свои желания.',
    points: ['знакомства, флирт', 'переписки и переговоры с мужчинами', 'как проявлять интерес и принимать внимание', 'как говорить о своих желаниях и ожиданиях', 'как просить, договариваться и принимать подарки', 'как обозначать границы и реагировать на неудобное поведение', 'как не терять себя в отношениях и не пытаться заслужить любовь', 'как понимать, подходит ли тебе конкретный мужчина и формат отношений.'],
    conclusion: 'Разбираем реальные диалоги и ситуации, ищем подходящие формулировки и способы коммуникации, которые помогают оставаться собой и яснее выражать свою позицию.',
  },
  {
    id: 'blog', icon: 'feather', frame: 'gold', title: 'Блогинг, личный бренд и монетизация',
    description: 'Для экспертов, авторов и создателей контента, которые хотят развивать блог, стать заметнее, сформировать узнаваемое позиционирование и зарабатывать на своих знаниях, опыте или контенте.',
    points: ['поиск своей темы и сильных сторон', 'позиционирование и упаковка личного бренда', 'понимание своей аудитории', 'разработка контентных направлений и рубрик', 'создание публикаций, которые отражают собственный голос', 'продвижение блога и привлечение аудитории', 'создание продуктов и услуг', 'продажи, монетизация и развитие дохода', 'развитие блога на любую тему, включая 18+.'],
    conclusion: 'Разрабатываем стратегию с нуля или разбираем, что именно ты транслируешь, как тебя воспринимает аудитория, какие продукты можешь предлагать и как выстроить понятную систему продвижения и продаж.',
  },
  {
    id: 'dating', icon: 'infinity', frame: 'wine', title: 'Погружение в дейтинг',
    description: 'Для женщин, которые хотят разобраться в классическом, коммерческом или travel-дейтинге, научиться ориентироваться в этой сфере и выстраивать общение на своих условиях.',
    points: ['знакомство с разными форматами дейтинга', 'выбор подходящей стратегии', 'анкеты, самопрезентация и фотографии', 'общение и переписки', 'понимание ожиданий и договоренностей', 'обсуждение финансовых условий и подарков', 'личные границы и безопасность', 'подготовка к встречам и поездкам', 'анализ конкретных ситуаций и коммуникации.', 'Онлайн и офлайн сессии Госпожи'],
    conclusion: 'Работа строится вокруг твоих целей, выбранного формата и реальных обстоятельств. Мы разбираем ситуации и коммуникацию, чтобы ты могла принимать решения осознанно и понимать, какие условия тебе подходят.',
  },
];

const interactionIntro = 'У каждой женщины своя история, обстоятельства и вопросы, которые хочется решить. Можно обратиться с конкретной ситуацией, разобрать повторяющийся сценарий, найти новые способы решения, идеи и начать действовать по своим правилам.';
const formatsIntro = 'Можно выбрать разовую встречу для решения конкретного вопроса или более продолжительную работу с сопровождением.';
const coachingPayment = '';

const coachingFormats = [
  {
    id: 'express', accent: 'wine', title: 'Экспресс-разбор', price: 7000, duration: 'Около одного часа',
    description: 'Когда нужно быстро разобраться в конкретной ситуации и понять, что делать.',
    details: 'Около одного часа интенсивной работы в чате: голосовые и текстовые сообщения , анализ ситуации и конкретный план дальнейших действий.',
    points: [],
  },
  {
    id: 'consultation', accent: 'plum', title: 'Личная консультация', price: 15000, duration: '2–2,5 часа',
    description: 'Индивидуальная встреча продолжительностью 2–2,5 часа, посвященная твоему запросу.',
    points: ['подробный разбор ситуации', 'поиск повторяющихся сценариев и причин сложностей', 'определение желаемых изменений', 'конкретные рекомендации и дальнейшие шаги', 'запись консультации', 'два дня поддержки после встречи.'],
  },
  {
    id: 'group', accent: 'plum', title: 'Групповой коучинг', price: 40000, duration: '4 недели',
    description: 'Работа в небольшой группе от 3 до 5 участниц.',
    points: ['одна групповая встреча в неделю', 'разбор запросов и ситуаций участниц', 'совместное обсуждение и поиск решений', 'практические задания', 'план действий и обратная связь.', 'Запись со всеми разборами'],
    conclusion: 'Группа позволяет работать со своим запросом, видеть разные ситуации и получать дополнительный опыт через обсуждение с другими участницами.',
    installments: true,
  },
  {
    id: 'individual', accent: 'gold', title: 'Индивидуальный коучинг', price: 65000, duration: '5 недель',
    description: 'Продолжительная индивидуальная работа, если хочется не только разобраться в ситуации, но и последовательно менять привычные реакции, решения и поведение.',
    points: ['одна индивидуальная встреча в неделю', 'разбор текущих ситуаций и возникающих сложностей', 'постановка задач и планирование действий', 'практические задания', 'обратная связь по выполнению и результатам.', 'Запись со всеми разборами'],
    conclusion: 'Мы работаем с твоим запросом на протяжении пяти недель, отслеживаем изменения и корректируем дальнейшие действия.',
    installments: true,
  },
];

// ---------- Блок «Авторские продукты» ----------
const productsIntro = 'Готовые материалы и практики, с которыми можно работать самостоятельно, в удобном темпе.';
const products = [
  {
    id: 'guide', tint: 'wine', icon: 'star', title: 'ТРУСИКИ И БУСИКИ', subtitle: 'ЦИФРОВОЙ ГАЙД', price: 2999,
    description: 'Практический гайд по миру фетиш-товаров.',
    compositionTitle: 'Внутри:',
    composition: ['словарь терминов для общения с покупателями', 'примеры фотографий', 'площадки и способы монетизации предложений', 'особенности общения с покупателями', 'вопросы безопасности и конфиденциальности', 'практические инструкции', 'чат участниц', 'бессрочный доступ к материалам.'],
    paragraphs: ['Гайд подойдет тем, кто хочет разобраться в этой сфере, понять, как устроена продажа фетиш-товаров, и самостоятельно изучить основные этапы.', 'Материалы доступны в закрытой группе. Ссылка становится доступна после оплаты.'],
    paymentUrl: 'https://payform.ru/6qcpmD6/', buyLabel: 'КУПИТЬ',
  },
  {
    id: 'archetypes', tint: 'plum', icon: 'sun', title: 'АКТИВАЦИЯ КИСКИ', subtitle: 'ЦИФРОВОЙ ГАЙД И ПРАКТИКИ',
    price: 990,
    // Окно этой карточки: два продукта + комплект. Ссылка части 1 — та же, что была у кнопки «Купить».
    split: {
      parts: [
        {
          label: 'Часть 1',
          title: 'Архетипы',
          tag: 'Цифровой гайд',
          text: 'Цифровой гайд для исследования женских архетипов, знакомства с разными гранями своей личности и расширения привычных способов самовыражения.',
          blocks: [
            { heading: 'Внутри:', points: [
              'Знакомство с женскими архетипами.',
              'Исследование сильных качеств и теневых проявлений каждого архетипа.',
              'Практики для раскрытия соответствующих состояний.',
              '50 заданий на уверенность, раскрепощение, флирт, общение и проявление желаний.',
            ] },
          ],
          meaning: 'Лучше узнать себя, обнаружить новые грани своей личности и попробовать непривычные модели поведения.',
          price: 990,
          cta: 'Купить часть 1',
        },
        {
          label: 'Часть 2',
          title: 'Практики',
          tag: 'Практическая программа',
          text: 'Практическая программа для самостоятельной работы с телом, голосом и внутренними состояниями.',
          blocks: [
            { heading: 'Разблокировка тела', points: [
              'Медитация любви к себе.',
              'Практика принятия своего тела и работы со стыдом.',
              'Телесная практика.',
            ] },
            { heading: 'Разблокировка голоса', points: [
              'Техника «Голос Желаний».',
              'Практика прямой просьбы сквозь стыд и страх.',
            ] },
            { heading: 'Разблокировка энергии', points: [
              'Техника «Я Источник».',
              'Якорение состояния.',
            ] },
          ],
          meaning: 'Перейти от знакомства с собой к практическому опыту, свободнее проявлять желания и взаимодействовать с окружающим миром.',
          price: 990,
          url: 'https://payform.ru/7udfHXn/',
          cta: 'Купить часть 2',
        },
      ],
      bundle: {
        text: 'Обе части «Активации киски».',
        price: 1777,
        oldPrice: 1980,
        url: 'https://payform.ru/nvdfI5U/',
        cta: 'Купить полный комплекс',
      },
    },
    paymentUrl: 'https://payform.ru/5udedil/', buyLabel: 'КУПИТЬ',
  },
  {
    id: 'practices', tint: 'gold', icon: 'moon', title: 'АУДИО ТРАНСЫ', subtitle: '5 АУДИО ПРАКТИК ДЛЯ РАБОТЫ С БЕССОЗНАТЕЛЬНЫМ', price: 1111,
    description: '5 глубоких погружений с профессиональной записью, музыкой на определенной частоте и голосовым сопровождением.\n58 минут процессов, которые помогут уделить время себе, разобраться со своими переживаниями и изменить привычное состояние.',
    composition: [],
    sections: [
      { title: 'ПРОЩЕНИЕ', text: 'Отпустить старые обиды, чувство вины и переживания, к которым ты снова и снова возвращаешься. Освободить место для настоящего и почувствовать больше легкости.' },
      { title: 'БЛАГОДАРНОСТЬ', text: 'Научиться замечать хорошее в своей жизни, ценить себя, людей и то, что у тебя уже есть. Переключить внимание с постоянного  «недостаточно» на состояния изобилия.' },
      { title: 'ЦЕЛОСТНОСТЬ', text: 'Принять разные стороны себя, перестать бороться с собственными чувствами и желаниями. Почувствовать внутреннюю опору и согласие с собой.' },
      { title: 'ДОВЕРИЕ', text: 'Меньше сомневаться в себе, отпускать лишнее напряжение и спокойнее относиться к жизни, людям и своим решениям.' },
      { title: 'ЦЕНТРИРОВАНИЕ', text: 'Вернуться к себе, успокоить мысли, восстановить внутренний баланс и почувствовать ясность.' },
    ],
    paragraphs: [], paymentUrl: 'https://payform.ru/p5dedeu/', buyLabel: 'КУПИТЬ',
  },
];

// ---------- Отзывы: оригинальные скриншоты заказчицы ----------
const gallery = [
  { src: 'images/gallery/photo_2026-12-12_18-52-05.jpg', alt: 'Фотографии участниц: цветы, подарки, техника', width: 720, height: 1280 },
  { src: 'images/gallery/photo_2026-12-12_18-52-06.jpg', alt: 'Фотографии участниц: букеты, подарки, цветы', width: 720, height: 1280 },
  { src: 'images/gallery/photo_2026-12-12_18-52-07.jpg', alt: 'Фотографии участниц: букеты пионов и орхидей, подарки', width: 720, height: 1280 },
  { src: 'images/gallery/photo_2026-12-12_18-52-08.jpg', alt: 'Фотографии участниц: часы, ноутбук, деликатесы', width: 720, height: 1280 },
  { src: 'images/gallery/photo_2026-12-12_18-52-09.jpg', alt: 'Скриншоты переводов и подарков участницам', width: 720, height: 1280 },
];

const reviews = [
  { id: 'r1', image: 'images/testimonials/photo_2026-12-12_18-51-44.jpg', alt: 'Скриншот отзыва участницы', width: 1179, height: 1167 },
  { id: 'r2', image: 'images/testimonials/photo_2026-12-12_18-51-54.jpg', alt: 'Скриншот отзыва участницы', width: 1093, height: 1252 },
  { id: 'r3', image: 'images/testimonials/photo_2026-12-12_18-51-58.jpg', alt: 'Скриншот отзыва участницы', width: 1032, height: 1164 },
  { id: 'r4', image: 'images/testimonials/photo_2026-12-13_15-46-27.jpg', alt: 'Скриншот отзыва участницы', width: 1010, height: 1280 },
  { id: 'r5', image: 'images/testimonials/photo_2026-12-12_18-52-00.jpg', alt: 'Скриншот отзыва участницы', width: 1081, height: 723 },
  { id: 'r6', image: 'images/testimonials/photo_2026-12-12_18-52-01.jpg', alt: 'Скриншот отзыва участницы', width: 888, height: 1015 },
  { id: 'r7', image: 'images/testimonials/photo_2026-12-12_18-52-02.jpg', alt: 'Скриншот отзыва участницы', width: 603, height: 1122 },
  { id: 'r8', image: 'images/testimonials/photo_2026-12-12_18-52-03.jpg', alt: 'Скриншот отзыва участницы', width: 725, height: 1264 },
  { id: 'r9', image: 'images/testimonials/photo_2026-12-12_18-52-04.jpg', alt: 'Скриншот отзыва участницы', width: 1179, height: 961 },
];


(() => {
'use strict';

const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const paths = {
 arrow:'M5 12h14M13 6l6 6-6 6', chevron:'M6 9l6 6 6-6', close:'M6 6l12 12M18 6L6 18', burger:'M4 8h16M4 16h16', prev:'M15 5l-7 7 7 7', next:'M9 5l7 7-7 7',
 star:'M12 3c.5 4.6 1.9 6.9 9 9-7.1 2.1-8.5 4.4-9 9-.5-4.6-1.9-6.9-9-9 7.1-2.1 8.5-4.4 9-9z',
 moon:'M19 14.5A8 8 0 0 1 9.5 5a8 8 0 1 0 9.5 9.5z', sun:'M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1',
 heart:'M12 20s-7.5-4.4-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10z',
 feather:'M20 4c-8 0-13 5-13 11v3h3c6 0 10-5 10-14zM4 20l9-9', infinity:'M12 12c-1.6-2.4-3-3.6-4.8-3.6a3.6 3.6 0 1 0 0 7.2c1.8 0 3.2-1.2 4.8-3.6zm0 0c1.6 2.4 3 3.6 4.8 3.6a3.6 3.6 0 1 0 0-7.2c-1.8 0-3.2 1.2-4.8 3.6z',
 lotus:'M12 5c2.2 2.2 3 4.6 3 7s-.8 4.8-3 7c-2.2-2.2-3-4.6-3-7s.8-4.8 3-7zM12 19c-3.8 0-7.2-2.2-8.5-6.2 3.2.1 5.5 1.3 6.6 3.2M12 19c3.8 0 7.2-2.2 8.5-6.2-3.2.1-5.5 1.3-6.6 3.2',
 telegram:'M21 4L3 11.2l5.6 2L10 19l3.2-3.6L18 19.5 21 4zM8.6 13.2L17 7.5'
};
const icon = (name, cls='') => `<svg class="${cls}" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name] || paths.star}"/>${name === 'sun' ? '<circle cx="12" cy="12" r="3.2"/>' : ''}</svg>`;

// Кнопки всегда получают класс подсветки fx-btn.
const button = (href, text, variant='primary', extra='') => `<a class="btn btn--${variant} fx-btn${/^(КУПИТЬ|ЗАПИСАТЬСЯ)$/.test(text) ? ' btn--shine' : ''}${extra ? ' ' + extra : ''}" href="${esc(href)}"${href.startsWith('#') ? '' : ' target="_blank" rel="noopener noreferrer"'}><span class="btn__label">${esc(text)}</span></a>`;
const title = (text, variant='reveal--soft', delay=0) => `<h2 class="section-title reveal ${variant}" style="--reveal-delay:${delay}ms"><span>${esc(text)}</span></h2>`;
const list = (items=[]) => `<ul class="point-list">${items.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`;
const paragraphs = (items = []) => items.map(t => `<p>${esc(t)}</p>`).join('');
const formatBody = f => `<p>${esc(f.description)}</p>${list(f.points)}${paragraphs([f.details, f.conclusion, f.installments ? coachingPayment : ''].filter(Boolean))}`;
const productBody = p => `<p>${esc(p.description)}</p>${p.compositionTitle ? `<h4>${esc(p.compositionTitle)}</h4>` : ''}${list(p.composition)}${(p.sections || []).map(s => `<h4>${esc(s.title)}</h4><p>${esc(s.text)}</p>`).join('')}${paragraphs(p.paragraphs)}`;

// Окно продукта с несколькими частями: части и комплект идут сверху вниз.
const partBlocks = part => (part.blocks || []).map(b => `<h4>${esc(b.heading)}</h4>${list(b.points)}`).join('');
const splitProductBody = (p) => {
  const s = p.split;
  const bundle = s.bundle;
  return `
    ${s.parts.map((part, i) => `
      ${i > 0 ? '<hr class="product-rule">' : ''}
      <section class="product-part">
        <p class="product-part__label">${esc(part.label)}</p>
        <h3 class="product-part__title">${esc(part.title)}</h3>
        <p class="product-part__tag">${esc(part.tag)}</p>
        <p class="product-part__text">${esc(part.text)}</p>
        ${partBlocks(part)}
        <p class="product-part__meaning">${esc(part.meaning)}</p>
        <p class="product-part__price">${esc(formatPrice(part.price))}</p>
        <div class="product-part__cta">${button(part.url || p.paymentUrl, part.cta, 'buy')}</div>
      </section>`).join('')}
    <hr class="product-rule">
    <section class="product-bundle">
      <p class="product-part__text product-bundle__text">${esc(bundle.text)}</p>
      <p class="product-part__price product-part__price--bundle">${esc(formatPrice(bundle.price))}${bundle.oldPrice ? `<s class="product-part__old">${esc(formatPrice(bundle.oldPrice))}</s>` : ''}</p>
      <div class="product-part__cta">${button(bundle.url, bundle.cta, 'buy')}</div>
    </section>`;
};

const {hero, labels, about, links, social} = siteConfig;
const root = document.getElementById('root');

// ============================================================
//  СБОРКА СТРАНИЦЫ
//  Порядок секций: Hero → Продукты → Личное взаимодействие
//  → Счётчик → Отзывы → Обо мне → Служба заботы + футер
// ============================================================
root.innerHTML = `
<main>

  <!-- 1. ПЕРВЫЙ ЭКРАН: текст поверх баннера -->
  <section id="top" class="hero" aria-labelledby="hero-title">
    <picture class="hero__figure">
      <source media="(max-width: 768px)" srcset="${asset(hero.imageMobile)}">
      <img class="hero__image" src="${asset(hero.image)}" alt="${esc(hero.imageAlt)}" fetchpriority="high" decoding="async">
    </picture>
    <div class="hero__fade" aria-hidden="true"></div>
    <div class="hero__content">
      <h1 class="hero__title hero-title" id="hero-title">${esc(hero.title)}</h1>
      <p class="hero__subtitle hero-sub">${esc(hero.subtitle)}</p>
    </div>
  </section>

  <!-- 2. АВТОРСКИЕ ПРОДУКТЫ: органические стеклянные овалы -->
  <section id="products" class="section section--products">
    <div class="container">
      <div class="section-head section-head--products">
        ${title('АВТОРСКИЕ ПРОДУКТЫ', 'reveal--soft', 0)}
        <img class="divider-img" src="images/divider-lotus.webp" alt="" aria-hidden="true">
        <p class="section__intro reveal reveal--soft" style="--reveal-delay:80ms">${esc(productsIntro)}</p>
      </div>
      <div class="blobs">
        ${products.map((p, i) => `
          <article class="blob blob--${p.tint} fx-card reveal reveal--rise" style="--reveal-delay:${i * 110}ms" data-description="product" data-id="${p.id}" role="button" tabindex="0" aria-haspopup="dialog" aria-label="${esc(p.title)} — подробнее">
            <div class="blob__content">
              <h3 class="blob__title">${esc(p.title)}</h3>
              <p class="blob__subtitle">${esc(p.subtitle)}</p>
            </div>
            <span class="blob__arrow fx-arrow" aria-hidden="true"></span>
          </article>`).join('')}
      </div>
    </div>
  </section>

  <!-- 3. ЛИЧНОЕ ВЗАИМОДЕЙСТВИЕ + ВЫБРАТЬ ФОРМАТ + ЗАПИСАТЬСЯ -->
  <section id="interaction" class="section section--interaction">
    <div class="container">
      <div class="section-head section-head--interaction">
        ${title('ЛИЧНОЕ ВЗАИМОДЕЙСТВИЕ', 'reveal--soft', 0)}
        <img class="divider-img" src="images/divider-lotus.webp" alt="" aria-hidden="true">
        <p class="section__intro reveal reveal--soft" style="--reveal-delay:80ms">${esc(interactionIntro)}</p>
      </div>

      <div class="frames" id="frames">
        ${directions.map((d, i) => `
          <article class="frame frame--${d.frame} fx-card reveal reveal--rise" style="--reveal-delay:${i * 90}ms" data-description="direction" data-id="${d.id}" role="button" tabindex="0" aria-haspopup="dialog" aria-label="${esc(d.title)} — подробнее">
            <span class="frame__icon" aria-hidden="true">${icon(d.icon)}</span>
            <div class="frame__text">
              <h3 class="frame__title">${esc(d.title)}</h3>
              <p class="frame__summary">${esc(d.description)}</p>
            </div>
            <span class="frame__arrow fx-arrow" aria-hidden="true"></span>
          </article>`).join('')}
      </div>

      <div id="formats" class="formats">
        <h2 class="section-toggle-heading reveal reveal--soft">
          <button type="button" id="formats-button" class="btn btn--pill btn--xl fx-btn" aria-expanded="false" aria-controls="formats-panel">
            <span class="btn__label">${esc(labels.chooseFormat)}</span>
            <span class="toggle-mark" aria-hidden="true">+</span>
          </button>
        </h2>

        <div id="formats-panel" class="expand-panel" hidden>
          <div class="expand-panel__inner">
            <p class="section__intro">${esc(formatsIntro)}</p>
            <div class="frames frames--formats">
              ${coachingFormats.map(f => `
                <article class="frame frame--${f.accent} fx-card" data-description="format" data-id="${f.id}" role="button" tabindex="0" aria-haspopup="dialog" aria-label="${esc(f.title)} — описание формата">
                  <div class="frame__text">
                    <h3 class="frame__title">${esc(f.title)}</h3>
                    <p class="frame__price">${esc(formatPrice(f.price))}</p>
                    <p class="frame__meta">Продолжительность — ${esc(f.duration)}</p>
                  </div>
                  <span class="frame__arrow fx-arrow" aria-hidden="true"></span>
                </article>`).join('')}
            </div>
            <p class="formats-note">${esc(coachingPayment)}</p>
          </div>
        </div>

        <div class="formats-enroll reveal reveal--rise">
          ${button(links.enroll, labels.enroll, 'light', 'btn--xl shine')}
        </div>
      </div>
    </div>
  </section>

  <!-- 4. СЧЁТЧИК 1500 → 3000+ -->
  <section id="proof" class="section section--proof" aria-label="3000+ женщин уже прошли свой путь в проекте">
    <div class="proof reveal">
      <div class="proof__ring" aria-hidden="true"></div>
      <p class="proof__number" aria-hidden="true"><span id="count-number">${social.from}</span><span id="count-plus">${esc(social.suffix)}</span></p>
      <p class="proof__text">${esc(social.text)}</p>
    </div>
  </section>

  <!-- 5. ОТЗЫВЫ ГЕРОИНЬ -->
  <section id="results" class="section section--results">
    <div class="container container--narrow">
      <div class="section-head section-head--reviews">
        ${title('ОТЗЫВЫ ГЕРОИНЬ', 'reveal--soft', 0)}
        <img class="divider-img" src="images/divider-lotus.webp" alt="" aria-hidden="true">
      </div>
      <div class="gallery gallery--vertical">
        <ul class="gallery__photos">${gallery.map(p => `<li class="gallery__photo"><a href="${asset(p.src)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(p.alt)} — открыть оригинал"><img src="${asset(p.src)}" alt="${esc(p.alt)}" width="${p.width}" height="${p.height}" loading="lazy" decoding="async"></a></li>`).join('')}</ul>
      </div>
      <div class="rv reveal reveal--soft" data-rv tabindex="0" role="region" aria-label="Отзывы участниц" aria-roledescription="слайдер">
        <div class="rv__stage">
          <div class="rv__nav">
            <button type="button" class="rv__arrow rv__prev" aria-label="Предыдущий отзыв"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
            <button type="button" class="rv__arrow rv__next" aria-label="Следующий отзыв"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
          </div>
          <ul class="rv__track">
            ${reviews.map((r, i) => `<li class="rv__slide${i === 0 ? ' is-active' : ''}"><a class="rv__card review__original" href="${asset(r.image)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(r.alt)} — открыть оригинал"><img src="${asset(r.image)}" alt="${esc(r.alt)}" width="${r.width}" height="${r.height}" loading="lazy" decoding="async"></a></li>`).join('')}
          </ul>
        </div>
        <div class="rv__dots"></div>
      </div>
    </div>
  </section>

  <!-- 6. ОБО МНЕ — ближе к отзывам -->
  <section id="about" class="section section--about">
    <div class="container container--narrow">
      <h2 class="section-toggle-heading reveal reveal--soft">
        <button type="button" id="about-button" class="btn btn--pill btn--xl fx-btn" aria-expanded="false" aria-controls="about-panel">
          <span class="btn__label">${esc(labels.about)}</span>
          <span class="toggle-mark" aria-hidden="true">+</span>
        </button>
      </h2>
      <div id="about-panel" class="expand-panel" hidden>
        <div class="expand-panel__inner">
          <div class="about-copy glass glass--soft"><p>${esc(about.lead)}</p>${paragraphs(about.paragraphs)}</div>
        </div>
      </div>
    </div>
  </section>

  <!-- 7. СЛУЖБА ЗАБОТЫ -->
  <section id="care" class="section section--care">
    <div class="container container--narrow">
      <div class="care reveal reveal--soft">
        ${button(links.telegram, labels.care, 'pill')}
      </div>
    </div>
  </section>
</main>

<footer class="footer">
  <nav class="footer__legal" aria-label="Юридическая информация">${siteConfig.legal.map(d => `<button type="button" data-legal="${esc(d.id)}">${esc(d.label)}</button>`).join('')}</nav>
  <p class="footer__copy">© ${new Date().getFullYear()} ${esc(siteConfig.brand)}</p>
</footer>

<dialog id="description-dialog" class="description-dialog" aria-labelledby="description-title">
  <button class="modal__close" type="button" id="description-close" aria-label="Закрыть">×</button>
  <div id="description-content"></div>
</dialog>

<dialog id="legal-dialog" class="description-dialog legal-dialog" aria-labelledby="legal-title">
  <button class="modal__close" type="button" id="legal-close" aria-label="Закрыть">×</button>
  <h2 class="modal__title" id="legal-title"></h2>
  <div class="legal-doc" id="legal-content"></div>
</dialog>

<dialog id="image-dialog" class="image-dialog" aria-label="Полноэкранный просмотр">
  <button type="button" class="image-dialog__close" aria-label="Закрыть">×</button>
  <button type="button" class="image-dialog__prev" aria-label="Предыдущее изображение">‹</button>
  <img class="image-dialog__image" alt="">
  <button type="button" class="image-dialog__next" aria-label="Следующее изображение">›</button>
  <p class="image-dialog__counter" aria-live="polite"></p>
</dialog>`;

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const dialog = document.getElementById('description-dialog');
let dialogTrigger = null;
let previousOverflow = '';

// ---------- Тёмное матовое модальное окно ----------
document.addEventListener('click', (e) => {
  const trigger = e.target.closest('[data-description]');
  if (!trigger) return;
  const kind = trigger.dataset.description;
  const item = (kind === 'product' ? products : kind === 'format' ? coachingFormats : directions).find(i => i.id === trigger.dataset.id);
  if (!item) return;

  const isProduct = kind === 'product';

  // Продукт из нескольких частей: своя разметка окна, без плашки и пилюль.
  if (isProduct && item.split) {
    document.getElementById('description-content').innerHTML = `
      <h2 class="modal__title" id="description-title">${esc(item.title)}</h2>
      <div class="description-divider">Описание продукта</div>
      <div class="product-split">${splitProductBody(item)}</div>`;
    dialogTrigger = trigger;
    previousOverflow = document.documentElement.style.overflow;
    dialog.showModal();
    dialog.scrollTop = 0;
    document.documentElement.style.overflow = 'hidden';
    document.getElementById('description-close').focus();
    return;
  }

  let body, footer;

  if (isProduct) {
    body = productBody(item);
    footer = `${item.price ? `<p class="modal__price">${esc(formatPrice(item.price))}</p>` : ''}${button(item.paymentUrl, labels.buy, 'buy')}`;
  } else if (kind === 'format') {
    body = formatBody(item);
    footer = `${item.price ? `<p class="modal__price">${esc(formatPrice(item.price))}</p>` : ''}${button(links.enroll, labels.enroll, 'light')}`;
  } else {
    body = `<p>${esc(item.description)}</p><h4>С чем можно прийти:</h4>${list(item.points)}<p>${esc(item.conclusion)}</p>`;
    footer = `<button type="button" class="btn btn--primary fx-btn" data-open-formats><span class="btn__label">${esc(labels.chooseFormat)}</span></button>`;
  }

  const tags = isProduct
    ? ((item.sections || []).length ? item.sections.map(s => s.title) : [item.title])
    : kind === 'format' ? [item.duration] : [item.title];

  const divider = isProduct ? 'Описание продукта' : kind === 'format' ? 'Описание формата' : 'Личное взаимодействие';

  // Капсулы оставляем только у форматов работы: там это время и длительность.
  const chips = kind === 'format' ? `<ul class="chip-list">${tags.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : '';

  document.getElementById('description-content').innerHTML = `
    <h2 class="modal__title" id="description-title">${esc(item.title)}</h2>
    <div class="description-divider">${esc(divider)}</div>
    ${chips}
    <div class="full-description">${body}</div>
    <div class="description-purchase">${footer}</div>`;

  dialogTrigger = trigger;
  previousOverflow = document.documentElement.style.overflow;
  dialog.showModal();
  dialog.scrollTop = 0;
  document.documentElement.style.overflow = 'hidden';
  document.getElementById('description-close').focus();
});

document.getElementById('description-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => {
  document.documentElement.style.overflow = previousOverflow;
  if (dialogTrigger) dialogTrigger.focus({preventScroll: true});
});
dialog.addEventListener('click', e => {
  if (e.target !== dialog) return;
  const r = dialog.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
});

// ---------- Юридические документы: текст открывается в окне, без скачивания ----------
const legalDialog = document.getElementById('legal-dialog');
let legalTrigger = null;
let legalOverflow = '';
let legalLocked = false;

// Снимаем блокировку прокрутки сразу, не дожидаясь события close:
// иначе при быстром повторном открытии в legalOverflow попадает 'hidden'.
function releaseLegalScroll() {
  if (!legalLocked) return;
  legalLocked = false;
  document.documentElement.style.overflow = legalOverflow;
}

function closeLegal() {
  legalDialog.close();
  releaseLegalScroll();
  if (legalTrigger) legalTrigger.focus({preventScroll: true});
}

const legalBlockHtml = (b) => b.type === 'title' ? `<p class="legal-doc__title">${esc(b.text)}</p>`
  : b.type === 'h' ? `<h3 class="legal-doc__h">${esc(b.text)}</h3>`
  : `<p class="legal-doc__p">${esc(b.text)}</p>`;

document.addEventListener('click', (e) => {
  const trigger = e.target.closest('[data-legal]');
  if (!trigger) return;
  const doc = legalDocuments.find(d => d.id === trigger.dataset.legal);
  if (!doc) return;
  document.getElementById('legal-title').textContent = doc.label;
  // Первая строка документа обычно повторяет название — не дублируем её.
  const blocks = doc.blocks.slice();
  while (blocks.length && blocks[0].type === 'title' &&
         blocks[0].text.toLowerCase() === doc.label.toLowerCase()) blocks.shift();
  document.getElementById('legal-content').innerHTML = blocks.map(legalBlockHtml).join('');
  legalTrigger = trigger;
  if (!legalLocked) {
    legalOverflow = document.documentElement.style.overflow;
    legalLocked = true;
  }
  legalDialog.showModal();
  legalDialog.scrollTop = 0;
  document.documentElement.style.overflow = 'hidden';
  document.getElementById('legal-close').focus();
});

document.getElementById('legal-close').addEventListener('click', closeLegal);
legalDialog.addEventListener('close', () => {
  // Окно могли успеть открыть снова — тогда блокировку не снимаем.
  if (legalDialog.open) return;
  releaseLegalScroll();
  if (legalTrigger) legalTrigger.focus({preventScroll: true});
});
legalDialog.addEventListener('click', e => {
  if (e.target !== legalDialog) return;
  const r = legalDialog.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) closeLegal();
});

// Карточки-«кнопки» (не <button>): открываем по Enter / Space.
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  const el = e.target.closest('[data-description], [data-open-formats]');
  if (!el || el.tagName === 'BUTTON' || el.tagName === 'A') return;
  e.preventDefault();
  el.click();
});

// ---------- Раскрывающиеся панели ----------
function bindPanel(buttonId, panelId) {
  const trigger = document.getElementById(buttonId);
  const panel = document.getElementById(panelId);
  let closing = null;
  trigger.addEventListener('click', () => {
    const open = trigger.getAttribute('aria-expanded') !== 'true';
    trigger.setAttribute('aria-expanded', String(open));
    const mark = trigger.querySelector('.toggle-mark');
    if (mark) mark.textContent = open ? '−' : '+';
    clearTimeout(closing);
    panel.inert = !open;
    if (open) {
      panel.hidden = false;
      requestAnimationFrame(() => requestAnimationFrame(() => panel.classList.add('is-open')));
    } else {
      panel.classList.remove('is-open');
      closing = setTimeout(() => { panel.hidden = true; }, reducedMotion.matches ? 0 : 380);
    }
  });
  panel.inert = true;
}
bindPanel('formats-button', 'formats-panel');
bindPanel('about-button', 'about-panel');

// ---------- «ВЫБРАТЬ ФОРМАТ» из описания темы: открыть форматы и прокрутить к ним ----------
function openFormats() {
  const panel = document.getElementById('formats-panel');
  const trigger = document.getElementById('formats-button');
  if (trigger.getAttribute('aria-expanded') !== 'true') trigger.click();
  const target = document.getElementById('formats');
  const top = target ? target.getBoundingClientRect().top + window.scrollY - 24 : 0;
  window.scrollTo({top, behavior: reducedMotion.matches ? 'auto' : 'smooth'});
  if (target) {
    target.classList.add('is-focused');
    setTimeout(() => target.classList.remove('is-focused'), 1400);
  }
  setTimeout(() => {
    const first = panel.querySelector('.frame');
    if (first) first.focus({preventScroll: true});
  }, reducedMotion.matches ? 0 : 420);
}

document.addEventListener('click', (e) => {
  const opener = e.target.closest('[data-open-formats]');
  if (!opener) return;
  e.preventDefault();
  if (dialog.open) dialog.close();
  setTimeout(openFormats, 90);
});

// ---------- Слайдер отзывов ----------
// Разметка .rv / [data-rv] обслуживается внешним reviews-slider.js
// (стрелки, точки, свайпы, клавиши ← →).

// ============================================================
//  ПЛАВНОЕ ВСПЛЫТИЕ БЛОКОВ ПРИ ПРОКРУТКЕ (.reveal)
// ============================================================
const revealElements = Array.from(document.querySelectorAll('.reveal'));

// ============================================================
//  СЧЁТЧИК: 1500 → 3000+
// ============================================================
const countNumber = document.getElementById('count-number');
const countPlus = document.getElementById('count-plus');
const proof = document.querySelector('.proof');
const COUNT_FROM = social.from;
const COUNT_TO = social.number;
const COUNT_MS = 1200;
let countStarted = false;

function startCount() {
  if (countStarted) return;
  countStarted = true;
  if (reducedMotion.matches) {
    countNumber.textContent = String(COUNT_TO);
    countPlus.classList.add('is-visible');
    return;
  }
  const start = performance.now();
  function tick(now) {
    const progress = Math.min((now - start) / COUNT_MS, 1);
    // Плавный разгон и мягкая остановка.
    const eased = 1 - Math.pow(1 - progress, 3);
    countNumber.textContent = String(Math.round(COUNT_FROM + (COUNT_TO - COUNT_FROM) * eased));
    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      countNumber.textContent = String(COUNT_TO);
      countPlus.classList.add('is-visible');
    }
  }
  requestAnimationFrame(tick);
}

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    });
  }, {threshold: 0.12, rootMargin: '0px 0px -6% 0px'});

  revealElements.forEach((element) => revealObserver.observe(element));
  document.documentElement.classList.add('has-reveal');

  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      proof.classList.add('is-visible');
      startCount();
      countObserver.disconnect();
    });
  }, {threshold: 0.12, rootMargin: '0px 0px -6% 0px'});
  countObserver.observe(proof);
} else {
  revealElements.forEach((element) => element.classList.add('is-visible'));
  proof.classList.add('is-visible');
  startCount();
}

// Запасной вариант: если счётчик так и не запустился, а скролл дошёл до него.
function countFallback() {
  if (countStarted) return;
  const rect = proof.getBoundingClientRect();
  if (rect.top < window.innerHeight * 0.92) {
    proof.classList.add('is-visible');
    startCount();
  }
}
window.addEventListener('scroll', countFallback, {passive: true});
window.addEventListener('resize', countFallback, {passive: true});
countFallback();

// ---------- Полноэкранный просмотр изображений ----------
const imageDialog = document.getElementById('image-dialog');
const imageView = imageDialog.querySelector('img');
let imageItems = [], imageIndex = 0, imageTrigger = null, imageOverflow = '';

function showImage(step = 0) {
  imageIndex = (imageIndex + step + imageItems.length) % imageItems.length;
  const item = imageItems[imageIndex];
  imageView.src = asset(item.src || item.image);
  imageView.alt = item.alt;
  imageDialog.querySelector('.image-dialog__counter').textContent = `${imageIndex + 1} / ${imageItems.length}`;
}

document.addEventListener('click', e => {
  const trigger = e.target.closest('.gallery__photo a, .rv__card');
  if (!trigger) return;
  e.preventDefault();
  const isReview = trigger.matches('.rv__card');
  imageItems = isReview ? reviews : gallery;
  imageIndex = isReview
    ? Math.max(0, Array.from(document.querySelectorAll('.rv__card')).indexOf(trigger))
    : Array.from(document.querySelectorAll('.gallery__photo a')).indexOf(trigger);
  imageTrigger = trigger;
  imageOverflow = document.documentElement.style.overflow;
  showImage();
  imageDialog.showModal();
  document.documentElement.style.overflow = 'hidden';
  imageDialog.querySelector('.image-dialog__close').focus();
});

imageDialog.querySelector('.image-dialog__close').addEventListener('click', () => imageDialog.close());
imageDialog.querySelector('.image-dialog__prev').addEventListener('click', () => showImage(-1));
imageDialog.querySelector('.image-dialog__next').addEventListener('click', () => showImage(1));
imageDialog.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
    e.preventDefault();
    showImage(e.key === 'ArrowLeft' ? -1 : 1);
  }
});
let imageTouch = null;
imageDialog.addEventListener('touchstart', e => { imageTouch = {x: e.touches[0].clientX, y: e.touches[0].clientY}; }, {passive:true});
imageDialog.addEventListener('touchend', e => {
  if (!imageTouch) return;
  const dx = e.changedTouches[0].clientX - imageTouch.x;
  const dy = e.changedTouches[0].clientY - imageTouch.y;
  imageTouch = null;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) showImage(dx < 0 ? 1 : -1);
}, {passive:true});
imageDialog.addEventListener('touchcancel', () => { imageTouch = null; }, {passive:true});
imageDialog.addEventListener('close', () => {
  document.documentElement.style.overflow = imageOverflow;
  if (imageTrigger) imageTrigger.focus({preventScroll: true});
});
})();
