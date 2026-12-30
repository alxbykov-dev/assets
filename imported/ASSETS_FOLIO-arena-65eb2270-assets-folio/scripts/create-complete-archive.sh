#!/bin/bash
# Создаёт единый архив со ВСЕМ содержимым проекта (ZIP формат):
# - Исходники сайта (src, prisma, configs)
# - Резервные копии (download/backups)
# - Скрипты (scripts)
# - Чат-история (CHAT_HISTORY.md)
# - README с описанием содержимого
#
# Имя файла: assets_v{VERSION}_{DATE}_{TIME}_complete.zip (например assets_v2.40_2026-12-11_18-55_complete.zip)
#
# Этот скрипт автоматически вызывается из backup.sh.

set -euo pipefail

PROJECT_ROOT="${PROJECT_ROOT:-$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)}"
OUTPUT_DIR="$PROJECT_ROOT/download"
VERSION_FILE="$PROJECT_ROOT/src/lib/version.ts"

mkdir -p "$OUTPUT_DIR"

# Извлекаем версию и дату
VERSION=$(grep -oP 'version:\s*"\K[^"]+' "$VERSION_FILE" | head -1 || echo "unknown")
UPDATED=$(grep -oP 'updatedAt:\s*"\K[^"]+' "$VERSION_FILE" | head -1 || echo "unknown")
DATE_FOR_FILE=$(echo "$UPDATED" | tr ' :' '__' | tr -s '_')

V_PREFIX=""
if [[ "$VERSION" != v* ]]; then
  V_PREFIX="v"
fi

# Удаляем старые архивы
rm -f "$OUTPUT_DIR"/assets_*_complete.zip 2>/dev/null || true

FILENAME="assets_${V_PREFIX}${VERSION}_${DATE_FOR_FILE}_complete.zip"
FILEPATH="$OUTPUT_DIR/$FILENAME"

# Создаём README
README_PATH="$OUTPUT_DIR/_ARCHIVE_README.md"
cat > "$README_PATH" << EOF
# assets.alxbykov.ru — Complete Archive

**Версия:** ${VERSION}
**Дата:** ${UPDATED}

## Содержимое архива

### 1. Исходники (/src)
- Next.js 16 + TypeScript + Tailwind CSS 4 + shadcn/ui
- 5 секций: Hero, Roadmap, Platforms, Ratings, Offshore
- PWA, SEO (canonical, JSON-LD, sitemap, robots.txt, og-image)
- 105 платформ, 62 страны, 13 юр.лиц, 7 юрисдикций

### 2. Резервные копии (/download/backups)
Последние 3 версии .zip

### 3. Скрипты (/scripts)
- backup.sh — создание .zip резервных копий
- create-complete-archive.sh — этот скрипт
- generate-icons.py, generate-og-image.py

### 4. CHAT_HISTORY.md
История разработки и инструкции по деплою

## Запуск проекта

\`\`\`bash
bun install
bun run dev      # разработка
bun run build    # продакшн
bun run start    # запуск продакшн
\`\`\`

## Деплой на VPS

1. Установить Node.js 20+ и bun
2. bun install
3. bun run build
4. bun run start (порт 3000)
5. Nginx reverse-proxy на порт 3000
6. SSL через certbot

Текущая версия: ${VERSION}
EOF

# Создаём CHAT_HISTORY.md
CHAT_PATH="$OUTPUT_DIR/_CHAT_HISTORY.md"
cat > "$CHAT_PATH" << 'EOF'
# История разработки assets.alxbykov.ru

## v2.1.0 — Текущая версия
- Сайт: https://assets.alxbykov.ru
- Next.js 16 + TypeScript + Tailwind CSS 4 + shadcn/ui
- PWA (manifest.json, sw.js, иконки)
- SEO (canonical, JSON-LD, robots.txt, sitemap.xml, og-image.png)
- 5 секций: Hero, Roadmap, Platforms, Ratings, Offshore
- 105 платформ, 62 страны, 13 юр.лиц, 7 юрисдикций
- 4 визуальных стиля × 2 темы
- Кликабельные карточки: PlatformDialog, CountryDialog, JurisdictionDialog, LegalEntityDialog
- Подвал: дисклеймер, правовые ссылки, семейство проектов alxbykov.ru (16 сайтов)
- Версия в подвале — кликабельная ссылка на скачивание
- Архивы в .zip формате с префиксом assets-

## Деплой
1. bun install
2. bun run build
3. bun run start (порт 3000)
4. Nginx reverse-proxy → localhost:3000
5. SSL: certbot --nginx

## Структура
- /src/app — Next.js App Router
- /src/app/api/download — API скачивания файлов
- /src/components/sections — 5 секций + 4 диалога
- /src/components/theme — ThemeProvider + ThemeSwitcher
- /src/components/pwa — ServiceWorkerRegister
- /src/lib/fund-data.ts — все данные
- /src/lib/version.ts — версия
- /src/proxy.ts — заглушка (сайт открытый)
- /public — иконки, manifest, sw.js, robots.txt, sitemap.xml, og-image.png
EOF

# Создаём ZIP через staging директорию
STAGING_DIR=$(mktemp -d)
ARCHIVE_ROOT="$STAGING_DIR/assets-alxbykov-${VERSION}"
mkdir -p "$ARCHIVE_ROOT"

cd "$PROJECT_ROOT"
cp -r src prisma public scripts "$ARCHIVE_ROOT/" 2>/dev/null || true
cp package.json tsconfig.json next.config.ts tailwind.config.ts postcss.config.mjs components.json eslint.config.mjs Caddyfile .env.example "$ARCHIVE_ROOT/" 2>/dev/null || true
mkdir -p "$ARCHIVE_ROOT/download"
cp -r download/backups "$ARCHIVE_ROOT/download/" 2>/dev/null || true
cp "$README_PATH" "$CHAT_PATH" "$ARCHIVE_ROOT/" 2>/dev/null || true

cd "$STAGING_DIR"
zip -r -q "$FILEPATH" "assets-alxbykov-${VERSION}/" \
  -x '*/node_modules/*' '*/.next/*' '*/.zscripts/*' '*/dev.log' '*/server.log' \
     '*/db/custom.db' '*/db/custom.db-journal' '*/upload/*' '*/tool-results/*' \
     '*/.git/*' 2>/dev/null || true

rm -rf "$STAGING_DIR"
rm -f "$README_PATH" "$CHAT_PATH"

SIZE=$(du -h "$FILEPATH" | cut -f1)
echo "✓ Единый архив создан!"
echo "  Файл: $FILENAME"
echo "  Размер: $SIZE"
