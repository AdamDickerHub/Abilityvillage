from pathlib import Path
from PIL import Image

sources = {
    "/home/ubuntu/upload/search_images/Fno9FZhFhFYm.webp": "story-of-the-world-cover.jpg",
    "/home/ubuntu/upload/search_images/oe6lbfaZWiVy.jpg": "history-smashers-underground-railroad-cover.jpg",
    "/home/ubuntu/upload/search_images/zBo8jiEKEjMs.jpg": "history-smashers-mayflower-cover.jpg",
}

destination = Path("/home/ubuntu/webdev-static-assets/history-books")
destination.mkdir(parents=True, exist_ok=True)

for source, filename in sources.items():
    image = Image.open(source).convert("RGB")
    image.thumbnail((520, 760))
    image.save(destination / filename, "JPEG", quality=72, optimize=True, progressive=True)
