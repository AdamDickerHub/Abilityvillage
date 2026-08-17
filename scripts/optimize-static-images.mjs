import { spawnSync } from "node:child_process";
import { mkdirSync, readdirSync, statSync } from "node:fs";
import path from "node:path";

const sourceDir = "/home/ubuntu/webdev-static-assets/abilityvillage-image-audit";
const outputDir = "/home/ubuntu/webdev-static-assets/abilityvillage-image-optimized";
const targetBytes = 145_000;
const files = readdirSync(sourceDir).filter((file) => /\.(?:jpe?g|webp)$/i.test(file) && !file.startsWith("hero-main_"));

mkdirSync(outputDir, { recursive: true });

for (const filename of files) {
  const input = path.join(sourceDir, filename);
  const output = path.join(outputDir, `${path.parse(filename).name}-optimized.webp`);
  const runner = `
from PIL import Image
from pathlib import Path

source = Path(${JSON.stringify(input)})
target = Path(${JSON.stringify(output)})
max_bytes = ${targetBytes}
with Image.open(source) as original:
    image = original.convert("RGB")
    original_width, original_height = image.size
    saved = False
    for max_width in (1600, 1400, 1280, 1152, 1024, 900, 800):
        scale = min(1, max_width / original_width)
        size = (max(1, round(original_width * scale)), max(1, round(original_height * scale)))
        candidate = image.resize(size, Image.Resampling.LANCZOS) if size != image.size else image
        for quality in (82, 78, 74, 70, 66, 62, 58):
            candidate.save(target, format="WEBP", quality=quality, method=6)
            if target.stat().st_size <= max_bytes:
                print(f"{source.name} -> {target.name} | {original_width}x{original_height} -> {size[0]}x{size[1]} | {target.stat().st_size} bytes | quality {quality}")
                saved = True
                break
        if saved:
            break
    if not saved:
        print(f"WARNING: {source.name} remained {target.stat().st_size} bytes after compression")
`;
  const result = spawnSync("python3", ["-c", runner], { encoding: "utf8" });
  if (result.status !== 0) {
    throw new Error(result.stderr || `Failed to optimize ${filename}`);
  }
  process.stdout.write(result.stdout);
}

console.log("\nOptimized asset sizes:");
for (const filename of readdirSync(outputDir).filter((file) => file.endsWith(".webp")).sort()) {
  const filePath = path.join(outputDir, filename);
  console.log(`${filename} | ${statSync(filePath).size} bytes`);
}
