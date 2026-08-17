from pathlib import Path
from PIL import Image

root = Path("/home/ubuntu/webdev-static-assets/partner-logos")
jobs = [
    (root / "va-logo.png", root / "va-logo-optimized.webp"),
    (root / "nofas-logo.png", root / "nofas-logo-optimized.webp"),
]

for source, destination in jobs:
    with Image.open(source) as image:
        image = image.convert("RGBA")
        image.thumbnail((640, 320), Image.Resampling.LANCZOS)
        image.save(destination, "WEBP", quality=82, method=6)
        print(f"{destination.name}: {destination.stat().st_size} bytes ({image.width}x{image.height})")
