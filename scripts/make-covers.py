"""Branded article covers: ink background, Bebas headline, cyan accents, NK tile.

Makes src/assets/covers/<slug>.jpg for every article in src/content/articles
and points each article's `image` at it.

    python3 scripts/make-covers.py            # every article
    python3 scripts/make-covers.py some-slug  # just these

Needs Pillow (pip3 install pillow).
"""
import re
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
ARTICLES = ROOT / "src/content/articles"
OUT = ROOT / "src/assets/covers"
FONT = Path(__file__).resolve().parent / "fonts/BebasNeue-Regular.ttf"

W, H = 1600, 900
INK = (6, 19, 28)
INK2 = (14, 32, 45)
CYAN = (128, 218, 255)
BLUE = (29, 144, 255)
WHITE = (255, 255, 255)

LEFT = 110
MAX_W = W - LEFT - 420  # keep clear of the stripes on the right
BOTTOM = H - 120
MAX_TEXT_H = 520  # room between the logo/eyebrow and the bottom margin

# Hand-set line breaks and highlights: lists of lines of (text, highlighted).
OVERRIDES = {
    "the-oath-that-changed-my-business-forever": [[("The oath that", 0)], [("changed my business", 1)], [("& made it fun again", 0)]],
    "theres-never-enough-time": [[("There’s never", 0)], [("enough time…", 1)]],
    "why-cant-you-have-it-all": [[("Why can’t you", 0)], [("have it all?", 1)]],
    "the-problem-with-ready-fire-aim": [[("The problem with", 0)], [("ready, fire, aim", 1)]],
    "break-glass-in-case-of-recession": [[("Break glass:", 0)], [("in case of recession", 1)]],
    "build-marketing-strategy": [[("How to build a", 0)], [("marketing strategy", 0)], [("for your personal brand", 1)]],
    "self-promotion-or-biz-promotion": [[("Self-promotion or", 0)], [("biz promotion?", 1)]],
    "recession-inflationarmageddon": [[("Recession.", 0)], [("Inflation…", 0)], [("Armageddon?", 1)]],
    "entrepreneur-beware-of-this-trap": [[("Entrepreneur:", 0)], [("beware of this trap", 1)]],
}

_fonts = {}


def bebas(size):
    if size not in _fonts:
        _fonts[size] = ImageFont.truetype(str(FONT), size)
    return _fonts[size]


def clean(title):
    t = title.strip()
    t = re.sub(r"^[“\"](.*)[”\"]$", r"\1", t)  # drop quotes wrapping the whole title
    t = t.replace("”love”", "“love”")
    t = re.sub(r"\.\.$", "", t)
    return t


def wrap(words, n, measure):
    """Split words into n lines with the widest line as narrow as possible."""
    best = None

    def rec(i, k, acc):
        nonlocal best
        if k == 1:
            lines = acc + [" ".join(words[i:])]
            w = max(measure(l) for l in lines)
            if best is None or w < best[0]:
                best = (w, lines)
            return
        for j in range(i + 1, len(words) - k + 2):
            rec(j, k - 1, acc + [" ".join(words[i:j])])

    rec(0, n, [])
    return best[1]


def layout(title):
    """Pick the line count that gives the biggest type, then highlight the last line."""
    words = clean(title).upper().split()
    ref = bebas(100)
    measure = lambda s: ref.getlength(s) / 100  # width per point of font size
    best = None
    for n in range(1, min(4, len(words)) + 1):
        lines = wrap(words, n, measure)
        size = min(190, int(MAX_W / max(measure(l) for l in lines)), int(MAX_TEXT_H / (n * 0.92)))
        if best is None or size > best[0] + 6:  # prefer fewer lines unless clearly bigger
            best = (size, lines)
    size, lines = best
    if len(lines) == 1:
        return size, [[(lines[0], 1)]]
    return size, [[(l, 0)] for l in lines[:-1]] + [[(lines[-1], 1)]]


def skew_rect(draw, x, y, w, h, fill, slant=0.25):
    off = h * slant
    draw.polygon([(x + off, y), (x + w + off, y), (x + w, y + h), (x, y + h)], fill=fill)


def make(slug, title):
    if slug in OVERRIDES:
        lines = [[(t.upper(), hi) for t, hi in ln] for ln in OVERRIDES[slug]]
        size = 190
        while any(bebas(size).getlength("".join(t for t, _ in ln)) > MAX_W for ln in lines):
            size -= 4
    else:
        size, lines = layout(title)

    img = Image.new("RGB", (W, H), INK)
    glow = Image.new("RGB", (W, H), INK)
    ImageDraw.Draw(glow).ellipse((W - 700, H - 520, W + 500, H + 600), fill=(18, 70, 96))
    img = Image.blend(img, glow.filter(ImageFilter.GaussianBlur(160)), 0.85)
    d = ImageDraw.Draw(img)

    # Skewed bars echoing the NK tile.
    skew_rect(d, W - 330, -40, 120, H + 80, INK2, slant=0.32)
    skew_rect(d, W - 170, -40, 46, H + 80, CYAN, slant=0.32)

    # Brand mark.
    mx, my = LEFT, 96
    skew_rect(d, mx, my, 74, 60, CYAN)
    tw = d.textlength("NK", font=bebas(44))
    d.text((mx + 7 + (74 - tw) / 2, my + 9), "NK", font=bebas(44), fill=INK)
    d.text((mx + 104, my + 8), "NATE KENNEDY", font=bebas(52), fill=WHITE)

    # Headline, bottom aligned, with the eyebrow above it.
    f = bebas(size)
    lh = size * 0.92
    top = BOTTOM - lh * len(lines)
    d.text((LEFT + 2, top - 58), "UNCOMMON ADVICE", font=bebas(38), fill=BLUE)
    y = top
    for ln in lines:
        x = LEFT
        for text, hi in ln:
            d.text((x, y), text, font=f, fill=CYAN if hi else WHITE)
            x += d.textlength(text, font=f)
        y += lh

    OUT.mkdir(parents=True, exist_ok=True)
    img.save(OUT / f"{slug}.jpg", quality=88, optimize=True)


def set_image(path, slug):
    src = path.read_text()
    line = f'image: "../../assets/covers/{slug}.jpg"'
    if re.search(r"^image: .*$", src, flags=re.M):
        src = re.sub(r"^image: .*$", line, src, count=1, flags=re.M)
    else:
        src = re.sub(r"^(excerpt: .*)$", rf"\1\n{line}", src, count=1, flags=re.M)
    path.write_text(src)


def main():
    only = set(sys.argv[1:])
    for path in sorted(ARTICLES.glob("*.md")):
        slug = path.stem
        if only and slug not in only:
            continue
        title = re.search(r'^title: "(.*)"$', path.read_text(), flags=re.M).group(1)
        make(slug, title)
        set_image(path, slug)
        print(slug)


main()
