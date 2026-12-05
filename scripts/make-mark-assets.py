#!/usr/bin/env python3
"""Draw this site's own mark and compose its assets. No game art is used.

The mark is a teal double ridge line with an amber crosshair over a dark
indigo field — geometric, stylised, nothing from the Roblox game art.

Outputs:
    public/mark.png           512x512 source for the favicon builder
    public/mark.svg           vector version for the header
    public/favicon.svg        same bytes as mark.svg (icon cache identity)
    public/icon-96.png        raster icon
    public/icon-192.png       raster icon
    public/apple-touch-icon.png
    public/media/og-card.png  1200x630 social / result card

Run from the repo root:
    python3 scripts/make-mark-assets.py
"""
import math
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
MEDIA = PUBLIC / "media"

# Colours: dark indigo field, teal ridges, amber crosshair.
BASE = (18, 12, 38)      # near-black indigo field
RIM = (82, 72, 132)      # muted rim glow
GLOW = (252, 186, 56)    # amber sunrise glow
SCLERA = (255, 250, 236) # pale off-white for note
IRIS = (252, 186, 56)    # warm amber/iris
PUPIL = (18, 12, 38)     # matches field
MUTED = (100, 92, 132)  # muted text/grid
FOAM = (255, 255, 255)  # accent

FONT_CANDIDATES = [
    ("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
     "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"),
    ("/System/Library/Fonts/Supplemental/Arial Bold.ttf",
     "/System/Library/Fonts/Supplemental/Arial.ttf"),
    ("/Library/Fonts/Arial Bold.ttf", "/Library/Fonts/Arial.ttf"),
]


def _fonts():
    for bold, reg in FONT_CANDIDATES:
        if Path(bold).exists() and Path(reg).exists():
            return bold, reg
    raise SystemExit("no usable TTF fonts found for OG card text")


FONT_BOLD, FONT_REG = _fonts()
CHECKED = "5 December 2026"


def _arc_path(cx: float, cy: float, r: float, start_angle: float, end_angle: float, steps: int = 64):
    """Generate a series of points for an arc from start_angle to end_angle."""
    points = []
    for i in range(steps + 1):
        a = math.radians(start_angle + (end_angle - start_angle) * i / steps)
        x = cx + r * math.cos(a)
        y = cy + r * math.sin(a)
        points.append((x, y))
    return points


def draw_mark(size: int) -> Image.Image:
    """Teal ridge lines with an amber crosshair over a dark indigo field."""
    s = size * 4
    img = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)

    # --- dark indigo field (rounded rectangle) ---
    d.rounded_rectangle([0, 0, s - 1, s - 1], radius=int(s * 0.22), fill=BASE)

    TEAL = (47, 191, 164)
    TEAL_DEEP = (29, 125, 108)
    AMBER = (242, 201, 76)

    def u(v):  # 64-unit viewBox -> raster scale
        return s * v / 64.0

    # --- two ridge lines (lower half) ---
    d.line([u(4), u(54), u(24), u(40), u(38), u(48), u(60), u(34)],
           fill=TEAL, width=max(2, int(u(3))), joint="curve")
    d.line([u(4), u(60), u(18), u(50), u(32), u(57), u(60), u(44)],
           fill=TEAL_DEEP, width=max(2, int(u(3))), joint="curve")

    # --- crosshair (upper right) ---
    cxr, cyr, rr = u(44), u(22), u(10)
    lw = max(2, int(u(3)))
    d.ellipse([cxr - rr, cyr - rr, cxr + rr, cyr + rr], outline=AMBER, width=lw)
    d.line([cxr, u(6), cxr, u(14)], fill=AMBER, width=lw)
    d.line([cxr, u(30), cxr, u(38)], fill=AMBER, width=lw)
    d.line([u(28), cyr, u(36), cyr], fill=AMBER, width=lw)
    d.line([u(52), cyr, u(60), cyr], fill=AMBER, width=lw)
    pr = u(2.6)
    d.ellipse([cxr - pr, cyr - pr, cxr + pr, cyr + pr], fill=AMBER)

    # --- subtle rim outline ---
    d.rounded_rectangle(
        [int(s * 0.03), int(s * 0.03), s - 1 - int(s * 0.03), s - 1 - int(s * 0.03)],
        radius=int(s * 0.19),
        outline=RIM,
        width=max(2, int(s * 0.015)),
    )

    return img.resize((size, size), Image.Resampling.LANCZOS)


MARK_SVG = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="Snipe For Animals Guide">
  <rect width="64" height="64" rx="14" fill="#120c26"/>
  <path d="M4 54 L24 40 L38 48 L60 34" stroke="#2fbfa4" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M4 60 L18 50 L32 57 L60 44" stroke="#1d7d6c" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="44" cy="22" r="10" stroke="#f2c94c" stroke-width="3" fill="none"/>
  <line x1="44" y1="6" x2="44" y2="14" stroke="#f2c94c" stroke-width="3" stroke-linecap="round"/>
  <line x1="44" y1="30" x2="44" y2="38" stroke="#f2c94c" stroke-width="3" stroke-linecap="round"/>
  <line x1="28" y1="22" x2="36" y2="22" stroke="#f2c94c" stroke-width="3" stroke-linecap="round"/>
  <line x1="52" y1="22" x2="60" y2="22" stroke="#f2c94c" stroke-width="3" stroke-linecap="round"/>
  <circle cx="44" cy="22" r="2.6" fill="#f2c94c"/>
</svg>
"""


def build_og() -> None:
    W, H = 1200, 630
    canvas = Image.new("RGB", (W, H), BASE)
    d = ImageDraw.Draw(canvas)

    # gradient background: dark indigo at top, slightly lighter at bottom
    for y in range(H):
        t = y / H
        d.line(
            [(0, y), (W, y)],
            fill=(
                int(BASE[0] + (30 - BASE[0]) * t),
                int(BASE[1] + (25 - BASE[1]) * t),
                int(BASE[2] + (70 - BASE[2]) * t),
            ),
        )

    # draw the mark in the upper-left area
    mark = draw_mark(232)
    canvas.paste(mark, (78, 92), mark)

    # OG card text
    bold = ImageFont.truetype(FONT_BOLD, 54)
    bold_small = ImageFont.truetype(FONT_BOLD, 34)
    reg = ImageFont.truetype(FONT_REG, 28)

    d.text((78, 360), "Snipe For Animals Guide", font=bold, fill=FOAM)
    d.text((78, 430), "Codes • Range • Badges • Animals", font=reg, fill=MUTED)
    d.text((78, 500), f"checked {CHECKED}", font=reg, fill=MUTED)
    d.text((W - 78, 96), "GUIDE", font=bold_small, fill=IRIS, anchor="ra")
    d.line([(78, 560), (W - 78, 560)], fill=RIM, width=2)
    MEDIA.mkdir(parents=True, exist_ok=True)
    canvas.save(MEDIA / "og-card.png", optimize=True)


def main() -> None:
    PUBLIC.mkdir(parents=True, exist_ok=True)
    master = draw_mark(512)
    master.save(PUBLIC / "mark.png", optimize=True)
    (PUBLIC / "mark.svg").write_text(MARK_SVG, encoding="utf-8")
    (PUBLIC / "favicon.svg").write_text(MARK_SVG, encoding="utf-8")
    draw_mark(96).save(PUBLIC / "icon-96.png", optimize=True)
    draw_mark(192).save(PUBLIC / "icon-192.png", optimize=True)
    draw_mark(180).save(PUBLIC / "apple-touch-icon.png", optimize=True)
    # generate a 192 variant of mark as well (the spec says mark-192 but we keep the set consistent)
    draw_mark(192).save(PUBLIC / "mark-192.png", optimize=True)
    build_og()
    print("wrote mark.png, mark.svg, favicon.svg, icons, media/og-card.png")


if __name__ == "__main__":
    main()