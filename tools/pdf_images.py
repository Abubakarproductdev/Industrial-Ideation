"""Resize images for the project PDFs.

Reads a JSON list of [source, target] paths on stdin. Each source image is
scaled to at most MAX px on its long side and saved as a JPEG (transparent
PNGs are put on white), so the PDFs stay small enough to email or upload.
Targets that already exist and are newer than their source are skipped.
Prints a JSON map of target -> [width, height].
"""

import json
import os
import sys

from PIL import Image

MAX = 1800
QUALITY = 80

sizes = {}
for src, dst in json.load(sys.stdin):
    if os.path.exists(dst) and os.path.getmtime(dst) >= os.path.getmtime(src):
        with Image.open(dst) as done:
            sizes[dst] = done.size
        continue
    with Image.open(src) as im:
        im.load()
        if im.mode in ("RGBA", "LA", "P"):
            im = im.convert("RGBA")
            bg = Image.new("RGB", im.size, (255, 255, 255))
            bg.paste(im, mask=im.split()[-1])
            im = bg
        else:
            im = im.convert("RGB")
        im.thumbnail((MAX, MAX), Image.LANCZOS)
        os.makedirs(os.path.dirname(dst), exist_ok=True)
        im.save(dst, "JPEG", quality=QUALITY, optimize=True, progressive=True)
        sizes[dst] = im.size

# Width and height of every target, for the page layout
json.dump(sizes, sys.stdout)
