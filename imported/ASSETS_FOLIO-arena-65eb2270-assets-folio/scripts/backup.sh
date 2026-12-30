#!/bin/bash
# Backup script — резервная копия исходников сайта в /backups репозитория.
#
# Правило (см. docs/VERSIONING.md): при ЛЮБОМ изменении сайта —
#   1) поднять номер версии в src/lib/version.ts (+ запись в changelog и истории),
#   2) запустить этот скрипт: создастся backups/assets_v{VERSION}_{DATE}.zip,
#   3) закоммитить zip вместе с изменениями и запушить на GitHub.
#
# Имя файла: assets_v{VERSION}_{updatedAt}.zip
#   (например assets_v2.44_2026-12-30_11-09.zip)
# Версия и дата берутся из src/lib/version.ts (VERSION.version / VERSION.updatedAt).
#
# В архив НЕ попадают: .git, node_modules, .next, сам каталог backups,
# .env (только .env.example), базы данных, логи и служебные каталоги.
# Секретов, IP-адресов и путей сервера в архиве быть не должно.

set -euo pipefail

PROJECT_ROOT="${PROJECT_ROOT:-$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)}"
BACKUP_DIR="$PROJECT_ROOT/backups"
VERSION_FILE="$PROJECT_ROOT/src/lib/version.ts"

mkdir -p "$BACKUP_DIR"

# Извлекаем версию и дату из version.ts
VERSION=$(grep -oP 'version:\s*"\K[^"]+' "$VERSION_FILE" | head -1 || echo "unknown")
UPDATED=$(grep -oP 'updatedAt:\s*"\K[^"]+' "$VERSION_FILE" | head -1 || echo "unknown")
DATE_FOR_FILE=$(echo "$UPDATED" | tr ' :' '__' | tr -s '_')

V_PREFIX=""
if [[ "$VERSION" != v* ]]; then
  V_PREFIX="v"
fi
FILENAME="assets_${V_PREFIX}${VERSION}_${DATE_FOR_FILE}.zip"
FILEPATH="$BACKUP_DIR/$FILENAME"

if [[ -e "$FILEPATH" ]]; then
  echo "Файл уже существует, перезаписываю: $FILENAME"
fi

# === СОЗДАЁМ АРХИВ (zip, если есть; иначе python3) ===
echo "Создание резервной копии $FILENAME ..."
if command -v zip >/dev/null 2>&1; then
  cd "$PROJECT_ROOT"
  rm -f "$FILEPATH"
  zip -r -q "$FILEPATH" \
    src prisma public scripts static-site docs \
    package.json package-lock.json tsconfig.json next.config.ts tailwind.config.ts postcss.config.mjs \
    components.json eslint.config.mjs Caddyfile .env.example AGENTS.md \
    README.md LICENSE \
    -x '*/node_modules/*' '*/.next/*' '*/.git/*' '*/backups/*' \
       '*/.env' '*/db/*' '*.db' '*.db-journal' '*/dev.log' '*/server.log' '*.tsbuildinfo' 2>/dev/null
else
  python3 - "$PROJECT_ROOT" "$FILEPATH" <<'PY'
import os, sys, zipfile
root, out = sys.argv[1], sys.argv[2]
INCLUDE_DIRS = ['src', 'prisma', 'public', 'scripts', 'static-site', 'docs']
INCLUDE_FILES = ['package.json', 'package-lock.json', 'tsconfig.json', 'next.config.ts',
                 'tailwind.config.ts', 'postcss.config.mjs', 'components.json',
                 'eslint.config.mjs', 'Caddyfile', '.env.example', 'AGENTS.md',
                 'README.md', 'LICENSE']
EXCLUDE_PARTS = {'.git', 'node_modules', '.next', 'backups', 'db', 'tool-results', 'upload', '.zscripts'}
def excluded(rel):
    parts = rel.split(os.sep)
    return (any(p in EXCLUDE_PARTS for p in parts) or rel == '.env'
            or rel.endswith(('.log', '.db', '.db-journal', '.tsbuildinfo')))
with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED) as z:
    for d in INCLUDE_DIRS:
        for dirpath, dirnames, filenames in os.walk(os.path.join(root, d)):
            dirnames[:] = [x for x in dirnames if x not in EXCLUDE_PARTS]
            for f in filenames:
                full = os.path.join(dirpath, f)
                rel = os.path.relpath(full, root)
                if not excluded(rel):
                    z.write(full, rel)
    for f in INCLUDE_FILES:
        full = os.path.join(root, f)
        if os.path.isfile(full) and not excluded(f):
            z.write(full, f)
PY
fi

# === РЕЗУЛЬТАТ ===
echo "✓ Backup создан: $FILENAME"
echo "  Путь: $FILEPATH"
echo "  Размер: $(du -h "$FILEPATH" | cut -f1)"
echo "  Версия: $VERSION (обновлено: $UPDATED)"
echo ""

# === РОТАЦИЯ: оставляем только 3 последние резервные копии в HEAD ===
# (старые версии остаются доступны в истории git)
echo "Ротация бэкапов (оставляем последние 3):"
mapfile -t ALL_BACKUPS < <(ls -1t "$BACKUP_DIR"/*.zip 2>/dev/null || true)
TOTAL=${#ALL_BACKUPS[@]}
KEEP=3

if (( TOTAL > KEEP )); then
  REMOVED=$(( TOTAL - KEEP ))
  echo "  Всего бэкапов: $TOTAL, удаляем $REMOVED старых:"
  for i in $(seq $KEEP $((TOTAL - 1))); do
    OLD_FILE="${ALL_BACKUPS[$i]}"
    rm -f "$OLD_FILE"
    echo "    - удалён: $(basename "$OLD_FILE")"
  done
else
  echo "  Всего бэкапов: $TOTAL (≤ $KEEP), удаление не требуется."
fi
echo ""
echo "Актуальные бэкапы:"
ls -1t "$BACKUP_DIR"/*.zip 2>/dev/null | head -10 | while read -r f; do
  SIZE=$(du -h "$f" | cut -f1)
  echo "  - $(basename "$f")  ($SIZE)"
done
