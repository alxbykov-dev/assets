[Русский](README.md) | [English](README.en.md)

# DAF International — Фонд дистрессовых активов (`ASSETS_FOLIO` v2.44)

[![Verify](https://github.com/alxbykov-dev/assets/actions/workflows/verify.yml/badge.svg)](https://github.com/alxbykov-dev/assets/actions/workflows/verify.yml)
[![Deploy GitHub Pages](https://github.com/alxbykov-dev/assets/actions/workflows/pages.yml/badge.svg)](https://github.com/alxbykov-dev/assets/actions/workflows/pages.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Интерактивная аналитическая платформа и база данных международного фонда дистрессовых активов **DAF International** — часть портфолио **[alxbykov.ru](https://alxbykov.ru)**.

- **GitHub Pages демо:** https://alxbykov-dev.github.io/assets/
- **Основной сайт:** https://assets.alxbykov.ru

---

## Скриншоты

### Главный экран и метрики фонда
![Главный экран DAF International](screenshots/hero.png)

### Каталог аукционных площадок (114 площадок, 69 стран)
![Каталог площадок](screenshots/platforms.png)

### Рейтинг стран по доходности и доступности (35 стран)
![Рейтинг стран](screenshots/ratings.png)

### Дорожная карта запуска (4 фазы)
![Дорожная карта](screenshots/roadmap.png)

### Юрисдикции и правовые структуры (7 юрисдикций, 13 форм компаний)
![Юрисдикции и правовые структуры](screenshots/offshore.png)

### Подвал и семейство проектов alxbykov.ru
![Футер и проекты alxbykov.ru](screenshots/footer.png)

---

## Основные возможности

| Раздел | Содержание |
| --- | --- |
| **Каталог площадок** | **114** аукционных площадок из **69** стран и территорий с фильтрацией по региону, категории активов и поиском |
| **Рейтинг стран** | **35** стран (включая эталон РФ) с показателями доходности (ROI), дисконта, ликвидности и доступа для нерезидентов |
| **Дорожная карта** | **4 фазы** запуска фонда и пошаговые задачи операционного развёртывания |
| **Юрисдикции и структуры** | **7** ключевых юрисдикций (ОАЭ, Кипр, Грузия, Гонконг, Сингапур и др.) и **13** организационно-правовых форм |
| **Экономика и стратегия** | Целевой IRR 20–35%, вход от $5K, 200 000+ лотов, сравнительная аналитика |
| **PWA и SEO** | Web App Manifest, OpenGraph/Twitter метатеги, адаптивная тёмная тема |

---

## Технологический стек

- **Фреймворк:** Next.js 16.5 (App Router, `output: "standalone"`)
- **Язык:** TypeScript 5
- **Стили и UI:** Tailwind CSS 4, shadcn/ui, Lucide React, Framer Motion
- **Аутентификация и БД:** NextAuth (fail-closed), Prisma + SQLite
- **Деплой:** Production standalone server / статическое демо на GitHub Pages (`pages-site/`)

---

## Быстрый старт

```bash
# Установка зависимостей
npm ci

# Режим разработки (http://localhost:3000)
npm run dev

# Проверка типов и production-сборка
npx tsc --noEmit
npm run build
```

Для запуска собранного standalone-сервера:

```bash
NODE_ENV=production PORT=3000 HOSTNAME=0.0.0.0 node .next/standalone/server.js
```

---

## Структура проекта

```text
assets/
├── src/
│   ├── app/                  # Next.js App Router, layout, API-маршруты
│   ├── components/           # Секции лендинга и UI-компоненты (shadcn/ui)
│   ├── hooks/                # Пользовательские React-хуки
│   └── lib/                  # Данные фонда (fund-data.ts), версия (version.ts)
├── public/                   # Иконки PWA, manifest.json, robots.txt
├── pages-site/               # Статический снимок для GitHub Pages (/assets/)
├── screenshots/              # Скриншоты актуальной версии v2.44
├── docs/                     # Версионирование и ревью данных
├── .github/workflows/        # CI (verify.yml) и деплой Pages (pages.yml)
├── README.md                 # Документация (RU)
├── README.en.md              # Документация (EN)
└── LICENSE                   # Лицензия MIT
```

---

## Документация

- [docs/VERSIONING.md](docs/VERSIONING.md) — правила версионирования и резервного копирования
- [docs/REVIEW-v2.43.md](docs/REVIEW-v2.43.md) — результаты проверки первоисточников и справочных данных

> **Примечание:** данные по юрисдикциям, налогам, комиссиям и условиям торгов носят справочно-аналитический характер и требуют независимой проверки перед принятием инвестиционных решений.

---

## Автор

**Александр Быков** — [@alxbykov-dev](https://github.com/alxbykov-dev)

- Портфолио: [alxbykov.ru](https://alxbykov.ru) · [alxbykov.com](https://alxbykov.com)
- Другие публичные проекты: [ACADEM_SQL](https://github.com/alxbykov-dev/ACADEM_SQL)

---

## Лицензия

Проект распространяется под лицензией [MIT](LICENSE).
