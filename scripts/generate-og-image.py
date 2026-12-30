"""Создание og-image.png 1200x630 для соцсетей."""
import cairosvg
import os

PUBLIC_DIR = "/home/z/my-project/public"

# SVG для og-image (1200x630 — стандартный размер для Open Graph)
og_svg = """<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1a1d2e"/>
      <stop offset="50%" stop-color="#15182a"/>
      <stop offset="100%" stop-color="#0f1119"/>
    </linearGradient>
    <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#e0b85e"/>
      <stop offset="50%" stop-color="#c9a45c"/>
      <stop offset="100%" stop-color="#a8893e"/>
    </linearGradient>
    <linearGradient id="emerald" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#4dbf8a"/>
      <stop offset="100%" stop-color="#3d9970"/>
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#c9a45c" stop-opacity="0.15"/>
      <stop offset="100%" stop-color="#c9a45c" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <!-- Background -->
  <rect width="1200" height="630" fill="url(#bg)"/>

  <!-- Decorative grid pattern -->
  <g opacity="0.05">
    <line x1="0" y1="100" x2="1200" y2="100" stroke="#c9a45c" stroke-width="1"/>
    <line x1="0" y1="200" x2="1200" y2="200" stroke="#c9a45c" stroke-width="1"/>
    <line x1="0" y1="300" x2="1200" y2="300" stroke="#c9a45c" stroke-width="1"/>
    <line x1="0" y1="400" x2="1200" y2="400" stroke="#c9a45c" stroke-width="1"/>
    <line x1="0" y1="500" x2="1200" y2="500" stroke="#c9a45c" stroke-width="1"/>
    <line x1="200" y1="0" x2="200" y2="630" stroke="#c9a45c" stroke-width="1"/>
    <line x1="400" y1="0" x2="400" y2="630" stroke="#c9a45c" stroke-width="1"/>
    <line x1="600" y1="0" x2="600" y2="630" stroke="#c9a45c" stroke-width="1"/>
    <line x1="800" y1="0" x2="800" y2="630" stroke="#c9a45c" stroke-width="1"/>
    <line x1="1000" y1="0" x2="1000" y2="630" stroke="#c9a45c" stroke-width="1"/>
  </g>

  <!-- Glow behind icon -->
  <circle cx="180" cy="180" r="200" fill="url(#glow)"/>

  <!-- Logo icon (chart going up) -->
  <g transform="translate(80, 100)">
    <rect x="0" y="0" width="160" height="160" rx="32" fill="#1a1d2e" stroke="#c9a45c" stroke-width="2" opacity="0.9"/>
    <polyline points="30,120 60,100 90,80 120,50 140,30"
      fill="none" stroke="url(#gold)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <polyline points="130,30 140,30 135,42"
      fill="none" stroke="url(#gold)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="30" y="130" width="14" height="20" rx="2" fill="url(#emerald)" opacity="0.9"/>
    <rect x="52" y="125" width="14" height="25" rx="2" fill="url(#emerald)" opacity="0.85"/>
    <rect x="74" y="118" width="14" height="32" rx="2" fill="url(#emerald)" opacity="0.8"/>
  </g>

  <!-- Title -->
  <text x="280" y="160" font-family="Arial, sans-serif" font-size="42" font-weight="bold" fill="#c9a45c">
    DAF International
  </text>
  <text x="280" y="210" font-family="Arial, sans-serif" font-size="28" fill="#8a8f9a">
    Distressed Assets Fund
  </text>

  <!-- Main headline -->
  <text x="80" y="350" font-family="Arial, sans-serif" font-size="56" font-weight="bold" fill="#ffffff">
    Международный фонд
  </text>
  <text x="80" y="420" font-family="Arial, sans-serif" font-size="56" font-weight="bold" fill="url(#gold)">
    дистрессовых активов
  </text>

  <!-- Subtitle with metrics -->
  <text x="80" y="480" font-family="Arial, sans-serif" font-size="24" fill="#8a8f9a">
    86 аукционов · 28 стран · 13 юр.лиц · 4 фазы развития
  </text>

  <!-- Domain -->
  <text x="80" y="560" font-family="Arial, sans-serif" font-size="22" fill="#4dbf8a" font-weight="600">
    assets.alxbykov.ru
  </text>

  <!-- Right side decorative chart -->
  <g transform="translate(950, 380)" opacity="0.8">
    <rect x="0" y="40" width="30" height="60" rx="4" fill="url(#emerald)" opacity="0.4"/>
    <rect x="40" y="20" width="30" height="80" rx="4" fill="url(#emerald)" opacity="0.5"/>
    <rect x="80" y="0" width="30" height="100" rx="4" fill="url(#emerald)" opacity="0.6"/>
    <rect x="120" y="-20" width="30" height="120" rx="4" fill="url(#emerald)" opacity="0.7"/>
    <rect x="160" y="-40" width="30" height="140" rx="4" fill="url(#gold)" opacity="0.9"/>
  </g>

  <!-- Bottom accent line -->
  <rect x="0" y="620" width="1200" height="10" fill="url(#gold)" opacity="0.6"/>
</svg>
"""

og_svg_path = os.path.join(PUBLIC_DIR, "_og-image.svg")
with open(og_svg_path, "w", encoding="utf-8") as f:
    f.write(og_svg)

# Конвертируем в PNG 1200x630
out_path = os.path.join(PUBLIC_DIR, "og-image.png")
cairosvg.svg2png(
    url=og_svg_path,
    write_to=out_path,
    output_width=1200,
    output_height=630,
)

size_kb = os.path.getsize(out_path) / 1024
print(f"✓ og-image.png (1200×630) — {size_kb:.1f} KB")

# Удаляем временный SVG
os.remove(og_svg_path)
