/* ============================================================
   MARLESSO & IACUB (MI STUDIO) — PRODUCTION JAVASCRIPT
   Zero-lag optimized canvas, Anti-flood rate limiting & i18n
   ============================================================ */

// ============================================================
// 1. СЛОВАРЬ ПЕРЕВОДОВ (RU, RO, EN)
// ============================================================
const translations = {
  ru: {
    status_available: "Прием заказов открыт",
    nav_home: "Главная",
    nav_services: "Услуги",
    nav_portfolio: "Кейсы",
    nav_features: "Преимущества",
    nav_process: "Процесс",
    nav_faq: "FAQ",
    nav_buy_btn: "Купить",
    select_language: "Язык интерфейса:",
    mobile_buy_action: "Выбрать услугу и заказать",

    hero_badge_lead: "Инженерная студия разработчиков:",
    hero_title_prefix: "Разработка",
    hero_title_highlight: "сайтов, ПО и рекламных систем",
    hero_title_suffix: "для реальных результатов",
    hero_desc: "Прямая работа с основателями без менеджеров-посредников. Фиксированные прозрачные цены, высокая производительность и мгновенный контакт в Telegram.",
    hero_btn_explore: "Смотреть услуги и тарифы",
    hero_btn_tg: "Написать в Telegram",
    stat_1_label: "Фиксированный бюджет",
    stat_2_label: "Отклик в Telegram",
    stat_3_label: "Гарантия соблюдения сроков",

    sec_services_tag: "Тарифная сетка",
    sec_services_title: "Прозрачные тарифы без скрытых доплат",
    sec_services_sub: "Выберите нужную позицию и нажмите «Купить» для мгновенного согласования заказа в Telegram",

    card_ads_badge: "Marketing & Ads",
    card_ads_title: "Реклама",
    card_ads_desc: "Точная настройка таргетированной рекламы, креативы и конверсионное привлечение аудитории.",
    price_per_launch: "/ кампания",
    card_ads_f1: "Подбор целевых сегментов аудитории",
    card_ads_f2: "Создание продающих креативов",
    card_ads_f3: "Запуск в целевых каналах",
    card_ads_f4: "Анализ охватов и конверсий",
    btn_buy_ads: "Купить за 1 €",

    card_software_badge: "Engineering",
    card_software_title: "Программа",
    card_software_desc: "Разработка Telegram-ботов, утилит для ОС, автоматизации бизнес-процессов и парсеров данных.",
    price_per_project: "/ утилита",
    card_software_f1: "Telegram-бот или модуль автоматизации",
    card_software_f2: "Чистый, документированный код",
    card_software_f3: "Простое развертывание и конфиг",
    card_software_f4: "Техническое сопровождение",
    btn_buy_software: "Купить за 2 €",

    card_site_badge: "Рекомендуемый выбор",
    card_site_title: "Сайт",
    card_site_desc: "Современный адаптивный веб-сайт с высокой скоростью загрузки, плавной физикой и интеграцией Telegram.",
    price_per_site: "/ проект",
    card_site_f1: "Авторский UI/UX дизайн без шаблонов",
    card_site_f2: "100% мобильная и планшетная адаптивность",
    card_site_f3: "Мгновенный отклик и 0% задержек",
    card_site_f4: "Интеграция Telegram-контактов",
    btn_buy_site: "Купить за 3 €",

    sec_port_tag: "Портфолио студии",
    sec_port_title: "Недавние выполненные кейсы",
    sec_port_sub: "Реальные решения, созданные нашей командой для клиентов в Telegram",
    case_1_title: "Ad Traffic Growth Engine",
    case_1_desc: "Комплексная рекламная кампания в Telegram с таргетированными креативами, снизившая стоимость лида на 38%.",
    case_2_title: "Telegram Order Processing Bot",
    case_2_desc: "Высоконагруженный бот для автоматического приема платежей, парсинга цен и выдачи цифровых товаров.",
    case_3_title: "FinTech SaaS Landing Page",
    case_3_desc: "Сверхбыстрый посадочный сайт с рейтингом 99/100 Google Lighthouse, плавной интерактивностью и конверсией 12.4%.",

    sec_feat_tag: "Стандарты качества",
    sec_feat_title: "Почему клиенты доверяют нам",
    feat_1_title: "Сжатые сроки сдачи",
    feat_1_desc: "Приступаем к разработке сразу после подтверждения задачи без бюрократических задержек.",
    feat_2_title: "Фиксированная ставка",
    feat_2_desc: "Четкий бюджет без скрытых доплат: реклама 1 €, софт 2 €, сайт 3 €.",
    feat_3_title: "Прямой диалог",
    feat_3_desc: "Личный контакт с разработчиками @marlesso и @Cristiiacub для решения любых вопросов.",
    feat_4_title: "Контроль качества",
    feat_4_desc: "Тестирование на совместимость и гарантия корректной работы каждого релиза.",

    sec_proc_tag: "Процедура работы",
    sec_proc_title: "4 понятных шага до результата",
    step_1_title: "Выбор услуги",
    step_1_desc: "Определите формат: реклама, программа или создание полноценного сайта.",
    step_2_title: "Клик «Купить»",
    step_2_desc: "Откроется защищенное окно с прямыми контактами разработчиков в Telegram.",
    step_3_title: "Диалог в Telegram",
    step_3_desc: "Напишите @marlesso или @Cristiiacub для подтверждения и старта проекта.",
    step_4_title: "Сдача проекта",
    step_4_desc: "Получите готовый протестированный проект строго в оговоренные сроки.",

    sec_faq_tag: "Вопросы & Ответы",
    sec_faq_title: "Часто задаваемые вопросы",
    faq_q1: "Как защищены платежи и как оформляется заказ?",
    faq_a1: "При нажатии «Купить» открывается панель с верифицированными контактами основателей студии (@marlesso и @Cristiiacub). Вы связываетесь напрямую в защищенном чате Telegram, утверждаете детали и производите оплату удобным способом.",
    faq_q2: "В какие сроки сдается сайт за 3 €?",
    faq_a2: "Базовый релиз готовится в течение 24–48 часов после утверждения контента и структуры.",
    faq_q3: "К кому обращаться для заказа?",
    faq_a3: "Оба контакта (@marlesso и @Cristiiacub) являются сооснователями студии. Вы можете написать любому из них — сообщение будет обработано моментально.",

    security_banner_text: "Система защищена: активный Rate-Limiting, анти-флуд экранирование и валидация запросов.",
    footer_desc: "Профессиональная студия разработки и цифрового маркетинга: реклама 1 €, ПО 2 €, сайты 3 €.",
    footer_contacts_title: "Официальные контакты разработчиков",
    footer_rights: "Все права защищены.",

    modal_title: "Оформление заказа",
    modal_subtitle: "Свяжитесь напрямую с основателями для согласования задачи",
    modal_selected_label: "Выбранная услуга:",
    modal_contacts_heading: "Выберите разработчика для начала диалога в Telegram:",
    btn_copy: "Копия",
    btn_copied: "Готово",
    btn_open_chat: "Написать",
    template_ready_title: "Готовое сообщение:",
    btn_copy_template: "Скопировать текст",
    toast_nick_copied: "Ник {nick} скопирован в буфер!",
    toast_template_copied: "Шаблон скопирован! Вставьте его в диалог Telegram.",
    rate_limit_alert: "Защита от флуда активна. Подождите 3 сек...",

    service_names: {
      ads: "Реклама",
      software: "Программа",
      website: "Сайт",
      consult: "Консультация"
    },
    template_msg: "Здравствуйте! Хочу заказать услугу «{service}» за {price}. Подскажите реквизиты для оплаты и начала работы."
  },

  ro: {
    status_available: "Primim proiecte noi",
    nav_home: "Acasă",
    nav_services: "Servicii",
    nav_portfolio: "Portofoliu",
    nav_features: "Standarde",
    nav_process: "Proces",
    nav_faq: "FAQ",
    nav_buy_btn: "Cumpără",
    select_language: "Limbă interfață:",
    mobile_buy_action: "Alege serviciul și comandă",

    hero_badge_lead: "Studio ingineresc de dezvoltare:",
    hero_title_prefix: "Dezvoltare",
    hero_title_highlight: "site-uri, software și sisteme ad",
    hero_title_suffix: "pentru rezultate măsurabile",
    hero_desc: "Lucru direct cu fondatorii, fără intermediari. Prețuri fixe și transparente, performanță maximă și contact instant pe Telegram.",
    hero_btn_explore: "Vezi serviciile și tarifele",
    hero_btn_tg: "Scrie pe Telegram",
    stat_1_label: "Buget fix garantat",
    stat_2_label: "Răspuns pe Telegram",
    stat_3_label: "Garanție termene SLA",

    sec_services_tag: "Grilă tarife",
    sec_services_title: "Prețuri clare, fără taxe ascunse",
    sec_services_sub: "Alege poziția dorită și apasă «Cumpără» pentru acord rapid pe Telegram",

    card_ads_badge: "Marketing & Ads",
    card_ads_title: "Reclamă",
    card_ads_desc: "Configurare precisă a campaniilor targetate, creație grafică și atragere clienți.",
    price_per_launch: "/ campanie",
    card_ads_f1: "Selectare segmente audiență țintă",
    card_ads_f2: "Creare materiale promoționale",
    card_ads_f3: "Lansare în canale relevante",
    card_ads_f4: "Raport conversii și reach",
    btn_buy_ads: "Cumpără cu 1 €",

    card_software_badge: "Engineering",
    card_software_title: "Program",
    card_software_desc: "Dezvoltare boți de Telegram, utilitare OS, automatizare procese și parsare date.",
    price_per_project: "/ utilitar",
    card_software_f1: "Bot Telegram sau modul automat",
    card_software_f2: "Cod curat, modular și documentat",
    card_software_f3: "Configurare și instalare simplă",
    card_software_f4: "Suport tehnic dedicat",
    btn_buy_software: "Cumpără cu 2 €",

    card_site_badge: "Recomandarea noastră",
    card_site_title: "Site Web",
    card_site_desc: "Site web modern și adaptiv, viteză de încărcare extremă, fizică fluidă și butoane Telegram.",
    price_per_site: "/ proiect",
    card_site_f1: "Design UI/UX personalizat fără template-uri",
    card_site_f2: "100% adaptiv mobil, tabletă, desktop",
    card_site_f3: "Reactivitate instantă și zero lag",
    card_site_f4: "Integrare contacte oficiale Telegram",
    btn_buy_site: "Cumpără cu 3 €",

    sec_port_tag: "Portofoliul studioului",
    sec_port_title: "Proiecte recente livrate",
    sec_port_sub: "Soluții funcționale create de echipa noastră pentru clienți reali",
    case_1_title: "Ad Traffic Growth Engine",
    case_1_desc: "Campanie publicitară targetată pe Telegram cu reducere a costului per lead cu 38%.",
    case_2_title: "Telegram Order Processing Bot",
    case_2_desc: "Bot robust pentru procesare comenzi automate, verificare plăți și livrare fișiere digitale.",
    case_3_title: "FinTech SaaS Landing Page",
    case_3_desc: "Landing page ultrarapid, scor 99/100 Google Lighthouse și conversie de 12.4%.",

    sec_feat_tag: "Standarde calitate",
    sec_feat_title: "De ce clienții colaborează cu noi",
    feat_1_title: "Livrări rapide",
    feat_1_desc: "Demarăm execuția imediat după confirmare, eliminând birocrația inutilă.",
    feat_2_title: "Preț clar stabilit",
    feat_2_desc: "Fără costuri neprevăzute: reclamă 1 €, software 2 €, site 3 €.",
    feat_3_title: "Dialog direct",
    feat_3_desc: "Contact direct cu dezvoltatorii @marlesso și @Cristiiacub pentru orice cerință.",
    feat_4_title: "Controlul calității",
    feat_4_desc: "Testare amănunțită și asigurarea bunei funcționări pentru fiecare livrabil.",

    sec_proc_tag: "Fluxul de lucru",
    sec_proc_title: "4 pași simpli până la livrare",
    step_1_title: "Alegerea soluției",
    step_1_desc: "Selectează pachetul necesar: promovare, software sau website complet.",
    step_2_title: "Apasă «Cumpără»",
    step_2_desc: "Se deschide fereastra securizată cu profilele oficiale de Telegram.",
    step_3_title: "Discuție pe Telegram",
    step_3_desc: "Scrie către @marlesso sau @Cristiiacub pentru detalii și lansare.",
    step_4_title: "Recepția proiectului",
    step_4_desc: "Primești proiectul finalizat și testat, exact în termenul convenit.",

    sec_faq_tag: "Întrebări frecvente",
    sec_faq_title: "Tot ce trebuie să știi înainte de comandă",
    faq_q1: "Cum se procesează plățile și comanda?",
    faq_a1: "La click pe «Cumpără» se deschide panoul cu datele oficiale ale fondatorilor (@marlesso și @Cristiiacub). Stabiliți detaliile în Telegram și efectuați plata securizat prin metoda preferată.",
    faq_q2: "În cât timp este gata un site de 3 €?",
    faq_a2: "Versiunea inițială este gata în 24–48 de ore de la stabilirea structurii.",
    faq_q3: "Cui trebuie să mă adresez?",
    faq_a3: "Ambii (@marlesso și @Cristiiacub) sunt fondatori. Poți scrie oricăruia dintre ei, vei primi răspuns imediat.",

    security_banner_text: "Sistem protejat: Rate-Limiting activ, ecranare anti-flood și validare cereri.",
    footer_desc: "Studio profesionist de dezvoltare și marketing digital: reclamă 1 €, soft 2 €, site-uri 3 €.",
    footer_contacts_title: "Contacte oficiale dezvoltatori",
    footer_rights: "Toate drepturile rezervate.",

    modal_title: "Lansare comandă",
    modal_subtitle: "Contactează direct fondatorii pentru stabilirea cerințelor",
    modal_selected_label: "Serviciu selectat:",
    modal_contacts_heading: "Alege dezvoltatorul pentru a începe conversația pe Telegram:",
    btn_copy: "Copiază",
    btn_copied: "Gata",
    btn_open_chat: "Scrie",
    template_ready_title: "Mesaj pregătit:",
    btn_copy_template: "Copiază text",
    toast_nick_copied: "Profilul {nick} a fost copiat!",
    toast_template_copied: "Mesajul a fost copiat! Lipește-l în Telegram.",
    rate_limit_alert: "Protecție anti-flood activă. Așteaptă 3 secunde...",

    service_names: {
      ads: "Reclamă",
      software: "Program",
      website: "Site Web",
      consult: "Consultanță"
    },
    template_msg: "Bună ziua! Doresc să comand serviciul «{service}» la tariful de {price}. Cum putem începe?"
  },

  en: {
    status_available: "Accepting new projects",
    nav_home: "Home",
    nav_services: "Services",
    nav_portfolio: "Cases",
    nav_features: "Standards",
    nav_process: "Process",
    nav_faq: "FAQ",
    nav_buy_btn: "Buy",
    select_language: "Interface Language:",
    mobile_buy_action: "Choose Service & Order",

    hero_badge_lead: "Engineering development studio:",
    hero_title_prefix: "Bespoke engineering of",
    hero_title_highlight: "websites, software & ad systems",
    hero_title_suffix: "delivering measurable impact",
    hero_desc: "Direct collaboration with senior engineers without account managers. Fixed pricing, ultra-fast delivery, and instant Telegram contact.",
    hero_btn_explore: "Explore services & pricing",
    hero_btn_tg: "Chat on Telegram",
    stat_1_label: "Fixed budget guarantee",
    stat_2_label: "Telegram response",
    stat_3_label: "SLA delivery commitment",

    sec_services_tag: "Service Tiers",
    sec_services_title: "Crystal-clear pricing with zero hidden fees",
    sec_services_sub: "Choose your package and hit 'Buy' for instant setup via direct Telegram chat",

    card_ads_badge: "Marketing & Ads",
    card_ads_title: "Advertising",
    card_ads_desc: "Precision targeted advertising setup, conversion creatives, and audience acquisition.",
    price_per_launch: "/ campaign",
    card_ads_f1: "Target audience segmenting",
    card_ads_f2: "High-converting creative design",
    card_ads_f3: "Targeted channel placement",
    card_ads_f4: "Reach and conversion analytics",
    btn_buy_ads: "Buy for 1 €",

    card_software_badge: "Engineering",
    card_software_title: "Software",
    card_software_desc: "Development of Telegram bots, OS utilities, business automation pipelines, and scrapers.",
    price_per_project: "/ utility",
    card_software_f1: "Telegram bot or automation module",
    card_software_f2: "Clean, modular & documented code",
    card_software_f3: "Simple deployment & configuration",
    card_software_f4: "Dedicated technical support",
    btn_buy_software: "Buy for 2 €",

    card_site_badge: "Recommended Choice",
    card_site_title: "Website",
    card_site_desc: "Modern responsive website with blazing load times, fluid physics, and direct Telegram links.",
    price_per_site: "/ project",
    card_site_f1: "Custom UI/UX without templates",
    card_site_f2: "100% mobile, tablet & desktop ready",
    card_site_f3: "Instant response & zero dropped frames",
    card_site_f4: "Integrated verified Telegram handles",
    btn_buy_site: "Buy for 3 €",

    sec_port_tag: "Studio Cases",
    sec_port_title: "Recent Delivered Projects",
    sec_port_sub: "Production deliverables crafted by our engineering team for Telegram clients",
    case_1_title: "Ad Traffic Growth Engine",
    case_1_desc: "Full-cycle Telegram ad strategy with targeted creatives, dropping cost per lead by 38%.",
    case_2_title: "Telegram Order Processing Bot",
    case_2_desc: "High-throughput automation bot handling payment validation and instant digital fulfillment.",
    case_3_title: "FinTech SaaS Landing Page",
    case_3_desc: "Ultra-fast landing with 99/100 Google Lighthouse score and a 12.4% conversion rate.",

    sec_feat_tag: "Quality Benchmarks",
    sec_feat_title: "Why clients rely on our engineering",
    feat_1_title: "Tight delivery SLAs",
    feat_1_desc: "We start work immediately upon confirmation, cutting through red tape.",
    feat_2_title: "Locked-in pricing",
    feat_2_desc: "Transparent rates: ads 1 €, software 2 €, websites 3 €.",
    feat_3_title: "Direct developer line",
    feat_3_desc: "Personal dialogue with creators @marlesso and @Cristiiacub.",
    feat_4_title: "Rigorous QA testing",
    feat_4_desc: "Cross-platform verification and performance audits before handover.",

    sec_proc_tag: "Workflow",
    sec_proc_title: "4 transparent steps to deployment",
    step_1_title: "Service selection",
    step_1_desc: "Select your scope: advertising, utility software, or full website.",
    step_2_title: "Hit 'Buy'",
    step_2_desc: "Protected modal reveals direct verified handles of the lead engineers.",
    step_3_title: "Telegram dialogue",
    step_3_desc: "Message @marlesso or @Cristiiacub to lock in parameters and kickoff.",
    step_4_title: "Project delivery",
    step_4_desc: "Receive your production-tested deliverable precisely on schedule.",

    sec_faq_tag: "FAQ",
    sec_faq_title: "Frequently Asked Questions",
    faq_q1: "How are payments handled and orders started?",
    faq_a1: "Clicking 'Buy' opens the panel with verified Telegram contacts of the founders (@marlesso and @Cristiiacub). You discuss details in a direct secure chat and settle payment via preferred channel.",
    faq_q2: "What is the turnaround time for the 3 € website?",
    faq_a2: "The baseline deployment is delivered within 24–48 hours from structure confirmation.",
    faq_q3: "Who should I message?",
    faq_a3: "Both (@marlesso and @Cristiiacub) are studio founders. Message either for an immediate response.",

    security_banner_text: "System Protected: Active Rate-Limiting, anti-flood shields, and input sanitization.",
    footer_desc: "Bespoke digital engineering and growth studio: ads 1 €, software 2 €, websites 3 €.",
    footer_contacts_title: "Official Developer Contacts",
    footer_rights: "All rights reserved.",

    modal_title: "Order Placement",
    modal_subtitle: "Connect directly with the founders to establish parameters",
    modal_selected_label: "Selected Service:",
    modal_contacts_heading: "Choose an engineer to start your Telegram dialogue:",
    btn_copy: "Copy",
    btn_copied: "Done",
    btn_open_chat: "Message",
    template_ready_title: "Pre-written text:",
    btn_copy_template: "Copy text",
    toast_nick_copied: "Handle {nick} copied to clipboard!",
    toast_template_copied: "Template copied! Paste it in Telegram.",
    rate_limit_alert: "Rate-limit active: Anti-flood protection cooldown (3s)...",

    service_names: {
      ads: "Advertising",
      software: "Software",
      website: "Website",
      consult: "Consultation"
    },
    template_msg: "Hello! I would like to order the '{service}' package for {price}. How can we proceed with kickoff?"
  }
};

let currentLanguage = localStorage.getItem('mi_lang') || 'ru';
let activeServiceKey = 'website';
let activePrice = '3 €';

// ============================================================
// 2. АНТИ-ФЛУД / RATE-LIMITING СИСТЕМА (CLIENT-SIDE SHIELD)
// ============================================================
const actionRateLimiter = {
  timestamps: [],
  maxActions: 4,
  intervalMs: 3000,
  cooldownUntil: 0,

  checkAllowed() {
    const now = Date.now();
    if (now < this.cooldownUntil) {
      return false;
    }
    // Очищаем старые таймстемпы
    this.timestamps = this.timestamps.filter(t => now - t < this.intervalMs);

    if (this.timestamps.length >= this.maxActions) {
      this.cooldownUntil = now + 3500; // 3.5 секунды кулдауна
      return false;
    }

    this.timestamps.push(now);
    return true;
  }
};

// ============================================================
// 3. УПРАВЛЕНИЕ ЯЗЫКАМИ
// ============================================================
function setLanguage(lang) {
  if (!translations[lang]) lang = 'ru';
  currentLanguage = lang;
  localStorage.setItem('mi_lang', lang);

  const t = translations[lang];

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key]) {
      el.textContent = t[key];
    }
  });

  const flagMap = { ru: '🇷🇺', ro: '🇷🇴', en: '🇬🇧' };
  const codeMap = { ru: 'RU', ro: 'RO', en: 'EN' };

  document.getElementById('lang-flag').textContent = flagMap[lang];
  document.getElementById('lang-code').textContent = codeMap[lang];

  document.querySelectorAll('.lang-option').forEach(opt => {
    opt.classList.toggle('active', opt.getAttribute('data-lang') === lang);
  });

  document.querySelectorAll('.m-lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
  });

  updateModalContent();
}

function updateModalContent() {
  const t = translations[currentLanguage];
  const serviceName = t.service_names[activeServiceKey] || t.service_names.website;

  document.getElementById('modal-service-name').textContent = serviceName;
  document.getElementById('modal-service-price').textContent = activePrice;

  const templateStr = t.template_msg
    .replace('{service}', serviceName)
    .replace('{price}', activePrice);

  document.getElementById('template-message-text').textContent = templateStr;
}

// ============================================================
// 4. ОПТИМИЗИРОВАННЫЙ CANVAS БЕЗ ЛАГОВ (ZERO-LAG 60-120 FPS)
// Убраны тяжелые градиенты и квадратичные вычисления
// ============================================================
function initOptimizedCanvas() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d', { alpha: true });
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }, 150);
  });

  // Оптимальное количество частиц (40-45 штук, абсолютно плавный рендер)
  const count = Math.min(Math.floor((width * height) / 28000), 45);
  const particles = [];
  const maxDistance = 135;
  const maxDistanceSq = maxDistance * maxDistance;

  // Предвычисленные чистые цвета без постоянных аллокаций памяти
  const colors = [
    { r: 0, g: 240, b: 255 },  // Cyan
    { r: 139, g: 92, b: 246 }, // Purple
    { r: 59, g: 130, b: 246 }  // Blue
  ];

  for (let i = 0; i < count; i++) {
    const col = colors[i % colors.length];
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      size: Math.random() * 1.5 + 1.0,
      r: col.r,
      g: col.g,
      b: col.b,
      rgbaStr: `rgb(${col.r},${col.g},${col.b})`
    });
  }

  // Троттлинг движения мыши через requestAnimationFrame
  const mouse = { x: -1000, y: -1000, active: false };
  let mouseRafPending = false;

  window.addEventListener('mousemove', e => {
    if (!mouseRafPending) {
      mouseRafPending = true;
      requestAnimationFrame(() => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
        mouse.active = true;
        mouseRafPending = false;
      });
    }
  }, { passive: true });

  window.addEventListener('mouseleave', () => {
    mouse.active = false;
  }, { passive: true });

  // Автопауза если вкладка скрыта
  let isTabVisible = !document.hidden;
  document.addEventListener('visibilitychange', () => {
    isTabVisible = !document.hidden;
    if (isTabVisible) requestAnimationFrame(render);
  });

  function render() {
    if (!isTabVisible) return;

    ctx.clearRect(0, 0, width, height);

    // 1. Отрисовка линий связи между частицами
    for (let i = 0; i < particles.length; i++) {
      const p1 = particles[i];

      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p1.x - p2.x;
        const dy = p1.y - p2.y;
        const distSq = dx * dx + dy * dy;

        // Быстрое сравнение без Math.sqrt!
        if (distSq < maxDistanceSq) {
          const alpha = (1 - distSq / maxDistanceSq) * 0.22;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(139, 92, 246, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      // 2. Линия к мыши
      if (mouse.active) {
        const mdx = p1.x - mouse.x;
        const mdy = p1.y - mouse.y;
        const mDistSq = mdx * mdx + mdy * mdy;
        const mouseRadiusSq = 140 * 140;

        if (mDistSq < mouseRadiusSq) {
          const mAlpha = (1 - mDistSq / mouseRadiusSq) * 0.35;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(0, 240, 255, ${mAlpha})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
      }

      // 3. Обновление координат
      p1.x += p1.vx;
      p1.y += p1.vy;

      if (p1.x < 0 || p1.x > width) p1.vx *= -1;
      if (p1.y < 0 || p1.y > height) p1.vy *= -1;

      // 4. Отрисовка точки (быстрая, без создания градиентов)
      ctx.beginPath();
      ctx.arc(p1.x, p1.y, p1.size, 0, Math.PI * 2);
      ctx.fillStyle = p1.rgbaStr;
      ctx.fill();
    }

    requestAnimationFrame(render);
  }

  requestAnimationFrame(render);
}

// ============================================================
// 5. ИНИЦИАЛИЗАЦИЯ И СЛУШАТЕЛИ
// ============================================================
document.addEventListener('DOMContentLoaded', () => {

  // Запуск оптимизированного фона
  initOptimizedCanvas();

  // Применяем язык
  setLanguage(currentLanguage);

  // Выпадающее меню языка
  const langDropdown = document.getElementById('lang-dropdown');
  const langCurrentBtn = document.getElementById('lang-current-btn');

  langCurrentBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    langDropdown.classList.toggle('open');
  });

  document.querySelectorAll('.lang-option').forEach(opt => {
    opt.addEventListener('click', () => {
      setLanguage(opt.getAttribute('data-lang'));
      langDropdown.classList.remove('open');
    });
  });

  document.addEventListener('click', () => {
    langDropdown.classList.remove('open');
  });

  document.querySelectorAll('.m-lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      setLanguage(btn.getAttribute('data-lang'));
    });
  });

  // Модалка
  const orderModal = document.getElementById('order-modal');
  const modalClose = document.getElementById('modal-close');
  const templateTextEl = document.getElementById('template-message-text');
  const copyTemplateBtn = document.getElementById('copy-template-btn');
  const toast = document.getElementById('toast');
  const toastText = document.getElementById('toast-text');
  const honeypotInput = document.getElementById('sec-honeypot');

  window.handleServiceBuy = function(serviceKey, price) {
    // Проверка honeypot (защита от ботов)
    if (honeypotInput && honeypotInput.value.length > 0) {
      console.warn('Bot detected by honeypot.');
      return;
    }

    // Проверка Rate-Limiting
    if (!actionRateLimiter.checkAllowed()) {
      showToast(translations[currentLanguage].rate_limit_alert, true);
      return;
    }

    activeServiceKey = serviceKey;
    activePrice = price;

    updateModalContent();
    orderModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  document.getElementById('hero-tg-btn').addEventListener('click', () => {
    window.handleServiceBuy('consult', 'Free');
  });

  function closeModal() {
    orderModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  modalClose.addEventListener('click', closeModal);

  orderModal.addEventListener('click', (e) => {
    if (e.target === orderModal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && orderModal.classList.contains('active')) {
      closeModal();
    }
  });

  // Копирование ника
  window.copyToClipboard = function(nick, buttonElement) {
    if (!actionRateLimiter.checkAllowed()) {
      showToast(translations[currentLanguage].rate_limit_alert, true);
      return;
    }

    navigator.clipboard.writeText(nick).then(() => {
      const t = translations[currentLanguage];
      showToast(t.toast_nick_copied.replace('{nick}', nick));

      if (buttonElement) {
        const originalHtml = buttonElement.innerHTML;
        buttonElement.innerHTML = `
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
          <span>${t.btn_copied}</span>
        `;
        buttonElement.style.borderColor = '#10b981';
        buttonElement.style.color = '#10b981';

        setTimeout(() => {
          buttonElement.innerHTML = originalHtml;
          buttonElement.style.borderColor = '';
          buttonElement.style.color = '';
        }, 1600);
      }
    });
  };

  // Копирование текста
  copyTemplateBtn.addEventListener('click', () => {
    if (!actionRateLimiter.checkAllowed()) {
      showToast(translations[currentLanguage].rate_limit_alert, true);
      return;
    }

    const text = templateTextEl.textContent.trim();
    navigator.clipboard.writeText(text).then(() => {
      showToast(translations[currentLanguage].toast_template_copied);
    });
  });

  let toastTimer;
  function showToast(msg, isWarning = false) {
    clearTimeout(toastTimer);
    toastText.textContent = msg;
    toast.classList.toggle('rate-limit-warning', isWarning);
    toast.classList.add('show');
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2500);
  }

  // Скролл навбара
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });

  // Мобильное меню
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  mobileToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
  });

  document.querySelectorAll('.mobile-link, .btn-mobile-buy').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
    });
  });

  // Scroll reveal
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

  revealElements.forEach(el => revealObserver.observe(el));

  // FAQ аккордеон
  document.querySelectorAll('.faq-item').forEach(item => {
    const btn = item.querySelector('.faq-question');
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  const firstFaq = document.querySelector('.faq-item');
  if (firstFaq) firstFaq.classList.add('open');
});
