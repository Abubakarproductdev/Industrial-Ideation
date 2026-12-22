"""Build the site's logo files from public/logos/png-logo.png (the D mark).

Run:  python -I tools/make_logos.py   (from the project folder)

Writes, trimmed to the mark so it aligns with text:
  public/logos/dfabrio-mark.png        black bar + orange D (light backgrounds)
  public/logos/dfabrio-mark-light.png  white bar + orange D (dark panels)
  public/logos/dfabrio-mark-bar.png    bar only   (header: recoloured by CSS)
  public/logos/dfabrio-mark-d.png      orange D only (header overlay)
and the icons: favicon-48.png, favicon-192.png, apple-touch-icon.png, logo.png
"""
import os
from PIL import Image, ImageDraw

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUB = os.path.join(ROOT, "public")
LOGOS = os.path.join(PUB, "logos")

src = Image.open(os.path.join(LOGOS, "png-logo.png")).convert("RGBA")
mark = src.crop(src.getchannel("A").getbbox())  # tight to the artwork
W, H = mark.size

# Split into the bar and the D at the empty gap between them. Each part is
# redrawn in one flat colour, keeping only the artwork's alpha, so the
# anti-aliased edges stay clean.
alpha = mark.getchannel("A")
cols = [max(alpha.crop((x, 0, x + 1, H)).getdata()) for x in range(W)]
gap = next(x for x in range(1, W) if cols[x] < 10)  # first empty column after the bar
ORANGE = (240, 106, 48)  # = --accent in src/styles.css
left = Image.new("L", mark.size, 0)
left.paste(alpha.crop((0, 0, gap, H)), (0, 0))
right = Image.new("L", mark.size, 0)
right.paste(alpha.crop((gap, 0, W, H)), (gap, 0))
bar = Image.new("RGBA", mark.size, (0, 0, 0, 0))
bar.putalpha(left)
d = Image.new("RGBA", mark.size, ORANGE + (0,))
d.putalpha(right)

white_bar = Image.new("RGBA", mark.size, (255, 255, 255, 0))
white_bar.putalpha(bar.getchannel("A"))

def scaled(im, h=240):
    return im.resize((round(im.width * h / im.height), h), Image.LANCZOS)

colour = Image.alpha_composite(bar, d)
light = Image.alpha_composite(white_bar, d)
for name, im in {
    "dfabrio-mark.png": colour,
    "dfabrio-mark-light.png": light,
    "dfabrio-mark-bar.png": bar,
    "dfabrio-mark-d.png": d,
}.items():
    scaled(im).save(os.path.join(LOGOS, name), optimize=True)
print("mark", mark.size, "-> height 240")

# Icons: the light mark centred on a black rounded tile.
def icon(size, rounded=True):
    tile = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    ImageDraw.Draw(tile).rounded_rectangle(
        [0, 0, size - 1, size - 1], round(size * 0.22) if rounded else 0, fill=(0, 0, 0, 255)
    )
    m = light.copy()
    m.thumbnail((round(size * 0.62), round(size * 0.62)), Image.LANCZOS)
    tile.alpha_composite(m, ((size - m.width) // 2, (size - m.height) // 2))
    return tile

icon(48).save(os.path.join(PUB, "favicon-48.png"), optimize=True)
icon(192).save(os.path.join(PUB, "favicon-192.png"), optimize=True)
icon(512).save(os.path.join(PUB, "logo.png"), optimize=True)
icon(180, rounded=False).convert("RGB").save(os.path.join(PUB, "apple-touch-icon.png"), optimize=True)
print("icons written")
