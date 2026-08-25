from pathlib import Path
import sys
from PIL import Image, ImageFilter


source = Path(sys.argv[1]) if len(sys.argv) > 1 else Path("/home/ubuntu/webdev-static-assets/ability-village-preview-source.jpg")
destination = Path(sys.argv[2]) if len(sys.argv) > 2 else Path("/home/ubuntu/webdev-static-assets/ability-village-link-preview.jpg")

with Image.open(source).convert("RGB") as image:
    canvas_size = (1200, 630)
    background = image.copy()
    background.thumbnail(canvas_size)
    background = background.resize(canvas_size, Image.Resampling.LANCZOS).filter(ImageFilter.GaussianBlur(16))

    overlay = Image.new("RGB", canvas_size, (0, 78, 83))
    blended = Image.blend(background, overlay, 0.42)

    foreground = image.copy()
    foreground.thumbnail((1040, 540), Image.Resampling.LANCZOS)
    x = (canvas_size[0] - foreground.width) // 2
    y = (canvas_size[1] - foreground.height) // 2
    blended.paste(foreground, (x, y))
    blended.save(destination, "JPEG", quality=76, optimize=True, progressive=True)

print(destination)
