# ASSETS_FOLIO — DAF International

**Международный фонд дистрессовых активов**: каталог аукционных платформ мира, рейтинг стран, оффшорная структура фонда и стратегия развития 2025–2028+.

🌐 Живой сайт: **[assets.alxbykov.ru](https://assets.alxbykov.ru)**
👤 Портфолио автора: **[alxbykov.ru](https://alxbykov.ru)** · **[alxbykov.com](https://alxbykov.com)**
🐙 GitHub: **[github.com/alxbykov-dev](https://github.com/alxbykov-dev)**

---

## О проекте

Инвестиционный лендинг-каталог фонда дистрессовых активов:

- **114 аукционных площадок** из **69 стран и территорий** — государственные и коммерческие торги: авто, недвижимость, спецтехника, авиа и бизнесы;
- **рейтинг 35 стран** по условиям покупки нерезидентами, налогам и процедурам;
- структура фонда: SPV, юрисдикции, агенты и дорожная карта на 4 фазы — от пилотных сделок $5K до мультистранового масштабирования $1M+.

Проверка данных по первоисточникам — см. [docs/REVIEW-v2.43.md](docs/REVIEW-v2.43.md).

## Технологии

- **Next.js 16** (App Router) + TypeScript + **Tailwind CSS 4** + shadcn/ui
- **PWA**: manifest, service worker, иконки
- **SEO**: canonical, Open Graph, JSON-LD, sitemap.xml, robots.txt
- **NextAuth** (Credentials): вход администратора по env-переменным
- **Prisma** + SQLite (схема в `prisma/schema.prisma`)

## Структура репозитория

| Путь | Что это |
| --- | --- |
| `src/` | Исходники Next.js-сайта: страницы, компоненты секций, каталог данных (`src/lib/fund-data.ts`), история версий (`src/lib/version.ts`) |
| `public/` | Статика: иконки, manifest, robots.txt, sitemap.xml, og-image |
| `prisma/` | Схема базы данных (Prisma + SQLite) |
| `scripts/` | Утилиты: генерация иконок и og-image, резервные копии, наполнение каталога |
| `static-site/` | Статическая версия сайта (один HTML + CSS + JS, без сборки) — v2.41, замороженный снимок |
| `docs/` | Отчёт проверки данных v2.43, правила версионирования (`docs/VERSIONING.md`) |
| `backups/` | Резервные копии исходников: `assets_v<версия>_<дата>.zip` + `BACKUP_INFO.txt` |

## Локальный запуск

```bash
cp .env.example .env   # заполните секреты своими значениями
bun install            # или: npm install
bun run dev            # разработка, порт 3000
```

Продакшн-сборка:

```bash
bun run build
bun run start          # standalone-сервер из .next/standalone
```

> ⚠️ Авторизация не имеет встроенных значений по умолчанию: `ADMIN_EMAIL`, `ADMIN_PASSWORD` и `NEXTAUTH_SECRET` **обязательно** задаются в `.env`. Без них вход администратора не работает (fail-closed).

### Переменные окружения

```env
DATABASE_URL=file:./dev.db
NEXTAUTH_URL=https://assets.alxbykov.ru
NEXTAUTH_SECRET=<случайная строка: openssl rand -base64 32>
ADMIN_EMAIL=<email администратора>
ADMIN_PASSWORD=<надёжный пароль>
```

## Деплой (VPS)

1. `bun install && bun run build`
2. `bun run start` (standalone, порт задаётся env)
3. Reverse-proxy (nginx/Caddy) → локальный порт приложения
4. SSL — certbot / встроенный TLS прокси-сервера

## Версия

Сайт: **v2.44** (2026-12-30) — подготовка публичного репозитория: чистка секретов и инфраструктурных данных, лицензия MIT, правило версионирования и бэкапов. Данные каталога сверены в v2.43 — см. [docs/REVIEW-v2.43.md](docs/REVIEW-v2.43.md). Полная история изменений — в `src/lib/version.ts`.

Резервная копия версии: [`backups/assets_v2.44_2026-12-30_11_09.zip`](backups/assets_v2.44_2026-12-30_11_09.zip)

### Версионирование и бэкапы

**При любом изменении сайта:** поднять версию в `src/lib/version.ts` (+ `package.json`), запустить `bash scripts/backup.sh` и закоммитить копию из `/backups` на GitHub. Подробный регламент — [docs/VERSIONING.md](docs/VERSIONING.md).

---

## Автор

**Александр** — веб-разработка: аналитические сайты, дашборды и автоматизация для бизнеса.

- Портфолио: [alxbykov.ru](https://alxbykov.ru) · [alxbykov.com](https://alxbykov.com)
- GitHub: [github.com/alxbykov-dev](https://github.com/alxbykov-dev)
- Проект в семействе сайтов alxbykov.ru: `assets.alxbykov.ru` — «Продажа активов · фонд»

## Лицензия

Код распространяется по лицензии [MIT](LICENSE) — использование, копирование и модификация разрешены с указанием копирайта. Данные каталога (платформы, юрисдикции, рейтинги) носят информационный характер и не являются финансовой или юридической рекомендацией.

© 2025–2026 DAF International · assets.alxbykov.ru
