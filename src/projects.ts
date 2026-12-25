import publicAsset0 from './assets/screenshots/marketplace-en-1.png';
import publicAsset1 from './assets/screenshots/marketplace-ru-1.png';
import publicAsset2 from './assets/screenshots/marketplace-en-2.png';
import publicAsset3 from './assets/screenshots/marketplace-en-3.png';
import publicAsset4 from './assets/screenshots/marketplace-ru-2.png';
import publicAsset5 from './assets/screenshots/marketplace-ru-3.png';
import publicAsset6 from './assets/screenshots/nabiora-community-en-1.png';
import publicAsset7 from './assets/screenshots/nabiora-community-ru-1.png';
import publicAsset8 from './assets/screenshots/nabiora-community-en-2.png';
import publicAsset9 from './assets/screenshots/nabiora-community-en-3.png';
import publicAsset10 from './assets/screenshots/nabiora-community-ru-2.png';
import publicAsset11 from './assets/screenshots/nabiora-community-ru-3.png';
import publicAsset12 from './assets/screenshots/nizam-portal-en-1.png';
import publicAsset13 from './assets/screenshots/nizam-portal-ru-1.png';
import publicAsset14 from './assets/screenshots/nizam-portal-en-2.png';
import publicAsset15 from './assets/screenshots/nizam-portal-en-3.png';
import publicAsset16 from './assets/screenshots/nizam-portal-ru-2.png';
import publicAsset17 from './assets/screenshots/nizam-portal-ru-3.png';
import publicAsset18 from './assets/screenshots/world-debt-clock-concept.webp';
import publicAsset19 from './assets/screenshots/pocket-rates-desktop.webp';
import publicAsset20 from './assets/screenshots/pocket-rates-mobile.webp';
import publicAsset21 from './assets/screenshots/calc-en.png';
import publicAsset22 from './assets/screenshots/calc-ru.png';
import publicAsset23 from './assets/screenshots/car-calc.png';
import publicAsset24 from './assets/screenshots/profit-calc.png';
import publicAsset25 from './assets/screenshots/volumepilot-site.png';
import publicAsset26 from './assets/screenshots/nightvoice.png';
import publicAsset27 from './assets/screenshots/pdf-editor-desktop.webp';
import publicAsset28 from './assets/screenshots/pdf-editor-mobile.webp';
import publicAsset29 from './assets/screenshots/kids-tracker-en-1.png';
import publicAsset30 from './assets/screenshots/kids-tracker-en-2.png';
import publicAsset31 from './assets/screenshots/kids-tracker-en-3.png';
import publicAsset32 from './assets/screenshots/kitchen-cad-desktop.webp';
import publicAsset33 from './assets/screenshots/kitchen-cad-mobile.webp';
import publicAsset34 from './assets/screenshots/crawlvero-desktop.webp';
import publicAsset35 from './assets/screenshots/crawlvero-mobile.webp';

export type Language = 'ru' | 'en';
export type DemoStatus = 'live' | 'source' | 'preparing' | 'internal' | 'ready';
export type ProjectType = 'app' | 'site' | 'calculator' | 'tooling' | 'game' | 'pipeline' | 'ecosystem';
export type ProjectVisibility = 'public' | 'private' | 'local-only';
export type SourceVisibility = 'public' | 'private' | 'mixed' | 'local-only';
export type PreviewKind = 'actual' | 'concept';
export type ProjectCategory =
  | 'web-platforms'
  | 'calculators'
  | 'audio-media'
  | 'mobile-apps'
  | 'ai-3d-gamedev'
  | 'research-infra';

export interface CategoryInfo {
  id: ProjectCategory;
  title: Record<Language, string>;
  shortTitle: Record<Language, string>;
  subtitle: Record<Language, string>;
  icon: string;
}

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'web-platforms',
    shortTitle: { en: 'Web & SaaS', ru: 'Веб и SaaS' },
    title: {
      en: 'Web & SaaS Platforms',
      ru: 'Веб- и SaaS-платформы',
    },
    subtitle: {
      en: 'Full-stack marketplaces, community portals, SaaS products, and business platforms',
      ru: 'Маркетплейсы, порталы сообществ, SaaS-продукты и корпоративные платформы',
    },
    icon: 'layout-grid',
  },
  {
    id: 'calculators',
    shortTitle: { en: 'Finance', ru: 'Финансы' },
    title: {
      en: 'FinTech & Analytics Calculators',
      ru: 'Финансовые и аналитические калькуляторы',
    },
    subtitle: {
      en: 'PWA suites for trading, spot/perpetuals ROI, and automotive finance models',
      ru: 'PWA-комплексы для криптотрейдинга, спота, фьючерсов и автокредитов',
    },
    icon: 'calculator',
  },
  {
    id: 'audio-media',
    shortTitle: { en: 'Audio & Video', ru: 'Аудио и видео' },
    title: {
      en: 'Audio, Video & Media Software',
      ru: 'Аудио, видео и медиа-инструменты',
    },
    subtitle: {
      en: 'Desktop utilities, AI voice stabilization, automated video studios, and streaming scripts',
      ru: 'Десктопные утилиты, стабилизация звука, видеогенерация и медиа-скрипты',
    },
    icon: 'volume-2',
  },
  {
    id: 'mobile-apps',
    shortTitle: { en: 'Apps', ru: 'Приложения' },
    title: {
      en: 'Mobile & Productivity Systems',
      ru: 'Мобильные и прикладные системы',
    },
    subtitle: {
      en: 'Cross-platform productivity tools, local-first desktop software, real-time sync, and Android apps',
      ru: 'Кроссплатформенные инструменты, локальные desktop-приложения, синхронизация и Android-разработка',
    },
    icon: 'smartphone',
  },
  {
    id: 'ai-3d-gamedev',
    shortTitle: { en: 'CAD, 3D & Games', ru: 'CAD, 3D и игры' },
    title: {
      en: 'AI, CAD, 3D & Game Dev',
      ru: 'ИИ, CAD, 3D и разработка игр',
    },
    subtitle: {
      en: 'Parametric CAD, generative 3D pipelines, Blender tooling, and Roblox games',
      ru: 'Параметрический CAD, генеративные 3D-пайплайны, Blender-инструменты и игры Roblox',
    },
    icon: 'sparkles',
  },
  {
    id: 'research-infra',
    shortTitle: { en: 'AI & Infra', ru: 'AI и системы' },
    title: {
      en: 'Research, AI Agents & Infrastructure',
      ru: 'Исследования, AI-агенты и сетевая инфраструктура',
    },
    subtitle: {
      en: 'Algorithmic backtesting engines, microservice orchestrators, and private mesh tunnels',
      ru: 'Бэктестинг торговых стратегий, микросервисы AI и сетевые туннели',
    },
    icon: 'cpu',
  },
];

export interface CompanionLink {
  label: Record<Language, string>;
  url?: string;
  type: 'app' | 'site' | 'admin' | 'android' | 'repo';
  note?: Record<Language, string>;
}

export interface Project {
  slug: string;
  name: Record<Language, string>;
  category: ProjectCategory;
  type: ProjectType;
  visibility: ProjectVisibility;
  sourceVisibility?: SourceVisibility;
  demoStatus: DemoStatus;
  /** Approximate product maturity shown in the portfolio, not a delivery commitment. */
  completion?: number;
  previewKind?: PreviewKind;
  thumbnail: Record<Language, string>;
  screenshots?: Record<Language, string[]>;
  summary: Record<Language, string>;
  purpose: Record<Language, string>;
  features: Record<Language, string[]>;
  technicalNotes: Record<Language, string[]>;
  stack: string[];
  outcomes: Record<Language, string[]>;
  repo?: string;
  githubUrl?: string;
  siteUrl?: string;
  companion?: CompanionLink;
  badge?: Record<Language, string>;
}

export const projects: Project[] = [
  {
    "slug": "nabiora-marketplace",
    "name": {
      "en": "Nabiora Marketplace",
      "ru": "Nabiora Marketplace (Хургада)"
    },
    "category": "web-platforms",
    "type": "ecosystem",
    "visibility": "public",
    "demoStatus": "live",
    "thumbnail": {
      "en": publicAsset0,
      "ru": publicAsset1
    },
    "screenshots": {
      "en": [
        publicAsset0,
        publicAsset2,
        publicAsset3
      ],
      "ru": [
        publicAsset1,
        publicAsset4,
        publicAsset5
      ]
    },
    "badge": {
      "en": "Live Marketplace",
      "ru": "Работает онлайн"
    },
    "siteUrl": "https://nabiora.com/en/egypt",
    "summary": {
      "en": "Multilingual classifieds marketplace for goods, real estate, vehicles, jobs, services, and local businesses in Egypt.",
      "ru": "Многоязычный маркетплейс объявлений для товаров, недвижимости, транспорта, услуг, работы и локального бизнеса в Египте."
    },
    "purpose": {
      "en": "Multilingual classifieds marketplace for goods, real estate, vehicles, jobs, services, and local businesses in Egypt.",
      "ru": "Многоязычный маркетплейс объявлений для товаров, недвижимости, транспорта, услуг, работы и локального бизнеса в Египте."
    },
    "features": {
      "en": [
        "Tri-lingual localized catalog (RU / EN / AR) with full bidirectional RTL/LTR layout rendering.",
        "Structured vertical categories: Real Estate, Auto/Marine, Electronics, Jobs, and Verified Services.",
        "Listing lifecycle management covering moderation, revisions, expiry, renewal, archive, favorites, and messages.",
        "Localized Hurghada district landing pages and editorial guides support commercial discovery without exposing private operational tools.",
        "Server-side translation services use shared budget accounting and provider limits across the Nabiora product family.",
        "Responsive image variants and private-media handling backed by Supabase Storage when production data mode is enabled.",
        "Installable PWA shell with a service worker and controlled caching strategy."
      ],
      "ru": [
        "Трехъязычный локализованный каталог (RU / EN / AR) с поддержкой RTL/LTR-интерфейса.",
        "Структурированные категории: Недвижимость, Авто/Яхты, Электроника, Вакансии и Проверенные услуги.",
        "Жизненный цикл объявлений: модерация, правки, срок действия, продление, архив, избранное и сообщения.",
        "Локализованные посадочные страницы районов Хургады и редакционные гайды помогают органическому поиску без раскрытия внутренних инструментов.",
        "Серверные переводы используют общий учёт бюджета и лимитов провайдеров для продуктов Nabiora.",
        "Адаптивные варианты изображений и приватные медиа через Supabase Storage при включённом production-режиме данных.",
        "Устанавливаемая PWA-оболочка с service worker и контролируемой стратегией кэширования."
      ]
    },
    "technicalNotes": {
      "ru": [
        "Публичная витрина проекта. Возможности демонстрации зависят от текущего выпуска."
      ],
      "en": [
        "Public project showcase. Demo capabilities depend on the current release."
      ]
    },
    "stack": [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "Supabase",
      "Cloudflare Workers",
      "PWA"
    ],
    "outcomes": {
      "ru": [
        "Проект представлен в публичном портфолио."
      ],
      "en": [
        "Included in the public portfolio."
      ]
    }
  },
  {
    "slug": "nabiora-community",
    "name": {
      "en": "Nabiora Community Portal",
      "ru": "Nabiora Community (Инфо-портал)"
    },
    "category": "web-platforms",
    "type": "site",
    "visibility": "public",
    "demoStatus": "live",
    "thumbnail": {
      "en": publicAsset6,
      "ru": publicAsset7
    },
    "screenshots": {
      "en": [
        publicAsset6,
        publicAsset8,
        publicAsset9
      ],
      "ru": [
        publicAsset7,
        publicAsset10,
        publicAsset11
      ]
    },
    "badge": {
      "en": "Live Portal",
      "ru": "Работает онлайн"
    },
    "siteUrl": "https://community.nabiora.com/en",
    "summary": {
      "en": "SSR community portal for Egypt with a moderated forum, multilingual guides, local news, a channel directory, and practical city tools.",
      "ru": "SSR-портал сообщества в Египте с модерируемым форумом, многоязычными гайдами, локальными новостями, каталогом каналов и городскими инструментами."
    },
    "purpose": {
      "en": "SSR community portal for Egypt with a moderated forum, multilingual guides, local news, a channel directory, and practical city tools.",
      "ru": "SSR-портал сообщества в Египте с модерируемым форумом, многоязычными гайдами, локальными новостями, каталогом каналов и городскими инструментами."
    },
    "features": {
      "en": [
        "Moderated forum with published, pending, hidden, and locked content states enforced by RLS.",
        "Markdown/MDX guide collection and stable multilingual routes in RU, EN, and AR with RTL support.",
        "Local-news ingestion with deduplication, structured content pages, channel-directory discovery, and a compact map preview.",
        "Profile onboarding with user-selected public names and safe avatar options.",
        "Server-side weather and currency tools with public snapshot refresh jobs."
      ],
      "ru": [
        "Модерируемый форум со статусами published, pending, hidden и locked, которые контролируются через RLS.",
        "Коллекция Markdown/MDX-гайдов и стабильные маршруты RU, EN и AR с поддержкой RTL.",
        "Загрузка локальных новостей с дедупликацией, структурированные контентные страницы, каталог каналов и компактный превью-режим карты.",
        "Онбординг профиля с выбранным пользователем публичным именем и безопасными вариантами аватара.",
        "Серверные инструменты погоды и валют с обновлением публичных снимков по расписанию."
      ]
    },
    "technicalNotes": {
      "ru": [
        "Публичная витрина проекта. Возможности демонстрации зависят от текущего выпуска."
      ],
      "en": [
        "Public project showcase. Demo capabilities depend on the current release."
      ]
    },
    "stack": [
      "Astro 7",
      "React 19",
      "TypeScript",
      "Supabase",
      "Cloudflare Workers",
      "SSR",
      "i18n (AR/EN/RU)"
    ],
    "outcomes": {
      "ru": [
        "Проект представлен в публичном портфолио."
      ],
      "en": [
        "Included in the public portfolio."
      ]
    }
  },
  {
    "slug": "nizam-al-tayyibat",
    "name": {
      "en": "Nizam Al-Tayyibat Health Portal",
      "ru": "Низам Аль-Тайибат (Здоровье)"
    },
    "category": "web-platforms",
    "type": "site",
    "visibility": "public",
    "demoStatus": "live",
    "thumbnail": {
      "en": publicAsset12,
      "ru": publicAsset13
    },
    "screenshots": {
      "en": [
        publicAsset12,
        publicAsset14,
        publicAsset15
      ],
      "ru": [
        publicAsset13,
        publicAsset16,
        publicAsset17
      ]
    },
    "badge": {
      "en": "Live Health Portal",
      "ru": "Работает онлайн"
    },
    "siteUrl": "https://nizam-al-tayyibat.pages.dev/",
    "summary": {
      "en": "Interactive informational wellness portal with nutrition content, recipe tools, onboarding, and responsive reading interfaces.",
      "ru": "Интерактивный информационный wellness-портал с материалами о питании, рецептами, онбордингом и адаптивным интерфейсом чтения."
    },
    "purpose": {
      "en": "Interactive informational wellness portal with nutrition content, recipe tools, onboarding, and responsive reading interfaces.",
      "ru": "Интерактивный информационный wellness-портал с материалами о питании, рецептами, онбордингом и адаптивным интерфейсом чтения."
    },
    "features": {
      "en": [
        "Interactive nutrition and ingredient catalog with search and tag filtering.",
        "Adaptive reading mode with customizable typography, dark/light themes, and progress indicators.",
        "Dietary phase planner and interactive plate constructor.",
        "Automated bookmarking system utilizing localStorage for offline recipe and article saving."
      ],
      "ru": [
        "Интерактивный каталог продуктов и ингредиентов с поиском и фильтрами.",
        "Режим комфортного чтения с адаптивной типографикой, темной темой и индикатором прогресса.",
        "Планировщик этапов питания и интерактивный конструктор тарелки.",
        "Система сохранения избранных статей и рецептов в локальное хранилище браузера."
      ]
    },
    "technicalNotes": {
      "ru": [
        "Публичная витрина проекта. Возможности демонстрации зависят от текущего выпуска."
      ],
      "en": [
        "Public project showcase. Demo capabilities depend on the current release."
      ]
    },
    "stack": [
      "React 19",
      "TypeScript",
      "Vite 6",
      "Tailwind CSS 4",
      "Responsive UI"
    ],
    "outcomes": {
      "ru": [
        "Проект представлен в публичном портфолио."
      ],
      "en": [
        "Included in the public portfolio."
      ]
    }
  },
  {
    "slug": "world-debt-clock",
    "name": {
      "en": "World Debt Clock",
      "ru": "World Debt Clock (Мировой долг)"
    },
    "category": "web-platforms",
    "type": "site",
    "visibility": "public",
    "sourceVisibility": "private",
    "demoStatus": "live",
    "previewKind": "concept",
    "thumbnail": {
      "en": publicAsset18,
      "ru": publicAsset18
    },
    "screenshots": {
      "en": [
        publicAsset18
      ],
      "ru": [
        publicAsset18
      ]
    },
    "badge": {
      "en": "183 Country Profiles",
      "ru": "183 профиля стран"
    },
    "siteUrl": "https://world-debt-clock.pages.dev/",
    "summary": {
      "en": "Public government-debt explorer with IMF-based modeled estimates, an interactive map, country profiles, and historical context.",
      "ru": "Публичный обозреватель государственного долга с модельными оценками на базе данных МВФ, интерактивной картой, профилями стран и историческим контекстом."
    },
    "purpose": {
      "en": "Public government-debt explorer with IMF-based modeled estimates, an interactive map, country profiles, and historical context.",
      "ru": "Публичный обозреватель государственного долга с модельными оценками на базе данных МВФ, интерактивной картой, профилями стран и историческим контекстом."
    },
    "features": {
      "en": [
        "Interactive global map and country comparison views.",
        "Generated country profiles with government timelines and historical context.",
        "Scheduled IMF snapshot refresh and automatic page regeneration.",
        "Search discovery files including sitemap.xml, robots.txt, and llms.txt."
      ],
      "ru": [
        "Интерактивная карта мира и сравнение показателей стран.",
        "Генерируемые профили стран с хронологией правительств и историческим контекстом.",
        "Обновление снимка данных МВФ по расписанию и автоматическая регенерация страниц.",
        "Файлы поисковой доступности: sitemap.xml, robots.txt и llms.txt."
      ]
    },
    "technicalNotes": {
      "ru": [
        "Публичная витрина проекта. Возможности демонстрации зависят от текущего выпуска."
      ],
      "en": [
        "Public project showcase. Demo capabilities depend on the current release."
      ]
    },
    "stack": [
      "JavaScript",
      "Static Generation",
      "Cloudflare Pages",
      "IMF WEO Data",
      "Data Visualization",
      "SEO"
    ],
    "outcomes": {
      "ru": [
        "Проект представлен в публичном портфолио."
      ],
      "en": [
        "Included in the public portfolio."
      ]
    }
  },
  {
    "slug": "pocket-rates-pwa",
    "name": {
      "en": "Pocket Rates PWA",
      "ru": "Pocket Rates (Конвертер валют)"
    },
    "category": "calculators",
    "type": "calculator",
    "visibility": "public",
    "sourceVisibility": "public",
    "demoStatus": "live",
    "previewKind": "actual",
    "thumbnail": {
      "en": publicAsset19,
      "ru": publicAsset19
    },
    "screenshots": {
      "en": [
        publicAsset19,
        publicAsset20
      ],
      "ru": [
        publicAsset19,
        publicAsset20
      ]
    },
    "badge": {
      "en": "Live Offline-Ready PWA",
      "ru": "Работающий PWA с офлайн-режимом"
    },
    "repo": "DEN-2020/pocket-rates-pwa",
    "githubUrl": "https://github.com/DEN-2020/pocket-rates-pwa",
    "siteUrl": "https://den-2020.github.io/pocket-rates-pwa/",
    "summary": {
      "en": "Mobile-first fiat and crypto converter with multi-currency rows, a safe calculator, historical charts, and honest cached-rate offline behavior.",
      "ru": "Мобильный PWA-конвертер фиатных и криптовалют с несколькими валютными строками, безопасным калькулятором, историческими графиками и честным офлайн-режимом на сохранённых курсах."
    },
    "purpose": {
      "en": "Mobile-first fiat and crypto converter with multi-currency rows, a safe calculator, historical charts, and honest cached-rate offline behavior.",
      "ru": "Мобильный PWA-конвертер фиатных и криптовалют с несколькими валютными строками, безопасным калькулятором, историческими графиками и честным офлайн-режимом на сохранённых курсах."
    },
    "features": {
      "en": [
        "Any selected currency row can become the active input; currencies can be searched, replaced, reordered, added, or removed.",
        "Decimal calculation kernel and constrained expression parser support arithmetic, parentheses, sign changes, and calculator-style percentages without eval.",
        "Frankfurter fiat snapshots and an optional CoinGecko crypto pilot are normalized behind provider adapters with visible attribution and partial-failure handling.",
        "Historical fiat charts support multiple periods, pair swapping, real coverage dates, and source-based min/max/change statistics.",
        "Installable PWA shell, IndexedDB preferences and snapshots, offline cached conversion, update prompts, and light/dark/system themes."
      ],
      "ru": [
        "Любая выбранная валютная строка становится активным вводом; валюты можно искать, заменять, менять местами, добавлять и удалять.",
        "Точное десятичное ядро и ограниченный парсер выражений поддерживают арифметику, скобки, смену знака и привычные проценты без использования eval.",
        "Фиатные данные Frankfurter и пилотная интеграция CoinGecko нормализуются через адаптеры провайдеров с атрибуцией и обработкой частичных сбоев.",
        "Исторические графики фиатных пар поддерживают разные периоды, смену пары, реальные даты покрытия и статистику по данным источника.",
        "Устанавливаемая PWA-оболочка, IndexedDB для настроек и снимков курсов, офлайн-конвертация, обновления приложения и светлая/тёмная/системная темы."
      ]
    },
    "technicalNotes": {
      "ru": [
        "Публичная витрина проекта. Возможности демонстрации зависят от текущего выпуска."
      ],
      "en": [
        "Public project showcase. Demo capabilities depend on the current release."
      ]
    },
    "stack": [
      "React 19",
      "TypeScript",
      "Vite 8",
      "PWA / Workbox",
      "IndexedDB",
      "decimal.js-light",
      "Lightweight Charts"
    ],
    "outcomes": {
      "ru": [
        "Проект представлен в публичном портфолио."
      ],
      "en": [
        "Included in the public portfolio."
      ]
    }
  },
  {
    "slug": "calc",
    "name": {
      "en": "FinCalc Analytics Suite",
      "ru": "FinCalc (Финансовый комплекс)"
    },
    "category": "calculators",
    "type": "calculator",
    "visibility": "public",
    "demoStatus": "live",
    "thumbnail": {
      "en": publicAsset21,
      "ru": publicAsset22
    },
    "screenshots": {
      "en": [
        publicAsset21,
        publicAsset21,
        publicAsset21
      ],
      "ru": [
        publicAsset22,
        publicAsset22,
        publicAsset22
      ]
    },
    "badge": {
      "en": "Live FinTech PWA",
      "ru": "Работает онлайн"
    },
    "repo": "DEN-2020/calc",
    "githubUrl": "https://github.com/DEN-2020/calc",
    "siteUrl": "https://den-2020.github.io/calc/",
    "summary": {
      "en": "Multi-tool PWA for crypto spot trading, perpetual futures risk management, compound interest models, and Monte-Carlo strategy simulations.",
      "ru": "PWA-комплекс для спотового и фьючерсного трейдинга, риск-менеджмента, сложного процента и симуляций Монте-Карло."
    },
    "purpose": {
      "en": "Multi-tool PWA for crypto spot trading, perpetual futures risk management, compound interest models, and Monte-Carlo strategy simulations.",
      "ru": "PWA-комплекс для спотового и фьючерсного трейдинга, риск-менеджмента, сложного процента и симуляций Монте-Карло."
    },
    "features": {
      "en": [
        "Spot Trading Calculator: exact TP/SL levels, dollar capital allocation, maker/taker fee factoring, and risk/reward ratios.",
        "Perpetual Futures Engine: leverage sliders (1x-125x), cross/isolated liquidation price solver, and ROE projections.",
        "Strategy Simulator: Monte-Carlo sequence simulation testing winrate vs risk-of-ruin curves across 1,000 randomized trades.",
        "Investment Compounder: dynamic monthly/annual contribution modeling with visual growth trajectory curves.",
        "Car Loan & Balloon Payment Calculator: amortized interest breakdown, balloon payment factoring, and true annual ownership costs."
      ],
      "ru": [
        "Спотовый калькулятор: точный расчет TP/SL, распределение капитала, учет комиссий мейкера/тейкера и риск/прибыль.",
        "Фьючерсный движок: плечи от 1x до 125x, точный расчет цены ликвидации (Cross/Isolated) и прогноз ROE.",
        "Симулятор стратегий: тест кривой риска разорения по методу Монте-Карло на выборке из 1000 сделок.",
        "Инвестиционный калькулятор: моделирование сложного процента с реинвестированием и графиками роста.",
        "Автокредитный модуль: аннуитетный график платежей, остаточный платеж (Balloon) и полная стоимость владения."
      ]
    },
    "technicalNotes": {
      "ru": [
        "Публичная витрина проекта. Возможности демонстрации зависят от текущего выпуска."
      ],
      "en": [
        "Public project showcase. Demo capabilities depend on the current release."
      ]
    },
    "stack": [
      "JavaScript",
      "HTML5",
      "CSS3",
      "PWA",
      "Trading Math",
      "GitHub Pages"
    ],
    "outcomes": {
      "ru": [
        "Проект представлен в публичном портфолио."
      ],
      "en": [
        "Included in the public portfolio."
      ]
    }
  },
  {
    "slug": "car-calc",
    "name": {
      "en": "Car Loan & Expense Calculator",
      "ru": "Car Calc (Автокалькулятор)"
    },
    "category": "calculators",
    "type": "calculator",
    "visibility": "public",
    "demoStatus": "live",
    "thumbnail": {
      "en": publicAsset23,
      "ru": publicAsset23
    },
    "screenshots": {
      "en": [
        publicAsset23,
        publicAsset23,
        publicAsset23
      ],
      "ru": [
        publicAsset23,
        publicAsset23,
        publicAsset23
      ]
    },
    "badge": {
      "en": "Live Auto Calculator",
      "ru": "Работает онлайн"
    },
    "repo": "DEN-2020/car-calc",
    "githubUrl": "https://github.com/DEN-2020/car-calc",
    "siteUrl": "https://den-2020.github.io/car-calc/",
    "summary": {
      "en": "Multilingual car-finance calculator for loan amortization, balloon payments, fees, insurance, maintenance, taxes, and other recurring costs.",
      "ru": "Многоязычный автокалькулятор для кредита, остаточного платежа, комиссий, страховки, обслуживания, налогов и других регулярных расходов."
    },
    "purpose": {
      "en": "Multilingual car-finance calculator for loan amortization, balloon payments, fees, insurance, maintenance, taxes, and other recurring costs.",
      "ru": "Многоязычный автокалькулятор для кредита, остаточного платежа, комиссий, страховки, обслуживания, налогов и других регулярных расходов."
    },
    "features": {
      "en": [
        "Detailed loan calculator supporting standard annuity and balloon payment schedules.",
        "Configurable upfront fees and recurring tax, insurance, service, and other expenses.",
        "Summary of principal, interest, balloon payment, and total ownership-period costs.",
        "Multilingual interface with locale-aware labels and number formatting."
      ],
      "ru": [
        "Детальный кредитный калькулятор с поддержкой аннуитета и остаточного платежа (Balloon).",
        "Настраиваемые разовые комиссии и регулярные расходы на налог, страховку, обслуживание и другие статьи.",
        "Сводка основного долга, процентов, остаточного платежа и совокупных расходов за срок кредита.",
        "Многоязычный интерфейс с локализованными подписями и форматированием чисел."
      ]
    },
    "technicalNotes": {
      "ru": [
        "Публичная витрина проекта. Возможности демонстрации зависят от текущего выпуска."
      ],
      "en": [
        "Public project showcase. Demo capabilities depend on the current release."
      ]
    },
    "stack": [
      "JavaScript",
      "HTML5",
      "CSS3",
      "PWA",
      "GitHub Pages"
    ],
    "outcomes": {
      "ru": [
        "Проект представлен в публичном портфолио."
      ],
      "en": [
        "Included in the public portfolio."
      ]
    }
  },
  {
    "slug": "profit-calc",
    "name": {
      "en": "Profit Calc (Spot & Perp)",
      "ru": "Profit Calc (Трейдинг-калькулятор)"
    },
    "category": "calculators",
    "type": "calculator",
    "visibility": "public",
    "demoStatus": "ready",
    "thumbnail": {
      "en": publicAsset24,
      "ru": publicAsset24
    },
    "screenshots": {
      "en": [
        publicAsset24,
        publicAsset24,
        publicAsset24
      ],
      "ru": [
        publicAsset24,
        publicAsset24,
        publicAsset24
      ]
    },
    "badge": {
      "en": "Trading Suite",
      "ru": "Трейдинг-модуль"
    },
    "repo": "DEN-2020/profit-calc",
    "githubUrl": "https://github.com/DEN-2020/profit-calc",
    "summary": {
      "en": "Focused crypto trading math suite providing instant profit/loss, margin utilization, liquidation buffers, and risk assessment.",
      "ru": "Быстрый крипто-калькулятор для мгновенного расчета прибыли, маржи, точки ликвидации и управления рисками."
    },
    "purpose": {
      "en": "Focused crypto trading math suite providing instant profit/loss, margin utilization, liquidation buffers, and risk assessment.",
      "ru": "Быстрый крипто-калькулятор для мгновенного расчета прибыли, маржи, точки ликвидации и управления рисками."
    },
    "features": {
      "en": [
        "Spot Trade Sizing: exact position quantity, net profit taking target, and dollar risk per trade.",
        "Leverage & Margin Analysis: collateral requirement breakdown, maintenance margin buffer, and estimated liquidation threshold.",
        "DCA & Reinvest Simulator: multi-entry dollar-cost averaging average price recalculator."
      ],
      "ru": [
        "Расчет спотовых позиций: объем в монетах, чистая прибыль после комиссий и риск в долларах.",
        "Анализ кредитного плеча и маржи: запас до ликвидации, гарантийное обеспечение и целевой ROE.",
        "DCA-калькулятор усреднения: пересчет средней цены входа при ступенчатых покупках."
      ]
    },
    "technicalNotes": {
      "ru": [
        "Публичная витрина проекта. Возможности демонстрации зависят от текущего выпуска."
      ],
      "en": [
        "Public project showcase. Demo capabilities depend on the current release."
      ]
    },
    "stack": [
      "JavaScript",
      "HTML5",
      "CSS3",
      "Trading Math"
    ],
    "outcomes": {
      "ru": [
        "Проект представлен в публичном портфолио."
      ],
      "en": [
        "Included in the public portfolio."
      ]
    }
  },
  {
    "slug": "volumepilot-website",
    "name": {
      "en": "VolumePilot Marketing Website",
      "ru": "VolumePilot (Официальный промо-сайт)"
    },
    "category": "audio-media",
    "type": "site",
    "visibility": "public",
    "demoStatus": "live",
    "thumbnail": {
      "en": publicAsset25,
      "ru": publicAsset25
    },
    "screenshots": {
      "en": [
        publicAsset25,
        publicAsset25,
        publicAsset25
      ],
      "ru": [
        publicAsset25,
        publicAsset25,
        publicAsset25
      ]
    },
    "badge": {
      "en": "Live Landing Page",
      "ru": "Работает онлайн"
    },
    "siteUrl": "https://volumepilot.pages.dev/",
    "summary": {
      "en": "Modern showcase landing page for the VolumePilot audio ducking utility featuring interactive waveform animations, feature breakdowns, and direct downloads.",
      "ru": "Промо-сайт для утилиты VolumePilot с интерактивной анимацией аудио-волн, описанием преимуществ авто-дакинга и ссылкой на загрузку."
    },
    "purpose": {
      "en": "Modern showcase landing page for the VolumePilot audio ducking utility featuring interactive waveform animations, feature breakdowns, and direct downloads.",
      "ru": "Промо-сайт для утилиты VolumePilot с интерактивной анимацией аудио-волн, описанием преимуществ авто-дакинга и ссылкой на загрузку."
    },
    "features": {
      "en": [
        "Interactive audio waveform visualizer demonstrating real-time dynamic audio ducking normalization.",
        "Before/After interactive comparison sliders demonstrating background audio suppression while talking.",
        "Responsive layout optimized for high conversion on mobile, tablet, and desktop viewports.",
        "Download and product-information calls to action for the desktop utility."
      ],
      "ru": [
        "Интерактивный визуализатор аудио-волны, демонстрирующий выравнивание громкости при разговоре.",
        "Интерактивное сравнение «До и После» со сглаживанием резких перепадов звука.",
        "Адаптивная верстка с высокой конверсией на смартфонах и десктопах.",
        "Кнопки загрузки и понятные блоки с информацией о десктопной утилите."
      ]
    },
    "technicalNotes": {
      "ru": [
        "Публичная витрина проекта. Возможности демонстрации зависят от текущего выпуска."
      ],
      "en": [
        "Public project showcase. Demo capabilities depend on the current release."
      ]
    },
    "stack": [
      "React 19",
      "TypeScript",
      "Vite 6",
      "Tailwind CSS 4",
      "Motion",
      "Cloudflare Pages",
      "Cloudflare R2"
    ],
    "outcomes": {
      "ru": [
        "Проект представлен в публичном портфолио."
      ],
      "en": [
        "Included in the public portfolio."
      ]
    }
  },
  {
    "slug": "nightvoice",
    "name": {
      "en": "NightVoice (Loudness Stabilization & Web)",
      "ru": "NightVoice (Стабилизатор звука & Веб)"
    },
    "category": "audio-media",
    "type": "tooling",
    "visibility": "public",
    "sourceVisibility": "mixed",
    "demoStatus": "ready",
    "thumbnail": {
      "en": publicAsset26,
      "ru": publicAsset26
    },
    "screenshots": {
      "en": [
        publicAsset26,
        publicAsset26,
        publicAsset26
      ],
      "ru": [
        publicAsset26,
        publicAsset26,
        publicAsset26
      ]
    },
    "badge": {
      "en": "DSP Compression & Astro",
      "ru": "DSP компрессия & Astro"
    },
    "repo": "DEN-2020/NightVoice-Web",
    "githubUrl": "https://github.com/DEN-2020/NightVoice-Web",
    "summary": {
      "en": "Windows loudness-control MVP built around Equalizer APO and LoudMax, paired with a public Astro documentation portal in 6 languages.",
      "ru": "Windows MVP для выравнивания громкости на базе Equalizer APO и LoudMax с публичным сайтом-документацией на Astro на 6 языках."
    },
    "purpose": {
      "en": "Windows loudness-control MVP built around Equalizer APO and LoudMax, paired with a public Astro documentation portal in 6 languages.",
      "ru": "Windows MVP для выравнивания громкости на базе Equalizer APO и LoudMax с публичным сайтом-документацией на Astro на 6 языках."
    },
    "features": {
      "en": [
        "System-wide Windows dynamic range control through Equalizer APO and the LoudMax VST limiter.",
        "Preset modes (Soft, Night, Strong, Custom) with instant system tray profile switching.",
        "Official multilingual Astro website translated into 6 languages with interactive audio before/after player.",
        "Local audio processing without cloud AI or audio uploads."
      ],
      "ru": [
        "Системная обработка звука Windows через Equalizer APO и VST-лимитер LoudMax.",
        "Готовые пресеты (Soft, Night, Strong, Custom) с быстрым переключением из системного трея.",
        "Официальный многоязычный сайт на Astro на 6 языках со встроенным интерактивным аудио-плеером «До/После».",
        "Локальная обработка без облачного ИИ и отправки аудио."
      ]
    },
    "technicalNotes": {
      "ru": [
        "Публичная витрина проекта. Возможности демонстрации зависят от текущего выпуска."
      ],
      "en": [
        "Public project showcase. Demo capabilities depend on the current release."
      ]
    },
    "stack": [
      "C#",
      "Equalizer APO",
      "LoudMax VST",
      "Astro 7",
      "TypeScript",
      "i18n (EN/RU/DE/ES/FR/FI)"
    ],
    "outcomes": {
      "ru": [
        "Проект представлен в публичном портфолио."
      ],
      "en": [
        "Included in the public portfolio."
      ]
    }
  },
  {
    "slug": "pdf-editor",
    "name": {
      "en": "PDF Editor",
      "ru": "PDF Editor (локальный редактор PDF)"
    },
    "category": "mobile-apps",
    "type": "app",
    "visibility": "public",
    "sourceVisibility": "local-only",
    "demoStatus": "live",
    "previewKind": "actual",
    "thumbnail": {
      "en": publicAsset27,
      "ru": publicAsset27
    },
    "screenshots": {
      "en": [
        publicAsset27,
        publicAsset28
      ],
      "ru": [
        publicAsset27,
        publicAsset28
      ]
    },
    "badge": {
      "en": "Live Downloads · v1.0",
      "ru": "Публичные сборки · v1.0"
    },
    "siteUrl": "https://pdf.crawlvero.com/",
    "summary": {
      "en": "Offline-first PDF editor for Windows and Android with direct text-operator replacement, page tools, atomic saving, and a local MCP interface for authorized AI workflows.",
      "ru": "Offline-first редактор PDF для Windows и Android с прямой заменой текстовых операторов, инструментами страниц, атомарным сохранением и локальным MCP-интерфейсом для разрешённых AI-сценариев."
    },
    "purpose": {
      "en": "Offline-first PDF editor for Windows and Android with direct text-operator replacement, page tools, atomic saving, and a local MCP interface for authorized AI workflows.",
      "ru": "Offline-first редактор PDF для Windows и Android с прямой заменой текстовых операторов, инструментами страниц, атомарным сохранением и локальным MCP-интерфейсом для разрешённых AI-сценариев."
    },
    "features": {
      "en": [
        "Direct replacement of PDF Tj/TJ text operators instead of placing opaque patches over the original content.",
        "Font and glyph resolution through ToUnicode data with metrically compatible Liberation or DejaVu fallbacks.",
        "Multi-page viewing, page rotation, insertion and removal, text-focused selection, and adaptive zoom controls.",
        "Atomic save workflow that writes and validates a temporary copy before replacing the destination file.",
        "Bundled local stdio MCP server for reading, searching, and editing documents through bounded two-phase revisions.",
        "Published Windows installer, portable ZIP, MSIX, Android APK, and Android App Bundle; iOS remains planned."
      ],
      "ru": [
        "Прямая замена текстовых операторов Tj/TJ вместо непрозрачных плашек поверх исходного содержимого.",
        "Разрешение шрифтов и глифов через ToUnicode с метрически совместимыми fallback-шрифтами Liberation или DejaVu.",
        "Многостраничный просмотр, поворот, добавление и удаление страниц, текстовое выделение и адаптивный масштаб.",
        "Атомарное сохранение: сначала создаётся и проверяется временная копия, затем заменяется конечный файл.",
        "Локальный stdio MCP-сервер для чтения, поиска и редактирования документов через ограниченные двухфазные ревизии.",
        "Опубликованы установщик Windows, portable ZIP, MSIX, Android APK и Android App Bundle; версия iOS пока запланирована."
      ]
    },
    "technicalNotes": {
      "ru": [
        "Публичная витрина проекта. Возможности демонстрации зависят от текущего выпуска."
      ],
      "en": [
        "Public project showcase. Demo capabilities depend on the current release."
      ]
    },
    "stack": [
      "Flutter",
      "Dart",
      "PDFium",
      "Windows",
      "Android",
      "MCP",
      "Astro"
    ],
    "outcomes": {
      "ru": [
        "Проект представлен в публичном портфолио."
      ],
      "en": [
        "Included in the public portfolio."
      ]
    }
  },
  {
    "slug": "kids-tracker",
    "name": {
      "en": "Kids Tracker Family Suite",
      "ru": "Kids Tracker (Семейный трекер привычек)"
    },
    "category": "mobile-apps",
    "type": "app",
    "visibility": "public",
    "demoStatus": "live",
    "thumbnail": {
      "en": publicAsset29,
      "ru": publicAsset29
    },
    "screenshots": {
      "en": [
        publicAsset29,
        publicAsset30,
        publicAsset31
      ],
      "ru": [
        publicAsset29,
        publicAsset30,
        publicAsset31
      ]
    },
    "badge": {
      "en": "Live Family PWA",
      "ru": "Работает онлайн"
    },
    "repo": "DEN-2020/kids-tracker",
    "githubUrl": "https://github.com/DEN-2020/kids-tracker",
    "siteUrl": "https://kidstracker-ed3e9.web.app/",
    "summary": {
      "en": "Gamified real-time family habit and task tracker featuring synchronized point balances, rewards marketplace, and PIN-protected parent dashboard.",
      "ru": "Геймифицированный семейный трекер привычек и заданий с синхронизацией баланса баллов, магазином наград и родительским контролем."
    },
    "purpose": {
      "en": "Gamified real-time family habit and task tracker featuring synchronized point balances, rewards marketplace, and PIN-protected parent dashboard.",
      "ru": "Геймифицированный семейный трекер привычек и заданий с синхронизацией баланса баллов, магазином наград и родительским контролем."
    },
    "features": {
      "en": [
        "Live multi-device data synchronization using Firebase Firestore real-time snapshot listeners.",
        "Gamified reward marketplace where children redeem earned points for real-life privileges and rewards.",
        "Parent controls for task creation, point adjustments, family settings, and reward approvals.",
        "Progress, achievements, activity history, and child-friendly completion feedback.",
        "Full PWA installation capability on Android, iOS, and desktop with offline optimism."
      ],
      "ru": [
        "Мгновенная синхронизация между устройствами на базе Firebase Firestore в реальном времени.",
        "Магазин наград: дети могут обменивать накопленные баллы на реальные призы и активности.",
        "Родительские инструменты для создания заданий, корректировки баллов, семейных настроек и подтверждения наград.",
        "Прогресс, достижения, история действий и понятная детям обратная связь о выполнении.",
        "PWA-режим с установкой на домашний экран Android и iOS и оптимистичными обновлениями интерфейса."
      ]
    },
    "technicalNotes": {
      "ru": [
        "Публичная витрина проекта. Возможности демонстрации зависят от текущего выпуска."
      ],
      "en": [
        "Public project showcase. Demo capabilities depend on the current release."
      ]
    },
    "stack": [
      "React 19",
      "TypeScript",
      "Firebase Firestore",
      "Tailwind CSS",
      "PWA",
      "Android"
    ],
    "outcomes": {
      "ru": [
        "Проект представлен в публичном портфолио."
      ],
      "en": [
        "Included in the public portfolio."
      ]
    }
  },
  {
    "slug": "kitchen-cad",
    "name": {
      "en": "Kitchen CAD (Furniture CAD)",
      "ru": "Kitchen CAD (Конструктор мебели)"
    },
    "category": "ai-3d-gamedev",
    "type": "tooling",
    "visibility": "public",
    "sourceVisibility": "public",
    "demoStatus": "live",
    "previewKind": "actual",
    "thumbnail": {
      "en": publicAsset32,
      "ru": publicAsset32
    },
    "screenshots": {
      "en": [
        publicAsset32,
        publicAsset33
      ],
      "ru": [
        publicAsset32,
        publicAsset33
      ]
    },
    "badge": {
      "en": "Live Parametric CAD",
      "ru": "Параметрический CAD онлайн"
    },
    "repo": "DEN-2020/kitchen-cad",
    "githubUrl": "https://github.com/DEN-2020/kitchen-cad",
    "siteUrl": "https://kitchen-cad.pages.dev/",
    "summary": {
      "en": "Browser-based parametric kitchen and furniture designer with interactive 3D editing, dimensional validation, preliminary cut lists, and production-oriented exports.",
      "ru": "Браузерный параметрический конструктор кухонь и мебели с интерактивным 3D-редактированием, проверкой размеров, предварительной деталировкой и производственными экспортами."
    },
    "purpose": {
      "en": "Browser-based parametric kitchen and furniture designer with interactive 3D editing, dimensional validation, preliminary cut lists, and production-oriented exports.",
      "ru": "Браузерный параметрический конструктор кухонь и мебели с интерактивным 3D-редактированием, проверкой размеров, предварительной деталировкой и производственными экспортами."
    },
    "features": {
      "en": [
        "Editable room dimensions and direct 3D selection, movement, camera rotation, zoom, front view, and top view.",
        "Parametric cabinets, sink and appliance modules, door configurations, fronts, handles, legs, materials, and segmented countertops.",
        "Visual warnings for room-boundary violations, collisions, countertop coverage, and oversized built-in fixtures.",
        "Dimension overlays, exploded view, preliminary parts and workshop lists, CSV, JSON, PNG, and multi-page PDF export.",
        "Autosave, an 80-step undo/redo history, safe project import, and optional conflict-aware synchronization with a local PC service."
      ],
      "ru": [
        "Редактируемые размеры комнаты, выбор и перемещение объектов прямо в 3D-сцене, вращение камеры, масштаб, вид спереди и сверху.",
        "Параметрические шкафы, мойки и техника, конфигурации створок, фасады, ручки, ножки, материалы и сегментные столешницы.",
        "Визуальные предупреждения о выходе за границы комнаты, пересечениях, ошибках перекрытия столешницей и слишком крупных встраиваемых элементах.",
        "Размерные линии, разобранный вид, предварительная деталировка и цеховые списки, экспорт CSV, JSON, PNG и многостраничного PDF.",
        "Автосохранение, история undo/redo до 80 шагов, безопасный импорт проекта и опциональная синхронизация с локальным ПК с обнаружением конфликтов."
      ]
    },
    "technicalNotes": {
      "ru": [
        "Публичная витрина проекта. Возможности демонстрации зависят от текущего выпуска."
      ],
      "en": [
        "Public project showcase. Demo capabilities depend on the current release."
      ]
    },
    "stack": [
      "React 19",
      "TypeScript",
      "Three.js",
      "React Three Fiber",
      "Parametric Geometry",
      "Cloudflare Pages",
      "SQLite Sync"
    ],
    "outcomes": {
      "ru": [
        "Проект представлен в публичном портфолио."
      ],
      "en": [
        "Included in the public portfolio."
      ]
    }
  },
  {
    "slug": "seo-studio",
    "name": {
      "en": "Crawlvero (SEO Studio)",
      "ru": "Crawlvero (SEO-платформа)"
    },
    "category": "web-platforms",
    "type": "ecosystem",
    "visibility": "public",
    "sourceVisibility": "private",
    "demoStatus": "live",
    "previewKind": "actual",
    "thumbnail": {
      "en": publicAsset34,
      "ru": publicAsset34
    },
    "screenshots": {
      "en": [
        publicAsset34,
        publicAsset35
      ],
      "ru": [
        publicAsset34,
        publicAsset35
      ]
    },
    "badge": {
      "en": "Public SaaS Preview",
      "ru": "Публичное SaaS-превью"
    },
    "siteUrl": "https://crawlvero.com/",
    "summary": {
      "en": "Public technical SEO platform for evidence-backed audits, monitoring, prioritized remediation workflows, reports, and controlled access for compatible AI agents.",
      "ru": "Публичная платформа технического SEO-аудита с доказательными находками, мониторингом, приоритетным планом исправлений, отчётами и контролируемым доступом для совместимых AI-агентов."
    },
    "purpose": {
      "en": "Public technical SEO platform for evidence-backed audits, monitoring, prioritized remediation workflows, reports, and controlled access for compatible AI agents.",
      "ru": "Публичная платформа технического SEO-аудита с доказательными находками, мониторингом, приоритетным планом исправлений, отчётами и контролируемым доступом для совместимых AI-агентов."
    },
    "features": {
      "en": [
        "Technical crawl and audit workflows covering indexability, canonical tags, titles, links, images, sitemaps, and Lighthouse checks.",
        "Evidence-rich findings, run history, comparisons, crawled-page exploration, prioritized remediation tasks, and protected PDF reports.",
        "Public multilingual product pages plus account-based access to the live preview; payments are intentionally not enabled yet.",
        "Read-only OAuth MCP pilot and local MCP tools expose the same evidence model to compatible AI agents.",
        "Tenant isolation, SSRF protection, quotas, queues, audit trails, and explicit permissions guard costly or state-changing operations."
      ],
      "ru": [
        "Технический обход и аудит индексируемости, canonical, Title, ссылок, изображений, sitemap и показателей Lighthouse.",
        "Находки с доказательствами, история и сравнение запусков, просмотр просканированных страниц, приоритетные задачи и защищённые PDF-отчёты.",
        "Публичные многоязычные страницы продукта и доступ к рабочему превью через аккаунт; реальные платежи пока намеренно отключены.",
        "Read-only OAuth MCP-пилот и локальные MCP-инструменты передают совместимым AI-агентам ту же модель доказательств.",
        "Изоляция tenants, SSRF-защита, квоты, очереди, журнал действий и явные разрешения защищают ресурсоёмкие и изменяющие операции."
      ]
    },
    "technicalNotes": {
      "ru": [
        "Публичная витрина проекта. Возможности демонстрации зависят от текущего выпуска."
      ],
      "en": [
        "Public project showcase. Demo capabilities depend on the current release."
      ]
    },
    "stack": [
      "Next.js 16",
      "Fastify 5",
      "TypeScript",
      "PostgreSQL",
      "Prisma 7",
      "MCP",
      "Vitest"
    ],
    "outcomes": {
      "ru": [
        "Проект представлен в публичном портфолио."
      ],
      "en": [
        "Included in the public portfolio."
      ]
    }
  }
];
