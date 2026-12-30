"""Добавляет shortName в каждую запись legalEntities."""
import re

FILE = "/home/z/my-project/src/lib/fund-data.ts"

# Соответствие id → короткое имя (читаемое, без сокращения США)
SHORT_NAMES = {
    "local-llc": "Местная LLC",
    "spv-subsidiary": "SPV",
    "panama": "Панама",
    "cayman": "Кайманы",
    "bvi": "BVI",
    "seychelles": "Сейшелы",
    "uae-freezone": "ОАЭ Free Zone",
    "cyprus": "Кипр",
    "delaware-llc": "США Delaware LLC",
    "hongkong": "Гонконг",
    "singapore": "Сингапур",
    "georgia-vzp": "Грузия VZP",
    "individual": "Физлицо",
}

with open(FILE, "r", encoding="utf-8") as f:
    content = f.read()

# Регекс: находим `id: "xxx",\n    name: "...",` и вставляем shortName после name
pattern = re.compile(
    r'(id:\s*"([^"]+)"\s*,\s*\n\s*name:\s*"[^"]+"\s*,\s*\n)(\s*flag:)',
    re.MULTILINE,
)

count = 0

def replace(match):
    global count
    prefix = match.group(1)
    entity_id = match.group(2)
    flag_indent = match.group(3)
    
    short = SHORT_NAMES.get(entity_id)
    if not short:
        return match.group(0)
    
    count += 1
    # Экранируем кавычки в shortName (на всякий случай)
    short_escaped = short.replace('"', '\\"')
    return f'{prefix}    shortName: "{short_escaped}",\n{flag_indent}'

new_content = pattern.sub(replace, content)

with open(FILE, "w", encoding="utf-8") as f:
    f.write(new_content)

print(f"Добавлено shortName в {count} записей legalEntities")
