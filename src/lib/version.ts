/**
 * Версия сайта — единый источник истины.
 * Обновляется при каждом релизе.
 * Формат: semver (MAJOR.MINOR.PATCH).
 *
 * Используется:
 * - В Navbar возле логотипа (только версия, без даты)
 * - В Footer внизу страницы (версия + дата обновления)
 * - В имени файла резервной копии (см. scripts/backup.sh)
 */

export interface VersionInfo {
  /** Semver версия, например "v1.0.0" */
  version: string;
  /** Дата последнего обновления в формате "YYYY-MM-DD HH:MM" (локальное время) */
  updatedAt: string;
  /** Краткое описание изменений */
  changelog: string[];
}

export const VERSION: VersionInfo = {
  version: "v2.44",
  updatedAt: "2026-12-30 11:09",
  changelog: [
    "Подготовка публичного репозитория: убраны захардкоженные дефолты администратора и dev-секрет NextAuth (секреты теперь только из env, fail-closed)",
    "Из публичной копии удалены ID аналитики и инфраструктурные данные (IP и пути сервера); добавлен усиленный .gitignore (.env, *.db, логи)",
    "Добавлены лицензия MIT, README портфолио (alxbykov-dev, alxbykov.ru, alxbykov.com) и отчёт проверки данных в docs/REVIEW-v2.43.md",
    "Введено правило версионирования: при любом изменении сайта — новый номер версии здесь, запись в истории и резервная копия в /backups (scripts/backup.sh)",
  ],};

/** Базовое имя версии для сайта и резервных копий: assets_v2.44 */
export const VERSION_SLUG = `assets_${VERSION.version}`;

/** Список всех версий для истории */
export const VERSION_HISTORY: VersionInfo[] = [
  {
    version: "v1.0.0",
    updatedAt: "2026-07-03 15:42",
    changelog: [
      "Начальная версия сайта",
      "6 секций: Hero, Roadmap, Platforms, Ratings, Offshore, Ideas",
      "46 аукционных платформ, 26 стран, 7 юрисдикций",
    ],
  },
  {
    version: "v1.1.0",
    updatedAt: "2026-07-03 16:05",
    changelog: [
      "4 визуальных стиля (Gold, Royal, Sunset, Matrix)",
      "Переключатель светлая/тёмная тема",
    ],
  },
  {
    version: "v1.2.0",
    updatedAt: "2026-07-02 21:03",
    changelog: [
      "40+ новых платформ: Латинская Америка, Ближний Восток, Азия, Южная Азия",
      "Требования для участия в торгах",
    ],
  },
  {
    version: "v1.3.0",
    updatedAt: "2026-07-02 21:15",
    changelog: [
      "Модуль «13 типов юр.лиц» и «6 типов агентов»",
      "Карточки платформ кликабельны",
    ],
  },
  {
    version: "v1.3.2",
    updatedAt: "2026-07-02 21:33",
    changelog: [
      "Все юр.лица в карточках без сокращения",
      "Исправлен overflow в блоке метрик",
    ],
  },
  {
    version: "v1.4.0",
    updatedAt: "2026-07-02 21:52",
    changelog: [
      "Карточки юр.лиц кликабельны — LegalEntityDialog",
      "Единый архив со всем содержимым",
    ],
  },
  {
    version: "v1.4.2",
    updatedAt: "2026-07-03 03:10",
    changelog: [
      "В рейтинг добавлены Гонконг и Китай (28 стран)",
    ],
  },
  {
    version: "v1.5.0",
    updatedAt: "2026-07-03 03:23",
    changelog: [
      "Страны в рейтинге кликабельны — CountryDialog",
    ],
  },
  {
    version: "v1.6.0",
    updatedAt: "2026-07-03 03:41",
    changelog: [
      "Юрисдикции кликабельны — JurisdictionDialog",
      "Связь юрисдикций с 13 типами юр.лиц",
    ],
  },
  {
    version: "v1.7.0",
    updatedAt: "2026-07-03 05:20",
    changelog: [
      "Авторизация через NextAuth.js (позже отключена в v1.8.1)",
    ],
  },
  {
    version: "v1.8.0",
    updatedAt: "2026-07-03 08:09",
    changelog: [
      "PWA — можно установить как приложение",
      "manifest.json, иконки, Service Worker",
    ],
  },
  {
    version: "v1.8.1",
    updatedAt: "2026-07-10 18:47",
    changelog: [
      "Авторизация отключена — сайт открытый",
    ],
  },
  {
    version: "v1.9.0",
    updatedAt: "2026-07-10 19:22",
    changelog: [
      "SEO-оптимизация: canonical, JSON-LD, robots.txt, sitemap.xml, og-image.png",
      "Домен изменён на https://assets.alxbykov.ru",
    ],
  },
  {
    version: "v1.9.1",
    updatedAt: "2026-07-10 19:49",
    changelog: [
      "Все архивы переведены на .zip формат",
    ],
  },
  {
    version: "v1.9.2",
    updatedAt: "2026-07-10 19:57",
    changelog: [
      "Убрана секция «Идеи и концепции»",
      "Добавлен блок «Семейство проектов alxbykov.ru» в подвал",
    ],
  },
  {
    version: "v1.9.3",
    updatedAt: "2026-07-10 20:04",
    changelog: [
      "Таблица рейтинга 28 стран — без горизонтальной прокрутки",
    ],
  },
  {
    version: "v1.9.4",
    updatedAt: "2026-07-10 20:23",
    changelog: [
      "Номер версии в подвале — кликабельная ссылка на скачивание",
    ],
  },
  {
    version: "v1.9.5",
    updatedAt: "2026-07-10 20:26",
    changelog: [
      "Убран блок SEO-ссылок из подвала",
      "Убрана секция «Единый архив» со страницы",
    ],
  },
  {
    version: "v1.9.7",
    updatedAt: "2026-07-10 21:39",
    changelog: [
      "Подвал синхронизирован с msktoshz.alxbykov.ru: дисклеймер, правовые ссылки",
    ],
  },
  {
    version: "v1.9.8",
    updatedAt: "2026-07-10 22:06",
    changelog: [
      "Убран блок «Ключевые метрики» из подвала",
    ],
  },
  {
    version: "v1.9.9",
    updatedAt: "2026-07-11 17:08",
    changelog: [
      "«Distressed Assets» → «Продажа Активов» в подвале",
    ],
  },
  {
    version: "v2.0.0",
    updatedAt: "2026-07-11 17:14",
    changelog: [
      "Резервная копия включает чат-историю и скрипты",
    ],
  },
  {
    version: "v2.1.0",
    updatedAt: "2026-07-12 18:30",
    changelog: [
      "SEO: metadataBase, JSON-LD, canonical, og:image 1200×630",
    ],
  },
  {
    version: "v2.1.1",
    updatedAt: "2026-07-12 20:03",
    changelog: [
      "Удалён middleware.ts, create-complete-archive.sh → .zip + assets-",
    ],
  },
  {
    version: "v2.1.2",
    updatedAt: "2026-07-12 20:09",
    changelog: [
      "Build проходит успешно, старые бэкапы очищены",
    ],
  },
  {
    version: "v2.2.0",
    updatedAt: "2026-07-13 10:22",
    changelog: [
      "Добавлен Google Analytics",
    ],
  },
  {
    version: "v2.2.1",
    updatedAt: "2026-07-13 10:26",
    changelog: [
      "Добавлена Яндекс.Метрика",
    ],
  },
  {
    version: "v2.2.2",
    updatedAt: "2026-07-13 10:35",
    changelog: [
      "Исправлен build: style строка → объект",
    ],
  },
  {
    version: "v2.43",
    updatedAt: "2026-12-04 00:00",
    changelog: [
      "Добавлены 9 площадок и 7 стран: Хорватия, Словения, Греция, Венгрия, Чехия, Новая Зеландия и Кения; добавлены IRS и GSA в США",
      "Уточнены налоговые режимы Кипра, ОАЭ и Грузии; исправлена ошибка типа юридического лица",
      "Дата актуализации стратегии обновлена: апрель 2026 → декабрь 2026 (шапка, футер каталога, диалоги платформ, стран, оффшоров и юрлиц)",
      "Полный отчёт проверки: docs/REVIEW-v2.43.md",
    ],
  },
  VERSION,
];
