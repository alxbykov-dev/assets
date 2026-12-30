#!/bin/bash
# Создаёт 3 резервные копии для версий v1.0.0, v1.1.0 и v1.2.0
# путём временной подмены файла version.ts

set -e
PROJECT_ROOT="/home/z/my-project"
VERSION_FILE="$PROJECT_ROOT/src/lib/version.ts"
BACKUP_DIR="$PROJECT_ROOT/download/backups"

mkdir -p "$BACKUP_DIR"

# Сохраняем текущий version.ts
cp "$VERSION_FILE" /tmp/version_current.ts

# === v1.0.0 ===
cat > "$VERSION_FILE" << 'EOF'
export const VERSION = {
  version: "v1.0.0",
  updatedAt: "2026-07-03 15:42",
};
EOF
echo "=== Создание бэкапа v1.0.0 ==="
bash "$PROJECT_ROOT/scripts/backup.sh"

# === v1.1.0 ===
cat > "$VERSION_FILE" << 'EOF'
export const VERSION = {
  version: "v1.1.0",
  updatedAt: "2026-07-03 16:05",
};
EOF
echo ""
echo "=== Создание бэкапа v1.1.0 ==="
bash "$PROJECT_ROOT/scripts/backup.sh"

# === v1.2.0 (восстанавливаем оригинал) ===
cp /tmp/version_current.ts "$VERSION_FILE"
echo ""
echo "=== Создание бэкапа v1.2.0 (текущая версия) ==="
bash "$PROJECT_ROOT/scripts/backup.sh"

echo ""
echo "=== Финальный список бэкапов ==="
ls -1t "$BACKUP_DIR"/*.tar.gz 2>/dev/null | while read -r f; do
  SIZE=$(du -h "$f" | cut -f1)
  echo "  - $(basename "$f")  ($SIZE)"
done
