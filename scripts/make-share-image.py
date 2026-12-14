"""Default social share image (Open Graph / X card): src/assets/share.jpg.

Same look as the article covers: ink background, Bebas headline, cyan accents,
NK tile, plus Nate's headshot.

    python3 scripts/make-share-image.py

Needs Pillow (pip3 install pillow).
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "src/assets/share.jpg"
PHOTO = ROOT / "src/assets/nate.jpg"
FONT = Path(__file__).resolve().parent / "fonts/BebasNeue-Regular.ttf"

W, H = 1200, 630
INK = (6, 19, 28)
INK2 = (14, 32, 45)
CYAN = (128, 218, 255)
WHITE = (255, 255, 255)
MUTED = (169, 181, 189)

LEFT = 72
SCALE = 2  # draw at 2x and downsample for smooth edges

# Lines of (text, highlighted).
HEADLINE = [
    [("UNCOMMON ADVICE &", 0)],
    [("FRAMEWORKS TO HELP", 0)],
    [("YOU ", 0), ("WIN IN BUSINESS.", 1)],
]


def bebas(size):
    return ImageFont.truetype(str(FONT), size * SCALE)


def skew_rect(draw, x, y, w, h, fill, slant=0.25):
    x, y, w, h = (v * SCALE for v in (x, y, w, h))
    off = h * slant
    draw.polygon([(x + off, y), (x + w + off, y), (x + w, y + h), (x, y + h)], fill=fill)


def main():
    s = SCALE
    img = Image.new("RGB", (W * s, H * s), INK)
    glow = Image.new("RGB", (W * s, H * s), INK)
    ImageDraw.Draw(glow).ellipse((700 * s, 40 * s, 1500 * s, 840 * s), fill=(18, 70, 96))
    img = Image.blend(img, glow.filter(ImageFilter.GaussianBlur(140 * s)), 0.85)
    d = ImageDraw.Draw(img)

    # Skewed bars echoing the NK tile, behind the photo.
    skew_rect(d, 930, -40, 110, H + 80, INK2, slant=0.32)
    skew_rect(d, 1080, -40, 40, H + 80, CYAN, slant=0.32)

    # Round headshot with a cyan ring, like the homepage hero.
    size, cx, cy = 330, 925, 315
    ring, gap = 6, 8
    r = size // 2 + gap + ring
    d.ellipse(((cx - r) * s, (cy - r) * s, (cx + r) * s, (cy + r) * s), fill=CYAN)
    r -= ring
    d.ellipse(((cx - r) * s, (cy - r) * s, (cx + r) * s, (cy + r) * s), fill=INK)
    photo = Image.open(PHOTO).convert("RGB").resize((size * s, size * s), Image.LANCZOS)
    mask = Image.new("L", photo.size, 0)
    ImageDraw.Draw(mask).ellipse((0, 0, size * s - 1, size * s - 1), fill=255)
    img.paste(photo, ((cx - size // 2) * s, (cy - size // 2) * s), mask)

    # Brand mark.
    mx, my = LEFT, 64
    skew_rect(d, mx, my, 58, 48, CYAN)
    f = bebas(34)
    tw = d.textlength("NK", font=f) / s
    d.text(((mx + 6 + (58 - tw) / 2) * s, (my + 8) * s), "NK", font=f, fill=INK)
    d.text(((mx + 82) * s, (my + 7) * s), "NATE KENNEDY", font=bebas(40), fill=WHITE)

    # Headline.
    size = 84
    f = bebas(size)
    lh = size * 0.92
    y = 210
    for ln in HEADLINE:
        x = LEFT * s
        for text, hi in ln:
            d.text((x, y * s), text, font=f, fill=CYAN if hi else WHITE)
            x += d.textlength(text, font=f)
        y += lh

    d.text((LEFT * s, (H - 64 - 30) * s), "NATEKENNEDY.COM", font=bebas(30), fill=MUTED)

    img = img.resize((W, H), Image.LANCZOS)
    img.save(OUT, quality=90, optimize=True)
    print(OUT.relative_to(ROOT))


main()
