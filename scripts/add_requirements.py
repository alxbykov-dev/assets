"""Добавляет auctionType и requirements к существующим платформам, у которых их нет."""
import re
import os

FILE = "/home/z/my-project/src/lib/fund-data.ts"

with open(FILE, "r", encoding="utf-8") as f:
    content = f.read()

# Дефолтные требования по региону
defaults_by_region = {
    "Americas": ("Смешанный", "Регистрация, депозит 5–20%, ID/SSN"),
    "Океания": ("Коммерческий", "Регистрация, депозит 10%, FIRB для иностранцев (AU)"),
    "Европа ЕС": ("Смешанный", "Регистрация, депозит 10–20%, EU ID или местный партнёр"),
    "Европа не-ЕС": ("Смешанный", "Регистрация, депозит 10–20%, местный ID"),
    "СНГ / бывший СССР": ("Смешанный", "Регистрация, депозит 10–20%, местный ID/резидент"),
    "Эталон": ("Коммерческий", "Только для граждан РФ, депозит 10–20%"),
}

# Регекс: ищем `nonResident: "..." },` или `nonResident: "..." }` в конце строки
# В строках платформ: `nonResident: "✓ Да" },\n` или для эталона `nonResident: "...",\n`
pattern = re.compile(
    r'(nonResident:\s*"[^"]*"\s*)\}(,?\s*\n)',
    re.MULTILINE,
)

count = 0

def replace(match):
    global count
    prefix = match.group(1)
    suffix = match.group(2)
    
    # Получим контекст для определения региона — нужно посмотреть назад
    # Найдём region в текущей строке
    start = match.start()
    # Найдём начало текущей строки (от \n перед ней)
    line_start = content.rfind('\n', 0, start) + 1
    line = content[line_start:match.end()]
    
    region_match = re.search(r'region:\s*"([^"]+)"', line)
    if not region_match:
        return match.group(0)
    region = region_match.group(1)
    defaults = defaults_by_region.get(region, ("Смешанный", "Регистрация, депозит 10–20%"))
    
    # Если уже есть auctionType — пропускаем
    if "auctionType:" in line:
        return match.group(0)
    
    count += 1
    return f'{prefix}, auctionType: "{defaults[0]}", requirements: "{defaults[1]}" }}{suffix}'

new_content = pattern.sub(replace, content)

with open(FILE, "w", encoding="utf-8") as f:
    f.write(new_content)

print(f"Обновлено платформ: {count}")
