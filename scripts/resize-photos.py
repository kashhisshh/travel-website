"""Resize the downloaded photographs for the web: a wide version for hero and
scene layers, and a smaller one for the stop cards."""
import glob
import os

from PIL import Image

SRC = "public/photos"
os.makedirs(f"{SRC}/full", exist_ok=True)
os.makedirs(f"{SRC}/card", exist_ok=True)

for path in sorted(glob.glob(f"{SRC}/*.jpg")):
    slug = os.path.basename(path)[:-4]
    im = Image.open(path).convert("RGB")
    w, h = im.size

    full = im.copy()
    if w > 1800:
        full = full.resize((1800, round(h * 1800 / w)), Image.LANCZOS)
    full.save(f"{SRC}/full/{slug}.jpg", "JPEG", quality=82, optimize=True, progressive=True)

    card = im.copy()
    if w > 900:
        card = card.resize((900, round(h * 900 / w)), Image.LANCZOS)
    card.save(f"{SRC}/card/{slug}.jpg", "JPEG", quality=80, optimize=True, progressive=True)

    print(
        f"{slug:10s} full {full.size[0]}x{full.size[1]} "
        f"{os.path.getsize(f'{SRC}/full/{slug}.jpg')//1024}kB | "
        f"card {card.size[0]}x{card.size[1]} {os.path.getsize(f'{SRC}/card/{slug}.jpg')//1024}kB"
    )
