/**
 * Distressed Assets International Fund — Data Layer
 * Источник: Excel-файлы пользователя (база апрель 2026, дополнено декабрь 2026)
 * Содержит: платформы, рейтинг стран, дорожную карту, оффшорную стратегию, идеи
 */

export type Region =
  | "Americas"
  | "Латинская Америка"
  | "Океания"
  | "Африка"
  | "Европа ЕС"
  | "Европа не-ЕС"
  | "СНГ / бывший СССР"
  | "Ближний Восток"
  | "Азия / Ближний Восток"
  | "Южная Азия"
  | "Эталон";

export interface Platform {
  region: Region;
  country: string;
  flag: string;
  name: string;
  url: string;
  /** Какие типы активов представлены */
  categories: {
    residential?: boolean;
    commercial?: boolean;
    land?: boolean;
    cars?: boolean;
    trucks?: boolean;
    aviation?: boolean;
    equipment?: boolean;
    production?: boolean;
    agriculture?: boolean;
    debtIndividual?: boolean;
    debtCorporate?: boolean;
    securities?: boolean;
    intellectual?: boolean;
    business?: boolean;
    inventory?: boolean;
    other?: boolean;
  };
  /** Число лотов (если есть данные) */
  lots?: string;
  /** Скидка от рынка */
  discount?: string;
  /** Доступ нерезидентам */
  nonResident?: string;
  /** Тип аукциона: государственный / коммерческий / смешанный */
  auctionType?: "Государственный" | "Коммерческий" | "Смешанный";
  /** Короткие требования для участия в торгах */
  requirements?: string;
  /** ID разрешённых типов юр.лиц для участия (см. legalEntities) */
  allowedEntities?: LegalEntityId[];
  /** Расширенная информация о местных агентах */
  agentInfo?: AgentInfo;
}

/** ID типов юридических лиц */
export type LegalEntityId =
  | "local-llc"
  | "spv-subsidiary"
  | "panama"
  | "cayman"
  | "bvi"
  | "seychelles"
  | "uae-freezone"
  | "cyprus"
  | "delaware-llc"
  | "hongkong"
  | "singapore"
  | "georgia-vzp"
  | "individual";

/** Информация о местных агентах */
export interface AgentInfo {
  /** Нужно ли агент/посредник для участия */
  required: "Обязательно" | "Рекомендуется" | "Не требуется";
  /** Типы агентов */
  agentTypes?: string[];
  /** Как искать */
  howToFind?: string;
  /** Типовые условия */
  typicalConditions?: string;
  /** Примерная стоимость */
  estimatedCost?: string;
}

/** Описания эмодзи категорий активов */
export const categoryDescriptions: Record<keyof Platform["categories"], string> = {
  residential: "Жилая недвижимость — квартиры, дома, апартаменты с торгов по скидке 10–70%",
  commercial: "Коммерческая недвижимость — офисы, торговые помещения, склады, отели",
  land: "Земля и участки — под застройку, сельхозугодья, промышленные зоны",
  cars: "Легковые авто — конфискат, банкротные лоты, аварийные/повреждённые",
  trucks: "Грузовики и спецтехника — фуры, самосвалы, краны, экскаваторы",
  aviation: "Авиа и водный транспорт — самолёты, вертолёты, яхты, суда",
  equipment: "Оборудование и станки — производственное, медицинское, офисное",
  production: "Производственные линии — заводы, цеха, технологические комплексы",
  agriculture: "С/х активы — техника, животные, урожай, фермы",
  debtIndividual: "Долги физических лиц — права требования по кредитам, ипотеке",
  debtCorporate: "Долги юридических лиц — дебиторка, банкротные обязательства",
  securities: "Ценные бумаги — акции, облигации, доли в ООО/АО",
  intellectual: "Интеллектуальная собственность — патенты, товарные знаки, ПО",
  business: "Бизнес как имущественный комплекс — готовые компании, ИП",
  inventory: "ТМЦ — товарно-материальные запасы, складские остатки",
  other: "Прочее / конфискат — антиквариат, предметы роскоши, спецконфискат",
};

// ============================================================
// ВАРИАНТЫ ЮРИДИЧЕСКИХ ЛИЦ ДЛЯ УЧАСТИЯ В ТОРГАХ
// ============================================================

export interface LegalEntity {
  id: LegalEntityId;
  name: string;
  /** Короткое имя для отображения в карточках платформ (без сокращения!) */
  shortName: string;
  flag: string;
  jurisdiction: string;
  /** Краткое описание */
  description: string;
  /** Налог на прибыль */
  taxRate: string;
  /** Налог на выход / дивиденды */
  exitTax: string;
  /** Стоимость регистрации */
  setupCost: string;
  /** Срок регистрации */
  setupTime: string;
  /** Конфиденциальность бенефициара */
  privacy: "Высокая" | "Средняя" | "Низкая";
  /** Репутация для международных банков */
  bankAcceptance: "Высокая" | "Средняя" | "Низкая" | "—";
  /** Плюсы */
  pros: string[];
  /** Минусы */
  cons: string[];
  /** Типичные сценарии использования */
  bestFor: string[];
}

export const legalEntities: LegalEntity[] = [
  {
    id: "local-llc",
    name: "Местная компания (LLC/SL/GmbH/DOO)",
    shortName: "Местная LLC",
    flag: "📍",
    jurisdiction: "Страна покупки актива",
    description:
      "Регистрация местного юридического лица в стране, где проходит аукцион. Это наиболее надёжный и прозрачный путь — компания подчиняется местному праву, имеет местный банк, налоговый номер и полное право участвовать в любых торгах.",
    taxRate: "10–25% (по стране)",
    exitTax: "0–15% дивиденды",
    setupCost: "$1K–$5K",
    setupTime: "1–4 недели",
    privacy: "Низкая",
    bankAcceptance: "Высокая",
    pros: [
      "Полный доступ ко всем государственным и коммерческим аукционам",
      "Простой счёт в любом местном банке",
      "Налоговые льготы для резидентов в ряде стран (Грузия, Армения, ОАЭ)",
      "Возможность получить ВНЖ через владение компанией",
    ],
    cons: [
      "Нужно платить местные налоги с прибыли",
      "Требуется местный директор/секретарь в большинстве юрисдикций",
      "Ежегодная отчётность и аудит (Германия, Польша, Бразилия)",
    ],
    bestFor: [
      "Страны ЕС (Испания SL, Португалия Lda, Польша Sp.z.o.o.)",
      "Грузия LLC, Армения LLC",
      "ОАЭ Free Zone LLC",
      "Таиланд (для condominium)",
    ],
  },
  {
    id: "spv-subsidiary",
    name: "SPV — дочерняя компания фонда",
    shortName: "SPV",
    flag: "🏢",
    jurisdiction: "Страна покупки (100% дочка оффшора)",
    description:
      "Special Purpose Vehicle — 100% дочерняя компания фонда, зарегистрированная в стране покупки актива. Используется для изоляции рисков: каждый актив на отдельном SPV. При продаже продаётся доля в SPV, а не сам актив — это экономит налоги и ускоряет сделку.",
    taxRate: "10–25% (по стране)",
    exitTax: "0–15% (продажа доли)",
    setupCost: "$2K–$8K",
    setupTime: "2–6 недель",
    privacy: "Средняя",
    bankAcceptance: "Высокая",
    pros: [
      "Изоляция рисков — каждый актив в отдельном SPV",
      "Продажа доли вместо продажи актива — экономия на налогах",
      "Банк-кредитор не имеет претензий к другим активам фонда",
      "Полный доступ к торгам как местная компания",
    ],
    cons: [
      "Двойная отчётность: и SPV, и материнский фонд",
      "Требуется Good Standing сертификат материнской компании",
      "Налоги в стране покупки остаются",
    ],
    bestFor: [
      "Недвижимость ≥ $100K",
      "Бизнес-портфели с долгами",
      "Фаза 3–4 дорожной карты (структурирование фонда)",
    ],
  },
  {
    id: "panama",
    name: "Панамская компания (Sociedad Anónima)",
    shortName: "Панама",
    flag: "🇵🇦",
    jurisdiction: "Панама",
    description:
      "Panama S.A. — классическая оффшорная корпорация с акциями на предъявителя (или nominative). Один из самых старых и дешёвых оффшоров. Идеальна для владения активами через SPV, но в ряде стран (ЕС, США) банки требуют раскрытия бенефициара (UBO) при открытии счёта.",
    taxRate: "0% (вне Панамы)",
    exitTax: "0%",
    setupCost: "$1.2K–$2.5K",
    setupTime: "5–10 дней",
    privacy: "Высокая",
    bankAcceptance: "Средняя",
    pros: [
      "Нет налога на прибыль вне Панамы",
      "Нет требования к местному директору (только resident agent)",
      "Дешёвая регистрация и содержание",
      "Подходит для владения недвижимостью через SPV в Латинской Америке",
    ],
    cons: [
      "Панама в сером списке EU до 2024 (требуют экономическое присутствие)",
      "Банки ЕС/США усиливают KYC для панамских компаний",
      "Нельзя напрямую участвовать в государственных торгах ЕС (требуется местный SPV)",
    ],
    bestFor: [
      "Латинская Америка (Пуэрто-Рико, Мексика, Колумбия, Перу)",
      "Владение недвижимостью через местный SPV",
      "Холдинговая структура для нескольких SPV",
    ],
  },
  {
    id: "cayman",
    name: "Каймановы острова (Exempted LP/SPC)",
    shortName: "Кайманы",
    flag: "🇰🇾",
    jurisdiction: "Каймановы острова",
    description:
      "Cayman Exempted Limited Partnership (ELP) или Segregated Portfolio Company (SPC) — золотой стандарт для международных фондов. 17 741 фондов зарегистрировано. Используется как верхнеуровневая структура фонда, которая через SPV покупает активы по всему миру.",
    taxRate: "0%",
    exitTax: "0%",
    setupCost: "$5K–$15K",
    setupTime: "2–4 недели",
    privacy: "Средняя",
    bankAcceptance: "Высокая",
    pros: [
      "Глобальный стандарт для PE/VC фондов",
      "Segregated Portfolio — каждый актив в изолированной ячейке",
      "Нет публичного реестра бенефициаров (но есть для регулятора)",
      "Принимается всеми крупными банками (HSBC, UBS, JPMorgan)",
    ],
    cons: [
      "Высокая стоимость регистрации и аудита",
      "Требуется местный директор и registered office",
      "С 2024 — обязательная отчётность по FATCA/CRS",
    ],
    bestFor: [
      "Фаза 3 — Структура фонда (управляющая GP)",
      "Фонды с LP-инвесторами от $1M",
      "Мультиюрисдикционные портфели",
    ],
  },
  {
    id: "bvi",
    name: "Британские Виргинские о-ва (BVI BC)",
    shortName: "BVI",
    flag: "🇻🇬",
    jurisdiction: "Британские Виргинские о-ва",
    description:
      "BVI Business Company — самая быстрая и дешёвая классическая оффшорная структура. 400 000+ активных компаний. Подходит для холдингов и торговых операций. Часто используется как промежуточное звено между фондом и SPV в стране покупки.",
    taxRate: "0%",
    exitTax: "0%",
    setupCost: "$1K–$3K",
    setupTime: "1–3 дня",
    privacy: "Высокая",
    bankAcceptance: "Средняя",
    pros: [
      "Самая быстрая регистрация в мире (1–3 дня)",
      "Нет минимума капитала",
      "Один директор (может быть нерезидент)",
      "Подходит для быстрого создания SPV-холдингов",
    ],
    cons: [
      "Лимит AUM $400M для open-ended фондов",
      "С 2023 — обязательный экономический substance для холдингов",
      "Банки США/ЕС требуют расширенный KYC",
    ],
    bestFor: [
      "Холдинговые структуры для SPV",
      "Фаза 1–2: первые пилотные сделки",
      "Быстрое создание промежуточных юр.лиц",
    ],
  },
  {
    id: "seychelles",
    name: "Сейшельские о-ва (ICL)",
    shortName: "Сейшелы",
    flag: "🇸🇨",
    jurisdiction: "Сейшелы",
    description:
      "Seychelles International Company Limited (ICL) — бюджетный оффшор с высокой конфиденциальностью. Альтернатива BVI для небольших фондов. Подходит для владения активами в Азии и Африке, но в ЕС банки открывают счета с осторожностью.",
    taxRate: "0%",
    exitTax: "0%",
    setupCost: "$800–$1.5K",
    setupTime: "2–5 дней",
    privacy: "Высокая",
    bankAcceptance: "Низкая",
    pros: [
      "Самый дешёвый оффшор из классических",
      "Нет публичного реестра директоров",
      "Гибкость в выборе валюты уставного капитала",
      "Подходит для владения активами в Азии",
    ],
    cons: [
      "Банки ЕС/США часто отказывают в открытии счёта",
      "Серый список FATF до 2023",
      "Ограниченный выбор банков-партнёров",
    ],
    bestFor: [
      "Азия (Таиланд, Камбоджа, Вьетнам)",
      "Холдинги для небольших портфелей",
      "Стартовые структуры до масштабирования",
    ],
  },
  {
    id: "uae-freezone",
    name: "ОАЭ Free Zone (DIFC/ADGM/DMCC)",
    shortName: "ОАЭ Free Zone",
    flag: "🇦🇪",
    jurisdiction: "ОАЭ (Дубай/Абу-Даби)",
    description:
      "Free Zone компания в DIFC, ADGM, DMCC или JAFZA. Ставка 0% применяется к квалифицируемому доходу квалифицированного лица свободной зоны; прочий налогооблагаемый доход облагается по ставке 9%. Доступ к активам и банковским услугам зависит от лицензии и правил соответствующей юрисдикции.",
    taxRate: "0% квалифицируемый доход; 9% прочий",
    exitTax: "0%",
    setupCost: "$10K–$30K",
    setupTime: "4–8 недель",
    privacy: "Средняя",
    bankAcceptance: "Высокая",
    pros: [
      "0% на квалифицируемый доход при соблюдении условий",
      "Прямой доступ к аукционам ОАЭ, Саудовской Аравии, Катара",
      "Счета в топовых банках региона",
      "ВНЖ для учредителя (Investor Visa)",
      "Двойные налоговые соглашения с 130+ странами",
    ],
    cons: [
      "Требуется физический офис (flexi-desk от $5K/год)",
      "Нужен local sponsor в mainland (не в Free Zone)",
      "Высокая стоимость регистрации",
    ],
    bestFor: [
      "Ближний Восток (ОАЭ, Саудовская Аравия, Катар, Оман)",
      "Азия (через индийский/пакистанский коридор)",
      "Фаза 1–2: переезд + первые сделки",
    ],
  },
  {
    id: "cyprus",
    name: "Кипр (Cyprus LTD / IP Box)",
    shortName: "Кипр",
    flag: "🇨🇾",
    jurisdiction: "Кипр (ЕС)",
    description:
      "Cyprus Limited Company — европейская юрисдикция с 15% базовой ставкой налога на прибыль с 2026 года (IP Box применяется при соблюдении условий). Использует 60+ двойных налоговых соглашений. Подходит как холдинг для SPV в ЕС: дивиденды от дочерних кипрских/европейских компаний не облагаются налогом.",
    taxRate: "15% базовая ставка; IP Box при соблюдении условий",
    exitTax: "0% дивиденды",
    setupCost: "$3K–$6K",
    setupTime: "4–6 недель",
    privacy: "Средняя",
    bankAcceptance: "Высокая",
    pros: [
      "ЕС-юрисдикция — доступ ко всем торгам ЕС",
      "0% налог на дивиденды от дочерних компаний",
      "60+ соглашений об избежании двойного налогообложения",
      "Notary and Lawyer — относительно недорогие",
    ],
    cons: [
      "15% базовый корпоративный налог",
      "Требуется местный директор-резидент (часто nominee)",
      "Ежегодный аудит обязателен",
    ],
    bestFor: [
      "Европа (Испания, Португалия, Италия, Греция, Германия)",
      "Холдинг для портфеля SPV в ЕС",
      "Фаза 3 — Структура фонда для ЕС-инвесторов",
    ],
  },
  {
    id: "delaware-llc",
    name: "США Delaware LLC",
    shortName: "США Delaware LLC",
    flag: "🇺🇸",
    jurisdiction: "Делавэр, США",
    description:
      "Delaware LLC — самая популярная форма для американских и международных инвесторов. Pass-through taxation: если владелец — нерезидент США и нет бизнеса в США, нет федерального налога. Полный доступ к американским аукционам (Copart, Auction.com, Inforuptcy).",
    taxRate: "0% (нерезидент без US-бизнеса)",
    exitTax: "0%",
    setupCost: "$500–$2K",
    setupTime: "1–3 дня",
    privacy: "Средняя",
    bankAcceptance: "Высокая",
    pros: [
      "Прямой доступ к крупнейшим мировым аукционам (Copart, Bid4Assets)",
      "Нет федерального налога для нерезидентов без US-source income",
      "Дешёвая и быстрая регистрация",
      "Гибкое управление (operating agreement)",
    ],
    cons: [
      "FIRPTA 15% при продаже US-недвижимости",
      "Нужен EIN и US-банковский счёт (через Mercury, Wise Business)",
      "Отчётность BOI (Beneficial Ownership Information) с 2024",
    ],
    bestFor: [
      "США (Copart, Auction.com, Inforuptcy, GovPlanet)",
      "Пуэрто-Рико (как US-резидент)",
      "Международные сделки с US-долларом",
    ],
  },
  {
    id: "hongkong",
    name: "Гонконг (HK Limited)",
    shortName: "Гонконг",
    flag: "🇭🇰",
    jurisdiction: "Гонконг",
    description:
      "Hong Kong Private Limited Company — азиатский финансовый хаб. Territorial principle: налог 8.25–16.5% только на прибыль из Гонконга. Прямой доступ к аукционам Гонконга и Китая (через посредника). Подходит для входа в Азию.",
    taxRate: "8.25–16.5% (HK-источник)",
    exitTax: "0%",
    setupCost: "$2K–$5K",
    setupTime: "1–2 недели",
    privacy: "Средняя",
    bankAcceptance: "Высокая",
    pros: [
      "Территориальный принцип налогообложения",
      "Доступ к банковской системе Гонконга и Китая",
      "Нет налога на дивиденды и капитал",
      "Прямой доступ к аукционам Гонконга",
    ],
    cons: [
      "Требуется местный secretary (резидент HK)",
      "Ежегодный аудит обязателен",
      "С 2023 — Economic Substance Requirements",
    ],
    bestFor: [
      "Гонконг (HKSAR Gov Auctions)",
      "Китай (посредник для Taobao/JD)",
      "Азия (через банковский хаб)",
    ],
  },
  {
    id: "singapore",
    name: "Сингапур (Pte. Ltd.)",
    shortName: "Сингапур",
    flag: "🇸🇬",
    jurisdiction: "Сингапур",
    description:
      "Singapore Private Limited — премиум азиатская юрисдикция. 17% корпоративный налог с exemptions для первых $200K. Высокая репутация для банков. Подходит для фондов, нацеленных на Юго-Восточную Азию и доступ к Сингапурским аукционам.",
    taxRate: "17% (с exemptions)",
    exitTax: "0%",
    setupCost: "$3K–$8K",
    setupTime: "2–4 недели",
    privacy: "Средняя",
    bankAcceptance: "Высокая",
    pros: [
      "Прямой доступ к аукционам Сингапура (SGCarMart)",
      "Сильная банковская система (DBS, OCBC, UOB)",
      "Tax exemptions для стартапов (первые $200K прибыли)",
      "70+ налоговых соглашений",
    ],
    cons: [
      "Требуется местный директор-резидент",
      "Высокая стоимость содержания ($5K+/год)",
      "Ежегодный аудит обязателен",
    ],
    bestFor: [
      "Сингапур, Малайзия",
      "Фаза 4 — азиатский хаб фонда",
      "Фонды с институциональными LP",
    ],
  },
  {
    id: "georgia-vzp",
    name: "Грузия (VZP / LLC)",
    shortName: "Грузия VZP",
    flag: "🇬🇪",
    jurisdiction: "Грузия",
    description:
      "Грузинская компания в Виртуальной Зоне (VZP) или обычная LLC. VZP предусматривает льготу для дохода от созданных информационных технологий, поставляемых за пределы Грузии; обычная торговля активами сама по себе не подпадает под эту льготу. Быстрая регистрация (1 день), дешёвый банкинг (TBC, Bank of Georgia),开放的 для иностранцев.",
    taxRate: "VZP: льгота для IT-экспорта / LLC: по условиям",
    exitTax: "5%",
    setupCost: "$500–$1.5K",
    setupTime: "1–3 дня",
    privacy: "Средняя",
    bankAcceptance: "Средняя",
    pros: [
      "Самая быстрая регистрация LLC (1 день)",
      "Льгота VZP для квалифицируемого экспорта созданных IT",
      "Дешёвый банкинг и низкие комиссии",
      "Прямой доступ к аукционам Грузии и СНГ",
    ],
    cons: [
      "Ограниченный доступ к EU-банкам",
      "5% налог на вывод дивидендов",
      "Не подходит для крупных международных фондов",
    ],
    bestFor: [
      "Грузия, Армения, Молдова",
      "Фаза 1 — стартовая площадка",
      "IT-команды и малые сделки",
    ],
  },
  {
    id: "individual",
    name: "Физическое лицо (как участник)",
    shortName: "Физлицо",
    flag: "👤",
    jurisdiction: "Любая страна",
    description:
      "Участие в торгах как физическое лицо — возможно в большинстве коммерческих аукционов и части государственных. Подходит для первых пилотных сделок (авто, мелкая техника). Не подходит для крупных сделок и схем с SPV.",
    taxRate: "По стране резидентства",
    exitTax: "По стране актива",
    setupCost: "$0",
    setupTime: "1 день",
    privacy: "Низкая",
    bankAcceptance: "—",
    pros: [
      "Не нужно регистрировать компанию",
      "Простой процесс участия в большинстве коммерческих аукционов",
      "Подходит для первых пилотных сделок",
      "Нет ежегодных сборов за компанию",
    ],
    cons: [
      "Личная налоговая ответственность",
      "Нельзя использовать SPV-структуры",
      "Ограниченный доступ к государственным торгам для нерезидентов",
      "Проблемы с крупными суммами (KYC банков)",
    ],
    bestFor: [
      "Фаза 1 — Фундамент (пилотные сделки $5K–$20K)",
      "Авто-аукционы (Copart, Pickles)",
      "Мелкое оборудование",
    ],
  },
];

// ============================================================
// ТИПЫ МЕСТНЫХ АГЕНТОВ — типовые условия
// ============================================================

export interface AgentTypeTemplate {
  type: string;
  description: string;
  /** Где искать */
  whereToFind: string[];
  /** Типовые условия */
  typicalTerms: string;
  /** Примерная стоимость */
  costRange: string;
  /** Что входит в услуги */
  includes: string[];
}

export const agentTypeTemplates: AgentTypeTemplate[] = [
  {
    type: "Лицензированный аукционный брокер",
    description:
      "Профессиональный брокер с лицензией аукционного дома. Имеет право участвовать в торгах от имени клиента, оплачивать депозит, подписывать протоколы. Обязателен в Германии (ZVG), Японии, Саудовской Аравии.",
    whereToFind: [
      "Сайт самого аукционного дома (раздел Brokers / Partners)",
      "Национальные ассоциации риелторов/брокеров (NAR в США, RICS в UK, IVD в Германии)",
      "Chamber of Commerce страны (реестр лицензий)",
      "LinkedIn: поиск по \"auction broker + страна\"",
    ],
    typicalTerms:
      "Комиссия 1–5% от стоимости лота + фиксированная ставка $200–$1000 за сделку. Депозит вносится брокером от имени клиента. Договор mandate agreement с правом представительства.",
    costRange: "$500–$5K за сделку + 1–5% комиссии",
    includes: [
      "Поиск и фильтрация лотов под критерии клиента",
      "Осмотр актива (live или онлайн)",
      "Получение bidder-номера и внесение депозита",
      "Участие в торгах по поручению",
      "Оформление протокола и передачи актива",
    ],
  },
  {
    type: "Адвокат / Solicitor / Notary",
    description:
      "Местный юрист, специализирующийся на банкротствах и судебных торгах. Необходим в странах с обязательным нотариальным участием (Германия, Испания, Италия, страны СНГ). Проверяет чистоту лота, представляет интересы в суде.",
    whereToFind: [
      "Реестр адвокатов при местной Барной ассоциации",
      "Lexology, Legal500, Chambers — рейтинги юристов по банкротствам",
      "Сайт суда (раздел lawyers list)",
      "Рекомендации консульства страны",
    ],
    typicalTerms:
      "Почасовая ставка $100–$500/час ИЛИ фиксированная сумма за сделку $1K–$10K. Депозит $1K–$5K на старт работ. Договор legal engagement letter.",
    costRange: "$1K–$10K за сделку",
    includes: [
      "Due diligence лота (обременения, долги, суды)",
      "Проверка права собственности продавца",
      "Подготовка договора купли-продажи",
      "Нотариальное заверение сделки",
      "Регистрация перехода права в реестре",
    ],
  },
  {
    type: "Локальный партнёр (Local Sponsor)",
    description:
      "Гражданин/резидент страны, который выступает формальным владельцем 51% доли в местной компании. Обязателен в ОАЭ (mainland), Саудовской Аравии, Кувейте, Омане для определённых видов деятельности. Sponsor не имеет управленческих прав, но юридически — совладелец.",
    whereToFind: [
      "Local Sponsor agencies в ОАЭ (Dubai Economic Department)",
      "Law firms, специализирующиеся на corporate structuring",
      "Рекомендации других экспатов (форумы ExpatWoman, Internations)",
      "Бизнес-инкубаторы и Free Zone Authority",
    ],
    typicalTerms:
      "Годовая плата $5K–$30K за sponsorship. Sponsor подписывает Agreement of Sponsorship и Power of Attorney, по которым отказывается от управленческих прав. В Free Zone sponsor не нужен.",
    costRange: "$5K–$30K/год",
    includes: [
      "Формальное владение 51% доли в mainland-компании",
      "Подписание документов для лицензии и виз",
      "Отказ от прав управления (через PoA)",
      "Local agent services для госорганов",
    ],
  },
  {
    type: "Таможенный брокер (Customs Broker)",
    description:
      "Лицензированный брокер для участия в таможенных аукционах (конфискат BOC Philippines, Mazad Aljomrok Qatar, Dubai Police Auction). Имеет лицензию Customs Authority, может подавать декларации и оплачивать пошлины.",
    whereToFind: [
      "Customs Authority страны (реестр лицензированных брокеров)",
      "FIATA, IATA — международные ассоциации таможенных брокеров",
      "Сами аукционные площадки (раздел approved brokers)",
      "Chamber of Commerce",
    ],
    typicalTerms:
      "Комиссия $100–$500 за сделку + 0.5–2% от стоимости. Все таможенные платежи — за счёт покупателя. Брокер вносит депозит и подписывает bid от имени клиента.",
    costRange: "$200–$1K за сделку + 0.5–2% комиссии",
    includes: [
      "Подача таможенной декларации",
      "Оплата пошлин и сборов",
      "Получение разрешения на вывоз/ввоз",
      "Лицензирование импорта (для автомобилей, спецтехники)",
      "Сопровождение при вывозе актива из страны",
    ],
  },
  {
    type: "Bidder Service / Agent Service",
    description:
      "Сервис-компания, предоставляющая услугу «bidding as a service». Они имеют аккаунты на всех платформах, вносят депозиты и торгуются по поручению. Популярно для Copart, IAAI (США/Канада), USS (Япония), Pickles (Австралия).",
    whereToFind: [
      "Сами аукционные платформы (раздел Registered Brokers)",
      "Сайты вроде AutoBidMaster, Copart-партнёры",
      "Форумы импортёров авто (для Copart/IAAI)",
      "Япония: JU Group, TMC Export members",
    ],
    typicalTerms:
      "Членский взнос $200–$500/год. Комиссия $200–$1000 за купленный лот. Депозит $400–$1000 для активации аккаунта. Доставка оплачивается отдельно.",
    costRange: "$200–$1K за лот + $400 депозит",
    includes: [
      "Доступ к аукционам по всему миру (Copart, IAAI, USS, Pickles)",
      "Внесение депозитов и подача ставок",
      "Логистика и доставка (опционально)",
      "Подготовка экспортных документов",
      "Страхование при перевозке",
    ],
  },
  {
    type: "Нотариус (Notary Public)",
    description:
      "В странах с латинским правом (Франция, Испания, Италия, Бразилия, Мексика, Аргентина) нотариус обязателен для сделок с недвижимостью. Он не сторона, а государственный представитель, проверяющий законность сделки.",
    whereToFind: [
      "Национальный реестр нотариусов (Consejo General del Notariado в Испании, CNB в Бразилии)",
      "Сайт местного суда",
      "Рекомендации местных адвокатов",
    ],
    typicalTerms:
      "Госпошлина 0.5–2% от стоимости актива. Услуги нотариуса $300–$2000 за сделку. Нотариус не может отказаться от сделки если все документы в порядке.",
    costRange: "$300–$2K + 0.5–2% госпошлины",
    includes: [
      "Проверка дееспособности сторон",
      "Проверка права собственности продавца",
      "Заверение договора купли-продажи (escritura pública)",
      "Регистрация сделки в Land Registry",
      "Расчёт и удержание налогов",
    ],
  },
];

export const platforms: Platform[] = [
  // Эталон
  {
    region: "Эталон",
    country: "Россия",
    flag: "🇷🇺",
    name: "Т-Банкрот",
    url: "tbankrot.ru",
    categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true, production: true, debtIndividual: true, debtCorporate: true, securities: true, intellectual: false, business: true, inventory: true, other: true },
    lots: "55 332 недвиж. / 22 789 авто / 4 784 спецтех.",
    discount: "20–70%",
    nonResident: "Только для граждан РФ",
  },
  // Americas
  { region: "Americas", country: "США", flag: "🇺🇸", name: "Auction.com", url: "auction.com", categories: { residential: true, commercial: true, other: true }, lots: "~28 000 жил. + ~2 000 ком. + 500 зем.", discount: "10–30%", nonResident: "✓ Да" , auctionType: "Смешанный", requirements: "Регистрация, депозит 5–20%, ID/SSN" , allowedEntities: ["delaware-llc", "spv-subsidiary", "local-llc", "individual", "cayman"], agentInfo: { required: "Рекомендуется", agentTypes: ["Bidder Service / Agent Service", "Лицензированный аукционный брокер"], howToFind: "Copart Registered Brokers, Manheim Dealer Auctions, NAR (Realtors), LinkedIn", typicalConditions: "Депозит $400–$1000, комиссия $200–$1000 за лот + 1–5% от стоимости", estimatedCost: "$400–$2K за сделку" } },
  { region: "Americas", country: "США", flag: "🇺🇸", name: "Bid4Assets", url: "bid4assets.com", categories: { residential: true, commercial: true, land: true, securities: true, business: true, other: true }, lots: "~8 000 + 1 500 + 500", discount: "20–50%", nonResident: "✓ Да" , auctionType: "Смешанный", requirements: "Регистрация, депозит 5–20%, ID/SSN" , allowedEntities: ["delaware-llc", "spv-subsidiary", "local-llc", "individual", "cayman"], agentInfo: { required: "Рекомендуется", agentTypes: ["Bidder Service / Agent Service", "Лицензированный аукционный брокер"], howToFind: "Copart Registered Brokers, Manheim Dealer Auctions, NAR (Realtors), LinkedIn", typicalConditions: "Депозит $400–$1000, комиссия $200–$1000 за лот + 1–5% от стоимости", estimatedCost: "$400–$2K за сделку" } },
  { region: "Americas", country: "США", flag: "🇺🇸", name: "Copart", url: "copart.com", categories: { cars: true, trucks: true, aviation: true }, lots: "125 000+ ежедневно", discount: "30–70%", nonResident: "✓ Да" , auctionType: "Смешанный", requirements: "Регистрация, депозит 5–20%, ID/SSN" , allowedEntities: ["delaware-llc", "spv-subsidiary", "local-llc", "individual", "cayman"], agentInfo: { required: "Рекомендуется", agentTypes: ["Bidder Service / Agent Service", "Лицензированный аукционный брокер"], howToFind: "Copart Registered Brokers, Manheim Dealer Auctions, NAR (Realtors), LinkedIn", typicalConditions: "Депозит $400–$1000, комиссия $200–$1000 за лот + 1–5% от стоимости", estimatedCost: "$400–$2K за сделку" } },
  { region: "Americas", country: "США", flag: "🇺🇸", name: "Inforuptcy", url: "inforuptcy.com", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true, production: true, agriculture: true, debtIndividual: true, debtCorporate: true, securities: true, intellectual: true, business: true, inventory: true }, lots: "10 000+ / год", discount: "20–60%", nonResident: "✓ Да" , auctionType: "Смешанный", requirements: "Регистрация, депозит 5–20%, ID/SSN" , allowedEntities: ["delaware-llc", "spv-subsidiary", "local-llc", "individual", "cayman"], agentInfo: { required: "Рекомендуется", agentTypes: ["Bidder Service / Agent Service", "Лицензированный аукционный брокер"], howToFind: "Copart Registered Brokers, Manheim Dealer Auctions, NAR (Realtors), LinkedIn", typicalConditions: "Депозит $400–$1000, комиссия $200–$1000 за лот + 1–5% от стоимости", estimatedCost: "$400–$2K за сделку" } },
  { region: "Americas", country: "США", flag: "🇺🇸", name: "GovPlanet", url: "govplanet.com", categories: { trucks: true, equipment: true, production: true, agriculture: true }, lots: "5 000+", discount: "15–40%", nonResident: "✓ Да" , auctionType: "Смешанный", requirements: "Регистрация, депозит 5–20%, ID/SSN" , allowedEntities: ["delaware-llc", "spv-subsidiary", "local-llc", "individual", "cayman"], agentInfo: { required: "Рекомендуется", agentTypes: ["Bidder Service / Agent Service", "Лицензированный аукционный брокер"], howToFind: "Copart Registered Brokers, Manheim Dealer Auctions, NAR (Realtors), LinkedIn", typicalConditions: "Депозит $400–$1000, комиссия $200–$1000 за лот + 1–5% от стоимости", estimatedCost: "$400–$2K за сделку" } },
  { region: "Americas", country: "США", flag: "🇺🇸", name: "PropertyRoom", url: "propertyroom.com", categories: { cars: true, equipment: true, inventory: true, other: true }, lots: "50 000+", discount: "10–50%", nonResident: "✓ Да" , auctionType: "Смешанный", requirements: "Регистрация, депозит 5–20%, ID/SSN" , allowedEntities: ["delaware-llc", "spv-subsidiary", "local-llc", "individual", "cayman"], agentInfo: { required: "Рекомендуется", agentTypes: ["Bidder Service / Agent Service", "Лицензированный аукционный брокер"], howToFind: "Copart Registered Brokers, Manheim Dealer Auctions, NAR (Realtors), LinkedIn", typicalConditions: "Депозит $400–$1000, комиссия $200–$1000 за лот + 1–5% от стоимости", estimatedCost: "$400–$2K за сделку" } },
  { region: "Americas", country: "Канада", flag: "🇨🇦", name: "Ritchie Bros.", url: "rbauction.com", categories: { trucks: true, equipment: true, production: true, agriculture: true }, lots: "10 000+", discount: "15–40%", nonResident: "✓ Да" , auctionType: "Смешанный", requirements: "Регистрация, депозит 5–20%, ID/SSN" , allowedEntities: ["spv-subsidiary", "local-llc", "individual", "delaware-llc"], agentInfo: { required: "Рекомендуется", agentTypes: ["Bidder Service / Agent Service", "Лицензированный аукционный брокер"], howToFind: "Сайт аукциона (раздел Brokers), NAR для недвижимости, LinkedIn", typicalConditions: "Комиссия 1–5% + ставка $200–$1000. Депозит $400–$1000", estimatedCost: "$500–$3K за сделку" } },
  // Океания
  { region: "Океания", country: "Австралия", flag: "🇦🇺", name: "Pickles Auctions", url: "pickles.com.au", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true, business: true, other: true }, lots: "20 000+ (15 000 авто + 5 000 груз.)", discount: "20–55%", nonResident: "✓* FIRB" , auctionType: "Коммерческий", requirements: "Регистрация, депозит 10%, FIRB для иностранцев (AU)" , allowedEntities: ["spv-subsidiary", "local-llc", "individual", "cayman"], agentInfo: { required: "Рекомендуется", agentTypes: ["Лицензированный аукционный брокер", "Адвокат / Solicitor / Notary"], howToFind: "REIA (Real Estate Institute of Australia), RICS, Law Society", typicalConditions: "FIRB одобрение для иностранцев. Broker 2–5%. Conveyancer $800–$2000", estimatedCost: "A$2K–A$10K за сделку" } },
  { region: "Океания", country: "Австралия", flag: "🇦🇺", name: "Allbids", url: "allbids.com.au", categories: { cars: true, equipment: true, business: true, other: true }, lots: "3 000–5 000", discount: "15–40%", nonResident: "✓ Да" , auctionType: "Коммерческий", requirements: "Регистрация, депозит 10%, FIRB для иностранцев (AU)" , allowedEntities: ["spv-subsidiary", "local-llc", "individual", "cayman"], agentInfo: { required: "Рекомендуется", agentTypes: ["Лицензированный аукционный брокер", "Адвокат / Solicitor / Notary"], howToFind: "REIA (Real Estate Institute of Australia), RICS, Law Society", typicalConditions: "FIRB одобрение для иностранцев. Broker 2–5%. Conveyancer $800–$2000", estimatedCost: "A$2K–A$10K за сделку" } },
  { region: "Океания", country: "Австралия", flag: "🇦🇺", name: "Manheim AU", url: "manheim.com.au", categories: { cars: true, trucks: true }, lots: "8 000–12 000", discount: "15–35%", nonResident: "✓ Да" , auctionType: "Коммерческий", requirements: "Регистрация, депозит 10%, FIRB для иностранцев (AU)" , allowedEntities: ["spv-subsidiary", "local-llc", "individual", "cayman"], agentInfo: { required: "Рекомендуется", agentTypes: ["Лицензированный аукционный брокер", "Адвокат / Solicitor / Notary"], howToFind: "REIA (Real Estate Institute of Australia), RICS, Law Society", typicalConditions: "FIRB одобрение для иностранцев. Broker 2–5%. Conveyancer $800–$2000", estimatedCost: "A$2K–A$10K за сделку" } },
  // Европа ЕС
  { region: "Европа ЕС", country: "Германия", flag: "🇩🇪", name: "ZVG-Portal", url: "zvg-portal.de", categories: { residential: true, commercial: true, land: true }, lots: "3 000–6 000", discount: "20–40%", nonResident: "✓ Да" , auctionType: "Смешанный", requirements: "Регистрация, депозит 10–20%, EU ID или местный партнёр" , allowedEntities: ["cyprus", "spv-subsidiary", "local-llc"], agentInfo: { required: "Обязательно", agentTypes: ["Адвокат / Solicitor / Notary", "Лицензированный аукционный брокер"], howToFind: "IVD (Immobilienverband Deutschland), местный Notariat, Rechtsanwaltskammer", typicalConditions: "Обязательный нотариус. Адвокат €200–€500/час. Notary Fee по Gerichtskostengesetz", estimatedCost: "€2K–€8K за сделку" } },
  { region: "Европа ЕС", country: "Германия", flag: "🇩🇪", name: "Argetra", url: "argetra.de", categories: { residential: true, commercial: true, land: true }, lots: "5 000+", discount: "10–30%", nonResident: "✓ Да" , auctionType: "Смешанный", requirements: "Регистрация, депозит 10–20%, EU ID или местный партнёр" , allowedEntities: ["cyprus", "spv-subsidiary", "local-llc"], agentInfo: { required: "Обязательно", agentTypes: ["Адвокат / Solicitor / Notary", "Лицензированный аукционный брокер"], howToFind: "IVD (Immobilienverband Deutschland), местный Notariat, Rechtsanwaltskammer", typicalConditions: "Обязательный нотариус. Адвокат €200–€500/час. Notary Fee по Gerichtskostengesetz", estimatedCost: "€2K–€8K за сделку" } },
  { region: "Европа ЕС", country: "Испания", flag: "🇪🇸", name: "BOE Subastas", url: "subastas.boe.es", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true, debtIndividual: true, debtCorporate: true, securities: true, business: true, inventory: true, other: true }, lots: "8 000–15 000", discount: "30–70%", nonResident: "✓ Да" , auctionType: "Смешанный", requirements: "Регистрация, депозит 10–20%, EU ID или местный партнёр" , allowedEntities: ["cyprus", "spv-subsidiary", "local-llc", "individual"], agentInfo: { required: "Обязательно", agentTypes: ["Нотариус (Notary Public)", "Адвокат / Solicitor / Notary"], howToFind: "Consejo General del Notariado, Colegio de Abogados, Ilustre Colegio Notarial", typicalConditions: "Notaría 0.5–2% от стоимости. Gestoría €500–€1500. Обязательный NIE номер", estimatedCost: "€1.5K–€5K за сделку" } },
  { region: "Европа ЕС", country: "Португалия", flag: "🇵🇹", name: "e-leilões", url: "e-leiloes.mj.pt", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true, debtIndividual: true, debtCorporate: true, business: true, inventory: true }, lots: "4 000–8 000", discount: "30–60%", nonResident: "✓ Да" , auctionType: "Смешанный", requirements: "Регистрация, депозит 10–20%, EU ID или местный партнёр" , allowedEntities: ["cyprus", "spv-subsidiary", "local-llc", "individual"], agentInfo: { required: "Рекомендуется", agentTypes: ["Адвокат / Solicitor / Notary", "Лицензированный аукционный брокер"], howToFind: "Council of Bars and Law Societies of Europe (CCBE), национальные нотариальные палаты", typicalConditions: "Нотариус 0.5–2%. Адвокат €200–€500/час. Регистрация в Land Registry", estimatedCost: "€1K–€8K за сделку" } },
  { region: "Европа ЕС", country: "Нидерланды", flag: "🇳🇱", name: "Troostwijk", url: "troostwijkauctions.com", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true, production: true, debtCorporate: true, business: true, inventory: true }, lots: "5 000+", discount: "15–45%", nonResident: "✓ Да" , auctionType: "Смешанный", requirements: "Регистрация, депозит 10–20%, EU ID или местный партнёр" , allowedEntities: ["cyprus", "spv-subsidiary", "local-llc"], agentInfo: { required: "Рекомендуется", agentTypes: ["Адвокат / Solicitor / Notary", "Лицензированный аукционный брокер"], howToFind: "Council of Bars and Law Societies of Europe (CCBE), национальные нотариальные палаты", typicalConditions: "Нотариус 0.5–2%. Адвокат €200–€500/час. Регистрация в Land Registry", estimatedCost: "€1K–€8K за сделку" } },
  { region: "Европа ЕС", country: "Польша", flag: "🇵🇱", name: "e-licytacje", url: "elicytacje.komornik.pl", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true, debtIndividual: true, debtCorporate: true, securities: true, business: true }, lots: "4 000–7 000", discount: "20–50%", nonResident: "✓ Да" , auctionType: "Смешанный", requirements: "Регистрация, депозит 10–20%, EU ID или местный партнёр" , allowedEntities: ["cyprus", "spv-subsidiary", "local-llc"], agentInfo: { required: "Рекомендуется", agentTypes: ["Адвокат / Solicitor / Notary", "Лицензированный аукционный брокер"], howToFind: "Council of Bars and Law Societies of Europe (CCBE), национальные нотариальные палаты", typicalConditions: "Нотариус 0.5–2%. Адвокат €200–€500/час. Регистрация в Land Registry", estimatedCost: "€1K–€8K за сделку" } },
  { region: "Европа ЕС", country: "Италия", flag: "🇮🇹", name: "AstaSY", url: "astasy.it", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true, debtIndividual: true, debtCorporate: true, securities: true, business: true, other: true }, lots: "10 000+", discount: "20–50%", nonResident: "✓ Да" , auctionType: "Смешанный", requirements: "Регистрация, депозит 10–20%, EU ID или местный партнёр" , allowedEntities: ["cyprus", "spv-subsidiary", "local-llc"], agentInfo: { required: "Рекомендуется", agentTypes: ["Адвокат / Solicitor / Notary", "Лицензированный аукционный брокер"], howToFind: "Council of Bars and Law Societies of Europe (CCBE), национальные нотариальные палаты", typicalConditions: "Нотариус 0.5–2%. Адвокат €200–€500/час. Регистрация в Land Registry", estimatedCost: "€1K–€8K за сделку" } },
  { region: "Европа ЕС", country: "Франция", flag: "🇫🇷", name: "Interencheres", url: "interencheres.com", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true, debtIndividual: true, debtCorporate: true, business: true, inventory: true }, lots: "6 000–10 000", discount: "10–35%", nonResident: "✓ Да" , auctionType: "Смешанный", requirements: "Регистрация, депозит 10–20%, EU ID или местный партнёр" , allowedEntities: ["cyprus", "spv-subsidiary", "local-llc"], agentInfo: { required: "Рекомендуется", agentTypes: ["Адвокат / Solicitor / Notary", "Лицензированный аукционный брокер"], howToFind: "Council of Bars and Law Societies of Europe (CCBE), национальные нотариальные палаты", typicalConditions: "Нотариус 0.5–2%. Адвокат €200–€500/час. Регистрация в Land Registry", estimatedCost: "€1K–€8K за сделку" } },
  { region: "Европа ЕС", country: "Финляндия", flag: "🇫🇮", name: "Oikeus.fi (конкурс)", url: "oikeus.fi", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true, debtIndividual: true, debtCorporate: true, securities: true, business: true }, lots: "500–1 500", discount: "15–40%", nonResident: "✓ Да" , auctionType: "Смешанный", requirements: "Регистрация, депозит 10–20%, EU ID или местный партнёр" , allowedEntities: ["cyprus", "spv-subsidiary", "local-llc"], agentInfo: { required: "Рекомендуется", agentTypes: ["Адвокат / Solicitor / Notary", "Лицензированный аукционный брокер"], howToFind: "Council of Bars and Law Societies of Europe (CCBE), национальные нотариальные палаты", typicalConditions: "Нотариус 0.5–2%. Адвокат €200–€500/час. Регистрация в Land Registry", estimatedCost: "€1K–€8K за сделку" } },
  // Европа не-ЕС / кандидаты
  { region: "Европа не-ЕС", country: "Великобритания", flag: "🇬🇧", name: "GAUK Auctions", url: "gaukauctions.com", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true, debtCorporate: true, securities: true, business: true, inventory: true, other: true }, lots: "15 000+", discount: "10–30%", nonResident: "✓ Да" , auctionType: "Смешанный", requirements: "Регистрация, депозит 10–20%, местный ID" , allowedEntities: ["cyprus", "bvi", "spv-subsidiary", "local-llc", "individual"], agentInfo: { required: "Рекомендуется", agentTypes: ["Адвокат / Solicitor / Notary", "Лицензированный аукционный брокер"], howToFind: "Национальные Барные ассоциации, Law Society, Chamber of Notaries", typicalConditions: "Нотариус 0.5–2%. Адвокат £100–£400/час или $200–$500", estimatedCost: "$1K–$6K за сделку" } },
  { region: "Европа не-ЕС", country: "Великобритания", flag: "🇬🇧", name: "Allsop", url: "allsop.co.uk", categories: { residential: true, commercial: true, land: true }, lots: "300–500 / аук.", discount: "10–25%", nonResident: "✓ Да" , auctionType: "Смешанный", requirements: "Регистрация, депозит 10–20%, местный ID" , allowedEntities: ["cyprus", "bvi", "spv-subsidiary", "local-llc", "individual"], agentInfo: { required: "Рекомендуется", agentTypes: ["Адвокат / Solicitor / Notary", "Лицензированный аукционный брокер"], howToFind: "Национальные Барные ассоциации, Law Society, Chamber of Notaries", typicalConditions: "Нотариус 0.5–2%. Адвокат £100–£400/час или $200–$500", estimatedCost: "$1K–$6K за сделку" } },
  { region: "Европа не-ЕС", country: "Великобритания", flag: "🇬🇧", name: "BCA Auctions", url: "bca.com", categories: { cars: true, trucks: true }, lots: "30 000+", discount: "15–35%", nonResident: "✓ Да" , auctionType: "Смешанный", requirements: "Регистрация, депозит 10–20%, местный ID" , allowedEntities: ["cyprus", "bvi", "spv-subsidiary", "local-llc", "individual"], agentInfo: { required: "Рекомендуется", agentTypes: ["Адвокат / Solicitor / Notary", "Лицензированный аукционный брокер"], howToFind: "Национальные Барные ассоциации, Law Society, Chamber of Notaries", typicalConditions: "Нотариус 0.5–2%. Адвокат £100–£400/час или $200–$500", estimatedCost: "$1K–$6K за сделку" } },
  { region: "Европа не-ЕС", country: "Норвегия", flag: "🇳🇴", name: "FINN.no Torget", url: "finn.no/torget", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, aviation: true, equipment: true, debtCorporate: true, business: true, inventory: true, other: true }, lots: "1 000–3 000", discount: "15–35%", nonResident: "✓ Да" , auctionType: "Смешанный", requirements: "Регистрация, депозит 10–20%, местный ID" , allowedEntities: ["cyprus", "spv-subsidiary", "local-llc"], agentInfo: { required: "Рекомендуется", agentTypes: ["Адвокат / Solicitor / Notary", "Лицензированный аукционный брокер"], howToFind: "Национальные Барные ассоциации, Law Society, Chamber of Notaries", typicalConditions: "Нотариус 0.5–2%. Адвокат £100–£400/час или $200–$500", estimatedCost: "$1K–$6K за сделку" } },
  { region: "Европа не-ЕС", country: "Швейцария", flag: "🇨🇭", name: "Schuldbetreibung", url: "betreibungsamt.ch", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true, debtCorporate: true, securities: true }, lots: "500–2 000", discount: "10–30%", nonResident: "✓ Ограничено" , auctionType: "Смешанный", requirements: "Регистрация, депозит 10–20%, местный ID" , allowedEntities: ["cyprus", "spv-subsidiary", "local-llc"], agentInfo: { required: "Рекомендуется", agentTypes: ["Адвокат / Solicitor / Notary", "Лицензированный аукционный брокер"], howToFind: "Национальные Барные ассоциации, Law Society, Chamber of Notaries", typicalConditions: "Нотариус 0.5–2%. Адвокат £100–£400/час или $200–$500", estimatedCost: "$1K–$6K за сделку" } },
  { region: "Европа не-ЕС", country: "Швейцария", flag: "🇨🇭", name: "Ricardo.ch", url: "ricardo.ch", categories: { cars: true, trucks: true, equipment: true, intellectual: true, business: true, inventory: true, other: true }, lots: "10 000+", discount: "10–40%", nonResident: "✓ Да" , auctionType: "Смешанный", requirements: "Регистрация, депозит 10–20%, местный ID" , allowedEntities: ["cyprus", "spv-subsidiary", "local-llc"], agentInfo: { required: "Рекомендуется", agentTypes: ["Адвокат / Solicitor / Notary", "Лицензированный аукционный брокер"], howToFind: "Национальные Барные ассоциации, Law Society, Chamber of Notaries", typicalConditions: "Нотариус 0.5–2%. Адвокат £100–£400/час или $200–$500", estimatedCost: "$1K–$6K за сделку" } },
  { region: "Европа не-ЕС", country: "Сербия", flag: "🇷🇸", name: "ALSU e-licitacija", url: "alsu.gov.rs", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true, debtIndividual: true, debtCorporate: true, business: true }, lots: "1 000–4 000", discount: "30–60%", nonResident: "✓ Да" , auctionType: "Смешанный", requirements: "Регистрация, депозит 10–20%, местный ID" , allowedEntities: ["cyprus", "spv-subsidiary", "local-llc", "individual"], agentInfo: { required: "Рекомендуется", agentTypes: ["Адвокат / Solicitor / Notary", "Лицензированный аукционный брокер"], howToFind: "Национальные Барные ассоциации, Law Society, Chamber of Notaries", typicalConditions: "Нотариус 0.5–2%. Адвокат £100–£400/час или $200–$500", estimatedCost: "$1K–$6K за сделку" } },
  { region: "Европа не-ЕС", country: "Черногория", flag: "🇲🇪", name: "E-aukcija MNE", url: "sudovi.me", categories: { residential: true, commercial: true, land: true, cars: true, debtCorporate: true }, lots: "200–800", discount: "25–55%", nonResident: "✓ Да" , auctionType: "Смешанный", requirements: "Регистрация, депозит 10–20%, местный ID" , allowedEntities: ["cyprus", "spv-subsidiary", "local-llc", "individual"], agentInfo: { required: "Рекомендуется", agentTypes: ["Адвокат / Solicitor / Notary", "Лицензированный аукционный брокер"], howToFind: "Национальные Барные ассоциации, Law Society, Chamber of Notaries", typicalConditions: "Нотариус 0.5–2%. Адвокат £100–£400/час или $200–$500", estimatedCost: "$1K–$6K за сделку" } },
  { region: "Европа не-ЕС", country: "Сев. Македония", flag: "🇲🇰", name: "Судски Извршувачи", url: "izvrsuvaci.mk", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, debtCorporate: true }, lots: "300–1 000", discount: "25–50%", nonResident: "✓ Да" , auctionType: "Смешанный", requirements: "Регистрация, депозит 10–20%, местный ID" , allowedEntities: ["cyprus", "spv-subsidiary", "local-llc", "individual", "bvi"], agentInfo: { required: "Рекомендуется", agentTypes: ["Адвокат / Solicitor / Notary", "Лицензированный аукционный брокер"], howToFind: "Национальные Барные ассоциации, Law Society, Chamber of Notaries", typicalConditions: "Нотариус 0.5–2%. Адвокат £100–£400/час или $200–$500", estimatedCost: "$1K–$6K за сделку" } },
  { region: "Европа не-ЕС", country: "Турция", flag: "🇹🇷", name: "İhale.gov.tr", url: "ihale.gov.tr", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true, production: true, agriculture: true, debtIndividual: true, debtCorporate: true, business: true, inventory: true, other: true }, lots: "10 000+", discount: "20–50%", nonResident: "✓ Ограничено" , auctionType: "Смешанный", requirements: "Регистрация, депозит 10–20%, местный ID" , allowedEntities: ["cyprus", "spv-subsidiary", "local-llc", "individual"], agentInfo: { required: "Рекомендуется", agentTypes: ["Адвокат / Solicitor / Notary", "Лицензированный аукционный брокер"], howToFind: "Национальные Барные ассоциации, Law Society, Chamber of Notaries", typicalConditions: "Нотариус 0.5–2%. Адвокат £100–£400/час или $200–$500", estimatedCost: "$1K–$6K за сделку" } },
  // СНГ / бывший СССР
  { region: "СНГ / бывший СССР", country: "Грузия", flag: "🇬🇪", name: "eAuction.ge / Midas", url: "eauction.ge", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true, debtIndividual: true, debtCorporate: true, business: true }, lots: "2 000–5 000", discount: "20–50%", nonResident: "✓ Да" , auctionType: "Смешанный", requirements: "Регистрация, депозит 10–20%, местный ID/резидент" , allowedEntities: ["georgia-vzp", "local-llc", "individual", "cyprus"], agentInfo: { required: "Не требуется", agentTypes: ["Адвокат / Solicitor / Notary"], howToFind: "Грузинская Ассоциация Нотариусов, адвокаты по банкротствам", typicalConditions: "Прямое участие возможно. Нотариус $200–$500. Адвокат $100/час", estimatedCost: "$200–$1K за сделку" } },
  { region: "СНГ / бывший СССР", country: "Казахстан", flag: "🇰🇿", name: "e-Qazyna (sauda)", url: "sauda.e-qazyna.kz", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true, production: true, agriculture: true, debtIndividual: true, debtCorporate: true, business: true, inventory: true }, lots: "3 000–6 000", discount: "15–45%", nonResident: "✓ Ограничено" , auctionType: "Смешанный", requirements: "Регистрация, депозит 10–20%, местный ID/резидент" , allowedEntities: ["spv-subsidiary", "local-llc", "individual"], agentInfo: { required: "Рекомендуется", agentTypes: ["Адвокат / Solicitor / Notary", "Лицензированный аукционный брокер"], howToFind: "Национальные палаты адвокатов, нотариальные палаты,服务平台 самих аукционов", typicalConditions: "Нотариус $100–$500. Адвокат $50–$200/час. Государственная пошлина 1%", estimatedCost: "$300–$2K за сделку" } },
  { region: "СНГ / бывший СССР", country: "Армения", flag: "🇦🇲", name: "Bidding.am", url: "bidding.am", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true, debtIndividual: true, debtCorporate: true, business: true }, lots: "500–2 000", discount: "20–50%", nonResident: "✓ Да" , auctionType: "Смешанный", requirements: "Регистрация, депозит 10–20%, местный ID/резидент" , allowedEntities: ["georgia-vzp", "local-llc", "individual"], agentInfo: { required: "Рекомендуется", agentTypes: ["Адвокат / Solicitor / Notary", "Лицензированный аукционный брокер"], howToFind: "Национальные палаты адвокатов, нотариальные палаты,服务平台 самих аукционов", typicalConditions: "Нотариус $100–$500. Адвокат $50–$200/час. Государственная пошлина 1%", estimatedCost: "$300–$2K за сделку" } },
  { region: "СНГ / бывший СССР", country: "Азербайджан", flag: "🇦🇿", name: "e-Hərrac", url: "e-mehkeme.az", categories: { residential: true, commercial: true, land: true, cars: true, equipment: true, debtCorporate: true }, lots: "500–1 500", discount: "15–40%", nonResident: "✓ Ограничено" , auctionType: "Смешанный", requirements: "Регистрация, депозит 10–20%, местный ID/резидент" , allowedEntities: ["spv-subsidiary", "local-llc"], agentInfo: { required: "Рекомендуется", agentTypes: ["Адвокат / Solicitor / Notary", "Лицензированный аукционный брокер"], howToFind: "Национальные палаты адвокатов, нотариальные палаты,服务平台 самих аукционов", typicalConditions: "Нотариус $100–$500. Адвокат $50–$200/час. Государственная пошлина 1%", estimatedCost: "$300–$2K за сделку" } },
  { region: "СНГ / бывший СССР", country: "Эстония", flag: "🇪🇪", name: "Täitemenetlus / RIK", url: "rik.ee", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true, debtIndividual: true, debtCorporate: true, securities: true }, lots: "500–2 000", discount: "15–40%", nonResident: "✓ Да (ЕС)" , auctionType: "Смешанный", requirements: "Регистрация, депозит 10–20%, местный ID/резидент" , allowedEntities: ["cyprus", "spv-subsidiary", "local-llc"], agentInfo: { required: "Рекомендуется", agentTypes: ["Адвокат / Solicitor / Notary", "Лицензированный аукционный брокер"], howToFind: "Национальные палаты адвокатов, нотариальные палаты,服务平台 самих аукционов", typicalConditions: "Нотариус $100–$500. Адвокат $50–$200/час. Государственная пошлина 1%", estimatedCost: "$300–$2K за сделку" } },
  { region: "СНГ / бывший СССР", country: "Латвия", flag: "🇱🇻", name: "Tiesu.lv", url: "tiesu.lv", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, debtIndividual: true, debtCorporate: true, securities: true }, lots: "300–1 000", discount: "15–35%", nonResident: "✓ Да (ЕС)" , auctionType: "Смешанный", requirements: "Регистрация, депозит 10–20%, местный ID/резидент" , allowedEntities: ["cyprus", "spv-subsidiary", "local-llc"], agentInfo: { required: "Рекомендуется", agentTypes: ["Адвокат / Solicitor / Notary", "Лицензированный аукционный брокер"], howToFind: "Национальные палаты адвокатов, нотариальные палаты,服务平台 самих аукционов", typicalConditions: "Нотариус $100–$500. Адвокат $50–$200/час. Государственная пошлина 1%", estimatedCost: "$300–$2K за сделку" } },
  { region: "СНГ / бывший СССР", country: "Литва", flag: "🇱🇹", name: "Mano e.Valdžia", url: "epaveldas.lt", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, debtIndividual: true, debtCorporate: true }, lots: "300–1 000", discount: "15–35%", nonResident: "✓ Да (ЕС)" , auctionType: "Смешанный", requirements: "Регистрация, депозит 10–20%, местный ID/резидент" , allowedEntities: ["cyprus", "spv-subsidiary", "local-llc"], agentInfo: { required: "Рекомендуется", agentTypes: ["Адвокат / Solicitor / Notary", "Лицензированный аукционный брокер"], howToFind: "Национальные палаты адвокатов, нотариальные палаты,服务平台 самих аукционов", typicalConditions: "Нотариус $100–$500. Адвокат $50–$200/час. Государственная пошлина 1%", estimatedCost: "$300–$2K за сделку" } },
  { region: "СНГ / бывший СССР", country: "Молдова", flag: "🇲🇩", name: "Licitatii.md", url: "licitatii.md", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true, debtIndividual: true, debtCorporate: true, business: true }, lots: "200–800", discount: "20–50%", nonResident: "✓ Да" , auctionType: "Смешанный", requirements: "Регистрация, депозит 10–20%, местный ID/резидент" , allowedEntities: ["georgia-vzp", "local-llc", "individual"], agentInfo: { required: "Рекомендуется", agentTypes: ["Адвокат / Solicitor / Notary", "Лицензированный аукционный брокер"], howToFind: "Национальные палаты адвокатов, нотариальные палаты,服务平台 самих аукционов", typicalConditions: "Нотариус $100–$500. Адвокат $50–$200/час. Государственная пошлина 1%", estimatedCost: "$300–$2K за сделку" } },
  { region: "СНГ / бывший СССР", country: "Узбекистан", flag: "🇺🇿", name: "e-Ijro.uz", url: "e-ijro.uz", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true, production: true, agriculture: true, debtIndividual: true, debtCorporate: true, business: true, inventory: true }, lots: "1 000–3 000", discount: "20–50%", nonResident: "✓ Ограничено" , auctionType: "Смешанный", requirements: "Регистрация, депозит 10–20%, местный ID/резидент" , allowedEntities: ["spv-subsidiary", "local-llc"], agentInfo: { required: "Рекомендуется", agentTypes: ["Адвокат / Solicitor / Notary", "Лицензированный аукционный брокер"], howToFind: "Национальные палаты адвокатов, нотариальные палаты,服务平台 самих аукционов", typicalConditions: "Нотариус $100–$500. Адвокат $50–$200/час. Государственная пошлина 1%", estimatedCost: "$300–$2K за сделку" } },
  // Азия / Ближний Восток
  { region: "Азия / Ближний Восток", country: "ОАЭ", flag: "🇦🇪", name: "Dubai Police Auction", url: "dubaipoliceauction.ae", categories: { residential: true, commercial: true, cars: true, trucks: true, aviation: true, equipment: true, other: true }, lots: "500–2 000", discount: "20–50%", nonResident: "✓ Да" , auctionType: "Смешанный", requirements: "Регистрация, депозит 10–20%" , allowedEntities: ["uae-freezone", "spv-subsidiary", "local-llc", "individual", "cayman"], agentInfo: { required: "Обязательно", agentTypes: ["Локальный партнёр (Local Sponsor)", "Лицензированный аукционный брокер"], howToFind: "Dubai Economic Department, RERA Brokers, DLD Broker Registry, Free Zone Authority", typicalConditions: "Local Sponsor $5K–$30K/год. В Free Zone не нужен. RERA broker 2% комиссии", estimatedCost: "$2K–$15K за сделку + sponsorship" } },
  { region: "Азия / Ближний Восток", country: "ОАЭ", flag: "🇦🇪", name: "iBidding UAE", url: "ibidding.ae", categories: { residential: true, commercial: true, cars: true, trucks: true, equipment: true, debtCorporate: true, business: true }, lots: "2 000–5 000", discount: "15–40%", nonResident: "✓ Да" , auctionType: "Смешанный", requirements: "Регистрация, депозит 10–20%" , allowedEntities: ["uae-freezone", "spv-subsidiary", "local-llc", "individual", "cayman"], agentInfo: { required: "Обязательно", agentTypes: ["Локальный партнёр (Local Sponsor)", "Лицензированный аукционный брокер"], howToFind: "Dubai Economic Department, RERA Brokers, DLD Broker Registry, Free Zone Authority", typicalConditions: "Local Sponsor $5K–$30K/год. В Free Zone не нужен. RERA broker 2% комиссии", estimatedCost: "$2K–$15K за сделку + sponsorship" } },
  { region: "Азия / Ближний Восток", country: "Япония", flag: "🇯🇵", name: "USS / BidCars JP", url: "us-auction.co.jp", categories: { cars: true, trucks: true }, lots: "50 000+", discount: "20–50%", nonResident: "Агент нужен" , auctionType: "Смешанный", requirements: "Регистрация, депозит 10–20%" , allowedEntities: ["hongkong", "spv-subsidiary", "individual"], agentInfo: { required: "Обязательно", agentTypes: ["Bidder Service / Agent Service", "Лицензированный аукционный брокер"], howToFind: "JU Group members, TMC Export, USS-registered exporters, JUMVEA members", typicalConditions: "Членский взнос $500/год. FOB fee $1000/авто. Экспортные документы $500", estimatedCost: "$1K–$3K за авто" } },
  { region: "Азия / Ближний Восток", country: "Южная Корея", flag: "🇰🇷", name: "Onbid.co.kr", url: "onbid.co.kr", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true, production: true, agriculture: true, debtIndividual: true, debtCorporate: true, securities: true, business: true }, lots: "5 000–10 000", discount: "20–50%", nonResident: "✓ Да" , auctionType: "Смешанный", requirements: "Регистрация, депозит 10–20%" , allowedEntities: ["hongkong", "spv-subsidiary", "local-llc", "individual"], agentInfo: { required: "Обязательно", agentTypes: ["Лицензированный аукционный брокер", "Локальный партнёр (Local Sponsor)", "Адвокат / Solicitor / Notary"], howToFind: "Национальные ассоциации риелторов (REIA, REIQ), Bar Council, Notary Public registry", typicalConditions: "Sponsor для mainland. Broker 1–3%. Notary 1%. Иностранцы — ограничения по типу актива", estimatedCost: "$1K–$8K за сделку" } },
  { region: "Азия / Ближний Восток", country: "Сингапур", flag: "🇸🇬", name: "SGCarMart Auction", url: "sgcarmart.com", categories: { cars: true }, lots: "1 000–3 000", discount: "10–30%", nonResident: "✓ Да", auctionType: "Коммерческий", requirements: "Регистрация, депозит 10%" , allowedEntities: ["singapore", "spv-subsidiary", "local-llc", "individual"], agentInfo: { required: "Обязательно", agentTypes: ["Лицензированный аукционный брокер", "Локальный партнёр (Local Sponsor)", "Адвокат / Solicitor / Notary"], howToFind: "Национальные ассоциации риелторов (REIA, REIQ), Bar Council, Notary Public registry", typicalConditions: "Sponsor для mainland. Broker 1–3%. Notary 1%. Иностранцы — ограничения по типу актива", estimatedCost: "$1K–$8K за сделку" } },

  // ============== ЛАТИНСКАЯ АМЕРИКА ==============
  { region: "Латинская Америка", country: "Пуэрто-Рико (США)", flag: "🇵🇷", name: "CWS Marketing", url: "cwsmarketing.com", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, aviation: true, equipment: true, other: true }, lots: "500–2 000", discount: "15–40%", nonResident: "✓ Да (США)", auctionType: "Государственный", requirements: "Регистрация на GovSales, депозит 5–10%, ID США/резидент" , allowedEntities: ["delaware-llc", "spv-subsidiary", "individual"], agentInfo: { required: "Обязательно", agentTypes: ["Нотариус (Notary Public)", "Адвокат / Solicitor / Notary", "Лицензированный аукционный брокер"], howToFind: "Национальный реестр нотариусов, Colegio de Abogados, таможенные брокеры", typicalConditions: "Нотариус 0.5–2%. Адвокат $1K–$5K. Депозит 10–20%", estimatedCost: "$1.5K–$8K за сделку" } },
  { region: "Латинская Америка", country: "Пуэрто-Рико (США)", flag: "🇵🇷", name: "Treasury Seized RP", url: "treasury.gov/auctions/treasury/rp", categories: { residential: true, commercial: true, land: true }, lots: "200–800", discount: "20–50%", nonResident: "✓ Да (США)", auctionType: "Государственный", requirements: "Депозит 20%, подтверждение средств, ID" , allowedEntities: ["delaware-llc", "spv-subsidiary", "individual"], agentInfo: { required: "Обязательно", agentTypes: ["Нотариус (Notary Public)", "Адвокат / Solicitor / Notary", "Лицензированный аукционный брокер"], howToFind: "Национальный реестр нотариусов, Colegio de Abogados, таможенные брокеры", typicalConditions: "Нотариус 0.5–2%. Адвокат $1K–$5K. Депозит 10–20%", estimatedCost: "$1.5K–$8K за сделку" } },
  { region: "Латинская Америка", country: "Бразилия", flag: "🇧🇷", name: "Leilão Judicial BR", url: "leiloesjudiciais.com.br", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true, business: true }, lots: "3 000–8 000", discount: "20–50%", nonResident: "✓ Да (CNJP)", auctionType: "Смешанный", requirements: "CNJP для иностранцев, CPF, депозит 20%, юрист" , allowedEntities: ["panama", "spv-subsidiary", "local-llc", "individual"], agentInfo: { required: "Обязательно", agentTypes: ["Адвокат / Solicitor / Notary", "Лицензированный аукционный брокер"], howToFind: "OAB (Ordem dos Advogados do Brasil), Cartório de Registro de Imóveis", typicalConditions: "CNJP для иностранцев обязателен. CPF. Адвокат R$5K–R$20K за сделку", estimatedCost: "R$5K–R$30K за сделку" } },
  { region: "Латинская Америка", country: "Бразилия", flag: "🇧🇷", name: "Zukerman", url: "zukerman.com.br", categories: { residential: true, commercial: true, land: true, equipment: true, business: true }, lots: "1 500–4 000", discount: "15–40%", nonResident: "✓ Да (CNJP)", auctionType: "Коммерческий", requirements: "Регистрация, CPF/CNPJ, депозит 10–30%" , allowedEntities: ["panama", "spv-subsidiary", "local-llc", "individual"], agentInfo: { required: "Обязательно", agentTypes: ["Адвокат / Solicitor / Notary", "Лицензированный аукционный брокер"], howToFind: "OAB (Ordem dos Advogados do Brasil), Cartório de Registro de Imóveis", typicalConditions: "CNJP для иностранцев обязателен. CPF. Адвокат R$5K–R$20K за сделку", estimatedCost: "R$5K–R$30K за сделку" } },
  { region: "Латинская Америка", country: "Мексика", flag: "🇲🇽", name: "Remate Fiscal MX", url: "remate-fiscal.com.mx", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true }, lots: "1 000–3 000", discount: "20–50%", nonResident: "✓ Да", auctionType: "Государственный", requirements: "RFC, регистрация, депозит 10%, пруф средств" , allowedEntities: ["panama", "spv-subsidiary", "local-llc", "individual"], agentInfo: { required: "Обязательно", agentTypes: ["Нотариус (Notary Public)", "Адвокат / Solicitor / Notary", "Лицензированный аукционный брокер"], howToFind: "Национальный реестр нотариусов, Colegio de Abogados, таможенные брокеры", typicalConditions: "Нотариус 0.5–2%. Адвокат $1K–$5K. Депозит 10–20%", estimatedCost: "$1.5K–$8K за сделку" } },
  { region: "Латинская Америка", country: "Мексика", flag: "🇲🇽", name: "López Dosal", url: "lopezdosal.com", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true, business: true }, lots: "800–2 500", discount: "15–40%", nonResident: "✓ Да", auctionType: "Коммерческий", requirements: "Регистрация, депозит 10–20%" , allowedEntities: ["panama", "spv-subsidiary", "local-llc", "individual"], agentInfo: { required: "Обязательно", agentTypes: ["Нотариус (Notary Public)", "Адвокат / Solicitor / Notary", "Лицензированный аукционный брокер"], howToFind: "Национальный реестр нотариусов, Colegio de Abogados, таможенные брокеры", typicalConditions: "Нотариус 0.5–2%. Адвокат $1K–$5K. Депозит 10–20%", estimatedCost: "$1.5K–$8K за сделку" } },
  { region: "Латинская Америка", country: "Аргентина", flag: "🇦🇷", name: "BNA Remates", url: "bna.com.ar/remates", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true }, lots: "500–2 000", discount: "15–40%", nonResident: "✓ Да", auctionType: "Смешанный", requirements: "CDI налоговый, депозит 10–20%, ID" , allowedEntities: ["panama", "spv-subsidiary", "local-llc", "individual"], agentInfo: { required: "Обязательно", agentTypes: ["Нотариус (Notary Public)", "Адвокат / Solicitor / Notary", "Лицензированный аукционный брокер"], howToFind: "Национальный реестр нотариусов, Colegio de Abogados, таможенные брокеры", typicalConditions: "Нотариус 0.5–2%. Адвокат $1K–$5K. Депозит 10–20%", estimatedCost: "$1.5K–$8K за сделку" } },
  { region: "Латинская Америка", country: "Колумбия", flag: "🇨🇴", name: "Vigilancia Remates", url: "vigilencia.gov.co", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true, business: true }, lots: "500–1 500", discount: "20–50%", nonResident: "✓ Да", auctionType: "Государственный", requirements: "RUT, депозит 20%, виза/ID" , allowedEntities: ["panama", "spv-subsidiary", "local-llc", "individual"], agentInfo: { required: "Обязательно", agentTypes: ["Нотариус (Notary Public)", "Адвокат / Solicitor / Notary", "Лицензированный аукционный брокер"], howToFind: "Национальный реестр нотариусов, Colegio de Abogados, таможенные брокеры", typicalConditions: "Нотариус 0.5–2%. Адвокат $1K–$5K. Депозит 10–20%", estimatedCost: "$1.5K–$8K за сделку" } },
  { region: "Латинская Америка", country: "Чили", flag: "🇨🇱", name: "Tribunales Chile", url: "pjud.cl", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true }, lots: "300–1 200", discount: "15–40%", nonResident: "✓ Да", auctionType: "Государственный", requirements: "RUT, депозит 10%, чилийский счёт" , allowedEntities: ["panama", "spv-subsidiary", "local-llc", "individual"], agentInfo: { required: "Обязательно", agentTypes: ["Нотариус (Notary Public)", "Адвокат / Solicitor / Notary", "Лицензированный аукционный брокер"], howToFind: "Национальный реестр нотариусов, Colegio de Abogados, таможенные брокеры", typicalConditions: "Нотариус 0.5–2%. Адвокат $1K–$5K. Депозит 10–20%", estimatedCost: "$1.5K–$8K за сделку" } },
  { region: "Латинская Америка", country: "Перу", flag: "🇵🇪", name: "Remates Judiciales PE", url: "rematesjudiciales.pe", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true, business: true }, lots: "300–1 000", discount: "20–50%", nonResident: "✓ Да", auctionType: "Смешанный", requirements: "RUC, депозит 10–20%" , allowedEntities: ["panama", "spv-subsidiary", "local-llc", "individual"], agentInfo: { required: "Обязательно", agentTypes: ["Нотариус (Notary Public)", "Адвокат / Solicitor / Notary", "Лицензированный аукционный брокер"], howToFind: "Национальный реестр нотариусов, Colegio de Abogados, таможенные брокеры", typicalConditions: "Нотариус 0.5–2%. Адвокат $1K–$5K. Депозит 10–20%", estimatedCost: "$1.5K–$8K за сделку" } },

  // ============== БЛИЖНИЙ ВОСТОК ==============
  { region: "Ближний Восток", country: "Саудовская Аравия", flag: "🇸🇦", name: "Ezdad", url: "ezdad.com.sa", categories: { trucks: true, equipment: true, production: true, agriculture: true, other: true }, lots: "1 500–4 000", discount: "15–35%", nonResident: "⚠️ Резидент GCC", auctionType: "Коммерческий", requirements: "Регистрация, депозит 10%, VAT-регистрация для GCC" , allowedEntities: ["uae-freezone", "spv-subsidiary", "local-llc"], agentInfo: { required: "Обязательно", agentTypes: ["Локальный партнёр (Local Sponsor)", "Лицензированный аукционный брокер"], howToFind: "Ministry of Commerce, Saudi Chambers, Riyadh Chamber of Commerce broker list", typicalConditions: "Local Sponsor обязателен (mainland). 51% доли. PoA с отказом от управления", estimatedCost: "$5K–$20K/год sponsorship" } },
  { region: "Ближний Восток", country: "Саудовская Аравия", flag: "🇸🇦", name: "Qahtan Auction", url: "qahtaniauction.com", categories: { residential: true, commercial: true, equipment: true, production: true, aviation: true, other: true }, lots: "500–2 000", discount: "15–35%", nonResident: "⚠️ Резидент GCC", auctionType: "Коммерческий", requirements: "Регистрация, депозит 10–20%, местный счёт" , allowedEntities: ["uae-freezone", "spv-subsidiary", "local-llc"], agentInfo: { required: "Обязательно", agentTypes: ["Локальный партнёр (Local Sponsor)", "Лицензированный аукционный брокер"], howToFind: "Ministry of Commerce, Saudi Chambers, Riyadh Chamber of Commerce broker list", typicalConditions: "Local Sponsor обязателен (mainland). 51% доли. PoA с отказом от управления", estimatedCost: "$5K–$20K/год sponsorship" } },
  { region: "Ближний Восток", country: "Саудовская Аравия", flag: "🇸🇦", name: "Asaas Mazad Aqari", url: "asaas.com.sa", categories: { residential: true, commercial: true, land: true }, lots: "300–1 500", discount: "10–25%", nonResident: "⚠️ Резидент GCC", auctionType: "Коммерческий", requirements: "Лицензия брокера, NWC, депозит 10%" , allowedEntities: ["uae-freezone", "spv-subsidiary", "local-llc"], agentInfo: { required: "Обязательно", agentTypes: ["Локальный партнёр (Local Sponsor)", "Лицензированный аукционный брокер"], howToFind: "Ministry of Commerce, Saudi Chambers, Riyadh Chamber of Commerce broker list", typicalConditions: "Local Sponsor обязателен (mainland). 51% доли. PoA с отказом от управления", estimatedCost: "$5K–$20K/год sponsorship" } },
  { region: "Ближний Восток", country: "Катар", flag: "🇶🇦", name: "Mazad", url: "mazad.app", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true, securities: true, other: true }, lots: "2 000–6 000", discount: "15–40%", nonResident: "✓ Да (QID)", auctionType: "Смешанный", requirements: "QID, регистрация, депозит 5–20%" , allowedEntities: ["uae-freezone", "spv-subsidiary", "local-llc", "individual"], agentInfo: { required: "Обязательно", agentTypes: ["Локальный партнёр (Local Sponsor)", "Лицензированный аукционный брокер"], howToFind: "Ministry of Commerce and Industry, Qatar Chamber, Mazad-registered brokers", typicalConditions: "QID обязателен. Sponsor для mainland. Mazad-аккаунт с VERIFIED статусом", estimatedCost: "$2K–$10K за сделку" } },
  { region: "Ближний Восток", country: "Катар", flag: "🇶🇦", name: "Mazad Aljomrok", url: "customs.mof.gov.qa", categories: { cars: true, trucks: true, equipment: true, inventory: true, other: true }, lots: "1 000–3 000", discount: "20–50%", nonResident: "✓ Да (QID)", auctionType: "Государственный", requirements: "QID, таможенная регистрация, депозит 10%" , allowedEntities: ["uae-freezone", "spv-subsidiary", "local-llc", "individual"], agentInfo: { required: "Обязательно", agentTypes: ["Локальный партнёр (Local Sponsor)", "Лицензированный аукционный брокер"], howToFind: "Ministry of Commerce and Industry, Qatar Chamber, Mazad-registered brokers", typicalConditions: "QID обязателен. Sponsor для mainland. Mazad-аккаунт с VERIFIED статусом", estimatedCost: "$2K–$10K за сделку" } },
  { region: "Ближний Восток", country: "Бахрейн", flag: "🇧🇭", name: "Mazad Bahrain", url: "mazad.bh", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true, other: true }, lots: "500–2 000", discount: "15–40%", nonResident: "✓ Да (CPR)", auctionType: "Смешанный", requirements: "CPR, регистрация, депозит 10%" , allowedEntities: ["uae-freezone", "spv-subsidiary", "local-llc", "individual"], agentInfo: { required: "Обязательно", agentTypes: ["Локальный партнёр (Local Sponsor)", "Лицензированный аукционный брокер"], howToFind: "Ministry of Commerce, Chamber of Commerce, RERA/UAE brokers, Free Zone Authority", typicalConditions: "Sponsor $5K–$30K/год. Broker 2%. Депозит 5–20%", estimatedCost: "$2K–$15K за сделку" } },
  { region: "Ближний Восток", country: "ОАЭ", flag: "🇦🇪", name: "Palace Auctions Dubai", url: "palaceauctions.com", categories: { residential: true, commercial: true, land: true }, lots: "300–1 200", discount: "15–35%", nonResident: "✓ Да", auctionType: "Коммерческий", requirements: "Паспорт, Emirates ID для резидентов, депозит 10%" , allowedEntities: ["uae-freezone", "spv-subsidiary", "local-llc", "individual", "cayman"], agentInfo: { required: "Обязательно", agentTypes: ["Локальный партнёр (Local Sponsor)", "Лицензированный аукционный брокер"], howToFind: "Dubai Economic Department, RERA Brokers, DLD Broker Registry, Free Zone Authority", typicalConditions: "Local Sponsor $5K–$30K/год. В Free Zone не нужен. RERA broker 2% комиссии", estimatedCost: "$2K–$15K за сделку + sponsorship" } },
  { region: "Ближний Восток", country: "ОАЭ", flag: "🇦🇪", name: "Copart MEA", url: "copartmea.com", categories: { cars: true, trucks: true, aviation: true, equipment: true }, lots: "5 000–15 000", discount: "20–50%", nonResident: "✓ Да", auctionType: "Коммерческий", requirements: "Регистрация, депозит $400, членский взнос" , allowedEntities: ["uae-freezone", "spv-subsidiary", "local-llc", "individual", "cayman"], agentInfo: { required: "Обязательно", agentTypes: ["Локальный партнёр (Local Sponsor)", "Лицензированный аукционный брокер"], howToFind: "Dubai Economic Department, RERA Brokers, DLD Broker Registry, Free Zone Authority", typicalConditions: "Local Sponsor $5K–$30K/год. В Free Zone не нужен. RERA broker 2% комиссии", estimatedCost: "$2K–$15K за сделку + sponsorship" } },
  { region: "Ближний Восток", country: "Израиль", flag: "🇮🇱", name: "Bid-In", url: "bid-in.co.il", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true, business: true }, lots: "1 000–3 000", discount: "15–40%", nonResident: "✓ Да", auctionType: "Смешанный", requirements: "Israeli ID, регистрационный взнос, депозит 10%" , allowedEntities: ["spv-subsidiary", "local-llc", "individual", "cyprus"], agentInfo: { required: "Обязательно", agentTypes: ["Локальный партнёр (Local Sponsor)", "Лицензированный аукционный брокер"], howToFind: "Ministry of Commerce, Chamber of Commerce, RERA/UAE brokers, Free Zone Authority", typicalConditions: "Sponsor $5K–$30K/год. Broker 2%. Депозит 5–20%", estimatedCost: "$2K–$15K за сделку" } },
  { region: "Ближний Восток", country: "Оман", flag: "🇴🇲", name: "Royal Court Auctions", url: "omanauctions.com", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true, other: true }, lots: "200–1 000", discount: "15–35%", nonResident: "⚠️ Резидент GCC", auctionType: "Смешанный", requirements: "Omani ID, депозит 10–15%" , allowedEntities: ["uae-freezone", "spv-subsidiary", "local-llc"], agentInfo: { required: "Обязательно", agentTypes: ["Локальный партнёр (Local Sponsor)", "Лицензированный аукционный брокер"], howToFind: "Ministry of Commerce, Chamber of Commerce, RERA/UAE brokers, Free Zone Authority", typicalConditions: "Sponsor $5K–$30K/год. Broker 2%. Депозит 5–20%", estimatedCost: "$2K–$15K за сделку" } },

  // ============== АЗИЯ (Китай, Филиппины, Индонезия/Бали, Вьетнам, Таиланд и др.) ==============
  { region: "Азия / Ближний Восток", country: "Китай", flag: "🇨🇳", name: "Taobao Judicial Auction", url: "sf.taobao.com", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, aviation: true, equipment: true, production: true, agriculture: true, debtIndividual: true, debtCorporate: true, securities: true, intellectual: true, business: true, inventory: true, other: true }, lots: "100 000+", discount: "20–50%", nonResident: "⚠️ Нужен агент", auctionType: "Государственный", requirements: "Alipay-аккаунт, китайский банк, агент для иностранцев, депозит 10–30%" , allowedEntities: ["hongkong", "spv-subsidiary", "individual"], agentInfo: { required: "Обязательно", agentTypes: ["Лицензированный аукционный брокер", "Локальный партнёр (Local Sponsor)"], howToFind: "Alibaba Judicial Auction partners, местные law firms с лицензией WFOE", typicalConditions: "Агент обязателен для иностранцев. Комиссия 1–3% + услуги $1K–$5K", estimatedCost: "$2K–$10K за сделку" } },
  { region: "Азия / Ближний Восток", country: "Китай", flag: "🇨🇳", name: "JD Judicial Auction", url: "sf.jd.com", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true, production: true, securities: true, intellectual: true, business: true, inventory: true }, lots: "30 000+", discount: "20–45%", nonResident: "⚠️ Нужен агент", auctionType: "Государственный", requirements: "JD аккаунт, китайский банк, депозит 20%" , allowedEntities: ["hongkong", "spv-subsidiary", "individual"], agentInfo: { required: "Обязательно", agentTypes: ["Лицензированный аукционный брокер", "Локальный партнёр (Local Sponsor)"], howToFind: "Alibaba Judicial Auction partners, местные law firms с лицензией WFOE", typicalConditions: "Агент обязателен для иностранцев. Комиссия 1–3% + услуги $1K–$5K", estimatedCost: "$2K–$10K за сделку" } },
  { region: "Азия / Ближний Восток", country: "Китай", flag: "🇨🇳", name: "AliAsset Industrial", url: "1442.com", categories: { equipment: true, production: true, inventory: true, business: true, other: true }, lots: "10 000+", discount: "15–40%", nonResident: "✓ Да", auctionType: "Коммерческий", requirements: "Регистрация юр.лица, депозит 10%" , allowedEntities: ["hongkong", "spv-subsidiary", "individual"], agentInfo: { required: "Обязательно", agentTypes: ["Лицензированный аукционный брокер", "Локальный партнёр (Local Sponsor)"], howToFind: "Alibaba Judicial Auction partners, местные law firms с лицензией WFOE", typicalConditions: "Агент обязателен для иностранцев. Комиссия 1–3% + услуги $1K–$5K", estimatedCost: "$2K–$10K за сделку" } },
  { region: "Азия / Ближний Восток", country: "Филиппины", flag: "🇵🇭", name: "PMO Assets", url: "pmo.gov.ph", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true, business: true, securities: true }, lots: "500–2 000", discount: "20–50%", nonResident: "✓ Да", auctionType: "Государственный", requirements: "Регистрация PMO, депозит 10–20%, TIN" , allowedEntities: ["hongkong", "spv-subsidiary", "local-llc", "individual"], agentInfo: { required: "Обязательно", agentTypes: ["Лицензированный аукционный брокер", "Адвокат / Solicitor / Notary"], howToFind: "PRC Real Estate Service, Bureau of Customs accredited brokers, Integrated Bar of the Philippines", typicalConditions: "TIN, Bid bond 20%. Customs broker лицензия обязателен для BOC", estimatedCost: "₱50K–₱500K за сделку" } },
  { region: "Азия / Ближний Восток", country: "Филиппины", flag: "🇵🇭", name: "BIR Seized Property", url: "bir.gov.ph", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true }, lots: "300–1 500", discount: "20–50%", nonResident: "✓ Да", auctionType: "Государственный", requirements: "Bid bond, TIN, депозит 20%" , allowedEntities: ["hongkong", "spv-subsidiary", "local-llc", "individual"], agentInfo: { required: "Обязательно", agentTypes: ["Лицензированный аукционный брокер", "Адвокат / Solicitor / Notary"], howToFind: "PRC Real Estate Service, Bureau of Customs accredited brokers, Integrated Bar of the Philippines", typicalConditions: "TIN, Bid bond 20%. Customs broker лицензия обязателен для BOC", estimatedCost: "₱50K–₱500K за сделку" } },
  { region: "Азия / Ближний Восток", country: "Филиппины", flag: "🇵🇭", name: "BOC Customs Auction", url: "customs.gov.ph", categories: { cars: true, trucks: true, equipment: true, inventory: true, other: true }, lots: "1 000–3 000", discount: "20–50%", nonResident: "✓ Да", auctionType: "Государственный", requirements: "TIN, депозит 20%, сертификация импортёра" , allowedEntities: ["hongkong", "spv-subsidiary", "local-llc", "individual"], agentInfo: { required: "Обязательно", agentTypes: ["Лицензированный аукционный брокер", "Адвокат / Solicitor / Notary"], howToFind: "PRC Real Estate Service, Bureau of Customs accredited brokers, Integrated Bar of the Philippines", typicalConditions: "TIN, Bid bond 20%. Customs broker лицензия обязателен для BOC", estimatedCost: "₱50K–₱500K за сделку" } },
  { region: "Азия / Ближний Восток", country: "Индонезия (Бали)", flag: "🇮🇩", name: "Lelang.go.id (DJKN)", url: "lelang.go.id", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true, production: true, agriculture: true, business: true, inventory: true }, lots: "5 000–15 000", discount: "20–50%", nonResident: "⚠️ С условиями", auctionType: "Государственный", requirements: "NPWP, KTP для индонезийцев / Kitas для иностранцев, депозит 20–50%" , allowedEntities: ["hongkong", "singapore", "spv-subsidiary", "local-llc", "individual"], agentInfo: { required: "Обязательно", agentTypes: ["Лицензированный аукционный брокер", "Нотариус (Notary Public)", "Локальный партнёр (Local Sponsor)"], howToFind: "AREBI (Asosiasi Real Estate Broker Indonesia), местный Notary/PPAT, Bali Property Agents", typicalConditions: "Kitas/паспорт + местный номинальный владелец для земли (hak milik). Notary 1–2%", estimatedCost: "IDR 50M–200M за сделку" } },
  { region: "Азия / Ближний Восток", country: "Индонезия (Бали)", flag: "🇮🇩", name: "Lelang Tabanan Bali", url: "lelangbali.com", categories: { residential: true, commercial: true, land: true }, lots: "200–800", discount: "15–40%", nonResident: "⚠️ С условиями", auctionType: "Коммерческий", requirements: "Kitas/паспорт, локальный партнёр, депозит 20%" , allowedEntities: ["hongkong", "singapore", "spv-subsidiary", "local-llc", "individual"], agentInfo: { required: "Обязательно", agentTypes: ["Лицензированный аукционный брокер", "Нотариус (Notary Public)", "Локальный партнёр (Local Sponsor)"], howToFind: "AREBI (Asosiasi Real Estate Broker Indonesia), местный Notary/PPAT, Bali Property Agents", typicalConditions: "Kitas/паспорт + местный номинальный владелец для земли (hak milik). Notary 1–2%", estimatedCost: "IDR 50M–200M за сделку" } },
  { region: "Азия / Ближний Восток", country: "Вьетнам", flag: "🇻🇳", name: "VNEA Auction", url: "vnea.vn", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true, business: true }, lots: "2 000–6 000", discount: "20–50%", nonResident: "⚠️ С условиями", auctionType: "Смешанный", requirements: "Регистрация по Decree 172/2024, депозит 10–30%" , allowedEntities: ["hongkong", "singapore", "spv-subsidiary", "local-llc", "individual"], agentInfo: { required: "Обязательно", agentTypes: ["Лицензированный аукционный брокер", "Адвокат / Solicitor / Notary"], howToFind: "Vietnam Association of Realtors (VARS), Ministry of Justice accredited auctioneers", typicalConditions: "Decree 172/2024. Иностранцы — 30% квартир в доме. Auctioneer лицензия обязательна", estimatedCost: "VND 50M–200M за сделку" } },
  { region: "Азия / Ближний Восток", country: "Вьетнам", flag: "🇻🇳", name: "DauGia.net", url: "daugia.net", categories: { residential: true, commercial: true, land: true, cars: true, equipment: true }, lots: "1 000–3 000", discount: "15–40%", nonResident: "⚠️ С условиями", auctionType: "Коммерческий", requirements: "Вьетнамский банк, депозит 10–20%" , allowedEntities: ["hongkong", "singapore", "spv-subsidiary", "local-llc", "individual"], agentInfo: { required: "Обязательно", agentTypes: ["Лицензированный аукционный брокер", "Адвокат / Solicitor / Notary"], howToFind: "Vietnam Association of Realtors (VARS), Ministry of Justice accredited auctioneers", typicalConditions: "Decree 172/2024. Иностранцы — 30% квартир в доме. Auctioneer лицензия обязательна", estimatedCost: "VND 50M–200M за сделку" } },
  { region: "Азия / Ближний Восток", country: "Таиланд", flag: "🇹🇭", name: "LED Property Auction", url: "led.go.th", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true }, lots: "3 000–8 000", discount: "20–50%", nonResident: "⚠️ С условиями (Condo)", auctionType: "Государственный", requirements: "Thai ID, регистрация LED, депозит 10%" , allowedEntities: ["hongkong", "singapore", "spv-subsidiary", "local-llc", "individual"], agentInfo: { required: "Рекомендуется", agentTypes: ["Адвокат / Solicitor / Notary", "Лицензированный аукционный брокер"], howToFind: "Law Society of Thailand, Thai Condominium Association, LED.go.th partners", typicalConditions: "Иностранцы — только condominium. Land Department auction — Thai ID. Адвокат 50K–200K THB", estimatedCost: "50K–200K THB за сделку" } },
  { region: "Азия / Ближний Восток", country: "Таиланд", flag: "🇹🇭", name: "AMLO Seized Assets", url: "amlo.go.th", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, aviation: true, equipment: true, other: true }, lots: "500–2 000", discount: "20–50%", nonResident: "⚠️ С условиями", auctionType: "Государственный", requirements: "Thai ID, депозит 10%, лицензия для иностранцев" , allowedEntities: ["hongkong", "singapore", "spv-subsidiary", "local-llc", "individual"], agentInfo: { required: "Рекомендуется", agentTypes: ["Адвокат / Solicitor / Notary", "Лицензированный аукционный брокер"], howToFind: "Law Society of Thailand, Thai Condominium Association, LED.go.th partners", typicalConditions: "Иностранцы — только condominium. Land Department auction — Thai ID. Адвокат 50K–200K THB", estimatedCost: "50K–200K THB за сделку" } },
  { region: "Азия / Ближний Восток", country: "Таиланд", flag: "🇹🇭", name: "Auctions.co.th", url: "auctions.co.th", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true, business: true }, lots: "1 500–4 000", discount: "15–40%", nonResident: "⚠️ С условиями", auctionType: "Коммерческий", requirements: "Паспорт, депозит 10–20%, местный счёт" , allowedEntities: ["hongkong", "singapore", "spv-subsidiary", "local-llc", "individual"], agentInfo: { required: "Рекомендуется", agentTypes: ["Адвокат / Solicitor / Notary", "Лицензированный аукционный брокер"], howToFind: "Law Society of Thailand, Thai Condominium Association, LED.go.th partners", typicalConditions: "Иностранцы — только condominium. Land Department auction — Thai ID. Адвокат 50K–200K THB", estimatedCost: "50K–200K THB за сделку" } },
  { region: "Азия / Ближний Восток", country: "Малайзия", flag: "🇲🇾", name: "e-Lelong MY", url: "elelong.com.my", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true }, lots: "1 500–4 000", discount: "15–40%", nonResident: "✓ Да", auctionType: "Смешанный", requirements: "IC/паспорт, депозит 10%, местный адвокат" , allowedEntities: ["hongkong", "singapore", "spv-subsidiary", "local-llc", "individual"], agentInfo: { required: "Обязательно", agentTypes: ["Лицензированный аукционный брокер", "Локальный партнёр (Local Sponsor)", "Адвокат / Solicitor / Notary"], howToFind: "Национальные ассоциации риелторов (REIA, REIQ), Bar Council, Notary Public registry", typicalConditions: "Sponsor для mainland. Broker 1–3%. Notary 1%. Иностранцы — ограничения по типу актива", estimatedCost: "$1K–$8K за сделку" } },
  { region: "Азия / Ближний Восток", country: "Гонконг", flag: "🇭🇰", name: "HKSAR Gov Auctions", url: "gov.hk/auctions", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true, other: true }, lots: "500–2 000", discount: "15–40%", nonResident: "✓ Да", auctionType: "Государственный", requirements: "HKID, депозит 10%" , allowedEntities: ["hongkong", "spv-subsidiary", "local-llc", "individual"], agentInfo: { required: "Обязательно", agentTypes: ["Лицензированный аукционный брокер", "Локальный партнёр (Local Sponsor)", "Адвокат / Solicitor / Notary"], howToFind: "Национальные ассоциации риелторов (REIA, REIQ), Bar Council, Notary Public registry", typicalConditions: "Sponsor для mainland. Broker 1–3%. Notary 1%. Иностранцы — ограничения по типу актива", estimatedCost: "$1K–$8K за сделку" } },
  { region: "Азия / Ближний Восток", country: "Тайвань", flag: "🇹🇼", name: "Judicial Auction TW", url: "judicial.gov.tw", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true, securities: true, intellectual: true, business: true }, lots: "2 000–5 000", discount: "20–50%", nonResident: "✓ Да", auctionType: "Государственный", requirements: "ID/ARC, депозит 20%, тайваньский банк" , allowedEntities: ["hongkong", "spv-subsidiary", "local-llc"], agentInfo: { required: "Обязательно", agentTypes: ["Лицензированный аукционный брокер", "Локальный партнёр (Local Sponsor)", "Адвокат / Solicitor / Notary"], howToFind: "Национальные ассоциации риелторов (REIA, REIQ), Bar Council, Notary Public registry", typicalConditions: "Sponsor для mainland. Broker 1–3%. Notary 1%. Иностранцы — ограничения по типу актива", estimatedCost: "$1K–$8K за сделку" } },
  { region: "Азия / Ближний Восток", country: "Камбоджа", flag: "🇰🇭", name: "CDC Auctions KH", url: "cdc.gov.kh", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true, business: true }, lots: "200–800", discount: "20–50%", nonResident: "✓ Да", auctionType: "Смешанный", requirements: "Паспорт, депозит 10–20%" , allowedEntities: ["hongkong", "singapore", "spv-subsidiary", "local-llc", "individual"], agentInfo: { required: "Обязательно", agentTypes: ["Лицензированный аукционный брокер", "Локальный партнёр (Local Sponsor)", "Адвокат / Solicitor / Notary"], howToFind: "Национальные ассоциации риелторов (REIA, REIQ), Bar Council, Notary Public registry", typicalConditions: "Sponsor для mainland. Broker 1–3%. Notary 1%. Иностранцы — ограничения по типу актива", estimatedCost: "$1K–$8K за сделку" } },

  // ============== ЮЖНАЯ АЗИЯ (Индия и др.) ==============
  { region: "Южная Азия", country: "Индия", flag: "🇮🇳", name: "MSTC e-Auction", url: "mstcindia.co.in", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true, production: true, agriculture: true, inventory: true, other: true }, lots: "10 000+", discount: "15–40%", nonResident: "✓ Да", auctionType: "Государственный", requirements: "PAN, GST, EMD 10–25%, цифровой подписи" , allowedEntities: ["singapore", "hongkong", "spv-subsidiary", "local-llc", "individual"], agentInfo: { required: "Рекомендуется", agentTypes: ["Лицензированный аукционный брокер", "Адвокат / Solicitor / Notary"], howToFind: "IBBI (Insolvency and Bankruptcy Board of India), Bar Council of India, MSTC empanelled", typicalConditions: "PAN, цифровой подписи (DSC) обязательно. EMD 10–25%. Адвокат ₹50K–₹5L", estimatedCost: "₹50K–₹5L за сделку" } },
  { region: "Южная Азия", country: "Индия", flag: "🇮🇳", name: "BAANKNET", url: "baanknet.com", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true, debtCorporate: true, business: true }, lots: "5 000+", discount: "15–40%", nonResident: "✓ Да (NRI)", auctionType: "Коммерческий", requirements: "PAN, EMD 10–20%, KYC" , allowedEntities: ["singapore", "hongkong", "spv-subsidiary", "local-llc", "individual"], agentInfo: { required: "Рекомендуется", agentTypes: ["Лицензированный аукционный брокер", "Адвокат / Solicitor / Notary"], howToFind: "IBBI (Insolvency and Bankruptcy Board of India), Bar Council of India, MSTC empanelled", typicalConditions: "PAN, цифровой подписи (DSC) обязательно. EMD 10–25%. Адвокат ₹50K–₹5L", estimatedCost: "₹50K–₹5L за сделку" } },
  { region: "Южная Азия", country: "Индия", flag: "🇮🇳", name: "eAuctionsIndia", url: "eauctionsindia.com", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true, debtCorporate: true, business: true }, lots: "8 000+", discount: "15–40%", nonResident: "✓ Да (NRI)", auctionType: "Коммерческий", requirements: "PAN, SARFAESI-регистрация, EMD 10–25%" , allowedEntities: ["singapore", "hongkong", "spv-subsidiary", "local-llc", "individual"], agentInfo: { required: "Рекомендуется", agentTypes: ["Лицензированный аукционный брокер", "Адвокат / Solicitor / Notary"], howToFind: "IBBI (Insolvency and Bankruptcy Board of India), Bar Council of India, MSTC empanelled", typicalConditions: "PAN, цифровой подписи (DSC) обязательно. EMD 10–25%. Адвокат ₹50K–₹5L", estimatedCost: "₹50K–₹5L за сделку" } },
  { region: "Южная Азия", country: "Индия", flag: "🇮🇳", name: "eAuction Gov IN", url: "eauction.gov.in", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true, inventory: true, other: true }, lots: "5 000+", discount: "15–40%", nonResident: "✓ Да (NRI)", auctionType: "Государственный", requirements: "PAN, цифровая подпись, EMD 10–25%" , allowedEntities: ["singapore", "hongkong", "spv-subsidiary", "local-llc", "individual"], agentInfo: { required: "Рекомендуется", agentTypes: ["Лицензированный аукционный брокер", "Адвокат / Solicitor / Notary"], howToFind: "IBBI (Insolvency and Bankruptcy Board of India), Bar Council of India, MSTC empanelled", typicalConditions: "PAN, цифровой подписи (DSC) обязательно. EMD 10–25%. Адвокат ₹50K–₹5L", estimatedCost: "₹50K–₹5L за сделку" } },
  { region: "Южная Азия", country: "Пакистан", flag: "🇵🇰", name: "FBR Auction PK", url: "fbr.gov.pk", categories: { cars: true, trucks: true, equipment: true, inventory: true, other: true }, lots: "1 000–3 000", discount: "15–40%", nonResident: "✓ Да", auctionType: "Государственный", requirements: "CNIC, NTN, депозит 10–20%" , allowedEntities: ["hongkong", "spv-subsidiary", "local-llc", "individual"], agentInfo: { required: "Рекомендуется", agentTypes: ["Лицензированный аукционный брокер", "Адвокат / Solicitor / Notary"], howToFind: "IBBI (Индия), Bar Council, MSTC empanelled brokers, PRC accredited brokers (PH)", typicalConditions: "PAN/CNIC/TIN обязательно. EMD 10–25%. Адвокат $500–$3K", estimatedCost: "$500–$3K за сделку" } },
  { region: "Южная Азия", country: "Бангладеш", flag: "🇧🇩", name: "Sonali Bank Auction", url: "sonalibank.com.bd", categories: { residential: true, commercial: true, land: true, cars: true, equipment: true, business: true }, lots: "500–2 000", discount: "15–40%", nonResident: "✓ Да", auctionType: "Смешанный", requirements: "TIN, депозит 10–20%" , allowedEntities: ["hongkong", "singapore", "spv-subsidiary", "local-llc", "individual"], agentInfo: { required: "Рекомендуется", agentTypes: ["Лицензированный аукционный брокер", "Адвокат / Solicitor / Notary"], howToFind: "IBBI (Индия), Bar Council, MSTC empanelled brokers, PRC accredited brokers (PH)", typicalConditions: "PAN/CNIC/TIN обязательно. EMD 10–25%. Адвокат $500–$3K", estimatedCost: "$500–$3K за сделку" } },
  // ============== НОВЫЕ ПЛАТФОРМЫ (декабрь 2026) ==============
  // --- СНГ / бывший СССР ---
  { region: "СНГ / бывший СССР", country: "Кыргызстан", flag: "🇰🇬", name: "ЭТП ГАУГИ", url: "auctionetp.gov.kg", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true, inventory: true, other: true }, lots: "20–60 активных", discount: "15–40%", nonResident: "⚠️ С условиями", auctionType: "Государственный", requirements: "Регистрация на ЭТП, гарантийный взнос 10% от стартовой цены, ID/паспорт" , allowedEntities: ["local-llc", "individual", "spv-subsidiary"], agentInfo: { required: "Рекомендуется", agentTypes: ["Адвокат / Solicitor / Notary", "Лицензированный аукционный брокер"], howToFind: "Адвокатская палата КР, Нотариальная палата, Торгово-промышленная палата", typicalConditions: "Доверенность на подачу заявки и расчёты, нотариус 0.5–1%", estimatedCost: "$300–$1.5K за сделку" } },
  { region: "СНГ / бывший СССР", country: "Армения", flag: "🇦🇲", name: "e-auctions.am (КУГИ)", url: "e-auctions.am", categories: { residential: true, commercial: true, land: true, cars: true, equipment: true, business: true }, lots: "200–800", discount: "20–45%", nonResident: "✓ Да", auctionType: "Государственный", requirements: "Регистрация физ/юрлица, предоплата картой, паспорт/ID" , allowedEntities: ["local-llc", "individual", "spv-subsidiary"], agentInfo: { required: "Не требуется", agentTypes: ["Адвокат / Solicitor / Notary"], howToFind: "Палата адвокатов Армении, нотариальные конторы Еревана", typicalConditions: "Прямое участие после регистрации и предоплаты картой", estimatedCost: "$200–$1K за сделку" } },
  { region: "СНГ / бывший СССР", country: "Азербайджан", flag: "🇦🇿", name: "E-Əmlak (Электронное имущество)", url: "e-emlak.gov.az", categories: { residential: true, commercial: true, land: true, cars: true, equipment: true, business: true }, lots: "500–2 000", discount: "20–50%", nonResident: "⚠️ С условиями", auctionType: "Государственный", requirements: "Регистрация, ЭЦП ASAN İmza, депозит 10%, местный ID" , allowedEntities: ["local-llc", "individual", "spv-subsidiary"], agentInfo: { required: "Рекомендуется", agentTypes: ["Адвокат / Solicitor / Notary", "Лицензированный аукционный брокер"], howToFind: "Коллегия адвокатов Азербайджана, нотариальные конторы Баку", typicalConditions: "ASAN İmza для ЭЦП, представитель для нерезидентов", estimatedCost: "$300–$1.5K за сделку" } },
  { region: "СНГ / бывший СССР", country: "Узбекистан", flag: "🇺🇿", name: "E-Auksion", url: "e-auksion.uz", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true, business: true, inventory: true }, lots: "10 000+", discount: "15–40%", nonResident: "⚠️ С условиями", auctionType: "Государственный", requirements: "Регистрация, ЭЦП (ERI), депозит 10–20%, ПИНФЛ/ИНН" , allowedEntities: ["local-llc", "individual", "spv-subsidiary"], agentInfo: { required: "Рекомендуется", agentTypes: ["Адвокат / Solicitor / Notary", "Лицензированный аукционный брокер"], howToFind: "Адвокатская палата Узбекистана, нотариальные конторы Ташкента", typicalConditions: "ЭЦП и местный идентификатор обязательны, регистрация юрлица", estimatedCost: "$300–$1.5K за сделку" } },
  { region: "СНГ / бывший СССР", country: "Молдова", flag: "🇲🇩", name: "Lichidare.md", url: "lichidare.md", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true, agriculture: true, debtCorporate: true, business: true, inventory: true }, lots: "250+ активных, 80 аукционов", discount: "25–60%", nonResident: "✓ Да", auctionType: "Смешанный", requirements: "Регистрация, аванс 10–20%, паспорт/ID" , allowedEntities: ["local-llc", "individual", "spv-subsidiary", "cyprus"], agentInfo: { required: "Рекомендуется", agentTypes: ["Адвокат / Solicitor / Notary", "Лицензированный аукционный брокер"], howToFind: "Союз адвокатов Молдовы, нотариальные конторы Кишинёва", typicalConditions: "Проверка обременений до аванса, нотариус 0.5–1%", estimatedCost: "$300–$1.5K за сделку" } },
  { region: "СНГ / бывший СССР", country: "Украина", flag: "🇺🇦", name: "Prozorro.Sale", url: "prozorro.sale", categories: { residential: true, commercial: true, land: true, cars: true, equipment: true, securities: true, debtCorporate: true, business: true, inventory: true }, lots: "10 000+", discount: "20–50%", nonResident: "⚠️ С условиями", auctionType: "Смешанный", requirements: "Регистрация, ЭЦП, гарантийный взнос 5–20%, счёт в украинском банке" , allowedEntities: ["local-llc", "individual", "spv-subsidiary"], agentInfo: { required: "Рекомендуется", agentTypes: ["Адвокат / Solicitor / Notary", "Лицензированный аукционный брокер"], howToFind: "Национальная ассоциация адвокатов Украины, нотариусы", typicalConditions: "ЭЦП и счёт в украинском банке, военные риски и ограничения по земле", estimatedCost: "$300–$2K за сделку" } },
  { region: "СНГ / бывший СССР", country: "Украина", flag: "🇺🇦", name: "SETAM (арестованное имущество)", url: "setam.net.ua", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true }, lots: "50 000+", discount: "20–50%", nonResident: "⚠️ С условиями", auctionType: "Государственный", requirements: "Регистрация, ЭЦП, депозит 10–20%, счёт в украинском банке" , allowedEntities: ["local-llc", "individual"], agentInfo: { required: "Рекомендуется", agentTypes: ["Адвокат / Solicitor / Notary"], howToFind: "Национальная ассоциация адвокатов Украины, нотариусы", typicalConditions: "Исполнительное производство, ЭЦП и местный счёт", estimatedCost: "$300–$2K за сделку" } },
  { region: "СНГ / бывший СССР", country: "Беларусь", flag: "🇧🇾", name: "E-auction.by", url: "e-auction.by", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true, inventory: true }, lots: "1 000–3 000", discount: "20–50%", nonResident: "⚠️ С условиями", auctionType: "Государственный", requirements: "Регистрация, ЭЦП, депозит 10%, счёт в BYN" , allowedEntities: ["local-llc", "individual"], agentInfo: { required: "Рекомендуется", agentTypes: ["Адвокат / Solicitor / Notary"], howToFind: "Адвокатура Беларуси, нотариальные конторы Минска", typicalConditions: "ЭЦП и расчёты в BYN через местный счёт", estimatedCost: "$300–$1.5K за сделку" } },
  { region: "СНГ / бывший СССР", country: "Беларусь", flag: "🇧🇾", name: "БелБанкротАукцион", url: "bankrot-torg.by", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true, production: true, business: true, inventory: true }, lots: "500–1 500", discount: "30–70%", nonResident: "⚠️ С условиями", auctionType: "Смешанный", requirements: "Регистрация, ЭЦП, депозит 10–20%" , allowedEntities: ["local-llc", "individual"], agentInfo: { required: "Рекомендуется", agentTypes: ["Адвокат / Solicitor / Notary"], howToFind: "Адвокатура Беларуси, нотариальные конторы Минска", typicalConditions: "Торги в банкротстве, скидка растёт до 80% за 75 дней", estimatedCost: "$300–$1.5K за сделку" } },
  // --- Европа не-ЕС ---
  { region: "Европа не-ЕС", country: "Турция", flag: "🇹🇷", name: "UYAP E-Satış", url: "esatis.uyap.gov.tr", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true, business: true }, lots: "48 000+ активных", discount: "20–50%", nonResident: "⚠️ Через представителя", auctionType: "Государственный", requirements: "Вход через e-Devlet (ВНЖ/турецкий ID), депозит 10–20%, турецкий банк" , allowedEntities: ["local-llc", "individual", "spv-subsidiary"], agentInfo: { required: "Обязательно", agentTypes: ["Адвокат / Solicitor / Notary", "Лицензированный аукционный брокер"], howToFind: "Стамбульская коллегия адвокатов, TÜRMOB (бухгалтеры)", typicalConditions: "e-Devlet обязателен, иностранцу нужен ВНЖ и адвокат", estimatedCost: "$500–$3K за сделку" } },
  { region: "Европа не-ЕС", country: "Черногория", flag: "🇲🇪", name: "Uprava carina — javne licitacije", url: "gov.me/upravacarina/javne-licitacije", categories: { cars: true, trucks: true, equipment: true, inventory: true, other: true }, lots: "50–300", discount: "30–60%", nonResident: "✓ Да", auctionType: "Государственный", requirements: "Заявка, депозит 10%, паспорт/ID" , allowedEntities: ["local-llc", "individual", "cyprus"], agentInfo: { required: "Рекомендуется", agentTypes: ["Адвокат / Solicitor / Notary"], howToFind: "Адвокатская палата Черногории, нотариусы Подгорицы", typicalConditions: "Таможенные конфискаты, заявка и депозит 10%", estimatedCost: "$300–$1.5K за сделку" } },
  { region: "Европа не-ЕС", country: "Черногория", flag: "🇲🇪", name: "Licitacije.me", url: "licitacije.me", categories: { residential: true, commercial: true, land: true, cars: true, equipment: true }, lots: "100–500", discount: "20–50%", nonResident: "✓ Да", auctionType: "Коммерческий", requirements: "Регистрация, депозит 10%, паспорт/ID" , allowedEntities: ["local-llc", "individual", "cyprus"], agentInfo: { required: "Рекомендуется", agentTypes: ["Адвокат / Solicitor / Notary"], howToFind: "Адвокатская палата Черногории, нотариусы Подгорицы", typicalConditions: "Агрегатор публичных продаж, судебные исполнители", estimatedCost: "$300–$1.5K за сделку" } },
  // --- Ближний Восток ---
  { region: "Ближний Восток", country: "ОАЭ", flag: "🇦🇪", name: "Emirates Auction", url: "emiratesauction.com", categories: { residential: true, commercial: true, cars: true, trucks: true, equipment: true, other: true }, lots: "2 000–6 000", discount: "15–40%", nonResident: "✓ Да", auctionType: "Смешанный", requirements: "Регистрация, Emirates ID или паспорт, депозит 10%" , allowedEntities: ["uae-freezone", "spv-subsidiary", "local-llc", "individual", "cayman"], agentInfo: { required: "Обязательно", agentTypes: ["Локальный партнёр (Local Sponsor)", "Лицензированный аукционный брокер", "Адвокат / Solicitor / Notary"], howToFind: "Dubai Economic Department, RERA Brokers, DLD Broker Registry", typicalConditions: "Emirates ID или паспорт, депозит 10%, агент полиции Шарджи по конфискату", estimatedCost: "$1K–$5K за сделку" } },
  { region: "Ближний Восток", country: "ОАЭ", flag: "🇦🇪", name: "ADJD Auctions (Абу-Даби)", url: "adjd.gov.ae", categories: { residential: true, commercial: true, land: true, cars: true }, lots: "300–800", discount: "20–45%", nonResident: "⚠️ С условиями", auctionType: "Государственный", requirements: "Регистрация, Emirates ID, депозит 10–20%" , allowedEntities: ["uae-freezone", "spv-subsidiary", "local-llc", "individual"], agentInfo: { required: "Обязательно", agentTypes: ["Локальный партнёр (Local Sponsor)", "Адвокат / Solicitor / Notary"], howToFind: "Abu Dhabi Judicial Department, RERA Brokers", typicalConditions: "Судебные торги Абу-Даби, Emirates ID обязателен", estimatedCost: "$1K–$5K за сделку" } },
  { region: "Ближний Восток", country: "Иордания", flag: "🇯🇴", name: "MOJ E-Auctions Jordan", url: "auctions.moj.gov.jo", categories: { residential: true, commercial: true, land: true, cars: true, equipment: true }, lots: "300–1 000", discount: "20–50%", nonResident: "⚠️ Через адвоката", auctionType: "Государственный", requirements: "Регистрация, депозит 10–20%, местный адвокат" , allowedEntities: ["local-llc", "individual", "spv-subsidiary"], agentInfo: { required: "Обязательно", agentTypes: ["Адвокат / Solicitor / Notary", "Лицензированный аукционный брокер"], howToFind: "Jordan Bar Association, офис аукционов Министерства юстиции", typicalConditions: "Местный адвокат подаёт заявку и представляет на торгах", estimatedCost: "$500–$2K за сделку" } },
  { region: "Ближний Восток", country: "Кувейт", flag: "🇰🇼", name: "Kuwait Customs Auction", url: "customs.gov.kw/Auction", categories: { cars: true, trucks: true, equipment: true, inventory: true, other: true }, lots: "50–300", discount: "30–60%", nonResident: "⚠️ Резидент GCC", auctionType: "Государственный", requirements: "Регистрация, депозит 10%, местный счёт" , allowedEntities: ["uae-freezone", "spv-subsidiary", "local-llc"], agentInfo: { required: "Обязательно", agentTypes: ["Локальный партнёр (Local Sponsor)", "Адвокат / Solicitor / Notary"], howToFind: "Kuwait Bar Association, Kuwait Chamber of Commerce", typicalConditions: "Резидент GCC или местный партнёр, депозит 10%", estimatedCost: "$1K–$4K за сделку" } },
  { region: "Ближний Восток", country: "Египет", flag: "🇪🇬", name: "GAGS Government Auctions", url: "gags.gov.eg", categories: { residential: true, commercial: true, land: true, cars: true, trucks: true, equipment: true, inventory: true }, lots: "500–2 000", discount: "25–50%", nonResident: "⚠️ С условиями", auctionType: "Государственный", requirements: "Книга условий GAGS, депозит 10–20%, местный ID/представитель" , allowedEntities: ["local-llc", "individual", "spv-subsidiary"], agentInfo: { required: "Обязательно", agentTypes: ["Адвокат / Solicitor / Notary", "Локальный партнёр (Local Sponsor)"], howToFind: "Egyptian Bar Association, офис аукционов GAGS в Каире", typicalConditions: "Книга условий покупается в GAGS, представитель обязателен", estimatedCost: "$300–$1.5K за сделку" } },
  { region: "Ближний Восток", country: "Саудовская Аравия", flag: "🇸🇦", name: "ZATCA E-Auctions", url: "zatca.gov.sa", categories: { cars: true, trucks: true, equipment: true, inventory: true, other: true }, lots: "200–1 000", discount: "25–50%", nonResident: "⚠️ Резидент GCC", auctionType: "Государственный", requirements: "Регистрация на ZATCA, Iqama/местный ID, депозит 10%" , allowedEntities: ["uae-freezone", "spv-subsidiary", "local-llc"], agentInfo: { required: "Обязательно", agentTypes: ["Локальный партнёр (Local Sponsor)", "Лицензированный аукционный брокер"], howToFind: "Saudi Bar Association, Riyadh Chamber of Commerce", typicalConditions: "Резидент GCC, регистрация на ZATCA, депозит 10%", estimatedCost: "$1K–$5K за сделку" } },
  // v2.42: проверенные источники; условия участия и скидки не подтверждены.
  { region: "Европа ЕС", country: "Хорватия", flag: "🇭🇷", name: "FINA e-Auction", url: "fina.hr/en/e-auction", categories: { residential: true, commercial: true, cars: true, equipment: true }, nonResident: "⚠️ Уточнять", auctionType: "Государственный", requirements: "Нужен цифровой сертификат FINA; представительство возможно по доверенности. Условия конкретного лота и доступ нерезидентов уточняйте у FINA." },
  { region: "Европа ЕС", country: "Словения", flag: "🇸🇮", name: "SodneDrazbe", url: "sodnedrazbe.si", categories: { residential: true, commercial: true, debtCorporate: true }, nonResident: "⚠️ Уточнять", auctionType: "Государственный", requirements: "Для электронных торгов требуется SI-PASS. Не все виды судебных продаж проводятся онлайн; условия уточняйте по лоту." },
  { region: "Европа ЕС", country: "Греция", flag: "🇬🇷", name: "eauction.gr", url: "eauction.gr", categories: { residential: true, commercial: true, cars: true, equipment: true }, nonResident: "⚠️ Уточнять", requirements: "Электронные судебные торги. Идентификация, гарантийный взнос и право участия зависят от процедуры." },
  { region: "Европа ЕС", country: "Венгрия", flag: "🇭🇺", name: "MBVK Árverés", url: "arveres.mbvk.hu", categories: { residential: true, commercial: true, cars: true, equipment: true }, nonResident: "⚠️ Уточнять", requirements: "Торги судебных исполнителей; требуется регистрация и документы. Условия участия иностранцев проверяйте отдельно." },
  { region: "Европа ЕС", country: "Чехия", flag: "🇨🇿", name: "Exdrazby.cz", url: "exdrazby.cz", categories: { residential: true, commercial: true, cars: true, equipment: true }, nonResident: "⚠️ Уточнять", auctionType: "Коммерческий", requirements: "Негосударственная площадка судебных торгов. Проверяйте организатора, идентификацию и депозит в объявлении." },
  { region: "Океания", country: "Новая Зеландия", flag: "🇳🇿", name: "Turners", url: "turners.co.nz/Trucks-Machinery/Auctions/", categories: { cars: true, trucks: true, equipment: true }, nonResident: "⚠️ Уточнять", auctionType: "Коммерческий", requirements: "Торги автомобилями и техникой, включая повреждённые автомобили; не все лоты дистрессовые. Условия уточняйте у организатора." },
  { region: "Африка", country: "Кения", flag: "🇰🇪", name: "KRA iBid", url: "ibid.kra.go.ke", categories: { inventory: true, other: true }, nonResident: "⚠️ Уточнять", auctionType: "Государственный", requirements: "Таможенные торги невостребованными товарами. Регистрация и условия определяются KRA и конкретным аукционом." },
  { region: "Americas", country: "США", flag: "🇺🇸", name: "IRS Auctions", url: "irs.gov/businesses/small-businesses-self-employed/auctions-of-real-and-personal-property", categories: { residential: true, commercial: true, cars: true, equipment: true }, nonResident: "⚠️ Уточнять", auctionType: "Государственный", requirements: "Имущество, изъятое за неуплату налогов. Некоторые продажи проводятся через другие площадки; проверяйте условия лота." },
  { region: "Americas", country: "США", flag: "🇺🇸", name: "GSA Auctions", url: "gsaauctions.gov", categories: { residential: true, commercial: true, cars: true, equipment: true }, nonResident: "⚠️ Уточнять", auctionType: "Государственный", requirements: "Федеральное имущество и излишки; не все лоты дистрессовые. Доступ и условия проверяйте у GSA." },

];

export interface CountryRating {
  country: string;
  flag: string;
  scores: {
    discount: number;
    lots: number;
    online: number;
    nonResident: number;
    transparency: number;
    legal: number;
    ease: number;
    growth: number;
  };
  total: number;
  recommendation: string;
  priority: "★★★" | "★★" | "★" | "❌";
}

export const countryRatings: CountryRating[] = [
  { country: "Россия / Т-Банкрот", flag: "🇷🇺", scores: { discount: 9, lots: 10, online: 10, nonResident: 1, transparency: 7, legal: 4, ease: 1, growth: 3 }, total: 45, recommendation: "Только для граждан РФ", priority: "❌" },
  { country: "США", flag: "🇺🇸", scores: { discount: 9, lots: 10, online: 10, nonResident: 9, transparency: 9, legal: 9, ease: 8, growth: 7 }, total: 71, recommendation: "Крупнейший рынок объёма", priority: "★★★" },
  { country: "Австралия", flag: "🇦🇺", scores: { discount: 8, lots: 8, online: 10, nonResident: 7, transparency: 9, legal: 9, ease: 7, growth: 9 }, total: 67, recommendation: "Переезд + инвестиции", priority: "★★★" },
  { country: "Испания", flag: "🇪🇸", scores: { discount: 10, lots: 8, online: 10, nonResident: 9, transparency: 8, legal: 8, ease: 7, growth: 9 }, total: 69, recommendation: "Макс. скидка в ЕС", priority: "★★★" },
  { country: "Португалия", flag: "🇵🇹", scores: { discount: 9, lots: 7, online: 10, nonResident: 9, transparency: 8, legal: 8, ease: 8, growth: 8 }, total: 67, recommendation: "NHR, мало конкуренции", priority: "★★★" },
  { country: "Германия", flag: "🇩🇪", scores: { discount: 7, lots: 7, online: 7, nonResident: 9, transparency: 9, legal: 10, ease: 6, growth: 6 }, total: 61, recommendation: "Высокая защита", priority: "★★" },
  { country: "Великобритания", flag: "🇬🇧", scores: { discount: 6, lots: 9, online: 10, nonResident: 9, transparency: 9, legal: 9, ease: 7, growth: 6 }, total: 65, recommendation: "Крупный рынок", priority: "★★" },
  { country: "Норвегия", flag: "🇳🇴", scores: { discount: 6, lots: 5, online: 8, nonResident: 8, transparency: 9, legal: 9, ease: 8, growth: 6 }, total: 59, recommendation: "Стабильность, малый рынок", priority: "★" },
  { country: "Швейцария", flag: "🇨🇭", scores: { discount: 5, lots: 5, online: 7, nonResident: 6, transparency: 9, legal: 10, ease: 5, growth: 5 }, total: 52, recommendation: "Сложный вход", priority: "★" },
  { country: "Финляндия", flag: "🇫🇮", scores: { discount: 7, lots: 5, online: 8, nonResident: 9, transparency: 9, legal: 9, ease: 7, growth: 7 }, total: 61, recommendation: "Мало конкуренции", priority: "★★" },
  { country: "Нидерланды", flag: "🇳🇱", scores: { discount: 7, lots: 7, online: 9, nonResident: 9, transparency: 9, legal: 9, ease: 8, growth: 7 }, total: 65, recommendation: "Хаб для Европы", priority: "★★" },
  { country: "Польша", flag: "🇵🇱", scores: { discount: 8, lots: 7, online: 9, nonResident: 8, transparency: 7, legal: 7, ease: 8, growth: 9 }, total: 63, recommendation: "Быстрый рост", priority: "★★★" },
  { country: "Италия", flag: "🇮🇹", scores: { discount: 8, lots: 8, online: 8, nonResident: 8, transparency: 6, legal: 7, ease: 6, growth: 7 }, total: 58, recommendation: "Много лотов", priority: "★★" },
  { country: "Сербия", flag: "🇷🇸", scores: { discount: 9, lots: 6, online: 8, nonResident: 8, transparency: 6, legal: 6, ease: 8, growth: 10 }, total: 61, recommendation: "Кандидат ЕС, дёшево", priority: "★★★" },
  { country: "Черногория", flag: "🇲🇪", scores: { discount: 9, lots: 4, online: 7, nonResident: 9, transparency: 6, legal: 6, ease: 8, growth: 10 }, total: 59, recommendation: "Туризм, мало конкур.", priority: "★★" },
  { country: "Турция", flag: "🇹🇷", scores: { discount: 8, lots: 8, online: 7, nonResident: 6, transparency: 5, legal: 5, ease: 5, growth: 6 }, total: 50, recommendation: "Большой рынок, риски", priority: "★" },
  { country: "Грузия", flag: "🇬🇪", scores: { discount: 10, lots: 6, online: 9, nonResident: 10, transparency: 7, legal: 7, ease: 10, growth: 9 }, total: 68, recommendation: "Лучший доступ СНГ", priority: "★★★" },
  { country: "Казахстан", flag: "🇰🇿", scores: { discount: 8, lots: 7, online: 7, nonResident: 6, transparency: 5, legal: 5, ease: 6, growth: 8 }, total: 52, recommendation: "Растущий рынок", priority: "★" },
  { country: "Армения", flag: "🇦🇲", scores: { discount: 9, lots: 5, online: 8, nonResident: 10, transparency: 6, legal: 6, ease: 9, growth: 8 }, total: 61, recommendation: "Без ограничений", priority: "★★★" },
  { country: "Эстония", flag: "🇪🇪", scores: { discount: 7, lots: 5, online: 9, nonResident: 9, transparency: 9, legal: 9, ease: 8, growth: 7 }, total: 63, recommendation: "e-Residency", priority: "★★" },
  { country: "Латвия", flag: "🇱🇻", scores: { discount: 7, lots: 5, online: 8, nonResident: 9, transparency: 8, legal: 8, ease: 8, growth: 7 }, total: 60, recommendation: "ЕС, небольшой рынок", priority: "★★" },
  { country: "Молдова", flag: "🇲🇩", scores: { discount: 9, lots: 4, online: 7, nonResident: 10, transparency: 5, legal: 5, ease: 10, growth: 8 }, total: 58, recommendation: "Очень дёшево", priority: "★" },
  { country: "Узбекистан", flag: "🇺🇿", scores: { discount: 8, lots: 5, online: 6, nonResident: 6, transparency: 4, legal: 4, ease: 5, growth: 9 }, total: 47, recommendation: "Быстрый рост экон.", priority: "★" },
  { country: "ОАЭ", flag: "🇦🇪", scores: { discount: 8, lots: 6, online: 8, nonResident: 9, transparency: 8, legal: 8, ease: 8, growth: 8 }, total: 63, recommendation: "Нет налогов", priority: "★★★" },
  { country: "Япония", flag: "🇯🇵", scores: { discount: 7, lots: 9, online: 7, nonResident: 5, transparency: 8, legal: 9, ease: 4, growth: 4 }, total: 53, recommendation: "Огромный авто-рынок", priority: "★" },
  { country: "Южная Корея", flag: "🇰🇷", scores: { discount: 8, lots: 8, online: 9, nonResident: 8, transparency: 8, legal: 8, ease: 6, growth: 7 }, total: 62, recommendation: "Онлайн-доступ", priority: "★★" },
  { country: "Сингапур", flag: "🇸🇬", scores: { discount: 6, lots: 5, online: 8, nonResident: 9, transparency: 9, legal: 9, ease: 7, growth: 7 }, total: 60, recommendation: "Финансовый хаб", priority: "★★" },
  { country: "Гонконг", flag: "🇭🇰", scores: { discount: 6, lots: 6, online: 8, nonResident: 9, transparency: 9, legal: 9, ease: 7, growth: 6 }, total: 60, recommendation: "Финансовый хаб Азии", priority: "★★" },
  { country: "Китай", flag: "🇨🇳", scores: { discount: 8, lots: 10, online: 8, nonResident: 4, transparency: 6, legal: 6, ease: 4, growth: 8 }, total: 54, recommendation: "Крупнейший рынок Азии", priority: "★" },
  { country: "Кыргызстан", flag: "🇰🇬", scores: { discount: 9, lots: 4, online: 8, nonResident: 8, transparency: 5, legal: 5, ease: 8, growth: 7 }, total: 54, recommendation: "Дёшево, мало лотов", priority: "★★" },
  { country: "Украина", flag: "🇺🇦", scores: { discount: 9, lots: 9, online: 9, nonResident: 5, transparency: 7, legal: 6, ease: 5, growth: 6 }, total: 56, recommendation: "Крупный рынок, военные риски", priority: "★★" },
  { country: "Беларусь", flag: "🇧🇾", scores: { discount: 8, lots: 5, online: 7, nonResident: 3, transparency: 4, legal: 4, ease: 4, growth: 3 }, total: 38, recommendation: "Закрыто для нерезидентов", priority: "❌" },
  { country: "Иордания", flag: "🇯🇴", scores: { discount: 8, lots: 6, online: 7, nonResident: 5, transparency: 5, legal: 5, ease: 5, growth: 5 }, total: 46, recommendation: "Через местного адвоката", priority: "★" },
  { country: "Кувейт", flag: "🇰🇼", scores: { discount: 8, lots: 4, online: 6, nonResident: 3, transparency: 5, legal: 6, ease: 5, growth: 5 }, total: 42, recommendation: "Нужен резидент GCC", priority: "★" },
  { country: "Египет", flag: "🇪🇬", scores: { discount: 8, lots: 6, online: 5, nonResident: 5, transparency: 4, legal: 4, ease: 5, growth: 6 }, total: 43, recommendation: "Дёшево, слабый онлайн", priority: "★" },
];

export interface RoadmapPhase {
  phase: string;
  horizon: string;
  actions: string;
  countries: string;
  assetTypes: string;
  budget: string;
  roi: string;
  risks: string;
}

export const roadmap: RoadmapPhase[] = [
  {
    phase: "Фаза 1 — Фундамент",
    horizon: "2025–2026",
    actions: "Переезд, работа IT/строительство, IELTS 6.0+, изучение рынков аукционов и платформ, тестовые торги малыми суммами",
    countries: "Австралия, ОАЭ, Грузия",
    assetTypes: "Авто (Copart/Pickles), мелкая техника, небольшая недвижимость",
    budget: "$5K–20K",
    roi: "30–70% ROI",
    risks: "Визы, язык, опыт торгов, оценка активов",
  },
  {
    phase: "Фаза 2 — Первые сделки",
    horizon: "2026–2027",
    actions: "Флипп авто и апартаментов. Дебиторка физ.лиц как высокодоходный долг. Небольшой бизнес под ремонты/перепродажу",
    countries: "Испания, Португалия, Грузия, Армения",
    assetTypes: "Апарт., авто, долги физ.лиц, небольшой бизнес",
    budget: "$20K–100K",
    roi: "20–50% / сделка",
    risks: "Юр. обременения, переоценка, скрытые долги",
  },
  {
    phase: "Фаза 3 — Структура фонда",
    horizon: "2027–2028",
    actions: "Регистрация юр. лица (ОАЭ/Кипр). Привлечение LP-инвесторов. PPM, pitch deck, банковский счёт фонда",
    countries: "ОАЭ, Кипр, США, Австралия",
    assetTypes: "Недвижимость, бизнесы, портфели авто, ценные бумаги",
    budget: "$100K–500K",
    roi: "15–30% IRR",
    risks: "Регуляторика, подбор партнёров, валютные риски",
  },
  {
    phase: "Фаза 4 — Масштабирование",
    horizon: "2028+",
    actions: "Мультистрановые сделки. Прямые контракты с банками. Собственные аукционные мощности. Команда и инфраструктура",
    countries: "США, ЕС, Австралия, Азия",
    assetTypes: "Все классы: недвиж., авто, ИС, долги, ценные бумаги",
    budget: "$1M+",
    roi: "20–35% IRR",
    risks: "Геополитика, ликвидность, операционные риски",
  },
];

export interface Jurisdiction {
  country: string;
  flag: string;
  fundType: string;
  taxIncome: string;
  taxExit: string;
  minCapital: string;
  timeline: string;
  rating: number; // 1-5
  note: string;
  /** ID соответствующего юр.лица в legalEntities (для клика) */
  legalEntityId?: LegalEntityId;
  /** Расширенное описание (показывается в карточке) */
  fullDescription?: string;
  /** Кому подходит */
  bestFor?: string[];
  /** Ключевые преимущества */
  pros?: string[];
  /** Ключевые недостатки */
  cons?: string[];
}

export const jurisdictions: Jurisdiction[] = [
  {
    country: "ОАЭ (DIFC / ADGM)",
    flag: "🇦🇪",
    fundType: "Private Fund / Exempt Fund",
    taxIncome: "0% квалифицируемый доход; 9% прочий",
    taxExit: "По условиям",
    minCapital: "$50K–$500K",
    timeline: "4–8 нед.",
    rating: 5,
    note: "DIFC и ADGM: финансовые центры; налог зависит от структуры и вида дохода.",
    legalEntityId: "uae-freezone",
    fullDescription:
      "Free Zone компания в DIFC (Dubai International Financial Centre), ADGM (Abu Dhabi Global Market), DMCC или JAFZA. Это регулируемые финансовые центры с независимой правовой системой на основе английского общего права. 0% применяется к квалифицируемому доходу при соблюдении требований; прочий налогооблагаемый доход облагается по ставке 9%. DIFC и ADGM имеют собственные суды, которые признаются международными инвесторами. Подходит для фондов с LP-инвесторами из GCC, Азии и Европы. Требует физического офиса (flexi-desk от $5K/год) и local director.",
    bestFor: [
      "Ближний Восток: ОАЭ, Саудовская Аравия, Катар, Оман",
      "Фаза 1–2 дорожной карты: переезд + первые сделки",
      "Фонды с инвесторами из GCC (Gulf Cooperation Council)",
      "Инвесторы, желающие получить Investor Visa и ВНЖ ОАЭ",
    ],
    pros: [
      "0% на квалифицируемый доход при соблюдении требований",
      "Прямой доступ к аукционам ОАЭ (Dubai Police, iBidding, Palace Auctions)",
      "Счета в топовых банках региона: Emirates NBD, Mashreq, FAB, ADCB",
      "ВНЖ для учредителя (Investor Visa) и членов семьи",
      "Двойные налоговые соглашения с 130+ странами",
      "DIFC/ADGM суды на основе английского права — высокая репутация",
      "Доступ к активам по всему миру через SPV-сеть",
    ],
    cons: [
      "Высокая стоимость регистрации: $10K–$30K",
      "Требуется физический офис (flexi-desk от $5K/год)",
      "В mainland (вне Free Zone) нужен local sponsor 51%",
      "Ежегодный лицензионный сбор $5K–$15K",
      "DFSA/ADGM регулирование требует compliance-офицера",
    ],
  },
  {
    country: "Каймановы о-ва",
    flag: "🇰🇾",
    fundType: "Exempted LP / LLC",
    taxIncome: "0%",
    taxExit: "0%",
    minCapital: "Нет",
    timeline: "1–2 нед.",
    rating: 5,
    note: "Глобальный стандарт PE фондов. 17 741 фондов зарегистрировано.",
    legalEntityId: "cayman",
    fullDescription:
      "Cayman Exempted Limited Partnership (ELP) или Segregated Portfolio Company (SPC) — золотой стандарт для международных фондов. 17 741 фондов зарегистрировано на островах. Используется как верхнеуровневая структура фонда (General Partner + Limited Partners), которая через SPV покупает активы по всему миру. SPC позволяет создать изолированные «ячейки» (portfolios) — каждый актив в своей ячейке, что защищает от кросс-рисков. Принимается всеми крупными банками мира (HSBC, UBS, JPMorgan, Bank of New York Mellon).",
    bestFor: [
      "Фаза 3 — Структура фонда (управляющая GP)",
      "Фонды с LP-инвесторами от $1M",
      "Мультиюрисдикционные портфели (активы в 5+ странах)",
      "Институциональные инвесторы (пенсионные фонды, endowments)",
    ],
    pros: [
      "Глобальный стандарт для PE/VC фондов — узнают все инвесторы",
      "Segregated Portfolio Company — каждый актив в изолированной ячейке",
      "Нет публичного реестра бенефициаров (есть для регулятора CIMA)",
      "Принимается всеми крупными банками мира",
      "0% налог, нет аудиторских требований для ELP (только для regulated funds)",
      "Быстрая регистрация: 1–2 недели",
      "Гибкая структура GP/LP с carried interest",
    ],
    cons: [
      "Высокая стоимость регистрации: $5K–$15K",
      "Ежегодный сбор $3K–$8K",
      "Требуется местный registered agent и registered office",
      "С 2024 — обязательная отчётность по FATCA/CRS",
      "CIMA регулирование для regulated funds требует аудит",
      "Восприятие «оффшор» — некоторые институционалы предпочитают EU/US",
    ],
  },
  {
    country: "BVI",
    flag: "🇻🇬",
    fundType: "LP / LLC / Trust",
    taxIncome: "0%",
    taxExit: "0%",
    minCapital: "Нет",
    timeline: "1–3 дня",
    rating: 4,
    note: "Быстрая регистрация. Лимит AUM $400M (открытые).",
    legalEntityId: "bvi",
    fullDescription:
      "British Virgin Islands Business Company (BVI BC) — самая быстрая и дешёвая классическая оффшорная структура в мире. 400 000+ активных компаний. Регистрация за 1–3 дня. Подходит для холдинговых структур, торговых операций и как промежуточное звено между фондом (Cayman) и SPV в стране покупки. BVI также предлагает VISTA trusts для долгосрочного владения активами. С 2023 — обязательный Economic Substance Requirements для холдинговых компаний.",
    bestFor: [
      "Холдинговые структуры для SPV (промежуточный слой)",
      "Фаза 1–2: первые пилотные сделки до структурирования фонда",
      "Быстрое создание промежуточных юр.лиц для сделок",
      "Trading компании для перепродажи активов",
    ],
    pros: [
      "Самая быстрая регистрация в мире: 1–3 дня",
      "Нет минимума уставного капитала",
      "Один директор (может быть нерезидент BVI)",
      "Дешёвая регистрация: $1K–$3K",
      "Подходит для быстрого создания SPV-холдингов",
      "Гибкая структура: LLC, LP, BC, Trust",
    ],
    cons: [
      "Лимит AUM $400M для open-ended фондов (после — переход на Cayman)",
      "С 2023 — обязательный Economic Substance Requirements",
      "Банки США/ЕС требуют расширенный KYC",
      "Серый список EU до 2023 (сейчас удалены)",
      "Нет репутации Cayman для институциональных инвесторов",
    ],
  },
  {
    country: "Кипр",
    flag: "🇨🇾",
    fundType: "AIF / RAIF",
    taxIncome: "Зависит от структуры; базовая ставка 15%",
    taxExit: "0%",
    minCapital: "€125K",
    timeline: "4–6 нед.",
    rating: 4,
    note: "ЕС-юрисдикция. Доступ к рынкам ЕС без ограничений.",
    legalEntityId: "cyprus",
    fullDescription:
      "Cyprus Limited Company с лицензией AIF (Alternative Investment Fund) или RAIF (Registered AIF — без одобрения сделок регулятором). 15% базовый корпоративный налог с 2026 года; IP Box применяется при соблюдении условий. Использует 60+ двойных налоговых соглашений — это ключевой плюс: дивиденды от дочерних кипрских/европейских компаний не облагаются налогом (participation exemption). Notary fees относительно недорогие ($2K–$5K). Подходит как холдинг для SPV в ЕС: Испания, Португалия, Италия, Греция, Германия.",
    bestFor: [
      "Европа: Испания, Португалия, Италия, Греция, Германия, Нидерланды",
      "Холдинг для портфеля SPV в ЕС (participation exemption)",
      "Фаза 3 — Структура фонда для ЕС-инвесторов",
      "IP Box для квалифицируемой интеллектуальной собственности",
    ],
    pros: [
      "ЕС-юрисдикция — доступ ко всем торгам ЕС без ограничений",
      "0% налог на дивиденды от дочерних компаний (participation exemption)",
      "60+ соглашений об избежании двойного налогообложения",
      "Notary and Lawyer — относительно недорогие ($2K–$5K)",
      "RAIF — без одобрения сделок регулятором (CySEC)",
      "IP Box для квалифицируемых объектов при соблюдении условий",
      "Английское право + британская правовая традиция",
    ],
    cons: [
      "15% базовый корпоративный налог",
      "Требуется местный директор-резидент (часто nominee)",
      "Ежегодный аудит обязателен",
      "Регистрация 4–6 недель (дольше чем BVI/Cayman)",
      "Минимальный капитал €125K для AIF",
    ],
  },
  {
    country: "Люксембург",
    flag: "🇱🇺",
    fundType: "RAIF / SIF / SICAR",
    taxIncome: "0–0.01%",
    taxExit: "0%",
    minCapital: "€1.25M",
    timeline: "8–12 нед.",
    rating: 4,
    note: "Самый крупный фонд. хаб ЕС. Для институц. инвесторов.",
    legalEntityId: "cyprus", // Люксембург не входит в 13 юр.лиц — fallback на Кипр как ближайшую ЕС-юрисдикцию
    fullDescription:
      "Люксембург — крупнейший центр фондов в Европе (после США). $5+ триллионов AUM. Структуры: RAIF (Reserved Alternative Investment Fund), SIF (Specialised Investment Fund), SICAR (Société d'Investissement en Capital à Risque). Подходит для институциональных инвесторов: пенсионные фонды, страховые компании, endowments. Минимальный капитал €1.25M для RAIF. Высокая репутация, но дорогая регистрация ($30K–$80K) и длительная (8–12 недель).",
    bestFor: [
      "Институциональные инвесторы (пенсионные фонды, страховые)",
      "Фаза 4 — масштабирование фонда для европейских LP",
      "AUM > $50M (окупает высокую стоимость)",
      "Фонды с европейскими пенсионными фондами как LP",
    ],
    pros: [
      "Крупнейший фонд-хаб ЕС — $5+ трлн AUM",
      "Высокая репутация у институциональных инвесторов",
      "0.01% subscription tax (для RAIF)",
      "Доступ к европейским пенсионным фондам как LP",
      "Двойные налоговые соглашения с 80+ странами",
      "Многоязычная правовая система (французский, немецкий, английский)",
    ],
    cons: [
      "Высокая стоимость регистрации: $30K–$80K",
      "Длительная регистрация: 8–12 недель",
      "Минимальный капитал €1.25M для RAIF",
      "Ежегодный аудит обязателен ($15K–$30K/год)",
      "CSSF регулирование требует compliance-офицера",
      "Не подходит для малых фондов ($1M–$10M)",
    ],
  },
  {
    country: "Мальта",
    flag: "🇲🇹",
    fundType: "PIF / AIF",
    taxIncome: "0–5%",
    taxExit: "0%",
    minCapital: "€100K",
    timeline: "6–8 нед.",
    rating: 3,
    note: "ЕС. Дешевле Люксембурга. Растущий хаб. Доступ к ЕС.",
    legalEntityId: "cyprus", // Мальта не входит в 13 юр.лиц — fallback на Кипр
    fullDescription:
      "Malta PIF (Professional Investor Fund) или AIF (Alternative Investment Fund) — ЕС-юрисдикция, дешевле Люксембурга. Минимальный капитал €100K. Растущий фонд-хаб с 600+ фондами. Налоговая система: 35% корпоративный налог, но с refund system эффективная ставка 5%. Подходит для фондов с европейскими инвесторами, которым Люксембург слишком дорог. Двойные налоговые соглашения с 70+ странами. Английский язык — официальный.",
    bestFor: [
      "Фонды с европейскими LP, которым Люксембург дорог",
      "Фаза 3 — структура фонда для ЕС-инвесторов (бюджетный вариант)",
      "AUM $5M–$50M (ниже не окупает, выше — лучше Люксембург)",
      "Британские инвесторы (общее правовое наследие)",
    ],
    pros: [
      "ЕС-юрисдикция — доступ ко всем торгам ЕС",
      "Дешевле Люксембурга: $10K–$20K регистрация",
      "Эффективная налоговая ставка 5% (после refund)",
      "Минимальный капитал €100K (vs €1.25M в Люксембурге)",
      "Английский язык — официальный",
      "70+ двойных налоговых соглашений",
    ],
    cons: [
      "Меньшая репутация чем Люксембург/Кипр",
      "MFSA регулирование медленное (6–8 недель)",
      "35% корпоративный налог (с refund системой, но cash flow)",
      "Ограниченный выбор банков-партнёров",
      "Серый список FATF до 2023 (сейчас удалены)",
    ],
  },
  {
    country: "Грузия (LLC / VZP для IT)",
    flag: "🇬🇪",
    fundType: "LLC / виртуальная зона для IT",
    taxIncome: "Льгота VZP для IT",
    taxExit: "5%",
    timeline: "1 нед.",
    minCapital: "Нет",
    rating: 3,
    note: "Для начального этапа. Простота. Ограниченный международный доступ.",
    legalEntityId: "georgia-vzp",
    fullDescription:
      "Грузинская компания в Виртуальной Зоне (VZP — Virtual Zone Person) или обычная LLC. VZP предусматривает льготу для дохода от созданных информационных технологий, поставляемых за пределы Грузии; обычная торговля активами сама по себе не подпадает под эту льготу. Быстрая регистрация (1 день через House of Justice), дешёвый банкинг (TBC Bank, Bank of Georgia — комиссии 0.1–0.5%). Открытая для иностранцев — не нужно местных директоров. Подходит для стартовой площадки: первые пилотные сделки в СНГ (Грузия, Армения, Молдова). 5% налог на вывод дивидендов. Не подходит для крупных международных фондов — ограниченный доступ к EU-банкам.",
    bestFor: [
      "Фаза 1 — стартовая площадка для пилотных сделок",
      "Грузия, Армения, Молдова — локальные сделки",
      "IT-команды (VZP для IT-услуг)",
      "Малые сделки $5K–$50K до структурирования фонда",
    ],
    pros: [
      "Самая быстрая регистрация LLC: 1 день через House of Justice",
      "Льгота VZP для квалифицируемого экспорта созданных IT",
      "Дешёвый банкинг: TBC, Bank of Georgia — комиссии 0.1–0.5%",
      "Не нужно местных директоров — иностранцы 100% владение",
      "Прямой доступ к аукционам Грузии (eAuction.ge)",
      "Низкая стоимость жизни для переезда",
    ],
    cons: [
      "Ограниченный доступ к EU-банкам (KYC проблемы)",
      "5% налог на вывод дивидендов",
      "Не подходит для крупных международных фондов ($1M+)",
      "Нет репутации Cayman/Кипр для институциональных LP",
      "Грузинский сом — ограниченная конвертируемость",
    ],
  },
];

export type AccessLevel = "best" | "good" | "ok" | "conditional" | "limited" | "none";

export interface CountryAccess {
  country: string;
  flag: string;
  residential: AccessLevel;
  commercial: AccessLevel;
  vehicles: AccessLevel;
  business: AccessLevel;
  securities: AccessLevel;
  structure: string;
  overall: AccessLevel;
}

export const countryAccess: CountryAccess[] = [
  { country: "Грузия", flag: "🇬🇪", residential: "best", commercial: "best", vehicles: "best", business: "best", securities: "none", structure: "LLC и прямая покупка; налогообложение зависит от деятельности", overall: "best" },
  { country: "Армения", flag: "🇦🇲", residential: "best", commercial: "best", vehicles: "best", business: "best", securities: "none", structure: "LLC без ограничений. 0% налог для иностр. фонда", overall: "best" },
  { country: "ОАЭ", flag: "🇦🇪", residential: "best", commercial: "best", vehicles: "best", business: "best", securities: "best", structure: "Фонд + SPV в Free Zone; налог зависит от дохода и условий", overall: "best" },
  { country: "Испания", flag: "🇪🇸", residential: "good", commercial: "good", vehicles: "good", business: "good", securities: "good", structure: "SL (SPV). NIE номер. Доступ к BOE аукционам. ~21% tax SPV", overall: "good" },
  { country: "Португалия", flag: "🇵🇹", residential: "good", commercial: "good", vehicles: "good", business: "good", securities: "good", structure: "Lda (SPV). SOCIMI структура для RE. ~21% tax SPV", overall: "good" },
  { country: "Польша", flag: "🇵🇱", residential: "conditional", commercial: "good", vehicles: "good", business: "good", securities: "good", structure: "Sp.z.o.o. (SPV). С/х земля — запрет. Остальное — свободно", overall: "good" },
  { country: "Сербия", flag: "🇷🇸", residential: "good", commercial: "good", vehicles: "good", business: "good", securities: "none", structure: "DOO (SPV). Принцип взаимности. Нет ограничений для ЕС/СНГ", overall: "good" },
  { country: "Черногория", flag: "🇲🇪", residential: "good", commercial: "good", vehicles: "good", business: "good", securities: "none", structure: "DOO (SPV). Нет налога на прибыль при реинвест.", overall: "good" },
  { country: "Германия", flag: "🇩🇪", residential: "good", commercial: "good", vehicles: "good", business: "good", securities: "good", structure: "GmbH (SPV). ~15% KSt + 5.5% Soli. Высокая защита", overall: "ok" },
  { country: "Великобритания", flag: "🇬🇧", residential: "conditional", commercial: "good", vehicles: "good", business: "good", securities: "good", structure: "LLP/SPV. SDLT 15% на жил. RE для корпораций", overall: "ok" },
  { country: "Австралия", flag: "🇦🇺", residential: "conditional", commercial: "good", vehicles: "good", business: "good", securities: "good", structure: "FIRB одобрение для жил. RE. Trust/Company SPV", overall: "ok" },
  { country: "США", flag: "🇺🇸", residential: "conditional", commercial: "good", vehicles: "good", business: "good", securities: "good", structure: "LLC (Delaware). FIRPTA налог 15% при продаже RE", overall: "ok" },
  { country: "Швейцария", flag: "🇨🇭", residential: "none", commercial: "good", vehicles: "good", business: "good", securities: "good", structure: "Lex Koller запрет жил. RE. Коммерч. — AG/GmbH SPV", overall: "conditional" },
  { country: "Казахстан", flag: "🇰🇿", residential: "conditional", commercial: "conditional", vehicles: "good", business: "conditional", securities: "none", structure: "LLP с местным партнёром. Ограничения для иностранцев", overall: "conditional" },
  { country: "Узбекистан", flag: "🇺🇿", residential: "none", commercial: "conditional", vehicles: "good", business: "conditional", securities: "none", structure: "Земля — аренда. Авто свободно. СП с местным партнёром", overall: "limited" },
  { country: "Азербайджан", flag: "🇦🇿", residential: "none", commercial: "conditional", vehicles: "good", business: "conditional", securities: "none", structure: "Земля запрещена. RE — аренда 99 лет. Авто — ок", overall: "limited" },
  { country: "Кыргызстан", flag: "🇰🇬", residential: "conditional", commercial: "conditional", vehicles: "good", business: "conditional", securities: "none", structure: "ОсОО (SPV). Земля — только гражданам КР. Авто — свободно", overall: "limited" },
  { country: "Украина", flag: "🇺🇦", residential: "conditional", commercial: "good", vehicles: "good", business: "conditional", securities: "conditional", structure: "ТОВ (SPV). Земля — только юрлицам Украины. Военные риски", overall: "conditional" },
  { country: "Беларусь", flag: "🇧🇾", residential: "limited", commercial: "conditional", vehicles: "conditional", business: "conditional", securities: "none", structure: "ООО (SPV). Расчёты в BYN, ограничения для нерезидентов", overall: "limited" },
  { country: "Иордания", flag: "🇯🇴", residential: "conditional", commercial: "conditional", vehicles: "good", business: "conditional", securities: "none", structure: "LLC с местным партнёром. Земля — ограничения для иностранцев", overall: "limited" },
  { country: "Кувейт", flag: "🇰🇼", residential: "none", commercial: "conditional", vehicles: "conditional", business: "conditional", securities: "none", structure: "WLL с кувейтским партнёром 51%. Недвижимость — только GCC", overall: "limited" },
  { country: "Египет", flag: "🇪🇬", residential: "conditional", commercial: "conditional", vehicles: "good", business: "conditional", securities: "none", structure: "LLC (SPV). Земля — ограничения, курсовой риск EGP", overall: "limited" },
];

export interface FundStep {
  step: string;
  title: string;
  place: string;
  instrument: string;
  description: string;
}

export const fundSteps: FundStep[] = [
  { step: "Шаг 1", title: "Регистрация фонда", place: "ОАЭ (DIFC), Каймановы о-ва или Кипр", instrument: "Exempted LP (Каймановые) или PIF (ОАЭ/Мальта)", description: "Привлечение LP-инвесторов. Вы — General Partner (GP), управляете фондом." },
  { step: "Шаг 2", title: "Создание SPV в стране покупки", place: "Испания, Португалия, Грузия, ОАЭ и т.д.", instrument: "SL / LLC / DOO / GmbH", description: "100% дочка фонда. Покупает актив на балансе SPV для юр. чистоты и защиты." },
  { step: "Шаг 3", title: "Покупка актива через SPV", place: "Аукционы: BOE, e-leilões, Pickles, Copart и т.д.", instrument: "Дистрессовый актив со скидкой 20–70%", description: "Деньги фонда → SPV → покупка лота. Юридически чистая цепочка." },
  { step: "Шаг 4", title: "Улучшение / флипп", place: "Ремонт, сервис, восстановление, продажа", instrument: "6–18 месяцев удержания", description: "Ремонт RE, восстановление авто, реструктуризация долгов — повышение стоимости." },
  { step: "Шаг 5", title: "Распределение прибыли", place: "SPV → Фонд → LP-инвесторы", instrument: "80% LP / 20% GP (Carried Interest)", description: "Налог на уровне SPV → прибыль фонда → распределение LP-инвесторам." },
];

export type Priority = "critical" | "high" | "medium" | "planned";

export interface LaunchTask {
  task: string;
  priority: Priority;
  horizon: string;
  cost: string;
  who: string;
  status: "not_started" | "in_progress" | "done";
}

export const launchTasks: LaunchTask[] = [
  { task: "Выбрать юрисдикцию фонда (ОАЭ vs Каймановые)", priority: "critical", horizon: "2025 Q3", cost: "$5K–$15K консульт.", who: "Юрист по фондовому праву", status: "not_started" },
  { task: "Зарегистрировать управляющую компанию (GP)", priority: "critical", horizon: "2025 Q4", cost: "$10K–$30K", who: "Адвокат + бухгалтер", status: "not_started" },
  { task: "Подготовить PPM (Private Placement Memorandum)", priority: "critical", horizon: "2025 Q4", cost: "$15K–$40K", who: "Юрист по ценным бумагам", status: "not_started" },
  { task: "Открыть банковский счёт фонда", priority: "critical", horizon: "2025 Q4", cost: "$2K–$5K", who: "Местный банк (ОАЭ/Кипр)", status: "not_started" },
  { task: "Выбрать первые 2–3 страны для покупок (пилот)", priority: "high", horizon: "2025 Q3", cost: "Исследование", who: "Вы + данная таблица", status: "not_started" },
  { task: "Изучить налогообложение SPV в Испании и Грузии", priority: "high", horizon: "2025 Q3", cost: "$2K–$5K", who: "Локальный налоговый советник", status: "not_started" },
  { task: "Найти первых LP-инвесторов ($50K–$500K тикет)", priority: "high", horizon: "2026 Q1", cost: "—", who: "Нетворкинг, pitch deck", status: "not_started" },
  { task: "Создать Pitch Deck для инвесторов", priority: "medium", horizon: "2025 Q4", cost: "$1K–$3K (дизайн)", who: "Вы + ИИ + дизайнер", status: "not_started" },
  { task: "Пройти IELTS 6.0+ (обязательно для Австралии)", priority: "medium", horizon: "2025 Q3", cost: "$300", who: "Самостоятельно", status: "in_progress" },
  { task: "Переезд и получение резидентства (ОАЭ или AU)", priority: "medium", horizon: "2026 Q1", cost: "$5K–$15K", who: "Визовый агент", status: "not_started" },
  { task: "Совершить первую пилотную сделку (авто/долг)", priority: "medium", horizon: "2026 Q2", cost: "$5K–$20K", who: "Локальный юрист", status: "not_started" },
  { task: "Построить команду: оценщик + юрист + брокер", priority: "planned", horizon: "2026 Q2", cost: "$2K–$5K/мес", who: "Фрилансеры поначалу", status: "not_started" },
];

/** Идеи пользователя (из листа "Мои мысли") */
export interface Idea {
  category: string;
  text: string;
}

export const ideas: { workflow: Idea[]; assets: Idea[]; marketing: Idea[]; finance: Idea[]; automation: Idea[] } = {
  workflow: [
    { category: "Поиск", text: "Бот находит актив на аукционах и платформах" },
    { category: "Анализ", text: "Анализирует актив командой ботов (рынок, цена, риски)" },
    { category: "Расчёт", text: "Рассчитывает стоимость продажи и потенциал ROI" },
    { category: "Контент", text: "Создаёт контент на разных языках под разные профили" },
    { category: "Публикация", text: "Публикует креативы в социальных сетях" },
    { category: "Лиды", text: "Собирает статистику, отзывы, заявки от потенциальных покупателей" },
    { category: "Алгоритм", text: "Анализирует как всё сделать и выстраивает алгоритм сделки" },
    { category: "Готовые агенты", text: "Иметь заранее подготовленных агентов во всех целевых странах — чтобы при появлении интересного актива выкупить его за часы, а не недели" },
    { category: "Быстрый выкуп", text: "Агент с депонированным депозитом торгуется и закрывает сделку без ожидания онбординга" },
    { category: "Продажа", text: "Начинает продавать актив заранее — до завершения флиппа" },
  ],
  assets: [
    { category: "Классы", text: "Перепродавать: самолёты, вертолёты, корабли" },
    { category: "Недвижимость", text: "Коммерческая недвижимость, жилая недвижимость" },
    { category: "Транспорт", text: "Авто, грузовики, спецтехника" },
    { category: "Активы", text: "Дебиторская задолженность, бизнесы, ценные бумаги" },
  ],
  marketing: [
    { category: "Форматы", text: "Видео, слайд-шоу, креативы под разные площадки" },
    { category: "Площадки", text: "Instagram, Facebook, ВКонтакте, YouTube Shorts, Pinterest" },
    { category: "Стратегия", text: "Подавать креативно, чтобы запомнилось и репостили" },
    { category: "Масштаб", text: "Использовать фермы соцсетей для ускорения охвата" },
    { category: "Локализация", text: "Боты под каждую страну/язык: Испания, Франция и др." },
  ],
  finance: [
    { category: "Кредитование", text: "Брать кредиты под залог активов под эту тему" },
    { category: "Дешёвые", text: "Дешёвые кредиты на компании (SPV)" },
    { category: "Цель", text: "Цель — добыть фонды для покупки активов и перепродажи" },
    { category: "Outreach", text: "При найденных активах писать email продавцам и дистрессовым собственникам" },
  ],
  automation: [
    { category: "AI-генерация", text: "GPT/Claude генерируют описания, заголовки, CTA под каждый актив" },
    { category: "Видео-автоматизация", text: "FFmpeg + AI озвучка → авто-сборка видео из фото актива для Shorts/Reels" },
    { category: "Шаблоны", text: "Библиотека шаблонов: фото → карусель, видео → Shorts, текст → пост" },
    { category: "Планировщик", text: "Auto-posting по расписанию: 3-5 постов/день на каждый профиль" },
    { category: "A/B-тесты", text: "Авто-тест заголовков и обложек, выбор лучшего по CTR" },
    { category: "Хэштеги", text: "AI подбирает хэштеги и тренды под каждую страну/язык" },
    { category: "Перевод", text: "Авто-перевод контента на 10+ языков с локализацией сленга" },
    { category: "Аналитика", text: "Сбор метрик: охват, CTR, заявки — авто-оптимизация под топ-каналы" },
    { category: "Чат-боты", text: "Боты-responders в DM: квалификация лида → передача в CRM" },
    { category: "Репутация", text: "Мониторинг отзывов и комментариев, авто-ответы на типовые" },
  ],
};

/** Уникальные страны, покрытые платформами (без пояснений в скобках) */
const platformCountries = new Set(
  platforms.map((p) => p.country.replace(/\s*\(.*\)$/, ""))
);

export const stats = {
  platforms: platforms.length,
  countries: platformCountries.size,
  /** Стран в таблице рейтинга (включая эталон РФ) */
  ratedCountries: countryRatings.length,
  jurisdictions: jurisdictions.length,
  roadmapPhases: roadmap.length,
  launchTasks: launchTasks.length,
  fundSteps: fundSteps.length,
  topRoi: "30–70%",
  totalLots: "200 000+",
  minEntry: "$5K",
  targetIrr: "20–35%",
};
