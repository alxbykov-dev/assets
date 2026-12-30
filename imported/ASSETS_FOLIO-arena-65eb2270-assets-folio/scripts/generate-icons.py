"""Генерация PNG-иконок PWA из icon.svg."""
import cairosvg
import os

PUBLIC_DIR = "/home/z/my-project/public"
SVG_PATH = os.path.join(PUBLIC_DIR, "icon.svg")

# Размеры для генерации
SIZES = [
    (192, 192, "icon-192.png"),
    (512, 512, "icon-512.png"),
    (180, 180, "apple-touch-icon.png"),  # Apple
    (32, 32, "favicon-32.png"),
    (16, 16, "favicon-16.png"),
    (150, 150, "mstile-150.png"),  # Windows
]

print(f"Конвертация {SVG_PATH}...")

for w, h, name in SIZES:
    out_path = os.path.join(PUBLIC_DIR, name)
    cairosvg.svg2png(
        url=SVG_PATH,
        write_to=out_path,
        output_width=w,
        output_height=h,
    )
    size_kb = os.path.getsize(out_path) / 1024
    print(f"  ✓ {name} ({w}x{h}) — {size_kb:.1f} KB")

# Также генерируем favicon.ico (32x32 — достаточно для современных браузеров)
# Используем Pillow для создания .ico
from PIL import Image
img_32 = Image.open(os.path.join(PUBLIC_DIR, "favicon-32.png"))
img_16 = Image.open(os.path.join(PUBLIC_DIR, "favicon-16.png"))
ico_path = os.path.join(PUBLIC_DIR, "favicon.ico")
img_32.save(ico_path, format="ICO", sizes=[(16, 16), (32, 32), (48, 48)])
size_kb = os.path.getsize(ico_path) / 1024
print(f"  ✓ favicon.ico — {size_kb:.1f} KB")

print("\nВсе иконки сгенерированы в /public/")
